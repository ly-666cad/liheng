/* 数据与公式离线校验：node tools/validate.js */
const path = require("path");
const fs = require("fs");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const errors = [];
const warnings = [];

// 载入 KaTeX 供公式校验
const katex = require(path.join(root, "vendor", "katex", "katex.min.js"));
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["data-statics.js", "data-kinematics.js", "data-dynamics.js", "data-questions.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, "js", f), "utf8"), sandbox, { filename: f });
}
const CH = sandbox.window.CHAPTERS;
const QS = sandbox.window.QUESTIONS;

function checkTex(src, where) {
  const s = String(src);
  try {
    katex.renderToString(s, { throwOnError: true, displayMode: false, strict: "ignore" });
    return true;
  } catch (e) {
    errors.push(`[KaTeX] ${where}: ${e.message.split("\n")[0]}  <<${s.slice(0, 90)}>>`);
    return false;
  }
}

// 从正文中抽取 $...$ 片段（不处理 $$...$$）
function checkInlineMath(text, where) {
  const s = String(text || "");
  const parts = s.split("$");
  if (parts.length % 2 === 0) errors.push(`[math] ${where}: $ 符号未成对：${s.slice(0, 80)}`);
  for (let i = 1; i < parts.length; i += 2) checkTex(parts[i], where);
}

/* ---------- 章节结构 ---------- */
if (!Array.isArray(CH)) errors.push("CHAPTERS 不是数组");
if (CH.length !== 17) errors.push(`章节数应为 17，实际 ${CH.length}`);
const seen = new Set();
for (const c of CH) {
  const tag = `第 ${c.id} 章「${c.title}」`;
  if (seen.has(c.id)) errors.push(`重复章节 id: ${c.id}`); seen.add(c.id);
  for (const k of ["id", "part", "title", "en", "tagline", "minutes", "tags", "intro", "objectives", "points", "formulas", "example", "pitfalls", "tip"]) {
    if (c[k] === undefined || c[k] === null || c[k] === "") errors.push(`${tag} 缺少字段 ${k}`);
  }
  if (!["statics", "kinematics", "dynamics"].includes(c.part)) errors.push(`${tag} part 值非法: ${c.part}`);
  if ((c.tags || []).length < 3) warnings.push(`${tag} tags 少于 3 个`);
  if ((c.objectives || []).length < 3) warnings.push(`${tag} objectives 少于 3 条`);
  if ((c.points || []).length !== 4) warnings.push(`${tag} points 数量为 ${(c.points || []).length}`);
  if ((c.formulas || []).length < 5) warnings.push(`${tag} formulas 只有 ${(c.formulas || []).length} 条`);
  checkInlineMath(c.tagline, `${tag} tagline`);
  checkInlineMath(c.intro, `${tag} intro`);
  checkInlineMath(c.tip, `${tag} tip`);
  (c.objectives || []).forEach((o, i) => checkInlineMath(o, `${tag} objectives[${i}]`));
  (c.points || []).forEach((p, i) => {
    checkInlineMath(p.title, `${tag} points[${i}].title`);
    checkInlineMath(p.body, `${tag} points[${i}].body`);
    if (p.tex) checkTex(p.tex, `${tag} points[${i}].tex`);
  });
  (c.formulas || []).forEach((f, i) => {
    if (!f.name || !f.tex || !f.note) errors.push(`${tag} formulas[${i}] 字段不完整`);
    checkInlineMath(f.name, `${tag} formulas[${i}].name`);
    checkTex(f.tex, `${tag} formulas[${i}].tex`);
    checkInlineMath(f.note, `${tag} formulas[${i}].note`);
  });
  const ex = c.example || {};
  if (!ex.title || !ex.problem || !Array.isArray(ex.steps) || ex.steps.length < 3 || !ex.answer) errors.push(`${tag} example 结构不完整`);
  checkInlineMath(ex.title, `${tag} example.title`);
  checkInlineMath(ex.problem, `${tag} example.problem`);
  checkInlineMath(ex.answer, `${tag} example.answer`);
  if (ex.answerTex) checkTex(ex.answerTex, `${tag} example.answerTex`);
  (ex.steps || []).forEach((s, i) => {
    checkInlineMath(s.title, `${tag} example.steps[${i}].title`);
    checkInlineMath(s.body, `${tag} example.steps[${i}].body`);
    if (s.tex) checkTex(s.tex, `${tag} example.steps[${i}].tex`);
  });
  (c.pitfalls || []).forEach((p, i) => checkInlineMath(p, `${tag} pitfalls[${i}]`));
}

/* ---------- 题库 ---------- */
if (!Array.isArray(QS)) errors.push("QUESTIONS 不是数组");
if (QS.length !== 51) errors.push(`题目总数应为 51，实际 ${QS.length}`);
const qid = new Set();
for (const q of QS) {
  const tag = `题目 ${q.id}（第 ${q.ch} 章）`;
  if (qid.has(q.id)) errors.push(`重复题目 id: ${q.id}`); qid.add(q.id);
  if (!Number.isInteger(q.ch) || q.ch < 1 || q.ch > 17) errors.push(`${tag} ch 非法`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${tag} 选项数不为 4`);
  if (new Set(q.options || []).size !== 4) errors.push(`${tag} 选项有重复`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) errors.push(`${tag} answer 非法`);
  if (!q.q || !q.explain) errors.push(`${tag} 缺少题干或解析`);
  checkInlineMath(q.q, `${tag} 题干`);
  checkInlineMath(q.explain, `${tag} 解析`);
  (q.options || []).forEach((o, i) => checkInlineMath(o, `${tag} 选项 ${"ABCD"[i]}`));
}
for (let ch = 1; ch <= 17; ch++) {
  const n = QS.filter(q => q.ch === ch).length;
  if (n !== 3) errors.push(`第 ${ch} 章题目数量为 ${n}，应为 3`);
}

/* ---------- 汇总 ---------- */
const partCount = { statics: 0, kinematics: 0, dynamics: 0 };
CH.forEach(c => partCount[c.part]++);
console.log(`章节：${CH.length}（静力学 ${partCount.statics} / 运动学 ${partCount.kinematics} / 动力学 ${partCount.dynamics}）`);
console.log(`公式总数：${CH.reduce((n, c) => n + c.formulas.length, 0)}；例题步骤：${CH.reduce((n, c) => n + c.example.steps.length, 0)}；题目：${QS.length}`);
console.log(`警告 ${warnings.length} 条`);
warnings.forEach(w => console.log("  WARN", w));
if (errors.length) {
  console.log(`\n错误 ${errors.length} 条：`);
  errors.forEach(e => console.log("  ERR ", e));
  process.exit(1);
} else {
  console.log("全部校验通过 ✓");
}
