/* ============================================================================
 * 映射表跨仓库校验 (tools/check-map-outline.js)
 * ----------------------------------------------------------------------------
 * js/data/syllabus-map.js 里每条映射都存了 { i, name }，其中 name 是大纲条目
 * 的原文。本脚本拿真实的大纲数据逐条比对「下标 → 名称」，用于发现：
 *   - 大纲条目顺序变动（下标还在范围内，但名字对不上）
 *   - 映射写错下标
 *
 * 为什么不在 verify.js 里做：verify.js 必须能在只有本仓库的环境下跑通；
 * 这里需要同时检出 noi-2027-plan，属于「有则深验」的补充检查。
 *
 * 用法：
 *   node tools/check-map-outline.js                       # 尝试兄弟目录默认路径
 *   node tools/check-map-outline.js /path/to/noi-2027-plan/assets/js/data/syllabus.js
 * ==========================================================================*/
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = process.argv[2] || path.join(__dirname, '..', '..', '..',
  'noi-2027-plan', 'assets', 'js', 'data', 'syllabus.js');

if (!fs.existsSync(SRC)) {
  console.error('找不到大纲文件：' + SRC);
  console.error('请显式传入路径，例如: node tools/check-map-outline.js ../../noi-2027-plan/assets/js/data/syllabus.js');
  process.exit(1);
}

const nw = {}; nw.window = nw;
vm.runInContext(fs.readFileSync(SRC, 'utf8'), vm.createContext(nw), { filename: SRC });
const pts = nw.SYLLABUS.points;

const cw = {}; cw.window = cw;
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'data', 'syllabus-map.js'), 'utf8'),
  vm.createContext(cw), { filename: 'syllabus-map.js' });
const map = cw.CSP.syllabusMap || {};

let fail = 0, pairs = 0;
const errs = [];
Object.keys(map).forEach(function (id) {
  (map[id] || []).forEach(function (t) {
    pairs++;
    const row = pts[t.i];
    if (!row) { errs.push(id + ' → #' + t.i + ' 超出大纲条数(' + pts.length + ')'); fail++; return; }
    if (row[0] !== t.name) {
      errs.push(id + ' → #' + t.i + ' 名称不一致: 映射「' + t.name + '」 vs 大纲「' + row[0] + '」');
      fail++;
    }
  });
});

console.log('大纲条数: ' + pts.length + '   映射条目: ' + Object.keys(map).length + '   校验对数: ' + pairs);
if (fail) {
  console.log('\n❌ 发现 ' + fail + ' 处不一致：');
  errs.slice(0, 20).forEach(function (e) { console.log('   ' + e); });
  if (errs.length > 20) console.log('   …共 ' + errs.length + ' 条');
  process.exit(1);
}
console.log('✅ 映射与 NOI 大纲逐条一致');
