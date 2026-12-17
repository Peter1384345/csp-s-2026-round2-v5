/* ============================================================================
 * 第二轮考点 → NOI 大纲（2025 年修订版）条目映射 (syllabus-map.js)
 * ----------------------------------------------------------------------------
 * 为什么要这张表：
 *   第二轮用 90 条「可命题考点」（id 形如 basic.prefix），一年计划用 198 条
 *   大纲条目（按难度 1–10 排列）。两者粒度不同、ID 体系不同，但存在归属关系。
 *   直接把 90 条并进 198 条会改动 90 个稳定 id —— 而它们被 90 张知识卡、
 *   75 道题的 knowledge 数组、114 条依赖边直接引用，改动必然断链。
 *   因此保留两套 ID，只增这一张映射表。
 *
 * 语义：
 *   CSP.syllabusMap[id] = [{ i, name }, …]
 *     i    —— 大纲条目下标（0 起，对应 noi-2027-plan 的 SYLLABUS.points）
 *     name —— 该条目的原文名称，用于校验（大纲顺序若变，名字会对不上）
 *   []   —— 大纲中确无对应条目（如双指针、单调栈、LIS、数位DP、计算几何等），
 *           这是「确认无对应」，不是漏填
 *   一对多 —— 一个考点落在大纲多条下，渲染时全部列出
 *
 * 维护规则：只增不改。新增考点补一行；除大纲修订外不改已有映射。
 * 校验：tools/verify.js 会检查 key 合法、下标范围、name 非空与覆盖率。
 * ==========================================================================*/
