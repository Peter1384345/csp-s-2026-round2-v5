/* ============================================================================
 * 共享内核一致性校验 (tools/verify-shared.js)
 * ----------------------------------------------------------------------------
 * 背景：零构建、无包管理器、跨仓库无法 import，判题/追踪/渲染内核只能"复制
 *      到各站"。复制就会漂移，于是用一份哈希清单把"当前版本"钉死：
 *
 *   docs/SHARED-SHA256   每行 "<sha256>  <相对路径>"，# 开头为注释
 *
 * 用法：
 *   node tools/verify-shared.js            校验，任何不一致 → 退出码 1
 *   node tools/verify-shared.js --update   内核确实改了之后重新生成清单
 *
 * 约定：改了内核文件就必须 --update 一次，并在提交信息里说明改了什么；
 *      其它站点复制内核后，把该站的哈希与此表手工对齐（或直接复制本表）。
 * ==========================================================================*/
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const LOCK = path.join(ROOT, 'docs', 'SHARED-SHA256');
const FILES = [
  'js/core/judge.js',
  'js/core/trace.js',
  'js/core/runner.js',
  'js/core/editor.js',
  'js/core/render.js'
];

const update = process.argv.includes('--update');

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function parseLock(text) {
  const out = {};
  text.split('\n').forEach(function (line) {
    line = line.trim();
    if (!line || line[0] === '#') return;
    const m = line.match(/^([0-9a-f]{64})\s+(.+)$/);
    if (m) out[m[2]] = m[1];
  });
  return out;
}

if (update) {
  const lines = [
    '# 共享内核哈希清单（由 tools/verify-shared.js --update 生成）',
    '# 修改内核后必须重新生成；其它站点复制内核时以此表为准。',
    ''
  ];
  FILES.forEach(function (f) {
    if (!fs.existsSync(path.join(ROOT, f))) {
      console.error('缺少内核文件: ' + f);
      process.exit(1);
    }
    lines.push(sha256(path.join(ROOT, f)) + '  ' + f);
  });
  fs.writeFileSync(LOCK, lines.join('\n') + '\n', 'utf8');
  console.log('已写入 ' + path.relative(ROOT, LOCK) + '（' + FILES.length + ' 个文件）');
  process.exit(0);
}

if (!fs.existsSync(LOCK)) {
  console.error('未找到 docs/SHARED-SHA256，请先运行: node tools/verify-shared.js --update');
  process.exit(1);
}

const lock = parseLock(fs.readFileSync(LOCK, 'utf8'));
let fail = 0;

console.log('共享内核校验：');
FILES.forEach(function (f) {
  const abs = path.join(ROOT, f);
  if (!fs.existsSync(abs)) { console.log('  ❌ 缺失  ' + f); fail++; return; }
  const now = sha256(abs);
  const want = lock[f];
  if (!want) { console.log('  ⚠ 未登记 ' + f + '（请 --update）'); fail++; return; }
  if (now === want) console.log('  ✅ 一致  ' + f);
  else { console.log('  ❌ 漂移  ' + f + '\n      清单 ' + want.slice(0, 12) + '…  实际 ' + now.slice(0, 12) + '…'); fail++; }
});

/* 清单里登记了、但 FILES 没列的文件 —— 防止删文件后残留 */
Object.keys(lock).forEach(function (f) {
  if (FILES.indexOf(f) < 0) { console.log('  ⚠ 清单多余 ' + f); fail++; }
});

if (fail) {
  console.log('\n共享内核与清单不一致（' + fail + ' 处）。若为有意修改，运行: node tools/verify-shared.js --update');
  process.exit(1);
}
console.log('\n✅ 共享内核一致');
