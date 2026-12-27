/* 力衡 · 理论力学交互实验室 —— 画布与交互实验 */
(function () {
  "use strict";

  const C = {
    ink: "#1d2426", muted: "#5f6b6c", faint: "#9aa3a1",
    red: "#c4532d", blue: "#2f5f8f", green: "#3f7d5a", amber: "#b07a2a",
    paper: "#fbf8f1", line: "#d9d2c2", grid: "rgba(60,80,80,.06)", wood: "#8a6a45"
  };
  const FONT = '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';

  /* ---------- 通用绘图工具 ---------- */
  function arrow(ctx, x1, y1, x2, y2, color, width = 2.6, head = 11) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 1) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
    const bx = x2 - head * Math.cos(ang), by = y2 - head * Math.sin(ang);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx, by); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(bx - head * 0.42 * Math.sin(ang) * -1, by - head * 0.42 * Math.cos(ang) * -1);
    ctx.lineTo(bx + head * 0.42 * Math.sin(ang) * -1, by + head * 0.42 * Math.cos(ang) * -1);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function arrowLabel(ctx, text, x1, y1, x2, y2, t, color, offX = 0, offY = 0) {
    const x = x1 + (x2 - x1) * t + offX, y = y1 + (y2 - y1) * t + offY;
    chip(ctx, text, x, y, color);
  }
  function chip(ctx, text, x, y, color, bg = "rgba(251,248,241,.9)") {
    ctx.save();
    ctx.font = "700 13px " + FONT;
    const w = ctx.measureText(text).width + 12, h = 22;
    ctx.fillStyle = bg;
    roundRect(ctx, x - w / 2, y - h / 2, w, h, 6); ctx.fill();
    ctx.fillStyle = color; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + 0.5);
    ctx.restore();
  }
  function label(ctx, text, x, y, color = C.ink, font = "600 13px " + FONT, align = "left", baseline = "middle") {
    ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = baseline; ctx.fillText(text, x, y); ctx.restore();
  }
  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y); ctx.lineTo(x + w - rr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr); ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr); ctx.quadraticCurveTo(x, y, x + rr, y); ctx.closePath();
  }
  function line(ctx, x1, y1, x2, y2, color, width = 2, dash) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function dot(ctx, x, y, r, color, stroke = C.paper) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
    if (stroke) { ctx.lineWidth = 2; ctx.strokeStyle = stroke; ctx.stroke(); } ctx.restore();
  }
  function grid(ctx, W, H, step = 34) {
    ctx.save(); ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    for (let x = step; x < W; x += step) { ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke(); }
    for (let y = step; y < H; y += step) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke(); }
    ctx.restore();
  }
  function hatches(ctx, x1, y1, x2, y2, count, len, color, angle) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 1.2;
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len * Math.cos(angle), y + len * Math.sin(angle)); ctx.stroke();
    }
    ctx.restore();
  }
  function paper(ctx, W, H) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
    grid(ctx, W, H);
  }
  function tone(ctx, x, y, radius, color) {
    const g = ctx.createRadialGradient(x - radius * 0.3, y - radius * 0.3, radius * 0.15, x, y, radius);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.25, color); g.addColorStop(1, color);
    return g;
  }
  function slider(id, labelText, min, max, step, value, unit) {
    return `<label class="ctl"><span class="ctl-label"><span>${labelText}</span><output id="${id}-out">${value}${unit || ""}</output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  }
  function stageEl(root, H) {
    const stage = document.createElement("div"); stage.className = "lab-stage";
    const canvas = document.createElement("canvas"); canvas.className = "lab-canvas";
    canvas.style.height = H + "px"; canvas.setAttribute("role", "img");
    stage.appendChild(canvas); root.appendChild(stage);
    const ctx = canvas.getContext("2d");
    let W = 600; const Hl = H;
    function fit() {
      W = Math.max(280, Math.round(stage.clientWidth));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(Hl * dpr);
      canvas.style.width = W + "px"; canvas.style.height = Hl + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (canvas._redraw) canvas._redraw();
    }
    const ro = new ResizeObserver(fit); ro.observe(stage);
    fit();
    return { stage, canvas, ctx, getW: () => W, getH: () => Hl, ro, fit };
  }

  /* ============================================================
     01 斜面滑块受力分析
  ============================================================ */
  const inclineLab = {
    id: "incline", no: "01", name: "斜面滑块受力分析", en: "Inclined Plane",
    tag: "静力学 · 第 2 / 5 章", short: "拖动角度、摩擦因数与质量，实时看重力分解、支持力与摩擦力如何变化，判断物块到底会不会滑。",
    tasks: ["把 θ 调到 20°、μ 保持 0.2，物块静止还是下滑？再把 θ 调到 30° 观察判据的变化。", "减小 μ 到 0.1，观察最大静摩擦力与下滑分力的对比。", "改变质量 m，看看加速度 a 是否随质量变化。"],
    principle: String.raw`物块在斜面上只受重力 $G=mg$、支持力 $N$ 与摩擦力 $f$。沿斜面与垂直斜面分解：$G_\parallel=mg\sin\theta$，$G_\perp=mg\cos\theta$，故 $N=mg\cos\theta$。若 $\tan\theta\le\mu$，静摩擦力可以与下滑分力平衡，物块保持静止，此时 $f=mg\sin\theta$；若 $\tan\theta>\mu$，最大静摩擦力不足以平衡下滑分力，物块下滑，$f=\mu N$，加速度 $a=g(\sin\theta-\mu\cos\theta)$。`,
    formulas: [String.raw`N=mg\cos\theta,\quad G_\parallel=mg\sin\theta`, String.raw`\text{静止判据：}\tan\theta\le\mu`, String.raw`\text{下滑时：}a=g(\sin\theta-\mu\cos\theta)`],
    mount(root) {
      const wrap = document.createElement("div"); wrap.className = "lab-grid"; root.appendChild(wrap);
      const stage = document.createElement("div"); stage.className = "lab-stage"; wrap.appendChild(stage);
      const panel = document.createElement("aside"); panel.className = "lab-controls"; wrap.appendChild(panel);
      const canvas = document.createElement("canvas"); canvas.className = "lab-canvas"; canvas.style.height = "450px"; stage.appendChild(canvas);
      const ctx = canvas.getContext("2d"); let W = 600, H = 450;
      const P = { theta: 30, mu: 0.2, m: 2 };

      panel.innerHTML = `
        <div class="ctl-head"><span>参数调节</span><span class="mono">θ · μ · m</span></div>
        ${slider("inc-th", "倾角 θ", 10, 45, 0.5, 30, "°")}
        ${slider("inc-mu", "摩擦因数 μ", 0, 0.6, 0.01, 0.2, "")}
        ${slider("inc-m", "物块质量 m", 1, 10, 0.5, 2, " kg")}
        <div class="ctl-note">重力加速度取 g = 10 m/s²。判据 tanθ ≤ μ 时为静止，此时摩擦力由平衡条件决定；否则按滑动摩擦 f = μN 计算。</div>
        <div class="readouts" id="inc-read"></div>`;

      function calc() {
        const th = P.theta * Math.PI / 180, G = P.m * 10;
        const Gp = G * Math.sin(th), Gn = G * Math.cos(th), N = Gn, fmax = P.mu * N || 0;
        const isStatic = Math.tan(th) <= P.mu + 1e-12;
        const f = isStatic ? Gp : P.mu * N;
        const a = isStatic ? 0 : 10 * (Math.sin(th) - P.mu * Math.cos(th));
        return { th, G, Gp, Gn, N, fmax, f, a, isStatic };
      }
      function readouts() {
        const c = calc();
        document.getElementById("inc-read").innerHTML = `
          <div class="ro"><span>重力 G</span><b>${c.G.toFixed(1)} N</b></div>
          <div class="ro"><span>支持力 N</span><b>${c.N.toFixed(1)} N</b></div>
          <div class="ro"><span>下滑分力 G∥</span><b>${c.Gp.toFixed(1)} N</b></div>
          <div class="ro"><span>最大静摩擦 μN</span><b>${c.fmax.toFixed(1)} N</b></div>
          <div class="ro"><span>实际摩擦力 f</span><b>${c.f.toFixed(1)} N</b></div>
          <div class="ro"><span>加速度 a</span><b>${c.a.toFixed(2)} m/s²</b></div>
          <div class="ro wide ${c.isStatic ? "ok" : "warn"}"><span>状态判据</span><b>${c.isStatic ? "tanθ ≤ μ，物块静止" : "tanθ > μ，物块下滑"}</b></div>`;
      }
      canvas._redraw = draw;
      function draw() {
        paper(ctx, W, H);
        const c = calc();
        const groundY = H - 48, th = c.th, tan = Math.tan(th);
        const maxBase = (groundY - 72) / Math.max(tan, 0.05);
        const base = Math.min(W - 150, 520, Math.max(180, maxBase));
        const x2 = W - 62, y2 = groundY, x1 = x2 - base, y1 = groundY - base * tan;
        // 地面
        line(ctx, 20, groundY, W - 20, groundY, C.ink, 2.4);
        hatches(ctx, 24, groundY + 2, W - 24, groundY + 2, Math.round(W / 26), 10, C.faint, Math.PI / 4);
        // 斜面（楔形）
        ctx.save();
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x1, y2); ctx.closePath();
        ctx.fillStyle = "rgba(180,170,150,.22)"; ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
        ctx.restore();
        // 角度弧
        ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.6; ctx.beginPath();
        ctx.arc(x2, y2, 46, Math.PI - th, Math.PI); ctx.stroke(); ctx.restore();
        label(ctx, "θ = " + P.theta.toFixed(1) + "°", x2 - 66, y2 - 18, C.muted, "600 13px " + FONT, "right");
        // 物块
        const lenS = Math.hypot(base, y1 - y2);
        const dx = (x2 - x1) / lenS, dy = (y2 - y1) / lenS; // 沿斜面向下
        const nx = dy, ny = -dx; // 外法线（离开楔形）
        const tPos = 0.46;
        const sx = x2 - tPos * base, sy = y2 - tPos * (y2 - y1);
        const half = 23;
        const bx = sx + nx * (half + 2), by = sy + ny * (half + 2);
        ctx.save();
        ctx.translate(bx, by); ctx.rotate(Math.atan2(dy, dx));
        ctx.fillStyle = "#e7dcc8"; ctx.strokeStyle = C.ink; ctx.lineWidth = 2.2;
        roundRect(ctx, -half, -half, half * 2, half * 2, 6); ctx.fill(); ctx.stroke();
        label(ctx, "m", 0, 1, C.ink, "700 15px Georgia, serif", "center");
        ctx.restore();
        // 矢量
        const scale = 80 / Math.max(c.G, 18);
        const gEnd = [bx, by + c.G * scale];
        // 重力分解（虚线）
        const gpEnd = [bx + dx * c.Gp * scale, by + dy * c.Gp * scale];
        const gnEnd = [bx - nx * c.Gn * scale, by - ny * c.Gn * scale];
        arrow(ctx, bx, by, gpEnd[0], gpEnd[1], C.faint, 2, 9);
        arrow(ctx, bx, by, gnEnd[0], gnEnd[1], C.faint, 2, 9);
        arrowLabel(ctx, "G∥", bx, by, gpEnd[0], gpEnd[1], 0.62, C.muted, 14, 12);
        arrowLabel(ctx, "G⊥", bx, by, gnEnd[0], gnEnd[1], 0.62, C.muted, -14, -12);
        arrow(ctx, bx, by, gEnd[0], gEnd[1], C.red, 3, 12);
        arrowLabel(ctx, "G", bx, by, gEnd[0], gEnd[1], 0.86, C.red, 14, 10);
        // 支持力
        const nEnd = [bx + nx * c.N * scale, by + ny * c.N * scale];
        arrow(ctx, bx, by, nEnd[0], nEnd[1], C.blue, 3, 12);
        arrowLabel(ctx, "N", bx, by, nEnd[0], nEnd[1], 0.84, C.blue, 14, -10);
        // 摩擦力：沿斜面向上
        if (c.f > 0.05) {
          const fEnd = [bx - dx * c.f * scale, by - dy * c.f * scale];
          arrow(ctx, bx, by, fEnd[0], fEnd[1], c.isStatic ? C.amber : C.green, 3, 12);
          arrowLabel(ctx, "f", bx, by, fEnd[0], fEnd[1], 0.86, c.isStatic ? C.amber : C.green, -4, -16);
        }
        // 状态徽标
        const badge = c.isStatic ? "静止 · 静摩擦力平衡下滑分力" : "下滑 · 滑动摩擦力 f = μN";
        ctx.save(); ctx.fillStyle = c.isStatic ? "rgba(63,125,90,.12)" : "rgba(196,83,45,.12)";
        roundRect(ctx, 16, 14, 240, 30, 15); ctx.fill(); ctx.restore();
        dot(ctx, 34, 29, 4.5, c.isStatic ? C.green : C.red, null);
        label(ctx, badge, 46, 30, c.isStatic ? C.green : C.red, "700 13px " + FONT);
        // 图例
        label(ctx, "灰虚线：重力的两个分力", W - 20, H - 20, C.muted, "500 12px " + FONT, "right");
      }
      function bind(id, key, fmt) {
        const el = document.getElementById(id), out = document.getElementById(id + "-out");
        el.addEventListener("input", () => {
          P[key] = parseFloat(el.value); out.textContent = fmt(P[key]); readouts(); draw();
        });
      }
      bind("inc-th", "theta", v => v.toFixed(1) + "°");
      bind("inc-mu", "mu", v => v.toFixed(2));
      bind("inc-m", "m", v => v + " kg");
      readouts(); draw();
      const ro = new ResizeObserver(() => {
        const w = Math.max(300, Math.round(stage.clientWidth)); const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = w; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        canvas.style.width = W + "px"; canvas.style.height = H + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
      });
      ro.observe(stage);
      requestAnimationFrame(() => { W = Math.max(300, Math.round(stage.clientWidth)); canvas._redraw && draw(); });
      return () => ro.disconnect();
    }
  };

  /* ============================================================
     02 小船渡河 · 速度合成
  ============================================================ */
  const riverLab = {
    id: "river", no: "02", name: "小船渡河 · 速度合成", en: "Relative Velocity",
    tag: "运动学 · 第 8 章", short: "以流动的水为动系，看相对速度、牵连速度与绝对速度如何合成，渡河时间与漂移距离一目了然。",
    tasks: ["保持船速 4 m/s，把水流从 0 加到 5 m/s，观察漂移距离如何变化。", "把船速调到 2 m/s，渡河时间变长还是变短？", "想一想：若船头斜向上游，能否让航线垂直于河岸？需要满足什么条件？"],
    principle: String.raw`取地面为定系、随水一起平动的坐标系为动系，船为动点。船相对水的速度为 $\vec v_r$（船头垂直河岸、指向对岸），水相对地的速度为牵连速度 $\vec v_e$（沿河岸向下游），船相对岸的速度为绝对速度 $\vec v_a=\vec v_e+\vec v_r$。渡河时间只由垂直河岸的分量决定：$t=d/v_r$；沿河岸漂移距离 $x=v_e t$。`,
    formulas: [String.raw`\vec v_a=\vec v_e+\vec v_r,\qquad v_a=\sqrt{v_e^2+v_r^2}`, String.raw`t=\frac{d}{v_r},\qquad x=v_e t`, String.raw`\tan\theta=\frac{v_r}{v_e}`],
    mount(root) {
      const wrap = document.createElement("div"); wrap.className = "lab-grid"; root.appendChild(wrap);
      const stage = document.createElement("div"); stage.className = "lab-stage"; wrap.appendChild(stage);
      const panel = document.createElement("aside"); panel.className = "lab-controls"; wrap.appendChild(panel);
      const canvas = document.createElement("canvas"); canvas.className = "lab-canvas"; canvas.style.height = "430px"; stage.appendChild(canvas);
      const ctx = canvas.getContext("2d"); let W = 600, H = 430;
      const P = { vr: 4, ve: 3, d: 120 };
      let progress = 0, hold = 0, running = true, last = performance.now(), raf = 0;
      panel.innerHTML = `
        <div class="ctl-head"><span>参数调节</span><span class="mono">v_r · v_e · d</span></div>
        ${slider("riv-vr", "船相对水速度 v_r", 1, 8, 0.5, 4, " m/s")}
        ${slider("riv-ve", "水流速度 v_e", 0, 6, 0.5, 3, " m/s")}
        ${slider("riv-d", "河宽 d", 60, 200, 10, 120, " m")}
        <div class="lab-btns"><button class="btn ghost small" id="riv-toggle">暂停</button><button class="btn ghost small" id="riv-reset">重播</button></div>
        <div class="readouts" id="riv-read"></div>
        <div class="ctl-note">动画时长约 6 秒（不按真实秒数播放），船头始终垂直河岸指向对岸。</div>`;
      function reset() { progress = 0; hold = 0; }
      function readouts() {
        const { vr, ve, d } = P;
        const va = Math.hypot(vr, ve), theta = Math.atan2(vr, ve) * 180 / Math.PI, t = d / vr, x = ve * t;
        document.getElementById("riv-read").innerHTML = `
          <div class="ro"><span>绝对速度 v_a</span><b>${va.toFixed(2)} m/s</b></div>
          <div class="ro"><span>与河岸夹角 θ</span><b>${theta.toFixed(1)}°</b></div>
          <div class="ro"><span>渡河时间 t</span><b>${t.toFixed(1)} s</b></div>
          <div class="ro"><span>下游漂移 x</span><b>${x.toFixed(1)} m</b></div>
          <div class="ro wide"><span>投影关系</span><b>t = d / v_r，x = v_e · t</b></div>`;
      }
      function draw() {
        paper(ctx, W, H);
        const { vr, ve, d } = P;
        const t = d / vr, drift = ve * t;
        const topBank = 68, botBank = H - 70, margin = 70;
        const x0 = margin, x1 = Math.min(W - margin, W - 90);
        const pxY = (botBank - topBank - 8) / d;
        const pxX = drift > 0.001 ? (W - 2 * margin) / drift : 0;
        // 河岸
        ctx.fillStyle = "#ece4d3"; ctx.fillRect(0, 0, W, topBank); ctx.fillRect(0, botBank, W, H - botBank);
        line(ctx, 0, topBank, W, topBank, C.ink, 2.2); line(ctx, 0, botBank, W, botBank, C.ink, 2.2);
        hatches(ctx, 10, topBank, W - 10, topBank, Math.round(W / 30), -12, C.faint, -Math.PI / 4);
        hatches(ctx, 10, botBank, W - 10, botBank, Math.round(W / 30), 12, C.faint, Math.PI / 4);
        label(ctx, "对岸", 16, topBank - 16, C.muted, "600 12px " + FONT);
        label(ctx, "出发岸", 16, botBank + 26, C.muted, "600 12px " + FONT);
        // 水面
        const g = ctx.createLinearGradient(0, topBank, 0, botBank);
        g.addColorStop(0, "#dfeaea"); g.addColorStop(1, "#cfdfe1");
        ctx.fillStyle = g; ctx.fillRect(0, topBank, W, botBank - topBank);
        // 水流纹
        ctx.save(); ctx.strokeStyle = "rgba(47,95,143,.18)"; ctx.lineWidth = 1.6;
        const shift = (performance.now() / 1000) * (6 + P.ve * 22) % 80;
        for (let k = 0; k < 9; k++) {
          const y = topBank + 18 + k * ((botBank - topBank - 30) / 8);
          for (let x = -80 + shift; x < W + 80; x += 80) {
            ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 12, y - 3, x + 24, y); ctx.stroke();
          }
        }
        ctx.restore();
        // 渡河路径
        line(ctx, x0, botBank - 2, x0 + drift * pxX, topBank + 2, C.faint, 1.6, [5, 6]);
        // 船
        const bx = x0 + drift * pxX * progress, by = botBank - 6 - (botBank - topBank - 12) * progress;
        ctx.save(); ctx.translate(bx, by);
        ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(10, 4); ctx.lineTo(7, 11); ctx.lineTo(-7, 11); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f2e8d2"; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 6); ctx.lineTo(8, 5); ctx.closePath(); ctx.fill();
        ctx.restore();
        // 速度矢量图（右上角）
        const vx0 = Math.max(120, W - 170), vy0 = topBank + 44, k = 11;
        const va = Math.hypot(vr, ve);
        const ex = vx0 + ve * k, rx = vx0, ry = vy0 + vr * k*1.25, ax = vx0 + ve * k, ay = vy0 + vr * k*1.25;
        ctx.save(); ctx.fillStyle = "rgba(251,248,241,.86)"; roundRect(ctx, vx0 - 60, vy0 - 32, 228, 36 + Math.max(vr, ve) * k * 1.25 + 40, 10); ctx.fill();
        ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        label(ctx, "速度合成", vx0 - 48, vy0 - 16, C.muted, "700 12px " + FONT);
        arrow(ctx, vx0, vy0, ex, vy0, C.blue, 2.4, 9); // v_e 向右
        arrow(ctx, vx0, vy0, vx0, ry, C.green, 2.4, 9); // v_r 向上（画布 y 减小）
        arrow(ctx, vx0, vy0, ax, ay, C.red, 2.8, 10);
        arrow(ctx, ex, vy0, ax, ay, C.green, 1.6, 7); arrow(ctx, vx0, ry, ax, ay, C.blue, 1.6, 7);
        chip(ctx, "v_e=" + ve.toFixed(1), ex + 4, vy0 - 14, C.blue);
        chip(ctx, "v_r=" + vr.toFixed(1), vx0, Math.min(H - 20, ry + 15), C.green);
        chip(ctx, "v_a=" + va.toFixed(2), ax + 10, ay - 12, C.red);
        // 读数
        const prog = Math.min(1, progress);
        ctx.save(); ctx.fillStyle = "rgba(251,248,241,.9)"; roundRect(ctx, 14, 12, 210, 34, 8); ctx.fill();
        ctx.strokeStyle = C.line; ctx.stroke(); ctx.restore();
        label(ctx, `进度 ${(prog * 100).toFixed(0)}% · 漂移 ${(drift * prog).toFixed(1)} m`, 26, 30, C.ink, "600 13px " + FONT);
        label(ctx, `渡河 t = ${t.toFixed(1)} s`, 26, botBank - 10, C.ink, "600 13px " + FONT);
      }
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (running) {
          if (progress < 1) progress = Math.min(1, progress + dt / 6);
          else { hold += dt; if (hold > 1.1) reset(); }
        }
        draw(); raf = requestAnimationFrame(loop);
      }
      function bind(id, key, fmt) {
        const el = document.getElementById(id), out = document.getElementById(id + "-out");
        el.addEventListener("input", () => { P[key] = parseFloat(el.value); out.textContent = fmt(P[key]); reset(); readouts(); });
      }
      bind("riv-vr", "vr", v => v.toFixed(1) + " m/s");
      bind("riv-ve", "ve", v => v.toFixed(1) + " m/s");
      bind("riv-d", "d", v => v.toFixed(0) + " m");
      document.getElementById("riv-toggle").addEventListener("click", e => { running = !running; e.target.textContent = running ? "暂停" : "继续"; });
      document.getElementById("riv-reset").addEventListener("click", reset);
      canvas._redraw = draw; readouts();
      const ro = new ResizeObserver(() => {
        const w = Math.max(300, Math.round(stage.clientWidth)); const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = w; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        canvas.style.width = W + "px"; canvas.style.height = H + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
      });
      ro.observe(stage);
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    }
  };

  /* ============================================================
     03 靠墙滑杆 · 速度瞬心
  ============================================================ */
  const instantLab = {
    id: "instant", no: "03", name: "靠墙滑杆 · 速度瞬心", en: "Instantaneous Center",
    tag: "运动学 · 第 9 章", short: "杆的下端沿地面向右滑动，速度瞬心 P 在哪里？观察 P、A、B 三点的几何关系与速度分布。",
    tasks: ["观察红点 P：为什么它始终与 A 点在同一竖线上、与 B 点在同一水平线上？", "把杆长 L 调大或调小，比较某一角度下 v_B 与 v_A 的比值。", "当 θ 趋近 90° 时 v_B 趋近多少？当 θ 变小时 v_B 如何变化？"],
    principle: String.raw`杆端 A 沿地面滑动，速度 $\vec v_A$ 水平向右；B 端沿墙面滑动，速度 $\vec v_B$ 竖直向下。过 A 作 $\vec v_A$ 的垂线（竖直线），过 B 作 $\vec v_B$ 的垂线（水平线），两线交点 P 即该瞬时的速度瞬心。杆在该瞬时绕 P 转动：$\omega=\frac{v_A}{PA}$，$PA=L\sin\theta$，$PB=L\cos\theta$，$v_B=\omega\cdot PB=v_A\cot\theta$。`,
    formulas: [String.raw`\omega=\frac{v_A}{PA}=\frac{v_A}{L\sin\theta}`, String.raw`v_B=\omega\cdot PB=\frac{v_A\cos\theta}{\sin\theta}=v_A\cot\theta`, String.raw`PA=L\sin\theta,\quad PB=L\cos\theta,\quad \frac{v_A}{v_B}=\frac{PA}{PB}`],
    mount(root) {
      const wrap = document.createElement("div"); wrap.className = "lab-grid"; root.appendChild(wrap);
      const stage = document.createElement("div"); stage.className = "lab-stage"; wrap.appendChild(stage);
      const panel = document.createElement("aside"); panel.className = "lab-controls"; wrap.appendChild(panel);
      const canvas = document.createElement("canvas"); canvas.className = "lab-canvas"; canvas.style.height = "470px"; stage.appendChild(canvas);
      const ctx = canvas.getContext("2d"); let W = 600, H = 470;
      const P = { L: 4, vA: 1.5 };
      let theta = 68 * Math.PI / 180, running = true, last = performance.now(), raf = 0;
      panel.innerHTML = `
        <div class="ctl-head"><span>参数调节</span><span class="mono">L · v_A</span></div>
        ${slider("ins-L", "杆长 L", 2, 6, 0.2, 4, " m")}
        ${slider("ins-vA", "A 端速度 v_A", 0.5, 3, 0.1, 1.5, " m/s")}
        <div class="lab-btns"><button class="btn ghost small" id="ins-toggle">暂停</button><button class="btn ghost small" id="ins-reset">重置</button></div>
        <div class="readouts" id="ins-read"></div>
        <div class="ctl-note">A 端以恒定速度向右滑动，θ 由 70° 逐渐减小，到 20° 后自动回到 70° 循环演示。</div>`;
      function readouts() {
        const s = Math.sin(theta), co = Math.cos(theta), om = P.vA / (P.L * s), vB = P.vA * co / s;
        document.getElementById("ins-read").innerHTML = `
          <div class="ro"><span>当前角度 θ</span><b>${(theta * 180 / Math.PI).toFixed(1)}°</b></div>
          <div class="ro"><span>杆的角速度 ω</span><b>${om.toFixed(2)} rad/s</b></div>
          <div class="ro"><span>A 端速度 v_A</span><b>${P.vA.toFixed(1)} m/s →</b></div>
          <div class="ro"><span>B 端速度 v_B</span><b>${vB.toFixed(2)} m/s ↓</b></div>
          <div class="ro"><span>PA = L sinθ</span><b>${(P.L * s).toFixed(2)} m</b></div>
          <div class="ro"><span>PB = L cosθ</span><b>${(P.L * co).toFixed(2)} m</b></div>
          <div class="ro wide"><span>速度分布（绕瞬心 P 转动）</span><b>v_A : v_B = PA : PB = tanθ</b></div>`;
      }
      function draw() {
        paper(ctx, W, H);
        const s = Math.sin(theta), co = Math.cos(theta);
        const wallX = 78, floorY = H - 60;
        const scale = Math.min((W - 150) / P.L, (floorY - 80) / P.L);
        const Lpx = P.L * scale;
        const A = { x: wallX + co * Lpx, y: floorY }, B = { x: wallX, y: floorY - s * Lpx }, Pc = { x: A.x, y: B.y };
        // 墙与地面
        line(ctx, wallX, 26, wallX, floorY, C.ink, 2.6);
        hatches(ctx, wallX - 2, 26, wallX - 2, floorY, Math.round((floorY - 30) / 26), 12, C.faint, Math.PI * 0.75);
        line(ctx, wallX, floorY, W - 24, floorY, C.ink, 2.6);
        hatches(ctx, wallX + 10, floorY + 2, W - 26, floorY + 2, Math.round((W - wallX) / 28), 10, C.faint, Math.PI / 4);
        // 角度弧
        ctx.save(); ctx.strokeStyle = C.blue; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(A.x, A.y, 42, Math.PI, Math.PI + theta); ctx.stroke(); ctx.restore();
        label(ctx, "θ=" + (theta * 180 / Math.PI).toFixed(1) + "°", A.x - 52, A.y - 16, C.blue, "700 13px " + FONT, "right");
        // 瞬心辅助线
        line(ctx, A.x, A.y, Pc.x, Pc.y, C.red, 1.6, [5, 5]);
        line(ctx, B.x, B.y, Pc.x, Pc.y, C.red, 1.6, [5, 5]);
        // 直角符号
        ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 1.4;
        ctx.strokeRect(Pc.x - 13, Pc.y - 13, 13, 13); ctx.restore();
        // 杆
        line(ctx, B.x, B.y, A.x, A.y, C.wood, 9);
        line(ctx, B.x, B.y, A.x, A.y, "rgba(255,255,255,.25)", 2);
        // 杆中点
        const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
        // 速度矢量（按比例）
        const om = P.vA / (P.L * s), vB = P.vA * co / s, k = 44;
        const lenA = P.vA * k, lenB = vB * k;
        arrow(ctx, A.x, A.y, A.x + lenA, A.y, C.blue, 3, 12);
        chip(ctx, "v_A=" + P.vA.toFixed(1), A.x + lenA + 10, A.y - 16, C.blue);
        arrow(ctx, B.x, B.y, B.x, B.y + lenB, C.blue, 3, 12);
        chip(ctx, "v_B=" + vB.toFixed(2), B.x + 16, B.y + lenB + 14, C.blue);
        // 中点速度
        const r = { x: M.x - Pc.x, y: M.y - Pc.y }, vm = om * Math.hypot(r.x, r.y);
        const vmx = om * r.y, vmy = -om * r.x, vk = k * 0.85;
        arrow(ctx, M.x, M.y, M.x + vmx * vk, M.y + vmy * vk, C.green, 2.4, 10);
        chip(ctx, "v_M", M.x + vmx * vk * 0.6, M.y + vmy * vk * 0.6 + 16, C.green);
        // 点
        dot(ctx, A.x, A.y, 7, C.blue); dot(ctx, B.x, B.y, 7, C.blue); dot(ctx, Pc.x, Pc.y, 7, C.red);
        label(ctx, "A", A.x + 12, A.y + 18, C.ink, "700 14px " + FONT);
        label(ctx, "B", B.x - 18, B.y + 4, C.ink, "700 14px " + FONT);
        label(ctx, "P 瞬心", Pc.x + 10, Pc.y - 18, C.red, "700 13px " + FONT);
        label(ctx, "M", M.x + 10, M.y - 10, C.muted, "600 12px " + FONT);
        label(ctx, "v_P = 0（瞬心瞬时速度为零）", 18, 22, C.red, "600 13px " + FONT);
        label(ctx, `ω = ${om.toFixed(2)} rad/s`, 18, 44, C.ink, "600 13px " + FONT);
      }
      function loop(now) {
        const dt = Math.min(0.04, (now - last) / 1000); last = now;
        if (running) {
          const om = P.vA / (P.L * Math.sin(theta));
          theta -= om * dt;
          if (theta < 20 * Math.PI / 180) theta = 68 * Math.PI / 180;
        }
        readouts(); draw(); raf = requestAnimationFrame(loop);
      }
      function bind(id, key, fmt) {
        const el = document.getElementById(id), out = document.getElementById(id + "-out");
        el.addEventListener("input", () => { P[key] = parseFloat(el.value); out.textContent = fmt(P[key]); if (key === "L") theta = 68 * Math.PI / 180; });
      }
      bind("ins-L", "L", v => v.toFixed(1) + " m");
      bind("ins-vA", "vA", v => v.toFixed(1) + " m/s");
      document.getElementById("ins-toggle").addEventListener("click", e => { running = !running; e.target.textContent = running ? "暂停" : "继续"; });
      document.getElementById("ins-reset").addEventListener("click", () => { theta = 68 * Math.PI / 180; });
      canvas._redraw = draw; readouts();
      const ro = new ResizeObserver(() => {
        const w = Math.max(300, Math.round(stage.clientWidth)); const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = w; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        canvas.style.width = W + "px"; canvas.style.height = H + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      });
      ro.observe(stage);
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    }
  };

  /* ============================================================
     04 单摆动力学
  ============================================================ */
  const pendulumLab = {
    id: "pendulum", no: "04", name: "单摆动力学", en: "Simple Pendulum",
    tag: "动力学 · 第 13 / 17 章", short: "大角度释放单摆，观察动能与势能此消彼长、阻尼让振幅衰减；比较不同摆长下的真实周期与小角周期。",
    tasks: ["保持 θ₀ = 30°，把摆长 L 从 1 m 调到 2 m，周期变为多少倍？", "把摆长设为 1.5 m、阻尼设为 0，比较实际周期与小角公式 T₀ 的差别。", "把初始角度加到 70°，周期变长还是变短？用能量条解释速度最大值出现的位置。"],
    principle: String.raw`质量 m = 1 kg 的小球视为质点，摆长 L，偏角 θ 从竖直向下量起。切向运动方程：$mL^2\ddot\theta=-mgL\sin\theta-c\dot\theta$。无阻尼时机械能 $E=\frac12mL^2\dot\theta^2+mgL(1-\cos\theta)$ 守恒，因此小球在最低点动能最大、势能最小。小角时 $\sin\theta\approx\theta$，周期 $T_0=2\pi\sqrt{L/g}$；大角度周期更长，可用 $T\approx T_0(1+\theta_0^2/16+11\theta_0^4/3072)$ 估算（θ₀ 以弧度计）。`,
    formulas: [String.raw`\ddot\theta+\frac{g}{L}\sin\theta+\frac{c}{mL^2}\dot\theta=0`, String.raw`T_0=2\pi\sqrt{\frac{L}{g}}\quad(\theta_0\ll1)`, String.raw`E=\frac12mL^2\dot\theta^2+mgL(1-\cos\theta)`],
    mount(root) {
      const wrap = document.createElement("div"); wrap.className = "lab-grid"; root.appendChild(wrap);
      const stage = document.createElement("div"); stage.className = "lab-stage"; wrap.appendChild(stage);
      const panel = document.createElement("aside"); panel.className = "lab-controls"; wrap.appendChild(panel);
      const canvas = document.createElement("canvas"); canvas.className = "lab-canvas"; canvas.style.height = "480px"; stage.appendChild(canvas);
      const ctx = canvas.getContext("2d"); let W = 600, H = 480;
      const P = { L: 1.5, th0: 30, c: 0.02 }, g = 9.81, m = 1;
      let theta = P.th0 * Math.PI / 180, omega = 0, running = true, last = performance.now(), raf = 0, acc = 0;
      let trail = [], dragging = false, wasRunning = false, hit = 0;
      panel.innerHTML = `
        <div class="ctl-head"><span>参数调节</span><span class="mono">L · θ₀ · c</span></div>
        ${slider("pen-L", "摆长 L", 0.5, 3, 0.1, 1.5, " m")}
        ${slider("pen-th0", "初始角度 θ₀", 5, 80, 1, 30, "°")}
        ${slider("pen-c", "阻尼系数 c", 0, 0.2, 0.005, 0.02, " N·m·s")}
        <div class="lab-btns"><button class="btn ghost small" id="pen-toggle">暂停</button><button class="btn ghost small" id="pen-reset">重置</button></div>
        <div class="readouts" id="pen-read"></div>
        <div class="ctl-note">小球质量取 1 kg，g = 9.81 m/s²。可直接用鼠标拖动摆球到任意角度后释放（拖动时自动暂停）。</div>`;
      function reset() { theta = P.th0 * Math.PI / 180; omega = 0; trail = []; acc = 0; }
      function energy() {
        const T = 0.5 * m * P.L * P.L * omega * omega, V = m * g * P.L * (1 - Math.cos(theta));
        const E0 = m * g * P.L * (1 - Math.cos(P.th0 * Math.PI / 180));
        return { T, V, E: T + V, E0 };
      }
      function readouts() {
        const e = energy(), T0 = 2 * Math.PI * Math.sqrt(P.L / g), th0r = P.th0 * Math.PI / 180;
        const TL = T0 * (1 + th0r * th0r / 16 + 11 * Math.pow(th0r, 4) / 3072);
        document.getElementById("pen-read").innerHTML = `
          <div class="ro"><span>当前偏角 θ</span><b>${(theta * 180 / Math.PI).toFixed(1)}°</b></div>
          <div class="ro"><span>角速度 θ̇</span><b>${omega.toFixed(2)} rad/s</b></div>
          <div class="ro"><span>动能 T</span><b>${e.T.toFixed(3)} J</b></div>
          <div class="ro"><span>势能 V</span><b>${e.V.toFixed(3)} J</b></div>
          <div class="ro"><span>机械能 E</span><b>${e.E.toFixed(3)} J</b></div>
          <div class="ro"><span>初始机械能 E₀</span><b>${e.E0.toFixed(3)} J</b></div>
          <div class="ro"><span>小角周期 T₀</span><b>${T0.toFixed(3)} s</b></div>
          <div class="ro"><span>大角近似周期 T</span><b>${TL.toFixed(3)} s</b></div>`;
      }
      function advance(h) {
        const damp = P.c / (m * P.L * P.L);
        const f = (th, om) => -g / P.L * Math.sin(th) - damp * om;
        const k1x = omega, k1v = f(theta, omega);
        const k2x = omega + 0.5 * h * k1v, k2v = f(theta + 0.5 * h * k1x, omega + 0.5 * h * k1v);
        const k3x = omega + 0.5 * h * k2v, k3v = f(theta + 0.5 * h * k2x, omega + 0.5 * h * k2v);
        const k4x = omega + h * k3v, k4v = f(theta + h * k3x, omega + h * k3v);
        theta += h / 6 * (k1x + 2 * k2x + 2 * k3x + k4x);
        omega += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
      }
      function draw() {
        paper(ctx, W, H);
        const piv = { x: W * 0.5, y: 74 }, pxLen = P.L * 86;
        const bob = { x: piv.x + pxLen * Math.sin(theta), y: piv.y + pxLen * Math.cos(theta) };
        // 支架
        line(ctx, piv.x - 60, 44, piv.x + 60, 44, C.ink, 2.4);
        hatches(ctx, piv.x - 56, 44, piv.x + 56, 44, 10, -10, C.faint, -Math.PI / 4);
        line(ctx, piv.x - 38, 44, piv.x, piv.y, C.faint, 1.6); line(ctx, piv.x + 38, 44, piv.x, piv.y, C.faint, 1.6);
        // 竖直参考线
        line(ctx, piv.x, piv.y, piv.x, Math.min(H - 108, piv.y + pxLen + 26), C.faint, 1.4, [4, 5]);
        // 最大角度参考虚线
        const th0r = P.th0 * Math.PI / 180;
        line(ctx, piv.x, piv.y, piv.x + (pxLen + 14) * Math.sin(th0r), piv.y + (pxLen + 14) * Math.cos(th0r), "rgba(95,107,108,.35)", 1.2, [3, 5]);
        line(ctx, piv.x, piv.y, piv.x - (pxLen + 14) * Math.sin(th0r), piv.y + (pxLen + 14) * Math.cos(th0r), "rgba(95,107,108,.35)", 1.2, [3, 5]);
        // 角度弧
        ctx.save(); ctx.strokeStyle = C.blue; ctx.lineWidth = 1.6; ctx.beginPath();
        ctx.arc(piv.x, piv.y, 36, Math.PI / 2, Math.PI / 2 + theta, theta < 0); ctx.stroke(); ctx.restore();
        label(ctx, "θ", piv.x + 46 * Math.sin(theta / 2), piv.y + 48 * Math.cos(theta / 2), C.blue, "italic 700 14px Georgia, serif", "center");
        // 轨迹
        trail.push({ x: bob.x, y: bob.y, a: 1 }); if (trail.length > 46) trail.shift();
        trail.forEach((p, i) => { p.a = (i + 1) / trail.length; dot(ctx, p.x, p.y, 2.2, `rgba(196,83,45,${0.04 + p.a * 0.25})`, null); });
        // 摆杆
        line(ctx, piv.x, piv.y, bob.x, bob.y, C.ink, 2.2);
        dot(ctx, piv.x, piv.y, 5, C.ink);
        // 摆球
        const R = 17;
        const grad = ctx.createRadialGradient(bob.x - 6, bob.y - 7, 2, bob.x, bob.y, R);
        grad.addColorStop(0, "#f5c3a8"); grad.addColorStop(0.55, C.red); grad.addColorStop(1, "#8e3519");
        ctx.save(); ctx.beginPath(); ctx.arc(bob.x, bob.y, R, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
        ctx.strokeStyle = "rgba(29,36,38,.55)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
        // 能量条
        const e = energy(), maxE = Math.max(e.E0, 1e-6);
        const bx = 26, bw = Math.min(280, W - 52), by = H - 92;
        ctx.save(); ctx.fillStyle = "rgba(251,248,241,.88)"; roundRect(ctx, bx - 12, by - 22, bw + 24, 84, 10); ctx.fill();
        ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        label(ctx, "能量（长度按初始机械能 E₀ 标定）", bx, by - 8, C.muted, "600 12px " + FONT);
        const bar = (y, val, color, name) => {
          ctx.save(); ctx.fillStyle = "rgba(29,36,38,.07)"; roundRect(ctx, bx + 38, y, bw - 38, 13, 6.5); ctx.fill();
          ctx.fillStyle = color; const w = Math.max(0, Math.min(1, val / maxE)) * (bw - 38); if (w > 1) { roundRect(ctx, bx + 38, y, w, 13, 6.5); ctx.fill(); } ctx.restore();
          label(ctx, name, bx, y + 7, C.ink, "700 12px " + FONT);
        };
        bar(by + 12, e.T, C.blue, "动能 T");
        bar(by + 36, e.V, C.amber, "势能 V");
        if (P.th0) {
          const maxV = Math.sqrt(2 * m * g * P.L * (1 - Math.cos(P.th0 * Math.PI / 180))) / (m * P.L); // 角速度最大值（无阻尼）
        }
        ctx.save(); ctx.fillStyle = "rgba(251,248,241,.9)"; roundRect(ctx, 16, 12, 186, 30, 8); ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke(); ctx.restore();
        label(ctx, `L = ${P.L.toFixed(1)} m · θ₀ = ${P.th0.toFixed(0)}°`, 28, 28, C.ink, "600 13px " + FONT);
      }
      function loop(now) {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (running && !dragging) {
          acc += dt; const h = 0.004;
          while (acc >= h) { advance(h); acc -= h; }
        }
        readouts(); draw(); raf = requestAnimationFrame(loop);
      }
      function canvasPos(ev) {
        const rect = canvas.getBoundingClientRect();
        return { x: (ev.clientX - rect.left) * (W / rect.width), y: (ev.clientY - rect.top) * (H / rect.height) };
      }
      canvas.addEventListener("pointerdown", ev => {
        dragging = true; wasRunning = running; running = false; hit = 1;
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ }
        dragTo(ev);
      });
      canvas.addEventListener("pointermove", ev => { if (dragging) dragTo(ev); });
      function dragTo(ev) {
        const p = canvasPos(ev), piv = { x: W * 0.5, y: 74 };
        let th = Math.atan2(p.x - piv.x, p.y - piv.y);
        const lim = 80 * Math.PI / 180; th = Math.max(-lim, Math.min(lim, th));
        theta = th; omega = 0; trail = [];
        P.th0 = Math.max(5, Math.round(Math.abs(th) * 180 / Math.PI));
        const sl = document.getElementById("pen-th0"); sl.value = P.th0; document.getElementById("pen-th0-out").textContent = P.th0 + "°";
      }
      function endDrag() {
        if (!dragging) return; dragging = false;
        P.th0 = Math.max(5, Math.min(80, Math.round(Math.abs(theta * 180 / Math.PI))));
        theta = P.th0 * Math.PI / 180 * Math.sign(theta || 1); omega = 0; trail = []; running = wasRunning;
        document.getElementById("pen-toggle").textContent = running ? "暂停" : "继续";
      }
      canvas.addEventListener("pointerup", endDrag); canvas.addEventListener("pointercancel", endDrag);
      function bind(id, key, fmt) {
        const el = document.getElementById(id), out = document.getElementById(id + "-out");
        el.addEventListener("input", () => {
          P[key] = parseFloat(el.value); out.textContent = fmt(P[key]);
          if (key === "L" || key === "th0") { reset(); if (key === "th0" && P.c >= 0) { theta = P.th0 * Math.PI / 180 * (theta < 0 ? -1 : 1); } }
        });
      }
      bind("pen-L", "L", v => v.toFixed(1) + " m");
      bind("pen-th0", "th0", v => v.toFixed(0) + "°");
      bind("pen-c", "c", v => v.toFixed(3) + " N·m·s");
      document.getElementById("pen-toggle").addEventListener("click", e => { running = !running; e.target.textContent = running ? "暂停" : "继续"; });
      document.getElementById("pen-reset").addEventListener("click", reset);
      canvas._redraw = draw; readouts();
      const ro = new ResizeObserver(() => {
        const w = Math.max(300, Math.round(stage.clientWidth)); const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = w; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        canvas.style.width = W + "px"; canvas.style.height = H + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      });
      ro.observe(stage);
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    }
  };

  /* ============================================================
     05 一维碰撞
  ============================================================ */
  const collisionLab = {
    id: "collision", no: "05", name: "一维对心碰撞", en: "One-dimensional Impact",
    tag: "动力学 · 第 11 / 13 / 16 章", short: "改变两车质量、初速度与恢复系数，观察碰后速度、动量守恒与动能损失之间的关系。",
    tasks: ["取 m₁ = m₂、v₂ = 0、e = 1，观察碰后速度如何交换。", "把 e 调为 0，验证碰后两车同速，并计算动能损失。", "取 m₂ ≫ m₁、e = 1，观察小球撞向静止大球后的运动方向。"],
    principle: String.raw`设两球（滑块）沿同一直线运动，碰前速度 $v_1,v_2$，碰后 $v_1',v_2'$。碰撞过程内力远大于外力，系统动量守恒：$m_1v_1+m_2v_2=m_1v_1'+m_2v_2'$。恢复系数 $e=\dfrac{v_2'-v_1'}{v_1-v_2}$。联立可得 $v_1'=\dfrac{(m_1-em_2)v_1+(1+e)m_2v_2}{m_1+m_2}$，$v_2'=\dfrac{(m_2-em_1)v_2+(1+e)m_1v_1}{m_1+m_2}$。动能损失 $\Delta T=\frac12\dfrac{m_1m_2}{m_1+m_2}(1-e^2)(v_1-v_2)^2$。`,
    formulas: [String.raw`m_1v_1+m_2v_2=m_1v_1'+m_2v_2'`, String.raw`e=\frac{v_2'-v_1'}{v_1-v_2}`, String.raw`\Delta T=\frac{m_1m_2(1-e^2)(v_1-v_2)^2}{2(m_1+m_2)}`],
    mount(root) {
      const wrap = document.createElement("div"); wrap.className = "lab-grid"; root.appendChild(wrap);
      const stage = document.createElement("div"); stage.className = "lab-stage"; wrap.appendChild(stage);
      const panel = document.createElement("aside"); panel.className = "lab-controls"; wrap.appendChild(panel);
      const canvas = document.createElement("canvas"); canvas.className = "lab-canvas"; canvas.style.height = "330px"; stage.appendChild(canvas);
      const ctx = canvas.getContext("2d"); let W = 600, H = 330;
      const P = { m1: 2, m2: 1, v1: 6, v2: 0, e: 0.5 };
      const HALF = 0.48, GAP = 2 * HALF;
      let x1 = -3.2, x2 = 2.8, u1 = 0, u2 = 0, running = true, collided = false, startT = 0, simT = 0, last = performance.now(), raf = 0, flash = 0;
      panel.innerHTML = `
        <div class="ctl-head"><span>参数调节</span><span class="mono">m₁ · m₂ · v₁ · v₂ · e</span></div>
        <div class="ctl-two">
          ${slider("col-m1", "m₁", 0.5, 5, 0.1, 2, " kg")}
          ${slider("col-m2", "m₂", 0.5, 5, 0.1, 1, " kg")}
          ${slider("col-v1", "v₁ 初速度", 0, 8, 0.5, 6, " m/s")}
          ${slider("col-v2", "v₂ 初速度", -4, 4, 0.5, 0, " m/s")}
        </div>
        ${slider("col-e", "恢复系数 e", 0, 1, 0.05, 0.5, "")}
        <div class="lab-btns"><button class="btn ghost small" id="col-toggle">暂停</button><button class="btn ghost small" id="col-reset">重新开始</button></div>
        <div class="readouts" id="col-read"></div>
        <div class="ctl-note">取向右为正方向。动画按 0.6 倍慢放；参数改变后自动重新开始。e = 1 完全弹性，e = 0 完全非弹性。</div>`;
      function post() {
        const { m1, m2, v1, v2, e } = P, S = m1 + m2;
        const v1p = ((m1 - e * m2) * v1 + (1 + e) * m2 * v2) / S;
        const v2p = ((m2 - e * m1) * v2 + (1 + e) * m1 * v1) / S;
        const p0 = m1 * v1 + m2 * v2, p1 = m1 * v1p + m2 * v2p;
        const T0 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2, T1 = 0.5 * m1 * v1p * v1p + 0.5 * m2 * v2p * v2p;
        return { v1p, v2p, p0, p1, T0, T1, dT: T0 - T1 };
      }
      function reset() {
        const { v1, v2 } = P;
        x1 = -3.1; x2 = v2 < v1 - 0.3 ? 2.9 : 0.2;
        if (v2 > v1) { x1 = -3.1; x2 = 2.2; }
        u1 = v1; u2 = v2; collided = false; flash = 0; simT = 0; startT = performance.now(); running = true;
        document.getElementById("col-toggle").textContent = "暂停";
      }
      function readouts() {
        const r = post(), nowP = collided ? (P.m1 * u1 + P.m2 * u2) : (P.m1 * u1 + P.m2 * u2);
        document.getElementById("col-read").innerHTML = `
          <div class="ro"><span>碰后 v₁′</span><b>${r.v1p.toFixed(2)} m/s</b></div>
          <div class="ro"><span>碰后 v₂′</span><b>${r.v2p.toFixed(2)} m/s</b></div>
          <div class="ro"><span>碰前总动量</span><b>${r.p0.toFixed(2)} kg·m/s</b></div>
          <div class="ro"><span>碰后总动量</span><b>${r.p1.toFixed(2)} kg·m/s</b></div>
          <div class="ro"><span>碰前动能 T₁</span><b>${r.T0.toFixed(2)} J</b></div>
          <div class="ro"><span>碰后动能 T₂</span><b>${r.T1.toFixed(2)} J</b></div>
          <div class="ro wide ${r.dT > 0.005 ? "warn" : "ok"}"><span>动能损失 ΔT</span><b>${Math.max(0, r.dT).toFixed(2)} J${r.dT > 0.005 ? "（转化为内能/变形）" : "（完全弹性，动能守恒）"}</b></div>`;
      }
      function draw() {
        paper(ctx, W, H);
        const trackY = H - 86, scale = (W - 110) / 8.6, cx = W / 2;
        const toPx = wx => cx + wx * scale;
        // 轨道
        line(ctx, 30, trackY, W - 30, trackY, C.ink, 3);
        for (let i = 0; i <= 8; i++) {
          const wx = -4 + i, px = toPx(wx);
          line(ctx, px, trackY, px, trackY + 8, C.muted, 1.4);
          label(ctx, (wx + 4) + " m", px, trackY + 22, C.faint, "500 11px ui-monospace, monospace", "center");
        }
        label(ctx, "→ 正方向", W - 34, 22, C.muted, "600 12px " + FONT, "right");
        const w1 = Math.max(38, 58 + P.m1 * 5), w2 = Math.max(38, 58 + P.m2 * 5);
        const p1x = toPx(x1), p2x = toPx(x2), cy = trackY - 32;
        drawCart(p1x, cy, w1, 50, C.blue, "m₁=" + P.m1.toFixed(1) + " kg", u1, "v₁");
        drawCart(p2x, cy, w2, 50, C.red, "m₂=" + P.m2.toFixed(1) + " kg", u2, "v₂");
        if (flash > 0) {
          const mx = (p1x + w1 / 2 + p2x - w2 / 2) / 2, my = cy;
          const a = flash / 0.28;
          ctx.save(); ctx.strokeStyle = `rgba(196,83,45,${a})`; ctx.lineWidth = 2.4;
          for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4 + 0.3; ctx.beginPath(); ctx.moveTo(mx + Math.cos(ang) * 16, my + Math.sin(ang) * 16); ctx.lineTo(mx + Math.cos(ang) * (22 + 14 * (1 - a)), my + Math.sin(ang) * (22 + 14 * (1 - a))); ctx.stroke(); }
          ctx.restore();
        }
        // 动量/能量小条
        ctx.save(); ctx.fillStyle = "rgba(251,248,241,.9)"; roundRect(ctx, 16, 12, 252, 58, 8); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        label(ctx, `模拟时间 t = ${simT.toFixed(2)} s`, 28, 28, C.ink, "600 12px " + FONT);
        label(ctx, collided ? "状态：碰后" : "状态：碰前", 28, 50, collided ? C.red : C.green, "700 12px " + FONT);
      }
      function drawCart(x, y, w, h, color, name, v, vname) {
        ctx.save();
        ctx.fillStyle = color; roundRect(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill();
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
        dot(ctx, x - w * 0.25, y + h / 2 + 5, 8, C.ink, C.paper); dot(ctx, x + w * 0.25, y + h / 2 + 5, 8, C.ink, C.paper);
        label(ctx, name, x, y - h / 2 - 46, C.ink, "600 13px " + FONT, "center");
        if (Math.abs(v) > 0.05) {
          const dir = v > 0 ? 1 : -1, len = Math.min(140, 40 + Math.abs(v) * 9);
          arrow(ctx, x, y - h / 2 - 20, x + dir * len, y - h / 2 - 20, color, 2.8, 10);
          chip(ctx, `${vname}=${v.toFixed(2)}`, x + dir * (len * 0.55), y - h / 2 - 34, color);
        } else {
          chip(ctx, `${vname}=0`, x, y - h / 2 - 30, C.muted);
        }
      }
      function loop(now) {
        const dt = Math.min(0.04, (now - last) / 1000); last = now;
        if (running) {
          const sdt = dt * 0.6; simT += sdt;
          const half1 = 0.36, half2 = 0.36;
          // 碰撞检测（相对接近时）
          if (!collided && u1 > u2 && x2 - x1 <= GAP) {
            const S = P.m1 + P.m2, r = post();
            // 修正重叠
            const overlap = GAP - (x2 - x1);
            x1 -= overlap * P.m2 / S; x2 += overlap * P.m1 / S;
            u1 = r.v1p; u2 = r.v2p; collided = true; flash = 0.28;
          } else if (collided) {
            // 若 e>0 仍可能在极少数情况下继续接近，忽略
          }
          x1 += u1 * sdt; x2 += u2 * sdt;
          if (x1 > 4.7 || x2 > 4.7 || x1 < -4.9 || x2 < -4.9) running = false;
          if (flash > 0) flash -= dt;
        }
        draw(); readouts(); raf = requestAnimationFrame(loop);
      }
      function bind(id, key, fmt) {
        const el = document.getElementById(id), out = document.getElementById(id + "-out");
        el.addEventListener("input", () => { P[key] = parseFloat(el.value); out.textContent = fmt(P[key]); reset(); });
      }
      bind("col-m1", "m1", v => v.toFixed(1) + " kg");
      bind("col-m2", "m2", v => v.toFixed(1) + " kg");
      bind("col-v1", "v1", v => v.toFixed(1) + " m/s");
      bind("col-v2", "v2", v => v.toFixed(1) + " m/s");
      bind("col-e", "e", v => v.toFixed(2));
      document.getElementById("col-toggle").addEventListener("click", e => {
        if (!running && (x1 > 4.7 || x2 > 4.7 || x1 < -4.9 || x2 < -4.9)) reset();
        running = !running; e.target.textContent = running ? "暂停" : "继续";
      });
      document.getElementById("col-reset").addEventListener("click", reset);
      canvas._redraw = draw; readouts(); reset();
      const ro = new ResizeObserver(() => {
        const w = Math.max(300, Math.round(stage.clientWidth)); const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = w; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        canvas.style.width = W + "px"; canvas.style.height = H + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      });
      ro.observe(stage);
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    }
  };

  /* ============================================================
     首页 Hero：力的合成 · 平行四边形
  ============================================================ */
  const hero = {
    mount(root) {
      root.innerHTML = `<div class="hero-stage"></div>
        <div class="hero-read">
          <div class="hero-read-item"><span>F₁</span><b id="hero-f1">—</b></div>
          <div class="hero-read-item"><span>F₂</span><b id="hero-f2">—</b></div>
          <div class="hero-read-item accent"><span>合力 F合</span><b id="hero-fR">—</b></div>
          <div class="hero-read-item"><span>夹角 α</span><b id="hero-ang">—</b></div>
        </div>
        <div class="hero-hint">拖动端点 <span class="dot-inline blue"></span> A 或 <span class="dot-inline green"></span> B，改变两个共点力</div>`;
      const stage = root.querySelector(".hero-stage");
      const canvas = document.createElement("canvas"); canvas.className = "lab-canvas hero-canvas";
      const H = 348; canvas.style.height = H + "px"; canvas.setAttribute("role", "img"); canvas.setAttribute("aria-label", "力的合成平行四边形交互图");
      stage.appendChild(canvas); const ctx = canvas.getContext("2d");
      let W = 480;
      const K = 2.4; // 像素/牛顿
      let O = { x: 130, y: 210 };
      let v1 = { x: 120, y: -72 }, v2 = { x: 88, y: 86 };
      let drag = 0, hover = 0;
      let maxMag = 150;
      function layout() {
        maxMag = Math.min(150, W * 0.30);
        O = { x: Math.round(W * 0.28), y: Math.round(H * 0.60) };
        // 合并约束
        const lim = (v) => {
          v.x = Math.max(-(O.x - 22) / 2, Math.min((W - 22 - O.x) / 2, v.x));
          v.y = Math.max(-(O.y - 22) / 2, Math.min((H - 22 - O.y) / 2, v.y));
          const len = Math.hypot(v.x, v.y); if (len > maxMag) { v.x *= maxMag / len; v.y *= maxMag / len; }
          if (Math.hypot(v.x, v.y) < 26) { const l = Math.hypot(v.x, v.y) || 1; v.x *= 26 / l; v.y *= 26 / l; }
        };
        lim(v1); lim(v2);
      }
      function fit() {
        const cw = stage.clientWidth; if (cw < 220) return; // 忽略隐藏/瞬时布局变化，避免把力矢量永久压短
        W = Math.max(280, Math.round(cw)); const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); canvas.style.width = W + "px"; canvas.style.height = H + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); layout(); draw();
      }
      function draw() {
        paper(ctx, W, H);
        const A = { x: O.x + v1.x, y: O.y + v1.y }, B = { x: O.x + v2.x, y: O.y + v2.y }, R = { x: O.x + v1.x + v2.x, y: O.y + v1.y + v2.y };
        // 平行四边形
        ctx.save(); ctx.fillStyle = "rgba(196,83,45,.06)"; ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(A.x, A.y); ctx.lineTo(R.x, R.y); ctx.lineTo(B.x, B.y); ctx.closePath(); ctx.fill(); ctx.restore();
        line(ctx, A.x, A.y, R.x, R.y, C.faint, 1.6, [5, 5]);
        line(ctx, B.x, B.y, R.x, R.y, C.faint, 1.6, [5, 5]);
        arrow(ctx, O.x, O.y, A.x, A.y, C.blue, 3.2, 12);
        arrow(ctx, O.x, O.y, B.x, B.y, C.green, 3.2, 12);
        arrow(ctx, O.x, O.y, R.x, R.y, C.red, 3.8, 14);
        const mid = (P, Q, t) => ({ x: P.x + (Q.x - P.x) * t, y: P.y + (Q.y - P.y) * t });
        const m1 = mid(O, A, 0.58), m2 = mid(O, B, 0.58), mR = mid(O, R, 0.55);
        chip(ctx, "F₁", m1.x - v1.y * 0.0 + (v1.y < 0 ? -6 : 10), m1.y + (v1.y < 0 ? -14 : 16), C.blue);
        chip(ctx, "F₂", m2.x + (v2.y > 0 ? 6 : -8), m2.y + (v2.y > 0 ? 16 : -16), C.green);
        chip(ctx, "F合", mR.x, mR.y - 16, C.red);
        dot(ctx, A.x, A.y, hover === 1 || drag === 1 ? 11 : 9, C.blue, C.paper);
        dot(ctx, B.x, B.y, hover === 2 || drag === 2 ? 11 : 9, C.green, C.paper);
        dot(ctx, O.x, O.y, 5, C.ink, C.paper);
        label(ctx, "O", O.x - 16, O.y + 16, C.muted, "italic 600 13px Georgia, serif");
        label(ctx, "A", A.x + 13, A.y - 12, C.blue, "700 12px " + FONT);
        label(ctx, "B", B.x + 13, B.y - 12, C.green, "700 12px " + FONT);
        // 读数
        const f1 = Math.hypot(v1.x, v1.y) / K, f2 = Math.hypot(v2.x, v2.y) / K, fR = Math.hypot(v1.x + v2.x, v1.y + v2.y) / K;
        const cosA = (v1.x * v2.x + v1.y * v2.y) / (Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y) || 1);
        const ang = Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI;
        document.getElementById("hero-f1").textContent = f1.toFixed(1) + " N";
        document.getElementById("hero-f2").textContent = f2.toFixed(1) + " N";
        document.getElementById("hero-fR").textContent = fR.toFixed(1) + " N";
        document.getElementById("hero-ang").textContent = ang.toFixed(1) + "°";
      }
      function pos(ev) { const r = canvas.getBoundingClientRect(); return { x: (ev.clientX - r.left) * (W / r.width), y: (ev.clientY - r.top) * (H / r.height) }; }
      function near(p) {
        const A = { x: O.x + v1.x, y: O.y + v1.y }, B = { x: O.x + v2.x, y: O.y + v2.y };
        if (Math.hypot(p.x - A.x, p.y - A.y) < 26) return 1;
        if (Math.hypot(p.x - B.x, p.y - B.y) < 26) return 2;
        return 0;
      }
      canvas.addEventListener("pointerdown", ev => { const p = pos(ev); drag = near(p); if (drag) { canvas.setPointerCapture(ev.pointerId); canvas.style.cursor = "grabbing"; } });
      canvas.addEventListener("pointermove", ev => {
        const p = pos(ev);
        if (drag) {
          const v = { x: p.x - O.x, y: p.y - O.y };
          // 长度和边界约束
          const l = Math.hypot(v.x, v.y) || 1; const cl = Math.max(26, Math.min(maxMag, l)); v.x *= cl / l; v.y *= cl / l;
          v.x = Math.max(-(O.x - 22) / 2, Math.min((W - 22 - O.x) / 2, v.x));
          v.y = Math.max(-(O.y - 22) / 2, Math.min((H - 22 - O.y) / 2, v.y));
          if (drag === 1) v1 = v; else v2 = v; draw();
        } else { hover = near(p); canvas.style.cursor = hover ? "grab" : "default"; draw(); }
      });
      const up = () => { drag = 0; canvas.style.cursor = hover ? "grab" : "default"; draw(); };
      canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
      const ro = new ResizeObserver(fit); ro.observe(stage); fit();
      canvas._redraw = draw;
      fit();
      return () => ro.disconnect();
    }
  };

  window.LABS = [inclineLab, riverLab, instantLab, pendulumLab, collisionLab];
  window.HERO = hero;
})();
