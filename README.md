# CSP-S 2026 第二轮 · 在线刷题 / 实时评测 / 算法可视化

面向 **CSP-S（CCF CSP 提高组）2026 第二轮（机试）** 的备考控制台。
在线答题 + 实时评测 + 考纲知识卡 + **「我的算法 ⟷ 标准算法」逐步可视化对比**，纯静态、零构建、零依赖。

> 在线地址：https://peter1384345.github.io/csp-s-2026-round2-v5/

---

## 仓库定位（唯一入口）

本仓库是**第二轮题库、判题与可视化的唯一实现**，其它仓库不得再复制判题逻辑：

| 资产 | 唯一位置 | 说明 |
|---|---|---|
| 考纲字典（第二轮可命题子集） | `js/data/syllabus.js` | 90 条，id 形如 `basic.prefix`，**已冻结** |
| 与 NOI 大纲 198 条的映射 | `js/data/syllabus-map.js` | 只增不改的跨库映射表 |
| 题目（schema + 数据） | `js/data/problems-*.js` | 75 题 × 5 测试点，字段契约见 `docs/CONTENT-SCHEMA.md` |
| 知识卡 | `js/data/cards-*.js` | 90 张，键即考纲 id |
| 依赖边 | `js/data/relations.js` | 114 条前置关系 |
| 判题内核 | `js/core/judge.js` + `docs/SHARED-SHA256` | 双通道（Wandbox / Compiler Explorer），共享内核哈希由 `tools/verify-shared.js` 锁定 |
| 内容契约 | `docs/CONTENT-SCHEMA.md` | 出题前必读 |

**边界**：讲义与 C++ 参考实现的生产在 `cpp-daily`；第一轮笔试在 `csp-s-preparation`；路线与课程在 `cpp-oi-roadmap`；一年计划与资料库在 `noi-2027-plan`。`docs/legacy/` 存放已并入的旧仓库（pro / review / second-round），**只读**。

---

## ✨ 核心功能

| 模块 | 说明 |
|------|------|
| 📚 **题库** | **75 道原创题**，按 CSP-S 第二轮考纲组织，覆盖基础算法 / 数据结构 / 图论 / DP / 字符串 / 数学 / 搜索 / 高级技巧。每题 5 个隐藏测试点，按测试点给分 |
| 🧭 **考纲全覆盖** | **90 个考点**（依据 CCF《NOI 大纲》提高级整理）**全部配有完整知识卡**：定义 / 核心要点 / 复杂度 / 易错点 / 可直接套用的代码骨架 / 识别套路；其中 **83 个**另有配套练习题 |
| 🌌 **知识星图** | 全部考点画成**一整张法阵式星图**：每颗星是一个考点，按 8 个板块分布在同心圆环上；**114 条紫色实线 = 学习先后 / 依赖关系**，青色虚线 = 同题共现。悬停高亮邻居、点击展开知识卡，支持缩放 / 拖拽 / 筛选 / 搜索定位 |
| ⏱ **实时评测** | 浏览器内写 C++，提交后逐测试点真实编译运行（Wandbox gcc 13.2.0），实时返回 AC / WA / RE / CE / TLE 与得分，与官方「按测试点给分」一致 |
| 🃏 **知识点卡片** | 每道题关联 1–3 个考纲考点，题目页「知识点卡片」标签内直接看完整卡片 |
| 🔴 **错题自动标红** | **做错的题会自动把对应知识点标记为「待巩固」**，在首页与知识图谱中红色高亮；满分通过则转为「已掌握」。掌握度进度条实时更新 |
| 🎬 **算法可视化** | **算法与题目在同一页面**。左边标准算法、右边你自己写的算法，在**同一组输入**上逐步并排播放，高亮当前执行行 |
| 🎯 **第一分歧定位** | 两边逐步对比，自动标出**第一处状态不一致**的步骤和变量名，直接看到错在哪一步 |
| 🎲 **随机对拍找错** | 自动造 60 组小数据，找出第一个让你的算法出错的用例，一键载入并逐步对比 |
| 🏆 **模拟赛** | 4 套模拟卷，每套 4 题（T1–T4）× 100 分 = 400 分，限时 240 分钟，顶部计时条，结束后记录成绩 |
| 📈 **我的记录** | 提交历史、错题本、模拟赛战绩、导出/导入备份 |

