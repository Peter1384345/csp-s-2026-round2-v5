# 发布验收清单（第二轮 + 关联站点）

> 零构建、零后端：没有 CI 流水线，质量门就是下面这几条命令。**任何一条失败即视为不可发布。**
> 全部在本地跑（除 `check-live.js` 需要线上已部署）。

## 1. 第二轮（本仓库）· 每次内容变更必跑

```bash
node tools/verify.js            # 数据层：字段/schema/测试点/追踪实现一致性
node tools/verify-cpp.js        # 真实编译：把每题 std.code 丢给 Wandbox 比对 375 个测试点
node tools/verify-starmap.js    # 星图布局：90 星有坐标、无重叠、无越界、连线可解析
node tools/verify-render.js     # 渲染层自检
node tools/verify-shared.js     # 共享内核哈希与 docs/SHARED-SHA256 一致
node tools/check-map-outline.js # 有 noi-2027-plan 检出时：映射与大纲 198 条逐条比对
node tools/check-live.js        # 线上部署：index.html 长度 + 资源指纹 v + 关键能力已上线
```

改了 `cpp-daily/index.js`（新增一期讲义）后，必须先同步一次再发布：

```bash
node tools/sync-daily-links.js ../../cpp-daily/index.js
```

它会把「考点 → 第几期」翻成同源 `js/data/daily-links.js`（生成物，勿手改），
并把资源指纹整体递增（`?v=`）——否则学生拿到旧数据。

通过判据：

- 题目 75，每题 `tests.length === 5`，每题测试点总分 100；
- `ref 测试点通过: 375  失败: 0`，`可视化可运行: 75  失败: 0`；
- 知识卡 90 / 考纲 90，考点被题目覆盖 ≥ 83；
- 映射：`考点 90 / 90   已映射 79`，越界 0、缺名 0；
- 逐期深链：`覆盖考点 23   链接 27 条`，条目 URL 形如 `.../cpp-daily/blob/main/0004_dsu.md`；
- 依赖连线 ≥ 114，端点全部可解析；
- 线上指纹 `v` 与本地一致（手工改 `?v=` 后必须整体递增）。

## 2. 改了内核（judge / trace / runner / editor / render）时

1. 改 `js/core/*.js`；
2. `node tools/verify-shared.js --update` 重新生成 `docs/SHARED-SHA256`；
3. 在提交信息里写明「改了哪个内核、为什么、影响哪些站」；
4. 若其它站有复制副本，把该站的哈希与此表对齐（零构建下只能手工同步，哈希用于发现漂移）。

## 3. 第一轮（csp-s-preparation）

```bash
node tools/check-live.js
```

- 13 个页面全部 200；
- `quiz.html` 与本地长度一致，在线刷题 30 题；
- 考点频次口径为 75 道；
- `docs/papers/` 10 个文件（9 份 PDF + 2025 社区 md）全部可访问；
- 站点只引用 `docs/papers/`，**根目录不再保留第二份 papers**。

## 4. 一年计划（noi-2027-plan）

```bash
node tools/check-live.js
```

- `app.html` 可访问、外壳按需装配；
- NAV 14 个视图文件全部存在（外壳 fetch 不 404）；
- 56 周 / 6 阶段 / 198 大纲条 / 56 模板 / 知识库 ≥ 60 篇；
- 资料清单 1,133 个文件、> 800 MB，抽样路径可访问。

## 5. 内容与边界（人工确认）

- [ ] 5 个归档仓库（codequest-cpp、csp-s-first-round、csp-s-2026-pro、csp-s-2026-review、csp-s-second-round）本次无功能性改动，只有 README 归档声明；
- [ ] `docs/legacy/`、`legacy/` 无改动；
- [ ] `noi-2027-plan/files/` **只增不改**，`manifest.js` 的 `count`/`bytes` 与实数一致；
- [ ] 新增资料单文件 **≤ 50 MB**；超出改为外链并在清单标注（仓库实体已 807 MB，接近 Pages 体量上限）；
- [ ] 各仓库 `papers/` 内真题 PDF 无改动（版权归 CCF）；
- [ ] 新增页面无 CDN 引用：`grep -r "cdn\.\|unpkg\|jsdelivr" --include=*.html .` 为空；
- [ ] 新增数据文件仍是「挂到 window 的普通脚本」，且已加入 `index.html` 的加载序列与 `?v=` 指纹。

## 6. 判题链路的额外确认（评测依赖外网）

- [ ] Wandbox 与 Compiler Explorer 至少一条通道可用（离线时判题不可用，但题库/知识卡/星图/可视化仍应可用）；
- [ ] 配置过 `settings.judgeEndpoint` 的浏览器，仍能正确回落到默认端点。
