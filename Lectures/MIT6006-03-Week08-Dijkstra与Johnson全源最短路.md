---
categories:
  - "[[Lectures]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
order: 3
chapter: "Week 8 (L13–L14)"
topics:
  - "[[Dijkstra]]"
  - "[[Johnson Algorithm]]"
  - "[[Shortest Paths]]"
status: learning
created: 2026-11-22
updated: 2026-11-22
last_reviewed:
---

# 03｜Week 8：Dijkstra 算法与全源最短路 Johnson 算法（L13–L14 & R13–R14）

> **OCW 周次**：Week 8（MIT 6.006 *Introduction to Algorithms*, Spring 2020）  
> **对应讲次**：Lecture 13 & Recitation 13（Dijkstra 算法）｜Lecture 14 & Recitation 14（APSP & Johnson 算法）  
> **课程定位与优先级**：L13 **`[QR 高频重点]`**（对齐 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 4 周核心任务）｜L14 **`[完整掌握/进阶选修]`**（清单允许初刷跳过以保主线，但本文仍按正课标准给出零跳步完整证明与代码实现，供彻底打通最短路体系及高阶面试深挖）  
> **关联导航与前置笔记**：总导航 [[MIT6006-00-学习导航与官方资源指南|00_README_roadmap_and_resources.md]] ｜ 上一篇 [[MIT6006-02-Week07-Bellman-Ford与负权环|02_week07_L12_bellman_ford.md]]  
> **防剧透声明**：**Part 1–Part 3 为 100% 无剧透正课精讲与通用方法论**；本周 `Problem Session 7`、`Quiz 2 Review` 与 `Problem Set 6` 的建模引导全部隔离在文末 **Part 4** 的三级折叠框中。

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 写出 Dijkstra 算法的适用前提，并用强归纳法证明每次从优先队列弹出的最小估距节点 $u$ 必然满足 $d(s, u) = \delta(s, u)$；请精准指出证明中哪一步用到了非负边权，并举一个最小负边权反例说明贪心为何失效 → [[#2. 严格数学定义与生死前提]]、[[#3. 零跳步贪心正确性证明（对定稿集合大小的强归纳法）]]
> 2. 对比数组、二叉堆与斐波那契堆三种优先队列实现 Dijkstra 的时间复杂度（按图稀疏 vs 稠密讨论），并说明 Python 标准库不支持 `decrease_key` 时采用懒惰删除为何不会让最坏时间复杂度退化 → [[#4. 三种优先队列实现的精确复杂度对比]]、[[#3.1 高危易错坑与最小反例清单（4 条）]]
> 3. 全源最短路中为什么不能给所有边权同加一个大常数 $C$ 来消除负权？写出势能重赋权 $\hat{w}(u, v)$ 的构造公式并证明它为何保持任意两点间最短路径不变，再说明 Johnson 算法如何求得合法势能函数以及它何时优于稠密图算法 → [[#2. 为什么“全体边权加上常数 $C$”彻底失败？]]、[[#3. 核心定理：势能函数重赋权（Potential Function Reweighting）]]、[[#5. Johnson 算法完整五步、精确复杂度与算法选型预览]]

---

## Part 1：本周知识地图与前置依赖

### 1.1 前置依赖回顾

进入 L13 Dijkstra 与 L14 Johnson 之前，先核对以下三块前置基石已经牢牢站稳（后文证明将直接引用）：

1. **优先队列与堆的接口成本（L8 Binary Heaps & Priority Queues）**：
   优先队列（Priority Queue）动态维护一组带键值的元素，核心支持三个原语操作：`insert(key, v)`、`delete_min()`（弹出并删除键值最小者）以及 `decrease_key(v, new_key)`（调小已有元素键值）。不同底层结构对这三个操作的代价分配截然不同（直接数组 $O(1)$ 改键 vs $O(\lvert V \rvert)$ 找最小；二叉堆全 $O(\log \lvert V \rvert)$；斐波那契堆 $O(1)$ 摊还改键 vs $O(\log \lvert V \rvert)$ 摊还弹出），这直接决定了 Dijkstra 在稀疏图与稠密图上的效率拐点。
2. **通用松弛框架与三角不等式（L11 Weighted Shortest Paths）**：
   在有向带权图 $G=(V, E)$、边权 $w: E \to \mathbb{R}$ 中，初始化估计值 $d[s] = 0$、$d[v] = +\infty$（$v \ne s$），对边 $(u, v)$ 执行 `try_to_relax(u, v)`：若 $d[v] > d[u] + w(u, v)$，则更新 $d[v] \gets d[u] + w(u, v)$ 与 $\text{parent}[v] \gets u$。L11 已证明三大不变量：
   - **上界性质（Upper-Bound Property）**：任意合法松弛序列下恒有 $d[v] \ge \delta(s, v)$，且一旦 $d[v]$ 降至 $\delta(s, v)$ 便永不反弹；
   - **最优子结构（Optimal Substructure）**：最短路径的任何前缀或子段本身也是最短路径；
   - **收敛性质（Convergence Property）与三角不等式（Triangle Inequality）**：若 $s \leadsto u \to v$ 是最短路径且松弛 $(u, v)$ 时已有 $d[u] = \delta(s, u)$，则松弛后必有 $d[v] = \delta(s, v)$；且当最短路有限时对任意边 $(u, v) \in E$ 恒成立 $\delta(s, v) \le \delta(s, u) + w(u, v)$。
3. **Bellman-Ford 与负权环检测（L12）**：
   Bellman-Ford 以 $O(\lvert V \rvert \lvert E \rvert)$ 时间在任意实权有向图上求单源最短路，并通过第 $\lvert V \rvert$ 轮松弛测试精确判定从源点可达的负权环。虽然它对无环有负权的图也能正确运行，但在**边权非负**的日常绝大多数场景中，$O(\lvert V \rvert \lvert E \rvert)$ 显得太慢；而在**全源最短路（APSP）** 且存在负权边时，L12 的三角不等式与负权环判定恰好成为 L14 构造“重赋权势能”的唯一引擎。

### 1.2 本周逻辑脉络图

```mermaid
flowchart TD
    Pre["前置基石: L8 优先队列 + L11 松弛不变量与三角不等式 + L12 Bellman-Ford"] --> Mot["核心追问: 如何突破 Bellman-Ford 的 O(VE) 瓶颈"]
    Mot --> Cond["锁定前提: 全图边权严格非负 w(u,v) >= 0"]
    Cond --> L13["L13: Dijkstra 算法 (波前贪心定稿 + 强归纳证明)"]
    L13 --> PQ["三大优先队列权衡: 数组 O(V^2) / 二叉堆 O((V+E)log V) / 斐波那契堆 O(E + V log V)"]
    L13 --> Lazy["工程实战: Python heapq 懒惰删除与复杂度不退化证明"]
    L13 --> LC["高频建模: LC 743 / LC 1514 (-ln p >= 0) / LC 1631 (Minimax 路径)"]
    Mot --> APSP["L14: 全源最短路 APSP (允许负权边但需检测负权环)"]
    APSP --> Fail["试错失败: 统一加常数 w+C 按边数惩罚路径"]
    Fail --> Pot["势能重赋权: w_h(u,v) = w(u,v) + h(u) - h(v) (望远镜求和保最短路与环权)"]
    Pot --> Super["构造合法势能: 超级源点 x + 1 次 Bellman-Ford 令 h(v) = delta(x,v)"]
    Super -->|"由三角不等式必得 w_h >= 0"| RunD["跑 V 次 Dijkstra + 反平移还原 delta(u,v) = delta_h(u,v) - h(u) + h(v)"]
    RunD --> Dense["稀疏图选 Johnson; 稠密图预告 L17 Floyd-Warshall O(V^3)"]
```

### 1.3 本周要回答的 5 个核心问题

1. **为什么局部贪心选出的当前最小 $d[u]$ 就能永久定稿（Finalized）？** 在强归纳证明中，到底哪一行严格依赖了“所有边权非负 $w(u, v) \ge 0$”？如果允许哪怕一条负权边（且全图完全没有负权环），这步推导为什么立刻崩塌？
2. **为什么优先队列的选型会反转“稀疏图 vs 稠密图”的算法胜负？** 为什么当 $\lvert E \rvert = \Theta(\lvert V \rvert^2)$ 时，最朴素的直接数组扫描版 Dijkstra（$O(\lvert V \rvert^2)$）反而击败二叉堆版（$O(\lvert V \rvert^2 \log \lvert V \rvert)$）？
3. **Python 标准库 `heapq` 缺少 `decrease_key`，改用“允许重复入堆 + 出堆懒惰跳过”后，堆中最多可能积压多少元组？为什么总复杂度依然能稳锁在 $O((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert)$ 而不退化？**
4. **全源最短路（APSP）想调用 $\lvert V \rvert$ 次高效的 Dijkstra，为什么不能靠“把每条边统一加上足够大的正常数 $C$”来消除负权边？** 而改用顶点势能差 $h(u) - h(v)$ 重赋权，为什么既能消除负权又不改变任何两点间的最短路径？
5. **如何保证一定能算出一组让所有重赋权边都 $\ge 0$ 的有限势能 $h(v)$？** 新增超级源点 $x$ 并跑 1 次 Bellman-Ford 究竟同时解决了哪两个看似棘手的难题？

---

## Part 2：Lecture & Recitation 核心概念、零跳步证明与 Python 实现

> 本部分严格聚焦 **Lecture 13–14 & Recitation 13–14** 正课理论、标准代码与 LeetCode 公共母题，**100% 不含** `Problem Session 7`、`Quiz 2 Review` 与 `Problem Set 6` 的题干或剧透。

---

### 2.1 `[QR 高频重点]` L13 & R13 Dijkstra 算法：贪心边界与堆优化实现

#### 1. 直觉与物理波前模型（Expanding Wavefront / String Network）

回顾 L11/L12：Bellman-Ford 之所以慢，是因为它不知道哪些节点已经“尘埃落定”，只能傻傻地对全图所有边反复松弛 $\lvert V \rvert - 1$ 轮。而当边权全非负时，Dijkstra 利用了一个极其直观的物理现象——**波前均匀扩展（Expanding Wavefront）**：

想象把图 $G$ 用不可伸长的导火索搭成物理网络，有向边 $(u, v)$ 是一段长度为 $w(u, v) \ge 0$ 的单向导火索。在时刻 $t = 0$ 点燃源点 $s$，火焰沿每条导火索以单位速度 $1$ 向前燃烧。
- **核心问题**：当整个网络中“尚未燃烧到的节点集合 $V \setminus S$”里，火焰**最先**烧到的那个节点 $u$（此时预计到达时刻 $d[u]$ 最小），以后有没有可能被一条从其他未着火节点绕过来的路径更早烧到？
- **物理回答**：**绝无可能！** 因为火焰只往未来传播，经过任何额外导火索都只会增加或保持耗时（$w \ge 0$），绝不会让时间倒流！因此，任何还没着火的其他节点 $y \in V \setminus S$，其着火时刻至少是 $d[y] \ge d[u]$，从 $y$ 再烧去 $u$ 只会更晚（$\ge d[y] + 0 \ge d[u]$）。于是 $u$ 的最早到达时间在被烧到的那一刻就**永久锁定（Finalized）**，之后只需以 $u$ 为新火源把火焰推送给它的直接邻居即可。

#### 2. 严格数学定义与生死前提

- **问题输入**：有向加权图 $G = (V, E)$（无向图拆成两条反向有向边），源点 $s \in V$，边权函数 $w: E \to \mathbb{R}$。
- **生死前提（Precondition）**：
  $$\forall (u, v) \in E, \qquad w(u, v) \ge 0$$
  （零权边 $w(u, v) = 0$ 完全合法；真正禁止的是任何负权边 $w(u, v) < 0$，哪怕全图无环也不允许。）
- **算法状态与流程**：
  1. 初始化：令已定稿集合 $S \gets \emptyset$；对所有 $v \in V$ 置 $d[v] \gets +\infty$、$\text{parent}[v] \gets \text{None}$，置 $d[s] \gets 0$。
  2. 将所有顶点 $v \in V$ 以键值 $d[v]$ 放入最小优先队列 $Q$（即当前未定稿集合 $V \setminus S$）。
  3. 当 $Q \ne \emptyset$ 时重复：
     - 弹出当前键值最小的顶点 $u \gets Q.\text{delete\_min}()$，将其加入已定稿集合 $S \gets S \cup \{u\}$；
     - 遍历 $u$ 的每一条出边 $(u, v) \in \text{Adj}[u]$，执行松弛：
       $$\text{if } d[v] > d[u] + w(u, v):\quad d[v] \gets d[u] + w(u, v),\quad \text{parent}[v] \gets u,\quad Q.\text{decrease\_key}(v, d[v])$$

#### 3. 零跳步贪心正确性证明（对定稿集合大小的强归纳法）

> **证明动机与直觉桥接**：把已定稿集合 $S$ 想象成火焰已经烧透的区域，优先队列 $Q = V \setminus S$ 则是火焰刚触及、正准备烧到的波前边缘。当算法挑出边缘上最靠前的点 $u \in V \setminus S$ 时，凭什么断定没有任何“绕道别处”的竞争路径 $p$ 能以更低代价抵达 $u$？关键几何事实在于：起点 $s$ 位于领地 $S$ 内部，而终点 $u$ 在领地外部，因此**任何竞争路径 $p$ 无论如何迂回，都必然在某一刻首次跨出 $S$ 的边界**（记这条首次跨界边为 $(x, y)$，满足 $x \in S,\ y \in V \setminus S$）。既然 $x$ 早先定稿时已经把 $(x, y)$ 松弛并把 $y$ 推上了队列，只要后半程 $y \leadsto u$ 不存在“倒贴时间”的负权边，竞争路径在跨界点 $y$ 处就已经不可能赢过当前队头 $u$。下面将这一直觉逐行写成严密的强归纳证明。

> **定理（Dijkstra 算法正确性）**：若图 $G=(V, E)$ 满足 $\forall (u, v) \in E,\ w(u, v) \ge 0$，则在 Dijkstra 算法每次从 $Q$ 弹出顶点 $u$ 并将其加入 $S$ 的那一刻（以及算法结束时），严格成立：
> $$d[u] = \delta(s, u)$$

**完整零跳步证明**：

我们对已定稿集合的大小 $k = \lvert S \rvert$ 施加强数学归纳法。定义归纳命题 $P(k)$ 为：“当第 $k$ 个顶点被加入 $S$ 后，对当前 $S$ 中的每一个顶点 $x$，均满足 $d[x] = \delta(s, x)$。”

- **基础情形（Base Case, $k = 1$）**：
  算法开始前 $S = \emptyset$，$d[s] = 0$，其余 $v \ne s$ 有 $d[v] = +\infty$。第 1 次 `delete_min()` 必然弹出键值最小的 $s$。由于全图所有边权非负，任意从 $s$ 回到 $s$ 的非空路径权重和必定 $\ge 0$，而空路径权为 $0$，因此 $\delta(s, s) = 0 = d[s]$。加入 $s$ 后 $S = \{s\}$，命题 $P(1)$ 成立。

- **归纳步骤（Inductive Step）**：
  假设当即将把第 $k$ 个顶点 $u \in V \setminus S$ 弹出并加入 $S$ 时（此时 $\lvert S \rvert = k - 1 \ge 1$），归纳假设已保证对一切已在集合中的旧顶点 $x \in S$，均有：
  $$d[x] = \delta(s, x)$$
  （且由 L11 上界性质，一旦达到 $\delta(s, x)$ 此后不再变动）。现在我们要证明当前弹出的最小值节点 $u$ 也必然满足 $d[u] = \delta(s, u)$。分两种情况严格讨论：

  1. **情况一：$d[u] = +\infty$（不可达分支）**。
     既然 $u$ 是 $Q = V \setminus S$ 中的最小值，说明此时对所有 $v \in V \setminus S$ 均有 $d[v] = +\infty$。假设存在某条从 $s$ 到 $u$ 的有限路径，则沿着该路径从 $s \in S$ 走到 $u \in V \setminus S$ 时，必存在某条跨界边 $(x, y)$ 满足 $x \in S,\ y \in V \setminus S$ 且 $\delta(s, x) < +\infty$。但 $x$ 先前进入 $S$ 时已经松弛过它所有的出边（含 $(x, y)$），故松弛后当时就有 $d[y] \le d[x] + w(x, y) = \delta(s, x) + w(x, y) < +\infty$，矛盾！因此 $s$ 根本不可达 $u$，即 $\delta(s, u) = +\infty = d[u]$。

  2. **情况二：$d[u] < +\infty$（可达分支，核心证明）**。
     - 首先，由 **L11 上界性质（Upper-Bound Property）**，无论此前发生过什么松弛，恒有：
       $$d[u] \ge \delta(s, u)$$
     - 下用反证法证明不可能严格大于：假设 $d[u] > \delta(s, u)$。因为 $\delta(s, u) < d[u] < +\infty$ 且全图无负权边（从而无负权环），从 $s$ 到 $u$ 必定存在至少一条实现最短距离的真实路径 $p$，其总权重 $w(p) = \delta(s, u)$。
     - 考察路径 $p$ 的端点：起点 $s \in S$（基础情形第 1 个入集合），终点 $u \in V \setminus S$（刚刚准备加入）。因此沿 $p$ 从 $s$ 行走至 $u$，必然存在**第一次从 $S$ 跨出进入** $V \setminus S$ 的那条有向边 $(x, y)$，使得：
       $$x \in S, \qquad y \in V \setminus S$$
       据此将路径 $p$ 无缝拆分为三段：前缀子路径 $p_1: s \leadsto x$、跨界单边 $(x, y)$，以及后缀子路径 $p_2: y \leadsto u$（若 $x = s$ 则 $p_1$ 为空路径，若 $y = u$ 则 $p_2$ 为空路径）。显然：
       $$w(p) = w(p_1) + w(x, y) + w(p_2)$$
     - 逐项放缩这三段：
       - **前缀** $p_1$：由于 $p$ 是最短路径，根据 **L11 最优子结构引理**，其前缀 $p_1$ 也是 $s \leadsto x$ 的最短路径，故 $w(p_1) = \delta(s, x)$。再由归纳假设（$x \in S$ 已定稿），此时此刻有 $d[x] = \delta(s, x) = w(p_1)$。
       - **跨界边** $(x, y)$：因为 $x$ 在早先进入 $S$ 的那一轮已经遍历并松弛了它的全部出边，其中必包括边 $(x, y)$。在松弛之后立刻满足 $d[y] \le d[x] + w(x, y)$；而后续即使 $y$ 再被其他边松弛，$d[y]$ 也只会单调不增，所以到了弹出 $u$ 的这一刻依然成立：
         $$d[y] \le d[x] + w(x, y) = w(p_1) + w(x, y)$$
       - **后缀 $p_2$【关键调用非负权前提！】**：由于路径 $p_2: y \leadsto u$ 上的**每一条边权重都** $\ge 0$（空路径权为 $0$），整段后缀权重必非负，即 $w(p_2) \ge 0$！将其加回右侧得：
         $$d[y] \le w(p_1) + w(x, y) \le w(p_1) + w(x, y) + w(p_2) = w(p) = \delta(s, u)$$
       - **优先队列选择权**：因为 $y \in V \setminus S$ 与 $u \in V \setminus S$ 此时都在优先队列 $Q$ 中等待出队，而 `delete_min()` 偏偏挑出了 $u$，这直接说明：
         $$d[u] \le d[y]$$
     - 将四条不等式前后串联：
       $$d[u] \le d[y] \le \delta(s, u) < d[u]$$
       推出 $d[u] < d[u]$，严格矛盾！

  因此假设不成立，必有 $d[u] = \delta(s, u)$。将 $u$ 加入 $S$ 后，$P(k)$ 严格成立。由数学归纳法，当 $Q$ 清空、算法终止时，$S = V$，全图所有顶点均有 $d[v] = \delta(s, v)$。$\blacksquare$

> **口述复盘黄金句**：证明里唯独在“$w(p_1) + w(x,y) \le w(p_1) + w(x,y) + w(p_2)$”这一步需要 $w \ge 0$——非负性确保任何从 $V \setminus S$ 内部绕远路的路径都不可能在后半程靠负权边把总代价拉回到比当前队头 $d[u]$ 更低。

**【证明后 3 点手推小检 + 首读停步线 A（今天可以停）】**  
按实战常见的懒推送最小堆写法：初始只把 `(0, s)` 压入堆，每次松弛变小时就把 `(新距离, v)` 重新入堆而不原地删旧项。现在有 3 个顶点 $\{s, a, b\}$ 与有向边 $s \to a = 8,\ s \to b = 2,\ b \to a = 1$，从 $s$ 出发口算：(1) `a` 第一次入堆时能确定最终距离吗？(2) 哪一次弹出时才可以？(3) 如果把 `visited` 错写在入堆处，哪一步会算错？

> [!tip]- 展开核对 3 点手推答案
> 1. **初始压入 `(0, s)`** $\to$ 弹出 `(0, s)` 后松弛出 `dist[a]=8`、`dist[b]=2`，堆中为 `[(2, b), (8, a)]`。此时 `(1)` 问答案是**不能**：`(8, a)` 只是直连上界，队头还有更小的 `(2, b)` 尚未展开。
> 2. **弹出 `(2, b)`**：`b` 定稿为 $2$；检查边 $b \to a$ 得 $2 + 1 = 3 < 8$，更新 `dist[a] = 3` 并把 `(3, a)` 再次压入堆，堆中为 `[(3, a), (8, a)]`。
> 3. **弹出 `(3, a)`**：`(2)` 问答案是**在这一次（以最小距离 `(3, a)` 首次出堆时）** 才真正确定 `a` 的最终距离 $3$（后面弹出陈旧副本 `(8, a)` 时因 `8 > dist[a]` 直接跳过）。
> 4. **`(3)` 问关键防错与 L9 BFS 对比**：若误把 `visited.add(v)` 写在 `heappush` 时，在 `s` 展开将 `(8, a)` 入堆那一步就把 `a` 标成已访问，随后 `b` 展开时就会拦截掉更短的 `(3, a)`，错算成 `8`！牢记 **L9 无权图 BFS（边权全 $1$，首次入队层数即最短路，必须在入队时标 `visited`）vs L13 带权 Dijkstra（先入队未必最短，必须等首次出堆才定稿）**！

> [!TIP]
> **首读停步线 A（今天可以停｜Day-1 最小闭环）**  
> 能独立手推完上面这 3 个点，并讲清证明里哪一步精准依赖 $w \ge 0$，**当天第一次学 Dijkstra 就可以在此收笔**；下一次再回来看第 4–6 节的三种优先队列复杂度对比与 Python `heapq` 懒惰删除模板。

#### 4. 三种优先队列实现的精确复杂度对比

在 Dijkstra 的整个生命周期中，至多执行：
- **建堆 / 插入**：$\lvert V \rvert$ 次 `insert`（或 1 次 `build`）；
- **定稿弹出**：$\lvert V \rvert$ 次 `delete_min`（每个点定稿出队一次）；
- **边松弛改键**：至多 $\lvert E \rvert$ 次 `decrease_key`（每条边 $(u, v)$ 仅当 $u$ 定稿出队时被检查一次）。

总时间复杂度通式为：
$$T_{\text{Dijkstra}} = O\big(\lvert V \rvert \cdot T_{\text{insert}} + \lvert V \rvert \cdot T_{\text{delete\_min}} + \lvert E \rvert \cdot T_{\text{decrease\_key}} + \lvert V \rvert + \lvert E \rvert\big)$$

将 MIT 6.006 L13 重点对比的三种优先队列实现代入通式：

1. **直接寻址数组（Direct-Access Array）**：
   - `insert`: $O(1)$；`decrease_key`: $O(1)$（直接数组下标赋值 `d[v] = new_val`）；`delete_min`: $O(\lvert V \rvert)$（线性扫一遍未定稿数组找最小值）。
   - 总时间复杂度：$O(\lvert V \rvert^2 + \lvert E \rvert) = O(\lvert V \rvert^2)$（对简单图 $\lvert E \rvert \le \lvert V \rvert^2$）。
   - **选型洞察**：当图非常**稠密**（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）时，数组扫一遍的 $O(\lvert V \rvert^2)$ **严格优于二叉堆**的 $O(\lvert V \rvert^2 \log \lvert V \rvert)$，而且没有指针/堆调整常数！
2. **二叉最小堆（Binary Min-Heap）**：
   - 标准指针/索引映射版支持 `insert` / `delete_min` / `decrease_key` 均为 $O(\log \lvert V \rvert)$（或批量 `build` 为 $O(\lvert V \rvert)$）；下文证明 Python `heapq` 懒惰删除版具有完全相同的渐近界。
   - 总时间复杂度：$O\big((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert\big)$（若图从 $s$ 可达或整体连通使得 $\lvert E \rvert \ge \lvert V \rvert - 1$，常简记为 $O(\lvert E \rvert \log \lvert V \rvert)$）。
   - **选型洞察**：稀疏图与一切算法竞赛、LeetCode、工程面试的默认首选。
3. **斐波那契堆（Fibonacci Heap）**：
   - 理论突破在于将 `decrease_key` 压低至**摊还** $O(1)$，同时保持 `insert` 摊还 $O(1)$ 与 `delete_min` 摊还 $O(\log \lvert V \rvert)$。
   - 总时间复杂度：$O\big(\lvert E \rvert + \lvert V \rvert \log \lvert V \rvert\big)$。
   - **选型洞察**：在比较模型下达到了理论上界最优（在稀疏图和稠密图上都不输于前两者），也是分析后文 Johnson 算法理论最优渐近界的标准配置；但因多向链表指针复杂、缓存命中率差，工程极少手写。

#### 5. Python 3 `heapq` 懒惰删除标准模板与复杂度不退化证明

Python 标准库 `heapq` 仅提供 `heappush(pq, item)` 与 `heappop(pq)`，**不直接支持按顶点号原地修改键值的 `decrease_key`**。工程与刷题中的标准替代方案是**懒惰删除（Lazy Deletion）**：
- 每次对边 $(u, v)$ 松弛成功（`nd < dist[v]`）时，**不删除**堆里原有的旧 `(old_dist, v)`，而是直接把更新后的 `(nd, v)` 重新 `heappush` 进堆；
- 每次 `heappop` 弹出 `(d_u, u)` 后，立刻校验 **`if d_u > dist[u]: continue`**，若弹出的距离严格大于当前最新最优值，说明这是一条已过时的陈旧副本，直接丢弃！

**为什么允许堆内存在重复节点不会导致复杂度退化到 $O(\lvert E \rvert^2 \log \lvert E \rvert)$？**（面试必会追问，三步讲死）：
1. **每条边至多触发 1 次 `heappush`**：尽管节点 $u$ 的陈旧元组可能被弹出多次，但 `if d_u > dist[u]: continue` 拦住了全部陈旧副本；只有当 `d_u == dist[u]`（恰好是 $u$ 获得全局真实最短距离的那一刻，相当于 $u$ 正式加入定稿集合 $S$）才会进入 `for v, w in adj[u]` 扩展邻边！另外，因为松弛判断是**严格小于** `if nd < dist[v]`，即便存在多条路径凑出同样距离或零权边，同值也不会触发重复 `heappush`；且 $u$ 一旦定稿，`dist[u]` 达到最小值 $\delta(s, u)$ 永不再减，所以每个顶点 $u$ 至多展开一次出边。全图每条边 $(u, v)$ 至多被检查松弛 1 次，从而全过程 `heappush` 总次数严格 $\le 1 + \lvert E \rvert$！
2. **堆最大体积受限于 $O(\lvert V \rvert^2)$，对数降幂压回** $O(\log \lvert V \rvert)$：任意时刻堆中元素数 $\lvert H \rvert \le 1 + \lvert E \rvert$。在简单有向图中 $\lvert E \rvert \le \lvert V \rvert^2$，因此单次堆操作代价为：
   $$O(\log \lvert H \rvert) = O\big(\log(\lvert V \rvert^2 + 1)\big) = O(2 \log \lvert V \rvert) = O(\log \lvert V \rvert)$$
3. **精确总时间界**：至多 $1 + \lvert E_s \rvert$ 次 `heappush` 和 `heappop`（记 $E_s$ 为从 `source` 可达的边集），每次 $O(\log \lvert V \rvert)$，叠加数组初始化 $\Theta(\lvert V \rvert)$ 与边遍历，单源紧致时间界为：
   $$O\big(\lvert V \rvert + \lvert E_s \rvert \log \lvert V \rvert\big) \le O\big((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert\big)$$
   与带原生 `decrease_key` 的二叉堆**渐近完全同阶**！空间复杂度为 $O(\lvert V \rvert + \lvert E \rvert)$。

```python
import heapq
from typing import List, Optional, Tuple


def dijkstra(
    n: int,
    adj: List[List[Tuple[int, float]]],
    source: int,
) -> Tuple[List[float], List[Optional[int]]]:
    """
    MIT 6.006 L13 标准堆优化 Dijkstra（Python heapq 懒惰删除模板）
    前提：所有边权重 w >= 0。
    参数：
        n: 顶点数，节点编号 0 .. n-1
        adj: 邻接表 adj[u] = [(v, w), ...]
        source: 源点编号
    返回：
        dist: dist[v] = delta(source, v)（不可达为 inf）
        parent: 最短路径树前驱数组（用于从终点回溯还原路径）
    复杂度：紧致单源时间 O(|V| + |E_s| log |V|) <= O((|V| + |E|) log |V|)，空间 O(|V| + |E|)
    """
    INF = float("inf")
    dist: List[float] = [INF] * n
    parent: List[Optional[int]] = [None] * n
    dist[source] = 0.0

    pq: List[Tuple[float, int]] = [(0.0, source)]

    while pq:
        d_u, u = heapq.heappop(pq)
        # 懒惰删除核心守卫：严格大于最新已知距离的元组必定是过期副本，直接跳过
        if d_u > dist[u]:
            continue

        # 走到此处说明 u 已正式定稿 (d_u == dist[u] == delta(source, u))
        for v, w in adj[u]:
            if w < 0:
                raise ValueError(f"Dijkstra precondition violated: edge ({u}, {v}) has w={w} < 0")
            nd = d_u + w
            if nd < dist[v]:
                dist[v] = nd
                parent[v] = u
                heapq.heappush(pq, (nd, v))

    return dist, parent
```

#### 6. 高频 LeetCode 变形建模实战（对齐 `phase1_checklist.md`）

在面试中，Dijkstra 很少直接问“求两点最短路”，而是把边权和路径聚合运算伪装成**时间、概率或体力瓶颈**。关键永远在于：**验证广义增量是否单调非减（对应非负前提），从而保住贪心切割证明！**

##### (1) `LC 743` 网络延迟时间（Network Delay Time）

- **建模**：$n$ 个节点（编号 $1 \dots n$），有向边 `times[i] = (u, v, w)` 且 $w \ge 0$。从节点 `k` 发送信号，所有节点都收到信号的最短时间即 $\max_{1 \le v \le n} \delta(k, v)$；若有任一节点不可达（$+\infty$），返回 `-1`。

```python
import heapq
from typing import List, Tuple


def network_delay_time(times: List[List[int]], n: int, k: int) -> int:
    adj: List[List[Tuple[int, int]]] = [[] for _ in range(n + 1)]
    for u, v, w in times:
        adj[u].append((v, w))

    INF = float("inf")
    dist = [INF] * (n + 1)
    dist[k] = 0
    pq: List[Tuple[int, int]] = [(0, k)]

    while pq:
        d_u, u = heapq.heappop(pq)
        if d_u > dist[u]:
            continue
        for v, w in adj[u]:
            nd = d_u + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))

    ans = max(dist[1:])
    return -1 if ans == INF else int(ans)
```

##### (2) `LC 1514` 概率最大的路径（Path with Maximum Probability）

- **建模与前提严格证明**：无向边附带成功概率 $p(u, v) \in [0, 1]$，目标是最大化路径边权**乘积** $\prod_{e \in P} p(e)$。
  忽略掉绝对走不通的 $p = 0$ 边，对其余边 $0 < p(e) \le 1$ 两边取负对数：
  $$\max \prod_{e \in P} p(e) \iff \max \sum_{e \in P} \ln p(e) \iff \min \sum_{e \in P} \big(-\ln p(e)\big)$$
  为什么能套用 Dijkstra？因为 $0 < p(e) \le 1 \implies \ln p(e) \le 0 \implies w'(e) = -\ln p(e) \ge 0$！**转化后的加法边权严格非负！**（注意：如果题目允许 $p(e) > 1$ 的放大倍率，则 $-\ln p(e) < 0$ 会直接变成负权边，Dijkstra 当场失效！）
- **工程无误差写法**：代码实现中无需真的去算 `math.log`，因为 $x \mapsto e^{-x}$ 在 $\mathbb{R}_{\ge 0}$ 上严格单调递减，直接在堆中存 `(-prob, u)` 做“最大概率优先队列”完全等价，还彻底避免了浮点对数截断误差与 `p=0` 定义域问题：

```python
import heapq
from typing import List, Tuple


def max_probability(
    n: int,
    edges: List[List[int]],
    succProb: List[float],
    start_node: int,
    end_node: int,
) -> float:
    adj: List[List[Tuple[int, float]]] = [[] for _ in range(n)]
    for (u, v), p in zip(edges, succProb):
        if p > 0.0:
            adj[u].append((v, p))
            adj[v].append((u, p))

    best = [0.0] * n
    best[start_node] = 1.0
    pq: List[Tuple[float, int]] = [(-1.0, start_node)]

    while pq:
        neg_p, u = heapq.heappop(pq)
        p_u = -neg_p
        if u == end_node:
            return p_u  # 第一次出队即为最大概率，可提前返回
        if p_u < best[u]:
            continue
        for v, p_uv in adj[u]:
            np = p_u * p_uv
            if np > best[v]:
                best[v] = np
                heapq.heappush(pq, (-np, v))

    return 0.0
```

##### (3) `LC 1631` 最小体力消耗路径（Path With Minimum Effort）

- **建模与前提严格证明**：$R \times C$ 网格四连通移动，一条路径的代价不是高度差之和，而是**路径上单步最大落差**：$f(P) = \max_{e \in P} \lvert h(u) - h(v) \rvert$，求左上到右下的最小可能路径代价（Minimax Path）。
- **为什么非加和目标依然满足 Dijkstra 贪心证明？**
  把路径合并二元运算从 $+$ 换成 $\max$：回顾 L13 切割证明中 $p = p_1 \circ (x, y) \circ p_2$ 的核心放缩步骤：
  $$f(p) = \max\big\{f(p_1),\, w(x,y),\, f(p_2)\big\} \ge \max\big\{f(p_1),\, w(x,y)\big\} \ge \text{effort}[y] \ge \text{effort}[u]$$
  只要合并运算符 $\oplus = \max$ 满足**单调扩展性质** $a \oplus b = \max(a, b) \ge a$（路径往后延伸时，最大落差只会保持或增大，绝不会变小），整个贪心定稿不变量便一字不差地严格成立！时间复杂度 $O(RC \log(RC))$。

```python
import heapq
import math
from typing import List, Tuple, Union


def minimum_effort_path(heights: List[List[int]]) -> int:
    rows, cols = len(heights), len(heights[0])
    effort: List[List[Union[int, float]]] = [[math.inf] * cols for _ in range(rows)]
    effort[0][0] = 0
    pq: List[Tuple[int, int, int]] = [(0, 0, 0)]

    while pq:
        e_u, r, c = heapq.heappop(pq)
        if r == rows - 1 and c == cols - 1:
            return e_u
        if e_u > effort[r][c]:
            continue
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                ne = max(e_u, abs(heights[r][c] - heights[nr][nc]))
                if ne < effort[nr][nc]:
                    effort[nr][nc] = ne
                    heapq.heappush(pq, (ne, nr, nc))

    return 0
```

---

> [!TIP]
> **首读停步线 B（L13 整讲验收线｜可先跳过 L14 选修，对齐 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 4 周与红线 2）**  
> **初刷阶段可直接在此停步！** 如果你当前正处于第 4 周学期主线（课业或面试时间紧），只要达到以下三条验收标准：  
> 1. 能合书口述 L13 强归纳证明，并精准指出哪一步用到了 $w \ge 0$；  
> 2. 能独立写出 Python `heapq` 懒惰删除模板并解释为何总复杂度不退化；  
> 3. 能独立敲通 `LC 743`、`LC 1514`（或 `LC 1631`），并做完 Part 3.3 自检题 **Q1–Q3（`[首读必做]`）**——  
> **即可先跳过下方 L14 全源最短路（Johnson）与 PS6**，直接切入下一篇 [[MIT6006-04-Week09-动态规划上中与SRTBOT|04_week09_L15_L16_dp_part1_2.md]] 推进动态规划 Part 1；待寒假复盘或冲刺高阶面试时，再回来一口气吃透 L14 势能重赋权！

### 2.2 `[完整掌握/进阶选修]` L14 & R14 全源最短路（APSP）与 Johnson 算法

> **说明**：虽然 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 建议在时间紧张时略过 L14 与 PS6，但 Johnson 算法完美串联了 **L11 三角不等式 + L12 Bellman-Ford + L13 Dijkstra**，是 MIT 6.006 图论算法设计思维（重赋权归约 Reduction）的最高结晶。下面给出完整的零跳步推导与实现。

#### 1. APSP 问题与两大朴素基线

- **问题定义（All-Pairs Shortest Paths, APSP）**：给定带权有向图 $G = (V, E)$，$w: E \to \mathbb{R}$（**允许存在负权边，也可能包含负权环**），对全图所有点对 $(u, v) \in V \times V$ 求出最短路径权重 $\delta(u, v)$（若存在负权环，至少需精确发现并报告“图含负权环”）。
- **直接复用单源算法的两种基线**：
  1. $\lvert V \rvert$ **次 Bellman-Ford**：以每个 $u \in V$ 为源点跑一次 L12 Bellman-Ford，总时间复杂度为：
     $$\lvert V \rvert \cdot O(\lvert V \rvert \lvert E \rvert) = O(\lvert V \rvert^2 \lvert E \rvert)$$
     即使在稀疏图（$\lvert E \rvert = \Theta(\lvert V \rvert)$）上也高达 $O(\lvert V \rvert^3)$；若为稠密图（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）更是直接炸到 $O(\lvert V \rvert^4)$！
  2. $\lvert V \rvert$ **次 Dijkstra（前提：边权全非负）**：若已知 $\forall e \in E,\ w(e) \ge 0$，跑 $\lvert V \rvert$ 遍斐波那契堆版 Dijkstra 仅需：
     $$O\big(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert\big)$$
     （用二叉堆则为 $O\big(\lvert V \rvert (\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert\big)$）。在稀疏图上这只需 $O(\lvert V \rvert^2 \log \lvert V \rvert)$，整整甩开 Bellman-Ford 一个 $\lvert V \rvert / \log \lvert V \rvert$ 因子！

**核心灵感**：能否先花 **至多一次 $O(\lvert V \rvert \lvert E \rvert)$ 的代价**把原图重赋权成一张**全部边权非负**且**保留全部最短路径**的新图，然后再痛快地跑 $\lvert V \rvert$ 次 Dijkstra？

#### 2. 为什么“全体边权加上常数 $C$”彻底失败？

初看最自然的想法是：设全图最小边权为 $-M < 0$，把每条边都平移加上常数 $C \ge M$，即 $w'(u, v) = w(u, v) + C \ge 0$。

**致命漏洞**：若一条从 $s$ 到 $t$ 的路径 $p$ 恰好包含 $k$ 条边，则平移后总权重变成：
$$w'(p) = \sum_{e \in p} \big(w(e) + C\big) = w(p) + k \cdot C$$
偏移量 $k \cdot C$ **不是常数，而是正比于路径跳数** $k$！这相当于隐蔽地惩罚“边数多”的绕路路径。

**最小 3 节点反例**：
构造 $V = \{s, a, t\}$，有向边如下：
- 直达边：$s \to t$，权重 $w(s, t) = 2$（边数 $k=1$）；
- 两步绕路：$s \to a$ 权重 $w(s, a) = 0$，$a \to t$ 权重 $w(a, t) = 0$（边数 $k=2$）。假设图另处存在一条权为 $-5$ 的边迫使你取平移常数 $C = 5$。
- **原图真实最短路**：$w(s \to a \to t) = 0 + 0 = 0 < 2 = w(s \to t)$，最优路径是 $s \to a \to t$。
- **全图加 $C = 5$ 后**：$w'(s \to t) = 2 + 5 = 7$，而 $w'(s \to a \to t) = (0+5) + (0+5) = 10$！
  新图中直达边 $7 < 10$ 反超变成最短路，**最短路径的结构遭到永久篡改！**

#### 3. 核心定理：势能函数重赋权（Potential Function Reweighting）

要想让偏移量**只取决于起点和终点、完全独立于中间经过了多少条边**，必须利用在路径求和中能够“首尾相消”的**望远镜差分结构**！

- **定义**：任给一个顶点上的实值**势能函数（Potential Function）** $h: V \to \mathbb{R}$，定义重赋权边权 $w_h: E \to \mathbb{R}$ 为：
  $$w_h(u, v) = w(u, v) + h(u) - h(v)$$

> **定理（重赋权保持最短路径与环权重，Johnson Reweighting Lemma）**：给定带权有向图 $G = (V, E)$、边权 $w: E \to \mathbb{R}$ 以及**任意**有限实值势能函数 $h: V \to \mathbb{R}$：
> 1. **最短路等价性**：对任意顶点对 $u, v \in V$，路径 $p$ 是关于 $w$ 的 $u \leadsto v$ 最短路径，**当且仅当** $p$ 是关于 $w_h$ 的 $u \leadsto v$ 最短路径；且新旧最短路权重严格满足：
>    $$\delta_h(u, v) = \delta(u, v) + h(u) - h(v)$$
> 2. **环权重不变性**：对图 $G$ 中任意有向环 $C$，新旧总权重完全相等：$w_h(C) = w(C)$。从而 $G$ 关于 $w$ 存在负权环，**当且仅当** $G$ 关于 $w_h$ 存在负权环。

**完整零跳步证明（望远镜求和 Telescoping Sum）**：

1. 设 $p = \langle v_0, v_1, \dots, v_k \rangle$ 为从 $u = v_0$ 到 $v = v_k$ 的任意一条有向路径（$k \ge 0$）。当 $k = 0$（空路径 $u=v$）时，$w_h(p) = 0 = w(p) + h(v_0) - h(v_0)$ 显然成立。当 $k \ge 1$ 时逐边展开新权和：
   $$
   \begin{aligned}
   w_h(p) &= \sum_{i=1}^{k} w_h(v_{i-1}, v_i) \\
   &= \sum_{i=1}^{k} \big(w(v_{i-1}, v_i) + h(v_{i-1}) - h(v_i)\big) \\
   &= \sum_{i=1}^{k} w(v_{i-1}, v_i) + \sum_{i=1}^{k} \big(h(v_{i-1}) - h(v_i)\big) \\
   &= w(p) + \big(h(v_0) - h(v_1)\big) + \big(h(v_1) - h(v_2)\big) + \dots + \big(h(v_{k-1}) - h(v_k)\big) \\
   &= w(p) + h(v_0) - h(v_k)
   \end{aligned}
   $$
   所有中间顶点的势能 $h(v_1), \dots, h(v_{k-1})$ 一正一负成对全部抵消，只剩起点势能 $h(u)$ 与终点势能 $-h(v)$！
2. 固定一对起终点 $(u, v)$，因为偏移量 $h(u) - h(v)$ 是一个**有限实常数**，完全不依赖路径 $p$ 的具体走法或边数 $k$，对所有 $u \leadsto v$ 路径取下确界立即得：
   $$\delta_h(u, v) = \inf_{p: u \leadsto v} w_h(p) = \inf_{p: u \leadsto v} \big(w(p) + h(u) - h(v)\big) = \delta(u, v) + h(u) - h(v)$$
   （若不可达双方均为 $+\infty$；若存在负环双方均为 $-\infty$。）因而两条路径谁大谁小的偏序关系在加减同一常数后丝毫不变，**最短路径集合完全重合**！
3. 再任取一条有向环 $C = \langle v_0, v_1, \dots, v_k \rangle$（其中 $v_k = v_0$）。直接代入第 1 步恒等式：
   $$w_h(C) = w(C) + h(v_0) - h(v_0) = w(C)$$
   故任意有向环在重赋权后总权一分不差，$w_h(C) < 0 \iff w(C) < 0$。$\blacksquare$

#### 4. 如何构造非负势能函数？超级源点 + 单次 Bellman-Ford

现在核心任务只剩一步：寻找一组**全部有限**的势能 $\{h(v)\}_{v \in V}$，使得对全图每条边 $(u, v) \in E$ 均满足：
$$w_h(u, v) = w(u, v) + h(u) - h(v) \ge 0 \iff h(v) \le h(u) + w(u, v)$$

**神来之笔**：上面右侧的不等式 $h(v) \le h(u) + w(u, v)$，与 L11 的**最短路径三角不等式** $\delta(x, v) \le \delta(x, u) + w(u, v)$ 长得一模一样！
但不能随便拿原图里的某个点当 $x$——因为可能有顶点从它不可达（$\delta = +\infty$ 导致 $h(u)-h(v)$ 出现 $\infty - \infty$），也可能有负权环藏在它无法到达的连通分量里。

**Johnson 的标准构造（增广图 $G'$）**:
- 引入一个全新**超级源点（Super-Source）** $x \notin V$，构造增广图 $G' = (V', E')$：
  $$V' = V \cup \{x\}, \qquad E' = E \cup \{(x, v) : v \in V\}$$
  所有新增有向边 $(x, v)$ 的权重统一设为 $w(x, v) = 0$（注意 $x$ 只有出边、**没有任何入边**）。
- 从超级源点 $x$ 出发，在 $G'$ 上运行 **1 次 Bellman-Ford 算法**。

**零跳步验证三大性质**：
1. **无死角负权环判定**：由于 $x$ 没有入边，任何经过 $x$ 的路径都不可能成环，故 $G'$ 的环集合与原图 $G$ 完全相同；又因为 $x$ 有直达边通往每个 $v \in V$，所以 $G$ 中的任何负权环必定是从 $x$ 可达的！因此：
   $$G \text{ 含负权环} \iff G' \text{ 中从 } x \text{ 可达某个负权环}$$
   一旦 Bellman-Ford 在第 $\lvert V' \rvert = \lvert V \rvert + 1$ 轮探测到可松弛边，即可立刻断定原图含负权环并报错终止。
2. **所有势能严格为有限实数**：若检测未发现负权环，则对每个 $v \in V$：
   - 一方面直达边 $(x, v)$ 给出了一步权重 $0$ 的路径，故 $\delta_{G'}(x, v) \le 0$；
   - 另一方面不存在从 $x$ 可达的负权环，故 $\delta_{G'}(x, v) > -\infty$。
   于是定义 $h(v) = \delta_{G'}(x, v)$，必有 $h(v) \in (-\infty, 0]$，**绝对不会出现** $\pm\infty$！
3. **重赋权边权严格非负**：在无负权环的 $G'$ 中，所有 $\delta_{G'}(x, \cdot)$ 有限，对任意原图边 $(u, v) \in E \subset E'$ 直接调用 L11 **三角不等式**：
   $$\delta_{G'}(x, v) \le \delta_{G'}(x, u) + w(u, v)$$
   代入 $h(u) = \delta_{G'}(x, u)$ 与 $h(v) = \delta_{G'}(x, v)$ 并移项，立刻得到：
   $$w_h(u, v) = w(u, v) + h(u) - h(v) \ge 0, \qquad \forall (u, v) \in E$$
   全部边权瞬间变正（或零）！$\blacksquare$

#### 5. Johnson 算法完整五步、精确复杂度与算法选型预览

- **Step 1（构造超级源点）**：构建增广图 $G' = (V \cup \{x\}, E \cup \{(x, v) : v \in V\})$，新增边权均为 $0$。
- **Step 2（单次 Bellman-Ford 求势能 & 判负环）**：从 $x$ 跑 1 次 Bellman-Ford（共 $\lvert V \rvert$ 轮松弛 + 第 $\lvert V \rvert + 1$ 轮检环）。若检测到负权环，返回 `None` / 报错退出；否则取 $h(v) = \delta_{G'}(x, v)$。
- **Step 3（重赋权）**：在原图 $G$ 上对每条边 $(u, v) \in E$ 计算 $w_h(u, v) = w(u, v) + h(u) - h(v) \ge 0$。
- **Step 4（$\lvert V \rvert$ 次 Dijkstra）**：去掉超级源点 $x$，在非负权图 $(V, E, w_h)$ 上依次以每个 $u \in V$ 为源点跑 1 次 Dijkstra，求得重赋权距离 $\delta_h(u, v)$ 与前驱树 `parent[u][v]`。
- **Step 5（势能反平移还原）**：对所有可达点对（$\delta_h(u, v) < +\infty$），通过重赋权公式反解出原图真实最短距离：
  $$\delta(u, v) = \delta_h(u, v) - h(u) + h(v)$$
  （若需还原路径，直接沿用 Step 4 所得的 `parent[u][v]` 回溯即可，因为最短路径本身未发生任何改变。）

**精确复杂度分析**（$\lvert V' \rvert = \lvert V \rvert + 1$，$\lvert E' \rvert = \lvert E \rvert + \lvert V \rvert$）：
- **Step 1 & 3 & 5**：分别为 $O(\lvert V \rvert + \lvert E \rvert)$、$O(\lvert E \rvert)$ 与 $O(\lvert V \rvert^2)$。
- **Step 2（1 次 Bellman-Ford）**：$O(\lvert V' \rvert \lvert E' \rvert) = O\big((\lvert V \rvert + 1)(\lvert E \rvert + \lvert V \rvert)\big) = O(\lvert V \rvert^2 + \lvert V \rvert \lvert E \rvert)$。
- **Step 4（$\lvert V \rvert$ 次 Dijkstra）**：
  - 使用 **斐波那契堆（理论最优）**：$\lvert V \rvert \cdot O(\lvert E \rvert + \lvert V \rvert \log \lvert V \rvert) = O(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert)$；
  - 使用 **二叉堆 / Python `heapq`（工程标准）**：$\lvert V \rvert \cdot O((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert) = O(\lvert V \rvert^2 \log \lvert V \rvert + \lvert V \rvert \lvert E \rvert \log \lvert V \rvert)$。
- **总时间复杂度**：上述 $\lvert V \rvert^2$ 项均被 $\lvert V \rvert^2 \log \lvert V \rvert$ 主导，因此：
  - **理论最优（斐波那契堆）**：$O\big(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert\big)$；
  - **Python `heapq` 实战版**：$O\big(\lvert V \rvert^2 \log \lvert V \rvert + \lvert V \rvert \lvert E \rvert \log \lvert V \rvert\big)$（连通图常记为 $O(\lvert V \rvert \lvert E \rvert \log \lvert V \rvert)$）；
  - **空间复杂度**：输出距离矩阵与前驱矩阵占 $O(\lvert V \rvert^2)$，加上邻接表共 $O(\lvert V \rvert^2 + \lvert E \rvert)$。

> **稀疏图 vs 稠密图选型（预告 L17 Floyd-Warshall）**：
> - **稀疏图（$\lvert E \rvert = O(\lvert V \rvert)$）**：Johnson 耗时 $O(\lvert V \rvert^2 \log \lvert V \rvert)$，**碾压** L17 基于 DP 的 Floyd-Warshall（$O(\lvert V \rvert^3)$）与 $\lvert V \rvert$ 次 Bellman-Ford（$O(\lvert V \rvert^3)$）！
> - **稠密图（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）**：二叉堆版 Johnson 升至 $O(\lvert V \rvert^3 \log \lvert V \rvert)$，反而慢于 Floyd-Warshall 的 $O(\lvert V \rvert^3)$；即使换用斐波那契堆同为 $O(\lvert V \rvert^3)$，L17 Floyd-Warshall 极简三重数组循环的常数也远低于 Johnson。

#### 6. Johnson 算法完整 Python 3 实现

```python
import heapq
from typing import List, Optional, Tuple


def johnson(
    n: int,
    edges: List[Tuple[int, int, float]],
) -> Optional[Tuple[List[List[float]], List[List[Optional[int]]]]]:
    """
    MIT 6.006 L14 全源最短路 Johnson 算法
    支持任意实权有向边（允许负权边）并精确检测全图任意角落的负权环。
    参数：
        n: 顶点数 (0 .. n-1)
        edges: 有向边列表 [(u, v, w), ...]
    返回：
        若存在负权环，返回 None；
        否则返回 (dist_matrix, parent_matrix)：
          dist_matrix[u][v] = 真实最短路权重 delta(u, v)（不可达为 inf）
          parent_matrix[u][v] = 以 u 为源点时到达 v 的前驱节点
    复杂度：时间 O(|V|^2 log |V| + |V||E| log |V|)（使用 heapq），空间 O(|V|^2 + |E|)
    """
    INF = float("inf")
    super_src = n

    # Step 1: 构造增广图 G'（加入超级源点 super_src = n 以及权 0 出边 (n, v)）
    aug_edges: List[Tuple[int, int, float]] = list(edges)
    for v in range(n):
        aug_edges.append((super_src, v, 0.0))

    # Step 2: 从 super_src 跑 1 次 Bellman-Ford（共 n+1 个点 -> n 轮松弛 + 第 n+1 轮检环）
    h: List[float] = [INF] * (n + 1)
    h[super_src] = 0.0

    for _ in range(n):
        updated = False
        for u, v, w in aug_edges:
            if h[u] != INF and h[u] + w < h[v]:
                h[v] = h[u] + w
                updated = True
        if not updated:
            break

    # 若第 n+1 轮仍可松弛，证明原图存在负权环
    for u, v, w in aug_edges:
        if h[u] != INF and h[u] + w < h[v]:
            return None

    # Step 3: 用势能 h 构造非负重赋权图 w_h(u, v) = w + h[u] - h[v] >= 0
    adj_reweighted: List[List[Tuple[int, float]]] = [[] for _ in range(n)]
    for u, v, w in edges:
        w_h = w + h[u] - h[v]
        # 浮点运算极小负误差兜底保护（纯整数输入下严格精确 >= 0）
        if w_h < 0 and abs(w_h) < 1e-12:
            w_h = 0.0
        adj_reweighted[u].append((v, w_h))

    # Step 4 & Step 5: 对每个源点 s 跑 1 次 Dijkstra 并用 h 反平移还原真实距离
    dist_matrix: List[List[float]] = [[INF] * n for _ in range(n)]
    parent_matrix: List[List[Optional[int]]] = [[None] * n for _ in range(n)]

    for s in range(n):
        d_h = [INF] * n
        par: List[Optional[int]] = [None] * n
        d_h[s] = 0.0
        pq: List[Tuple[float, int]] = [(0.0, s)]

        while pq:
            cur_d, u = heapq.heappop(pq)
            if cur_d > d_h[u]:
                continue
            for v, w_h in adj_reweighted[u]:
                nd = cur_d + w_h
                if nd < d_h[v]:
                    d_h[v] = nd
                    par[v] = u
                    heapq.heappush(pq, (nd, v))

        for v in range(n):
            if d_h[v] != INF:
                dist_matrix[s][v] = d_h[v] - h[s] + h[v]
        parent_matrix[s] = par

    return dist_matrix, parent_matrix
```

---

## Part 3：高危易错坑与反例 + 一屏速查表 + 合书脱稿自检

> 本部分依然 **100% 不含** `Problem Session 7`、`Quiz 2 Review` 与 `Problem Set 6` 的剧透，仅用于击破正课证明与工程实现的致命幻觉。

### 3.1 高危易错坑与最小反例清单（4 条）

1. **陷阱一：认为“只要没有负权环，存在负权边也能跑 Dijkstra”**
   - **错觉**：“没有负权环就不会死循环，最短路也有限，Dijkstra 顶多把路径多绕一下吧？”
   - **最小 3 节点反例（无任何环，甚至是 DAG！）**：
     设 $V = \{s, a, b\}$，有向边 $s \to a$ 权 **$2$**、$s \to b$ 权 **$5$**、$b \to a$ 权 **$-4$**。
     - 真实最短路：$\delta(s, a) = \min(2,\ 5 + (-4)) = 1$（经过 $s \to b \to a$）。
     - **Dijkstra 崩溃过程**：第 1 步 $s$ 出队定稿并松弛出 $d[a]=2,\ d[b]=5$；第 2 步队列中 $d[a]=2 < d[b]=5$，于是 $a$ **抢先出队并被错误地永久定稿为** $2$；第 3 步 $b$ 出队时虽发现 $5 + (-4) = 1 < 2$，但标准 Dijkstra 中 $a$ 已移出优先队列并定稿，永远错失修正机会！
     - **面试追问补充**：若有人提议“那我取消定稿集合限制，允许被松弛的 $a$ 重新入队再跑呢？”——算法虽然能收敛出正确答案，但可以构造出一连串三角形链式负权边，诱使程序按指数级次数反复重入队，把时间复杂度打爆成 **$\Omega(2^{\lvert V \rvert / 2})$**！

2. **陷阱二：APSP 中用“全体边权加上固定常数 $C$”来消除负权**
   - **错觉**：“先把所有边加上 $C = -\min w$ 变成非负，跑完 $\lvert V \rvert$ 次 Dijkstra 再把结果减去几个 $C$ 就行了。”
   - **最小 3 节点反例**：
     设 $V = \{s, a, t\}$，边 $s \to t$ 权 $2$、$s \to a$ 权 $0$、$a \to t$ 权 $0$（设全图别处有一条 $-5$ 的边迫使你加 $C=5$）。
     - 原图 $s \leadsto t$ 最短路是 $s \to a \to t$（总权 $0 < 2$）。
     - 全体加 $5$ 后：$w'(s \to t) = 7$，而 $w'(s \to a \to t) = 5 + 5 = 10$！
     直达边反超成了最短路，**不同跳数的路径被加上了不公平的 $k \cdot C$ 惩罚**，且仅靠最终距离也根本不知道一条路径到底包含多少条边。

3. **陷阱三：Python `heapq` 懒惰删除忘写 `if d_u > dist[u]: continue`（或写错 `visited` 时机）**
   - **错觉**：“就算不跳过陈旧副本，新松弛时的 `if nd < dist[v]` 也会过滤掉无效值，结果照样对，顶多慢一点点吧？”
   - **复杂度爆炸与逻辑反例**：
     1. 若不写 `if d_u > dist[u]: continue`：构造一个“扇形前置图 + 星形后置图”——源点 $s$ 通过 $k = \Theta(\lvert V \rvert)$ 条递减权重的路径连向枢纽点 $u$（使 $u$ 的距离被依次松弛并入堆 $k$ 次），而 $u$ 本身又有 $\Theta(\lvert V \rvert)$ 条出边。没有 `continue` 拦住陈旧副本时，$u$ 每弹出 1 次旧副本就会把它的 $\Theta(\lvert V \rvert)$ 条出边全部重扫一遍，若多层串联可直接导致大量无效出边重扫，破坏 $O((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert)$ 上界！
     2. 另一个致命实现错误是把“用 `visited` 集合取代 `d_u > dist[u]`”写错位置：**在 `heappush` 入队时就顺手写了 `visited.add(v)`**——一旦 $v$ 先以一条较差的绕远距离入堆并被标记已访问，后面发现更短路径时就被错误拦截，直接算错结果！（`visited` 只能在 `heappop` 出堆定稿时检查和标记，不可在 `heappush` 时标记；直接用 `if d_u > dist[u]: continue` 更加不易写错。）

4. **陷阱四：盲信“Johnson 在所有图上都比 Bellman-Ford 或 Floyd-Warshall 快”**
   - **错觉**：“既然 Johnson 是专门优化全源最短路的，任何图跑 APSP 无脑上 Johnson 就对了。”
   - **稠密图反例核算**：当图是稠密图（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）时：
     - 工程常用二叉堆（`heapq`）版 Johnson 的时间复杂度是 $O(\lvert V \rvert \lvert E \rvert \log \lvert V \rvert) = O(\lvert V \rvert^3 \log \lvert V \rvert)$，**比 L17 的 Floyd-Warshall（$O(\lvert V \rvert^3)$）整整多了一个 $\log \lvert V \rvert$ 因子**！
     - 即使动用极其难写的斐波那契堆压到 $O(\lvert V \rvert^3)$，指针和堆维护开销依然远高于 Floyd-Warshall 极度缓存友好的三重连续数组循环；而若原图边权本就全非负且稠密，跑 $\lvert V \rvert$ 遍**直接寻址数组版 Dijkstra** 也只要极简常数的 $O(\lvert V \rvert^3)$，完全不需要跑一遍 $O(\lvert V \rvert^3)$ 的 Bellman-Ford 预处理！

---

### 3.2 一屏速查表（L11–L14 最短路全家桶对比）

| 算法 / 队列实现 | 求解问题 | 边权与图结构前提 | 最坏时间复杂度 | 额外空间 | 核心适用场景与关键备注 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DAG Relaxation（L11）** | 单源 SSSP | 无有向环（允许负权边） | $O(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 有向无环图唯一最优；取负可求 DAG 最长路 |
| **Bellman-Ford（L12）** | 单源 SSSP | 任意实权（可检测可达负环） | $O(\lvert V \rvert \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 含负权边通用底座；`prev_d` 版解限跳最短路 |
| **Dijkstra（直接数组）** | 单源 SSSP | **严格** $w(u, v) \ge 0$ | $O(\lvert V \rvert^2)$ | $O(\lvert V \rvert)$ | **稠密图 $\lvert E \rvert = \Theta(\lvert V \rvert^2)$ 最优**，无 $\log$ 因子 |
| **Dijkstra（二叉堆 / `heapq`）** | 单源 SSSP | **严格** $w(u, v) \ge 0$ | $O((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert)$ | $O(\lvert V \rvert + \lvert E \rvert)$ | **实战默认首选**；懒惰删除 `d_u > dist[u]` 必加 |
| **Dijkstra（斐波那契堆）** | 单源 SSSP | **严格** $w(u, v) \ge 0$ | $O(\lvert E \rvert + \lvert V \rvert \log \lvert V \rvert)$ | $O(\lvert V \rvert)$ | 比较模型理论渐近最优（摊还 $O(1)$ 改键） |
| **Johnson（二叉堆版）** | 全源 APSP | 任意实权（超源点判全图负环） | $O(\lvert V \rvert^2 \log \lvert V \rvert + \lvert V \rvert \lvert E \rvert \log \lvert V \rvert)$ | $O(\lvert V \rvert^2 + \lvert E \rvert)$ | 工程稀疏图 APSP；反平移 $\delta = \delta_h - h(u) + h(v)$ |
| **Johnson（斐波那契堆版）** | 全源 APSP | 任意实权（超源点判全图负环） | $O(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert)$ | $O(\lvert V \rvert^2)$ | **稀疏图理论最优 APSP**（胜过 $O(\lvert V \rvert^3)$） |
| **Floyd-Warshall（L17 预告）** | 全源 APSP | 任意实权（对角线 `< 0` 判负环） | $O(\lvert V \rvert^3)$ | $O(\lvert V \rvert^2)$ | **稠密图 APSP 首选**，三重循环代码极简、常数极小 |

---

### 3.3 合书脱稿自检题（5 题，先独立纸推再点开核对）

1. **`[首读必做]` 【Dijkstra 核心证明】** 合上笔记，完整默写 Dijkstra 贪心定稿正确性的强归纳证明：当从队列弹出未定稿集合中键值最小的 $u$ 时，如何严格证明此时必有 $d[u] = \delta(s, u)$？（请精准指出证明中哪一步依赖了 $w \ge 0$，并构造一个无负环但有负权边导致算法出错的 3 节点最小反例。）

   > [!tip]- 展开核对核心要点
   > 1. **基础步（$k=1$）**：第 1 次弹出源点 $s$，由非负边权可知任意绕回 $s$ 的环权 $\ge 0$，故 $\delta(s,s)=0=d[s]$。
   > 2. **归纳步**：先处理 $d[u]=+\infty$（若可达必有跨界边 $(x,y)$ 且 $x \in S$ 已松弛过出边，故 $d[y] < +\infty$ 矛盾）。对 $d[u]<+\infty$，假设 $d[u] > \delta(s,u)$，取一条最短路径 $p: s \leadsto u$，因其起点 $s \in S$、终点 $u \notin S$，沿路必有首次离开 $S$ 的边 $(x,y)$（$x \in S,\ y \notin S$），拆分 $p = p_1 \circ (x,y) \circ p_2$。
   > 3. **关键放缩链**：由最优子结构与归纳假设 $d[x] = \delta(s,x) = w(p_1)$；$x$ 曾松弛过 $(x,y)$ 故 $d[y] \le d[x] + w(x,y) = w(p_1) + w(x,y)$；**调用 $w \ge 0$ 得** $w(p_2) \ge 0$，故 $d[y] \le w(p) = \delta(s,u)$；再由队列选出最小的 $u$ 得 $d[u] \le d[y] \le \delta(s,u) < d[u]$，矛盾。
   > 4. **3 节点无环反例**：$s \to a: 2,\ s \to b: 5,\ b \to a: -4$。$a$ 先以 $2$ 出队定稿，错过经 $b$ 得到的 $1$。

2. **`[首读必做]` 【队列选型与懒惰删除】** 分别写出直接数组、二叉堆、斐波那契堆下 Dijkstra 的复杂度公式，并说明为什么 Python `heapq` 允许重复入堆做懒惰删除不会退化到 $O(\lvert E \rvert^2 \log \lvert E \rvert)$？如果错误地把 `visited` 标记放在 `heappush` 处会发生什么？

   > [!tip]- 展开核对核心要点
   > 1. 数组 $O(\lvert V \rvert^2)$（稠密图最快）、二叉堆 $O((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert)$、斐波那契堆 $O(\lvert E \rvert + \lvert V \rvert\log \lvert V \rvert)$。
   > 2. 懒惰删除守卫 `if d_u > dist[u]: continue` 保证每个顶点至多展开一次出边（仅在真正定稿值出队时展开，且 `if nd < dist[v]` 为严格小于防止同值重复入堆），因此全图 `heappush` 总次数 $\le 1 + \lvert E \rvert$。简单图中 $\lvert E \rvert \le \lvert V \rvert^2 \implies \log \lvert H \rvert = O(\log \lvert V \rvert^2) = O(\log \lvert V \rvert)$，总时间严格锁在 $O((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert)$。
   > 3. 若在 `heappush` 时就标记 `visited`，第一次通过绕远路径给某点入队后，后续更短的路径再也无法更新并入队，直接算出错误答案。

3. **`[首读必做]` 【变形边权适配边界】** 判断以下三种路径问题能否直接用 Dijkstra，并给出理由：(a) 每条边有概率 $p \in (0,1]$ 求乘积最大路径（`LC 1514`）；(b) 每条边权为任意正实数（允许 $w > 1$）求乘积最大路径；(c) 每条边非负，求“路径上最大边权最小化”路径（`LC 1631`）。

   > [!tip]- 展开核对核心要点
   > - **(a) 可以**：取 $-\ln p$ 把乘积最大转化为和最小，因 $0 < p \le 1 \implies -\ln p \ge 0$，满足非负加和前提（工程用 `(-prob, u)` 大根堆等价且免对数误差）。
   > - **(b) 不可以**：当允许 $w > 1$ 时，$-\ln w < 0$ 等价于出现**负权边**（甚至出现积 $> 1$ 的正乘积环，等价于负权环），贪心定稿当场失效。
   > - **(c) 可以**：虽然目标函数不是加法而是 $\max$，但合并运算 $\max(a, b) \ge a$ 满足单调非减扩展性，原证明中 $f(p_1 \circ (x,y) \circ p_2) \ge f(p_1 \circ (x,y)) \ge d[y] \ge d[u]$ 依然原封不动成立。

4. **`[L14 进阶]` 【势能重赋权定理】** 不看笔记写出 $w_h(u,v) = w(u,v) + h(u) - h(v)$ 的望远镜求和公式，分别证明“最短路集合不变”与“环权重不变”；并说明为什么统一给所有边加常数 $C$ 不行。

   > [!tip]- 展开核对核心要点
   > 1. 对任意路径 $p=\langle v_0,\dots,v_k\rangle$，$w_h(p) = \sum_{i=1}^k (w(v_{i-1},v_i)+h(v_{i-1})-h(v_i)) = w(p) + h(v_0) - h(v_k)$。因固定起终点后 $h(v_0)-h(v_k)$ 是与路径细节及边数无关的常数，故最小化 $w(p)$ 当且仅当最小化 $w_h(p)$，且 $\delta_h(u,v)=\delta(u,v)+h(u)-h(v)$。
   > 2. 对环 $C$ 有 $v_k=v_0 \implies w_h(C) = w(C) + h(v_0) - h(v_0) = w(C)$，负权环存在性完全不变。
   > 3. 统一加常数 $C$ 使 $k$ 边路径变成 $w(p) + kC$，偏向少边路径；3 节点反例：$s \to t:2$ vs $s \to a \to t: 0+0$，加 $C=5$ 后 $7 < 10$ 翻转最短路。

5. **`[L14 进阶]` 【超级源点与算法选型】** 为什么 Johnson 中新增超级源点 $x$ 连出 $0$ 权边跑 1 次 Bellman-Ford 并取 $h(v)=\delta_{G'}(x,v)$ 就能一次性搞定全图负环检测、保证 $h(v)$ 有限且使 $w_h \ge 0$？稠密图求 APSP 时为什么常放弃 Johnson 改选 L17 Floyd-Warshall？

   > [!tip]- 展开核对核心要点
   > 1. $x$ 无入边不会产生新环，同时有边连向全图每一个 $v \in V$，因此 $G$ 中任意位置的负权环都从 $x$ 可达，一次 Bellman-Ford 即可无死角检测。
   > 2. 若无负环，每点存在 $0$ 权直达路径且无负环拉低，故 $h(v) = \delta_{G'}(x, v) \in (-\infty, 0]$ 严格有限。对任意原边 $(u,v)$，由 L11 三角不等式 $\delta_{G'}(x,v) \le \delta_{G'}(x,u) + w(u,v)$ 移项立得 $w_h(u,v) = w(u,v) + h(u) - h(v) \ge 0$。
   > 3. 当图稠密（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）时，二叉堆版 Johnson 为 $O(\lvert V \rvert^3 \log \lvert V \rvert)$ 慢于 Floyd-Warshall 的 $O(\lvert V \rvert^3)$；即使用斐波那契堆压到同阶 $O(\lvert V \rvert^3)$，Floyd-Warshall 的连续二维数组三重循环常数也小得多。

---

## Part 4：⚠️ 防剧透隔离区——本周 Problem Session 7 / Quiz 2 Review / Problem Set 6 建模引导

> [!WARNING]
> **防剧透停步警示（STOP BEFORE OPENING）**  
> 本区仅用于 MIT 6.006 Spring 2020 Week 8 独立练习与复盘的启发式辅助，覆盖 **`Problem Session 7`**、**`Quiz 2 Review`** 与 **`Problem Set 6`**。  
> **严格执行 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 30 分钟独立思考红线**：未在草稿纸上独立尝试建图、推导状态或编写代码满 **20–30 分钟** 前，**严禁点开下方折叠框**！卡壳时每次只允许先打开 **Level 1**，合上笔记自行推进后再决定是否查看下一级。

---

### 一、`Problem Session 7` 建模引导（带附加约束的路径优化与模型转化）

> **练习目标**：训练如何处理“带有额外资源约束、状态切换或分段规则”的路径最优化变体题，学会先诊断为何直接套用基础模型会失效，再完成无损等价转化。

> [!question]- Level 1：破冰方向提示（Socratic 诊断追问——先独立思考 30 分钟再点开）
> 1. 两次走到同一个物理位置（顶点 $u$），但当时手头拥有的附加条件或剩余资源（例如是否用过一次免费券、当前剩余电量、上一步切换模式）不同时，后续合法选择与最优总代价一定相同吗？
> 2. 如果只用单一标量 `dist[u]` 记账，在决策时究竟丢失了哪一块导致“无后效性”坍塌的信息？你应该去魔改算法底层代码，还是试着重新定义“什么是图里的一个节点”？
> 3. 在新的节点与转移规则下，请自检两条底线：(a) 是否存在任意一步“倒贴代价”的负权转移？(b) 若总代价不是求和，路径延伸时目标函数是否仍满足单调非减？

> [!tip]- Level 2：核心建模骨架（State-Space `(u, state)` 拆点与 Dijkstra 骨架）
> 1. **三步状态图构造骨架（State-Space Duplication）**：
>    - **复合顶点集** $V'$：把原顶点 $u$ 与决定未来合法转移的最小离散状态标签 `state` 打包为 $(u, s)$（若有 $K$ 种状态即复制为 $K$ 层图）；
>    - **同层与跨层有向边** $E'$：
>      - **同层移动边**：状态 $s$ 下走原边 $(u, v)$ 不改变状态且花费 $w$ $\implies (u, s) \xrightarrow{w} (v, s)$；
>      - **跨层跃迁边**：使用一次特权、换乘或更新计数使状态从 $s \to s'$ 并花费 $c$ $\implies (u, s) \xrightarrow{c} (v, s')$；
>    - **起终点与标准求解**：所有边权非负时，直接从唯一初始状态 $(u_{\text{start}}, s_0)$ 出发调用标准堆优化 **Dijkstra**（无需魔改算法本身），答案在目标顶点对应全部合法终态 $\min_{s \in S_{\text{valid}}} \delta((u_{\text{start}}, s_0), (u_{\text{end}}, s))$ 中取最小（或连向超级汇点）。
> 2. **隐式状态懒构建**：工程写代码时无需预先实例化 $\lvert V \rvert \times K$ 全图，直接以 `(u, s)` 作哈希字典键、`heapq` 存 `(d, u, s)`，出堆时现场生成合法后继状态即可。

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **正确性验证清单**：
>    - **双射证明（Bijection）**：原问题任一合法方案必须唯一对应新图 $G'$ 中一条从初始态到合法终态的路径且总代价相等，反之亦然。
>    - **非负前提核查**：务必核对每类转移边（尤其是优惠减免边）权重是否严格 $\ge 0$；若局部产生负权转移，立即弃用 Dijkstra 改用 L12 Bellman-Ford。
> 2. **复杂度核对规范**：
>    - 切忌笼统写“$O(\lvert E \rvert \log \lvert V \rvert)$”，必须基于**新状态图**写出 $\lvert V' \rvert = K \lvert V \rvert$ 与 $\lvert E' \rvert$（通常为 $O(K(\lvert V \rvert + \lvert E \rvert))$），得出整体复杂度 $O((\lvert V' \rvert + \lvert E' \rvert)\log \lvert V' \rvert)$；若状态维度是数值上界（如预算 $B$），需指明属于伪多项式规模。

---

### 二、`Quiz 2 Review` 综合判题与模型路由指南（L9–L14 图算法总检）

> **练习目标**：MIT 6.006 阶段性重头戏 `Quiz 2` 覆盖图论全主线（L9–L14）。建议先限时 45–60 分钟独立刷完官网 `Quiz 2 Review` 样题，再逐层打开下方诊断追问核对盲区。

> [!question]- Level 1：破冰方向提示（面对陌生图论题先问自己的 4 个诊断问题）
> 1. 题干究竟在问“连通性 / 判环 / 合法依赖排序”，还是在问“带权或计步的最优路径”？前者应该去检查图的哪种遍历序与边分类？
> 2. 若求最优路径，先快速盘点图的两项结构特征：(a) 边权是否全部相等（或无权）？(b) 图中是否存在有向环（含按时间、坐标严格递增构成的隐式无环结构）？
> 3. 若允许带环且边权不等，继续追问两件事：(a) 是否存在任意负权边，或显式的“至多 $k$ 步”限制？(b) 在所有边权非负时，图属于稀疏图（$\lvert E \rvert = O(\lvert V \rvert)$）还是极度稠密图（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）？
> 4. 如果出现“多起点”“多终点”或“求所有点到同一固定终点的最短路”，能不能不改写任何算法源码，仅通过改造图的起终点或边向完成化归？

> [!tip]- Level 2：核心建模骨架（L9–L14 算法选型路由与四大图变换武器）
> 1. **核心算法选型路由表**：
>    - **存在性 / 判环 / 拓扑序** $\implies$ **L10 DFS**（三色 `visiting/visited` 判环 + 逆后序拓扑）；
>    - **无权或等权最短路** $\implies$ **L9 BFS**（$O(\lvert V \rvert + \lvert E \rvert)$）；
>    - **有向无环图（显式或隐式 DAG）** $\implies$ **L11 DAG Relaxation**（$O(\lvert V \rvert + \lvert E \rvert)$，允许负权与取反求最长路）；
>    - **带环一般图单源**：全非负且稀疏 $\implies$ **堆优化 Dijkstra**；全非负且稠密 $\implies$ **直接数组版 Dijkstra（$O(\lvert V \rvert^2)$）**；含负权边或限跳数 $\implies$ **L12 Bellman-Ford**；
>    - **全源 APSP（含负权且稀疏）** $\implies$ **L14 Johnson**。
> 2. **四大无损图归约（Reduction）武器**：
>    - **超级源点 / 超级汇点**：处理多起点、多终点或异构初始启动费 $c(v)$；
>    - **全边反向建图** $G^T$：将“全图所有点到固定终点 $t$”翻转为从 $t$ 出发的单源问题；
>    - **拆分顶点（Vertex Splitting）**：把点权 $c(v)$ 拆为内部边 $(v_{\text{in}}, v_{\text{out}})$ 权 $c(v)$ 化归回标准边权图；
>    - **字典序复合键 `(dist, hops)`**：打破同距离平局（如求最短路中跳数最少者）。

> [!success]- Level 3：正确性关键转折与复杂度核对要点（Quiz 失分高频检查）
> 1. 把**有向图判环**写成跟无向图一样的单布尔 `visited`（漏掉递归栈 `visiting` 标记）；
> 2. 看到“带环图求最长路”不加诊断就直接把边权取负：先区分**允许重复顶点（walk）还是要求简单路径（simple path）**，再看取反后的边权结构——只有当原图全为 $w \le 0$（例如 `LC 1514` 对 $p_e \in (0, 1]$ 取 $-\ln p_e \ge 0$）时，取反后甚至能在含环图上安全跑 Dijkstra；若原图存在正权环，取反会造出负权环，Bellman-Ford 只能给出可无限绕环的 $-\infty$，无法强制求解“不能重复经过顶点的最长简单路径”（NP-Hard）；
> 3. 忘记图不连通场景或漏写复杂度中的孤立顶点项（规范写法为 $O((\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert)$）；
> 4. 题设给出稠密图 $\lvert E \rvert = \Theta(\lvert V \rvert^2)$ 且要求 $O(\lvert V \rvert^2)$ 时，忘记从二叉堆切换为**直接寻址数组版 Dijkstra**。

---

### 三、`Problem Set 6` 建模引导（带权最短路进阶变形与全源视角）

> **优先级提醒**：根据 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第二条红线，学期中时间吃紧时**可跳过 PS6 与 L14 专注主线**；若你正在按全套零跳步标准攻克 PS6，请严格先独立纸推 30 分钟后再逐层点开下方引导。

> [!question]- Level 1：破冰方向提示（Socratic 诊断追问——先独立思考 30 分钟再点开）
> 1. 当题目看似存在“补贴/折扣/负权边”却要求比多次慢速松弛更高的效率时，先自问：这些负权能否被一组只依赖于顶点的“相对标高（偏移值）”一次性抵消成非负，同时不扭曲任意路径之间的胜负排序？
> 2. 如果先前已经针对某个源点算出了一组满足三角不等式的合法最短距离，当图发生极小局部变化或仅更换查询源点时，这组既有距离能否充当免费的预处理凭证，帮后续查询避开从零重算？
> 3. 当所有边权都落入很小范围的非负整数 $\{0, 1, \dots, W\}$、且时间目标要求突破对数因子 $\log \lvert V \rvert$ 时：为什么不必非要用基于比较的树堆？如果直接按当前整数距离分桶存放节点，单调推进指针会不会回头？

> [!tip]- Level 2：核心建模骨架（势能复用与 Dial 桶队列骨架）
> 1. **已有最短距离作势能 $h$（增量重赋权骨架）**：
>    - 若已通过一次 Bellman-Ford 得到某固定源点 $s_0$ 到全图可达点的有限距离 $h(v) = \delta(s_0, v)$（若非全图可达则仍需超级源点），利用 L14 重赋权 $w_h(u, v) = w(u, v) + h(u) - h(v) \ge 0$ 即可把后续其他源点查询全部切换为 **Dijkstra**。
>    - **警觉**：若原图新增了负权边或旧边权被**调小**，旧势能可能破坏三角不等式，必须重检或重跑 Bellman-Ford。
> 2. **小整数边权桶队列（Dial's Algorithm）骨架**：
>    - 当 $w(u, v) \in \{0, 1, \dots, W\}$ 时，有限最短路距起点不超过 $W(\lvert V \rvert - 1)$。用长度 $M = W \lvert V \rvert + 1$（或长度 $W+1$ 的循环桶）数组 `buckets[d]` 替代堆：插入与更新仅 $O(1)$，单调指针 `cur_d` 扫过空桶总步数不超过 $O(W \lvert V \rvert)$，使总时间压至 **$O(W\lvert V \rvert + \lvert E \rvert)$**。

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **正确性验证细节**：
>    - 使用 **Johnson 重赋权**时，务必确认超级源点连向**全部** $v \in V$ 以覆盖孤立负环并保证 $h(v) \in (-\infty, 0]$ 有限；还原距离严格写作 **$\delta(u, v) = \delta_h(u, v) - h(u) + h(v)$**（符号一旦写反，非源点全错）。
>    - 使用 **桶队列（Dial's Algorithm）** 时，若某点距离缩小并插入新桶，旧桶中残留的同名节点必须配以 `if d_u > dist[u]: continue` 惰性跳过，且严格依赖 $w \ge 0$ 保证 `cur_d` 绝不向左回退。
> 2. **工程边界必测清单**：不可达点保持 `inf` 不做减法还原、负自环 $w(u, u) < 0$ 直接报负环而正自环忽略、平行重边兼容处理。
