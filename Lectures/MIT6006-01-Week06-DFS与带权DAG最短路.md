---
categories:
  - "[[Lectures]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
order: 1
chapter: "Week 6 (L10–L11)"
topics:
  - "[[DFS]]"
  - "[[Topological Sort]]"
  - "[[Shortest Paths]]"
status: learning
created: 2026-11-22
updated: 2026-11-22
last_reviewed:
---

# 01｜Week 6：深度优先搜索（DFS）、拓扑排序与带权 DAG 最短路（L10–L11）

> **OCW 周次**：Week 6（MIT 6.006 *Introduction to Algorithms*, Spring 2020 — Erik Demaine, Jason Ku, Justin Solomon）  
> **对应讲次**：L9 图表示与 BFS 衔接桥 + **Lecture 10 & Recitation 10**（Depth-First Search）+ **Lecture 11 & Recitation 11**（Weighted Shortest Paths）  
> **优先级**：`[QR 高频重点]`  
> **配套目录与规划链接**：[[MIT6006-00-学习导航与官方资源指南|00_README_roadmap_and_resources.md]] ｜ [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md)（对齐阶段一第 2–3 周：模块 B `207`、`210` 及带权图建模基础）  
> **防剧透约定**：本文 **Part 1 – Part 3** 仅覆盖 Lecture & Recitation 核心理论、证明与 LeetCode 建模，**100% 不包含 Problem Session 5 剧透**；本周 PS5 思考引导严格隔离在文末 **Part 4** 折叠区。

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 不看笔记说出有向图 DFS 四类边的判定条件，并用完成时间证明“有向图存在有向环 $\iff$ DFS 出现某类特定边”以及“无环时按完成时间逆序一定构成合法拓扑排序”（同时说明为什么按发现时间正序不行） → [[#3. 零跳步核心证明：判环定理与拓扑排序定理]]
> 2. 写出带权最短路 $\delta(s, v)$ 取有限值、$+\infty$、$-\infty$ 的三种情形以及通用松弛框架（General Relaxation）保持的两个全局不变量，并证明为什么通用松弛无论按什么顺序执行都不会把距离估计 $d(s, v)$ 压低到真实值 $\delta(s, v)$ 以下 → [[#2. 严格数学定义：$w: E \to \mathbb{R}$、$\delta(s, v)$（含 $\pm\infty$）与最短路树]]、[[#3. 零跳步核心证明：最优子结构、三角不等式、通用松弛与 DAG Relaxation]]
> 3. 证明为什么 DAG Relaxation 按拓扑序单遍松弛所有出边就能在 $O(\lvert V \rvert + \lvert E \rvert)$ 内得到精确最短路、且允许任意负边权；再说明为什么把边权取反即可求 DAG 最长路，而同样做法放到一般有环图上为什么会失效 → [[#3. 零跳步核心证明：最优子结构、三角不等式、通用松弛与 DAG Relaxation]]、[[#3.1 高危易错坑与反例清单（5 条）]]

---

## Part 1：本周知识地图与 L9 前置衔接桥

### 1.1 L9 图表示与 BFS 衔接回顾（前置地基）

在切入 DFS 与带权图之前，先确认 L9 建立的 5 条图论基础设施约定（后文复杂度与证明全部直接调用）：

1. **图与边约定** $G = (V, E)$：$V$ 为顶点集，$E$ 为边集。默认讨论**简单图**（无自环、无重边；判环讨论允许显式处理自环）。
   - **有向图（Directed）**：边为有序对 $(u, v) \in V \times V$，所有顶点出度之和 $\sum_{u \in V} \deg^+(u) = \lvert E \rvert$。
   - **无向图（Undirected）**：边为无序对 $\{u, v\}$，在邻接表中拆存为 $(u, v)$ 与 $(v, u)$ 两条方向边，故握手定理给出 $\sum_{u \in V} \deg(u) = 2\lvert E \rvert$。
2. **简单路径（Simple Path）与可达性**：路径 $p = \langle v_0, v_1, \dots, v_k \rangle$ 满足 $(v_{i-1}, v_i) \in E$；若所有顶点互不重复，则称为**简单路径**，其边数至多为 $\lvert V \rvert - 1$。若存在从 $s$ 到 $v$ 的路径，记作 $s \leadsto v$。
3. **邻接表 / 邻接集合表示 `Adj[u]`**：MIT 6.006 统一采用顶点索引（或哈希映射）的邻接表 `Adj`，其中 `Adj[u]` 存放从 $u$ 出发的全部邻居（有向图存出邻居）。空间复杂度严格为 $O(\lvert V \rvert + \lvert E \rvert)$——相比邻接矩阵的 $O(\lvert V \rvert^2)$，对于边数 $\lvert E \rvert = O(\lvert V \rvert)$ 的稀疏图节省了一个数量级；遍历 $u$ 的全部出边仅耗费 $O(\deg^+(u))$，全图扫一遍所有邻接表恰为 $O(\lvert V \rvert + \lvert E \rvert)$。
4. **无权最短路距离 $\delta(s, v)$ 与 BFS 洋葱层**：在无权图（等价于每条边权为 $1$）中，$\delta(s, v)$ 定义为从 $s$ 到 $v$ 路径上的**最少边数**（不可达则 $\delta(s, v) = +\infty$）。BFS 按层 $L_0=\{s\}, L_1, L_2, \dots$ 向外扩散，维护 `parent[v]` 指针即可在 $O(\lvert V \rvert + \lvert E \rvert)$ 时间内同时算出所有点的 $\delta(s, v)$ 并重构最短路径树。
5. **从 L9 跨向 Week 6 的两大缺口**：
   - **缺口 A（结构序与环）**：BFS 只关心“几步能到”，但面对“项目任务谁必须先做（拓扑序）”“依赖里有没有死锁环（判环）”时，层序不再够用，需要 **L10 DFS 的递归栈与完成时间序**。
   - **缺口 B（不等价边权）**：真实网络延迟、交易滑点或飞行费用并不是每步都等于 $1$；当边带有一般实数权重 $w(u, v) \in \mathbb{R}$ 时，BFS 层序彻底失效，需要 **L11 通用松弛框架与 DAG 拓扑松弛**。

### 1.2 本周逻辑脉络图

```mermaid
flowchart TD
    L9["L9 前置地基: Adj 图表示 / 简单路径 / BFS 层序与 parent 树"] -->|"探索策略从队列改为递归栈"| DFS["L10 DFS 与 Full-DFS: 发现/完成时间与括号嵌套"]
    L9 -->|"边从无权推广为实数权 w(u,v)"| WSP["L11 带权最短路定义: delta(s,v) 与负权环 -inf"]
    DFS -->|"扫描邻接表判断终点状态"| Edge["四类边分类: Tree / Back / Forward / Cross"]
    Edge -->|"证明无向图无 Cross 与 Forward"| Undir["无向图只有 Tree 与 Back 边"]
    Edge -->|"双色 vs 三色递归栈判别"| Cycle["判环定理: 有向环 iff 存在 Back Edge"]
    Cycle -->|"无 Back Edge 即为 DAG"| Topo["拓扑排序定理: finish 逆序即为合法拓扑序"]
    Topo -->|"线性时间确定全局计算顺序"| DAGRelax["DAG Relaxation: 按拓扑序松弛每边一次 O(V+E)"]
    WSP -->|"反证法 + 剪切粘贴"| OptSub["最优子结构引理与三角不等式"]
    OptSub -->|"try_to_relax 操作"| RelaxProp["通用松弛框架: 上界性质与收敛性质"]
    RelaxProp --> DAGRelax
    DAGRelax -->|"天然无负权环且可边权取反 -w"| Mod["Week 6 建模与衔接: LC 207/210, 超级源汇点, 通往 L12 Bellman-Ford"]
```

### 1.3 本周要回答的 5 个核心问题

1. 同样是 $O(\lvert V \rvert + \lvert E \rvert)$ 遍历整张图，DFS 的“一条路走到黑再回溯”与 BFS 的“逐层扩散”到底差在哪里？为什么 DFS 不能求最短路，却能通过**括号定理**和**边分类**揭示图的全局因果结构？
2. 为什么在**有向图**中，“存在有向环 $\iff$ DFS 遇到回边（Back Edge）”？写判环代码时，为什么只记 `visited`（两态）必然误判，必须区分“正在栈上（灰色）”与“已彻底完成（黑色）”？
3. 为什么对任意 DAG，把 `full_dfs` 的**完成时间逆序（`order[::-1]`）** 排成一排，就一定满足所有有向边 $u \to v$ 均有 $u$ 在 $v$ 之前？如何与 Kahn 入度剥洋葱算法互证并解决 LeetCode `207` / `210`？
4. 一旦边带有实数权 $w: E \to \mathbb{R}$，为什么“最少边数”不再等于“最小权和”？通用松弛框架 `try_to_relax` 依靠哪两条核心性质（**上界性质**与**收敛性质**）把局部比较拼成全局最短路？
5. 为什么在 DAG 上只需按拓扑序对每条出边松弛**恰好一次**就能在 $\Theta(\lvert V \rvert + \lvert E_s \rvert)$ 内算出含负权边的单源最短路？用“边权取反 $-w$ 求最长路”时，为什么必须先区分“允许重复顶点的路径（walk）”与“最长简单路径”，再看取反后是否出现正权环或可用何种最短路算法？

---

## Part 2：Lecture & Recitation 核心概念、零跳步证明与 Python 实现

> *本部分严格遵循 MIT 6.006 Spring 2020 L10/R10 与 L11/R11 课程主线，所有定理均给出零跳步数学证明，不含任何 Problem Session 5 剧透。*

### 2.1 `[QR 高频重点]` L10 & R10 深度优先搜索（DFS）、边分类、判环与拓扑排序

#### 1. 直觉：迷宫探险回溯栈 vs BFS 洋葱层
- **BFS 像水波扩散**：从起点 $s$ 出发，先走完所有距离 $1$ 的路口，再走所有距离 $2$ 的路口……它保证最先撞到目标时步数最少。
- **DFS 像迷宫探险留线头**：站在起点 $s$，挑一条没走过的岔路一路往深处扎，每进一个新房间就把来路记为 `parent[v] = u`；直到走进死胡同或发现前方房间早就去过，才顺着**调用栈（Recursion Stack）** 退回上一层，换下一条岔路继续深挖。
- **关键区分**：DFS 不保证第一次到达某点走的是最短路（事实上它专挑深的走，极可能绕远路），但它完整记录了“**谁在谁的递归子树里被彻底探索完毕**”的嵌套结构——这正是判环与排序依赖关系的钥匙。

#### 2. 严格定义：`dfs` vs `full_dfs`、时间戳、括号嵌套与四类边

1. **单源 `dfs(Adj, s, parent, order)` 与全图 `full_dfs(Adj)`**：
   - `dfs(Adj, s, parent, order)` 只探索**从 $s$ 出发有向可达的所有顶点**，构造一棵以 $s$ 为根的 **DFS 树**；如果图不连通，或有向图中存在“只有边指出来、没有边从 $s$ 指进去”的节点，单次 `dfs` 会漏掉它们。
   - `full_dfs(Adj)` 外层枚举全图每个顶点 $v \in V$：只要 `parent[v] is None`，就令 `parent[v] = v` 作为新树根并启动 `dfs(Adj, v, parent, order)`，最终遍历全图并生成一棵 **DFS 森林（DFS Forest）**。
2. **发现时间 `d[u]` 与完成时间 `f[u]`（1 到 $2\lvert V \rvert$ 的逻辑时钟）**：
   - 刚进入 `dfs(u)` 时记录**发现时间** $d[u]$（此时将 $u$ 染为 **灰色 GRAY**：已发现但尚未退出递归栈）；
   - 当 `Adj[u]` 的全部邻居都递归处理完毕、准备退出 `dfs(u)` 并执行 `order.append(u)` 时，记录**完成时间** $f[u]$（此时将 $u$ 染为 **黑色 BLACK**：已彻底回溯完成）。未进入前为 **白色 WHITE**。显然总有 $1 \le d[u] < f[u] \le 2\lvert V \rvert$。
3. **括号定理（Parenthesis Theorem / 区间嵌套性质）**：
   由于 DFS 严格使用 LIFO 调用栈，函数调用的进入与退出就像合法匹配的括号 `(` 与 `)`。对任意两个不同顶点 $u \ne v$，它们的活跃时间区间 $[d[u], f[u]]$ 与 $[d[v], f[v]]$ 只存在以下三种关系之一（**绝不会部分交叉重叠**）：
   - **完全不相交**：$f[u] < d[v]$ 或 $f[v] < d[u]$，说明 $u$ 和 $v$ 在 DFS 森林中互不为祖先后代；
   - $[d[v], f[v]] \subsetneq [d[u], f[u]]$，当且仅当 $u$ **是 $v$ 在 DFS 树中的真祖先**（$u$ 先入栈、$v$ 在 $u$ 活跃期间被发现，故 $v$ 必先于 $u$ 退栈）；
   - $[d[u], f[u]] \subsetneq [d[v], f[v]]$，当且仅当 $v$ **是 $u$ 在 DFS 树中的真祖先**。
4. **DFS 森林的四类边分类（Edge Classification）**：
   在执行 `dfs(u)` 期间遍历边 $(u, v) \in E$（此时 $u$ 处于 **GRAY** 状态）时，依据终点 $v$ 当下的颜色与区间嵌套关系，可将有向图的每条边唯一分为四类：
   - **树边（Tree Edge）**：探索 $(u, v)$ 时 $v$ 为 **WHITE**（`parent[v] is None`），从而由 $u$ 首次发现 $v$，$(u, v)$ 成为 DFS 森林的树边；满足 $d[u] < d[v] < f[v] < f[u]$。
   - **回边 / 后向边（Back Edge）**：探索 $(u, v)$ 时 $v$ 为 **GRAY**（仍在当前递归栈上），即 $v$ 是 $u$ 在 DFS 树中的祖先（包含自环 $(u, u)$）；满足 $d[v] \le d[u] < f[u] \le f[v]$。
   - **前向边（Forward Edge）**：探索 $(u, v)$ 时 $v$ 已为 **BLACK**，且 $v$ 是 $u$ 的真后代（即 $v$ 通过 $u$ 的另一条早先分支被发现并已完成，但不是经当前 $(u, v)$ 直接发现）；满足 $d[u] < d[v] < f[v] < f[u]$。
   - **交叉边（Cross Edge）**：探索 $(u, v)$ 时 $v$ 已为 **BLACK**，且 $u, v$ 互不为祖先后代（$v$ 所在子树在 $u$ 发现前或 $u$ 当前分支前已完全退栈）；满足 $f[v] < d[u]$（从而区间 $[d[v], f[v]]$ 严格位于 $[d[u], f[u]]$ 左侧）。

> **【小定理完整证明】无向图 DFS 中，每条边（按首次被探索时的方向分类）只能是树边（Tree Edge）或回边（Back Edge），绝无前向边与交叉边！**
>
> **证明**：设 $\{u, v\}$ 为无向图 $G$ 的任意一条边（不含重边）。在 `full_dfs` 执行中，不失一般性设 $u$ 比 $v$ 更早被发现，即 $d[u] < d[v]$。
> 1. 因为 $u$ 的邻接表 `Adj[u]` 包含 $v$，且 $u$ 在活跃区间 $[d[u], f[u]]$ 结束前必须扫描完 `Adj[u]` 中的每一条边，所以在时刻 $f[u]$ 之前，顶点 $v$ 必定已被发现（否则 $u$ 扫描到 $(u, v)$ 时会直接发现 $v$）。结合 $d[u] < d[v]$ 及括号定理（区间不能部分交叠），必有 $[d[v], f[v]] \subsetneq [d[u], f[u]]$，即 $v$ 是 $u$ 的真后代——这已经**直接排除了交叉边**（交叉边要求两区间不相交）！
> 2. 现在考察无向边 $\{u, v\}$ **首次**被 DFS 探索的时刻：
>    - 若是在 $u$ 扫描 `Adj[u]` 时首次碰到该边：因为 $d[u] < d[v]$，且此前没人探索过 $\{u, v\}$，倘若 $v$ 在此刻之前已被别条路径发现并进入其递归，那么在 $v$ 完成（退栈）前 $v$ 必定已经扫描过 `Adj[v]` 中的 $u$（此时 $\{u, v\}$ 早已被从 $v \to u$ 方向探索过了，矛盾！）。因此当 $u$ 首次碰到 $v$ 时，$v$ 只可能尚未被发现（**WHITE**）——此时 $(u, v)$ 是 **树边**！
>    - 否则，是在 $v$ 处于活跃期（**GRAY**）扫描 `Adj[v]` 时首次碰到该边 $(v, u)$：由于 $d[u] < d[v] < f[v] < f[u]$，此刻 $u$ 正处于 **GRAY**（未退栈），故 $(v, u)$ 是 **回边**！（注：稍后退栈回到 $u$ 再扫 `Adj[u]` 时看到的 $(u, v)$ 只是同一条无向边 $\{u, v\}$ 的反向重复存储，不是独立新边。）$\blacksquare$

#### 3. 零跳步核心证明：判环定理与拓扑排序定理

**定理 1（有向图判环定理 / Cycle Detection Theorem）**：  
有向图 $G = (V, E)$ 包含至少一个有向环，**当且仅当**对 $G$ 执行 `full_dfs(Adj)` 时至少遇到一条**回边（Back Edge）**。

**零跳步双向证明**：
- **充分性（$\Leftarrow$：遇到回边 $\implies$ 必有有向环）**：  
  假设 DFS 在顶点 $u$（GRAY）扫描出边 $(u, v)$ 时，发现终点 $v$ 也处于 GRAY 状态。由 GRAY 状态的定义，$v$ 正在当前的递归调用栈上，也就是说存在一系列当前活跃的栈帧顶点 $v = w_0, w_1, \dots, w_k = u$（$k \ge 0$），满足对每个 $1 \le i \le k$ 均有 `parent[w_i] = w_{i-1}`，从而 $(w_{i-1}, w_i) \in E$ 都是树边。将这些树边与当前回边 $(u, v)$ 拼接，即构成一条合法的有向环：
  $$v = w_0 \to w_1 \to \dots \to w_k = u \to v$$
  （当 $u = v$ 即 $k=0$ 时，就是单点自环 $v \to v$。）$\checkmark$
- **必要性（$\Rightarrow$：存在有向环 $\implies$ 必遇到回边）**：  
  > *证明思路预热*：为什么不能随便挑环上的任意一个点去推“必撞回边”？若随便挑环上较晚才被发现的顶点，它的前驱可能早已退栈变成 BLACK，从而只触发前向边或交叉边。破局关键在于锁定环上**最先被 DFS 发现**的顶点 $c_0$——因为 $c_0$ 最早压入调用栈且栈帧活到最后，只要能证明环上其余所有点都在 $c_0$ 退栈前被发现，绕回 $c_0$ 的那条边就必定撞在仍是 GRAY 的 $c_0$ 上！

  假设 $G$ 中存在有向环 $C = \langle c_0, c_1, \dots, c_{m-1}, c_0 \rangle$（其中 $(c_{j}, c_{(j+1)\bmod m}) \in E$，$m \ge 1$）。在 `full_dfs` 整场运行过程中，考虑环 $C$ 上**第一个被发现**的顶点，重编号将其记为 $c_0$（即对一切 $0 \le j < m$ 均有 $d[c_0] \le d[c_j]$）。  
  我们用反证法证明：**环 $C$ 上的所有顶点（特别是前驱 $c_{m-1}$）必定都在 $c_0$ 完成（退栈）之前被发现，即 $d[c_j] \le f[c_0]$ 对一切 $j$ 成立**。  
  - 假若不然，存在环上某个顶点在时刻 $f[c_0]$ 仍未被发现（仍为 WHITE）。因为起点 $c_0$ 已在 $d[c_0] < f[c_0]$ 时被发现，沿着环 $c_0 \to c_1 \to \dots \to c_{m-1}$ 走，必存在最小的下标 $i \in \{1, \dots, m-1\}$，使得 $c_{i-1}$ 在时刻 $f[c_0]$ 之前已被发现，而 $c_i$ 在时刻 $f[c_0]$ 仍为 WHITE。
  - 因为 $c_{i-1}$ 是在 $c_0$ 被发现之后（且在 $f[c_0]$ 之前）被发现的，即 $d[c_0] < d[c_{i-1}] < f[c_0]$，由括号定理，区间 $[d[c_{i-1}], f[c_{i-1}]]$ 必定严格嵌套在 $[d[c_0], f[c_0]]$ 内部，从而 $f[c_{i-1}] < f[c_0]$！
  - 这意味着 $c_{i-1}$ 必须在时刻 $f[c_0]$ 之前完成并退栈，在此之前 $c_{i-1}$ 必定已经扫描过邻接表 `Adj[c_{i-1}]` 中的边 $(c_{i-1}, c_i)$。然而扫描该边时 $c_i$ 尚为 WHITE（因为直到 $f[c_0]$ 时 $c_i$ 都还是 WHITE），DFS 必然立即递归发现 $c_i$，导出 $d[c_i] < f[c_{i-1}] < f[c_0]$，矛盾！
  - 由此证得：环上最后一个点 $u = c_{m-1}$ 在 $c_0$ 活跃期间被发现（若 $m=1$ 则 $u=c_0$）。再次由括号定理，$u$ 的完成时间满足 $f[u] \le f[c_0]$（$m > 1$ 时严格小于）。于是当 $u$ 处于 GRAY 状态扫描边 $(u, c_0)$ 时，$c_0$ 尚未退栈（仍在 $[d[c_0], f[c_0]]$ 内，即仍为 GRAY）！因此 $(u, c_0)$ 必被判定为**回边**。$\blacksquare$

---

**定理 2（拓扑排序定理 / Topological Sort Theorem）**：  
设**拓扑排序（Topological Order）** 为顶点集 $V$ 的一个线性排列 $f: V \to \{1, \dots, \lvert V \rvert\}$，满足对每条有向边 $(u, v) \in E$ 均有 $f(u) < f(v)$（即每条边都从左指向右）。则对任意有向无环图（DAG）$G = (V, E)$，运行 `full_dfs(Adj)` 所得完成序列 `order` 的**严格逆序 `order[::-1]`** 就是一个合法的拓扑排序。

**零跳步证明**：  
我们需要证明：对图中**任意**一条有向边 $(u, v) \in E$，在 `full_dfs` 中均有 $f[v] < f[u]$（从而在按完成时间升序追加的 `order` 中 $v$ 排在 $u$ 前面，取逆序 `order[::-1]` 后 $u$ 严格排在 $v$ 前面）。  
考察在 `dfs(u)` 执行期间（此时 $u$ 处于 **GRAY** 状态）扫描边 $(u, v)$ 的那一瞬间，终点 $v$ 处于三种可能颜色之一：
1. $v$ **为 WHITE（尚未访问）**：DFS 立即从 $u$ 递归进入 $v$，使 $(u, v)$ 成为树边；$v$ 的调用栈帧压在 $u$ 之上，必先于 $u$ 退栈，故 $f[v] < f[u]$。
2. $v$ **为 BLACK（已经彻底完成）**：此时 $v$ 的完成时间 $f[v]$ 早已发生在“当前时刻”之前，而 $u$ 尚未完成（当前时刻 $< f[u]$），故 $f[v] < f[u]$。
3. $v$ **为 GRAY（仍在递归栈上）**：按定义 $(u, v)$ 是一条**回边**。由定理 1，这将推出 $G$ 存在有向环，与已知前提“$G$ 是 DAG”直接矛盾！故情况 3 绝不可能发生。

综上所述，对任意 $(u, v) \in E$ 恒有 $f[v] < f[u]$。因此将顶点按完成时间从大到小排列（`order[::-1]`），必使每条有向边的起点严格位于终点之前。$\blacksquare$

#### 4. Python 3 标准模板与精准复杂度分析

下面给出三套工业/面试高频模板，均经过边界检查：

1. **模板 A：MIT 6.006 原汁 `dfs` 与 `full_dfs`（用于可达性、路径重构与拓扑序）**

```python
def dfs(Adj, s, parent=None, order=None):
    """Run DFS from source s; returns (parent_pointers, finishing_order)."""
    if parent is None:
        parent = [None for _ in Adj]
        parent[s] = s
    if order is None:
        order = []
    for v in Adj[s]:
        if parent[v] is None:
            parent[v] = s
            dfs(Adj, v, parent, order)
    order.append(s)  # Record finishing order (post-order)
    return parent, order


def full_dfs(Adj):
    """Run DFS across all components; returns (parent_pointers, finishing_order)."""
    parent = [None for _ in Adj]
    order = []
    for v in range(len(Adj)):
        if parent[v] is None:
            parent[v] = v
            dfs(Adj, v, parent, order)
    return parent, order
```

2. **模板 B：三色 DFS 判环 + 环重构 + 拓扑排序（0=WHITE, 1=GRAY, 2=BLACK）**

   > **为什么不能只用两态 `visited` 布尔数组判有向图环？** 考虑最简单的菱形有向无环图 $0 \to 1 \to 2$ 且 $0 \to 2$：DFS 先沿 $0 \to 1 \to 2$ 访问并回溯标完 $2$；回到 $0$ 再扫描 $0 \to 2$ 时，虽然 $2$ 已在 `visited` 中，但它只是一条无害的**前向边**！因此必须用三色区分“**仍在当前递归栈上（`1` / GRAY）**”与“**早已安全退栈（`2` / BLACK）**”。

```python
def topo_or_cycle_dfs(Adj):
    """Check if directed graph Adj is a DAG.

    Returns:
        (True, topo_order) if Adj is a DAG,
        (False, cycle_nodes) with a concrete directed cycle [v, ..., u, v] otherwise.
    """
    n = len(Adj)
    state = [0] * n          # 0: unvisited (WHITE), 1: visiting (GRAY), 2: visited (BLACK)
    parent = [None] * n
    order = []

    def visit(u):
        state[u] = 1
        for v in Adj[u]:
            if state[v] == 1:  # Back edge (u, v) -> cycle detected!
                cycle = [v]
                cur = u
                while cur != v:
                    cycle.append(cur)
                    cur = parent[cur]
                cycle.append(v)  # Closes cycle (handles both general cycle and self-loop [v, v])
                cycle.reverse()
                return cycle
            if state[v] == 0:
                parent[v] = u
                res = visit(v)
                if res is not None:
                    return res
        state[u] = 2
        order.append(u)
        return None

    for s in range(n):
        if state[s] == 0:
            parent[s] = s
            cycle = visit(s)
            if cycle is not None:
                return False, cycle

    order.reverse()
    return True, order
```

3. **模板 C：Kahn 入度拓扑排序（BFS 迭代替代方案，防深递归栈溢出，LeetCode 207/210 首选）**

```python
from collections import deque


def kahn_topological_sort(n, edges):
    """Iterative topological sort via in-degree peeling.

    Args:
        n: Number of vertices 0..n-1.
        edges: Iterable of directed edges (u, v) meaning u must precede v.
    Returns:
        topo list if DAG (len(topo) == n), else [] when a cycle exists.
    """
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1

    q = deque(i for i in range(n) if indeg[i] == 0)
    topo = []
    while q:
        u = q.popleft()
        topo.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)

    return topo if len(topo) == n else []
```

- **复杂度精准拆解（`full_dfs`、`topo_or_cycle_dfs` 与 `kahn_topological_sort` 完全同阶）**：
  - **时间复杂度**：初始化数组 $O(\lvert V \rvert)$；每个顶点仅在从 `WHITE` 变 `GRAY` 时被展开一次（在 Kahn 中仅入队出队一次），故每个点的邻接表 `Adj[u]` 至多被完整扫描一次，累计扫边次数为 $\sum_{u \in V} \deg^+(u) = \lvert E \rvert$（无向图 $2\lvert E \rvert$）。总时间严格为 **$O(\lvert V \rvert + \lvert E \rvert)$**。
  - **空间复杂度**：`parent` / `state` / `order` / `indeg` 及递归调用栈（最坏链状图深度 $\lvert V \rvert$）均为 **$O(\lvert V \rvert)$** 额外辅助空间（含存图则 $O(\lvert V \rvert + \lvert E \rvert)$）。
  - **Python 工程提示**：Python 默认递归栈深度上限为 $1000$；处理链长超过千级的图时，若用递归 DFS 需 `sys.setrecursionlimit`，或优先改用迭代式 **Kahn 算法**（或显式栈模拟 DFS）。

#### 5. Recitation 10 母题与 LeetCode `207`、`210` 建模实战

- **MIT 6.006 Recitation 10 经典母题（学生社团毕业典礼排队）**：
  > 某校校长想在毕业典礼按顺序给全校学生颁发文凭：只要在任意学生社团里学生 $a$ 监管学生 $b$（例如总编监管全报社、美食编辑监管美食记者），$a$ 就必须排在 $b$ 前面领文凭；否则请向校长证明不存在这样的合法顺序。
  - **建图建模**：每个学生建一个顶点；每当出现“$a$ 监管 $b$”，连一条有向边 $a \to b$。
  - **求解与证明**：运行 `topo_or_cycle_dfs(Adj)`。若无回边，返回 `order[::-1]` 即是满足一切监管偏序的颁奖队形；若撞见回边，用 `parent` 指针回溯输出环 $s_1 \to s_2 \to \dots \to s_1$——这就是给校长的铁证（无论怎么排，环上相邻两人总有一人违背监管先后要求）。时间 $O(\lvert V \rvert + \lvert E \rvert)$。
- **LeetCode `207`（课程表）与 `210`（课程表 II）精准映射**：
  - **读题最易翻车点（边方向！）**：题目给 `prerequisites[i] = [a, b]`，含义是**想学课程 `a` 必须先修完课程 `b`**。因此先修顺序的因果有向边是 **`b -> a`**（千万别反写成 `a -> b`！在 `207` 里反转图依然等价于判环，但在 `210` 里反写会把整个先修拓扑序彻底颠倒）。
  - **`207` 课程表**：给定 `numCourses` 与 `prerequisites`，本质就是判断有向图是否为 DAG。调用 `kahn_topological_sort(numCourses, [(b, a) for a, b in prerequisites])`，判断 `len(topo) == numCourses` 即可（或三色 DFS 无回边返回 `True`）。
  - **`210` 课程表 II**：在 `207` 基础上要求返回合法修课顺序；直接返回 `kahn_topological_sort(...)`（或 `topo_or_cycle_dfs` 的 `order`）。之所以 Kahn 算法能在 `len(topo) < n` 时抓出环，是因为**环上的每个节点入度至少为 $1$（各自被环内前驱顶住），永远降不到 $0$ 无法入队**。

> [!TIP]
> **首读停步线（First-Read Checkpoint｜对齐 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 2 周）**：如果你正按阶段一第 2 周节奏推进，在吃透 **L9–L10**（四类边分类、三色判环、DFS 完成逆序 vs Kahn 拓扑排序）并独立写对 LeetCode **`207`（课程表）** 与 **`210`（课程表 II）** 后，即可先在此停步稳固，把下面 **2.2 节（L11 带权最短路与 DAG 松弛）** 留作第 3 周切入 Bellman-Ford 前的开篇！

---

### 2.2 `[QR 高频重点]` L11 & R11 带权最短路、通用松弛框架与 DAG Relaxation

#### 1. 直觉：为什么无权 BFS 在带权图上彻底失效？
考虑一个极简的 3 点有向带权图：$V = \{s, a, t\}$，边为：
- $s \to t$，权重 $w(s, t) = 10$；
- $s \to a$，权重 $w(s, a) = 1$；
- $a \to t$，权重 $w(a, t) = 1$。

无权 BFS 会认为 $t$ 就在第 $1$ 层（边数 $1$），给出“距离 $10$”；然而经由 $a$ 的两跳路径 $s \to a \to t$ 总权重仅为 $1 + 1 = 2 < 10$！
- **为什么不能用 L9 讲的“拆边法（把权 $w$ 拆成 $w$ 条权 $1$ 的边）”解决？** 一方面，实际权重可能是小数/实数，甚至是**负数**；另一方面，即使全为正整数，若边权高达 $10^9$，拆边会把图规模膨胀成伪多项式的 $O(W\lvert E \rvert)$，瞬间内存与时间双双爆炸。

#### 2. 严格数学定义：$w: E \to \mathbb{R}$、$\delta(s, v)$（含 $\pm\infty$）与最短路树

设带权有向图 $G = (V, E, w)$，边权函数 $w: E \to \mathbb{R}$ 为任意实数（**可正、可零、可负**）。一条路径 $p = \langle v_0, v_1, \dots, v_k \rangle$（允许重复顶点；若顶点互不重复则为简单路径）的权重定义为各边权重之和：
$$w(p) = \sum_{i=1}^k w(v_{i-1}, v_i)$$
从源点 $s$ 到终点 $v$ 的**最短路径权重（Shortest-Path Weight）** 定义为所有路径权重的下确界（Infimum）：
$$\delta(s, v) = \begin{cases} \inf \{ w(p) \mid p: s \leadsto v \}, & \text{若 } v \text{ 从 } s \text{ 可达} \\ +\infty, & \text{若从 } s \text{ 不可达 } v \end{cases}$$
需要严格区分 $\delta(s, v)$ 的三种取值情形：
1. **不可达**：$\delta(s, v) = +\infty$；
2. **受负权环污染（$-\infty$）**：若存在某条可达路径 $s \leadsto u \leadsto v$，且 $u$ 位于一个总权严格小于 $0$ 的有向环 $C$（即 $w(C) < 0$，称为**负权环 Negative-Weight Cycle**）上，那么我们可以从 $s$ 走到 $u$、在环 $C$ 上绕转任意 $k$ 圈后再去 $v$，路径权 $w(p) + k \cdot w(C) \xrightarrow{k \to \infty} -\infty$，故 $\delta(s, v) = -\infty$（不存在实现最小权的有限路径）；
3. **良好定义的有限最短路**：若所有从 $s$ 可达且能走到 $v$ 的环都满足 $w(C) \ge 0$，则必存在一条**简单路径**（边数 $\le \lvert V \rvert - 1$）达到 $\delta(s, v)$（因为任何路径上多余的非负权环都可以剪掉而不增大总权！）。当全图对 $s$ 可达顶点均无负权环时，由各点最优前驱 `parent[v]` 构成一棵**最短路径树（Shortest-Path Tree）**。

#### 3. 零跳步核心证明：最优子结构、三角不等式、通用松弛与 DAG Relaxation

**引理 1（最优子结构引理 / Optimal Substructure Lemma）**：  
设 $p = \langle v_0, v_1, \dots, v_k \rangle$ 是从 $v_0$ 到 $v_k$ 的一条最短路径（隐含 $\delta(v_0, v_k)$ 有限）。则对任意 $0 \le i \le j \le k$，子路径 $p_{ij} = \langle v_i, v_{i+1}, \dots, v_j \rangle$ 必是从 $v_i$ 到 $v_j$ 的一条最短路径，即 $w(p_{ij}) = \delta(v_i, v_j)$。

**零跳步证明（剪切-粘贴反证法）**：  
把路径 $p$ 拆为三段：$p_{0i}$（$v_0 \leadsto v_i$）、$p_{ij}$（$v_i \leadsto v_j$）与 $p_{jk}$（$v_j \leadsto v_k$），则：
$$\delta(v_0, v_k) = w(p) = w(p_{0i}) + w(p_{ij}) + w(p_{jk})$$
假设存在另一条路径（或走法）$p'_{ij}: v_i \leadsto v_j$ 满足 $w(p'_{ij}) < w(p_{ij})$（包含 $\delta(v_i, v_j) = -\infty$ 时可取任意小 $w(p'_{ij})$ 的情形）。将 $p_{ij}$ 剪切替换为 $p'_{ij}$，得到从 $v_0$ 到 $v_k$ 的新路径 $p' = p_{0i} \cdot p'_{ij} \cdot p_{jk}$，其总权为：
$$w(p') = w(p_{0i}) + w(p'_{ij}) + w(p_{jk}) < w(p_{0i}) + w(p_{ij}) + w(p_{jk}) = w(p) = \delta(v_0, v_k)$$
这与 $\delta(v_0, v_k)$ 是从 $v_0$ 到 $v_k$ 的下确界矛盾！因此 $w(p_{ij}) = \delta(v_i, v_j)$。$\blacksquare$

---

**引理 2（三角不等式 / Triangle Inequality）**：  
对任意源点 $s \in V$ 与任意有向边 $(u, v) \in E$，恒有：
$$\delta(s, v) \le \delta(s, u) + w(u, v)$$

**证明**：分三种情形核验（约定 $+\infty + c = +\infty$，$-\infty + c = -\infty$ 对任意实数 $c \in \mathbb{R}$）：
- 若 $\delta(s, u) = +\infty$，不等式右边为 $+\infty$，显然 $\delta(s, v) \le +\infty$ 成立；
- 若 $\delta(s, u) = -\infty$，即存在负权环使 $s \leadsto u$ 权和任意小，接着走边 $(u, v)$ 即可使 $s \leadsto v$ 权和也任意小，故 $\delta(s, v) = -\infty$，不等式两边均为 $-\infty$ 成立；
- 若 $\delta(s, u)$ 有限，则存在最短路径 $p: s \leadsto u$ 满足 $w(p) = \delta(s, u)$。拼接边 $(u, v)$ 得到从 $s$ 到 $v$ 的路径 $p' = p \cdot (u, v)$，由下确界定义必有 $\delta(s, v) \le w(p') = \delta(s, u) + w(u, v)$。$\blacksquare$

---

**通用松弛框架（Generic Relaxation Framework）**：  
几乎所有单源最短路算法（DAG Relaxation、Bellman-Ford、Dijkstra）都在维护一张上界估计表 $d[v]$ 与前驱表 `parent[v]`：
- **初始化**：$d[s] = 0$；$\forall v \ne s,\ d[v] = +\infty$；`parent[s] = s`（或 `None`），$\forall v \ne s,\ \text{parent}[v] = \text{None}$。
- **边松弛原语 `try_to_relax(Adj, w, d, parent, u, v)`**：检查经由 $u$ 再走 $(u, v)$ 是否能严格压低当前估计 $d[v]$：
  $$\text{if } d[v] > d[u] + w(u, v): \quad d[v] \leftarrow d[u] + w(u, v),\quad \text{parent}[v] \leftarrow u$$

**定理 3（上界性质 / Upper-Bound Property）**：  
在初始化后，无论以**任何顺序**执行任意次 `try_to_relax`，对一切 $v \in V$ 始终保持不变式 **$d[v] \ge \delta(s, v)$**；并且一旦某时刻达到 $d[v] = \delta(s, v)$，此后 $d[v]$ 永远不再改变。

**零跳步归纳证明**：  
对松弛操作执行的次数 $t \ge 0$ 施归纳法：
- **基础步骤（$t = 0$）**：初始化后，对 $v \ne s$ 有 $d[v] = +\infty \ge \delta(s, v)$；对 $v = s$，因空路径长度为 $0$，必有 $\delta(s, s) \le 0 = d[s]$（无负权环时取等）。不变式成立。
- **归纳步骤**：假设前 $t-1$ 次松弛后对全图均有 $d[v] \ge \delta(s, v)$。设第 $t$ 次松弛边 $(u, v)$ 触发了修改，使 $d[v]$ 更新为 $d_{\text{new}}[v] = d[u] + w(u, v)$。由归纳假设 $d[u] \ge \delta(s, u)$，再结合三角不等式（引理 2），立即得到：
  $$d_{\text{new}}[v] = d[u] + w(u, v) \ge \delta(s, u) + w(u, v) \ge \delta(s, v)$$
  不变式得以保持！最后，由于 `try_to_relax` 仅在 $d_{\text{new}}[v] < d_{\text{old}}[v]$ 时修改（**单调非增**），又永远不能低于 $\delta(s, v)$，所以一旦某刻 $d[v] = \delta(s, v)$，往后任何时候都不可能再被严格减小，即永远锁死在 $\delta(s, v)$。$\blacksquare$

---

**定理 4（收敛性质 / Convergence Property）**：  
设 $s \leadsto u \to v$ 是从 $s$ 到 $v$ 的一条最短路径（$\delta(s, v)$ 有限）。如果在调用 `try_to_relax(Adj, w, d, parent, u, v)` 的那一瞬间**之前**已有 $d[u] = \delta(s, u)$，则调用之后（且在此后永远）必有 **$d[v] = \delta(s, v)$**。

**零跳步证明**：  
由最优子结构引理（引理 1），该最短路径的前缀子路径 $s \leadsto u$ 必为 $s$ 到 $u$ 的最短路径，故总权满足：
$$\delta(s, v) = \delta(s, u) + w(u, v)$$
在调用 `try_to_relax(..., u, v)` 前已知 $d[u] = \delta(s, u)$，因此候选路径估计值为 $d[u] + w(u, v) = \delta(s, u) + w(u, v) = \delta(s, v)$。
- 若松弛前 $d[v] > \delta(s, v)$，则 `if` 条件 $d[v] > d[u] + w(u, v)$ 触发，直接赋值 $d[v] \leftarrow \delta(s, v)$；
- 若松弛前已有 $d[v] \le \delta(s, v)$，结合定理 3（上界性质 $d[v] \ge \delta(s, v)$），说明松弛前就已经是 $d[v] = \delta(s, v)$。  
再由定理 3 的锁定结论，此后 $d[v]$ 永远保持 $\delta(s, v)$。$\blacksquare$

> **推论（路径松弛引理 / Path-Relaxation Property——通往 L12 Bellman-Ford 的关键桥梁）**：若 $p = \langle v_0, v_1, \dots, v_k \rangle$ 是 $s = v_0$ 到 $v_k$ 的最短路径，且在算法执行的所有松弛操作序列中，**按顺序**包含了子序列 $(v_0, v_1), (v_1, v_2), \dots, (v_{k-1}, v_k)$（中间允许夹杂其他任意边的松弛！），则最终必有 $d[v_k] = \delta(s, v_k)$。  
> *为什么先学这个推论？* 在下面无环图（DAG）中我们能按拓扑序一趟走完这条子序列；而到下周 **L12 Bellman-Ford** 面对**带环一般图**时，由于拓扑序不复存在，正是靠“每轮扫全图所有边、重复 $\lvert V \rvert - 1$ 轮”去强制覆盖任何简单最短路上的边子序列！

---

> **【证明前热身】极小 3 点 DAG 上的拓扑松弛直觉**  
> 考察拓扑序为 $(s, u, v)$ 的 3 点 DAG，边为 $s \to v\ (w=5)$、$s \to u\ (w=2)$、$u \to v\ (w=1)$。按拓扑序依次松弛每个点的全部出边，先问自己三个问题：  
> 1. 处理完 $s$ 后我们已得到 $d[v] = 5$，为什么此时还不能拍板定案？  
> 2. 接着按拓扑序处理完 $u$ 后，边 $(u, v)$ 把 $d[v]$ 压低为 $3$；轮到处理 $v$ 时，凭什么确信后面**再也不可能有别的前驱把 $d[v]$ 改得更小**？  
> 3. 再往深追一步：轮到 $v$ 时虽然所有指向 $v$ 的入边都已经松弛过一轮了——但凭什么保证当初松弛边 $(u, v)$ 的那一刻，**起点 $u$ 自己的 $d[u]$ 已经定死等于 $\delta(s, u)$、不会后续再变小**？

**定理 5（DAG 松弛算法正确性与线性复杂度 / DAG Relaxation）**：  
若 $G = (V, E, w)$ 是有向无环图（DAG），先求其拓扑排序 $u_0, u_1, \dots, u_{n-1}$，再按此拓扑序逐个取出顶点 $u_i$，对 `Adj[u_i]` 中的每条出边 $(u_i, v)$ 调用一次 `try_to_relax`：
1. 算法结束后，对全图所有顶点 $v \in V$ 均有 $d[v] = \delta(s, v)$；
2. 总时间复杂度为 **$O(\lvert V \rvert + \lvert E \rvert)$**，额外空间为 **$O(\lvert V \rvert)$**；
3. 算法天然允许**负权边**（$w(u, v) < 0$）；且在 DAG 中把全部边权取反为 $w'(u, v) = -w(u, v)$ 再求最短路，等价于求出原图中的**单源最长路**（**提示：先看题目是否允许重复顶点，再判断取反后的最短路能用什么算法求。DAG 上没有环，可以直接按拓扑序松弛。**）。

**零跳步证明（对拓扑序施强归纳法 + 最后一条入边）**：  
- **无负权环与不可达点处理**：DAG 没有任何有向环，自然不存在负权环，故每个从 $s$ 可达的顶点 $v$ 都有良好定义的有限最短路 $\delta(s, v)$。对于从 $s$ **不可达**的顶点 $v$，初始化赋予 $d[v] = +\infty = \delta(s, v)$；结合上界性质（定理 3：$d[v] \ge \delta(s, v) = +\infty$），无论怎么松弛，$d[v]$ 始终锁定为 $+\infty$（事实上后文代码只对从 $s$ 可达的子图按拓扑序运行，不可达点根本不会被访问）。
- **对拓扑序下标 $i = 0, 1, \dots, n-1$ 施强归纳法（Strong Induction）**：  
  我们要证归纳不变式：**当外层循环即将处理顶点 $v = u_i$ 时（在展开 $v$ 的出边之前），必已满足** $d[v] = \delta(s, v)$（且由上界性质，此后 $d[v]$ 永久锁定不变）。
  - **基础与 $s$ 之前的点**：在拓扑序中严格排在 $s$ 之前的所有顶点均不可能从 $s$ 可达（否则存在 $s \leadsto u_j$ 就会迫使 $s$ 排在 $u_j$ 之前），故它们全程保持 $d = +\infty = \delta$。当循环走到 $v = s$ 时，初始化赋予 $d[s] = 0$；又因 DAG 无环，从 $s$ 到 $s$ 的唯一路径是空路径 $0$，即 $\delta(s, s) = 0$，于是 $d[s] = \delta(s, s) = 0$ 成立。
  - **强归纳步骤（考察排在 $s$ 之后的任意可达点 $v = u_i$）**：假设对拓扑序中所有下标严格小于 $i$ 的顶点 $x$，在轮到处理 $x$ 那一刻均已满足 $d[x] = \delta(s, x)$。因为 $v$ 从 $s$ 可达且 $v \ne s$，必存在至少一条从 $s$ 到 $v$ 的最短路径；固定其中一条，盯住它进入 $v$ 的**最后一条边** $(u^*, v) \in E$（路径形如 $s \leadsto u^* \to v$）：
    1. 由拓扑排序定义，存在有向边 $(u^*, v)$ 意味着 $u^*$ 在拓扑序中的下标**严格小于** $i$（且 $u^*$ 也从 $s$ 可达）；
    2. 由强归纳假设，当外层循环此前处理到 $u^*$ 那一刻，已有 $d[u^*] = \delta(s, u^*)$（由上界性质一直保持）；
    3. 紧接着在处理 $u^*$ 的循环体内，算法遍历了 `Adj[u^*]` 的所有出边，必然对 $(u^*, v)$ 调用了 `try_to_relax`；
    4. 由收敛性质（定理 4），这次松弛直接保证 $d[v] = \delta(s, v)$ 并从此永久保持（由上界性质锁死）。而这一步发生在处理 $u^*$ 时——严格早于轮到处理 $v$ 的时刻！因此当外层循环走进 $v = u_i$ 时，必已满足 $d[v] = \delta(s, v)$。  
  （上述结论也可与前文的**路径松弛推论**互证：沿任何最短路径 $p$ 上的所有边按拓扑序天然形成严格递增时间子序列，从而单趟全图松弛即收敛。）
- **关于负权边与取反求最长路**：上述强归纳、收敛性质与三角不等式对任意 $w: E \to \mathbb{R}$ 一视同仁，全程未曾假定 $w \ge 0$。若将每条边权改为 $w'(u, v) = -w(u, v)$，恒等式 $w'(p) = -w(p)$ 在**所有**图上均代数成立，但能否用最短路算法求出“最长路”要分两步看：(a) **若允许重复顶点（walk）**：只要不存在满足 $s \leadsto C \leadsto v$ 的原图正权环 $C$（取反后成负权环令 $\delta_{w'}(s, v) = -\infty$），取反最短路依然有良好定义——例如在**全部原边权** $w \le 0$ 的有环图上（如 Week 8 `LC 1514` 概率边取 $-\ln p_e$），取反后 $w' \ge 0$ 甚至可直接跑 Dijkstra；(b) **若要求最长简单路径（不允许重复顶点）**：在带正权环的一般有环图上，最短路算法无法强制不重复绕环（一般图最长简单路径是 NP-Hard 问题）；而在 DAG（或不含任何正权环的图）上，最优解可归约到简单路径，且 DAG 直接按拓扑序单趟松弛即可求得。$\blacksquare$

#### 4. Python 3 标准模板与 Recitation 11 建模工具箱

```python
def try_to_relax(Adj, w, d, parent, u, v):
    """Relax edge (u, v) if going via u strictly improves d[v].
    (Adj parameter kept per MIT 6.006 Lecture 11 signature.)
    """
    if d[v] > d[u] + w(u, v):
        d[v] = d[u] + w(u, v)
        parent[v] = u


def dag_shortest_paths(Adj, w, s):
    """Compute SSSP from s on a DAG in Theta(|V| + |E_s|) <= O(|V| + |E|) time (allows negative weights)."""
    _, order = dfs(Adj, s)       # Visits only vertices reachable from s
    order.reverse()              # Valid topological order of reachable DAG; order[0] == s

    d = [float("inf") for _ in Adj]
    parent = [None for _ in Adj]
    d[s] = 0
    parent[s] = s

    for u in order:
        for v in Adj[u]:
            try_to_relax(Adj, w, d, parent, u, v)

    return d, parent


def reconstruct_path(parent, s, t):
    """Reconstruct path s ~> t from parent pointers; returns [] if unreachable."""
    if parent[t] is None:
        return []
    path = []
    cur = t
    while cur != s:
        path.append(cur)
        cur = parent[cur]
    path.append(s)
    path.reverse()
    return path
```

> **细节追问**：为什么 `dag_shortest_paths` 里只调用单源 `dfs(Adj, s)` 而不是 `full_dfs(Adj)` 也完全正确？它的精确时间复杂度是多少？  
> **解答**：从 $s$ 不可达的顶点既不影响从 $s$ 出发的任何路径，也不应该进入候选（在 Python 浮点里，若不可达点 `d[u] = inf` 遇上极端 `-inf` 边权还可能触发 `inf + (-inf) = nan`）。而 `dfs(Adj, s)` 恰好只收集从 $s$ 可达的子图顶点 $V_s$ 的完成序，且 $s$ 最后一个退出递归栈，反转后必有 `order[0] == s`。  
> - **精确复杂度** $\Theta(\lvert V \rvert + \lvert E_s \rvert)$：注意函数内部共分配了 **3 个长度为 $\lvert V \rvert$ 的数组**（`dfs` 内的 `parent`，以及 `dag_shortest_paths` 内的 `d` 与 `parent`），初始化即耗时 $\Theta(\lvert V \rvert)$；随后的可达子图 DFS 与拓扑松弛耗时 $\Theta(\lvert V_s \rvert + \lvert E_s \rvert)$，故总时间为 **$\Theta(\lvert V \rvert + \lvert E_s \rvert)$**（仍严格优于 `full_dfs` 的 $\Theta(\lvert V \rvert + \lvert E \rvert)$，因为它跳过了所有不可达边 $E \setminus E_s$）。  
> - **自测一问**：*“图里有一百万个孤立顶点、起点没有出边，这个函数能在常数时间 $O(1)$ 内返回吗？”* —— **不能！** 仅构造长度 $\lvert V \rvert$ 的 `parent` 与 `d` 数组就已注定至少花费 $\Theta(\lvert V \rvert)$ 时间。  
> - **DFS 三档复杂度对照（为什么不同代码写法给出的复杂度上界不同？）**：
>   1. **全图遍历 `full_dfs(Adj)`**：$\Theta(\lvert V \rvert + \lvert E \rvert)$（必须访问全图每个顶点与所有邻接表）；
>   2. **数组下标版单源 `dfs(Adj, s)` / `dag_shortest_paths`**：$\Theta(\lvert V \rvert + \lvert E_s \rvert)$（$\Theta(\lvert V \rvert)$ 数组初始化 + 可达边遍历）；
>   3. **稀疏字典/集合版单源 `dfs(Adj, s)`（用 `dict`/`set` 懒初始化 `parent`）**：$\Theta(\lvert V_s \rvert + \lvert E_s \rvert) = \Theta(1 + \lvert E_s \rvert)$——因为 $V_s \setminus \{s\}$ 中每个顶点都由 $E_s$ 中一条 DFS 树边发现，必有 $\lvert V_s \rvert - 1 \le \lvert E_s \rvert$，此时面对一百万个孤立顶点才能真正 $O(1)$ 返回！

- **Recitation 11 经典示例（选课压力 DAG vs 乱序递归灾难）**：
  - **建模**：每门课为一个顶点，若课程 $b$ 是 $a$ 的先修课，连有向边 $b \to a$，权重为学完 $b$ 再修 $a$ 带来的压力值 $w(b, a)$，求从起点课出发到达某高阶课的最小/最大累积压力路径。由于课程先修必然无环，直接跑一次 DAG Relaxation 即可 $O(\lvert V \rvert + \lvert E \rvert)$ 解决。
  - **为什么不按拓扑序松弛会灾变？** Recitation 11 专门剖析过：若不按拓扑序、而是“每当某个点 `d[u]` 被更新就立刻递归再去松弛它的后继”，在特定分层交叉网格 DAG 上，同一个点会被下游重复更新指数次，满足递推 $T(n) = 3 + 2T(n-2) = \Omega(2^{n/2})$！这从反面印证了“**先拓扑排序确定唯一无后效计算次序，再单趟松弛**”的威力。

- **Recitation 建图降维 4 件套（Graph Modeling Toolkit，后续 L12–L14 全程通用）**：
  1. **超级源点（Super-Source $s^*$）**：求“从起点集合 $S_0 \subseteq V$ 中**任意一个**出发”的最短路 $\to$ 新建虚拟点 $s^*$，对每个 $u \in S_0$ 连一条 $0$ 权边 $(s^*, u)$，然后从 $s^*$ 跑单源最短路（只增 $O(\lvert V \rvert)$ 点边）。
  2. **超级汇点（Super-Sink $t^*$）**：求“到达终点集合 $T_0 \subseteq V$ 中**任意一个**”的最短路 $\to$ 新建虚拟点 $t^*$，对每个 $v \in T_0$ 连一条 $0$ 权边 $(v, t^*)$。
  3. **边方向反转（Edge Reversal）**：求“全图所有点 $v \in V$ 到唯一固定终点 $t$”的单终点最短路 $\to$ 把每条有向边 $(u, v)$ 反转为 $(v, u)$（保留原权 $w(u, v)$），跑从 $t$ 出发的单源最短路即可（注意：反转所有边不改变图的无环性，DAG 反转后仍是 DAG）。
  4. **点权转边权 / 拆点（Vertex Weights to Edge Weights）**：若不仅边有权重，经过顶点 $v$ 也有代价 $c(v)$，可把每个点拆为 $v_{\text{in}} \to v_{\text{out}}$ 连边权 $c(v)$（原入边连到 $v_{\text{in}}$，原出边从 $v_{\text{out}}$ 出发）；若只是每经过一条入边固定加一次点权，也可直接合并为新边权 $w'(u, v) = w(u, v) + c(v)$ 并在起点处补加 $c(s)$。

---

## Part 3：高危易错坑与反例 + 一屏速查表 + 合书脱稿自检

### 3.1 高危易错坑与反例清单（5 条）

1. **陷阱一：有向图判环只用二态 `visited`，不区分“在栈上（GRAY）”与“已完成（BLACK）”**
   - **错觉**：写 DFS 时只要碰到 `v in visited`，就立刻 `return True` 判有环。
   - **极小 3 点反例（菱形/三角 DAG）**：顶点 $\{0, 1, 2\}$，有向边 $0 \to 1$、$1 \to 2$、$0 \to 2$。从 $0$ 先走 $0 \to 1 \to 2$，回溯时将 $2$ 和 $1$ 标为已访问；随后回到 $0$ 遍历下一条出边 $0 \to 2$，撞见 $2$ 已经访问过——但这只是一条**前向边**（若加点 $3 \to 2$ 则为交叉边），该图是完完全全的 DAG！只有当 $v$ 仍处于当前递归栈（GRAY）时，才构成有向环。
2. **陷阱二：遇到有环图求最长路时直接无脑把边权取反 $-w$ 当最短路求**
   - **错觉**：既然 DAG 上取反权就能求最长路，那任意带环图把权取反交给最短路算法，一定都能求最长简单路径。
   - **极小 4 点反例**：顶点 $\{s, a, b, t\}$，有向边 $s \to a(1)$、$a \to b(1)$、$b \to a(1)$、$a \to t(1)$。原图存在权和为 $+2$ 的正环 $a \to b \to a$，简单路径最长是 $s \to a \to b$（权 $2$）或 $s \to a \to t$（权 $2$）；一旦全图边权取反成 $-1$，$a \to b \to a$ 立即变成总权 $-2$ 的**负权环**，最短路下确界崩成 $\delta'(s, t) = -\infty$，无法求出最长简单路径（一般有向图求最长简单路径是 NP-Hard 问题；注：只有在无正权环、例如全部原权 $w \le 0$ 转为 $w' \ge 0$ 时，有环图才能通过取反求取合法最长路径）。
3. **陷阱三：只调用单源 `dfs(Adj, 0)` 就以为覆盖了全图判环与拓扑序**
   - **错觉**：从 $0$ 号点跑一次 `dfs(Adj, 0)`，没发现环就安全了，或者直接反转 `order` 当全图拓扑序。
   - **极小 4 点反例**：图包含边 $0 \to 1$ 以及孤立有向环 $2 \to 3 \to 2$（或拓扑依赖边 $2 \to 0$）。单次 `dfs(Adj, 0)` 根本走不到 $2$ 和 $3$，既会漏报环 $2 \to 3 \to 2$，也会在无环时把前置课程 $2$ 完全丢掉！全图判环与全图拓扑排序必须使用 **`full_dfs(Adj)`**。
4. **陷阱四：在 DAG 上按顶点编号而非拓扑序“每条边松弛一次”**
   - **错觉**：既然 DAG 里没有环，按编号 $0, 1, \dots, \lvert V \rvert - 1$ 顺序松弛每个顶点的出边一轮就够了。
   - **极小 4 点反例**：顶点 $\{0, 1, 2, 3\}$，源点 $s=0$，边为 $0 \to 2\ (w=1)$、$2 \to 1\ (w=1)$、$1 \to 3\ (w=1)$、$0 \to 3\ (w=10)$。拓扑序是 $0, 2, 1, 3$。若错误地按编号 $0 \to 1 \to 2 \to 3$ 顺序松弛：
     - 处理 $0$：更新 $d[2] = 1, d[3] = 10$；
     - 处理 $1$：此时 $d[1]$ 仍为 $+\infty$，所以出边 $(1, 3)$ 松弛完全无效，$d[3]$ 依然是 $10$；
     - 处理 $2$：更新 $d[1] = 2$，但后续再也不会回头处理 $1$ 的出边 $(1, 3)$！
     - 最终错算为 $d[3] = 10$，漏掉了真正最短路 $0 \to 2 \to 1 \to 3$（总权 $3$）。
5. **陷阱五：无向图 DFS 判环忘记跳过直接父节点 `parent[u]`**
   - **错觉**：无向图只要在探索邻居 $v$ 时发现 $v$ 已访问，就是遇到回边有环。
   - **极小 2 点反例**：单条无向边 $\{0, 1\}$ 对应邻接表 `Adj[0] = [1]`、`Adj[1] = [0]`。从 $0$ 走到 $1$（`parent[1] = 0`）后，$1$ 扫 `Adj[1]` 必遇到 `0`；如果不判断 `if v != parent[u]`，会把最普通的无向树误判成二元环！

---

### 3.2 一屏速查表（Week 6 核心算法、定理与复杂度）

| 算法 / 定理 | 适用图类与边权前提 | 核心操作与关键不变式 | 时间复杂度 | 空间复杂度 | 常见用途与高频映射 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BFS（L9 衔接）** | 有向/无向，无权（单位边权） | 队列按层 $L_k$ 扩张，首次发现即最短 | $O(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 无权单源最短路 $\delta(s,v)$、LC `994`/`127` |
| **`dfs(Adj, s)`** | 有向/无向，任意权（忽略权重） | 递归栈深挖，记录 `parent` 与单源完成序 | $\Theta(\lvert V \rvert + \lvert E_s \rvert)$（数组）/ $\Theta(1 + \lvert E_s \rvert)$（哈希） | $O(\lvert V \rvert)$ / $O(\lvert V_s \rvert)$ | 单源可达性、迷宫路径、可达子图 DAG 序 |
| **`full_dfs` 四类边** | 有向图（无向图仅 Tree/Back） | 括号嵌套 $[d[v], f[v]] \subset [d[u], f[u]]$ | $\Theta(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 图结构解剖、强连通分量前置、无向判环 |
| **三色 DFS 判环** | 任意有向图 | 有向环 $\iff$ 撞见 `GRAY`（回边） | $O(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 死锁检测、环路径提取、LC `207` |
| **拓扑排序（DFS / Kahn）** | 有向无环图（DAG） | `order[::-1]`（$f[v] < f[u]$）或入度剥零 | $O(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 依赖排期、LC `207`/`210`、DP 底层顺序 |
| **通用松弛 `try_to_relax`** | 任意带实数权图 $w: E \to \mathbb{R}$ | $d[v] \ge \delta(s,v)$（上界）与收敛性质 | 单次 $O(1)$ | $O(\lvert V \rvert)$ | 所有最短路算法（DAG / BF / Dijkstra）内核 |
| **DAG Relaxation** | DAG，**允许负权边** | 按拓扑序松弛每条出边恰好一次 | $\Theta(\lvert V \rvert + \lvert E_s \rvert) \le O(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | DAG 最短路 / 取反 $-w$ 求最长路（关键路径） |

---

### 3.3 合书脱稿自检题（5 题，先纸推再点开核对）

1. **【四类边与无向图边分类证明】** 不看笔记，写出有向图 DFS 树边、回边、前向边、交叉边对应的发现/完成时间区间条件，并完整证明“为什么无向图（按首次探索方向分类）只会有树边与回边，不可能出现交叉边”。

   > [!tip]- 展开核对核心要点
   > 1. **区间判别**：树边/前向边满足 $[d[v],f[v]] \subsetneq [d[u],f[u]]$（区别在于探索 $(u,v)$ 时 $v$ 是 WHITE 还是 BLACK）；回边满足 $[d[u],f[u]] \subseteq [d[v],f[v]]$（$v$ 为 GRAY）；交叉边满足 $f[v] < d[u]$（$v$ 为 BLACK，两区间不相交）。
   > 2. **无向图无交叉边**：设无向边 $\{u,v\}$ 满足 $d[u] < d[v]$。因为 $u$ 退栈前必须扫描 `Adj[u]` 中的 $v$，所以 $v$ 必在 $f[u]$ 之前已被发现；结合括号定理得 $[d[v],f[v]] \subsetneq [d[u],f[u]]$，区间必嵌套，故无交叉边。
   > 3. **无前向边（按首次探索计）**：若从 $u \to v$ 首次探索 $\{u,v\}$ 时 $v$ 已非 WHITE，则 $v$ 已开启递归；由于 $v$ 扫 `Adj[v]` 先看到 $u$（此时 $u$ 为 GRAY），该边已在 $v \to u$ 时作为回边首次探索过了。故首次探索只可能是 $u \to v$（$v$ WHITE，树边）或 $v \to u$（$u$ GRAY，回边）。

2. **【有向图判环充要证明】** 不翻笔记，从零写出“有向图 $G$ 有环 $\iff$ `full_dfs` 遇到回边”的双向证明（尤其解释清楚：在“有环 $\Rightarrow$ 必遇回边”方向中，环上那么多顶点，应该锁定哪一个特征顶点才能保证沿环走回来时它一定还在递归栈上？）。

   > [!tip]- 展开核对核心要点
   > - $(\Leftarrow)$ **遇到回边** $(u, v)$：$v$ 处于 GRAY 说明 $v$ 在当前栈上是 $u$ 的祖先，树路径 $v \leadsto u$ 接上 $(u, v)$ 即成有向环。
   > - $(\Rightarrow)$ **有环** $C$：取环上最早被发现的顶点 $c_0$（$d[c_0] \le d[x],\ \forall x \in C$）。反证环上所有点必在 $f[c_0]$ 前被发现：若存在点在 $f[c_0]$ 仍为 WHITE，沿环找到首个从“$f[c_0]$ 前已发现”跳到“$f[c_0]$ 时仍 WHITE”的边 $(c_{i-1}, c_i)$；由括号定理 $f[c_{i-1}] < f[c_0]$，故 $c_{i-1}$ 退栈前扫 $(c_{i-1}, c_i)$ 必已发现 $c_i$，矛盾！因此环上最后一点 $c_{m-1}$ 必嵌套在 $[d[c_0], f[c_0]]$ 内，扫回边 $(c_{m-1}, c_0)$ 时 $c_0$ 仍 GRAY。

3. **【拓扑排序正确性】** 证明：对于任意 DAG，按 `full_dfs` 完成时间逆序 `order[::-1]` 排列顶点，必使每条边 $(u, v) \in E$ 满足 $u$ 在 $v$ 之前。如果只用 `dfs(Adj, s)` 而不跑 `full_dfs`，什么时候会出错？

   > [!tip]- 展开核对核心要点
   > 1. 探索边 $(u, v)$ 时 $u$ 为 GRAY。若 $v$ 为 WHITE 则 $v$ 入栈压在 $u$ 上方，必有 $f[v] < f[u]$；若 $v$ 为 BLACK 则早已完成，亦有 $f[v] < f[u]$；$v$ 不可能为 GRAY（否则有回边即有环，与 DAG 矛盾）。故所有边均满足 $f[v] < f[u]$，反转完成序即得 $u$ 在 $v$ 前。
   > 2. 若全图拓扑排序只跑单源 `dfs(Adj, s)`，所有从 $s$ 不可达的前驱（例如入度为 $0$ 但不从 $s$ 可达的节点）以及独立连通分量都会被彻底遗漏（仅在“求从 $s$ 可达子图的单源 DAG 最短路”时，单源 `dfs(Adj, s)` 才足够）。

4. **【松弛框架的两条生死性质】** 不看正文，口述并证明 `try_to_relax` 满足的“上界性质”与“收敛性质”，并说明如果图中存在可达的负权环，哪一步会发生什么变化。

   > [!tip]- 展开核对核心要点
   > 1. **上界性质**：对松弛步数归纳。初值 $d[s]=0 \ge \delta(s,s)$，$d[v]=+\infty \ge \delta(s,v)$。若第 $t$ 步将 $d[v]$ 更新为 $d[u]+w(u,v)$，由归纳假设 $\ge \delta(s,u)+w(u,v)$，再由三角不等式 $\ge \delta(s,v)$。且松弛只减不增，到达 $\delta(s,v)$ 后永不再变。
   > 2. **收敛性质**：若 $s \leadsto u \to v$ 是最短路（最优子结构给出 $\delta(s,v) = \delta(s,u) + w(u,v)$），且松弛 $(u,v)$ 前已有 $d[u]=\delta(s,u)$，则候选值等于 $\delta(s,v)$；无论原本 $d[v] > \delta(s,v)$ 触发赋值，还是原本已等于 $\delta(s,v)$，松弛后配合上界性质必永久锁定为 $\delta(s,v)$。
   > 3. **负权环影响**：若存在负权环且能走到 $v$，则 $\delta(s, v) = -\infty$，不存在有限最短路径，上界 $d[v] \ge -\infty$ 依然成立但 $d[v]$ 永远不会在有限步松弛后收敛为真正的“最小值”（这也是 L12 Bellman-Ford 要解决的核心问题）。

5. **【DAG 最短路诱导证明与取反边界】** 不翻笔记，完整证明“在 DAG 中按拓扑序对每个顶点依次松弛全部出边一遍即可得到全图 $\delta(s, v)$”（含不可达点处理），并解释为什么用“边权取反 $-w$ 求最长路”时，必须先区分“允许重复顶点（walk）”与“最长简单路径”。

   > [!tip]- 展开核对核心要点
   > 1. **不可达点**：初值 $+\infty = \delta(s, v)$，结合上界性质始终保持 $+\infty$。
   > 2. **对拓扑序施强归纳**：设拓扑序中轮到可达点 $v = u_i$ 时前驱均已满足轮到时 $d[x]=\delta(s,x)$。盯住 $s \leadsto v$ 某条最短路的最后一条入边 $(u^*, v)$：由拓扑序定义 $u^*$ 严格排在 $v$ 之前，故处理 $u^*$ 时已有 $d[u^*]=\delta(s,u^*)$，松弛 $(u^*, v)$ 由收敛性质与上界性质永久锁定 $d[v]=\delta(s,v)$（也可与路径松弛推论互证）。
   > 3. **取反边界**：恒等式 $w'(p) = -w(p)$ 对所有图均成立。若**允许重复顶点（walk）**，只要不存在 $s \leadsto C \leadsto v$ 的原图正权环（例如全部原边权满足 $w \le 0$ 的有环图，取反后 $w' \ge 0$ 可直接跑 Dijkstra）仍可求解；若求**最长简单路径**，一旦图含正权环，取反会生出负权环且最短路算法无法禁止重复绕环（NP-Hard），而在 DAG（或无正权环图）上 walk 可归约到简单路径，DAG 按拓扑序 $\Theta(\lvert V \rvert + \lvert E_s \rvert)$ 一趟即解。

---

## Part 4：⚠️ 防剧透隔离区——本周 Problem Session 5 建模引导

> [!WARNING]
> **防剧透隔离红线（做题前必停！）**：请先合上本节所有折叠块，独立打开 MIT OCW 6.006 Spring 2020 的 **`Problem Session 5`**（及本周图建模练习），在草稿纸上独立思考、建模并尝试写出复杂度证明至少 **30 分钟**。只有当你明确卡住（或已做出方案想核对建模骨架与关键转折）时，再逐级点开 `Level 1` $\to$ `Level 2` $\to$ `Level 3`！**本区绝不出现任何未折叠的题解或完整答案。**

### 母题类型 A：OCW Problem Session 5 经典无权/正整数权建图（`5-1 Graph Radius`、`5-2 Internet Investigation`、`5-3 Quadwizard Quest`）

*覆盖 Week 6 Problem Session 5 的三道核心建模题：无向图离心率与半径估算（`5-1`）、总电线长度线性受限网络中所有路由器到最近入口的总延迟（`5-2`），以及区分“免费门”与“施法门”的迷宫全连通最小解锁代价（`5-3`）。*

> [!question]- Level 1：破冰方向提示
> 1. **求图半径与线性时间上界估算（对应 `5-1`）**：暴力对每个点分别算一次最远距离再取最小，瓶颈卡在重复做全图搜索；如果只允许从任意一个起点 $s$ 出发搜**一次**拿到它的最远距离 $R^* = \delta(s, x)$，能不能借助真实图中心 $c^*$ 作为中转点，建立 $R^*$ 与真实半径 $R(G)$ 之间的距离不等式？
> 2. **多入口网络总延迟的 $O(r)$ 计算（对应 `5-2`）**：路由器到“最近入口”的距离与“哪个入口最近”绑定——如果不想对每个入口或每个路由器逐一搜索，能否把所有入口放进同一起跑线一次处理？另外，题干专门给了一条额外限制：**每条电线都是正整数英尺长，且全网电线总长度不超过** $100r$——这条数量上界为什么能帮你直接化掉带权边长？
> 3. **迷宫施法门最少解除数（对应 `5-3`）**：如果不解除任何施法门，从任意房间出发免费能走通的区域长什么样？要把这些彼此隔绝的区域全部连成一片、保证从入口能走遍全部 $n$ 个房间，最少需要打通几扇门？

> [!tip]- Level 2：核心建模骨架
> 1. **`5-1 Graph Radius` 建模骨架**：
>    - 精确算法：枚举每个 $u \in V$ 跑一次 **BFS** 求离心率 $\epsilon(u) = \max_{v \in V} \delta(u, v)$ 后取最小，总时间 $\lvert V \rvert \cdot O(\lvert V \rvert + \lvert E \rvert)$（连通图 $\lvert E \rvert \ge \lvert V \rvert - 1$，即 $O(\lvert V \rvert \lvert E \rvert)$）。
>    - $O(\lvert E \rvert)$ $2$-近似骨架：任选一点 $s \in V$ 仅跑**一次 BFS**，输出 $R^* = \epsilon(s) = \max_{v \in V} \delta(s, v)$，再用图中心 $c^*$ 满足 $\epsilon(c^*) = R(G)$ 以及无向图距离对称性与三角不等式完成放缩。
> 2. **`5-2 Internet Investigation` 建模骨架**：
>    - **拆边降权（Edge Subdivision）**：对每条正整数长度 $\ell$ 英尺的双向电线，串联插入 $\ell - 1$ 个虚拟中继点拆成 $\ell$ 条单位长度边；由全网总电线长度 $\sum \ell_e \le 100r$，新图点数与边数严格只有 $O(r)$！
>    - **超级源点 / 多源 BFS**：新建超级源点 $s^*$ 向所有入口各连一条单位边（或直接把全部入口放进 BFS 第 $0$ 层队列）跑**一次多源 BFS**，在 $O(r)$ 时间内一次算出全部 $r$ 个原路由器到最近入口的最短距离并求和。
> 3. **`5-3 Quadwizard Quest` 建模骨架**：
>    - **免费门子图连通分量**：暂时删除所有施法门，只保留免费门构建子图 $G_{\text{free}}$，运行 **`full_dfs`**（或 `full_bfs`）统计连通分量数量 $c$。
>    - **分量缩点 + 生成树**：把每个免费连通分量缩成一个超点，由于题干保证全图整体连通，商图必然连通，最少需要解除的施法门数恰好为 **$c - 1$**；又因每个房间至多 $4$ 扇门，$\lvert E \rvert \le 4n / 2 = 2n$，总时间严格为 $O(n)$。

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **`5-1` $R(G) \le R^* \le 2R(G)$ 零跳步核对**：
>    - 左半边：$R(G) = \min_{u \in V} \epsilon(u) \le \epsilon(s) = R^*$ 直接由最小值定义成立。
>    - 右半边：设 $x$ 为离 $s$ 最远的点（$R^* = \delta(s, x)$），$c^*$ 为满足 $\epsilon(c^*) = R(G)$ 的中心。由无向图距离对称性 $\delta(s, c^*) = \delta(c^*, s)$ 与三角不等式：
>      $$R^* = \delta(s, x) \le \delta(s, c^*) + \delta(c^*, x) = \delta(c^*, s) + \delta(c^*, x) \le R(G) + R(G) = 2R(G)$$
>    - 复杂度核对：连通图中 $\lvert V \rvert = O(\lvert E \rvert)$，单次 BFS 耗时 $O(\lvert V \rvert + \lvert E \rvert) = O(\lvert E \rvert)$。
> 2. **`5-2` 线性上界与偏置核对**：
>    - 为什么不能用一般带权最短路而必须拆边？因为总长度 $\le 100r = O(r)$ 保证了拆边后图规模仍是 $O(r)$，从而单次无权 BFS 即达标 $O(r)$；若电线长度允许指数级大，则不能拆边。
>    - 若使用连长度为 $1$ 的边接超级源点 $s^*$，求总和时务必对每个原路由器减去 $1$（或者直接令全部入口以初始距离 $0$ 进入队列，避免偏置误差）。
> 3. **`5-3` $c-1$ 上下界双证与线性度数核对**：
>    - **下界** $\ge c-1$：每解除 $1$ 扇施法门最多把 $2$ 个不同免费连通分量合并成 $1$ 个（连通分量数至多减 $1$）；要从 $c$ 个分量合并成 $1$ 个全局连通分量，至少要解除 $c - 1$ 扇门。
>    - **上界** $\le c-1$：题目已知“忽略施法与否，从入口能到达每个房间”，故收缩所有免费连通分量后得到的商图是连通无向图，必存在恰好含 $c - 1$ 条边（即 $c - 1$ 扇跨分量施法门）的生成树。
>    - **复杂度核对**：每个房间至多 $4$ 扇门 $\implies$ 握手定理 $\lvert E \rvert \le 2n$，因此 `full_dfs` / `full_bfs` 耗时 $O(n + \lvert E \rvert) = O(n)$。

---

### 母题类型 B：有向依赖冲突、线性排期唯一性与单调指标状态建模（Cycle & DAG State Modeling）

*涉及偏序约束冲突证明、判断线性排期是否唯一，以及表面上“物理路径有环”、但附带严格单调消耗指标的无环状态建模题。*

> [!question]- Level 1：破冰方向提示
> 1. **判断依赖排期是否存在（或给出不可能证明）**：把实体看成顶点、先后限制看成有向边后，排期不存在到底等价于依赖图里出现了什么几何障碍？在遍历图中节点时，怎样才能精准区分“以前走过但早就安全退出”与“此刻正压在当前探索链上还没退出的祖先”？
> 2. **判断合法排期是否“唯一确定”**：先退一步——假设你已经求出了某一个合法的线性排期，试着盯住序列里**相邻的两个元素**，在什么条件下把它们互换位置之后依然满足所有约束？
> 3. **物理地图有环但约束有单调指标**：如果原图可以在两个节点之间来回走，但每走一步都会严格推进或消耗某个整数指标（例如天数、已用次数、严格递增编号），把“当前位置”和“当前指标值”绑定起来作为新节点时，移动轨迹还有可能回到完全相同的状态吗？

> [!tip]- Level 2：核心建模骨架
> 1. **三色 DFS 判环 + 环重构 / Kahn 拓扑序骨架**：
>    - 按偏序边 $u \to v$ 建有向图，运行 **三色 DFS**（`0/1/2`）：撞见 `state[v] == 1`（回边）即沿 `parent` 从 $u$ 倒推回 $v$ 输出冲突环作为不可能证明；无环则返回 `order[::-1]`（或用 **Kahn 入度剥离法**验证 `len(topo) == n`）。
> 2. **唯一拓扑序充要判定骨架**：
>    - 先用拓扑排序算出一组序列 $v_1, v_2, \dots, v_n$，再逐一检查每对相邻顶点是否都存在直接有向边 $(v_i, v_{i+1}) \in E$（等价于 Kahn 算法中每一步队列大小始终恰为 $1$）。
> 3. **用分层 DAG 打破物理环的骨架**：
>    - 将顶点扩成状态二元组 `(node, monotonic_dim)`，每条合法转移必须严格增大 `monotonic_dim`；新状态图保证严格无环（**分层 DAG**），可直接套用线性时间拓扑统计或最短路。

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **唯一拓扑序充要性证明核对**：若某相邻对 $(v_i, v_{i+1}) \notin E$，由于原本所有有向边只从左指向右且 $v_i, v_{i+1}$ 间无直接边，直接互换 $v_i$ 与 $v_{i+1}$ 不违背任何约束边方向，立即构造出第二条合法拓扑序；反之若存在哈密顿有向链 $v_1 \to v_2 \to \dots \to v_n$，任意合法排序必满足 $f(v_1) < f(v_2) < \dots < f(v_n)$，故唯一。
> 2. **分层规模与伪环核对**：务必显式检查扩展后的顶点数 $\lvert V' \rvert$ 与边数 $\lvert E' \rvert$（例如 $K \cdot \lvert V \rvert$ 与 $K \cdot \lvert E \rvert$）是否仍是多项式甚至线性级；切勿把无分层物理环误判成原问题无解。

---

### 母题类型 C：带负权 / 最大收益 / 多起终点的无环路径建模（Weighted DAG Shortest / Longest Path）

*涉及含负权重转移、多起点/多终点选择，或要求最大化累计收益的依赖路径模型。*

> [!question]- Level 1：破冰方向提示
> 1. **遇到负权边或求最大总收益时的第一反应**：带负权或求最长路在一般有环图上极危险，但在动手套复杂算法前，先核验一下你的状态转移图**到底存不存在有向环**——如果图里根本没有环，边权的正负号与最大化/最小化之间会不会发生相互干扰？
> 2. **起点不唯一或终点不唯一时**：如果不对每组起终点两两分别跑一遍最短路，能否在原图边缘添加少数辅助虚节点与零代价过渡边，把“多起点到多终点”直接合并成单源单汇问题？

> [!tip]- Level 2：核心建模骨架
> 1. **超级源汇点 + 点权合并转化**：
>    - 建 **Super-Source（超级源点 $s^*$）** 连向所有合法起点 $S_0$（边权为起点自身初始代价或 $0$）；
>    - 建 **Super-Sink（超级汇点 $t^*$）**，所有合法终点 $T_0$ 连向 $t^*$（边权为终点结算代价或 $0$）；
>    - 内部点权 $c(v)$ 统一并入入边权重（或拆成 $v_{\text{in}} \to v_{\text{out}}$）。
> 2. **DAG 取反最长路 + `DAG_Relaxation` 骨架**：
>    - 确认构造出的图是严格 DAG 后，若要求最长路/最大收益，将全部边权取反 $w'(u, v) = -w(u, v)$（或直接初始化 `d = -inf` 并将松弛判据反转为 `d[v] < d[u] + w(u, v)`），对 $s^*$ 运行一次 **`DAG_Relaxation`**，耗时严格为 $O(\lvert V' \rvert + \lvert E' \rvert)$。

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **“可否边权取反并用 DAG Relaxation 求解”的前提核对**：恒等式 $w'(p)=-w(p)$ 虽在所有图上代数成立，但若构造出的图 $G'$ 有环且含正权环，取反 $-w$ 会生出负权环（求 walk 触发 $\delta'=-\infty$，求最长简单路径更是 NP-Hard）而不能直接跑无环松弛！因此必须在论证中显式证明“为什么构造出的 $G'$ 是严格 DAG”（例如边 $(u, v)$ 仅当拓扑指标严格增加时存在）。只有在全部原权 $w \le 0$ 等无正权环的特定场景下，有环图才允许取反并转交其他对应最短路算法。
> 2. **不可达态与 $-\infty$ 初值陷阱**：如果改成直接求最长路（初始化 `d[v] = -inf`, `d[s*] = 0`）而非取反求最短路，在比较 `d[u] + w(u, v) > d[v]` 时，务必先检查 `d[u] > -inf`（或用 `dfs(Adj, s*)` 只遍历可达点），避免出现不可达点 `-inf + inf = nan` 的浮点异常。总时间与空间均严格收敛在 $O(\lvert V' \rvert + \lvert E' \rvert)$。

---

> **下周衔接（Week 7）**：一旦图中有环且带有负权边，拓扑序彻底不复存在——[[MIT6006-02-Week07-Bellman-Ford与负权环|02_week07_L12_bellman_ford.md]] 将展示 MIT 6.006 如何用“**把一般图展开为 $(\lvert V \rvert + 1)$ 层分层 DAG**”把带环图强行拉回本周的 DAG 松弛框架，推导出 Bellman-Ford 算法与负权环全图传播定理。