---

## 🎬 算法可视化怎么用

题目页下方的「算法可视化」区是**同一页面**内的逐步对照台：

1. 左边是**标准算法**，右边是**你写的算法**（默认是挖空模板，点「载入标准算法」可以对照着改）。
2. 两边都用同一套 API 编写，在同一组输入上运行：

```js
function solve(input, T) {
  var tk = T.tokens;                 // 按空白分词读取输入
  var n = tk.int(), a = tk.ints(n);

  var S = { a: a, i: 0, ans: 0 };    // S 就是"当前可见状态"，会被逐帧渲染
  T.step(S, '初始状态');              // 记录一步

  for (S.i = 0; S.i < n; S.i++) {
    S.ans += S.a[S.i];
    T.step(S, '累加 a[' + S.i + '] = ' + S.a[S.i]);   // 每步都调用 T.step
  }

  T.answer(String(S.ans));           // 声明最终答案
  return String(S.ans);
}
```

3. 点「▶ 运行并对比」：两边同步播放，**当前执行到的代码行会高亮**，第一处状态分歧自动标红。
4. 结论分四档：`完全一致` / `结论正确但过程不同` / `结论错误` / `运行失败`，并给出步数比（看你的写法是更优还是更绕）。
5. 点「🎲 随机对拍找错」，系统会造小数据暴力对拍，找到反例后一键载入逐步对比——这是考场查错最有效的手段。

> 可视化输入是小规模数据（保证 ≤200 步），评测用的是完整测试点。

---

## 🚀 部署（GitHub Pages）

纯静态资源，直接启用 Pages 即可：

```bash
git clone https://github.com/Peter1384345/csp-s-2026-round2-v5.git
cd csp-s-2026-round2-v5
# 方式一：仓库 Settings → Pages → Branch: main / (root)
# 方式二：本地预览
python -m http.server 8080
```

访问 `https://peter1384345.github.io/csp-s-2026-round2-v5/`。

> 也可以直接双击 `index.html` 本地打开（评测与部分能力需要联网）。

### 本机推送前请先开加速器

本机 hosts 把 `github.com` 指向了 `127.0.0.1`，直连 GitHub 会失败；需要先启动
**Watt Toolkit（瓦特工具箱 / Steam++）** 并开启网络加速，它会代理 `github.com`。

```powershell
# 自动检测/启动 Watt Toolkit，等连通后推送（推荐）
powershell -ExecutionPolicy Bypass -File tools/push-to-github.ps1
```

脚本会：① 若 Watt Toolkit 没运行就自动拉起 `D:\steam++\Steam++.exe`；② 用 `git ls-remote`
轮询直到 GitHub 真正可达；③ 执行 `git push`。只想确认连通性可加 `-WaitOnly`。

> 改完静态资源记得同步提升 `index.html` 里的 `?v=` 版本号 —— 否则浏览器会继续用旧的
> CSS/JS（本项目的 `theme.css` 曾经因此没生效，导致星图动效完全不动）。

---

## 📎 附加文档

- [CSP-J/S 复赛抢分技巧与题型分析手册](docs/strategy/csp-scoring-handbook.html) —— 应试抢分策略专册：按数据范围拿分、近三年（2023–2025）骗分保底得分汇总、考场时间分配与常见失分点（平时训练以主站题目为准，抢分技巧仅供比赛时兜底使用）。

## ⚙️ 关于实时评测

GitHub Pages 只能托管静态页面，无法在后端编译 C++，因此本站通过浏览器调用
公共编译服务**双通道**编译并运行代码：主通道 **Wandbox**（`https://wandbox.org/api/compile.json`，gcc 13.2.0），备用通道 **Compiler Explorer**（`https://godbolt.org/api/compiler/g133/compile`；原计划的 Piston 公共实例自 2026-02 起改为白名单授权制，不再可用）。网络错误 / 限流 / 容量不足时自动切换通道重试，避免单点故障；
再用题目自带的隐藏测试数据判定。

