/* System Minus One (senpai-0.1) — Anime Chakra Canvas & Minimal Interactive Telemetry */
(() => {
  "use strict";

  const DEMOS = {
    v2_02_drift: {
      mp4: "assets/demo_v2_02_drift.mp4",
      poster: "assets/demo_v2_02_drift_mid.png",
      json: "data/demo_v2_02_drift.json",
      hud: "EUROC::V2_02 · s=0.3",
      caption: "EuRoC V2_02 continuous 5-DoF drift: all 5 dims strictly improved (PP 4.75 \u2192 2.72 px), ATE 1.42 m \u2192 0.181 m online (13\u00d7 fixed).",
      badge: "5/5 DIMS IMPROVED",
    },
    v1_02_mild: {
      mp4: "assets/demo_v1_02_mild.mp4",
      poster: "assets/demo_v1_02_mild_mid.png",
      json: "data/demo_v1_02_mild.json",
      hud: "EUROC::V1_02 · s=0.1",
      caption: "EuRoC V1_02 subtle everyday drift (< 1\u00b0, 8 ms, 1.8 px): all 5 dims improved (PP 1.75 \u2192 1.34 px), ATE 0.98 m \u2192 0.164 m (6\u00d7).",
      badge: "SUBTLE DRIFT · 6\u00d7",
    },
    room5_drift: {
      mp4: "assets/demo_room5_drift.mp4",
      poster: "assets/demo_room5_drift_mid.png",
      json: "data/demo_room5_drift.json",
      hud: "TUM-VI::ROOM5 (HELD-OUT)",
      caption: "Held-out TUM-VI room5 fisheye drift: PP drops 4.4\u00d7 (2.57 \u2192 0.58 px), stereo 1.83\u00b0 \u2192 0.10\u00b0, ATE 3.98 m \u2192 0.199 m (20\u00d7).",
      badge: "HELD-OUT · 20\u00d7 ATE",
    },
  };

  // ---------- 1. Anime rising crimson chakra embers + kinetic slash streaks ----------
  function initChakraCanvas() {
    const c = document.getElementById("chakra-bg");
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    let W = 0, H = 0;
    const embers = [];
    const streaks = [];

    function resize() {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 42; i++) {
      embers.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.1 + Math.random() * 2.5,
        vy: -(0.4 + Math.random() * 1.1),
        vx: (Math.random() - 0.5) * 0.55,
        a: 0.28 + Math.random() * 0.65,
        hue: Math.random() < 0.7 ? "255,59,47" : "255,148,38",
      });
    }
    for (let i = 0; i < 7; i++) {
      streaks.push({
        x: Math.random() * W,
        y: Math.random() * H,
        len: 90 + Math.random() * 140,
        spd: 1.4 + Math.random() * 1.8,
        a: 0.05 + Math.random() * 0.07,
      });
    }

    let t = 0;
    function tick() {
      t += 0.015;
      ctx.clearRect(0, 0, W, H);

      // Diagonal manga action streaks
      ctx.save();
      ctx.lineWidth = 1.4;
      for (const s of streaks) {
        s.x -= s.spd * 0.85;
        s.y += s.spd;
        if (s.y - s.len > H || s.x + s.len < 0) {
          s.x = Math.random() * (W + 250);
          s.y = -40;
        }
        const g = ctx.createLinearGradient(s.x, s.y, s.x + s.len * 0.6, s.y - s.len);
        g.addColorStop(0, `rgba(255,59,47,${s.a})`);
        g.addColorStop(1, "rgba(255,59,47,0)");
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + s.len * 0.6, s.y - s.len);
        ctx.stroke();
      }
      ctx.restore();

      // Rising glowing chakra embers
      for (const e of embers) {
        e.y += e.vy;
        e.x += e.vx + Math.sin(t * 1.2 + e.y * 0.012) * 0.32;
        if (e.y < -14) { e.y = H + 14; e.x = Math.random() * W; }
        if (e.x < -14) e.x = W + 14;
        if (e.x > W + 14) e.x = -14;

        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 4.5);
        g.addColorStop(0, `rgba(${e.hue},${e.a})`);
        g.addColorStop(1, `rgba(${e.hue},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ---------- 2. Video + Live Scrubber Sync ----------
  let demoData = null;
  let playTimer = null;
  let playing = true;
  const cache = {};

  async function loadDemo(key) {
    const cfg = DEMOS[key];
    document.querySelectorAll("#video-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.demo === key));

    const vid = document.getElementById("demo-video");
    vid.poster = cfg.poster;
    vid.querySelector("source").src = cfg.mp4;
    vid.load();
    vid.play().catch(() => {});
    document.getElementById("hud-seq").textContent = cfg.hud;
    document.getElementById("video-caption").textContent = cfg.caption;
    document.getElementById("video-badge").textContent = cfg.badge;

    if (!cache[key]) {
      const r = await fetch(cfg.json);
      cache[key] = await r.json();
    }
    demoData = cache[key];
    updateAteLabels();
    const slider = document.getElementById("time-slider");
    slider.max = String(Math.max(1, demoData.t_win.length - 1));
    slider.value = String(Math.max(0, demoData.t_win.length - 1));
    renderFrame(demoData.t_win.length - 1);
  }

  function fmtM(tr) {
    if (!tr || tr.ate == null || !isFinite(tr.ate) || tr.div || tr.ate > 100) return "\u221e";
    return tr.ate < 1 ? `${tr.ate.toFixed(3)} m` : `${tr.ate.toFixed(2)} m`;
  }

  function updateAteLabels() {
    if (!demoData) return;
    const T = demoData.trajs || {};
    document.getElementById("ate-gt").textContent = fmtM(T.gt_on);
    document.getElementById("ate-bad").textContent = fmtM(T.off_on || T.off_fix);
    document.getElementById("ate-onl").textContent = fmtM(T.fs_on);
    document.getElementById("ate-fix").textContent = fmtM(T.fs_fix);
  }

  function renderFrame(idx) {
    if (!demoData) return;
    const n = demoData.t_win.length;
    idx = Math.max(0, Math.min(n - 1, idx));
    const t = demoData.t_win[idx];
    document.getElementById("time-label").textContent = `${t.toFixed(1)} s`;

    const caps = [3.5, 3.5, 30, 1.2, 6];
    const mBox = document.getElementById("dim-meters");
    mBox.innerHTML = demoData.dims.map((d, i) => {
      const bad = demoData.given[idx][i];
      const good = demoData.left[idx][i];
      let maxV = caps[i] || 5;
      for (let k = 0; k < n; k++) {
        if (demoData.given[k][i] > maxV) maxV = demoData.given[k][i];
        if (demoData.left[k][i] > maxV) maxV = demoData.left[k][i];
      }
      const pBad = Math.min(100, (bad / maxV) * 100);
      const pGood = Math.min(100, (good / maxV) * 100);
      const unit = d.unit === "deg" ? "\u00b0" : (d.unit === "%" ? "%" : ` ${d.unit}`);
      const dec = d.unit === "ms" ? 1 : 2;
      const cls = good <= bad + 1e-6 ? "good" : "bad";
      return `
        <div class="meter-row">
          <div class="meter-top">
            <span class="dim">${d.name}</span>
            <span class="vals"><span class="bad">${bad.toFixed(dec)}</span> \u2192 <span class="${cls}">${good.toFixed(dec)}${unit}</span></span>
          </div>
          <div class="meter-track">
            <div class="meter-fill-bad" style="width:${pBad.toFixed(1)}%"></div>
            <div class="meter-fill-good" style="width:${pGood.toFixed(1)}%"></div>
          </div>
        </div>`;
    }).join("");

    // Draw unified trajectory canvas
    const canvas = document.getElementById("traj-canvas");
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const W = Math.max(300, rect.width);
    const H = Math.max(240, rect.height);
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const T = demoData.trajs || {};
    const gt = T.gt_on;
    const bad = T.off_on || T.off_fix;
    const onl = T.fs_on;
    const fix = T.fs_fix;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const tr of [gt, onl, fix]) {
      if (!tr || !tr.x) continue;
      for (let i = 0; i < tr.x.length; i++) {
        if (tr.x[i] < minX) minX = tr.x[i];
        if (tr.x[i] > maxX) maxX = tr.x[i];
        if (tr.y[i] < minY) minY = tr.y[i];
        if (tr.y[i] > maxY) maxY = tr.y[i];
      }
    }
    if (!isFinite(minX)) { minX = -2; maxX = 2; minY = -2; maxY = 2; }
    const span = Math.max(maxX - minX, maxY - minY, 1.5);
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const half = span * 0.72;
    const pad = 18;
    const scale = Math.min(W - 2 * pad, H - 2 * pad) / (2 * half);
    const px = (x) => W / 2 + (x - cx) * scale;
    const py = (y) => H / 2 - (y - cy) * scale;

    ctx.strokeStyle = "rgba(255,59,47,0.08)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo((W * i) / 4, 0); ctx.lineTo((W * i) / 4, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, (H * i) / 4); ctx.lineTo(W, (H * i) / 4); ctx.stroke();
    }

    function drawCurve(tr, color, width, dash = []) {
      if (!tr || !tr.t || !tr.t.length) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      let last = null;
      for (let i = 0; i < tr.t.length; i++) {
        if (tr.t[i] > t) break;
        const x = px(tr.x[i]), y = py(tr.y[i]);
        if (!last) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        last = [x, y];
      }
      ctx.stroke();
      if (last) {
        ctx.setLineDash([]);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(last[0], last[1], width + 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawCurve(gt, "rgba(255,255,255,0.8)", 2.2, [4, 4]);
    drawCurve(bad, "#ff4d4d", 1.9);
    drawCurve(fix, "#ff9f2e", 2.0);
    drawCurve(onl, "#10b981", 2.8);
  }

  function startLoop() {
    clearInterval(playTimer);
    playTimer = setInterval(() => {
      if (!playing || !demoData) return;
      const slider = document.getElementById("time-slider");
      let next = Number(slider.value) + 1;
      if (next >= demoData.t_win.length) next = 0;
      slider.value = String(next);
      renderFrame(next);
    }, 65);
  }

  // ---------- 3. Before / After Slider ----------
  function initBASlider() {
    const wrap = document.getElementById("ba-slider");
    const after = document.getElementById("ba-after");
    const div = document.getElementById("ba-div");
    let dragging = false;

    function setPos(clientX) {
      const r = wrap.getBoundingClientRect();
      const pct = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
      after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      div.style.left = `${pct}%`;
    }
    wrap.addEventListener("pointerdown", (e) => { dragging = true; wrap.setPointerCapture(e.pointerId); setPos(e.clientX); });
    wrap.addEventListener("pointermove", (e) => { if (dragging) setPos(e.clientX); });
    wrap.addEventListener("pointerup", () => { dragging = false; });
  }

  // ---------- 4. Concise Results ----------
  function renderResultTab(tab) {
    document.querySelectorAll("#res-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    const panel = document.getElementById("res-panel");

    if (tab === "openvins" || tab === "okvis") {
      const rows = tab === "openvins"
        ? [
            { lbl: "Perturbed (online)", val: 22, max: 36, ours: false },
            { lbl: "Classical (fixed)", val: 1, max: 36, ours: false },
            { lbl: "System \u22121, 5 iters+f (fixed)", val: 20, max: 36, ours: true },
            { lbl: "System \u22121, 5 iters (online)", val: 33, max: 36, ours: true },
            { lbl: "Classical pipeline (online)", val: 35, max: 36, ours: false },
          ]
        : [
            { lbl: "Perturbed (online)", val: 1, max: 36, ours: false },
            { lbl: "Classical pipeline (online)", val: 8, max: 36, ours: false },
            { lbl: "System \u22121, 1 pass (online)", val: 15, max: 36, ours: true },
            { lbl: "System \u22121, 5 iters (online)", val: 19, max: 36, ours: true },
            { lbl: "System \u22121, 5 iters+f (online)", val: 30, max: 36, ours: true },
          ];
      panel.innerHTML = `<div class="bars">${rows.map((r) => `
        <div class="bar-row">
          <div class="bar-lbl ${r.ours ? "ours" : ""}">${r.lbl}</div>
          <div class="bar-bg"><div class="bar-fill ${r.ours ? "ours" : ""}" style="width:${(r.val / r.max) * 100}%"></div></div>
          <div class="bar-val ${r.ours ? "ours" : ""}">${r.val} / ${r.max}</div>
        </div>`).join("")}</div>`;
      return;
    }

    if (tab === "zone") {
      panel.innerHTML = `
        <canvas id="zone-canvas"></canvas>
        <div class="traj-legend" style="margin-top:12px">
          <span><i class="dot" style="background:#7a7280"></i>Perturbed (0.3&times;)</span>
          <span><i class="dot" style="background:#ff9f2e"></i>Classical (1&times;)</span>
          <span><i class="dot" style="background:#ff3b2f"></i>System &minus;1 (2&times;)</span>
          <span><i class="dot" style="background:#10b981"></i>System &minus;1 + focal est. (3&times;, 7/12 at 4.5&times;)</span>
        </div>`;
      requestAnimationFrame(drawZoneCanvas);
      return;
    }

    panel.innerHTML = `
      <ul class="limits">
        <li><strong>Unseen rigs (LaMAria):</strong> Time offset transfers (6/6 up to 300 ms); stereo fails uncertainty gating and is safely withdrawn.</li>
        <li><strong>Fixed vs. online:</strong> As an online initial guess, System &minus;1 (senpai-0.1) matches classical baselines and widens OpenVINS's zone 2&times;&ndash;3&times;; held fixed, two-pass OpenVINS still leads (34 vs. 20/36).</li>
        <li><strong>Streaming fail-safe:</strong> Tracks stereo &amp; clock drift reliably (18/21 halved), but emits transient updates on 2/3 held-out GT runs before returning to zero.</li>
      </ul>`;
  }

  function drawZoneCanvas() {
    const c = document.getElementById("zone-canvas");
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const W = c.getBoundingClientRect().width || 700;
    const H = 270;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const xs = [0.03, 0.1, 0.3, 1, 2, 3, 4.5];
    const padL = 44, padR = 24, padT = 22, padB = 34;
    const xPos = (i) => padL + (i / (xs.length - 1)) * (W - padL - padR);
    const yPos = (v) => padT + (1 - v / 12.5) * (H - padT - padB);

    ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
    ctx.fillRect(padL, padT, W - padL - padR, yPos(10) - padT);
    ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(padL, yPos(10)); ctx.lineTo(W - padR, yPos(10)); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#b0a4b0";
    ctx.font = "700 11px sans-serif";
    ctx.textAlign = "right";
    for (const v of [0, 3, 6, 9, 12]) {
      const y = yPos(v);
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(String(v), padL - 8, y + 4);
    }
    ctx.textAlign = "center";
    xs.forEach((s, i) => ctx.fillText(`${s}\u00d7`, xPos(i), H - 10));

    const series = [
      { vals: [12, 10, 10, 0, 0, 0, 0], color: "#7a7280", dash: [4, 4], w: 2 },
      { vals: [12, 12, 12, 12, 7, 5, 0], color: "#ff9f2e", dash: [], w: 2.4 },
      { vals: [12, 12, 12, 12, 12, 8, 0], color: "#ff3b2f", dash: [], w: 3 },
      { vals: [11, 12, 12, 12, 11, 10, 7], color: "#10b981", dash: [], w: 3 },
    ];
    for (const s of series) {
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.w;
      ctx.setLineDash(s.dash);
      ctx.beginPath();
      s.vals.forEach((v, i) => { if (i === 0) ctx.moveTo(xPos(i), yPos(v)); else ctx.lineTo(xPos(i), yPos(v)); });
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = s.color;
      s.vals.forEach((v, i) => { ctx.beginPath(); ctx.arc(xPos(i), yPos(v), 4, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initChakraCanvas();
    initBASlider();

    document.querySelectorAll("#video-pills .pill").forEach((btn) =>
      btn.addEventListener("click", () => loadDemo(btn.dataset.demo))
    );
    document.getElementById("time-slider").addEventListener("input", (e) => {
      playing = false;
      document.getElementById("play-btn").textContent = "Play";
      renderFrame(Number(e.target.value));
    });
    document.getElementById("play-btn").addEventListener("click", () => {
      playing = !playing;
      document.getElementById("play-btn").textContent = playing ? "Pause" : "Play";
    });
    document.querySelectorAll("#res-pills .pill").forEach((btn) =>
      btn.addEventListener("click", () => renderResultTab(btn.dataset.tab))
    );
    document.getElementById("copy-bib").addEventListener("click", () => {
      const text = document.getElementById("bib-text").textContent;
      navigator.clipboard.writeText(text).then(() => {
        const b = document.getElementById("copy-bib");
        b.textContent = "Copied!";
        setTimeout(() => (b.textContent = "Copy"), 1400);
      });
    });

    loadDemo("v2_02_drift").then(startLoop);
    renderResultTab("openvins");
    window.addEventListener("resize", () => {
      if (demoData) renderFrame(Number(document.getElementById("time-slider").value));
      if (document.getElementById("zone-canvas")) drawZoneCanvas();
    });
  });
})();
