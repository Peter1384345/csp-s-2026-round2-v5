/* ============================================================================
 * cpp-daily → 知识卡 逐期深链生成器 (tools/sync-daily-links.js)
 * ----------------------------------------------------------------------------
 * 零构建下浏览器无法跨仓库 import 或 fetch 别的仓库，因此前端只能读同源的
 * js/data/*.js。本脚本把 cpp-daily/index.js（唯一事实源）翻译成同源的
 * js/data/daily-links.js（生成物，禁止手改），从而在不复制讲义正文的前提下
 * 实现「知识卡 → 对应那一期讲义」的逐期深链。
 *
 * 用法（cpp-daily 与本仓库为兄弟目录时可直接跑）：
 *   node tools/sync-daily-links.js
 *   node tools/sync-daily-links.js /path/to/cpp-daily/index.js
 *
 * 约定：改了 cpp-daily/index.js 就必须重跑一次；文件头记录了源文件 SHA-256，
 *      未同步时 verify.js 会通过 dailyLinksMeta 提示。
 * ==========================================================================*/
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const SRC = process.argv[2] || path.join(__dirname, '..', '..', '..', 'cpp-daily', 'index.js');
const OUT = path.join(__dirname, '..', 'js', 'data', 'daily-links.js');
const RAW = 'https://github.com/Peter1384345/cpp-daily/blob/main/';

if (!fs.existsSync(SRC)) {
  console.error('找不到 cpp-daily/index.js：' + SRC);
  console.error('请显式传入路径，例如: node tools/sync-daily-links.js ../../cpp-daily/index.js');
  process.exit(1);
}

const code = fs.readFileSync(SRC, 'utf8');
const sandbox = {};
vm.runInContext(code, vm.createContext(sandbox), { filename: SRC });
const DAILY = sandbox.DAILY;
if (!Array.isArray(DAILY) || !DAILY.length) {
  console.error('源文件未导出 DAILY 数组');
  process.exit(1);
}

/* 交叉校验：考点 id 必须存在于本仓库 90 条考纲 */
const sw = {}; sw.window = sw;
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'data', 'syllabus.js'), 'utf8'), vm.createContext(sw), { filename: 'syllabus.js' });
const ids = new Set(sw.CSP.syllabus.map(function (s) { return s.id; }));

const map = {};
const unknown = [];
DAILY.forEach(function (d) {
  const file = String(d.no).padStart(4, '0') + '_' + d.slug + '.md';
  (d.topics || []).forEach(function (t) {
    if (!ids.has(t)) { unknown.push(t + '(第' + d.no + '期)'); return; }
    (map[t] = map[t] || []).push({ no: d.no, title: d.title, url: RAW + file });
  });
});

if (unknown.length) {
  console.error('以下考点 id 不在 syllabus.js 的 90 条内：' + unknown.join(', '));
  process.exit(1);
}

Object.keys(map).forEach(function (k) {
  map[k].sort(function (a, b) { return a.no - b.no; });
});

const sha = crypto.createHash('sha256').update(code).digest('hex');
const lines = [
  '/* ============================================================================',
  ' * 知识卡 → cpp-daily 逐期深链（生成物，请勿手改）',
  ' * ----------------------------------------------------------------------------',
  ' * 由 tools/sync-daily-links.js 从 cpp-daily/index.js 生成，',
  ' * 源文件 SHA-256: ' + sha,
  ' * 生成时间: ' + new Date().toISOString().slice(0, 10),
  ' * 覆盖: ' + Object.keys(map).length + ' 个考点 / ' + DAILY.length + ' 期讲义',
  ' * 改了 cpp-daily/index.js 后请重跑：node tools/sync-daily-links.js',
  ' * ==========================================================================*/',
  '(function () {',
  "  'use strict';",
  '  window.CSP = window.CSP || {};',
  '  window.CSP.dailyLinksMeta = { source: "cpp-daily/index.js", sourceSha256: "' + sha.slice(0, 16) + '", lessons: ' + DAILY.length + ', topics: ' + Object.keys(map).length + ' };',
  '  window.CSP.dailyLinks = {'
];
Object.keys(map).sort().forEach(function (k) {
  const items = map[k].map(function (x) {
    return "{ no: " + x.no + ", title: '" + x.title.replace(/'/g, "\\'") + "', url: '" + x.url + "' }";
  }).join(', ');
  lines.push("    '" + k + "': [" + items + "],");
});
lines.push('  };');
lines.push('})();');

fs.writeFileSync(OUT, lines.join('\n') + '\n', 'utf8');
console.log('已生成 ' + path.relative(path.join(__dirname, '..'), OUT) +
  '：' + Object.keys(map).length + ' 个考点 / ' + DAILY.length + ' 期');
