/* System Minus One (SmO-0.1) — Anime Chakra Canvas & Minimal Interactive Telemetry */
(() => {
  "use strict";

  const DEMOS = {
    room5_s01: {
      mp4: "assets/demo_room5_s01.mp4",
      poster: "assets/demo_room5_s01_mid.png",
      json: "data/demo_room5_s01.json",
      hud: "TUM-VI::ROOM5 · s=0.1 (HELD-OUT)",
      caption: "Held-out TUM-VI room5 mild synthetic drift (s = 0.1): zero principal-point regressions across 176 calibration updates; final stereo error drops 0.61\u00b0 \u2192 0.12\u00b0 (5.1\u00d7) and clock 7.25 \u2192 0.87 ms (8.3\u00d7); online OpenVINS ATE improves 50.5 \u2192 14.2 cm (3.6\u00d7; fixed 73.5 \u2192 26.6 cm; untouched GT ref 8.44 cm).",
      badge: "HELD-OUT · 3.6\u00d7 LOWER ATE",
    },
    v1_02_s01: {
      mp4: "assets/demo_v1_02_s01.mp4",
      poster: "assets/demo_v1_02_s01_mid.png",
      json: "data/demo_v1_02_s01.json",
      hud: "EUROC::V1_02 · s=0.1 (5/5 FINAL ERRORS IMPROVED)",
      caption: "EuRoC V1_02 subtle synthetic drift (s = 0.1): all 5/5 final calibration errors strictly improve across 105 updates (PP 1.75 \u2192 1.35 px, focal 0.23% \u2192 0.13%, stereo 0.85\u00b0 \u2192 0.11\u00b0, clock 7.93 \u2192 1.73 ms); online ATE 98.1 \u2192 74.8 cm (fixed 74.5 \u2192 62.8 cm).",
      badge: "5/5 FINAL IMPROVED · 0 PP REGRESSIONS",
    },
    v2_02_s03: {
      mp4: "assets/demo_v2_02_s03.mp4",
      poster: "assets/demo_v2_02_s03_mid.png",
      json: "data/demo_v2_02_s03.json",
      hud: "EUROC::V2_02 · s=0.3 (5/5 FINAL ERRORS IMPROVED)",
      caption: "EuRoC V2_02 moderate synthetic drift (s = 0.3): all 5/5 final calibration errors strictly improve across 145 updates (final PP 4.75 \u2192 2.70 px, stereo 2.42\u00b0 \u2192 0.31\u00b0, clock 20.32 \u2192 0.06 ms; post-20 s median 16.30 \u2192 2.13 ms); online ATE drops 1.42 m \u2192 13.1 cm (10.8\u00d7; fixed 2.27 m \u2192 26.7 cm).",
      badge: "5/5 FINAL IMPROVED · 10.8\u00d7 LOWER ATE",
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

  // ---------- 2. Video + Live Scrubber Sync (Separate Online / Fixed Protocols) ----------
  let demoData = null;
  let curProto = "online";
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
    if (!tr || tr.ate == null || !isFinite(tr.ate) || tr.div || tr.ate > 50) return "DIVERGED";
    return tr.ate < 1 ? `${(tr.ate * 100).toFixed(2)} cm` : `${tr.ate.toFixed(2)} m`;
  }

  function updateAteLabels() {
    if (!demoData) return;
    const T = demoData.trajs || {};
    const isOn = curProto === "online";
    document.getElementById("ate-gt").textContent = fmtM(isOn ? T.gt_on : T.gt_fix);
    document.getElementById("ate-bad").textContent = fmtM(isOn ? T.off_on : T.off_fix);
    document.getElementById("ate-smo").textContent = fmtM(isOn ? T.fs_on : T.fs_fix);
  }

  function renderFrame(idx) {
    if (!demoData) return;
    const n = demoData.t_win.length;
    idx = Math.max(0, Math.min(n - 1, idx));
    const t = demoData.t_win[idx];
    document.getElementById("time-label").textContent = `${t.toFixed(1)} s`;

    const caps = [1.5, 1.5, 12, 0.5, 3];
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
      const dec = d.unit === "ms" ? 2 : 2;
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

    // Draw unified trajectory canvas (identical axes across Online & Fixed)
    const canvas = document.getElementById("traj-canvas");
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const W = Math.max(220, Math.round(rect.width));
    const H = Math.max(200, Math.round(rect.height));
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const T = demoData.trajs || {};
    const gt = demoData.gt;
    const isOn = curProto === "online";
    const bad = isOn ? T.off_on : T.off_fix;
    const smo = isOn ? T.fs_on : T.fs_fix;

    // Fit identical metric room bounds across both protocols (capped at 2.3x GT span if stress test drifts far)
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const tr of [gt, T.fs_on, T.fs_fix]) {
      if (!tr || !tr.x) continue;
      for (let i = 0; i < tr.x.length; i++) {
        if (tr.x[i] < minX) minX = tr.x[i];
        if (tr.x[i] > maxX) maxX = tr.x[i];
        if (tr.y[i] < minY) minY = tr.y[i];
        if (tr.y[i] > maxY) maxY = tr.y[i];
      }
    }
    const baseSpan = Math.max(maxX - minX, maxY - minY, 1.5);
    for (const cand of [T.off_on, T.off_fix]) {
      if (!cand || cand.div || !cand.x) continue;
      let cMinX = minX, cMaxX = maxX, cMinY = minY, cMaxY = maxY;
      for (let i = 0; i < cand.x.length; i++) {
        if (cand.x[i] < cMinX) cMinX = cand.x[i];
        if (cand.x[i] > cMaxX) cMaxX = cand.x[i];
        if (cand.y[i] < cMinY) cMinY = cand.y[i];
        if (cand.y[i] > cMaxY) cMaxY = cand.y[i];
      }
      if (Math.max(cMaxX - cMinX, cMaxY - cMinY) <= 2.3 * baseSpan) {
        minX = cMinX; maxX = cMaxX; minY = cMinY; maxY = cMaxY;
      }
    }
    if (!isFinite(minX)) { minX = -2; maxX = 2; minY = -2; maxY = 2; }
    const span = Math.max(maxX - minX, maxY - minY, 1.5);
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const half = span * 0.62;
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

    drawCurve(gt, "rgba(156,163,175,0.85)", 2.0);
    drawCurve(bad, "#f59e0b", 2.2, [6, 5]);
    drawCurve(smo, "#38bdf8", 3.0);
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

  // ---------- 3b. Ora-Omni Inspired Interactive Token-Stream Architecture ----------
  function initOraArchitecture() {
    const svg = document.getElementById("arch-svg");
    const card = document.getElementById("ora-card");
    const stage = document.getElementById("ora-stage");
    const tip = document.getElementById("arch-tooltip");
    if (!svg || !card || !stage) return;

    const NS = "http://www.w3.org/2000/svg";
    const el = (tag, attrs = {}, text = null) => {
      const n = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
      if (text !== null) n.textContent = text;
      return n;
    };

    const MODES = {
      spatial: {
        promptText: '"Graph: stereo cam0/cam1 + imu0. Task: estimate extrinsics, clock offset & intrinsics."',
        viewThumb: "assets/view_stereo.jpg",
        viewTitle: "Warped Stereo & Motion Views",
        viewSpec: "DINOv2 ViT-S/14 (22.1M) + 2\u00d72 AttnPool (1.9M) \u00b7 64 patch + 1 global tok/view",
        imuTitle: "Inertial Stream Tokens",
        imuSpec: "4-Layer Transformer (8.4M, d=384, 10-samp. groups) + StreamBranch (0.2M)",
        pairTitle: "KLT\u2013Gyro Motion Pairs + LS Solver",
        pairSpec: "3-Layer Set-Transformer PairEncoder (6.8M, \u2264128 pairs) + zero-init linear LS skip",
        phases: [
          {
            badge: "PASS 1 \u00b7 PREFILL",
            mark: "1. Prefill",
            sub: "Physics renderer warps cross-sensor views under G\u2080; graph prompt, views, IMU & motion pairs stream into SmO-0.1 in parallel.",
            viewTag: "renderer \u00b7 G\u2080",
            viewImg: "assets/teaser_stereo_before.jpg",
            errText: "4.8\u00b0 err",
            errCls: "",
            slamStatus: "PERTURBED",
            slamCls: "",
            slamMetric: "OpenVINS / OKVIS2-X",
            graphOn: false,
            imuOn: false,
            diag: [
              ["rot (stereo)", "prefilling...", "wait", "WAIT"],
              ["clk (cam\u2013IMU)", "prefilling...", "wait", "WAIT"],
              ["pp (cam0/1)", "prefilling...", "wait", "WAIT"],
            ],
            liveWires: ["w-ctx"],
            backboneLive: true,
            replyShow: false,
            diagLive: false,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "PASS 1 \u00b7 DECODE",
            mark: "2. Decode",
            sub: "fp32 cross-attention head + zero-init linear LS skip decode all <NUM> slots & Laplace uncertainties in one parallel forward pass.",
            viewTag: "renderer \u00b7 G\u2080",
            viewImg: "assets/teaser_stereo_before.jpg",
            errText: "4.8\u00b0 err",
            errCls: "",
            slamStatus: "DECODING",
            slamCls: "is-mid",
            slamMetric: "1 pass \u00b7 fp32 head",
            graphOn: false,
            imuOn: true,
            diag: [
              ["rot (stereo)", "-4.40\u00b0 \u00b1 0.08\u00b0", "wait", "EVAL"],
              ["clk (cam\u2013IMU)", "+42.1 ms \u00b1 0.9 ms", "wait", "EVAL"],
              ["pp (cam0/1)", "+0.30 px \u00b1 1.2 px", "wait", "EVAL"],
            ],
            liveWires: ["w-skip", "w-head", "w-stream"],
            backboneLive: true,
            replyShow: true,
            diagLive: true,
            viewLive: false,
            slamLive: false,
            loopLive: false,
            streamLive: true,
          },
          {
            badge: "PASS 1 \u00b7 GATE",
            mark: "3. Gate",
            sub: "Uncertainty gate checks b < \u03c4 and |a| > 3\u221a2\u00b7b/\u221an \u2014 stereo & clock PASS; noisy pp is safely kept nominal.",
            viewTag: "renderer \u00b7 G\u2081",
            viewImg: "assets/teaser_stereo_after.jpg",
            errText: "0.4\u00b0 err",
            errCls: "is-mid",
            slamStatus: "GATED G\u2081",
            slamCls: "is-mid",
            slamMetric: "2 accepted \u00b7 1 nominal",
            graphOn: true,
            imuOn: true,
            diag: [
              ["rot (stereo)", "-4.40\u00b0 \u00b1 0.08\u00b0", "pass", "ACCEPT"],
              ["clk (cam\u2013IMU)", "+42.1 ms \u00b1 0.9 ms", "pass", "ACCEPT"],
              ["pp (cam0/1)", "+0.30 px \u00b1 1.2 px", "rej", "NOMINAL"],
            ],
            liveWires: ["w-gate", "w-stream"],
            backboneLive: false,
            replyShow: true,
            diagLive: true,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: true,
          },
          {
            badge: "LOOP \u00b7 RE-RENDER",
            mark: "4. Loop",
            sub: "Sensor-Layer Loop commits G\u2081 = G\u2080 \u2295 A\u2080(\u0394\u2080) (SO(3) + scalar update) and re-renders fresh aligned views into Pass 2.",
            viewTag: "re-render \u00b7 G\u2081",
            viewImg: "assets/teaser_stereo_after.jpg",
            errText: "0.4\u00b0 \u2192 0.1\u00b0",
            errCls: "is-mid",
            slamStatus: "LOOP PASS 2",
            slamCls: "is-mid",
            slamMetric: "r = 2 of 8 \u00b7 re-warped",
            graphOn: true,
            imuOn: true,
            diag: [
              ["rot (residual)", "-0.31\u00b0 \u00b1 0.04\u00b0", "pass", "ACCEPT"],
              ["clk (residual)", "+0.5 ms \u00b1 0.2 ms", "pass", "ACCEPT"],
              ["pp (residual)", "+0.1 px \u00b1 0.9 px", "rej", "NOMINAL"],
            ],
            liveWires: ["w-loop", "w-ctx"],
            backboneLive: true,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: false,
            loopLive: true,
            streamLive: false,
          },
          {
            badge: "CONVERGED \u00b7 SLAM",
            mark: "5. SLAM",
            sub: "Residual error reaches fixed point (0.1\u00b0 stereo, <1 ms clock); gated graph G* + StreamBranch IMU feed unmodified SLAM.",
            viewTag: "converged \u00b7 G*",
            viewImg: "assets/teaser_stereo_truth.jpg",
            errText: "0.1\u00b0 \u00b7 LOCKED",
            errCls: "is-ok",
            slamStatus: "CONVERGED",
            slamCls: "is-ok",
            slamMetric: "33/36 OpenVINS \u00b7 31/36 OKVIS (+focal; 20 alone)",
            graphOn: true,
            imuOn: true,
            diag: [
              ["rot (stereo)", "0.11\u00b0 Joint-36 med.", "pass", "CONVERGED"],
              ["clk (cam\u2013IMU)", "0.31 ms Joint-36 med.", "pass", "CONVERGED"],
              ["gate status", "all |a| < thr", "pass", "GATED"],
            ],
            liveWires: ["w-gate", "w-stream"],
            backboneLive: false,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: true,
            loopLive: false,
            streamLive: true,
          },
        ],
      },
      lidar: {
        promptText: '"Graph: 64-beam LiDAR + RGB cam0. Task: estimate 6-DoF SE(3) LiDAR\u2013camera extrinsics & clock offset."',
        viewThumb: "assets/view_lidar.jpg",
        viewTitle: "Projected LiDAR Depth/Intensity Overlay",
        viewSpec: "KITTI 192\u00d7640 / Hilti 240\u00d7320 rasters \u00b7 DINOv2 ViT-S/14 (22.1M) + AttnPool",
        imuTitle: "Inertial Stream Tokens",
        imuSpec: "Shared 4L Inertial Transformer (8.4M) \u00b7 optional for LiDAR-only graphs",
        pairTitle: "Motion Priors (Optional)",
        pairSpec: "Language graph prompt adapts slots automatically to LiDAR\u2013camera SE(3) edges",
        phases: [
          {
            badge: "PASS 1 \u00b7 PREFILL",
            mark: "1. Prefill",
            sub: "Physics renderer projects LiDAR sweeps onto cam0 under nominal SE(3) extrinsics G\u2080 across clock hypotheses.",
            viewTag: "LiDAR\u2013cam \u00b7 G\u2080",
            viewImg: "assets/view_lidar.jpg",
            errText: "0.99\u00b0 / 6.2 cm",
            errCls: "",
            slamStatus: "MISALIGNED",
            slamCls: "",
            slamMetric: "7 real cross-date KITTI drives",
            graphOn: false,
            imuOn: false,
            diag: [
              ["LiDAR\u2013cam rot", "prefilling...", "wait", "WAIT"],
              ["LiDAR\u2013cam trans", "prefilling...", "wait", "WAIT"],
              ["dense flow aux", "active in pretrain", "rej", "TRAIN"],
            ],
            liveWires: ["w-ctx"],
            backboneLive: true,
            replyShow: false,
            diagLive: false,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "PASS 1 \u00b7 DECODE",
            mark: "2. Decode",
            sub: "Shared DINOv2 + Qwen2.5-0.5B backbone fuses image edges with LiDAR depth projections to emit 6-DoF SE(3) <NUM> slots.",
            viewTag: "LiDAR\u2013cam \u00b7 G\u2080",
            viewImg: "assets/view_lidar.jpg",
            errText: "fp32 SE(3)",
            errCls: "is-mid",
            slamStatus: "DECODING",
            slamCls: "is-mid",
            slamMetric: "1 forward pass",
            graphOn: false,
            imuOn: false,
            diag: [
              ["LiDAR\u2013cam rot", "0.99\u00b0 \u2192 0.56\u00b0 (raw)", "wait", "EVAL"],
              ["LiDAR\u2013cam trans", "6-DoF SE(3) slot", "wait", "EVAL"],
              ["LiDAR\u2013cam clk", "frame offset slot", "wait", "EVAL"],
            ],
            liveWires: ["w-skip", "w-head"],
            backboneLive: true,
            replyShow: true,
            diagLive: true,
            viewLive: false,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "PASS 1 \u00b7 GATE",
            mark: "3. Gate",
            sub: "Uncertainty gate (\u03c4(rot)=0.42\u00b0, \u03c4(trans)=2.45 cm) admits confident SE(3) updates and holds 0.00\u00b0/0.00 cm on calibrated GT.",
            viewTag: "LiDAR\u2013cam \u00b7 G\u2081",
            viewImg: "assets/view_lidar.jpg",
            errText: "0.57\u00b0 gated",
            errCls: "is-mid",
            slamStatus: "GATED G\u2081",
            slamCls: "is-mid",
            slamMetric: "0.00\u00b0 / 0.00 cm on GT",
            graphOn: true,
            imuOn: false,
            diag: [
              ["LiDAR\u2013cam rot", "0.99\u00b0 \u2192 0.57\u00b0 (gated)", "pass", "ACCEPT"],
              ["GT fixed point", "0.00\u00b0 / 0.00 cm", "pass", "EXACT"],
              ["unseen rig", "b > \u03c4", "rej", "ABSTAIN"],
            ],
            liveWires: ["w-gate"],
            backboneLive: false,
            replyShow: true,
            diagLive: true,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "LOOP \u00b7 SE(3) RE-RENDER",
            mark: "4. Loop",
            sub: "Full 6-DoF left SE(3) composition T(r+1) = exp(\u0394\u03c1, \u0394\u03c9)\u00b7T(r) re-projects scans over 5 passes (rot 20\u00b0 \u2192 0.55\u00b0 synth.).",
            viewTag: "re-projected \u00b7 G\u2085",
            viewImg: "assets/view_lidar.jpg",
            errText: "SE(3) loop r=5",
            errCls: "is-mid",
            slamStatus: "REFINING",
            slamCls: "is-mid",
            slamMetric: "same 536.4M unified weights",
            graphOn: true,
            imuOn: false,
            diag: [
              ["cross-date rot", "0.39\u00b0 gated (0.34\u00b0 raw)", "pass", "REFINED"],
              ["synth. 10\u00b0/20\u00b0", "0.33\u00b0 / 0.55\u00b0", "pass", "REFINED"],
              ["cm-scale trans.", "6.19 \u2192 6.09 cm", "rej", "OPEN"],
            ],
            liveWires: ["w-loop", "w-ctx"],
            backboneLive: true,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: false,
            loopLive: true,
            streamLive: false,
          },
          {
            badge: "ALIGNED \u00b7 SAFE",
            mark: "5. SLAM",
            sub: "Unified Stage-4b weights cut cross-date rotations to 0.39\u00b0 gated (0.34\u00b0 ungated) while keeping FAST-LIVO2 stable.",
            viewTag: "aligned \u00b7 G*",
            viewImg: "assets/view_lidar.jpg",
            errText: "0.39\u00b0 \u00b7 GATED",
            errCls: "is-ok",
            slamStatus: "ALIGNED",
            slamCls: "is-ok",
            slamMetric: "0 degradations on FAST-LIVO2",
            graphOn: true,
            imuOn: false,
            diag: [
              ["cross-date rot", "0.99\u00b0 \u2192 0.39\u00b0 (0.34\u00b0)", "pass", "ALIGNED"],
              ["cm-scale trans.", "limited gain (open)", "rej", "HONEST"],
              ["FAST-LIVO2", "0 degraded runs", "pass", "GATED"],
            ],
            liveWires: ["w-gate"],
            backboneLive: false,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: true,
            loopLive: false,
            streamLive: false,
          },
        ],
      },
      imu: {
        promptText: '"Graph: cam0 + 200Hz imu0. Task: estimate IMU noise floor, gyro bias & denoise stream."',
        viewThumb: "assets/view_motion.jpg",
        viewTitle: "Gyro-Predicted Camera Motion View",
        viewSpec: "Visual\u2013inertial consistency view + 10-sample IMU token stream",
        imuTitle: "4L Inertial Transformer + StreamBranch",
        imuSpec: "InertialEncoder (8.4M) feeds Qwen2.5-0.5B; StreamBranch (0.2M, 5\u00d7Conv1d) denoises sample-rate IMU",
        pairTitle: "KLT\u2013Gyro Bias Priors",
        pairSpec: "Linear solver skip feeds gyro bias estimate directly into fp32 number head",
        phases: [
          {
            badge: "IMU \u00b7 ENCODE",
            mark: "1. Prefill",
            sub: "Raw 1 s inertial samples enter the 4-layer Inertial Transformer (10-sample groups) alongside gyro-warped camera views.",
            viewTag: "cam\u2013IMU motion",
            viewImg: "assets/view_motion.jpg",
            errText: "noisy IMU",
            errCls: "",
            slamStatus: "NOISY STREAM",
            slamCls: "",
            slamMetric: "uncalibrated bias + noise",
            graphOn: false,
            imuOn: false,
            diag: [
              ["IMU noise mult.", "encoding...", "wait", "WAIT"],
              ["gyro bias (3D)", "encoding...", "wait", "WAIT"],
              ["StreamBranch", "5\u00d7Conv1d ready", "wait", "WAIT"],
            ],
            liveWires: ["w-ctx"],
            backboneLive: true,
            replyShow: false,
            diagLive: false,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "IMU \u00b7 DECODE",
            mark: "2. Decode",
            sub: "SmO-0.1 jointly predicts relative noise multiplier, 3-DoF gyro bias (via linear LS skip), and sample-rate corrections.",
            viewTag: "cam\u2013IMU motion",
            viewImg: "assets/view_motion.jpg",
            errText: "3-part IMU out",
            errCls: "is-mid",
            slamStatus: "DENOISING",
            slamCls: "is-mid",
            slamMetric: "noise + bias + stream",
            graphOn: false,
            imuOn: true,
            diag: [
              ["IMU noise mult.", "\u00d71.42 \u00b1 0.08", "pass", "PRED"],
              ["gyro bias (3D)", "0.93\u00d7 classical", "pass", "PRED"],
              ["StreamBranch", "\u00b120-samp. Conv1d", "pass", "ACTIVE"],
            ],
            liveWires: ["w-skip", "w-head", "w-stream"],
            backboneLive: true,
            replyShow: true,
            diagLive: true,
            viewLive: false,
            slamLive: false,
            loopLive: false,
            streamLive: true,
          },
          {
            badge: "IMU \u00b7 GATE",
            mark: "3. Gate",
            sub: "Uncertainty gating validates noise-floor and bias slots while StreamBranch outputs clean sample-rate gyro streams.",
            viewTag: "bias removed",
            viewImg: "assets/view_motion.jpg",
            errText: "1.94\u00b0 open-loop",
            errCls: "is-mid",
            slamStatus: "STREAM READY",
            slamCls: "is-mid",
            slamMetric: "\u226520% gyro err drop (3/6 rigs)",
            graphOn: true,
            imuOn: true,
            diag: [
              ["IMU noise mult.", "\u00d71.42 \u00b1 0.08", "pass", "ACCEPT"],
              ["gyro bias", "1.94\u00b0 EuRoC att.", "pass", "ACCEPT"],
              ["StreamBranch", "never worsens", "pass", "CLEAN"],
            ],
            liveWires: ["w-gate", "w-stream"],
            backboneLive: false,
            replyShow: true,
            diagLive: true,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: true,
          },
          {
            badge: "IMU \u00b7 STREAM",
            mark: "4. Loop",
            sub: "Sample-rate denoised IMU flows directly from StreamBranch (0.2M) into unmodified estimators in native format.",
            viewTag: "clean IMU",
            viewImg: "assets/view_motion.jpg",
            errText: "native format",
            errCls: "is-ok",
            slamStatus: "FEEDING SLAM",
            slamCls: "is-ok",
            slamMetric: "drop-in IMU stream",
            graphOn: true,
            imuOn: true,
            diag: [
              ["gyro RMSE", "-20%+ on 3/6 rigs", "pass", "CLEAN"],
              ["open-loop att.", "1.94\u00b0 vs 2.21\u00b0", "pass", "BETTER"],
              ["OpenVINS ATE", "1.00 ratio (safe)", "rej", "NEUTRAL"],
            ],
            liveWires: ["w-stream", "w-ctx"],
            backboneLive: true,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: true,
            loopLive: false,
            streamLive: true,
          },
          {
            badge: "IMU \u00b7 UNIFIED",
            mark: "5. SLAM",
            sub: "Inertial denoising, noise characterization, and bias estimation run inside the exact same 536.4M weights as calibration.",
            viewTag: "unified IMU",
            viewImg: "assets/view_motion.jpg",
            errText: "0 arch changes",
            errCls: "is-ok",
            slamStatus: "UNIFIED OMNI",
            slamCls: "is-ok",
            slamMetric: "noise + bias + StreamBranch",
            graphOn: true,
            imuOn: true,
            diag: [
              ["noise + bias", "gated into config", "pass", "ACTIVE"],
              ["StreamBranch", "0.2M Conv1d", "pass", "ACTIVE"],
              ["shared weights", "0 extra backbone", "pass", "OMNI"],
            ],
            liveWires: ["w-gate", "w-stream"],
            backboneLive: false,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: true,
            loopLive: false,
            streamLive: true,
          },
        ],
      },
      arm: {
        promptText: '"Graph: Franka joint encoders (FK) + wrist cam0. Task: sync joint\u2013camera delay & hand\u2013eye."',
        viewThumb: "assets/view_motion.jpg",
        viewTitle: "Wrist-Camera Motion Views",
        viewSpec: "Recorded DROID episodes (no planned calibration trajectory or URDF mesh needed)",
        imuTitle: "Joint Encoders via Forward Kinematics",
        imuSpec: "Flange angular velocity directly replaces gyroscope in the exact same 4L Inertial Transformer",
        pairTitle: "Kinematic Hand\u2013Eye Motion Pairs",
        pairSpec: "Same 3L Set-Transformer PairEncoder (6.8M) + LS hand\u2013eye solver tokens",
        phases: [
          {
            badge: "ARM \u00b7 FK PREFILL",
            mark: "1. Prefill",
            sub: "Franka joint-encoder velocities via forward kinematics plug directly into the inertial token slots \u2014 zero architectural changes.",
            viewTag: "wrist cam \u00b7 FK",
            viewImg: "assets/view_motion.jpg",
            errText: "DROID episode",
            errCls: "",
            slamStatus: "UNSYNCED ARM",
            slamCls: "",
            slamMetric: "78 held-out DROID episodes (2 labs)",
            graphOn: false,
            imuOn: false,
            diag: [
              ["joint\u2013cam clk", "encoding FK...", "wait", "WAIT"],
              ["hand\u2013eye rot", "encoding FK...", "wait", "WAIT"],
              ["arch changes", "zero (shared)", "pass", "OMNI"],
            ],
            liveWires: ["w-ctx"],
            backboneLive: true,
            replyShow: false,
            diagLive: false,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "ARM \u00b7 DECODE",
            mark: "2. Decode",
            sub: "Shared PairEncoder + Qwen2.5-0.5B attend over FK flange motion and wrist-camera tracks in recorded manipulation episodes.",
            viewTag: "wrist cam \u00b7 FK",
            viewImg: "assets/view_motion.jpg",
            errText: "1-pass fp32",
            errCls: "is-mid",
            slamStatus: "SOLVING FK",
            slamCls: "is-mid",
            slamMetric: "no target / no URDF",
            graphOn: false,
            imuOn: false,
            diag: [
              ["joint\u2013cam clk", "0.22\u00d7 raw err", "wait", "EVAL"],
              ["hand\u2013eye rot", "0.74\u00d7 spread", "wait", "EVAL"],
              ["10 mobile specs", "no >5% regression", "pass", "BOUND"],
            ],
            liveWires: ["w-skip", "w-head"],
            backboneLive: true,
            replyShow: true,
            diagLive: true,
            viewLive: false,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "ARM \u00b7 GATE",
            mark: "3. Gate",
            sub: "Joint-to-image latency matches classical hand\u2013eye sync (0.22\u00d7 raw error); uncertain wrist rotation is honestly flagged.",
            viewTag: "wrist cam \u00b7 sync",
            viewImg: "assets/view_motion.jpg",
            errText: "0.22\u00d7 delay err",
            errCls: "is-ok",
            slamStatus: "CLOCK SYNCED",
            slamCls: "is-ok",
            slamMetric: "matches classical hand\u2013eye",
            graphOn: true,
            imuOn: false,
            diag: [
              ["joint\u2013cam clk", "0.22\u00d7 raw err", "pass", "ACCEPT"],
              ["hand\u2013eye rot", "0.74\u00d7 (partial)", "rej", "PARTIAL"],
              ["10 mobile specs", "within 5% bound", "pass", "UNIFIED"],
            ],
            liveWires: ["w-gate"],
            backboneLive: false,
            replyShow: true,
            diagLive: true,
            viewLive: true,
            slamLive: false,
            loopLive: false,
            streamLive: false,
          },
          {
            badge: "ARM \u00b7 LOOP",
            mark: "4. Loop",
            sub: "The exact same closed-loop graph interface treats robot-arm proprioception as just another sensor node in System Minus One.",
            viewTag: "sensor graph",
            viewImg: "assets/view_motion.jpg",
            errText: "unified graph",
            errCls: "is-ok",
            slamStatus: "PROPRIO NODE",
            slamCls: "is-ok",
            slamMetric: "arm + mobile in 1 model",
            graphOn: true,
            imuOn: false,
            diag: [
              ["joint encoders", "= inertial node", "pass", "UNIFIED"],
              ["wrist camera", "= cam edge", "pass", "UNIFIED"],
              ["DROID episodes", "157 train / 78 val", "pass", "HELD-OUT"],
            ],
            liveWires: ["w-loop", "w-ctx"],
            backboneLive: true,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: false,
            loopLive: true,
            streamLive: false,
          },
          {
            badge: "ARM \u00b7 OMNI",
            mark: "5. SLAM",
            sub: "Adding 157 DROID episodes in Stage 4 unifies arm proprioception with no statistically resolved degradation above 5% across the 10 mobile dataset specifications.",
            viewTag: "omni ready",
            viewImg: "assets/view_motion.jpg",
            errText: "SYNCED \u00b7 OMNI",
            errCls: "is-ok",
            slamStatus: "OMNI LAYER",
            slamCls: "is-ok",
            slamMetric: "10 mobile specs + Franka arm",
            graphOn: true,
            imuOn: false,
            diag: [
              ["joint\u2013cam sync", "0.22\u00d7 injected err", "pass", "SYNCED"],
              ["hand\u2013eye rot", "open future work", "rej", "OPEN"],
              ["10 mobile specs", "within 5% bound", "pass", "VERIFIED"],
            ],
            liveWires: ["w-gate"],
            backboneLive: false,
            replyShow: true,
            diagLive: false,
            viewLive: true,
            slamLive: true,
            loopLive: false,
            streamLive: false,
          },
        ],
      },
    };

    // Build reusable Ora-style SVG structure
    const defs = el("defs");
    const marker = (id, color) => {
      const m = el("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5.5, markerHeight: 5.5, orient: "auto-start-reverse" });
      m.appendChild(el("path", { d: "M 0 1.2 L 9 5 L 0 8.8 z", fill: color }));
      return m;
    };
    defs.appendChild(marker("arr-red", "#ff5745"));
    defs.appendChild(marker("arr-amber", "#f0b44b"));
    defs.appendChild(marker("arr-blue", "#63a4de"));
    defs.appendChild(marker("arr-green", "#5cc98f"));
    svg.appendChild(defs);

    const addWireGroup = (id, d, color, markerId, dashed = false) => {
      const g = el("g", { id, class: "ora-wire-group" });
      g.appendChild(el("path", { d, class: "ora-wire-aura", stroke: color }));
      const bodyAttrs = { d, class: "ora-wire-body", stroke: color, "marker-end": `url(#${markerId})` };
      if (dashed) bodyAttrs["stroke-dasharray"] = "5 4";
      g.appendChild(el("path", bodyAttrs));
      g.appendChild(el("path", { d, class: "ora-wire-flow", stroke: "#fff5f0" }));
      svg.appendChild(g);
      return g;
    };

    // Orthogonal wires (Ora style)
    const wCtx = addWireGroup("w-ctx", "M 225 170 L 225 142 M 365 170 L 365 142 M 495 170 L 495 142", "#63a4de", "arr-blue");
    const wSkip = addWireGroup("w-skip", "M 512 184 L 574 184 L 574 44 L 548 44", "#f0b44b", "arr-amber", true);
    const wHead = addWireGroup("w-head", "M 476 92 L 476 66", "#ff5745", "arr-red");
    const wGate = addWireGroup("w-gate", "M 546 38 L 598 38", "#ff5745", "arr-red");
    const wStream = addWireGroup("w-stream", "M 278 242 L 278 256 L 598 256", "#5cc98f", "arr-green");
    const wLoop = addWireGroup("w-loop", "M 596 278 L 154 278 L 154 242", "#ff5745", "arr-red", true);

    // Top-center Emitted Output Box (<NUM> slots + diagnosis)
    const replyBox = el("rect", { x: 256, y: 12, width: 290, height: 52, rx: 4, fill: "#19111c", stroke: "#ff5745", "stroke-width": 1.4 });
    svg.appendChild(replyBox);
    svg.appendChild(el("text", { x: 266, y: 26, fill: "#ff8e80", "font-size": 9.5, "font-weight": 800 }, "1-PASS fp32 NUMBER HEAD (3.2M)"));
    const replyChipsG = el("g", { id: "ora-reply-chips" });
    for (let i = 0; i < 5; i++) {
      replyChipsG.appendChild(el("rect", {
        x: 266 + i * 20, y: 34, width: 15, height: 15, rx: 2.5,
        fill: "#ff5745", stroke: "#ffd2cc", "stroke-width": 0.9,
        class: "ora-tok-chip is-sweep",
        style: `animation-delay:${(i * 0.14).toFixed(2)}s`,
        "data-tip-kind": "num",
        "data-tip-idx": i,
      }));
    }
    replyChipsG.appendChild(el("text", { x: 372, y: 45, fill: "#f3eaf2", "font-size": 9.5, "font-weight": 700 }, "(v\u0302\u1d62, log b\u0302\u1d62)"));
    for (let i = 0; i < 2; i++) {
      replyChipsG.appendChild(el("rect", {
        x: 452 + i * 20, y: 34, width: 15, height: 15, rx: 2.5,
        fill: "#a8c95e", stroke: "#e4f2c2", "stroke-width": 0.9,
        class: "ora-tok-chip",
        "data-tip-kind": "diag",
        "data-tip-idx": i,
      }));
    }
    replyChipsG.appendChild(el("text", { x: 496, y: 45, fill: "#cbe291", "font-size": 9.2, "font-weight": 700 }, "diag."));
    svg.appendChild(replyChipsG);

    // Centerpiece Backbone Bar (SmO-0.1 / Qwen2.5-0.5B)
    const bbRect = el("rect", {
      x: 16, y: 92, width: 530, height: 48, rx: 5,
      fill: "url(#bb-grad)", stroke: "#f0b44b", "stroke-width": 1.6, class: "ora-backbone-rect",
    });
    const bbGrad = el("linearGradient", { id: "bb-grad", x1: "0%", y1: "0%", x2: "100%", y2: "0%" });
    bbGrad.appendChild(el("stop", { offset: "0%", "stop-color": "#3d141c" }));
    bbGrad.appendChild(el("stop", { offset: "52%", "stop-color": "#581b18" }));
    bbGrad.appendChild(el("stop", { offset: "100%", "stop-color": "#4f2c12" }));
    defs.appendChild(bbGrad);
    svg.appendChild(bbRect);
    svg.appendChild(el("text", { x: 281, y: 112, "text-anchor": "middle", fill: "#ffffff", "font-size": 12.5, "font-weight": 900 }, "SmO-0.1   \u00b7   Qwen2.5-0.5B Backbone"));
    svg.appendChild(el("text", { x: 281, y: 129, "text-anchor": "middle", fill: "#ffd39c", "font-size": 9.2, "font-weight": 700 }, "24L GQA (d=896, 493.8M LM \u00b7 536.4M unified)  \u00b7  direct-view cross-attn + linear LS skip"));

    // Two Ora-style horizontal context & fp32-skip bars
    svg.appendChild(el("text", { x: 18, y: 164, fill: "#8dc2f0", "font-size": 8.6, "font-weight": 800 }, "MULTIMODAL CONTEXT (1\u20131.5k TOK)"));
    svg.appendChild(el("rect", { x: 16, y: 169, width: 530, height: 5, rx: 2.5, fill: "rgba(99, 164, 222, 0.55)" }));
    svg.appendChild(el("text", { x: 18, y: 187, fill: "#f5c570", "font-size": 8.6, "font-weight": 800 }, "fp32 DIRECT SKIP"));
    svg.appendChild(el("rect", { x: 114, y: 181, width: 398, height: 5, rx: 2.5, fill: "rgba(240, 180, 75, 0.65)" }));

    // Unified Token Stream Rail
    svg.appendChild(el("rect", { x: 16, y: 196, width: 530, height: 32, rx: 4, fill: "rgba(255,255,255,0.04)", stroke: "rgba(255,255,255,0.14)", "stroke-width": 1 }));
    const tokSlide = el("g", { class: "ora-tok-slide", id: "ora-tok-slide" });

    const TOK_GROUPS = [
      { kind: "prompt", x0: 24, n: 3, fill: "#cfc2aa", stroke: "#7a6f5d", lbl: "graph", sub: "prompt" },
      { kind: "view",   x0: 88, n: 7, fill: "#63a4de", stroke: "#235380", lbl: "rendered views", sub: "DINOv2 (24M)" },
      { kind: "imu",    x0: 230, n: 4, fill: "#5cc98f", stroke: "#1f6a42", lbl: "IMU / arm FK", sub: "4L-Tf (8.4M)" },
      { kind: "pair",   x0: 318, n: 4, fill: "#f0b44b", stroke: "#8f5f10", lbl: "KLT\u2013gyro + LS", sub: "Set-Tf (6.8M)" },
      { kind: "instr",  x0: 406, n: 3, fill: "#cfc2aa", stroke: "#7a6f5d", lbl: "task", sub: "instr." },
      { kind: "slot",   x0: 468, n: 4, fill: "#ff5745", stroke: "#ffd2cc", lbl: "<NUM> slots", sub: "parallel" },
    ];
    const caretRect = el("rect", { x: 464, y: 201, width: 78, height: 22, rx: 3, class: "ora-caret" });
    tokSlide.appendChild(caretRect);

    for (const grp of TOK_GROUPS) {
      for (let i = 0; i < grp.n; i++) {
        tokSlide.appendChild(el("rect", {
          x: grp.x0 + i * 18, y: 205, width: 14, height: 14, rx: 2.2,
          fill: grp.fill, stroke: grp.stroke, "stroke-width": 0.9,
          class: `ora-tok-chip tok-grp-${grp.kind}`,
          "data-tip-kind": grp.kind,
          "data-tip-idx": i,
        }));
      }
      const cx = grp.x0 + ((grp.n - 1) * 18 + 14) / 2;
      svg.appendChild(el("text", { x: cx, y: 239, "text-anchor": "middle", fill: grp.fill, "font-size": 8.4, "font-weight": 800 }, grp.lbl));
      svg.appendChild(el("text", { x: cx, y: 249, "text-anchor": "middle", fill: "#9e92a0", "font-size": 7.6 }, grp.sub));
    }
    svg.appendChild(tokSlide);

    // Parallel StreamBranch pill + Sensor-Layer Loop footer caption
    svg.appendChild(el("rect", { x: 300, y: 248, width: 196, height: 16, rx: 3, fill: "rgba(92, 201, 143, 0.14)", stroke: "#5cc98f", "stroke-width": 1 }));
    svg.appendChild(el("text", { x: 398, y: 259, "text-anchor": "middle", fill: "#7ce3ab", "font-size": 8.2, "font-weight": 800 }, "StreamBranch (0.2M) \u2192 denoised IMU"));
    svg.appendChild(el("rect", { x: 184, y: 270, width: 382, height: 16, rx: 2, fill: "#110c13" }));
    svg.appendChild(el("text", { x: 375, y: 281, "text-anchor": "middle", fill: "#ff796b", "font-size": 8.0, "font-weight": 900 }, "SENSOR-LAYER LOOP: G\u1d63\u208a\u2081 = G\u1d63 \u2295 A\u1d63(\u0394\u1d63) \u00b7 SE(3) LiDAR\u2013cam \u00b7 SO(3) VI + scalars"));

    // Interactive state & playback
    let curMode = "spatial";
    let archPlaying = true;
    let progress = 0; // 0 .. 5 (continuous across 5 phases)
    let lastTs = 0;
    const PHASE_SEC = 2.6;

    const marksBox = document.getElementById("arch-rail-marks");
    const renderMarks = () => {
      const compactMarks = window.innerWidth <= 780;
      marksBox.innerHTML = MODES[curMode].phases
        .map((p, i) => {
          const lbl = compactMarks ? p.mark.replace(/^\d+\.\s*/, "") : p.mark;
          return `<span class="ora-mark-lbl" data-idx="${i}">${lbl}</span>`;
        })
        .join("");
    };
    renderMarks();
    window.addEventListener("resize", () => {
      renderMarks();
      if (lastPhaseIdx >= 0) {
        marksBox.querySelectorAll(".ora-mark-lbl").forEach((elM, i) => elM.classList.toggle("is-on", i === lastPhaseIdx));
      }
    });

    let lastPhaseIdx = -1;
    function applyPhase(idx, force = false) {
      const m = MODES[curMode];
      const p = m.phases[idx];
      if (!force && idx === lastPhaseIdx) return;
      lastPhaseIdx = idx;

      document.getElementById("arch-pass-badge").textContent = p.badge;
      document.getElementById("arch-subtitle").textContent = p.sub;
      document.getElementById("arch-step-lbl").textContent = `${idx + 1} / ${m.phases.length}`;

      marksBox.querySelectorAll(".ora-mark-lbl").forEach((elM, i) => elM.classList.toggle("is-on", i === idx));

      // Update SVG live wires & highlights
      const wireMap = { "w-ctx": wCtx, "w-skip": wSkip, "w-head": wHead, "w-gate": wGate, "w-stream": wStream, "w-loop": wLoop };
      for (const [k, node] of Object.entries(wireMap)) {
        node.classList.toggle("is-live", p.liveWires.includes(k));
      }
      bbRect.classList.toggle("is-live", p.backboneLive);
      caretRect.classList.toggle("is-live", p.replyShow);
      replyChipsG.style.opacity = p.replyShow ? "1" : "0.28";

      // Subtle Ora-style slide cue when re-rendering into Pass 2
      tokSlide.style.transform = idx === 3 ? "translateX(-4px)" : "translateX(0px)";

      // Highlight modality-relevant token chips softly
      svg.querySelectorAll(".ora-tok-chip").forEach((c) => {
        const k = c.dataset.tipKind;
        const dim =
          (curMode === "lidar" && (k === "imu" || k === "pair")) ||
          (curMode === "imu" && k === "pair");
        c.classList.toggle("is-dim", dim);
      });

      // Right Diagnosis & Gate Panel
      const diagPanel = document.getElementById("arch-diag-panel");
      diagPanel.classList.toggle("is-live", p.diagLive);
      diagPanel.classList.toggle("is-quiet", !p.diagLive && idx === 0);
      document.getElementById("arch-diag-lines").innerHTML = p.diag
        .map(([k, v, cls, tag]) => `<div class="diag-row"><span>${k}: <b>${v}</b></span><span class="diag-pill ${cls}">${tag}</span></div>`)
        .join("");

      // Right View Panel
      const viewPanel = document.getElementById("arch-view-panel");
      viewPanel.classList.toggle("is-live", p.viewLive && !p.slamLive);
      viewPanel.classList.toggle("is-ok", p.slamLive);
      document.getElementById("arch-view-tag").textContent = p.viewTag;
      const img = document.getElementById("arch-view-img");
      if (img.getAttribute("src") !== p.viewImg) img.src = p.viewImg;
      const errPill = document.getElementById("arch-err-pill");
      errPill.textContent = p.errText;
      errPill.className = `ora-err-pill ${p.errCls}`;

      // Right SLAM Panel
      const slamPanel = document.getElementById("arch-slam-panel");
      slamPanel.classList.toggle("is-ok", p.slamLive);
      slamPanel.classList.toggle("is-quiet", !p.slamLive && idx < 2);
      const st = document.getElementById("arch-slam-status");
      st.textContent = p.slamStatus;
      st.className = `ora-slam-status ${p.slamCls}`;
      document.getElementById("arch-slam-metric").textContent = p.slamMetric;
      document.getElementById("feed-graph").classList.toggle("is-on", p.graphOn);
      document.getElementById("feed-imu").classList.toggle("is-on", p.imuOn);
    }

    function updateScrubber() {
      const pct = (progress / 5) * 100;
      document.getElementById("arch-rail-fill").style.width = `${pct.toFixed(2)}%`;
      document.getElementById("arch-playhead").style.left = `calc(${pct.toFixed(2)}% - 1.5px)`;
      document.getElementById("arch-rail").setAttribute("aria-valuenow", String(Math.round(pct)));
      const idx = Math.min(4, Math.floor(progress));
      applyPhase(idx);
    }

    function raf(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.1, (ts - lastTs) / 1000);
      lastTs = ts;
      if (archPlaying) {
        progress = (progress + dt / PHASE_SEC) % 5;
        updateScrubber();
      }
      requestAnimationFrame(raf);
    }

    // Play / pause toggle
    const playBtn = document.getElementById("arch-play");
    const setPlaying = (on) => {
      archPlaying = on;
      card.classList.toggle("is-paused", !on);
      playBtn.setAttribute("aria-label", on ? "Pause architecture animation" : "Play architecture animation");
      playBtn.innerHTML = on
        ? '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>'
        : '<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M7 5v14l11-7z"/></svg>';
    };
    playBtn.addEventListener("click", () => setPlaying(!archPlaying));

    // Timeline rail click & drag
    const rail = document.getElementById("arch-rail");
    let railDrag = false;
    const seekRail = (clientX) => {
      const r = rail.getBoundingClientRect();
      const frac = Math.max(0, Math.min(0.999, (clientX - r.left) / r.width));
      progress = frac * 5;
      updateScrubber();
    };
    rail.addEventListener("pointerdown", (e) => {
      railDrag = true;
      rail.setPointerCapture(e.pointerId);
      setPlaying(false);
      seekRail(e.clientX);
    });
    rail.addEventListener("pointermove", (e) => { if (railDrag) seekRail(e.clientX); });
    rail.addEventListener("pointerup", () => { railDrag = false; });

    // Mode switcher pills
    document.querySelectorAll("#arch-mode-pills .pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        curMode = btn.dataset.mode;
        document.querySelectorAll("#arch-mode-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.mode === curMode));
        renderMarks();
        progress = 0;
        lastPhaseIdx = -1;
        applyPhase(0, true);
        updateScrubber();
      })
    );

    // Ora-style token hover inspection tooltips
    const showTip = (chip, clientX, clientY) => {
      const m = MODES[curMode];
      const kind = chip.dataset.tipKind;
      const idx = Number(chip.dataset.tipIdx || 0);
      let html = "";
      if (kind === "prompt" || kind === "instr") {
        html = `<strong>${kind === "prompt" ? "Sensor-Graph Prompt" : "Task Instruction"}</strong><div class="tip-meta">natural language \u00b7 arbitrary sensor graph</div><div>${m.promptText}</div>`;
      } else if (kind === "view") {
        const thumbs = [m.viewThumb, "assets/view_stereo.jpg", "assets/view_lidar.jpg", "assets/view_motion.jpg"];
        const thumb = thumbs[idx % thumbs.length];
        html = `<strong>${m.viewTitle}</strong><div class="tip-meta">${m.viewSpec}</div><div>Rendered weight-free under current graph G<sub>r</sub>.</div><img src="${thumb}" alt="View token preview" />`;
      } else if (kind === "imu") {
        html = `<strong>${m.imuTitle}</strong><div class="tip-meta">${m.imuSpec}</div><div>1 s window tokenized in 10-sample groups.</div>`;
      } else if (kind === "pair") {
        html = `<strong>${m.pairTitle}</strong><div class="tip-meta">${m.pairSpec}</div><div>Provides camera\u2013IMU rotation, clock &amp; bias priors.</div>`;
      } else if (kind === "slot" || kind === "num") {
        const names = ["Stereo / LiDAR\u2013cam (SO(3)/SE(3))", "Cam\u2013IMU rotation (SO(3))", "Cross-modal clock offset", "Focal & principal point", "IMU noise & gyro bias"];
        const nm = names[idx % names.length];
        html = `<strong>&lt;NUM&gt; Slot ${idx + 1}: ${nm}</strong><div class="tip-meta">fp32 direct-view CrossAttn \u2192 (v\u0302\u1d62, log b\u0302\u1d62)</div><div>Decoded continuously in 1 forward pass with Laplace scale b\u0302\u1d62.</div>`;
      } else {
        html = `<strong>Auxiliary Diagnosis Tokens</strong><div class="tip-meta">text cross-entropy aux. loss</div><div>Human-readable diagnosis emitted after parallel &lt;NUM&gt; slots.</div>`;
      }
      tip.innerHTML = html;
      const sr = stage.getBoundingClientRect();
      const tipW = Math.min(245, Math.max(180, sr.width - 16));
      const x = Math.max(8, Math.min(sr.width - tipW - 8, clientX - sr.left - tipW / 2));
      const y = Math.max(8, clientY - sr.top - 138);
      tip.style.left = `${x}px`;
      tip.style.top = `${y}px`;
      tip.classList.add("is-show");
      tip.setAttribute("aria-hidden", "false");
    };

    const hideTip = () => {
      svg.querySelectorAll(".ora-tok-chip.is-hover").forEach((c) => c.classList.remove("is-hover"));
      tip.classList.remove("is-show");
      tip.setAttribute("aria-hidden", "true");
    };

    svg.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const chip = e.target.closest(".ora-tok-chip");
      svg.querySelectorAll(".ora-tok-chip.is-hover").forEach((c) => { if (c !== chip) c.classList.remove("is-hover"); });
      if (chip) {
        chip.classList.add("is-hover");
        showTip(chip, e.clientX, e.clientY);
      } else {
        hideTip();
      }
    });
    svg.addEventListener("click", (e) => {
      const chip = e.target.closest(".ora-tok-chip");
      if (chip) {
        const wasOn = chip.classList.contains("is-hover") && tip.classList.contains("is-show");
        hideTip();
        if (!wasOn) {
          chip.classList.add("is-hover");
          const cr = chip.getBoundingClientRect();
          showTip(chip, cr.left + cr.width / 2, cr.top);
        }
      } else {
        hideTip();
      }
    });
    document.addEventListener("click", (e) => {
      if (!stage.contains(e.target)) hideTip();
    });
    svg.addEventListener("pointerleave", hideTip);

    applyPhase(0, true);
    updateScrubber();
    requestAnimationFrame(raf);
  }

  // ---------- 3c. Flagship Bull Chart Dashboard ("Where System -1 Stands") ----------
  function setupCanvas(id, hPx = 235) {
    const c = document.getElementById(id);
    if (!c) return null;
    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(240, c.parentElement ? c.parentElement.clientWidth - 28 : (c.getBoundingClientRect().width || 460));
    const rectW = c.getBoundingClientRect().width;
    const useW = rectW > 60 ? rectW : W;
    c.style.height = `${hPx}px`;
    c.width = Math.round(useW * dpr);
    c.height = Math.round(hPx * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, useW, hPx);
    return { ctx, W: useW, H: hPx };
  }

  function drawWrappedLegend(ctx, items, W, startY, fontPx = 10.5) {
    ctx.font = `700 ${fontPx}px sans-serif`;
    const sw = 10, gapSw = 5, gapItem = 14, rowH = fontPx + 7;
    const rows = [];
    let cur = [], curW = 0;
    const maxW = W - 12;
    for (const [nm, col] of items) {
      const iw = (col === "dash" ? 14 : sw) + gapSw + ctx.measureText(nm).width;
      if (cur.length && curW + gapItem + iw > maxW) {
        rows.push({ items: cur, w: curW });
        cur = [[nm, col, iw]];
        curW = iw;
      } else {
        if (cur.length) curW += gapItem;
        cur.push([nm, col, iw]);
        curW += iw;
      }
    }
    if (cur.length) rows.push({ items: cur, w: curW });

    ctx.textAlign = "left";
    rows.forEach((r, ri) => {
      let x = Math.max(6, (W - r.w) / 2);
      const y = startY + ri * rowH;
      for (const [nm, col, iw] of r.items) {
        if (col === "dash") {
          ctx.save();
          ctx.strokeStyle = "#b5aab8";
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(x, y + fontPx * 0.45); ctx.lineTo(x + 14, y + fontPx * 0.45); ctx.stroke();
          ctx.restore();
          ctx.fillStyle = "#cfc3cf";
          ctx.fillText(nm, x + 14 + gapSw, y + fontPx * 0.85);
        } else {
          ctx.fillStyle = col;
          ctx.fillRect(x, y + 1, sw, sw - 1);
          ctx.fillStyle = "#eae1ea";
          ctx.fillText(nm, x + sw + gapSw, y + fontPx * 0.85);
        }
        x += iw + gapItem;
      }
    });
    return startY + rows.length * rowH + 6;
  }

  function drawBullDashboard() {
    // 0. LEAD CHART 1 — Frontier VLM (Astra 6.3, high effort, 0-shot, 0 recorded tool calls) vs. SmO-0.1 & Compact v2
    const vlmEl = document.getElementById("bull-vlm-canvas");
    const availW = vlmEl ? (vlmEl.getBoundingClientRect().width || 320) : 900;
    const cols = availW < 620 ? 2 : (availW < 880 ? 3 : 6);
    const rows = Math.ceil(6 / cols);
    const vlmH = cols === 6 ? 275 : (cols === 3 ? 430 : 595);
    const c0 = setupCanvas("bull-vlm-canvas", vlmH);
    if (c0) {
      const { ctx, W, H } = c0;
      const colA = "#f59e0b", colLS = "#8b8394", colCmp = "#38bdf8", colSmO = "#ff3b2f";
      const compact = W < 520;
      const leg = [
        ["Astra 6.3 (high, 0-shot)", colA],
        ["Internal LS (he_ls)", colLS],
        ["Compact v2 (51M)", colCmp],
        ["SmO-0.1 (0.53B)", colSmO],
        ["Do-nothing k\u2080", "dash"],
      ];
      const gridTop = drawWrappedLegend(ctx, leg, W, 4, compact ? 9.8 : 10.5);

      const panels = [
        {
          title: "Stereo Rot. (\u00b0)", sub: "n=18 (k\u2080 1.31\u00b0)", max: 1.78, k0: 1.3148, badge: "5.5\u00d7 lower",
          bars: [{ v: 1.3582, c: colA, t: "1.36" }, { v: 0.6591, c: colCmp, t: "0.66" }, { v: 0.2463, c: colSmO, t: "0.25", hi: true }],
        },
        {
          title: "LiDAR Rot. (\u00b0)", sub: "n=12 (k\u2080 2.09\u00b0)", max: 2.60, k0: 2.0887, badge: "2.3\u00d7 lower",
          bars: [{ v: 1.4551, c: colA, t: "1.46" }, { v: 0.9713, c: colCmp, t: "0.97" }, { v: 0.6356, c: colSmO, t: "0.64", hi: true }],
        },
        {
          title: "LiDAR Trans. (cm)", sub: "n=12 (k\u2080 4.97)", max: 14.8, k0: 4.9719, badge: "2.4\u00d7 lower",
          bars: [{ v: 11.7656, c: colA, t: "11.8" }, { v: 4.9608, c: colCmp, t: "4.96" }, { v: 4.9214, c: colSmO, t: "4.92", hi: true }],
        },
        {
          title: "Cam\u2013IMU (\u00b0)", sub: "n=12 (k\u2080 0.56\u00b0)", max: 5.55, k0: 0.5599, badge: "5.5\u00d7 lower",
          bars: [{ v: 4.2654, c: colA, t: "4.27" }, { v: 1.3296, c: colLS, t: "1.33" }, { v: 0.7149, c: colCmp, t: "0.71" }, { v: 0.7697, c: colSmO, t: "0.77", hi: true }],
        },
        {
          title: "Clock (ms)", sub: "n=12 (k\u2080 70.5 off)", max: 4.25, k0: null, badge: "1D lag table", badgeCol: "#fbbf24",
          bars: [{ v: 1.5797, c: colA, t: "1.58" }, { v: 3.0818, c: colLS, t: "3.08" }, { v: 3.0021, c: colCmp, t: "3.00" }, { v: 2.7996, c: colSmO, t: "2.80", hi: true }],
        },
        {
          title: "Duration (s, log)", sub: "cloud vs GPU fwd", log: true, lo: 0.08, hiLog: 1200, badge: "633\u20131,240\u00d7 ratio",
          pairs: [
            { lbl: "St", a: 162.545, s: 0.25698 },
            { lbl: "LC", a: 253.720, s: 0.204685 },
            { lbl: "IC", a: 211.421, s: 0.275185 },
          ],
        },
      ];

      const padX = compact ? 4 : 8, gapX = compact ? 8 : 10, gapY = 10;
      const pw = (W - 2 * padX - gapX * (cols - 1)) / cols;
      const ph = (H - gridTop - 6 - gapY * (rows - 1)) / rows;

      panels.forEach((p, pi) => {
        const col = pi % cols;
        const row = Math.floor(pi / cols);
        const x0 = padX + col * (pw + gapX);
        const y0 = gridTop + row * (ph + gapY);
        const plotT = y0 + 28;
        const plotB = y0 + ph - 34;
        const plotH = Math.max(54, plotB - plotT);

        // Subtle panel frame
        ctx.fillStyle = "rgba(255,255,255,0.025)";
        ctx.fillRect(x0, y0, pw, ph);
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x0, y0, pw, ph);

        // Badge at top of panel
        ctx.fillStyle = p.badgeCol || "#ff8e80";
        ctx.font = `900 ${compact ? 10 : 10.5}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(p.badge, x0 + pw / 2, y0 + 15);

        // Baseline
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.beginPath(); ctx.moveTo(x0 + 8, plotB); ctx.lineTo(x0 + pw - 8, plotB); ctx.stroke();

        if (!p.log) {
          const n = p.bars.length;
          const bGap = 5;
          const bw = Math.min(26, (pw - 22 - (n - 1) * bGap) / n);
          const totalW = n * bw + (n - 1) * bGap;
          const bx0 = x0 + (pw - totalW) / 2;

          if (p.k0 != null) {
            const ky = plotB - (p.k0 / p.max) * plotH;
            ctx.save();
            ctx.strokeStyle = "rgba(215, 206, 218, 0.72)";
            ctx.lineWidth = 1.25;
            ctx.setLineDash([4, 3]);
            ctx.beginPath(); ctx.moveTo(x0 + 6, ky); ctx.lineTo(x0 + pw - 6, ky); ctx.stroke();
            ctx.restore();
          }

          p.bars.forEach((b, bi) => {
            const x = bx0 + bi * (bw + bGap);
            const bh = Math.max(2, (b.v / p.max) * plotH);
            const y = plotB - bh;
            if (b.hi) {
              const gr = ctx.createLinearGradient(0, y, 0, plotB);
              gr.addColorStop(0, "#ff5745"); gr.addColorStop(1, "#bd1417");
              ctx.fillStyle = gr;
            } else {
              ctx.fillStyle = b.c;
            }
            ctx.fillRect(x, y, bw, bh);
            ctx.fillStyle = b.hi ? "#ff9c8c" : "#dcd2de";
            ctx.font = b.hi ? "900 10px sans-serif" : "700 9.5px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(b.t, x + bw / 2, y - 4);
          });
        } else {
          const logLo = Math.log10(p.lo), logHi = Math.log10(p.hiLog);
          const yLog = (v) => plotB - ((Math.log10(v) - logLo) / (logHi - logLo)) * plotH;
          for (const g of [1, 10, 100]) {
            const gy = yLog(g);
            ctx.strokeStyle = "rgba(255,255,255,0.08)";
            ctx.beginPath(); ctx.moveTo(x0 + 6, gy); ctx.lineTo(x0 + pw - 6, gy); ctx.stroke();
          }
          const gw = (pw - 14) / p.pairs.length;
          const bw = Math.min(14, gw * 0.36);
          p.pairs.forEach((pr, k) => {
            const cx = x0 + 7 + gw * (k + 0.5);
            const yA = yLog(pr.a), yS = yLog(pr.s);
            ctx.fillStyle = colA;
            ctx.fillRect(cx - bw - 1.5, yA, bw, Math.max(2, plotB - yA));
            const gr = ctx.createLinearGradient(0, yS, 0, plotB);
            gr.addColorStop(0, "#ff5745"); gr.addColorStop(1, "#bd1417");
            ctx.fillStyle = gr;
            ctx.fillRect(cx + 1.5, yS, bw, Math.max(2, plotB - yS));
            ctx.textAlign = "center";
            ctx.font = "700 9px sans-serif";
            ctx.fillStyle = "#fbbf24";
            ctx.fillText(`${Math.round(pr.a)}s`, cx - bw / 2 - 1.5, yA - 3);
            ctx.font = "900 9px sans-serif";
            ctx.fillStyle = "#ff9c8c";
            ctx.fillText(pr.s.toFixed(2).replace(/^0/, ""), cx + bw / 2 + 1.5, yS - 3);
          });
        }

        // Panel title & sub-caption at bottom
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${compact ? 10 : 10.5}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(p.title, x0 + pw / 2, plotB + 15);
        ctx.fillStyle = "#9c90a0";
        ctx.font = `700 ${compact ? 9 : 9.5}px sans-serif`;
        ctx.fillText(p.sub, x0 + pw / 2, plotB + 27);
      });
    }

    // 1. Downstream SLAM Recovery (36 Paired Joint-Corruption Cases, Pure Unified Stage-4b)
    const c1 = setupCanvas("bull-slam-canvas", 240);
    if (c1) {
      const { ctx, W, H } = c1;
      const groups = [
        { label: "OKVIS2-X Online", vals: [1, 15, 31], tags: ["Perturbed", "Classical", "SmO-0.1+f"] },
        { label: "OpenVINS Fixed", vals: [0, 2, 19], tags: ["Perturbed", "Classical", "SmO-0.1+f"] },
      ];
      const colors = ["#574d5c", "#f59e0b", "#ff3b2f"];
      const padT = drawWrappedLegend(ctx, [["Perturbed", colors[0]], ["Classical (cam0+1)", colors[1]], ["SmO-0.1 + focal", colors[2]]], W, 4, W < 400 ? 9.8 : 10.5) + 12;
      const padL = 32, padR = 14, padB = 34;
      const plotW = W - padL - padR, plotH = H - padT - padB;

      // Grid lines (0, 12, 24, 36)
      ctx.font = "700 10.5px sans-serif";
      ctx.textAlign = "right";
      for (const v of [0, 12, 24, 36]) {
        const y = padT + (1 - v / 36) * plotH;
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillStyle = "#9c90a0";
        ctx.fillText(String(v), padL - 7, y + 4);
      }

      const gw = plotW / groups.length;
      const bw = Math.min(38, gw * 0.22);
      const gap = W < 400 ? 5 : 8;
      groups.forEach((g, gi) => {
        const cx = padL + gw * (gi + 0.5);
        const startX = cx - (3 * bw + 2 * gap) / 2;
        g.vals.forEach((v, vi) => {
          const bh = (v / 36) * plotH;
          const x = startX + vi * (bw + gap);
          const y = padT + plotH - bh;
          if (vi === 2) {
            const gr = ctx.createLinearGradient(0, y, 0, padT + plotH);
            gr.addColorStop(0, "#ff5745"); gr.addColorStop(1, "#bd1417");
            ctx.fillStyle = gr;
          } else {
            ctx.fillStyle = colors[vi];
          }
          ctx.fillRect(x, y, bw, Math.max(2, bh));
          ctx.fillStyle = vi === 2 ? "#ff9c8c" : "#cfc3cf";
          ctx.font = vi === 2 ? "900 11px sans-serif" : "700 10px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`${v}/36`, x + bw / 2, y - 5);
        });
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${W < 400 ? 11 : 12}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(g.label, cx, H - 12);
      });
    }

    // 2. 1-Second Cold-Start Clock Recovery (n = 320 physically clipped 1 s clips)
    const c2 = setupCanvas("bull-short-canvas", 240);
    if (c2) {
      const { ctx, W, H } = c2;
      const seqs = [
        { name: "room5", cl: 20.1048, smo: 2.7461, fail: "45% fail" },
        { name: "MH_02", cl: 30.0000, smo: 3.6858, fail: "44% fail" },
        { name: "V2_02", cl: 30.0000, smo: 2.8767, fail: "49% fail" },
        { name: "Hilti", cl: 30.0000, smo: 3.3025, fail: "100% fail" },
      ];
      const padT = drawWrappedLegend(ctx, [["Classical (1 s)", "#f59e0b"], ["SmO-0.1 (100% output)", "#38bdf8"]], W, 4, W < 400 ? 9.8 : 10.5) + 12;
      const padL = 32, padR = 12, padB = 40;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const maxV = 34;

      ctx.font = "700 10.5px sans-serif";
      ctx.textAlign = "right";
      for (const v of [0, 10, 20, 30]) {
        const y = padT + (1 - v / maxV) * plotH;
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillStyle = "#9c90a0";
        ctx.fillText(`${v}`, padL - 7, y + 4);
      }

      const gw = plotW / seqs.length;
      const bw = Math.min(26, gw * 0.34);
      seqs.forEach((s, i) => {
        const cx = padL + gw * (i + 0.5);
        const x1 = cx - bw - 2, x2 = cx + 2;
        const h1 = (s.cl / maxV) * plotH, h2 = (s.smo / maxV) * plotH;
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(x1, padT + plotH - h1, bw, h1);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(x2, padT + plotH - h2, bw, h2);
        ctx.textAlign = "center";
        ctx.font = "700 9.5px sans-serif";
        ctx.fillStyle = "#fbbf24";
        ctx.fillText(`${s.cl.toFixed(0)}ms`, x1 + bw / 2, padT + plotH - h1 - 5);
        ctx.font = "900 10.5px sans-serif";
        ctx.fillStyle = "#7dd3fc";
        ctx.fillText(`${s.smo.toFixed(1)}`, x2 + bw / 2, padT + plotH - h2 - 5);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 10.5px sans-serif";
        ctx.fillText(s.name, cx, H - 22);
        ctx.fillStyle = "#ff8e80";
        ctx.font = "700 9px sans-serif";
        ctx.fillText(s.fail, cx, H - 8);
      });
    }

    // 3. Learned Backbone vs. Internal Geometric Hand-Eye LS Solver (B.10 Identical Noisy Batches)
    const c3 = setupCanvas("bull-solver-canvas", 240);
    if (c3) {
      const { ctx, W, H } = c3;
      const narrow = W < 420;
      const seqs = [
        { name: narrow ? "MH_02" : "EuRoC MH_02", ls: 1.008, smo: 0.531, pct: "\u221247%" },
        { name: narrow ? "room5" : "TUM-VI room5", ls: 1.461, smo: 0.573, pct: "\u221261%" },
        { name: "Hilti", ls: 1.327, smo: 0.801, pct: "\u221240%" },
      ];
      const padT = drawWrappedLegend(ctx, [["Internal LS Solver", "#7a7280"], ["SmO-0.1 Full Model", "#10b981"]], W, 4, narrow ? 9.8 : 10.5) + 12;
      const padL = 36, padR = 12, padB = 40;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const maxV = 1.75;

      ctx.font = "700 10.5px sans-serif";
      ctx.textAlign = "right";
      for (const v of [0, 0.5, 1.0, 1.5]) {
        const y = padT + (1 - v / maxV) * plotH;
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillStyle = "#9c90a0";
        ctx.fillText(`${v.toFixed(1)}\u00b0`, padL - 6, y + 4);
      }

      const gw = plotW / seqs.length;
      const bw = Math.min(32, gw * 0.30);
      seqs.forEach((s, i) => {
        const cx = padL + gw * (i + 0.5);
        const x1 = cx - bw - 3, x2 = cx + 3;
        const h1 = (s.ls / maxV) * plotH, h2 = (s.smo / maxV) * plotH;
        ctx.fillStyle = "#6c6373";
        ctx.fillRect(x1, padT + plotH - h1, bw, h1);
        ctx.fillStyle = "#10b981";
        ctx.fillRect(x2, padT + plotH - h2, bw, h2);
        ctx.textAlign = "center";
        ctx.font = "700 10px sans-serif";
        ctx.fillStyle = "#cfc3cf";
        ctx.fillText(`${s.ls.toFixed(2)}\u00b0`, x1 + bw / 2, padT + plotH - h1 - 5);
        ctx.font = "900 10.5px sans-serif";
        ctx.fillStyle = "#6ee7b7";
        ctx.fillText(`${s.smo.toFixed(2)}\u00b0`, x2 + bw / 2, padT + plotH - h2 - 5);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 11px sans-serif";
        ctx.fillText(s.name, cx, H - 22);
        ctx.fillStyle = "#34d399";
        ctx.font = "900 10.5px sans-serif";
        ctx.fillText(s.pct, cx, H - 7);
      });
    }

    // 4. Working Zone Curve (Sensor-Layer Loop Envelope)
    const c4 = setupCanvas("bull-zone-canvas", 240);
    if (c4) {
      const { ctx, W, H } = c4;
      const xs = [0.03, 0.1, 0.3, 1, 2, 3, 4.5];
      const padT = drawWrappedLegend(ctx, [["Perturbed", "#7a7280"], ["Classical", "#f59e0b"], ["SmO-0.1", "#ff3b2f"], ["SmO-0.1+f", "#10b981"]], W, 4, W < 400 ? 9.5 : 10) + 6;
      const padL = 40, padR = 16, padB = 30;
      const xPos = (i) => padL + (i / (xs.length - 1)) * (W - padL - padR);
      const yPos = (v) => padT + (1 - v / 105) * (H - padT - padB);

      // 83.3% (5/6) target zone band
      ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
      ctx.fillRect(padL, padT, W - padL - padR, yPos(83.3) - padT);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(padL, yPos(83.3)); ctx.lineTo(W - padR, yPos(83.3)); ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = `700 ${W < 380 ? 9.5 : 10.5}px sans-serif`;
      ctx.textAlign = "right";
      for (const v of [0, 25, 50, 75, 100]) {
        const y = yPos(v);
        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillStyle = "#9c90a0";
        ctx.fillText(`${v}%`, padL - 5, y + 4);
      }
      ctx.textAlign = "center";
      xs.forEach((s, i) => ctx.fillText(`${s}\u00d7`, xPos(i), H - 8));

      const series = [
        { vals: [100.0, 83.3, 83.3, 0.0, 0.0, 0.0, 0.0], color: "#7a7280", dash: [4, 4], w: 2 },
        { vals: [100.0, 91.7, 91.7, 91.7, 75.0, 55.6, 30.6], color: "#f59e0b", dash: [], w: 2.3 },
        { vals: [100.0, 91.7, 91.7, 100.0, 94.4, 66.7, 0.0], color: "#ff3b2f", dash: [], w: 2.8 },
        { vals: [100.0, 100.0, 100.0, 97.2, 91.7, 83.3, 27.8], color: "#10b981", dash: [], w: 3.0 },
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
        s.vals.forEach((v, i) => { ctx.beginPath(); ctx.arc(xPos(i), yPos(v), 3.6, 0, Math.PI * 2); ctx.fill(); });
        ctx.restore();
      }
    }
  }

  // ---------- 4. Concise Results ----------
  function renderResultTab(tab) {
    document.querySelectorAll("#res-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    const panel = document.getElementById("res-panel");

    if (tab === "openvins" || tab === "okvis") {
      const rows = tab === "openvins"
        ? [
            { lbl: "Standalone Classical cam0+1 (fixed)", val: 2, max: 36, ours: false },
            { lbl: "SmO-0.1, 5 iters+f (fixed)", val: 19, max: 36, ours: true },
            { lbl: "Two-Pass OpenVINS (fixed, SLAM-assisted)", val: 34, max: 36, ours: false },
            { lbl: "SmO-0.1, 1 pass (online)", val: 35, max: 36, ours: true },
            { lbl: "SmO-0.1, 5 iters+f (online)", val: 33, max: 36, ours: true },
            { lbl: "Standalone Classical cam0+1 (online)", val: 35, max: 36, ours: false },
          ]
        : [
            { lbl: "Perturbed (online)", val: 1, max: 36, ours: false },
            { lbl: "Standalone Classical cam0+1 (online)", val: 15, max: 36, ours: false },
            { lbl: "SmO-0.1, 1 pass (online)", val: 16, max: 36, ours: true },
            { lbl: "SmO-0.1, 5 iters (online)", val: 20, max: 36, ours: true },
            { lbl: "SmO-0.1, 5 iters+f (online)", val: 31, max: 36, ours: true },
            { lbl: "Two-Pass OpenVINS (online, SLAM-assisted)", val: 32, max: 36, ours: false },
          ];
      panel.innerHTML = `<div class="bars">${rows.map((r) => `
        <div class="bar-row">
          <div class="bar-lbl ${r.ours ? "ours" : ""}">${r.lbl}</div>
          <div class="bar-bg"><div class="bar-fill ${r.ours ? "ours" : ""}" style="width:${(r.val / r.max) * 100}%"></div></div>
          <div class="bar-val ${r.ours ? "ours" : ""}">${r.val} / ${r.max}</div>
        </div>`).join("")}</div>`;
      return;
    }

    panel.innerHTML = `
      <canvas id="zone-canvas"></canvas>
      <div class="traj-legend" style="margin-top:12px">
        <span><i class="dot" style="background:#7a7280"></i>Perturbed (0.3&times;)</span>
        <span><i class="dot" style="background:#ff9f2e"></i>Standalone Classical cam0+1 (1&times;)</span>
        <span><i class="dot" style="background:#ff3b2f"></i>SmO-0.1 (2&times; &middot; 34/36 at s=2)</span>
        <span><i class="dot" style="background:#10b981"></i>SmO-0.1 + focal est. (3&times; &middot; 30/36 at s=3)</span>
      </div>`;
    requestAnimationFrame(drawZoneCanvas);
  }

  function drawZoneCanvas() {
    const c = document.getElementById("zone-canvas");
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const W = c.getBoundingClientRect().width || 700;
    const narrow = W < 440;
    const H = narrow ? 225 : 270;
    c.style.height = `${H}px`;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const xs = [0.03, 0.1, 0.3, 1, 2, 3, 4.5];
    const padL = narrow ? 38 : 48, padR = narrow ? 14 : 24, padT = 20, padB = 32;
    const xPos = (i) => padL + (i / (xs.length - 1)) * (W - padL - padR);
    const yPos = (v) => padT + (1 - v / 105) * (H - padT - padB);

    ctx.fillStyle = "rgba(16, 185, 129, 0.12)";
    ctx.fillRect(padL, padT, W - padL - padR, yPos(83.3) - padT);
    ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(padL, yPos(83.3)); ctx.lineTo(W - padR, yPos(83.3)); ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#b0a4b0";
    ctx.font = `700 ${narrow ? 9.8 : 11}px sans-serif`;
    ctx.textAlign = "right";
    for (const v of [0, 25, 50, 75, 100]) {
      const y = yPos(v);
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(`${v}%`, padL - 6, y + 4);
    }
    ctx.textAlign = "center";
    xs.forEach((s, i) => ctx.fillText(`${s}\u00d7`, xPos(i), H - 10));

    const series = [
      { vals: [100.0, 83.3, 83.3, 0.0, 0.0, 0.0, 0.0], color: "#7a7280", dash: [4, 4], w: 2 },
      { vals: [100.0, 91.7, 91.7, 91.7, 75.0, 55.6, 30.6], color: "#ff9f2e", dash: [], w: 2.4 },
      { vals: [100.0, 91.7, 91.7, 100.0, 94.4, 66.7, 0.0], color: "#ff3b2f", dash: [], w: 3 },
      { vals: [100.0, 100.0, 100.0, 97.2, 91.7, 83.3, 27.8], color: "#10b981", dash: [], w: 3 },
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
    initOraArchitecture();

    document.querySelectorAll("#video-pills .pill").forEach((btn) =>
      btn.addEventListener("click", () => loadDemo(btn.dataset.demo))
    );
    document.querySelectorAll("#proto-pills .pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        curProto = btn.dataset.proto;
        document.querySelectorAll("#proto-pills .pill").forEach((b) => b.classList.toggle("active", b.dataset.proto === curProto));
        updateAteLabels();
        renderFrame(Number(document.getElementById("time-slider").value));
      })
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

    loadDemo("room5_s01").then(startLoop);
    drawBullDashboard();
    renderResultTab("okvis");
    window.addEventListener("resize", () => {
      drawBullDashboard();
      if (demoData) renderFrame(Number(document.getElementById("time-slider").value));
      if (document.getElementById("zone-canvas")) drawZoneCanvas();
    });
  });
})();
