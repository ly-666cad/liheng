/* 力衡 · 理论力学交互实验室 —— 应用逻辑（路由、渲染、交互） */
(function () {
  "use strict";
  const CH = window.CHAPTERS || [];
  const LABS = window.LABS || [];
  const QS = window.QUESTIONS || [];
  const app = document.getElementById("app");

  const PARTS = [
    { id: "statics", no: "第一篇", name: "静力学", en: "STATICS", intro: "从受力图到平衡方程——先把“力”这件事说清楚。" },
    { id: "kinematics", no: "第二篇", name: "运动学", en: "KINEMATICS", intro: "点的轨迹、刚体的转动、相对运动与平面运动。" },
    { id: "dynamics", no: "第三篇", name: "动力学", en: "DYNAMICS", intro: "力与运动的关系：动量、动量矩、动能，直至虚位移与振动。" }
  ];
  const RELATED = {
    "2": ["incline"], "3": ["incline"], "5": ["incline"], "6": ["pendulum"], "8": ["river"],
    "9": ["instant"], "10": ["incline"], "11": ["collision"], "12": ["collision"], "13": ["incline"],
    "14": ["incline", "pendulum"], "16": ["collision"], "17": ["pendulum"]
  };

  /* ---------------- 基础工具 ---------------- */
  const esc = s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const pad = n => String(n).padStart(2, "0");

  function tex(src, display) {
    try {
      if (window.katex) return window.katex.renderToString(String(src), { throwOnError: false, displayMode: !!display, strict: "ignore" });
    } catch (e) { /* fall through */ }
    return `<code class="tex-fallback">${esc(src)}</code>`;
  }

  /* 轻量内联排版：$...$ 数学、**加粗**、`行内代码` */
  function md(text) {
    if (text == null) return "";
    const store = [];
    let s = String(text);
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => { store.push(tex(t, true)); return "\u0000" + (store.length - 1) + "\u0000"; });
    s = s.replace(/\$([^$\n]+?)\$/g, (m, t) => { store.push(tex(t, false)); return "\u0000" + (store.length - 1) + "\u0000"; });
    s = esc(s);
    s = s.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/`([^`]+?)`/g, "<code>$1</code>");
    s = s.replace(/\u0000(\d+)\u0000/g, (m, i) => store[+i]);
    return s;
  }

  const ICON_FIT = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18 L12 4 L20 18 Z"/><path d="M12 4 V18"/><circle cx="12" cy="18" r="1.4" fill="currentColor"/></svg>`;

  /* ---------------- 本地进度 ---------------- */
  const LS_KEY = "liheng-progress-v1";
  function loadProgress() {
    try {
      const p = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      return { learned: Array.isArray(p.learned) ? p.learned : [], last: p.last || null, latest: p.latest || null };
    } catch (e) { return { learned: [], last: null, latest: null }; }
  }
  function saveProgress(p) { try { localStorage.setItem(LS_KEY, JSON.stringify(p)); } catch (e) { /* 忽略存储失败 */ } }
  function setLast(type, id) { const p = loadProgress(); p.last = { type, id }; p.latest = { type, id }; saveProgress(p); }

  let cleanups = [];
  function runCleanups() { cleanups.forEach(fn => { try { fn(); } catch (e) { /* ignore */ } }); cleanups = []; }

  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  /* ---------------- 首页 ---------------- */
  function viewHome() {
    const p = loadProgress();
    const learned = new Set(p.learned.map(Number));
    let ctaHref = "#/chapter/1", ctaLabel = "从第 1 章开始";
    if (p.last) {
      if (p.last.type === "chapter") { ctaHref = "#/chapter/" + p.last.id; ctaLabel = `继续学习 · 第 ${p.last.id} 章`; }
      else { const lab = LABS.find(l => l.id === p.last.id); if (lab) { ctaHref = "#/lab/" + lab.id; ctaLabel = `继续实验 · ${lab.name}`; } }
    } else {
      const next = CH.find(c => !learned.has(Number(c.id)));
      if (next && learned.size > 0) { ctaHref = "#/chapter/" + next.id; ctaLabel = `继续学习 · 第 ${next.id} 章`; }
    }

    const partsHtml = PARTS.map(part => {
      const list = CH.filter(c => c.part === part.id);
      return `
        <div class="part-row">
          <div class="part-head">
            <div class="part-tag">${part.no}</div>
            <div class="part-title-wrap">
              <h3>${part.name}<span class="part-en">${part.en}</span></h3>
              <p>${part.intro}</p>
            </div>
            <span class="part-count">${list.length} 章</span>
          </div>
          <div class="ch-grid">
            ${list.map(c => `
              <a class="ch-card ${learned.has(Number(c.id)) ? "learned" : ""}" href="#/chapter/${c.id}">
                <div class="ch-card-top">
                  <span class="ch-num">${pad(c.id)}</span>
                  <span class="ch-min">${c.minutes} 分钟</span>
                </div>
                <h4>${esc(c.title)}</h4>
                <p class="ch-tagline">${md(c.tagline)}</p>
                <div class="ch-card-foot">
                  <div class="ch-tags">${c.tags.slice(0, 3).map(t => `<span>${esc(t)}</span>`).join("")}</div>
                  <span class="ch-go">${learned.has(Number(c.id)) ? "✓" : "→"}</span>
                </div>
              </a>`).join("")}
          </div>
        </div>`;
    }).join("");

    const labCards = LABS.map(l => `
      <a class="lab-tcard" href="#/lab/${l.id}">
        <div class="lab-tcard-top"><span class="lab-tcard-no">${l.no}</span><span class="lab-tcard-en">${esc(l.en)}</span></div>
        <h3>${esc(l.name)}</h3>
        <p>${md(l.short)}</p>
        <span class="lab-tcard-go">进入实验 <i>→</i></span>
      </a>`).join("");

    app.innerHTML = `
    <div class="home">
      <section class="hero">
        <div class="container hero-in">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-line"></span>理论力学 · 交互式学习实验室</div>
            <h1>把抽象的力，<br>变成<span class="hl">看得见</span>的运动。</h1>
            <p class="lead">17 章系统讲义、5 个可动手的实验台、51 道带解析的自测题。公式不再死记硬背——拖动一个参数，看约束如何变化，看力如何流动。</p>
            <div class="hero-cta">
              <a class="btn primary" href="${ctaHref}">${esc(ctaLabel)} <span class="btn-arrow">→</span></a>
              <a class="btn ghost" href="#/labs">走进实验台</a>
            </div>
            <div class="hero-stats">
              <div class="stat"><b>17</b><span>章系统讲义</span></div>
              <div class="stat"><b>51</b><span>道自测题</span></div>
              <div class="stat"><b>05</b><span>个交互实验</span></div>
              <div class="stat"><b>100<span>%</span></b><span>离线可用</span></div>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-card">
              <div class="hero-card-head"><span class="live"><i></i>实时交互</span><span class="mono">力的合成 · 平行四边形定则</span></div>
              <div id="heroMount" class="hero-mount"></div>
            </div>
            <div class="hero-float">
              <div class="hf-line"><span>静力学</span><b>ΣF = 0</b></div>
              <div class="hf-line"><span>运动学</span><b>v<sub>a</sub> = v<sub>e</sub> + v<sub>r</sub></b></div>
              <div class="hf-line"><span>动力学</span><b>T<sub>2</sub> − T<sub>1</sub> = ΣW</b></div>
            </div>
          </div>
        </div>
      </section>

      <section class="formula-band" aria-label="贯穿全书的核心公式">
        <div class="container formula-band-in">
          <div class="fb-label"><span>贯穿全书的三行式子</span><small>CORE EQUATIONS</small></div>
          <div class="fb-item"><div class="fb-tex">${tex(String.raw`\sum \vec{F} = \vec{0}`, true)}</div><span>静力学 · 力系平衡</span></div>
          <div class="fb-item"><div class="fb-tex">${tex(String.raw`\vec{v}_a=\vec{v}_e+\vec{v}_r`, true)}</div><span>运动学 · 速度合成</span></div>
          <div class="fb-item"><div class="fb-tex">${tex(String.raw`T_2-T_1=\sum W`, true)}</div><span>动力学 · 动能定理</span></div>
        </div>
      </section>

      <section class="section" id="path">
        <div class="container">
          <div class="section-head">
            <div>
              <div class="eyebrow">CURRICULUM · 学习路径</div>
              <h2>十七章，一条清晰的路径</h2>
              <p>每一章都按“核心要点 → 公式速查 → 例题精讲 → 易错点”展开，读完就能立刻用实验和自测检验。</p>
            </div>
            <a class="link-more" href="#/chapters">查看全书目录 →</a>
          </div>
          ${partsHtml}
        </div>
      </section>

      <section class="section labs-teaser">
        <div class="container">
          <div class="section-head light">
            <div>
              <div class="eyebrow">INTERACTIVE LABS · 交互实验台</div>
              <h2>公式背过了？来亲手推一遍。</h2>
              <p>每个实验都配有可调参数、实时读数和探索任务。拖一拖滑块，看约束与临界条件怎样改变结果。</p>
            </div>
            <a class="link-more light" href="#/labs">全部实验 →</a>
          </div>
          <div class="lab-tcards">${labCards}</div>
        </div>
      </section>

      <section class="section quiz-teaser">
        <div class="container">
          <div class="quiz-banner">
            <div class="quiz-banner-copy">
              <div class="eyebrow">SELF CHECK · 随堂自测</div>
              <h2>每章 3 题，查漏补缺。</h2>
              <p>选完立即判定，并给出正确答案和解析。51 道题覆盖全部 17 章，从二力平衡到共振条件。</p>
              <div class="hero-cta">
                <a class="btn primary" href="#/quiz/1">开始第 1 章自测 <span class="btn-arrow">→</span></a>
                <a class="btn ghost" href="#/chapters">先翻翻目录</a>
              </div>
            </div>
            <div class="quiz-banner-art" aria-hidden="true">
              <div class="qba-card qba-back"></div>
              <div class="qba-card qba-front">
                <div class="qba-tag">第 3 章 · 单选</div>
                <div class="qba-q">平面任意力系平衡，最多能列出几个独立平衡方程？</div>
                <div class="qba-opts">
                  <span><b>A</b> 2</span><span><b>B</b> 3</span><span><b>C</b> 4</span><span><b>D</b> 6</span>
                </div>
                <div class="qba-ans"><i>✓</i> B · 三个：ΣF<sub>x</sub>=0、ΣF<sub>y</sub>=0、ΣM<sub>O</sub>=0</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>`;

    const mount = document.getElementById("heroMount");
    if (mount && window.HERO) {
      try {
        const destroy = window.HERO.mount(mount);
        if (typeof destroy === "function") cleanups.push(destroy);
      } catch (e) { console.error(e); }
    }
  }

  /* ---------------- 全书目录 ---------------- */
  function viewChapters() {
    const p = loadProgress();
    const learned = new Set(p.learned.map(Number));
    const pct = Math.round(learned.size / CH.length * 100);
    app.innerHTML = `
    <div class="page chapters-page">
      <div class="container">
        <a class="back-link" href="#/">← 返回首页</a>
        <header class="page-head">
          <div class="eyebrow">CURRICULUM · 全书目录</div>
          <h1>知识地图</h1>
          <p>三篇十七章，共 ${CH.length} 个核心章节。按顺序推进，或直接跳到你正在学的那一章。</p>
          <div class="progress-line">
            <div class="progress-track"><i style="width:${pct}%"></i></div>
            <span>已学完 <b>${learned.size}</b> / ${CH.length} 章</span>
          </div>
        </header>
        ${PARTS.map(part => {
          const list = CH.filter(c => c.part === part.id);
          return `
          <section class="part-block">
            <div class="part-head">
              <div class="part-tag">${part.no}</div>
              <div class="part-title-wrap">
                <h2>${part.name}<span class="part-en">${part.en}</span></h2>
                <p>${part.intro}</p>
              </div>
            </div>
            <div class="ch-rows">
              ${list.map(c => `
                <a class="ch-row ${learned.has(Number(c.id)) ? "learned" : ""}" href="#/chapter/${c.id}">
                  <span class="ch-row-num">${pad(c.id)}</span>
                  <div class="ch-row-main">
                    <h3>${esc(c.title)}</h3>
                    <p>${md(c.tagline)}</p>
                  </div>
                  <div class="ch-row-tags">${c.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
                  <span class="ch-row-state">${learned.has(Number(c.id)) ? "✓ 已学" : "开始 →"}</span>
                </a>`).join("")}
            </div>
          </section>`;
        }).join("")}
      </div>
    </div>`;
  }

  /* ---------------- 章节详情 ---------------- */
  function viewChapter(id) {
    const c = CH.find(x => Number(x.id) === Number(id));
    if (!c) return viewNotFound();
    const p = loadProgress();
    const learned = new Set(p.learned.map(Number));
    setLast("chapter", c.id);
    const part = PARTS.find(x => x.id === c.part) || { no: "", name: "", en: "" };
    const idx = CH.indexOf(c);
    const prev = CH[idx - 1], next = CH[idx + 1];
    const partChapters = CH.filter(x => x.part === c.part);
    const labIds = RELATED[String(c.id)] || [];
    const labs = labIds.map(lid => LABS.find(l => l.id === lid)).filter(Boolean);

    const ex = c.example || { steps: [] };
    app.innerHTML = `
    <div class="page chapter-page">
      <div class="container chapter-layout">
        <aside class="chapter-aside">
          <div class="aside-card">
            <div class="aside-label">本章导航</div>
            <nav class="aside-toc">
              <button type="button" class="toc-link" data-toc="sec-points"><span>01</span>核心要点</button>
              <button type="button" class="toc-link" data-toc="sec-formulas"><span>02</span>公式速查</button>
              <button type="button" class="toc-link" data-toc="sec-example"><span>03</span>例题精讲</button>
              <button type="button" class="toc-link" data-toc="sec-pitfalls"><span>04</span>易错警示</button>
              <a class="toc-quiz" href="#/quiz/${c.id}">本章自测 · 3 题 →</a>
            </nav>
          </div>
          <div class="aside-card aside-list-card">
            <div class="aside-label">${part.no} · ${part.name}</div>
            <ul class="aside-list">
              ${partChapters.map(x => `<li><a href="#/chapter/${x.id}" class="${x.id === c.id ? "current" : ""}"><span class="aside-num">${pad(x.id)}</span><span class="aside-title">${esc(x.title)}</span>${learned.has(Number(x.id)) ? '<i class="aside-ok">✓</i>' : ""}</a></li>`).join("")}
            </ul>
          </div>
        </aside>

        <article class="chapter-main">
          <header class="chapter-head">
            <div class="chapter-crumb"><a href="#/chapters">全书目录</a><span>/</span><span>${part.no} · ${part.name}</span></div>
            <div class="chapter-en">${esc(c.en)}</div>
            <h1>${esc(c.title)}</h1>
            <p class="chapter-tagline">${md(c.tagline)}</p>
            <div class="chapter-meta">
              <span>约 ${c.minutes} 分钟</span><span class="dot-sep">·</span><span>${c.tags.map(esc).join(" / ")}</span>
              <span class="learn-badge ${learned.has(Number(c.id)) ? "on" : ""}" id="learnBadge">${learned.has(Number(c.id)) ? "✓ 已学完" : "学习中"}</span>
            </div>
            <div class="chapter-actions">
              <a class="btn primary small-btn" href="#/quiz/${c.id}">做本章自测</a>
              <button type="button" class="btn ghost small-btn" id="learnBtn">${learned.has(Number(c.id)) ? "取消已学完" : "标记为已学完"}</button>
            </div>
          </header>

          <div class="chapter-intro">
            <p class="chapter-intro-text">${md(c.intro)}</p>
            <div class="objectives">
              <div class="obj-title"><span>本章目标</span><i>OBJECTIVES</i></div>
              <ul>${(c.objectives || []).map(o => `<li>${md(o)}</li>`).join("")}</ul>
            </div>
          </div>

          <section class="content-sec" id="sec-points">
            <div class="sec-head"><span class="sec-no">01</span><h2>核心要点</h2><span class="sec-line"></span></div>
            <div class="points">
              ${c.points.map((pt, i) => `
                <div class="point">
                  <div class="point-index">${i + 1}</div>
                  <div class="point-main">
                    <h3>${md(pt.title)}</h3>
                    <p>${md(pt.body)}</p>
                    ${pt.tex ? `<div class="tex-block">${tex(pt.tex, true)}</div>` : ""}
                  </div>
                </div>`).join("")}
            </div>
          </section>

          <section class="content-sec" id="sec-formulas">
            <div class="sec-head"><span class="sec-no">02</span><h2>公式速查</h2><span class="sec-line"></span></div>
            <div class="formula-grid">
              ${c.formulas.map(f => `
                <div class="formula-card">
                  <div class="f-name">${md(f.name)}</div>
                  <div class="f-tex">${tex(f.tex, true)}</div>
                  ${f.note ? `<div class="f-note">${md(f.note)}</div>` : ""}
                </div>`).join("")}
            </div>
          </section>

          <section class="content-sec" id="sec-example">
            <div class="sec-head"><span class="sec-no">03</span><h2>例题精讲</h2><span class="sec-line"></span></div>
            <div class="example-card">
              <div class="example-head">
                <span class="example-tag">例题</span>
                <h3>${md(ex.title || "")}</h3>
              </div>
              <div class="example-problem"><b>题目</b><span>${md(ex.problem || "")}</span></div>
              <div class="steps">
                ${(ex.steps || []).map((st, i) => `
                  <div class="step" data-step="${i}" ${i > 0 ? "hidden" : ""}>
                    <div class="step-title"><span class="step-no">第 ${i + 1} 步</span>${md(st.title || "")}</div>
                    <div class="step-body">
                      <p>${md(st.body || "")}</p>
                      ${st.tex ? `<div class="tex-block">${tex(st.tex, true)}</div>` : ""}
                    </div>
                  </div>`).join("")}
              </div>
              <div class="step-actions">
                <button type="button" class="btn ghost small-btn" id="stepBtn">显示下一步</button>
                <span class="step-count" id="stepCount"></span>
              </div>
              <div class="example-answer" id="exampleAnswer" hidden>
                <div class="answer-label">结论</div>
                <p>${md(ex.answer || "")}</p>
                ${ex.answerTex ? `<div class="tex-block">${tex(ex.answerTex, true)}</div>` : ""}
              </div>
            </div>
          </section>

          <section class="content-sec" id="sec-pitfalls">
            <div class="sec-head"><span class="sec-no">04</span><h2>易错警示</h2><span class="sec-line"></span></div>
            <div class="pitfalls">
              ${(c.pitfalls || []).map((t, i) => `<div class="pitfall"><span class="pitfall-mark">!</span><p>${md(t)}</p></div>`).join("")}
            </div>
          </section>

          <div class="tip-box">
            <div class="tip-label">一句话记住 <span>TIP</span></div>
            <p>${md(c.tip || "")}</p>
          </div>

          ${labs.length ? `
          <div class="chapter-labs">
            <div class="chapter-labs-title">配合本章的交互实验</div>
            ${labs.map(l => `<a class="chapter-lab" href="#/lab/${l.id}"><span class="chapter-lab-no">${l.no}</span><div><b>${esc(l.name)}</b><small>${esc(l.en)}</small></div><i>进入 →</i></a>`).join("")}
          </div>` : ""}

          <nav class="chapter-pager">
            ${prev ? `<a class="pager-btn prev" href="#/chapter/${prev.id}"><small>← 上一章</small><b>${esc(prev.title)}</b></a>` : `<span class="pager-btn disabled"><small>← 上一章</small><b>已经是第一章</b></span>`}
            ${next ? `<a class="pager-btn next" href="#/chapter/${next.id}"><small>下一章 →</small><b>${esc(next.title)}</b></a>` : `<a class="pager-btn next" href="#/quiz/${c.id}"><small>已是最后一章 →</small><b>做本章自测，检验一下</b></a>`}
          </nav>
        </article>
      </div>
    </div>`;

    /* 目录滚动 */
    app.querySelectorAll(".toc-link").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.toc);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* 例题逐步展开 */
    const stepEls = Array.from(app.querySelectorAll(".step"));
    const answerEl = document.getElementById("exampleAnswer");
    const stepBtn = document.getElementById("stepBtn");
    const stepCount = document.getElementById("stepCount");
    let shown = Math.min(1, stepEls.length);
    function updateSteps() {
      stepEls.forEach((s, i) => { s.hidden = i >= shown; });
      stepCount.textContent = `已展示 ${shown} / ${stepEls.length} 步`;
      if (shown >= stepEls.length) {
        stepBtn.disabled = true; stepBtn.textContent = "全部步骤已展开";
        if (answerEl) answerEl.hidden = false;
      } else {
        stepBtn.disabled = false; stepBtn.textContent = "显示下一步";
        if (answerEl) answerEl.hidden = true;
      }
    }
    if (stepBtn) {
      stepBtn.addEventListener("click", () => { shown = Math.min(shown + 1, stepEls.length); updateSteps(); });
      updateSteps();
    }

    /* 标记已学完 */
    const learnBtn = document.getElementById("learnBtn");
    if (learnBtn) {
      learnBtn.addEventListener("click", () => {
        const prog = loadProgress();
        const set = new Set(prog.learned.map(Number));
        const on = !set.has(Number(c.id));
        if (on) set.add(Number(c.id)); else set.delete(Number(c.id));
        prog.learned = Array.from(set);
        saveProgress(prog);
        learnBtn.textContent = on ? "取消已学完" : "标记为已学完";
        const badge = document.getElementById("learnBadge");
        if (badge) { badge.textContent = on ? "✓ 已学完" : "学习中"; badge.classList.toggle("on", on); }
        const cur = app.querySelector(".aside-list a.current");
        if (cur) {
          let ok = cur.querySelector(".aside-ok");
          if (on && !ok) { ok = document.createElement("i"); ok.className = "aside-ok"; ok.textContent = "✓"; cur.appendChild(ok); }
          if (!on && ok) ok.remove();
        }
        toast(on ? "已标记为学完，继续下一章吧" : "已取消“学完”标记");
      });
    }
  }

  /* ---------------- 实验台列表 ---------------- */
  function viewLabs() {
    app.innerHTML = `
    <div class="page labs-page">
      <div class="container">
        <a class="back-link" href="#/">← 返回首页</a>
        <header class="page-head">
          <div class="eyebrow">INTERACTIVE LABS · 交互实验台</div>
          <h1>动手拖一拖，<br>物理就“活”过来了。</h1>
          <p>五个可交互的力学实验：调参数、看实时读数、完成探索任务。每个实验都对应教材中的核心模型，适合课前预习与课后验证。</p>
        </header>
        <div class="labs-grid">
          ${LABS.map(l => `
            <a class="lab-card" href="#/lab/${l.id}">
              <div class="lab-card-head">
                <span class="lab-card-no">${l.no}</span>
                <span class="lab-card-tag">${esc(l.tag)}</span>
              </div>
              <h3>${esc(l.name)}</h3>
              <div class="lab-card-en">${esc(l.en)}</div>
              <p>${md(l.short)}</p>
              <div class="lab-card-foot"><span>${l.tasks.length} 个探索任务</span><i>进入实验 →</i></div>
            </a>`).join("")}
        </div>
        <div class="labs-note">
          <b>怎么用？</b>先读实验原理，再调参数观察读数变化，最后带着探索任务回到讲义里找公式解释——这比直接看答案记得牢。
        </div>
      </div>
    </div>`;
  }

  /* ---------------- 实验详情 ---------------- */
  function viewLab(id) {
    const lab = LABS.find(l => l.id === id);
    if (!lab) return viewNotFound();
    setLast("lab", lab.id);
    const others = LABS.filter(l => l.id !== lab.id).slice(0, 3);
    app.innerHTML = `
    <div class="page lab-page">
      <div class="container">
        <a class="back-link" href="#/labs">← 返回实验台</a>
        <header class="lab-head">
          <div class="lab-head-left">
            <div class="eyebrow">${esc(lab.tag)} · 实验 ${lab.no}</div>
            <h1>${esc(lab.name)}</h1>
            <div class="lab-en">${esc(lab.en)}</div>
            <p class="lab-short">${md(lab.short)}</p>
          </div>
        </header>

        <div class="lab-play">
          <div class="lab-play-head">
            <span class="lab-play-title"><i class="live"><b></b></i>交互实验台</span>
            <span class="mono">拖动滑块 / 直接操作画布</span>
          </div>
          <div class="lab-mount" id="labMount"></div>
        </div>

        <div class="lab-notes">
          <div class="lab-note-card">
            <h3><span class="note-no">A</span>实验原理</h3>
            <p>${md(lab.principle)}</p>
            <div class="lab-formulas">
              ${lab.formulas.map(f => `<div class="lab-formula">${tex(f, true)}</div>`).join("")}
            </div>
          </div>
          <div class="lab-note-card">
            <h3><span class="note-no">B</span>探索任务</h3>
            <ol class="lab-tasks">
              ${lab.tasks.map(t => `<li>${md(t)}</li>`).join("")}
            </ol>
            <div class="lab-tip">提示：把读数记录下来，试着用讲义中的公式预测下一次调整后的结果。</div>
          </div>
        </div>

        <div class="lab-others">
          <div class="lab-others-title">换一个实验</div>
          <div class="lab-others-grid">
            ${others.map(l => `<a class="lab-other" href="#/lab/${l.id}"><span class="lab-other-no">${l.no}</span><div><b>${esc(l.name)}</b><small>${esc(l.en)}</small></div><i>→</i></a>`).join("")}
          </div>
        </div>
      </div>
    </div>`;

    const mount = document.getElementById("labMount");
    if (mount) {
      try {
        const destroy = lab.mount(mount);
        if (typeof destroy === "function") cleanups.push(destroy);
      } catch (e) {
        console.error(e);
        mount.innerHTML = `<div class="lab-error">实验加载失败，请刷新页面重试。</div>`;
      }
    }
  }

  /* ---------------- 随堂自测 ---------------- */
  function viewQuiz(chId) {
    const ch = Number(chId) || 1;
    const chInfo = CH.find(c => Number(c.id) === ch);
    const qs = QS.filter(q => q.ch === ch);
    let idx = 0, answered = false, results = [];

    app.innerHTML = `
    <div class="page quiz-page">
      <div class="container quiz-container">
        <a class="back-link" href="#/chapter/${ch}">← 返回第 ${ch} 章讲义</a>
        <header class="quiz-head">
          <div class="eyebrow">SELF CHECK · 随堂自测</div>
          <h1>${esc(chInfo ? `第 ${ch} 章 · ${chInfo.title}` : `第 ${ch} 章`)}</h1>
          <p>本章共 ${qs.length} 道单选题，选完立即判定并给出解析。</p>
        </header>
        <div class="quiz-chips" aria-label="选择章节">
          ${CH.map(c => `<a class="quiz-chip ${Number(c.id) === ch ? "active" : ""}" href="#/quiz/${c.id}" title="${esc(c.title)}">第 ${c.id} 章</a>`).join("")}
        </div>
        <div id="quizStage"></div>
      </div>
    </div>`;

    const stage = document.getElementById("quizStage");
    if (!qs.length) { stage.innerHTML = `<div class="quiz-card"><p>本章暂无题目。</p></div>`; return; }

    function renderQuestion() {
      answered = false;
      const q = qs[idx];
      stage.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-top">
            <span class="quiz-count">第 <b>${idx + 1}</b> / ${qs.length} 题</span>
            <div class="quiz-dots">${qs.map((_, i) => `<i class="${i < idx ? (results[i] && results[i].correct ? "ok" : "bad") : i === idx ? "now" : ""}"></i>`).join("")}</div>
          </div>
          <div class="quiz-bar"><i style="width:${(idx / qs.length) * 100}%"></i></div>
          <div class="quiz-q">${md(q.q)}</div>
          <div class="quiz-options">
            ${q.options.map((o, i) => `<button type="button" class="quiz-opt" data-i="${i}"><span class="opt-key">${"ABCD"[i]}</span><span class="opt-txt">${md(o)}</span><span class="opt-mark"></span></button>`).join("")}
          </div>
          <div class="quiz-feedback" id="quizFeedback" hidden></div>
          <div class="quiz-actions">
            <button type="button" class="btn primary small-btn" id="quizNext" hidden>${idx === qs.length - 1 ? "查看结果" : "下一题"} →</button>
          </div>
        </div>`;

      stage.querySelectorAll(".quiz-opt").forEach(btn => btn.addEventListener("click", () => choose(Number(btn.dataset.i))));
    }

    function choose(i) {
      if (answered) return;
      answered = true;
      const q = qs[idx];
      const correct = i === q.answer;
      results[idx] = { chosen: i, correct };
      const opts = Array.from(stage.querySelectorAll(".quiz-opt"));
      opts.forEach((btn, k) => {
        btn.disabled = true;
        btn.classList.toggle("correct", k === q.answer);
        btn.classList.toggle("wrong", k === i && !correct);
        if (k === q.answer) btn.querySelector(".opt-mark").textContent = "✓";
        else if (k === i) btn.querySelector(".opt-mark").textContent = "✕";
      });
      const fb = document.getElementById("quizFeedback");
      fb.hidden = false;
      fb.className = "quiz-feedback " + (correct ? "ok" : "bad");
      fb.innerHTML = `
        <div class="fb-head"><span class="fb-icon">${correct ? "✓" : "✕"}</span><b>${correct ? "回答正确" : "回答错误"}：正确答案是 ${"ABCD"[q.answer]}</b></div>
        <div class="fb-body">${md(q.explain)}</div>`;
      const next = document.getElementById("quizNext");
      next.hidden = false;
      next.focus({ preventScroll: true });
    }

    function renderResult() {
      const total = qs.length;
      const got = results.filter(r => r && r.correct).length;
      const pct = Math.round(got / total * 100);
      const verdict = got === total ? "全对，这一章掌握得很扎实。" : got >= Math.ceil(total * 0.67) ? "不错，再看一眼错题的解析就稳了。" : "建议回讲义把核心要点再过一遍，再来挑战。";
      stage.innerHTML = `
        <div class="quiz-result">
          <div class="result-top">
            <div class="score-ring" style="--p:${pct}"><div class="score-inner"><b>${got}</b><span>/ ${total}</span></div></div>
            <div class="result-copy">
              <div class="eyebrow">RESULT · 自测结果</div>
              <h2>答对 ${got} / ${total} 题</h2>
              <p>${verdict}</p>
              <div class="result-actions">
                <button type="button" class="btn primary small-btn" id="quizRetry">再测一次</button>
                <a class="btn ghost small-btn" href="#/chapter/${ch}">回到讲义</a>
              </div>
            </div>
          </div>
          <div class="result-review">
            <div class="review-title">逐题回顾</div>
            ${qs.map((q, i) => {
              const r = results[i] || { chosen: -1, correct: false };
              return `
                <div class="review-item ${r.correct ? "ok" : "bad"}">
                  <div class="review-head"><span class="review-mark">${r.correct ? "✓" : "✕"}</span><b>第 ${i + 1} 题</b><span>你的答案：${"ABCD"[r.chosen]}　正确答案：${"ABCD"[q.answer]}</span></div>
                  <div class="review-q">${md(q.q)}</div>
                  <div class="review-exp">${md(q.explain)}</div>
                </div>`;
            }).join("")}
          </div>
        </div>`;
      const retry = document.getElementById("quizRetry");
      if (retry) retry.addEventListener("click", () => { idx = 0; answered = false; results = []; renderQuestion(); });
    }

    renderQuestion();

    // 绑定“下一题”使用事件委托，避免每次重渲染重复绑定
    stage.addEventListener("click", ev => {
      const btn = ev.target.closest("#quizNext");
      if (!btn) return;
      if (idx === qs.length - 1) { renderResult(); }
      else { idx++; renderQuestion(); }
    });
  }

  function viewNotFound() {
    app.innerHTML = `
    <div class="page">
      <div class="container notfound">
        <div class="eyebrow">404 · 页面走丢了</div>
        <h1>这里没有内容</h1>
        <p>你访问的页面不存在，回到首页继续你的学习路径吧。</p>
        <a class="btn primary" href="#/">返回首页 →</a>
      </div>
    </div>`;
  }

  /* ---------------- 路由 ---------------- */
  function updateNav() {
    const key = navKey();
    document.querySelectorAll("#mainNav a").forEach(a => {
      const on = a.dataset.nav === key;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  function navKey() {
    const seg = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const top = seg[0] || "home";
    if (top === "chapter" || top === "chapters") return "chapters";
    if (top === "lab" || top === "labs") return "labs";
    if (top === "quiz") return "quiz";
    return "home";
  }

  function router() {
    runCleanups();
    closeNav();
    const seg = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const top = seg[0] || "";
    if (!top) viewHome();
    else if (top === "chapters") viewChapters();
    else if (top === "chapter") viewChapter(seg[1]);
    else if (top === "labs") viewLabs();
    else if (top === "lab") viewLab(seg[1]);
    else if (top === "quiz") viewQuiz(seg[1]);
    else viewNotFound();
    updateNav();
    window.scrollTo(0, 0);
  }

  /* ---------------- 导航交互 ---------------- */
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("navToggle");
  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));
  }
  window.addEventListener("resize", () => { if (window.innerWidth > 900) closeNav(); });

  /* ---------------- 启动 ---------------- */
  window.addEventListener("hashchange", router);
  let booted = false;
  function boot() {
    if (booted) return; booted = true;
    if (!CH.length) { app.innerHTML = `<div class="container notfound"><h1>数据加载失败</h1><p>请检查 js 目录下的数据文件是否存在。</p></div>`; return; }
    router();
    if (location.hash) {
      // 处理首次进入带锚点的情况
      window.scrollTo(0, 0);
    }
    // 让页面在字体加载后重绘 Canvas 尺寸
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { window.dispatchEvent(new Event("resize")); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
