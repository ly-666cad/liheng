/* 力衡知识图谱 · 无依赖 CDP 端到端自检
   用法：node tools/graph-check.js
   可用环境变量 SITE_URL 指向在线地址。 */
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.resolve(__dirname, '..');
const BASE = process.env.SITE_URL || ('file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/'));
const SITE_ORIGIN = /^https?:/.test(BASE) ? new URL(BASE).origin : null;
const isLocalReq = u => /^(file:|data:|blob:)/.test(u) || (SITE_ORIGIN && u.indexOf(SITE_ORIGIN + '/') === 0);
const SHOTS = path.join(__dirname, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });

const CHROME = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
].find(p => fs.existsSync(p));
if (!CHROME) { console.error('Chrome / Edge not found'); process.exit(2); }

const PORT = 9300 + Math.floor(Math.random() * 600);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = [];
function check(name, cond, detail = '') {
  results.push({ name, ok: !!cond, detail: String(detail).slice(0, 240) });
  console.log((cond ? 'PASS  ' : 'FAIL  ') + name + (detail ? '  :: ' + String(detail).slice(0, 240) : ''));
}

class CDP {
  constructor(url) {
    this.ws = new WebSocket(url); this.id = 0; this.pending = new Map(); this.handlers = [];
    this.ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id) {
        const p = this.pending.get(msg.id);
        if (p) {
          this.pending.delete(msg.id);
          msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
        }
      } else this.handlers.forEach(h => h(msg));
    });
  }
  open() { return new Promise((res, rej) => { this.ws.addEventListener('open', () => res()); this.ws.addEventListener('error', () => rej(new Error('WebSocket connect failed'))); }); }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => { this.pending.set(id, { resolve: res, reject: rej }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
  on(fn) { this.handlers.push(fn); }
}

(async () => {
  const userDir = path.join(os.tmpdir(), 'liheng-graph-' + Date.now());
  fs.mkdirSync(userDir, { recursive: true });
  const proc = spawn(CHROME, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${userDir}`,
    '--window-size=1440,1000', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    ...(/^https:/.test(BASE) ? ['--disable-http2', '--disable-quic'] : []),
    '--allow-file-access-from-files', '--hide-scrollbars', 'about:blank'
  ], { stdio: 'ignore' });

  let cdp;
  const consoleErrors = [];
  const requests = [];
  const failed = [];
  try {
    let pageWs = null;
    for (let i = 0; i < 80; i++) {
      try {
        const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
        const page = list.find(t => t.type === 'page');
        if (page) { pageWs = page.webSocketDebuggerUrl; break; }
      } catch (e) { /* wait */ }
      await sleep(250);
    }
    if (!pageWs) throw new Error('Cannot connect to Chrome DevTools');
    cdp = new CDP(pageWs);
    await cdp.open();
    cdp.on(msg => {
      if (msg.method === 'Runtime.exceptionThrown') {
        const d = msg.params.exceptionDetails;
        consoleErrors.push('EXCEPTION: ' + ((d.exception && d.exception.description) || d.text));
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        consoleErrors.push('CONSOLE: ' + msg.params.args.map(a => a.value !== undefined ? a.value : (a.description || a.type)).join(' '));
      } else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
        consoleErrors.push('LOG: ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
      } else if (msg.method === 'Network.requestWillBeSent') {
        requests.push(msg.params.request.url);
      } else if (msg.method === 'Network.loadingFailed') {
        failed.push(msg.params.errorText + ' ' + (msg.params.requestId || ''));
      }
    });
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');
    await cdp.send('Network.enable');

    const ev = async (expression) => {
      const r = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
      if (r.exceptionDetails) throw new Error('eval failed: ' + ((r.exceptionDetails.exception && r.exceptionDetails.exception.description) || r.exceptionDetails.text) + ' :: ' + expression.slice(0, 100));
      return r.result.value;
    };
    const waitFor = async (expr, timeout = 7000) => {
      const t0 = Date.now();
      while (Date.now() - t0 < timeout) {
        try { if (await ev(expr)) return true; } catch (e) { /* retry */ }
        await sleep(120);
      }
      return false;
    };
    const shot = async (name, opts = {}) => {
      const params = { format: 'png', fromSurface: true, captureBeyondViewport: !!opts.beyond };
      if (opts.clip) params.clip = Object.assign({ scale: 1 }, opts.clip);
      const r = await cdp.send('Page.captureScreenshot', params);
      fs.writeFileSync(path.join(SHOTS, name), Buffer.from(r.data, 'base64'));
      return path.join(SHOTS, name);
    };
    const click = async (sel) => {
      const pt = await ev(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; el.scrollIntoView({block:'center', inline:'center', behavior:'instant'}); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
      if (!pt) throw new Error('click target missing: ' + sel);
      await sleep(260);
      await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
      await sleep(160);
    };
    const setRange = async (key, value) => {
      await ev(`(() => { const el = document.querySelector('#kgPanel input[data-param="${key}"]'); if (!el) return false; el.value = ${JSON.stringify(String(value))}; el.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
      await sleep(180);
    };
    const readOut = async (key) => ev(`(document.querySelector('#kgPanel [data-out="${key}"]') || {}).textContent || ''`);
    const themeCard = async (id) => {
      await ev(`(() => { document.querySelector('.kg-theme-card[data-theme-card="${id}"]').click(); return true; })()`);
      await sleep(900);
    };

    /* ---------------- load ---------------- */
    await cdp.send('Page.navigate', { url: BASE });
    const loaded = await waitFor(`document.querySelectorAll('#kgSvg .kg-node').length === 86`);
    check('page loads and graph renders 86 nodes', loaded, 'nodes=' + await ev(`document.querySelectorAll('#kgSvg .kg-node').length`));
    await sleep(1700);
    check('document title', (await ev(`document.title`)).includes('知识图谱'), await ev(`document.title`));
    check('124 relation lines rendered', await ev(`document.querySelectorAll('#kgSvg .kg-link').length`) === 124);
    check('KG stats 86/124', await ev(`window.KG.nodes.length`) === 86 && await ev(`window.KG.links.length`) === 124);
    check('hero stats present', await ev(`document.querySelectorAll('.kg-hero-stats .kg-hstat').length`) === 4);
    check('theme cards rendered', await ev(`document.querySelectorAll('.kg-theme-card').length`) === 5);
    check('index lists all 86 nodes', await ev(`document.querySelectorAll('[data-index-node]').length`) === 86);
    check('domain buttons rendered', await ev(`document.querySelectorAll('.kg-domain').length`) === 5);
    check('initial solver is crane', (await ev(`document.querySelector('.kg-theme-tab.is-active').textContent`)).includes('塔机配重'));
    check('initial crane value x_R = 1.22', (await readOut('xR')) === '1.22', await readOut('xR'));
    check('initial crane status stable', (await ev(`document.querySelector('#kgPanel #kgStatus').className`)).includes('tone-ok'), await ev(`document.querySelector('#kgStatusText').textContent`));
    check('solver steps typeset with KaTeX', await ev(`document.querySelectorAll('#kgPanel .kg-step-tex .katex').length`) >= 5);
    check('solver viz svg present', await ev(`!!document.querySelector('#kgPanel #kgViz svg')`));
    check('no page-level JS errors after load', consoleErrors.length === 0, consoleErrors.join(' | '));
    check('no external network requests', requests.every(isLocalReq), requests.filter(u => !isLocalReq(u)).join(', '));
    const sw0 = await ev(`document.documentElement.scrollWidth - window.innerWidth`);
    check('desktop no horizontal overflow', sw0 <= 1, 'delta=' + sw0);

    await shot('graph-01-hero-desktop.png');
    /* full page screenshot for overview */
    const metrics = await cdp.send('Page.getLayoutMetrics');
    const cs = metrics.cssContentSize || metrics.contentSize;
    await shot('graph-00-full-desktop.png', { beyond: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(cs.height, 7200) } });
    await ev(`window.scrollTo(0, document.getElementById('kgWorkbench').offsetTop - 70)`);
    await sleep(600);
    await shot('graph-02-workbench-desktop.png');

    /* ---------------- theme: beam ---------------- */
    await themeCard('beam');
    check('theme card selects beam tab', (await ev(`document.querySelector('.kg-theme-tab.is-active').textContent`)).includes('简支梁'));
    check('beam focus path highlights strip', await ev(`!document.getElementById('kgPathStrip').hidden`));
    check('beam path nodes highlighted', await ev(`document.querySelectorAll('#kgSvg .kg-node.is-path').length`) === 6, 'count=' + await ev(`document.querySelectorAll('#kgSvg .kg-node.is-path').length`));
    check('beam mode label focused', (await ev(`document.getElementById('kgModeLabel').textContent`)).includes('推理聚焦'), await ev(`document.getElementById('kgModeLabel').textContent`));
    await sleep(700);
    check('beam default RA=15.00 RB=5.00 Mmax=30.00', (await readOut('RA')) === '15.00' && (await readOut('RB')) === '5.00' && (await readOut('Mmax')) === '30.00', [await readOut('RA'), await readOut('RB'), await readOut('Mmax')].join('/'));
    await setRange('F', 40); await setRange('L', 8); await setRange('a', 4);
    check('beam F40 L8 a4 gives RA=20 RB=20 M=80', (await readOut('RA')) === '20.00' && (await readOut('RB')) === '20.00' && (await readOut('Mmax')) === '80.00', [await readOut('RA'), await readOut('RB'), await readOut('Mmax')].join('/'));
    await setRange('L', 5); await setRange('a', 9);
    check('beam clamps a<=L (a becomes 5)', (await ev(`document.querySelector('#kgPanel input[data-param="a"]').value`)) === '5' && (await readOut('RA')) === '0.00' && (await readOut('RB')) === '40.00', 'a=' + await ev(`document.querySelector('#kgPanel input[data-param="a"]').value`) + ' RA=' + await readOut('RA') + ' RB=' + await readOut('RB'));
    await setRange('L', 8); await setRange('a', 2.5); await setRange('F', 30);
    check('beam F30 L8 a2.5 gives RA=20.63 RB=9.38', (await readOut('RA')) === '20.63' && (await readOut('RB')) === '9.38', await readOut('RA') + '/' + await readOut('RB'));
    await sleep(500);
    await ev(`window.scrollTo(0, document.getElementById('kgWorkbench').offsetTop - 70)`);
    await sleep(400);
    await shot('graph-03-beam-focus-desktop.png');

    /* step click highlights node & link button opens detail */
    await click('#kgPanel .kg-step[data-step="2"]');
    await sleep(300);
    check('clicking step highlights its node', await ev(`document.querySelectorAll('#kgSvg .kg-node.is-selected').length`) === 1, 'mode=' + await ev(`document.getElementById('kgModeLabel').textContent`));
    await click('#kgPanel .kg-step[data-step="2"] .kg-step-link');
    await sleep(500);
    check('step link opens node detail', (await ev(`document.querySelector('#kgPanel .kg-node-head h3')?.textContent || ''`)).includes('力矩') || (await ev(`!!document.querySelector('#kgPanel .kg-node-panel')`)), await ev(`document.querySelector('#kgPanel .kg-node-head h3')?.textContent || ''`));
    check('node detail has formulas KaTeX', await ev(`document.querySelectorAll('#kgPanel .kg-formula-tex .katex').length`) > 0);
    check('node detail chapter link', (await ev(`(document.querySelector('#kgPanel .kg-node-chapter')||{}).getAttribute?.('href') || ''`)).startsWith('study.html#/chapter/'), await ev(`(document.querySelector('#kgPanel .kg-node-chapter')||{}).getAttribute?.('href') || ''`));
    await click('#kgBack');
    await sleep(400);
    check('back returns to solver', (await ev(`document.querySelector('.kg-theme-tab.is-active')?.textContent || ''`)).includes('简支梁'));

    /* ---------------- other themes ---------------- */
    for (const id of ['crane', 'car', 'crank', 'coaster']) {
      await ev(`(() => { document.querySelector('.kg-theme-tab[data-theme="${id}"]').click(); return true; })()`);
      await sleep(450);
      const txt = await ev(`document.getElementById('kgPanel').innerText`);
      check('theme ' + id + ' renders clean text', !/undefined|NaN/.test(txt) && !/\[object/.test(txt), 'len=' + txt.length);
      check('theme ' + id + ' viz svg', await ev(`!!document.querySelector('#kgPanel #kgViz svg')`));
      check('theme ' + id + ' katex steps', await ev(`document.querySelectorAll('#kgPanel .kg-step-tex .katex').length`) >= 3);
    }
    /* coaster defaults */
    await ev(`(() => { document.querySelector('.kg-theme-tab[data-theme="coaster"]').click(); return true; })()`); await sleep(350);
    check('coaster defaults vtop 9.90 vbot 22.14 Nbot 47.0', (await readOut('vtop')) === '9.90' && (await readOut('vbot')) === '22.14' && (await readOut('Nbot')) === '47.0', [await readOut('vtop'), await readOut('vbot'), await readOut('Nbot')].join('/'));
    /* car danger */
    await ev(`(() => { document.querySelector('.kg-theme-tab[data-theme="car"]').click(); return true; })()`); await sleep(350);
    check('car default sTotal 59.8', (await readOut('sTotal')) === '59.8', await readOut('sTotal'));
    await setRange('v0', 120); await setRange('R', 80); await setRange('mu', 0.5);
    check('car overspeed danger tone', (await ev(`document.querySelector('#kgStatus').className`)).includes('tone-danger'), await ev(`document.querySelector('#kgStatusText').textContent`));
    /* crank animation */
    await ev(`(() => { document.querySelector('.kg-theme-tab[data-theme="crank"]').click(); return true; })()`); await sleep(350);
    const thBefore = await ev(`document.querySelector('#kgPanel input[data-param="th"]').value`);
    await ev(`(() => { document.getElementById('kgAnimBtn').click(); return true; })()`);
    await sleep(800);
    const thAfter = await ev(`document.querySelector('#kgPanel input[data-param="th"]').value`);
    check('crank animation advances theta', parseFloat(thAfter) !== parseFloat(thBefore), thBefore + ' -> ' + thAfter);
    check('crank animation updates v live', (await readOut('v')) !== '-7.39', await readOut('v'));
    await ev(`(() => { document.getElementById('kgAnimBtn').click(); return true; })()`);
    await sleep(250);
    const thStopped = await ev(`document.querySelector('#kgPanel input[data-param="th"]').value`);
    await sleep(350);
    check('crank animation stops', (await ev(`document.querySelector('#kgPanel input[data-param="th"]').value`)) === thStopped);

    /* ---------------- node click (real pointer), search ---------------- */
    await themeCard('crane');
    await sleep(800);
    const nodePt = await ev(`(() => { const el = document.querySelector('#kgSvg .kg-node[data-id="fbd"] .node-core'); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    if (nodePt) {
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: nodePt.x, y: nodePt.y });
      await sleep(250);
      check('hover highlights node', await ev(`document.querySelector('#kgSvg .kg-node[data-id="fbd"]').classList.contains('is-hover')`));
      check('tooltip appears on hover', await ev(`document.getElementById('kgTip').classList.contains('show')`));
      await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: nodePt.x, y: nodePt.y, button: 'left', clickCount: 1 });
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: nodePt.x, y: nodePt.y, button: 'left', clickCount: 1 });
      await sleep(450);
      check('clicking graph node opens detail', await ev(`!!document.querySelector('#kgPanel .kg-node-panel')`), await ev(`document.querySelector('#kgPanel .kg-node-head h3')?.textContent || ''`));
    } else {
      check('graph node fbd clickable', false, 'node not found');
    }
    await shot('graph-04-node-desktop.png');

    /* search */
    await ev(`(() => { const inp = document.getElementById('kgSearch'); inp.focus(); inp.value = '瞬心'; inp.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
    await sleep(350);
    check('search suggestions appear', await ev(`document.querySelectorAll('#kgSuggest .kg-sug').length`) >= 1, 'count=' + await ev(`document.querySelectorAll('#kgSuggest .kg-sug').length`));
    check('search dims non-matching nodes', await ev(`document.querySelectorAll('#kgSvg .kg-node.is-search-dim').length`) > 0);
    await ev(`(() => { document.querySelector('#kgSuggest .kg-sug').click(); return true; })()`);
    await sleep(700);
    check('search result opens matching node panel', (await ev(`document.querySelector('#kgPanel .kg-node-head h3')?.textContent || ''`)).includes('瞬心'), await ev(`document.querySelector('#kgPanel .kg-node-head h3')?.textContent || ''`));
    check('search clears after choosing', (await ev(`document.getElementById('kgSearch').value`)) === '');
    check('chosen node is highlighted', await ev(`document.querySelectorAll('#kgSvg .kg-node.is-selected').length`) >= 1);
    await ev(`window.scrollTo(0, document.getElementById('kgWorkbench').offsetTop - 70)`);
    await sleep(400);
    await shot('graph-05-search-node-desktop.png');

    /* back & domain filter */
    await click('#kgBack');
    await sleep(400);
    await ev(`(() => { document.querySelector('.kg-domain[data-domain="statics"]').click(); return true; })()`);
    await sleep(350);
    check('domain filter hides statics nodes', await ev(`document.querySelectorAll('#kgSvg .kg-node.is-hidden').length`) === 28, 'hidden=' + await ev(`document.querySelectorAll('#kgSvg .kg-node.is-hidden').length`));
    await ev(`(() => { document.getElementById('kgFilterAll').click(); return true; })()`);
    await sleep(350);
    check('filter reset shows all nodes', await ev(`document.querySelectorAll('#kgSvg .kg-node.is-hidden').length`) === 0);

    /* zoom controls */
    const t0 = await ev(`document.querySelector('#kgSvg .kg-viewport').getAttribute('transform')`);
    await ev(`(() => { document.getElementById('kgZoomIn').click(); return true; })()`);
    await sleep(450);
    const t1 = await ev(`document.querySelector('#kgSvg .kg-viewport').getAttribute('transform')`);
    check('zoom in changes transform', t0 !== t1, t1);
    await ev(`(() => { document.getElementById('kgFit').click(); return true; })()`);
    await sleep(900);
    const t2 = await ev(`document.querySelector('#kgSvg .kg-viewport').getAttribute('transform')`);
    check('fit returns to panorama', t0 !== t2, t2);

    /* ---------------- sections screenshots ---------------- */
    await ev(`window.scrollTo(0, document.getElementById('kgThemes').offsetTop - 70)`);
    await sleep(500);
    await shot('graph-06-themes-desktop.png');
    await ev(`window.scrollTo(0, document.getElementById('kgHow').offsetTop - 70)`);
    await sleep(500);
    await shot('graph-07-how-desktop.png');
    await ev(`window.scrollTo(0, document.getElementById('kgIndex').offsetTop - 70)`);
    await sleep(500);
    await shot('graph-08-index-desktop.png');

    /* index -> node */
    await ev(`(() => { document.querySelector('[data-index-node="coriolis"]').click(); return true; })()`);
    await sleep(900);
    check('index item opens node detail', (await ev(`document.querySelector('#kgPanel .kg-node-head h3')?.textContent || ''`)).includes('科氏'), await ev(`document.querySelector('#kgPanel .kg-node-head h3')?.textContent || ''`));
    check('index item scrolls to workbench', await ev(`window.scrollY > 500 && window.scrollY < document.getElementById('kgWorkbench').offsetTop + 400`), 'scrollY=' + await ev(`window.scrollY`));

    /* study.html intact */
    await cdp.send('Page.navigate', { url: new URL('study.html#/chapters', BASE).href });
    const studyOk = await waitFor(`document.querySelectorAll('.ch-row').length === 17 && document.querySelectorAll('.part-block').length === 3`, 8000);
    check('study.html chapters still render', studyOk, 'title=' + await ev(`document.title`) + ' rows=' + await ev(`document.querySelectorAll('.ch-row').length`));
    check('study.html has knowledge graph nav link', await ev(`!!document.querySelector('a[href="index.html"]')`));

    /* ---------------- mobile ---------------- */
    await cdp.send('Page.navigate', { url: BASE });
    await waitFor(`document.querySelectorAll('#kgSvg .kg-node').length === 86`);
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(2200);
    check('mobile graph still 86 nodes', await ev(`document.querySelectorAll('#kgSvg .kg-node').length`) === 86);
    const swM = await ev(`document.documentElement.scrollWidth - window.innerWidth`);
    check('mobile no horizontal overflow', swM <= 1, 'delta=' + swM + ' sw=' + await ev(`document.documentElement.scrollWidth`));
    check('mobile one-column workbench', (await ev(`getComputedStyle(document.querySelector('.kg-workbench-grid')).gridTemplateColumns`)).split(' ').length === 1, await ev(`getComputedStyle(document.querySelector('.kg-workbench-grid')).gridTemplateColumns`));
    check('mobile compact graph labels', await ev(`document.getElementById('kgCanvas').classList.contains('is-compact')`));
    await ev(`window.scrollTo(0, 0)`);
    await sleep(450);
    await shot('graph-10-mobile-home.png');
    await ev(`window.scrollTo(0, document.getElementById('kgWorkbench').offsetTop - 60)`);
    await sleep(500);
    await shot('graph-11-mobile-workbench.png');
    await ev(`window.scrollTo(0, document.getElementById('kgThemes').offsetTop - 60)`);
    await sleep(500);
    await shot('graph-12-mobile-themes.png');
    /* mobile theme select & node */
    await ev(`(() => { document.querySelector('.kg-theme-card[data-theme-card="car"]').click(); return true; })()`);
    await sleep(1000);
    const swM2 = await ev(`document.documentElement.scrollWidth - window.innerWidth`);
    check('mobile solver selects car theme', (await ev(`document.querySelector('.kg-theme-tab.is-active').textContent`)).includes('汽车'));
    check('mobile solver no overflow', swM2 <= 1, 'delta=' + swM2);
    await ev(`window.scrollTo(0, document.getElementById('kgWorkbench').offsetTop - 60)`);
    await sleep(600);
    await shot('graph-13-mobile-solver-car.png');
    await ev(`document.querySelector('#kgPanel').scrollTop = 760`);
    await sleep(350);
    await shot('graph-14-mobile-steps.png');

    /* final error checks */
    check('no page-level JS errors after all interactions', consoleErrors.length === 0, consoleErrors.join(' | '));
    const badReq = requests.filter(u => !isLocalReq(u));
    check('all requests local', badReq.length === 0, badReq.slice(0, 5).join(', '));
  } catch (err) {
    check('test script completed without throwing', false, err && err.message);
    console.error(err);
  } finally {
    try { if (cdp) await cdp.send('Browser.close'); } catch (e) { /* ignore */ }
    try { proc.kill(); } catch (e) { /* ignore */ }
    const failedList = results.filter(r => !r.ok);
    console.log('\n' + (failedList.length === 0 ? 'ALL PASS' : 'FAILED ' + failedList.length) + ' — ' + results.length + ' checks');
    fs.writeFileSync(path.join(__dirname, 'graph-check-report.json'), JSON.stringify({ base: BASE, results, consoleErrors }, null, 2));
    process.exitCode = failedList.length ? 1 : 0;
    setTimeout(() => process.exit(), 400);
  }
})();