- 编译环境：gcc 13.2.0（`-std=c++17`），支持 `#include <bits/stdc++.h>`。
- 判定规则与官方一致：**按通过测试点比例给分**，某个测试点通过即得分。
- 相同「代码 + 输入」的结果会缓存，避免重复请求；服务繁忙时会自动退避重试。
- 评测结果以官方评测环境为准，本站仅用于备考练习。

---

## 🗂 目录结构

```
index.html                 单页应用入口
css/theme.css              科技代码风主题
js/core/
  trace.js                 算法追踪引擎（T.step / T.answer / 逐步对比 / 对拍）
  runner.js                Web Worker 安全运行器（死循环不会卡页面）
  render.js                可视化渲染器（数组/柱状/矩阵/图/树/字符串/栈）
  judge.js                 实时评测（Wandbox + Compiler Explorer 双通道 + 缓存 + 故障切换重试）
  store.js                 本地存储（进度/错题/知识点标记/模拟赛）
  editor.js                代码编辑器（行号/语法着色/执行行高亮）
  ui.js                    通用 UI 组件
js/views/problem.js        题目页 + 算法可视化对照台
js/views/starmap.js        知识星图（法阵式知识图谱）
js/app.js                  路由与首页/题库/知识图谱/记录/模拟赛
js/data/
  syllabus.js              考纲知识树（90 个权威考点 id）
  relations.js             知识星图连线（114 条学习先后 / 依赖关系）
  problems-A..J.js         题库（75 题：题面 / 5 个隐藏测试点 / 参考 C++ / JS 追踪算法 / 可视化规格）
  cards-A..C.js            知识点卡片（90 张）
tools/
  verify.js                数据层校验（字段 / 测试点 / 可视化 / 卡片与考点覆盖）
  verify-render.js         可视化渲染自检（逐步渲染，确保每步都画得出东西）
  verify-starmap.js        知识星图自检（离散度 / 越界 / 动效层 / 动画数量预算）
  verify-cpp.js            C++ 参考解独立验证（Wandbox 真实编译比对）
  check-live.js            线上部署自检（资源可达 / 关键功能代码 / 题库规模）
  push-to-github.ps1       推送前自动确保 Watt Toolkit 在运行，再 git push
docs/CONTENT-SCHEMA.md     内容编写契约
```

---

## ✅ 内容质量如何保证

题库不是「看着像对」就算对，每题都经过**多轮独立验证**：

1. **JS 追踪版 vs 期望输出**：`algo.ref`（可视化用的实现）在每组测试点上运行，输出必须与 `tests[i].output` 逐字节一致。
   → 当前 **75 题 × 5 测试点 = 375 组全部通过**。
2. **C++ 参考解 vs 期望输出**：`std.code` 提交到 Wandbox 真实编译运行，输出必须与期望一致。
   → 由 `tools/verify-cpp.js` 全量复核（编译服务限流时会自动退避重试，并把「服务繁忙」与「真正的编译/运行错误」区分开）。
3. **可视化逐步渲染**：`algo.viz` 声明的每个状态字段都必须在算法真实产生的步骤里存在，且每一步都能画出来。
   → `tools/verify-render.js`：**75 题每一步渲染均为非空结构**。
4. **浏览器端到端走查**：在真实浏览器里打开页面，检查控制台无报错、无 404，逐步播放、切换知识点卡片、筛选题库均正常。

```bash
node tools/verify.js          # 数据层校验（离线）
node tools/verify-render.js   # 可视化逐步渲染自检（离线）
node tools/verify-cpp.js      # C++ 参考解独立验证（需联网）
```

---

## ⚠️ 免责声明

本项目为个人备考工具，与 CCF 无任何关联；题目为原创模拟题，**非历年真题**。
考试时间、大纲与评分标准以 **NOI 官网（noi.cn）与 CCF 官方通知** 为准。

[MIT License](LICENSE)