(function () {
  'use strict';
  window.CSP = window.CSP || {};

  window.CSP.syllabusMapMeta = {
    source: 'noi-2027-plan/assets/js/data/syllabus.js',
    outlinePoints: 198,
    mapped: 79,
    total: 90,
    snapshot: '2026-12-17'
  };

  window.CSP.syllabusMap = {

    'basic.simulate': [{ i:   9, name: '模拟法' }],
    'basic.enumerate': [{ i:   8, name: '枚举法' }],
    'basic.recursion': [{ i:  13, name: '递归函数' }, { i:  50, name: '递归法' }],
    'basic.divide': [{ i:  99, name: '分治算法' }, { i:  77, name: '归并排序' }],
    'basic.greedy': [{ i:  29, name: '贪心法' }],
    'basic.sort': [{ i:  32, name: '冒泡排序' }, { i:  78, name: '快速排序' }, { i:  77, name: '归并排序' }, { i: 100, name: '堆排序' }, { i: 101, name: '基数排序' }],
    'basic.binary': [{ i:  51, name: '二分法' }],
    'basic.twopointer': [],
    'basic.prefix': [{ i:  31, name: '前缀和' }],
    'basic.diff': [{ i:  53, name: '差分' }],
    'basic.discretize': [{ i:  98, name: '离散化' }],
    'basic.highprec': [{ i:  54, name: '高精度运算' }],
    'basic.complexity': [{ i:  96, name: '时间复杂度分析' }, { i:  97, name: '空间复杂度分析' }],

    'ds.stack': [{ i:  25, name: '栈' }],
    'ds.queue': [{ i:  26, name: '队列' }],
    'ds.monostack': [],
    'ds.monoqueue': [{ i:  67, name: '单调队列' }],
    'ds.linked': [{ i:  24, name: '单链表、双向链表、循环链表' }],
    'ds.heap': [{ i:  86, name: '二叉堆' }, { i:  82, name: '优先队列 priority_queue' }],
    'ds.dsu': [{ i:  84, name: '并查集' }],
    'ds.bit': [{ i:  87, name: '树状数组' }],
    'ds.segtree': [{ i:  88, name: '线段树' }],
    'ds.lazy': [{ i:  88, name: '线段树' }],
    'ds.st': [{ i:  83, name: 'ST 表 Sparse Table' }],
    'ds.trie': [{ i:  89, name: '字典树 Trie' }],
    'ds.hash': [{ i:  71, name: '数值哈希函数构造' }, { i:  95, name: '哈希冲突的常用处理方法' }],
    'ds.balanced': [{ i: 145, name: '平衡树：AVL、Treap、Splay' }],
    'ds.blocksqrt': [{ i: 152, name: '分块' }],
    'ds.mo': [{ i: 153, name: '离线处理思想' }],

    'graph.store': [{ i:  90, name: '稀疏图与邻接表' }],
    'graph.dfs': [{ i:  72, name: '深度优先搜索 DFS' }],
    'graph.bfs': [{ i:  73, name: '广度优先搜索 BFS' }],
    'graph.toposort': [{ i: 108, name: '有向无环图的拓扑排序' }],
    'graph.shortest': [{ i: 106, name: '单源最短路' }, { i: 107, name: 'Floyd-Warshall 算法' }],
    'graph.mst': [{ i: 105, name: '最小生成树' }],
    'graph.bipartite': [{ i: 110, name: '二分图的判定' }, { i:  91, name: '偶图（二分图）' }, { i: 160, name: '匈牙利算法' }],
    'graph.scc': [{ i: 132, name: '强连通分量 SCC' }],
    'graph.dagdp': [{ i:  93, name: '有向无环图 DAG' }],
    'graph.lca': [{ i: 116, name: '最近公共祖先 LCA' }],
    'graph.treediff': [{ i: 115, name: '树上差分、子树和与倍增' }],
    'graph.diameter': [{ i: 112, name: '树的直径' }, { i: 111, name: '树的重心' }],
    'graph.hld': [{ i: 148, name: '树链剖分' }],
    'graph.netflow': [{ i: 159, name: '网络流' }],
    'graph.euler': [{ i: 109, name: '欧拉路径与欧拉回路' }, { i:  92, name: '欧拉图' }],

    'dp.linear': [{ i:  57, name: '简单一维动态规划' }],
    'dp.knapsack': [{ i:  75, name: '简单背包类型动态规划' }],
    'dp.lis': [],
    'dp.interval': [{ i:  76, name: '简单区间类型动态规划' }],
    'dp.tree': [{ i: 118, name: '树型动态规划' }],
    'dp.bitmask': [{ i: 134, name: '状态压缩动态规划' }],
    'dp.digit': [],
    'dp.prob': [{ i: 184, name: '离散随机变量的期望与方差' }],
    'dp.opt': [{ i: 146, name: '动态规划的常用优化' }],
    'dp.memo': [{ i: 104, name: '记忆化搜索' }],

    'str.basic': [{ i:  14, name: '字符数组与相关函数' }, { i:  15, name: 'string 类与相关函数' }],
    'str.kmp': [{ i: 102, name: 'KMP 算法' }],
    'str.hash': [{ i:  94, name: '字符串哈希函数构造' }],
    'str.manacher': [{ i: 127, name: 'Manacher 算法' }],
    'str.z': [{ i: 154, name: 'Z 函数（扩展 KMP）' }],
    'str.ac': [{ i: 155, name: 'AC 自动机' }],
    'str.sa': [{ i: 156, name: '后缀数组' }],
    'str.palindrome': [{ i: 127, name: 'Manacher 算法' }],

    'math.gcd': [{ i:  37, name: '辗转相除法' }, { i: 140, name: '扩展欧几里得算法' }],
    'math.prime': [{ i:  38, name: '素数筛法' }],
    'math.mod': [{ i:  36, name: '模运算与取余' }, { i: 139, name: '模运算意义下的逆元' }],
    'math.pow': [],
    'math.matrix': [{ i: 122, name: '矩阵的运算' }, { i: 121, name: '矩阵的初等变换' }],
    'math.comb': [{ i:  58, name: '排列与组合' }, { i: 120, name: '二项式定理' }, { i: 143, name: '卡特兰数' }],
    'math.inclusion': [{ i: 142, name: '容斥原理' }],
    'math.prob': [{ i: 184, name: '离散随机变量的期望与方差' }, { i: 185, name: '条件概率与贝叶斯公式' }],
    'math.game': [{ i: 186, name: 'Nim 博弈与 SG 函数' }],
    'math.geometry': [],
    'math.linear': [{ i: 144, name: '高斯消元法' }, { i: 182, name: '行列式' }, { i: 181, name: '逆矩阵' }],
    'math.bsgs': [{ i: 161, name: 'BSGS 算法' }],

    'search.dfs': [{ i:  72, name: '深度优先搜索 DFS' }, { i: 103, name: '搜索的剪枝优化' }],
    'search.bfs': [{ i:  73, name: '广度优先搜索 BFS' }, { i:  74, name: '泛洪算法' }],
    'search.bidir': [{ i: 129, name: '双向广度优先搜索' }],
    'search.astar': [{ i: 128, name: '启发式搜索' }],
    'search.itdeep': [{ i: 130, name: '迭代加深搜索' }],
    'search.meet': [],

    'adv.offline': [{ i: 153, name: '离线处理思想' }],
    'adv.scanline': [{ i: 126, name: '扫描线' }],
    'adv.cdq': [{ i: 167, name: '复杂分治思想' }],
    'adv.overall': [{ i: 167, name: '复杂分治思想' }],
    'adv.random': [],
    'adv.construct': [{ i: 169, name: '构造思想' }],
    'adv.interactive': [],
    'adv.io': [{ i:   6, name: '输入输出与格式化' }],
    'adv.stress': [],
    'adv.strategy': [],
  };
})();
