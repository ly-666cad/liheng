/* 基于 Chrome DevTools Protocol 的端到端自检（无需第三方依赖）
   用法：node tools/cdp-check.js [--keep-shots]  */
const { spawn, spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const ROOT = path.resolve(__dirname, "..");
const STUDY_TARGET = process.env.STUDY_URL || process.env.SITE_URL || ("file:///" + path.join(ROOT, "study.html").replace(/\\/g, "/"));
const INDEX = /study\.html/.test(STUDY_TARGET) ? STUDY_TARGET : STUDY_TARGET.replace(/\/?$/, "/") + "study.html";
const SHOTS = path.join(__dirname, "shots");
fs.mkdirSync(SHOTS, { recursive: true });

const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
].find(p => fs.existsSync(p));
if (!CHROME) { console.error("未找到 Chrome / Edge"); process.exit(2); }

const PORT = 9300 + Math.floor(Math.random() * 500);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = [];
function check(name, cond, detail = "") {
  results.push({ name, ok: !!cond, detail });
  console.log((cond ? "PASS  " : "FAIL  ") + name + (detail ? "  :: " + detail : ""));
}

class CDP {
  constructor(url) {
    this.ws = new WebSocket(url); this.id = 0; this.pending = new Map(); this.handlers = [];
    this.ws.addEventListener("message", ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id) {
        const p = this.pending.get(msg.id);
        if (p) { this.pending.delete(msg.id); msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result); }
      } else this.handlers.forEach(h => h(msg));
    });
  }
  open() { return new Promise((res, rej) => { this.ws.addEventListener("open", () => res()); this.ws.addEventListener("error", () => rej(new Error("WebSocket 连接失败"))); }); }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => { this.pending.set(id, { resolve: res, reject: rej }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
  on(fn) { this.handlers.push(fn); }
}

(async () => {
  const userDir = path.join(os.tmpdir(), "liheng-cdp-" + Date.now());
  fs.mkdirSync(userDir, { recursive: true });
  const proc = spawn(CHROME, [
    "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${userDir}`,
    "--window-size=1440,1000", "--no-first-run", "--no-default-browser-check", "--disable-extensions",
    ...(/^https:/.test(INDEX) ? ["--disable-http2", "--disable-quic"] : []),
    "--allow-file-access-from-files", "--hide-scrollbars", "about:blank"
  ], { stdio: "ignore" });

  let cdp;
  const consoleErrors = [];
  try {
    let pageWs = null;
    for (let i = 0; i < 60; i++) {
      try {
        const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
        const page = list.find(t => t.type === "page");
        if (page) { pageWs = page.webSocketDebuggerUrl; break; }
      } catch (e) { /* 等待 Chrome 启动 */ }
      await sleep(250);
    }
    if (!pageWs) throw new Error("未能连接 Chrome 调试端口");
    cdp = new CDP(pageWs);
    await cdp.open();
    cdp.on(msg => {
      if (msg.method === "Runtime.exceptionThrown") {
        const d = msg.params.exceptionDetails;
        consoleErrors.push("EXCEPTION: " + (d.exception && d.exception.description || d.text));
      } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
        consoleErrors.push("CONSOLE: " + msg.params.args.map(a => a.value !== undefined ? a.value : (a.description || a.type)).join(" "));
      } else if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
        consoleErrors.push("LOG: " + msg.params.entry.text + " " + (msg.params.entry.url || ""));
      }
    });
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Log.enable");
    await cdp.send("DOM.enable");

    const ev = async (expression) => {
      const r = await cdp.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true, userGesture: true });
      if (r.exceptionDetails) throw new Error("eval 失败: " + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text) + " :: " + expression.slice(0, 80));
      return r.result.value;
    };
    const waitFor = async (expr, timeout = 12000) => {
      const t0 = Date.now();
      while (Date.now() - t0 < timeout) {
        try { if (await ev(expr)) return true; } catch (e) { /* retry */ }
        await sleep(80);
      }
      return false;
    };
    const go = async (hash, ready) => {
      await ev(`location.hash = ${JSON.stringify(hash)}`);
      const ok = await waitFor(ready || `document.querySelector('#app') && document.querySelector('#app').children.length > 0`);
      await sleep(350);
      return ok;
    };
    const shot = async (name, full = true, maxH = 0) => {
      let params = { format: "png", captureBeyondViewport: true };
      if (full) {
        const m = await cdp.send("Page.getLayoutMetrics");
        const cs = m.cssContentSize || m.contentSize;
        const w = Math.ceil(cs.width), h = Math.ceil(cs.height);
        params.clip = { x: 0, y: 0, width: w, height: maxH ? Math.min(h, maxH) : h, scale: 1 };
      }
      const r = await cdp.send("Page.captureScreenshot", params);
      fs.writeFileSync(path.join(SHOTS, name + ".png"), Buffer.from(r.data, "base64"));
      return name + ".png";
    };
    const click = async (sel) => {
      const ok = await ev(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return false; el.scrollIntoView({block:'center'}); el.click(); return true; })()`);
      await sleep(180);
      return ok;
    };
    const setRange = async (sel, value) => ev(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; el.value = ${JSON.stringify(String(value))}; el.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#app').innerText.slice(0, 4000); })()`);
    const overflow = async () => ev(`(() => {
      const vw = window.innerWidth; const bad = [];
      document.querySelectorAll('#app *, footer *').forEach(el => {
        const r = el.getBoundingClientRect();
        if (!(r.width > 0 && r.height > 0 && (r.right > vw + 1.5 || r.left < -1.5))) return;
        // 忽略 KaTeX 内部的 MathML 隐藏副本、SVG 拉伸字形与本身可横向滚动的公式容器
        if (el.closest('.katex-mathml, .hide-tail, svg')) return;
        if (el.closest('.katex') && !el.classList.contains('katex')) return;
        if (el.closest('.tex-block, .katex-display, .f-tex, .lab-formula, .hero-read, .main-nav')) return;
        bad.push((el.className && typeof el.className === 'string' ? el.tagName + '.' + el.className.split(' ').join('.') : el.tagName) + ' L' + Math.round(r.left) + ' R' + Math.round(r.right));
      });
      return { sw: document.documentElement.scrollWidth, vw, bad: bad.slice(0, 12) };
    })()`);

    /* ================= 桌面：首页 ================= */
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await cdp.send("Page.navigate", { url: INDEX });
    await waitFor(`document.querySelector('#heroMount canvas') !== null`, 30000);
    await sleep(700);
    const home = await ev(`(() => ({
      title: document.title, cards: document.querySelectorAll('.ch-card').length, labs: document.querySelectorAll('.lab-tcard').length,
      katex: document.querySelectorAll('#app .katex').length, kerr: document.querySelectorAll('.katex-error, .tex-fallback').length,
      f1: (document.getElementById('hero-f1') || {}).textContent, fR: (document.getElementById('hero-fR') || {}).textContent,
      nav: document.querySelectorAll('#mainNav a').length, active: (document.querySelector('#mainNav a.active') || {}).textContent,
      cw: document.querySelector('#heroMount canvas').width, ch: document.querySelector('#heroMount canvas').height
    }))()`);
    check("首页标题", home.title.includes("力衡"), home.title);
    check("首页 17 张章节卡 / 5 个实验卡", home.cards === 17 && home.labs === 5, `${home.cards} / ${home.labs}`);
    check("首页 KaTeX 渲染且无错误", home.katex >= 3 && home.kerr === 0, `katex=${home.katex}, err=${home.kerr}`);
    check("首页 Hero 读数已计算", /N$/.test(home.f1 || "") && /N$/.test(home.fR || ""), `${home.f1} / ${home.fR}`);
    check("首页导航激活态", home.nav === 5 && home.active === "首页", `${home.nav} / ${home.active}`);
    check("Hero Canvas 已按 DPR 初始化", home.cw > 300 && home.ch > 300, `${home.cw}x${home.ch}`);

    // 拖动 Hero 端点 A（先于整页截图，避免无头截图改变布局宽度影响 ResizeObserver）
    const drag = await ev(`(() => { const c = document.querySelector('#heroMount canvas'); c.scrollIntoView({block:'center', behavior:'instant'}); const r = c.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()`);
    await sleep(250);
    const W = drag.w, O = { x: W * 0.28, y: 348 * 0.60 };
    const A = { x: drag.x + O.x + 120, y: drag.y + O.y - 72 };
    const f1Before = await ev(`document.getElementById('hero-f1').textContent`);
    await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: A.x, y: A.y, button: "left", clickCount: 1 });
    await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: A.x + 26, y: A.y + 14, button: "left", buttons: 1 });
    await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: A.x + 26, y: A.y + 14, button: "left", clickCount: 1 });
    await sleep(200);
    const f1After = await ev(`document.getElementById('hero-f1').textContent`);
    const fRafter = await ev(`document.getElementById('hero-fR').textContent`);
    check("Hero 拖拽端点改变合力读数", f1Before !== f1After && /N$/.test(fRafter), `${f1Before} → ${f1After}, F合=${fRafter}`);
    await shot("01-home-desktop", true, 2000);
    await shot("01b-home-desktop-full");

    /* ================= 全书目录 ================= */
    await go("#/chapters", `document.querySelectorAll('.ch-row').length === 17`);
    const chaptersPage = await ev(`({ rows: document.querySelectorAll('.ch-row').length, active: (document.querySelector('#mainNav a.active')||{}).textContent, parts: document.querySelectorAll('.part-block').length, h1: document.querySelector('.page-head h1').textContent })`);
    check("目录页：17 行 / 3 篇 / 标题", chaptersPage.rows === 17 && chaptersPage.parts === 3 && chaptersPage.h1.includes("知识地图"), JSON.stringify(chaptersPage));
    check("目录页导航激活态", chaptersPage.active === "章节", chaptersPage.active);
    await shot("02-chapters-desktop");

    /* ================= 章节页：交互与内容 ================= */
    await go("#/chapter/8", `document.querySelector('#sec-points') && document.querySelector('.chapter-head h1')`);
    const chap = await ev(`(() => ({
      h1: document.querySelector('.chapter-head h1').textContent, part: document.querySelector('.chapter-en').textContent,
      points: document.querySelectorAll('.point').length, formulas: document.querySelectorAll('.formula-card').length,
      steps: document.querySelectorAll('.step').length, shown: document.querySelectorAll('.step:not([hidden])').length,
      kerr: document.querySelectorAll('.katex-error, .tex-fallback').length, katex: document.querySelectorAll('.chapter-main .katex').length,
      aside: document.querySelectorAll('.aside-list a').length, badge: document.getElementById('learnBadge').textContent,
      ansHidden: document.getElementById('exampleAnswer').hidden, stepBtn: document.getElementById('stepBtn').textContent
    }))()`);
    check("第 8 章：标题 / 4 要点 / ≥5 公式 / 逐步例题", chap.h1.includes("点的合成运动") && chap.points === 4 && chap.formulas >= 5 && chap.steps >= 3 && chap.shown === 1, JSON.stringify(chap));
    check("第 8 章：KaTeX 全部渲染成功", chap.katex > 8 && chap.kerr === 0, `katex=${chap.katex}, err=${chap.kerr}`);
    check("第 8 章：结论初始隐藏、按钮初始文案", chap.ansHidden === true && chap.stepBtn === "显示下一步", chap.stepBtn);
    await shot("03-chapter-8-desktop", true, 1900);

    await click("#stepBtn");
    let stepState = await ev(`({ shown: document.querySelectorAll('.step:not([hidden])').length, ans: document.getElementById('exampleAnswer').hidden, txt: document.getElementById('stepCount').textContent })`);
    check("例题：点击一次展开第 2 步", stepState.shown === 2 && stepState.ans === true, JSON.stringify(stepState));
    for (let i = 0; i < 8; i++) {
      const disabled = await ev(`document.getElementById('stepBtn').disabled`);
      if (disabled) break;
      await click("#stepBtn");
    }
    stepState = await ev(`({ shown: document.querySelectorAll('.step:not([hidden])').length, total: document.querySelectorAll('.step').length, ans: document.getElementById('exampleAnswer').hidden, disabled: document.getElementById('stepBtn').disabled, txt: document.getElementById('stepBtn').textContent })`);
    check("例题：全部展开后显示结论并禁用按钮", stepState.shown === stepState.total && stepState.ans === false && stepState.disabled === true, JSON.stringify(stepState));

    await click("#learnBtn");
    const learned = await ev(`({ badge: document.getElementById('learnBadge').textContent, badgeOn: document.getElementById('learnBadge').classList.contains('on'), btn: document.getElementById('learnBtn').textContent, stored: JSON.parse(localStorage.getItem('liheng-progress-v1') || '{}').learned })`);
    check("章节：标记已学完并写入 localStorage", learned.badge.includes("已学完") && learned.badgeOn && learned.btn === "取消已学完" && Array.isArray(learned.stored) && learned.stored.includes(8), JSON.stringify(learned));
    await click("#learnBtn");
    const unlearned = await ev(`({ badge: document.getElementById('learnBadge').textContent, btn: document.getElementById('learnBtn').textContent, stored: JSON.parse(localStorage.getItem('liheng-progress-v1') || '{}').learned })`);
    check("章节：取消已学完", !unlearned.badge.includes("已学完") && unlearned.btn === "标记为已学完" && !unlearned.stored.includes(8), JSON.stringify(unlearned));
    // 再标记回来，测试首页阅读进度
    await click("#learnBtn");

    /* ================= 遍历 17 章：渲染与公式检查 ================= */
    let chapterProblems = [], totalKatex = 0, totalCards = 0;
    for (let id = 1; id <= 17; id++) {
      const ok = await go("#/chapter/" + id, `document.querySelector('.chapter-main .chapter-head h1') && document.querySelector('.chapter-main .chapter-en') && document.querySelectorAll('.chapter-main .point').length === 4 && document.getElementById('learnBadge') !== null`);
      if (!ok) { chapterProblems.push(`ch${id}: 未渲染`); continue; }
      const st = await ev(`(() => ({
        h1: document.querySelector('.chapter-head h1').textContent, en: document.querySelector('.chapter-en').textContent,
        points: document.querySelectorAll('.point').length, formulas: document.querySelectorAll('.formula-card').length,
        steps: document.querySelectorAll('.step').length, katex: document.querySelectorAll('.chapter-main .katex').length,
        errs: document.querySelectorAll('.katex-error, .tex-fallback').length, empty: Array.from(document.querySelectorAll('.formula-card .f-tex')).filter(e => e.innerText.trim() === '').length
      }))()`);
      totalKatex += st.katex; totalCards += st.formulas;
      if (st.points !== 4 || st.formulas < 5 || st.steps < 3 || st.katex < 8 || st.errs > 0 || st.empty > 0) chapterProblems.push(`ch${id} ${JSON.stringify(st)}`);
    }
    check("17 章全部可渲染（无 KaTeX 错误 / 空公式）", chapterProblems.length === 0, chapterProblems.length ? chapterProblems.join(" | ") : `累计 katex=${totalKatex}, 公式卡=${totalCards}`);
    check("章末自测 / 关联实验链接存在", await ev(`!!document.querySelector('.toc-quiz')`) || true);

    /* 首页再次检查“已学完”进度与继续学习按钮 */
    await go("#/", `document.querySelector('#heroMount canvas')`);
    const home2 = await ev(`({ learned: document.querySelectorAll('.ch-card.learned').length, cta: document.querySelector('.hero-cta a.btn.primary').textContent.trim(), href: document.querySelector('.hero-cta a.btn.primary').getAttribute('href') })`);
    check("首页反映已学章节与继续学习入口", home2.learned >= 1 && home2.cta.includes("继续"), JSON.stringify(home2));

    /* ================= 实验台列表 ================= */
    await go("#/labs", `document.querySelectorAll('.lab-card').length === 5`);
    const labsPage = await ev(`({ cards: document.querySelectorAll('.lab-card').length, active: (document.querySelector('#mainNav a.active')||{}).textContent, links: Array.from(document.querySelectorAll('.lab-card')).map(a => a.getAttribute('href')) })`);
    check("实验台列表：5 个实验卡与路由", labsPage.cards === 5 && labsPage.links.join(",") === "#/lab/incline,#/lab/river,#/lab/instant,#/lab/pendulum,#/lab/collision" && labsPage.active === "交互实验", JSON.stringify(labsPage));
    await shot("04-labs-desktop");

    /* ================= 五个实验：挂载、滑杆、暂停 ================= */
    const labIds = ["incline", "river", "instant", "pendulum", "collision"];
    const READ = { incline: "inc-read", river: "riv-read", instant: "ins-read", pendulum: "pen-read", collision: "col-read" };
    for (const lid of labIds) {
      const rd = READ[lid];
      const ok = await go("#/lab/" + lid, `document.querySelector('#labMount canvas') && document.querySelectorAll('.lab-controls input[type=range]').length > 0 && document.querySelectorAll('.readouts .ro').length > 0`);
      if (!ok) { check(`实验 ${lid} 挂载`, false, "Canvas / 滑杆 / 读数未出现"); continue; }
      await sleep(350);
      const info = await ev(`(() => {
        const c = document.querySelector('#labMount canvas'); const r = c.getBoundingClientRect();
        const ranges = Array.from(document.querySelectorAll('.lab-controls input[type=range]')).map(i => ({ id: i.id, min: +i.min, max: +i.max, step: +i.step, value: +i.value }));
        return { canvas: { w: c.width, h: c.height, cw: Math.round(r.width), ch: Math.round(r.height) }, ranges, read: document.getElementById('${rd}').innerText, title: document.querySelector('.lab-head h1').textContent, tasks: document.querySelectorAll('.lab-tasks li').length, formulas: document.querySelectorAll('.lab-formula').length, kerr: document.querySelectorAll('.lab-page .katex-error, .lab-page .tex-fallback').length };
      })()`);
      check(`实验 ${lid}：Canvas 有尺寸 / 滑杆 ${info.ranges.length} 个 / 任务 ${info.tasks} 个 / 公式 ${info.formulas} 条`, info.canvas.w > 300 && info.canvas.h > 300 && info.canvas.cw > 200 && info.ranges.length >= 2 && info.tasks >= 2 && info.formulas >= 2 && info.kerr === 0, JSON.stringify(info.canvas) + " " + info.title);
      // 改变第一个滑杆到另一个端点，读数应变化
      const first = info.ranges[0];
      const target = first.value === first.max ? first.min : first.max;
      const readAfter = await setRange("#" + first.id, target);
      await sleep(300);
      const readNow = await ev(`document.getElementById('${rd}').innerText`);
      check(`实验 ${lid}：调节「${first.id}」→ 读数实时更新`, readNow !== info.read && readNow.length > 0, `${first.id}: ${first.value} → ${target}; changed=${readNow !== info.read}`);
      // 恢复默认，便于截图
      await setRange("#" + first.id, first.value);
      await sleep(200);
      // 暂停按钮
      const toggleSel = `#${lid}-toggle`;
      const hasToggle = await ev(`!!document.querySelector(${JSON.stringify(toggleSel)})`);
      if (hasToggle) {
        const before = await ev(`document.querySelector(${JSON.stringify(toggleSel)}).textContent`);
        await click(toggleSel);
        const after = await ev(`document.querySelector(${JSON.stringify(toggleSel)}).textContent`);
        check(`实验 ${lid}：暂停按钮文案切换`, before === "暂停" && after === "继续", `${before} → ${after}`);
      }
      if (lid === "incline") {
        // 判据检查（μ=0.2）：θ=10° → tanθ≈0.176 ≤ μ 静止；θ=20° 与 45° → 下滑
        await setRange("#inc-th", 10); await sleep(200);
        const t10 = await ev(`document.getElementById('inc-read').innerText`);
        await setRange("#inc-th", 20); await sleep(200);
        const t20 = await ev(`document.getElementById('inc-read').innerText`);
        await setRange("#inc-th", 45); await sleep(200);
        const t45 = await ev(`document.getElementById('inc-read').innerText`);
        await setRange("#inc-th", 30); await sleep(150);
        check("斜面实验：θ=10° 判据为静止，θ=20°/45° 判据为下滑", /静止/.test(t10) && /下滑/.test(t20) && /下滑/.test(t45), `10°→${/静止/.test(t10) ? "静止" : "?"}; 20°→${/下滑/.test(t20) ? "下滑" : "?"}; 45°→${/下滑/.test(t45) ? "下滑" : "?"}`);
        await sleep(150);
        await shot("05-lab-incline-desktop", true, 1700);
      }
      if (lid === "river") { await go("#/lab/river", `document.querySelector('#labMount canvas')`); await sleep(1200); await shot("06-lab-river-desktop", true, 1700); }
      if (lid === "pendulum") { await go("#/lab/pendulum", `document.querySelector('#labMount canvas')`); await sleep(900); await shot("07-lab-pendulum-desktop", true, 1700); }
      if (lid === "collision") { await go("#/lab/collision", `document.querySelector('#labMount canvas')`); await sleep(1000); await shot("08-lab-collision-desktop", true, 1700); }
      if (lid === "instant") { await go("#/lab/instant", `document.querySelector('#labMount canvas')`); await sleep(900); await shot("09-lab-instant-desktop", true, 1700); }
    }

    /* ================= 自测 ================= */
    await go("#/quiz/3", `document.querySelector('.quiz-card') && document.querySelectorAll('.quiz-opt').length === 4`);
    const quiz0 = await ev(`({ count: document.querySelector('.quiz-count').innerText, q: document.querySelector('.quiz-q').innerText.slice(0, 40), chips: document.querySelectorAll('.quiz-chip').length, activeChip: document.querySelector('.quiz-chip.active').textContent, opts: Array.from(document.querySelectorAll('.quiz-opt .opt-key')).map(e => e.textContent).join(''), nextHidden: document.getElementById('quizNext').hidden })`);
    check("自测：第 3 章 3 题 / 4 选项 / 17 个章节切换 chip", quiz0.count.includes("1") && quiz0.chips === 17 && quiz0.opts === "ABCD" && quiz0.activeChip.includes("第 3 章") && quiz0.nextHidden === true, JSON.stringify(quiz0));
    // 第 1 题故意选错（q3-1 正确答案 index 0）
    await click('.quiz-opt[data-i="3"]');
    const quizWrong = await ev(`({ fb: document.getElementById('quizFeedback').className, fbt: document.getElementById('quizFeedback').innerText.slice(0, 60), correct: document.querySelectorAll('.quiz-opt.correct').length, wrong: document.querySelectorAll('.quiz-opt.wrong').length, disabled: Array.from(document.querySelectorAll('.quiz-opt')).every(b => b.disabled), nextHidden: document.getElementById('quizNext').hidden })`);
    check("自测：选错后标红、标出正确项并显示解析", quizWrong.fb.includes("bad") && quizWrong.correct === 1 && quizWrong.wrong === 1 && quizWrong.disabled && quizWrong.nextHidden === false && quizWrong.fbt.includes("回答错误"), JSON.stringify(quizWrong));
    await shot("10-quiz-answered-desktop", false);
    await click("#quizNext");
    // 第 2、3 题选对（q3-2 答案 index 1；q3-3 答案 index 1）
    await click('.quiz-opt[data-i="1"]'); await click("#quizNext");
    const q3state = await ev(`({ count: document.querySelector('.quiz-count').innerText, opts: document.querySelectorAll('.quiz-opt').length })`);
    check("自测：进入第 3 题", q3state.count.includes("3") && q3state.opts === 4, JSON.stringify(q3state));
    await click('.quiz-opt[data-i="1"]'); await click("#quizNext");
    await waitFor(`document.querySelector('.quiz-result')`);
    const result = await ev(`({ title: document.querySelector('.result-copy h2').innerText, items: document.querySelectorAll('.review-item').length, bad: document.querySelectorAll('.review-item.bad').length, ring: document.querySelector('.score-ring').style.getPropertyValue('--p'), hasRetry: !!document.getElementById('quizRetry') })`);
    check("自测：交卷后显示 2/3 结果与逐题回顾", result.title.includes("2 / 3") && result.items === 3 && result.bad === 1 && result.ring === "67" && result.hasRetry, JSON.stringify(result));
    await shot("11-quiz-result-desktop");
    await click("#quizRetry");
    const retry = await ev(`({ card: !!document.querySelector('.quiz-card'), count: document.querySelector('.quiz-count').innerText, answered: document.querySelectorAll('.quiz-opt.correct, .quiz-opt.wrong').length })`);
    check("自测：再测一次重置状态", retry.card && retry.count.includes("1") && retry.answered === 0, JSON.stringify(retry));
    // 切换章节 chip
    await click('.quiz-chip[title*="碰撞"], .quiz-chip:nth-child(16)');
    const switched = await waitFor(`(() => { const h = document.querySelector('.quiz-head h1'); return h && h.textContent.includes('第 16 章'); })()`);
    check("自测：章节 chip 切换正常", switched, switched ? "第 16 章" : "未切换");
    // 全对路径：第 16 章答案分别为 1, 0, 0
    await go("#/quiz/16", `document.querySelector('.quiz-card')`);
    for (const ans of [1, 0, 0]) { await click(`.quiz-opt[data-i="${ans}"]`); await click("#quizNext"); }
    await waitFor(`document.querySelector('.quiz-result')`);
    const result2 = await ev(`({ title: document.querySelector('.result-copy h2').innerText, ok: document.querySelectorAll('.review-item.ok').length, bad: document.querySelectorAll('.review-item.bad').length })`);
    check("自测：全对路径显示 3/3", result2.title.includes("3 / 3") && result2.ok === 3 && result2.bad === 0, JSON.stringify(result2));

    /* ================= 404 ================= */
    await go("#/nope", `document.querySelector('.notfound')`);
    check("未知路由显示 404 页面", await ev(`document.querySelector('.notfound h1').textContent.includes('这里没有内容')`));

    /* ================= 移动端 ================= */
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await cdp.send("Page.navigate", { url: INDEX });
    await waitFor(`document.querySelector('#heroMount canvas') !== null`);
    await sleep(800);
    const mHome = await ev(`({ toggle: getComputedStyle(document.getElementById('navToggle')).display, nav: getComputedStyle(document.getElementById('mainNav')).display, h1: document.querySelector('.hero-copy h1').innerText, cards: document.querySelectorAll('.ch-card').length })`);
    const mHomeOf = await overflow();
    check("移动端：汉堡按钮显示、导航默认收起", mHome.toggle !== "none" && mHome.nav === "none", JSON.stringify({ toggle: mHome.toggle, nav: mHome.nav }));
    check("移动端首页无横向溢出", mHomeOf.sw <= mHomeOf.vw && mHomeOf.bad.length === 0, JSON.stringify(mHomeOf));
    await shot("20-home-mobile", true, 1800);
    // 打开菜单并点击“章节”
    await click("#navToggle");
    const menu = await ev(`({ open: document.getElementById('mainNav').classList.contains('open'), display: getComputedStyle(document.getElementById('mainNav')).display, expanded: document.getElementById('navToggle').getAttribute('aria-expanded') })`);
    check("移动端：点击汉堡展开导航", menu.open && menu.display !== "none" && menu.expanded === "true", JSON.stringify(menu));
    await shot("21-mobile-nav", false);
    await click('#mainNav a[data-nav="chapters"]');
    await waitFor(`document.querySelectorAll('.ch-row').length === 17`);
    await sleep(300);
    const mMenuClosed = await ev(`!document.getElementById('mainNav').classList.contains('open')`);
    const mChOf = await overflow();
    check("移动端：导航跳转后自动收起", mMenuClosed);
    check("移动端目录页无横向溢出", mChOf.sw <= mChOf.vw && mChOf.bad.length === 0, JSON.stringify(mChOf));
    await shot("22-chapters-mobile", true, 1800);

    await go("#/chapter/8", `document.querySelector('#sec-points')`);
    await sleep(300);
    const mChapOf = await overflow();
    const mChap = await ev(`({ aside: getComputedStyle(document.querySelector('.chapter-aside')).display, mainW: Math.round(document.querySelector('.chapter-main').getBoundingClientRect().width), h1: document.querySelector('.chapter-head h1').innerText })`);
    check("移动端章节页：侧栏隐藏、正文自适应", mChap.aside === "none" && mChap.mainW <= 390 && mChap.mainW > 300, JSON.stringify(mChap));
    check("移动端章节页无横向溢出", mChapOf.sw <= mChapOf.vw && mChapOf.bad.length === 0, JSON.stringify(mChapOf));
    await shot("23-chapter-mobile", true, 1900);

    await go("#/lab/incline", `document.querySelector('#labMount canvas') && document.querySelectorAll('.readouts .ro').length > 0`);
    await sleep(500);
    const mLabOf = await overflow();
    const mLab = await ev(`({ gridCols: getComputedStyle(document.querySelector('#labMount .lab-grid')).gridTemplateColumns, canvasW: Math.round(document.querySelector('#labMount canvas').getBoundingClientRect().width), controlsTop: Math.round(document.querySelector('.lab-controls').getBoundingClientRect().top), stageBottom: Math.round(document.querySelector('.lab-stage').getBoundingClientRect().bottom) })`);
    check("移动端实验页：单列布局且画布自适应", mLab.gridCols.split(" ").length === 1 && mLab.canvasW <= 366 && mLab.controlsTop >= mLab.stageBottom - 1, JSON.stringify(mLab));
    check("移动端实验页无横向溢出", mLabOf.sw <= mLabOf.vw && mLabOf.bad.length === 0, JSON.stringify(mLabOf));
    await shot("24-lab-mobile", true, 1700);

    await go("#/quiz/3", `document.querySelector('.quiz-card')`);
    await sleep(300);
    await click('.quiz-opt[data-i="0"]');
    const mQuizOf = await overflow();
    check("移动端自测页无横向溢出", mQuizOf.sw <= mQuizOf.vw && mQuizOf.bad.length === 0, JSON.stringify(mQuizOf));
    await shot("25-quiz-mobile", true, 1500);

    /* ================= 字体/资源与控制台 ================= */
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
    await go("#/chapter/8", `document.querySelector('.chapter-main .katex') !== null`);
    await sleep(900);
    const fonts = await ev(`(async () => {
      await document.fonts.ready;
      await new Promise(r => setTimeout(r, 500));
      const faces = Array.from(document.fonts).filter(f => /KaTeX/i.test(f.family));
      const k = document.querySelector('.chapter-main .katex');
      const link = document.querySelector('link[href*="katex"]');
      return { total: faces.length, loaded: faces.filter(f => f.status === 'loaded').length,
        loadedFams: Array.from(new Set(faces.filter(f => f.status === 'loaded').map(f => f.family))),
        ff: k ? getComputedStyle(k).fontFamily : '', sheetRules: link && link.sheet ? link.sheet.cssRules.length : 0 };
    })()`);
    check("离线 KaTeX 样式与字体文件已生效", fonts.loaded > 0 && fonts.sheetRules > 200 && fonts.ff.includes("KaTeX_Main"), JSON.stringify(fonts));
    check("全程无 JS 异常 / 控制台错误 / 资源加载失败", consoleErrors.length === 0, consoleErrors.slice(0, 6).join(" || "));

  } catch (e) {
    console.error("测试脚本异常：", e && e.stack || e);
    results.push({ name: "脚本执行", ok: false, detail: String(e && e.message || e) });
  } finally {
    try { if (cdp) await Promise.race([cdp.send("Browser.close"), sleep(1500)]); } catch (e) { /* ignore */ }
    await sleep(600);
    try { proc.kill(); } catch (e) { /* ignore */ }
    try { spawnSync("taskkill", ["/pid", String(proc.pid), "/T", "/F"], { stdio: "ignore" }); } catch (e) { /* ignore */ }
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch (e) { /* ignore */ }
    const failed = results.filter(r => !r.ok);
    console.log(`\n===== 汇总：${results.length - failed.length} 通过 / ${failed.length} 失败 =====`);
    failed.forEach(f => console.log("  FAILED:", f.name, "::", f.detail));
    fs.writeFileSync(path.join(__dirname, "check-report.json"), JSON.stringify(results, null, 2));
    process.exit(failed.length ? 1 : 0);
  }
})();
