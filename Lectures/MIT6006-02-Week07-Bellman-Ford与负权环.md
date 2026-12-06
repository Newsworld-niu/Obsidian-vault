---
categories:
  - "[[Lectures]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
order: 2
chapter: "Week 7 (L12)"
topics:
  - "[[Bellman-Ford]]"
  - "[[Shortest Paths]]"
status: learning
created: 2026-11-22
updated: 2026-11-22
last_reviewed:
---

# 02｜Week 7：Bellman-Ford 算法、分层 DAG 展开与负权环完整传播（L12 & R12）

> **OCW 周次**：Week 7（对应 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 3 周核心任务）  
> **讲次**：Lecture 12 & Recitation 12（Bellman-Ford）  
> **优先级**：`[QR 高频重点]`（单源最短路通用底座 + 步数限制 DP + 套汇/负环检测原型）  
> **前后衔接**：总导航 [[MIT6006-00-学习导航与官方资源指南|00_README_roadmap_and_resources.md]] ｜ 上一篇 [[MIT6006-01-Week06-DFS与带权DAG最短路|01_week06_L10_L11_dfs_weighted_sp.md]] ｜ 下一篇 [[MIT6006-03-Week08-Dijkstra与Johnson全源最短路|03_week08_L13_L14_dijkstra_johnson.md]]  
> **防剧透声明**：**Part 1–3 为 100% 无剧透正课精讲与通用方法论**；Week 7 独立练习（`Problem Session 6`、`Quiz 1`、`Problem Set 5`）全部隔离在文末 **Part 4** 折叠区。

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 不看笔记说明 MIT 6.006 如何把任意可能含环的带权图 $G$ 展开成 $(\lvert V \rvert + 1)$ 层图 $G'$，证明 $G'$ 严格无环且精确编码 $k$-边受限最短路 $\delta_k(s, v)$，并解释由此导出 Bellman-Ford 时为何只需运行 $\lvert V \rvert - 1$ 轮（无可达负环前提下） → [[#1. $k$-边受限最短路定义与分层图构造]]、[[#3. 从 $G'$ 上的 DAG Relaxation 推出 Bellman-Ford 与空间压缩]]
> 2. 为什么第 $\lvert V \rvert$ 轮松弛后仅把本轮距离继续变小的节点 $v$ 标成 $-\infty$ 是错误的？构造一个反例说明哪些受负环影响的节点在第 $\lvert V \rvert$ 轮根本不会被松弛，并写出完整检测与全图传播 $-\infty$ 的正确步骤与复杂度 → [[#定理 2.4（第 $\lvert V \rvert$ 轮 Witness 检测与全图 $-\infty$ 传播定理——核心严密证明）]]
> 3. 对比 Bellman-Ford 原地更新与层同步快照两种写法的本质区别：何时两者等价、遇到“最多允许 $k$ 次中转”约束时为何原地更新会出错？再写出把外汇汇率乘积套利转化为最短路问题的数学变换 → [[#3.1 高危易错坑与最小反例清单（5 条）]]、[[#经典应用 ①（R12 金融经典）：外汇无风险套利检测（Currency Arbitrage）]]

---

## Part 1：本周知识地图与前置依赖

### 1.1 前置依赖回顾（L11 Relaxation Framework）

在正式把最短路从“无环图（DAG）”推进到“任意带环有向图（General Graphs）”之前，先确认 L11 搭建的四块地基已牢牢固定（后文推导将直接调用）：

1. **带权最短路严格定义（允许正负边权）**：给定有向带权图 $G=(V, E)$、边权函数 $w: E \to \mathbb{R}$ 与源点 $s \in V$，定义 $s$ 到 $v$ 的最短路径权重为所有可行路径（Walk）权重的下确界：
   $$\delta(s, v) = \inf\left\{ w(P) \;\middle|\; P \text{ 是从 } s \text{ 到 } v \text{ 的有向路径（walk）} \right\}$$
   取值分三种情形：**不可达**时 $\delta(s,v)=+\infty$；存在通往 $v$ 的可任意缩小总权重的闭环时 $\delta(s,v)=-\infty$；否则为有限实数（必可由某条简单路径实现）。
2. **三角不等式（Triangle Inequality）**：对任意有向边 $(u, v) \in E$，恒有 $\delta(s, v) \le \delta(s, u) + w(u, v)$（按标准 $\pm\infty$ 算术约定：若 $\delta(s,u)=+\infty$ 右侧为 $+\infty$；若 $\delta(s,u)=-\infty$ 右侧为 $-\infty$）。
3. **边松弛框架（Relaxation Framework）**：维护距离估计 `d[v]`（初始化 `d[s] = 0`，其余 `d[v] = +inf`）与父指针 `parent[v]`（初始化 `None`）。核心原子操作 `relax(u, v)` 为 `if d[v] > d[u] + w[(u, v)]: d[v] = d[u] + w[(u, v)]; parent[v] = u`。L11 已证明三大不变量：
   - **上界性质（Upper-Bound Property）**：任意合法松弛序列下始终满足 `d[v] >= delta(s, v)`，且一旦 `d[v] == delta(s, v)` 便永不再变；
   - **无路径性质（No-Path Property）**：若 $s$ 不可达 $v$，则始终 `d[v] == +inf`；
   - **路径松弛收敛性质（Path-Relaxation / Convergence Property）**：若 $P = \langle v_0, v_1, \dots, v_k \rangle$ 是从 $s=v_0$ 到 $v_k$ 的一条最短路径（且无可达负权环破坏它），只要边 $(v_0,v_1), (v_1,v_2), \dots, (v_{k-1},v_k)$ **按顺序**出现于松弛序列中（中间可任意穿插其他边的松弛），最终必有 $d[v_k] = \delta(s, v_k)$。
4. **DAG Relaxation（L11 核心模板）**：当 $G$ 无环时，先由 L10 DFS 求出拓扑序，再按拓扑序依次松弛每个顶点的所有出边，仅凭一趟遍历就在 $O(\lvert V \rvert + \lvert E \rvert)$ 线性时间内求得全部最短路——**即便存在负权边也完全成立**。

### 1.2 本周逻辑脉络图

```mermaid
flowchart TD
    Pre["L11 前置基石: 松弛框架 / 上界与收敛性质 / DAG Relaxation"] --> Gap["核心困境: 一般图带环导致拓扑序失效"]
    Gap --> Split{"从源点 s 可达的图中是否存在负权环"}
    Split -->|"无可达负权环"| Simple["剥环引理: 最短路必可取简单路径, 边数不超过 V-1"]
    Split -->|"存在可达负权环"| NegInf["绕环无限降权: 部分节点最短路为 -inf"]
    Simple --> Duplicate["MIT 6.006 核心构造: 展开为 (V+1) 层 DAG 图 G'"]
    Duplicate --> ProofDAG["严格证明 G' 无环且层间路径对应 <= k 边最短路 delta_k(s, v)"]
    ProofDAG --> BF["空间压缩为 1D 数组: Bellman-Ford (V-1 轮全边松弛)"]
    BF --> Compare["关键分支: 原地更新 d vs 层同步快照 prev_d (限跳 DP)"]
    NegInf --> RoundV["第 V 轮检测: 每个可达负权环上必存在 Witness"]
    RoundV --> BFS["Witness 出发 BFS/DFS: 标记全部下游 -inf 节点"]
    RoundV --> Extract["沿 parent 指针回溯 V 步: 抽出具体负权环"]
    BF --> Apps["经典建模: 外汇套利 (-ln rate) / LC 787 限跳 / LC 399 除法图"]
    Compare --> Apps
    BFS --> Apps
```

### 1.3 本周要回答的 5 个核心问题

1. **为什么一般图有环会直接打爆 DAG Relaxation，但“没有负权环”时却保证最优解边数不超过 $\lvert V \rvert - 1$？**
2. **MIT 6.006 如何通过“复制图（Layered DAG Duplication）”把一般带环图强行变成一个 $(\lvert V \rvert + 1)$ 层的 DAG，从而直接从 L11 DAG Relaxation 推出 Bellman-Ford？**
3. **同样是做 $k$ 轮边松弛，“原地更新 `d[v]`”与“双数组快照 `prev_d`”在无约束最短路和“至多 $k$ 步最短路（如 `LC 787`）”上为什么会有生死之别？**
4. **为什么第 $\lvert V \rvert$ 轮距离仍在下降的 Witness（见证点）只能证明“存在负权环”，而绝不能漏掉从 Witness 出发做 BFS/DFS 传播 $-\infty$？**
5. **如何将现实中的汇率乘积套利（Arbitrage）和比率传递查询（`LC 399`）转化为带权有向图最短路/负环检测问题，并避开浮点误差与不连通分量陷阱？**

---

## Part 2：Lecture 12 & Recitation 12 核心概念、零跳步证明与 Python 实现

> **本节严格防剧透**：本节所有证明、模板与例题均来自 L12/R12 正课理论、通用金融套汇建模与 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 指定的公开 LeetCode 题（`787`、`399`），绝不泄露本周 Problem Session / Quiz / Problem Set 原题内容。

### 2.1 动机与核心直觉：为什么带环一般图不能直接用 DAG Relaxation？

在 L11 中，DAG Relaxation 之所以只需要扫一遍所有边就能算对全部最短路，靠的是**拓扑序**：当算法处理顶点 $u$ 时，所有能到达 $u$ 的路径都已经在更靠前的拓扑序位置把 $d[u]$ 算到了最终值 $\delta(s, u)$。

一旦图 $G$ 存在有向环（Directed Cycle），拓扑序便不再存在——环上的顶点互相前置依赖，谁也不能保证“自己一定排在所有前驱之后”。这带来两个截然不同的后果，取决于环的总权重正负：

#### 情况 A：图中没有从 $s$ 可达的负权环（Simple Path Theorem）
> **定理 2.1（简单路径上界引理）**：若在图 $G=(V,E)$ 中，不存在任何从源点 $s$ 可达的负权环（即对所有从 $s$ 可达的环 $C$ 都有 $w(C) \ge 0$），则对于每一个从 $s$ 可达的顶点 $v \in V$，都**至少存在一条只包含不超过 $\lvert V \rvert - 1$ 条边的简单最短路径**（不重复经过任何顶点）使其权重等于 $\delta(s, v)$。

**完整证明（剥环法，Cycle Peeling）**：
1. 任取一条从 $s$ 到 $v$ 的有向游走（walk）$P = \langle u_0, u_1, \dots, u_L \rangle$（其中 $u_0 = s, u_L = v$）。若 $P$ 中存在某个顶点重复出现，即存在下标 $0 \le i < j \le L$ 使得 $u_i = u_j$，则子段 $C = \langle u_i, u_{i+1}, \dots, u_j \rangle$ 构成一个从 $s$ 可达的有向环。
2. 根据前提，图上不存在从 $s$ 可达的负权环，故必有 $w(C) \ge 0$。
3. 把环 $C$ 从 $P$ 中直接删去（将 $u_i$ 处接续到 $u_{j+1}$），得到更短（边数严格减少 $j-i \ge 1$ 条）的新路径 $P' = \langle u_0, \dots, u_i, u_{j+1}, \dots, u_L \rangle$，其权重满足：
   $$w(P') = w(P) - w(C) \le w(P)$$
4. 不断重复上述“剥离非负环”操作。因为总边数 $L$ 是有限非负整数且每次严格减小，该过程必在有限步内终止，最终得到一条**无重复顶点的简单路径** $P^*$，满足 $w(P^*) \le w(P)$。
5. 由鸽巢原理，一条经过 $\lvert V \rvert$ 个互异顶点的路径最多只有 $\lvert V \rvert - 1$ 条边；又因所有从 $s$ 到 $v$ 的简单路径总数有限（至多 $\sum_{r=0}^{\lvert V \rvert - 1} \frac{(\lvert V \rvert - 1)!}{(\lvert V \rvert - 1 - r)!}$ 条），它们的最小权重必在某条具体简单路径上取到下确界 $\delta(s, v)$。证毕！

#### 情况 B：存在从 $s$ 可达的负权环（非简单路径破坏有限性）
只要存在一条从 $s$ 可达、且权和 $w(C) < 0$ 的环 $C$，那么从 $s$ 走到 $C$ 上某点、绕 $C$ 转 $t$ 圈、再走到任何从 $C$ 可达的顶点 $v$，得到的非简单路径权重为：
$$w(s \leadsto C) + t \cdot w(C) + w(C \leadsto v) \xrightarrow{t \to +\infty} -\infty$$
因此对环上及环下游所有可达顶点 $v$，**不存在有限的最短路径**，严格定义给出 $\delta(s, v) = -\infty$。

---

### 2.2 MIT 6.006 标志性推导：把一般图展开为 $(\lvert V \rvert + 1)$ 层 DAG（Layered DAG Duplication）

L12 最精彩的思维飞跃在于：**既然一般图带环导致“空间上没有拓扑序”，那就把“时间/步数维度 $k$”显式摊开，用层数作为天然的单向进度轴，把任意带环图 $G$ 展开成一张严格无环的分层 DAG $G'$！**

#### 1. $k$-边受限最短路定义与分层图构造
对于任意 $k \in \{0, 1, \dots, \lvert V \rvert\}$ 与 $v \in V$，定义 $k$-**边受限最短路权重**：
$$\delta_k(s, v) = \min \left\{ w(P) \;\middle|\; P \text{ 是从 } s \text{ 到 } v \text{ 且至多使用 } k \text{ 条边的有向路径} \right\}$$
（若不存在至多 $k$ 条边的路径，取 $+\infty$；注意这是 $\le k$ 条边，且在固定 $k$ 下有限路径总条数有限，最小值恒在良定义范围内，**即便原图有负权环，$\delta_k(s, v)$ 对每个有限 $k$ 也是有限值或** $+\infty$！）

按 MIT 6.006 构造分层扩展图（Graph Duplication）$G' = (V', E')$：
- **顶点集** $V'$：将原图每个顶点 $v \in V$ 复制 $\lvert V \rvert + 1$ 份，分别放在第 $0, 1, \dots, \lvert V \rvert$ 层：
  $$V' = \left\{ (v, k) \;\middle|\; v \in V,\; k \in \{0, 1, \dots, \lvert V \rvert\} \right\}, \qquad \lvert V' \rvert = \lvert V \rvert(\lvert V \rvert + 1) = O(\lvert V \rvert^2)$$
- **边集** $E'$：对每个层级跃迁 $k = 1, 2, \dots, \lvert V \rvert$ 添加两类有向边：
  1. **原图转移边**：对每条原图边 $(u, v) \in E$，添加有向边 $\big((u, k-1), (v, k)\big)$，边权为 $w(u, v)$（表示“第 $k$ 步沿着 $(u, v)$ 走一步”）；
  2. **零权停留边（Stay / Self-Copy Edges）**：对每个顶点 $v \in V$，添加有向边 $\big((v, k-1), (v, k)\big)$，边权为 $0$（表示“第 $k$ 步原地不动，保留至多 $k-1$ 步的已有最优解”，从而把“恰用 $k$ 步”扩充为“**至多**用 $k$ 步”）。

由此直接算得 $G'$ 的边数规模：
$$\lvert E' \rvert = \lvert V \rvert \cdot (\lvert V \rvert + \lvert E \rvert) = O\big(\lvert V \rvert(\lvert V \rvert + \lvert E \rvert)\big)$$
（注：若事先只保留从 $s$ 可达的连通子图，则有 $\lvert V_{\text{reach}} \rvert - 1 \le \lvert E_{\text{reach}} \rvert$，此时上界可化简为 $O(\lvert V \rvert \lvert E \rvert)$。）

#### 2. 零跳步证明：$G'$ 是严格 DAG 且精确编码 $\delta_k(s, v)$

> **引理 2.2（$G'$ 的无环性与路径等价性）**：
> 1. 扩展图 $G'$ 严格是一个有向无环图（DAG），按层号递增顺序 $k = 0, 1, \dots, \lvert V \rvert$ 排列顶点即为其合法拓扑序。
> 2. 对所有 $v \in V$ 与 $k \in \{0, 1, \dots, \lvert V \rvert\}$，在 $G'$ 中从 $(s, 0)$ 到 $(v, k)$ 的最短路权重精确等于 $\delta_k(s, v)$：
>    $$\delta_{G'}\big((s, 0),\, (v, k)\big) = \delta_k(s, v)$$

**严格证明**：
1. **DAG 性质**：在 $G'$ 中，无论是转移边 $\big((u, k-1), (v, k)\big)$ 还是零权停留边 $\big((v, k-1), (v, k)\big)$，每一条有向边都严格使第二维层号从 $k-1$ 增大到 $k$。假设 $G'$ 中存在有向环，沿着该环走一圈后层号必须单调严格递增回到起点层号，即出现 $k_0 < k_0$，矛盾！因此 $G'$ 绝不可能有环，且任何“先处理完第 $k-1$ 层全部顶点、再处理第 $k$ 层”的顺序都满足拓扑序要求。
2. **双射与归纳等价性（$\delta_{G'} = \delta_k$）**：
   - 任意一条在 $G'$ 中从 $(s, 0)$ 到 $(v, k)$ 的有向路径，必定依次经过第 $0, 1, \dots, k$ 层共 $k$ 条边；删去其中所有边权为 $0$ 的停留边 $((x, j-1), (x, j))$ 后，余下的转移边恰好拼成原图 $G$ 中一条从 $s$ 到 $v$、边数不超过 $k$ 的合法路径 $P$，且总权和完全相等。
   - 反之，任意一条原图 $G$ 中从 $s$ 到 $v$ 且使用 $m \le k$ 条边的路径 $\langle v_0, v_1, \dots, v_m \rangle$，对应 $G'$ 中路径 $(v_0,0) \to (v_1,1) \to \dots \to (v_m,m) \to (v_m,m+1) \to \dots \to (v,k)$（后 $k-m$ 步走零权停留边），总权和亦完全相等。
   - 两边可行路径集合权和一一对应，取最小值立得 $\delta_{G'}((s, 0), (v, k)) = \delta_k(s, v)$。证毕！

#### 3. 从 $G'$ 上的 DAG Relaxation 推出 Bellman-Ford 与空间压缩

现在把 L11 的 **DAG Relaxation** 直接跑在 $G'$ 上（按拓扑序 $k = 0, 1, \dots, \lvert V \rvert$ 逐层松弛）：
- 初始化：$d_0[s] = 0$，对所有 $v \ne s$ 有 $d_0[v] = +\infty$；
- 对每个层 $k = 1, 2, \dots, \lvert V \rvert$，同时考虑停留边与所有原图边 $(u, v) \in E$ 的松弛：
  $$d_k[v] = \min\left( d_{k-1}[v],\; \min_{(u,v) \in E} \big(d_{k-1}[u] + w(u, v)\big) \right)$$
这就得到了最纯粹的 **Layered DP / 显式层同步 Bellman-Ford**！若显式存整张表 `d[0..|V|][v]`，时间复杂度为 $O(\lvert V \rvert(\lvert V \rvert + \lvert E \rvert))$，空间复杂度为 $O(\lvert V \rvert^2)$。

**空间压缩（Space Compression $\to O(\lvert V \rvert)$）**：
注意第 $k$ 层公式只依赖第 $k-1$ 层，无需保存 $0 \dots k-2$ 的历史层，立刻可把空间降到两个一维数组 `prev_d` 与 `curr_d`（$O(\lvert V \rvert)$）。
**更进一步（Standard In-Place Bellman-Ford）**：如果我们连 `prev_d` 也不单独复制，而是只维护**唯一一个一维数组 `d[v]`**，每一轮直接循环扫描所有原图边 `(u, v)` 就地执行 `relax(u, v)`（无需显式存储停留边，因为没更新时 `d[v]` 自动保留旧值！），此时空间依然是 $\Theta(\lvert V \rvert)$，且若按边列表扫描则每轮省去拷贝开销、时间为 $O(\lvert V \rvert + \lvert V \rvert \lvert E \rvert)$。

#### 4. `[关键对比]` 原地更新（In-Place `d[v]`） vs 层同步快照（Level-Synchronous `prev_d`）

> **直观热身（为什么原地更新会在 1 轮内“偷偷连跳超过 $k$ 步”？）**：设想路径 $0 \xrightarrow{1} 1 \xrightarrow{1} 2 \xrightarrow{1} 3$，而第 1 轮恰巧按 `(0,1), (1,2), (2,3)` 的顺序扫描边：原地更新时，`d[1]` 刚被改成 `1`，下一毫秒 `(1,2)` 就会**立刻吃进刚出炉的 `d[1]=1`** 把 `d[2]` 刷新成 `2`，再把 `d[3]` 刷新成 `3`——**仅跑 1 轮就已经沿着路径连跨了 3 条边**！如果题目限制“至多走 $k$ 条边”，这种单轮顺流级联就会直接算错。

这是面试和算法题最容易搞混的分水岭，务必对比刻死：

| 对比维度                | 标准原地更新（In-Place `d[v]`）                                                                      | 层同步快照（Level-Synchronous `prev_d`）                                            |
| :------------------ | :------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| **内层边松弛写法**         | 边松弛直接读写同一个数组 `d`：`if d[u] + w < d[v]: d[v] = d[u] + w`                                       | 读上一轮只读快照 `prev_d`，写本轮数组 `curr_d`：`curr_d[v] = min(curr_d[v], prev_d[u] + w)` |
| **单轮允许前进的最大边数**     | **不固定（可超过 1 条边）**：若同一轮内边的遍历顺序恰好顺着路径 $(u, x), (x, v)$，一轮就能级联更新 2 跳甚至 $\lvert V \rvert - 1$ 跳！ | **严格至多 1 条边**：第 $k$ 轮读取的全是第 $k-1$ 轮冻结的值，绝无本轮级联传播                             |
| **第 $k$ 轮结束后的数学含义** | 满足更紧不等式 $\delta(s, v) \le d^{(k)}[v] \le \delta_k(s, v)$（可能提前收敛，仅对无步数限制且无负环时绝对安全）            | **严格精确等式** $d_k[v] = \delta_k(s, v)$（恰好是至多 $k$ 条边的最短路径）                      |
| **核心适用场景**          | 标准单源最短路（SSSP）、负权环检测与 Witness 收集（不限步数）                                                        | **步数/边数/中转次数受限的最短路**（如 `LC 787` 至多 $K$ 站中转 $=$ 至多 $K+1$ 条边）                  |

---

### 2.3 零跳步正确性证明与负权环完整传播定理

#### 定理 2.3（路径松弛归纳正确性定理：无可达负权环情形）
> 无论每轮遍历所有边的顺序如何，经过 $k \in \{0, 1, \dots, \lvert V \rvert - 1\}$ 轮全边原地松弛后，所有顶点满足：
> $$d^{(k)}[v] \le \delta_k(s, v) \quad (\forall v \in V)$$
> 特别地，若图中**不存在从 $s$ 可达的负权环**，则执行完 $\lvert V \rvert - 1$ 轮后，对所有 $v \in V$ 必有 $d^{(\lvert V \rvert - 1)}[v] = \delta(s, v)$。

**零跳步归纳证明**：
- **归纳假设** $P(k)$：对所有 $v \in V$，第 $k$ 轮结束时（若使用 `prev_d` 则取等号，原地更新则取不等号）均有 $d^{(k)}[v] \le \delta_k(s, v)$。
- **归纳基（$k=0$）**：初始化后 $d^{(0)}[s] = 0 = \delta_0(s, s)$，其余 $v \ne s$ 有 $d^{(0)}[v] = +\infty = \delta_0(s, v)$，成立。
- **归纳步（假设 $P(k-1)$ 成立，证 $P(k)$）**：任取顶点 $v \in V$。若 $\delta_k(s, v) = +\infty$，不等式自动成立。否则必存在一条从 $s$ 到 $v$ 且边数 $\le k$ 的最优路径实现 $\delta_k(s, v)$：
  - 若某条最优路径实际边数 $\le k-1$，则 $\delta_k(s, v) = \delta_{k-1}(s, v)$。因为原地松弛过程中 `d[v]` 单调非增，故 $d^{(k)}[v] \le d^{(k-1)}[v] \le \delta_{k-1}(s, v) = \delta_k(s, v)$。
  - 若最优路径恰用 $k$ 条边，设其最后一条边为 $(u, v)$，则其前缀是 $s$ 到 $u$ 且边数 $\le k-1$ 的最优路径（若前缀能更短，拼接 $(u, v)$ 后总权和更小，与最优性矛盾），因此 $\delta_k(s, v) = \delta_{k-1}(s, u) + w(u, v)$。在第 $k$ 轮内当循环扫描到边 $(u, v)$ 的那一刻，记当时数组值为 $d_{\text{now}}$，由单调非增性与归纳假设有 $d_{\text{now}}[u] \le d^{(k-1)}[u] \le \delta_{k-1}(s, u)$。执行 `relax(u, v)` 后必保证 $d_{\text{after}}[v] \le d_{\text{now}}[u] + w(u, v) \le \delta_{k-1}(s, u) + w(u, v) = \delta_k(s, v)$。第 $k$ 轮结束时 `d[v]` 只可能进一步不增，故 $d^{(k)}[v] \le d_{\text{after}}[v] \le \delta_k(s, v)$。
- **收束结论**：若无从 $s$ 可达的负权环，对于不可达点 $v$，由无路径性质恒有 $d^{(\lvert V \rvert - 1)}[v] = +\infty = \delta(s, v)$；对于可达点 $v$，结合 L11 上界性质、上述定理（$k = \lvert V \rvert - 1$）与定理 2.1（$\delta(s, v) = \delta_{\lvert V \rvert - 1}(s, v)$），得到三明治夹逼：
  $$\delta(s, v) \le d^{(\lvert V \rvert - 1)}[v] \le \delta_{\lvert V \rvert - 1}(s, v) = \delta(s, v)$$
  迫使 **$d^{(\lvert V \rvert - 1)}[v] = \delta(s, v)$** 对全图所有顶点严格成立！证毕。

---

#### 定理 2.4（第 $\lvert V \rvert$ 轮 Witness 检测与全图 $-\infty$ 传播定理——核心严密证明）

在完整运行 $\lvert V \rvert - 1$ 轮后，再追加**第 $\lvert V \rvert$ 轮**全边扫描（在原地版中也像前 $\lvert V \rvert - 1$ 轮一样更新 `d[v]` 和 `parent[v]`），将所有在第 $\lvert V \rvert$ 轮中距离严格下降的顶点 $v$ 收集进 **Witness 集合** $W$（等价地在分层 DAG 版中收集所有满足 $\delta_{\lvert V \rvert}(s, v) < \delta_{\lvert V \rvert - 1}(s, v)$ 的顶点）。

下面分三步给出完整的零跳步证明——**既证明不漏检任何一个负环，又证明仅标记 $W$ 远远不够、必须从 $W$ 做 BFS/DFS 传播 $-\infty$！**

##### 第一步（充要性左向）：第 $\lvert V \rvert$ 轮只要有 Witness，必可达负权环且 $\delta(s, w^*) = -\infty$
> **命题 2.4a**：若顶点 $w^* \in W$（即在第 $\lvert V \rvert$ 轮中 `d[w*]` 发生严格下降），则必存在一个从 $s$ 可达的负权环 $C$，且 $C$ 可达 $w^*$，从而 $\delta(s, w^*) = -\infty$。

**证明**
1. 当 $w^*$ 在第 $\lvert V \rvert$ 轮发生松弛下降时，记更新后的值为 $d_{\text{new}}[w^*]$。根据第 $\lvert V \rvert - 1$ 轮结束时的结果与定理 2.3：
   $$d_{\text{new}}[w^*] < d_{\text{old}}[w^*] \le d^{(\lvert V \rvert - 1)}[w^*] \le \delta_{\lvert V \rvert - 1}(s, w^*)$$
2. 由松弛操作的构造性定义，自初始化 `d[s]=0` 起每一次 `d` 的有限取值都对应原图 $G$ 中某条从 $s$ 出发的实际游走（walk）的精确权和。记实现 $d_{\text{new}}[w^*]$ 的那条实际游走为 $P$（$s \leadsto w^*$），则 $w(P) = d_{\text{new}}[w^*] < \delta_{\lvert V \rvert - 1}(s, w^*)$。
3. 假如从 $s$ 到 $w^*$ 所经过的游走 $P$ 上没有任何负权环（即所有环权和 $\ge 0$），那么按定理 2.1 的剥环法不断删去 $P$ 上的所有环后，会得到一条至多 $\lvert V \rvert - 1$ 条边的简单路径 $P_0$（$s \leadsto w^*$），满足：
   $$\delta_{\lvert V \rvert - 1}(s, w^*) \le w(P_0) \le w(P) = d_{\text{new}}[w^*] < \delta_{\lvert V \rvert - 1}(s, w^*)$$
   矛盾！因此游走 $P$ 上**至少包含一个负权环** $C$（且 $C$ 位于从 $s$ 到 $w^*$ 的路径上，即 $s \leadsto C \leadsto w^*$），故 $\delta(s, w^*) = -\infty$。证毕！

##### 第二步（充要性右向）：每个从 $s$ 可达的负权环，必在第 $\lvert V \rvert$ 轮产生至少一个 Witness
> **命题 2.4b**：设 $C = \langle v_0, v_1, \dots, v_{m-1}, v_m=v_0 \rangle$ 是任一个从 $s$ 可达的负权环（$w(C) = \sum_{i=1}^{m} w(v_{i-1}, v_i) < 0$）。则**至少有一个顶点 $v_i \in C$ 必定进入 Witness 集合** $W$（即在第 $\lvert V \rvert$ 轮距离严格下降）。

> **证明直觉先导**：为什么负权环不可能在所有边上都“躲过”第 $\lvert V \rvert$ 轮的松弛检查？试想如果环上每条边 $(v_{i-1}, v_i)$ 都不再触发松弛，就等价于每一步的净权差 $d[v_i] - d[v_{i-1}]$ 都不超过边权 $w(v_{i-1}, v_i)$；一旦沿整个闭环累加，所有顶点估值会像势能差一样首尾相消归零——与“绕环一圈总权和为负”直接打架！

**证明（反证 + 望远镜求和消项）**：
1. 因为 $C$ 从 $s$ 可达，故 $C$ 上的每个顶点 $v_i$ 在原图 $G$ 中都存在一条从 $s$ 出发、边数 $\le \lvert V \rvert - 1$ 的简单路径，所以对每个 $v_i \in C$ 均有 $\delta_{\lvert V \rvert - 1}(s, v_i) < +\infty$。结合定理 2.3 可知，第 $\lvert V \rvert - 1$ 轮结束时，$d^{(\lvert V \rvert - 1)}[v_i]$ 全都是有限实数（注意：所有有向边权重都是有限实数，有限轮松弛不可能产生 $-\infty$）。
2. 为引出矛盾，假设 $C$ 上**没有任何顶点**在第 $\lvert V \rvert$ 轮发生松弛下降。那么在整个第 $\lvert V \rvert$ 轮遍历全部边的过程中，$C$ 上全部顶点 $v_0, \dots, v_{m-1}$ 的 `d` 值始终保持冻结不变（始终等于各自在进入第 $\lvert V \rvert$ 轮之前的有限值 $d^{(\lvert V \rvert - 1)}[v_i]$）。
3. 于是当第 $\lvert V \rvert$ 轮依次检查到环边 $(v_{i-1}, v_i)$ 时，松弛条件均未触发，即对所有 $i = 1, \dots, m$ 恒有：
   $$d^{(\lvert V \rvert - 1)}[v_i] \le d^{(\lvert V \rvert - 1)}[v_{i-1}] + w(v_{i-1}, v_i)$$
4. 把这 $m$ 条不等式沿环 $C$ 全部相加（因所有 $d^{(\lvert V \rvert - 1)}[v_i]$ 为有限实数，可安全移项消去）：
   $$\sum_{i=1}^{m} d^{(\lvert V \rvert - 1)}[v_i] \le \sum_{i=1}^{m} d^{(\lvert V \rvert - 1)}[v_{i-1}] + \sum_{i=1}^{m} w(v_{i-1}, v_i)$$
   由于 $v_m = v_0$，左右两边完全相同的有限和 $\sum_{i=0}^{m-1} d^{(\lvert V \rvert - 1)}[v_i]$ 互相抵消，只剩下：
   $$0 \le w(C) < 0$$
   矛盾！故必至少存在一个顶点 $v_i \in C$ 在第 $\lvert V \rvert$ 轮发生松弛并进入 $W$。证毕！

##### 第三步（关键推论）：为什么必须从 Witness 集合 $W$ 出发做 BFS/DFS 传播 $-\infty$？
初学者最常犯的致命误区是：“只把在第 $\lvert V \rvert$ 轮掉值的 Witness $w^* \in W$ 设为 $-\infty$ 就完事了”。**这是错的！** 因为从负环出发经过若干条正权或常规路径的下游顶点，在第 $\lvert V \rvert$ 轮可能暂时没有变得比已有的直连捷径更短（详见 Part 3 反例 1），导致它们根本不在 $W$ 中，但它们的真实最短路依然是 $-\infty$！

> **定理 2.4c（全图 $-\infty$ 精确刻画定理）**：设 $W$ 为第 $\lvert V \rvert$ 轮收集到的全部 Witness 集合。对原图 $G$ 中的任意顶点 $u \in V$：
> $$\delta(s, u) = -\infty \quad \Longleftrightarrow \quad \text{在 } G \text{ 中存在某个 } w^* \in W \text{ 使得 } w^* \leadsto u \text{（即 } u \text{ 从 } W \text{ 可达）}$$

**双向零跳步证明**：
- **($\Longleftarrow$)**：若存在 $w^* \in W$ 可达 $u$，由命题 2.4a 存在从 $s$ 可达的负权环 $C$ 使得 $s \leadsto C \leadsto w^*$，拼接路径得 $s \leadsto C \leadsto w^* \leadsto u$。在 $C$ 上绕圈任意多次即可将到达 $u$ 的路径权和压向 $-\infty$，故 $\delta(s, u) = -\infty$。
- **($\Longrightarrow$)**：若 $\delta(s, u) = -\infty$，则对任意下界 $M < 0$（特别地取 $M$ 严格小于 $s$ 到 $u$ 全部简单路径权重的最小值），存在游走 $P: s \leadsto u$ 满足 $w(P) < M$。同样用剥环法将 $P$ 分解为简单路径加若干简单环：若所有环权和皆 $\ge 0$，则 $w(P)$ 不可能小于全部简单路径的最小权，矛盾！因此 $P$ 必经过某个从 $s$ 可达的负权环 $C$（且 $C \leadsto u$）。再由命题 2.4b，$C$ 上**必定包含至少一个 Witness** $w^* \in W$；因环上任意两点互相可达且 $C$ 可达 $u$，必有 $w^* \leadsto u$。证毕！

> **实战落地**：因此，第 $\lvert V \rvert$ 轮结束后只需将所有 $w^* \in W$ 一起放入队列，在原图 $G$ 上跑一次标准多源 BFS（或 DFS），将所有访问到的顶点统一置为 `float("-inf")`，就能在 $O(\lvert V \rvert + \lvert E \rvert)$ 时间内**不重不漏**地标出全图每一个 $\delta(s, u) = -\infty$ 的顶点！

##### 第四步（附赠核心证明）：如何用 `parent` 指针从 Witness 还原出一条真正的负权环？
> **证明直觉先导**：多轮异步松弛期间各点的 `d` 值反复下降，`parent` 指针一直在动态改写，凭什么回溯落入的环一定不是正权环或零权环？破局关键在于盯住环上**时间顺序最后一次被改写**的那条 `parent` 边：它写入瞬间的严格下降条件与其余已冻结边的历史不等式相加，恰好再现一次“全环 `d` 值精确对消”！

如果在第 $\lvert V \rvert$ 轮同时更新了 `parent[v] = u`，那么任取一个 Witness $w^* \in W$，从 $w^*$ 出发沿着 `parent` 反向回溯 **$\lvert V \rvert$** 步：
1. **为什么回溯绝不会终止在 `s`（`None`）？**：在松弛结束时，对每个有父指针的顶点 $y$ 及其当前父节点 $x = \text{parent}[y]$，回想 `parent[y] = x` 被写入那一刻满足 $d_{\text{then}}[y] = d_{\text{then}}[x] + w(x, y)$；此后 `y` 未再更新（否则 `parent[y]` 会被改写），而 `d[x]` 只减不增，故结束时必有 $d_{\text{end}}[y] \ge d_{\text{end}}[x] + w(x, y)$。假若从 $w^*$ 沿 `parent` 反向走能回到 `s`，沿该简单路径求和立得 $d_{\text{end}}[w^*] \ge w(\text{simple } s \leadsto w^*) \ge \delta_{\lvert V \rvert - 1}(s, w^*)$，这与第 $\lvert V \rvert$ 轮结束时 $d_{\text{end}}[w^*] \le d_{\text{new}}[w^*] < \delta_{\lvert V \rvert - 1}(s, w^*)$ 矛盾！
2. **为什么必落入环且该环权和严格为负？**：回溯 $\lvert V \rvert$ 步经过 $\lvert V \rvert + 1$ 个顶点，由鸽巢原理必进入某个 `parent` 有向环 $C = \langle v_0, v_1, \dots, v_{m-1}, v_0 \rangle$（其中 $\text{parent}[v_i] = v_{i-1}$）。考察整个算法运行史上**时间顺序上最后一次**在 $C$ 中写入 `parent[v_k] = v_{k-1}` 的那一瞬：
   - 写入前瞬间，更新触发条件严格成立：$d_{\text{old}}[v_k] > d_{\text{now}}[v_{k-1}] + w(v_{k-1}, v_k)$；
   - 由于这是 $C$ 中**最后一次**改写环边 `parent`，环上其余所有边 $(v_{i-1}, v_i)$（$i \ne k$）早已锁死最终 `parent`，故算法结束时它们的 `d` 关系依然有效：对 $i = k+1$ 有 $d_{\text{end}}[v_{k+1}] \ge d_{\text{old}}[v_k] + w(v_k, v_{k+1})$（因为 $v_{k+1}$ 写入 `parent` 时 $v_k$ 尚未跌破 $d_{\text{old}}[v_k]$），对其余 $i \ne k, k+1$ 有 $d_{\text{end}}[v_i] \ge d_{\text{end}}[v_{i-1}] + w(v_{i-1}, v_i)$。
   - 把上述 1 个严格大于与 $m-1$ 个大于等于沿环累加，所有 `d` 项左右逐一相消（$d_{\text{old}}[v_k]$ 与所有 $d_{\text{end}}[v_j]$ ($j \ne k$) 均各出现一次，注意若 $m=1$ 自环则直接 $d_{\text{old}}[v_0] > d_{\text{old}}[v_0] + w(v_0, v_0)$），直接得出 **$0 > w(C)$**！

#### 复杂度总推导
- **时间复杂度（区分两种标准实现写法，绝不混写）**：
  - 初始化 `d` 和 `parent`：$\Theta(\lvert V \rvert)$；
  - **邻接表逐轮全图扫描 `for u in range(n)`（见后文模板 A）**：每轮扫描全部 $\lvert V \rvert$ 个顶点及其出边表，单轮耗时 $\Theta(\lvert V \rvert + \lvert E \rvert)$，最坏运行 $\lvert V \rvert$ 轮总时间为 **$O\big(\lvert V \rvert(\lvert V \rvert + \lvert E \rvert)\big)$**（当图中存在大量孤立/不可达顶点且可达负环堵死早停时，会达到 $\Theta(\lvert V \rvert^2)$；而当**不存在从 $s$ 可达的负权环**时，带早停的循环最多只走 $\min(\lvert V \rvert, \lvert E \rvert + 1)$ 轮就会收敛退出，从而将时间自然压回 $O(\lvert V \rvert + \lvert V \rvert \lvert E \rvert)$）；
  - **显式边列表扫描 `for u, v, wt in edges`（每轮仅扫 $\lvert E \rvert$ 条边）**：跳过孤立顶点，初始化 $\Theta(\lvert V \rvert)$ 加至多 $\lvert V \rvert$ 轮 $\Theta(\lvert E \rvert)$ 边松弛，**无条件**给出紧致上界 **$O(\lvert V \rvert + \lvert V \rvert \lvert E \rvert)$**；
  - 从 Witness 集合 $W$ 出发的单次多源 BFS 传播 $-\infty$：$O(\lvert V \rvert + \lvert E \rvert)$；（可选）回溯提取单条负权环：$O(\lvert V \rvert)$。
  - **总时间复杂度**：邻接表遍历最坏为 **$O\big(\lvert V \rvert(\lvert V \rvert + \lvert E \rvert)\big)$**（无可达负环触发早停时为 $O(\lvert V \rvert + \lvert V \rvert \lvert E \rvert)$），显式边列表遍历无条件为 **$O(\lvert V \rvert + \lvert V \rvert \lvert E \rvert)$**。
- **空间复杂度**：
  - 原地一维版 Bellman-Ford + BFS 队列：**$\Theta(\lvert V \rvert)$** 额外辅助空间（远优于显式建出 $(\lvert V \rvert+1)$ 层 DAG $G'$ 所需的 $\Theta(\lvert V \rvert^2 + \lvert V \rvert \lvert E \rvert)$ 空间！）。

> [!TIP]
> **首读停步线（First-Read Checkpoint｜Day-1 vs Day-2 节奏切分）**
> - **Day-1 核心掌握线（读到这里可以先停笔！）**：能够合书口述“为什么带环图破坏拓扑序 $\to$ 如何展开成 $(\lvert V \rvert+1)$ 层 DAG $G'$ 并压缩为一维数组 $\to$ 原地更新 vs `prev_d` 快照的本质区别 $\to$ 归纳法证明 $\lvert V \rvert - 1$ 轮收敛以及第 $\lvert V \rvert$ 轮 Witness 存在后为何必须做 BFS 传播 $-\infty$”，即已拿下 L12 的 80% 核心理论！
> - **Day-2 代码与实战延伸（继续攻克 2.4 节）**：下一次学习再深入 `parent` 抽环证明的“最后更新边对消”细节、敲通完整 Python 模板、$-\ln R$ 套利建图以及完成 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 3 周指定题 `LC 787`、`LC 399`。

---

### 2.4 Python 标准模板与经典建模映射

#### 模板 A：MIT 6.006 完整版 `bellman_ford(Adj, w, s)`（含第 $\lvert V \rvert$ 轮 Witness + BFS 全传播 $-\infty$ + 负环还原）

```python
from collections import deque

def bellman_ford(Adj, w, s):
    """
    MIT 6.006 标准 Bellman-Ford 模板 (0-indexed 顶点 0..n-1)
    :param Adj: list[list[int]], 邻接表 Adj[u] 存放从 u 出发的邻居 v
    :param w:   dict[tuple[int, int], float], 边权映射 w[(u, v)]
    :param s:   int, 源点编号
    :return:    (d, parent, witnesses)
                d[v] 为 delta(s, v) (可达负环下游全为 -inf, 不可达为 +inf)
    """
    n = len(Adj)
    INF = float("inf")
    NEG_INF = float("-inf")
    d = [INF] * n
    parent = [None] * n
    d[s] = 0

    # 1. 第 1 .. n-1 轮：计算无负环下的所有简单最短路
    for _ in range(n - 1):
        updated = False
        for u in range(n):
            if d[u] == INF:
                continue
            for v in Adj[u]:
                cand = d[u] + w[(u, v)]
                if cand < d[v]:
                    d[v] = cand
                    parent[v] = u
                    updated = True
        if not updated:  # 提前收敛：全图已满足三角不等式，必无可达负环
            return d, parent, []

    # 2. 第 |V| 轮：收集全部距离仍严格下降的 Witness（同时更新 parent 以便抽环）
    witnesses = []
    for u in range(n):
        if d[u] == INF:
            continue
        for v in Adj[u]:
            cand = d[u] + w[(u, v)]
            if cand < d[v]:
                d[v] = cand
                parent[v] = u
                witnesses.append(v)

    if not witnesses:
        return d, parent, []

    # 3. 从全部 Witness 出发做多源 BFS，将所有下游顶点准确标记为 -inf
    q = deque()
    for x in witnesses:
        if d[x] != NEG_INF:
            d[x] = NEG_INF
            q.append(x)
    while q:
        u = q.popleft()
        for v in Adj[u]:
            if d[v] != NEG_INF:
                d[v] = NEG_INF
                q.append(v)

    return d, parent, witnesses


def extract_negative_cycle(parent, witness, n):
    """给定任意一个第 |V| 轮 witness，沿 parent 回溯 |V| 步抽出一条负权环"""
    x = witness
    for _ in range(n):
        x = parent[x]
    cycle = [x]
    curr = parent[x]
    while curr != x:
        cycle.append(curr)
        curr = parent[curr]
    cycle.append(x)
    cycle.reverse()
    return cycle
```

> **代码细节提醒**：第 3 步 BFS 只改写 `d[v] = -inf` 而**绝不覆盖 `parent`**，因此调用完 `bellman_ford` 后依然可以安全用返回的 `parent` 和 `witnesses[0]` 调用 `extract_negative_cycle` 抓出具体负环。

#### 模板 B：层同步 `k`-跳受限最短路 `bellman_ford_k_hops`（严格使用 `prev_d` 快照）

```python
def bellman_ford_k_hops(n, edges, s, k):
    """
    计算从 s 出发至多使用 k 条边的最短路 delta_k(s, v)
    时间: Theta(|V| + k(|V| + |E|)), 空间: Theta(|V|)
    :param edges: list[tuple[int, int, float]]，形如 (u, v, weight)
    """
    INF = float("inf")
    prev_d = [INF] * n
    prev_d[s] = 0

    for _ in range(k):
        curr_d = prev_d.copy()  # 零权停留边：先继承至多 i-1 跳的结果，耗时 Theta(|V|)
        for u, v, wt in edges:
            if prev_d[u] != INF and prev_d[u] + wt < curr_d[v]:
                curr_d[v] = prev_d[u] + wt  # 严格只读 prev_d！
        prev_d = curr_d

    return prev_d
```

> **复杂度精准核对**：初始化 `prev_d` 花费 $\Theta(\lvert V \rvert)$；随后 $k$ 轮中每轮做一次长度为 $\lvert V \rvert$ 的 `.copy()` 并扫过全部 $\lvert E \rvert$ 条边，总时间为 **$\Theta\big(\lvert V \rvert + k(\lvert V \rvert + \lvert E \rvert)\big)$**，辅助空间为 **$\Theta(\lvert V \rvert)$**（允许 $k=0$ 退化为 $\Theta(\lvert V \rvert)$）。

---

#### 经典应用 ①（R12 金融经典）：外汇无风险套利检测（Currency Arbitrage）

- **问题背景（极贴合 QR 量化面试）**：市场上有 $n$ 种货币（如 `USD`, `EUR`, `GBP`），给出直接兑换汇率表 $R(u, v) > 0$（代表 1 单位货币 $u$ 可换取 $R(u,v)$ 单位货币 $v$）。问是否存在一串闭环交易 $c_0 \to c_1 \to \dots \to c_m = c_0$，使得绕一圈后本金净放大，即：
  $$\prod_{i=1}^{m} R(c_{i-1}, c_i) > 1$$
- **对数化归约建模**：由于边权乘法无法直接套用加法最短路框架，对两侧取负自然对数 $-\ln(\cdot)$：
  $$\prod_{i=1}^{m} R(c_{i-1}, c_i) > 1 \iff \sum_{i=1}^{m} \ln R(c_{i-1}, c_i) > 0 \iff \sum_{i=1}^{m} \big(-\ln R(c_{i-1}, c_i)\big) < 0$$
  只需令有向边权 $w(u, v) = -\ln R(u, v)$（注意若 $R(u,v) > 1$ 则 $w(u,v) < 0$，这就是天然带负权的图！），**套利机会 $\iff$ 图中存在负权环！**
- **具体数值算例**：设 `USD -> EUR` 汇率为 $0.90$，`EUR -> GBP` 汇率为 $0.80$，`GBP -> USD` 汇率为 $1.45$。绕环乘积为 $0.90 \times 0.80 \times 1.45 = 1.044 > 1$（净赚 $4.4\%$）。转为边权求和：$-\ln(0.90) - \ln(0.80) - \ln(1.45) = 0.10536 + 0.22314 - 0.37156 = -0.04306 < 0$，严格对应负权环！
- **全域检测必补细节**：市场货币图未必连通，单从 `USD` 启动 Bellman-Ford 会漏掉孤立在另一组货币里的套利环！标准做法是**增设超级源点** $s_0$ 向所有货币 $v \in \{0, \dots, n-1\}$ 连权值为 $0$ 的边（或等价地直接初始化 `d = [0.0] * n` 并跑 `n-1` 轮松弛 + 第 `n` 轮检查），即可一次性检测全市场任何连通分量中的套利环，并用 `extract_negative_cycle` 抓出具体套利交易序列。

---

#### 经典应用 ②（`phase1_checklist.md` 模块 C 必做）：LeetCode `787` K 站中转内最便宜的航班

> **核心题意**：有 $n$ 个城市和有向航班 `(u, v, price)`，求从 `src` 到 `dst` **最多经过 $k$ 个中转站**的最便宜价格，无法到达返回 `-1`。

1. **最关键的步数翻译（Off-by-One 死亡区）**：
   “最多经过 $k$ 个**中转站**（stops）”等价于路径上**最多包含 $k + 1$ 条有向边**（例如 $k=0$ 站中转 $\implies$ 只能直飞 $\implies$ 最多 $1$ 条边）。
2. **双视角对比（深刻呼应 L12 分层 DAG 思想）**：
   - **解法一：层同步 `prev_d` Bellman-Ford（推荐面试首选）**：直接调用上文 `bellman_ford_k_hops(n, flights, src, k + 1)`，精确求解 $\delta_{k+1}(\text{src}, \text{dst})$。由于 `k + 1 >= 1`，初始建表与 $k+1$ 轮 `.copy()` 加上全边扫描总时间为 **$\Theta\big((k+1)(\lvert V \rvert + \lvert E \rvert)\big)$**，空间 **$\Theta(\lvert V \rvert)$**，代码极简且天生免疫环路！
   - **解法二：显式分层状态图 $(u, \text{steps})$ + Dijkstra**：直接把 L12 的分层 DAG 图 $G'$ 搬上舞台（注意本题边权全为正 `price >= 0`），状态为 `(city, used_edges)`，共 $(k+2)\lvert V \rvert$ 个状态，若某状态出堆时 `city == dst` 即可提前返回。但堆操作会引入 $\log(k\lvert V \rvert)$ 因子，在边数不大时不如层同步 Bellman-Ford 干净快捷。

```python
def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    INF = float("inf")
    prev_d = [INF] * n
    prev_d[src] = 0

    for _ in range(k + 1):  # k 个中转站 = 至多 k + 1 条边
        curr_d = prev_d.copy()
        for u, v, price in flights:
            if prev_d[u] != INF and prev_d[u] + price < curr_d[v]:
                curr_d[v] = prev_d[u] + price
        prev_d = curr_d

    return -1 if prev_d[dst] == INF else prev_d[dst]
```

---

#### 经典应用 ③（`phase1_checklist.md` 模块 C 必做）：LeetCode `399` 除法求值（Evaluate Division）

> **核心题意**：给定若干形如 $a_i / b_i = v_i > 0$ 的方程，回答查询 $c_j / d_j$ 的值；若变量未出现或无法确定则返回 `-1.0`。

1. **带权有向图建模**：将每个变量视作顶点；方程 $a / b = v$ 拆成两条互逆有向边：$a \xrightarrow{v} b$ 与 $b \xrightarrow{1/v} a$。如果存在从 $c$ 到 $d$ 的有向路径 $c = x_0 \to x_1 \to \dots \to x_m = d$，那么沿路径**连乘**边权即得：
   $$\frac{c}{d} = \frac{x_0}{x_1} \cdot \frac{x_1}{x_2} \cdots \frac{x_{m-1}}{x_m} = \prod_{i=1}^{m} w(x_{i-1}, x_i)$$
2. **与 L12 负权图/套汇模型的深层关联**：
   - 取对数视角下，连乘路径 $\prod w$ 等价于**边权 $\ln w$ 的路径加法**（互逆边权恰为 $\ln v$ 与 $-\ln v$，含负权边！）。
   - 因为本题保证给定方程组自身**无矛盾（consistent）**，所以任何有向环的对数和恒为 $\ln 1 = 0$（绝无负权环），因此同一连通分量内任意两条路径求出的乘积必完全相等，直接用一次 BFS/DFS 或带权并查集即可在 $O(\lvert V \rvert + \lvert E \rvert)$ 单次查询时间内解出。
   - **QR 延伸追问**：如果把这题放到真实量化数据校验里——假设方程是带噪报价或跨平台隐含汇兑比率，可能出现相互矛盾（即环乘积 $\ne 1$，对称地取 $\ln$ 后必有一方向绕环之和 $< 0$）——此时 BFS 随便找一条路就会因路径不同而算错，必须直接切入 **Bellman-Ford $-\ln$ 负环检测** 来识别矛盾环！

```python
from collections import defaultdict, deque

def calcEquation(equations: list[list[str]], values: list[float], queries: list[list[str]]) -> list[float]:
    adj = defaultdict(list)
    for (a, b), val in zip(equations, values):
        adj[a].append((b, val))
        adj[b].append((a, 1.0 / val))

    def bfs(start: str, target: str) -> float:
        if start not in adj or target not in adj:
            return -1.0
        if start == target:
            return 1.0
        q = deque([(start, 1.0)])
        visited = {start}
        while q:
            u, prod = q.popleft()
            if u == target:
                return prod
            for v, wt in adj[u]:
                if v not in visited:
                    visited.add(v)
                    q.append((v, prod * wt))
        return -1.0

    return [bfs(s, t) for s, t in queries]
```

---

## Part 3：高危易错坑与反例 + 一屏速查表 + 合书脱稿自检

### 3.1 高危易错坑与最小反例清单（5 条）

1. **陷阱一：第 $\lvert V \rvert$ 轮只把 Witness 本身标成 $-\infty$，漏掉负环下游节点**
   - **错觉**：以为经过 $\lvert V \rvert - 1$ 轮，负权环的“无限降权冲击波”已经传遍整个图，第 $\lvert V \rvert$ 轮再跑一遍就会把所有 $\delta(s, u) = -\infty$ 的点全部揪出来（甚至以为多跑几轮就够了）。
   - **最小 4 节点反例**：顶点 $\{s=0, a=1, b=2, c=3\}$；边为 $(0, 3, -100)$、$(0, 1, 0)$、$(1, 2, -1)$、$(2, 1, 0)$、$(2, 3, 0)$。其中 $1 \leftrightarrow 2$ 构成权重为 $-1$ 的负权环，且环通过 $(2,3,0)$ 直连节点 $3$，故 $\delta(s, 3) = -\infty$。
   - **逐轮手算打爆过程**：
     - 第 1 轮后：$d = [0, -1, -1, -100]$（$3$ 被直连边压到了 $-100$）；
     - 第 2–4 轮后：$d = [0, -4, -4, -100]$！
     - **致命结果**：第 $4$（$=\lvert V \rvert$）轮只有 $1, 2$ 下降成为 Witness，$3$ **的值纹丝不动停在** $-100$（哪怕你多跑 90 轮依然抓不到 $3$，直到第 101 轮绕环 100 圈才会跌破 $-100$！）。唯有从 Witness 集合 $\{1, 2\}$ 出发沿着 $G$ 做一次 BFS，才能一步通过 $2 \to 3$ 把 $3$ 正确标为 $-\infty$。

2. **陷阱二：求“至多 $k$ 跳最短路”（如 `LC 787`）时直接用原地数组 `d[v]` 代替 `prev_d`**
   - **错觉**：觉得跑 $k$ 轮 `for u, v, wt in edges` 就是走了至多 $k$ 条边。
   - **最小 4 节点反例**：顶点 $\{0, 1, 2, 3\}$，求从 $0$ 到 $3$ **至多 $k=1$ 条边**（$0$ 站中转）的最短路。边按此顺序给出：`(0, 1, 100), (1, 2, 100), (2, 3, 100), (0, 3, 500)`。
   - **打爆过程**：若仅跑 1 轮原地更新，`d[0]=0` 先把 `d[1]` 变成 `100`，紧接着在同一轮内 `(1, 2)` 读到刚更新的 `d[1]=100` 把 `d[2]` 变成 `200`，最后 `(2, 3)` 顺势把 `d[3]` 刷新成 `300`，覆盖掉真正合法的直达边 `500`！这 1 轮就悄悄连跳了 3 条边。**必须拷贝 `prev_d` 读旧写新**，才能严格锁住每轮至多前进 1 条边。

3. **陷阱三：把“图里有负权边”等同于“有负权环 / 不能求有限最短路”**
   - **错觉**：一看见边权出现负数，就慌忙判无解，或者错误地去改用无权 BFS / 普通 Dijkstra。
   - **最小 3 节点反例**：顶点 $\{s, a, b\}$，边为 $s \xrightarrow{5} a$、$a \xrightarrow{-4} b$、$s \xrightarrow{2} b$。图中含负权边 $a \to b$（$-4$），但**没有任何环**！
   - **对比结果**：Dijkstra（下周 L13 详讲）贪心先弹出较近的 $b$（距离 $2$）并锁死，错算 $\delta(s,b)=2$；而 Bellman-Ford（以及 DAG Relaxation）在存在负权边但无负环时工作完全正常，得出精确有限值 $\delta(s,b) = 5 + (-4) = 1$。

4. **陷阱四：忽视“负权环必须从源点 $s$ 可达”，或对全局检环漏加超级源点**
   - **错觉**：以为调用 `bellman_ford(Adj, w, s)` 返回的 `witnesses == []` 就说明整张图不存在负权环。
   - **最小 4 节点反例**：顶点 $\{s, x, a, b\}$；边为 $s \xrightarrow{3} x$，以及另一个孤立分量里的负环 $a \xrightarrow{-2} b \xrightarrow{-2} a$（$s$ 无法走到 $a, b$）。
   - **打爆过程**：初始化 `d[a] = d[b] = +inf`，代码里 `if d[u] == INF: continue` 导致 $a \leftrightarrow b$ 的边从未被松弛，第 1 轮结束即 `updated = False` 提前退出，返回一个正常的 `d = [0, 3, +inf, +inf]` 和空 `witnesses = []`！这对“求以 $s$ 为源点的最短路”是对的（从 $s$ 看出去确实没有负环影响），但若任务是**全市场任意币种套利检测**（全局检环），则**必须**增设超级源点 $s_0$ 连向全图所有点（或直接 `d = [0.0]*n` 跑完 `n-1` 轮 + 第 `n` 轮检查）。

5. **陷阱五：取对数建图做浮点套汇时忽略精度误差 $\varepsilon$ 引发虚假负权环**
   - **错觉**：写 `if d[u] + wt < d[v]:` 直接判断 `wt = -math.log(rate)` 是否产生负环。
   - **Python 实测数值反例**：仅有 2 个货币互相按精确公允价兑换：$R(0,1)=10.0$，$R(1,0)=0.1$（即 $1/10$，乘积严格等于 $1$）。由于 `0.1` 在 IEEE-754 二进制浮点中的微小向上舍入，在 Python 3 中直接计算 `-math.log(10.0) - math.log(0.1)` 的实际结果为 **`-4.440892098500626e-16 < 0`**！如果不设容差，第 $\lvert V \rvert$ 轮检测就会误报“存在无风险套利环”并把两种货币全标成 $-\infty$！
   - **工程修补**：在所有浮点权重 Bellman-Ford 的松弛和 Witness 检测中引入容差阈值（如 `eps = 1e-12`），写为 `if cand < d[v] - eps:`（或对实际交易问题计入真实买卖价差/手续费阈值 `fee > 0`），彻底屏蔽机器零误差。

---

### 3.2 一屏速查表（单源最短路算法横纵对照）

| 算法 / 模型（讲次） | 适用图结构与边权前提 | 时间复杂度 | 辅助空间 | 能否检测负环与 $-\infty$ | 核心机制与易错边界 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BFS（L9）** | 任意有向/无向图，**边权全相等（无权）** | $O(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 不适用（无负权） | 队列按跳数层序扩张，首次入队即最短距离 |
| **DAG Relaxation（L11）** | **有向无环图（DAG）**，允许任意正/零/负权 | $O(\lvert V \rvert + \lvert E \rvert)$ | $O(\lvert V \rvert)$ | 本身无环，绝无负权环 | 按 DFS 拓扑序逐点松弛出边一趟完成 |
| **Bellman-Ford 原地版（L12）** | **任意有向图**，允许负权边与负权环 | $O(\lvert V \rvert(\lvert V \rvert + \lvert E \rvert))$ 邻接表 / $O(\lvert V \rvert + \lvert V \rvert \lvert E \rvert)$ 边列表 | $\Theta(\lvert V \rvert)$ | **能**：第 $\lvert V \rvert$ 轮 Witness + BFS 传 $-\infty$ | 仅检测从 $s$ 可达的负环；全图检环需加超级源 $s_0$ |
| **Bellman-Ford 层同步 `prev_d`（L12）** | 任意有向图，求**至多 $k$ 条边**最短路 | $\Theta(\lvert V \rvert + k(\lvert V \rvert + \lvert E \rvert))$（`LC 787` 为 $\Theta((k+1)(\lvert V \rvert + \lvert E \rvert))$） | $\Theta(\lvert V \rvert)$ | 有限 $k$ 下路径有界，无 $-\infty$ | 对应 $(\lvert V \rvert+1)$ 层 DAG；**必须复制 `prev_d` 防单轮多跳** |
| **Dijkstra（L13 预告）** | 任意有向/无向图，**所有边权非负** $w \ge 0$ | $O((\lvert V \rvert + \lvert E \rvert)\log\lvert V \rvert)$ | $O(\lvert V \rvert + \lvert E \rvert)$ | **不能**（遇负权边贪心直接错误） | 小顶堆懒惰删除；用更严格假设换近线性速度 |

---

### 3.3 合书脱稿自检题（5 题，先自行纸推再点击核对）

1. **【核心构造与复杂度】** 请口述如何将任意带环有向图 $G=(V,E)$ 展开成 MIT 6.006 的分层 DAG $G'=(V',E')$：写出 $V'$、$E'$（含停留边）的严格定义，证明为什么 $G'$ 一定无环，并说明为何直接对 $G'$ 跑 DAG Relaxation 的结果再压缩空间就自然变成 Bellman-Ford。

   > [!tip]- 展开核对核心要点
   > 1. 顶点 $V' = \{(v, k) \mid v \in V,\ k \in \{0,\dots,\lvert V \rvert\}\}$，共 $\lvert V \rvert(\lvert V \rvert + 1)$ 个点；边包括跨层转移边 $((u, k-1), (v, k))$（权 $w(u,v)$）以及零权停留边 $((v, k-1), (v, k))$（权 $0$），总边数 $\lvert V \rvert(\lvert V \rvert + \lvert E \rvert)$。
   > 2. 无环性：每条边的层号严格加 $1$（$k-1 \to k$），不可能绕回旧层号，故 $G'$ 必为 DAG，且层号递增序 $k=0,1,\dots,\lvert V \rvert$ 就是天然拓扑序。
   > 3. 等价性与压缩：$(s,0)$ 到 $(v,k)$ 的路径删去零权停留边后与原图至多 $k$ 边的路径一一对应，故在 $G'$ 上按层跑 DAG Relaxation 即得 $\delta_k(s,v)$。由于第 $k$ 层仅依赖第 $k-1$ 层，把二维数组压缩成只保留一个 `d[v]`（并省略显式停留边）就得到原地更新 Bellman-Ford。

2. **【简单路径界与归纳证明】** 若图 $G$ 中没有从 $s$ 可达的负权环，为什么 $\lvert V \rvert - 1$ 轮松弛就足以算对所有点的最短路？请先解释最优路径的边数上界从何而来，再自己写出用来连接“第 $k$ 轮估计值”与“至多 $k$ 条边最短路”的归纳不等式与完整归纳步，最后说明如何锁定严格等号。

   > [!tip]- 展开核对核心要点
   > 1. **剥环引理与归纳假设**：无可达负环意味着任意环权 $\ge 0$；对任意游走剥去全部非负环必得边数 $\le \lvert V \rvert - 1$ 且权和不增的简单路径，因此 $\delta(s, v) = \delta_{\lvert V \rvert - 1}(s, v)$。需要证明的归纳假设为 $d^{(k)}[v] \le \delta_k(s, v)$（$\forall v \in V$）。
   > 2. **归纳步（$k-1 \to k$）**：若实现 $\delta_k(s, v)$ 的最优路径至多 $k-1$ 条边，由非增性 $d^{(k)}[v] \le d^{(k-1)}[v] \le \delta_{k-1}(s, v) = \delta_k(s, v)$；若恰用 $k$ 条边且末边为 $(u, v)$，则第 $k$ 轮扫到 $(u,v)$ 时有 $d_{\text{now}}[u] \le d^{(k-1)}[u] \le \delta_{k-1}(s,u)$，松弛后 $d[v] \le \delta_{k-1}(s,u) + w(u,v) = \delta_k(s,v)$。
   > 3. **三明治夹逼**：由 L11 上界性质 $\delta(s, v) \le d^{(\lvert V \rvert - 1)}[v]$，结合上式在 $k=\lvert V \rvert-1$ 处得 $\delta(s, v) \le d^{(\lvert V \rvert - 1)}[v] \le \delta_{\lvert V \rvert - 1}(s, v) = \delta(s, v)$，迫使严格相等。

3. **【Witness 存在性与 $-\infty$ 全传播证明】** 请不翻笔记证明两件事：(1) 为什么每一个从 $s$ 可达的负权环上**必定**至少有一个点会在第 $\lvert V \rvert$ 轮降值进入 Witness 集合 $W$？(2) 为什么把 $W$ 直接设为 $-\infty$ 还不够，必须从 $W$ 出发做 BFS？

   > [!tip]- 展开核对核心要点
   > 1. **反证法证 Witness 必存在**：环 $C$ 上每个点皆可达，故 $\delta_{\lvert V \rvert - 1}(s, v_i)$ 全有限，从而第 $\lvert V \rvert - 1$ 轮结束后所有 $d^{(\lvert V \rvert - 1)}[v_i]$ 为有限实数。若第 $\lvert V \rvert$ 轮 $C$ 上无任何点降值，则 $C$ 上所有边均满足 $d[v_i] \le d[v_{i-1}] + w(v_{i-1}, v_i)$。沿环求和，有限 `d` 值全部对消，推出 $0 \le w(C) < 0$ 的矛盾！
   > 2. **为何必须 BFS 传播**：若顶点 $u$ 此前有一条直连捷径权重极小（如 $-100$），绕负环前 $\lvert V \rvert$ 轮累积的下降量尚未跌破 $-100$，则 $u$ 不会在第 $\lvert V \rvert$ 轮降值。但任何 $\delta(s,u)=-\infty$ 的点必可由某可达负环 $C$ 抵达，而 $C$ 上必含至少一个 $w^* \in W$，故 $u$ 必然在 $G$ 中从 $W$ 可达；反之任意从 $w^* \in W$ 可达的点均可绕 $w^*$ 所属负环压向 $-\infty$。

4. **【`parent` 抽环逻辑】** 为什么从 Witness $w^*$ 沿 `parent` 指针连续回溯 $\lvert V \rvert$ 步后，不仅保证落入一个 `parent` 环，而且该环总权重必然严格小于 $0$？如果只在第 $\lvert V \rvert$ 轮“检查而不更新 `parent`”，回溯抽环会出什么问题？

   > [!tip]- 展开核对核心要点
   > 1. 第 $\lvert V \rvert$ 轮更新过的 Witness 满足 $d_{\text{end}}[w^*] < \delta_{\lvert V \rvert - 1}(s, w^*)$。对每个有父节点边 $(x, y)$ 恒有 $d_{\text{end}}[y] \ge d_{\text{end}}[x] + w(x, y)$，故若回溯到 `s` 会推导出存在简单路径权和 $< \delta_{\lvert V \rvert - 1}(s, w^*)$ 的矛盾。于是回溯 $\lvert V \rvert$ 步必受鸽巢原理限制陷入 `parent`-环 $C$。
   > 2. 取环 $C$ 中时间上**最后一次**更新的父指针边，触发条件提供严格不等号 `d_old > d_now + w`，其余边提供 `>=`，累加抵消后严格得到 `0 > w(C)`。
   > 3. 若第 $\lvert V \rvert$ 轮只检测不写回 `parent`，前 $\lvert V \rvert - 1$ 轮留下的 `parent` 树可能尚未闭合成环（例如环边恰好按逆序松弛时，最后那条合龙边直到第 $\lvert V \rvert$ 轮才被发现），导致回溯直接走回 `s` 而找不到环！

5. **【原地更新 vs `prev_d` 与套汇边界】** 在 `LC 787`（$k$ 站中转最便宜航班）与外汇套汇问题中：(1) 为什么前者需要用 `prev_d` 且循环次数是 $k+1$ 而不是 $k$？(2) 后者如果从单个币种 `USD` 出发直接跑标准 Bellman-Ford，会漏掉什么？

   > [!tip]- 展开核对核心要点
   > 1. `k` 站中转指路径中间最多经过 `k` 个停靠城市，对应最多使用 `k + 1` 条航段边；使用原地 `d` 会在单轮内按边序列顺流级联前进多条边，违背跳数上限，必须复制 `prev_d` 保证每轮只扩展 1 条边。
   > 2. 从单一源点 `USD` 跑 Bellman-Ford 只能捕获从 `USD` 可达的负权环，会漏掉 `USD` 无法到达的其他货币子图中的套利环；必须增设权为 $0$ 的超级源点连接全部货币（或直接初始化全图 `d = [0.0]*n`），并加上浮点容差 `eps` 防止无套利环因精度舍入误报。

---

## Part 4：⚠️ 防剧透隔离区——本周 Problem Session 6 / Quiz 1 / Problem Set 5 建模引导

> [!WARNING]
> **防剧透停步警示（STOP BEFORE OPENING）**
> 本区服务于 MIT 6.006 Spring 2020 Week 7 日历上的三项独立训练（注：官方 OCW 中 `Quiz 1 Review` 位于第 5 周，而非 Week 7 的 `Problem Session 6`；同时 OCW `PS5` 聚焦图遍历与状态搜索，而专门练 Bellman-Ford / 最短路建模的作业位于 `PS6`）：
> 1. **`Problem Set 5`**：基础图表示、冲突分组建模题与滑块推盘最少步数题；
> 2. **`Problem Session 6`**：Week 7 正课配套习题（`6-1 Topological Training`、`6-2 Never Return`、`6-3 DigBuild`）；
> 3. **`Quiz 1`**：覆盖前 6 周核心内容（渐近复杂度与递归式、排序、基础数据结构设计与增广、图遍历基础）。
>
> **严格执行 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 红线**：未在草稿纸上独立思考、建图或限时作答 **20–30 分钟**前，**严禁点开下方折叠框**！每次卡壳只允许先点开 **Level 1**，合上笔记自行推进后再决定是否展开下一级。

---

### 一、Problem Set 5（精选 2 道算法建模题思路引导｜对齐红线“作业绝不全写”）

> 按照 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 建议，PS5 不必陷入繁琐手工描边（Graph Practice 简单过一遍邻接矩阵/邻接表手画树即可），重点挑出 **冲突分组建模题** 与 **滑块推盘最少步数题** 两道核心建模题精做。

> [!question]- Level 1：破冰方向提示（苏格拉底追问，零算法名称与代码剧透）
> 1. **冲突分组建模题（如不兼容关系拆两组）**：如果去枚举所有成员的组别分配，情况数会指数爆炸。试着换个问法：只盯着“哪两个人绝不能分在同一组”的互斥约束，这个约束网络长什么样？当你先强制确定好其中任意一个人的归属后，所有与他直接冲突的人还有选择的余地吗？什么时候会彻底矛盾无解？
> 2. **滑块推盘最少步数题（如 6.006 Tilt 推盘）**：题目要求“最少推盘次数”而非仅仅“能否到达”。为什么不能只盯网格上某个单一坐标 `(r, c)`？如果盘面上同时有多个会动的滑块，要想完整决定下一步往哪边滑会撞到哪儿，最少必须把哪些信息打包成“系统此刻的完整状态”，每次推盘又对应状态之间怎样的单步跳转？

> [!tip]- Level 2：核心建模骨架（状态定义、建图边与搜索框架）
> 1. **冲突分组 $\to$ 二分图判定（2-Coloring）骨架**：
>    - 将每个人视为顶点，互斥关系连成无向邻接表 `Adj`，维护颜色表 `color[u] in {None, 0, 1}`。
>    - **关键陷阱**：原图未必全连通！必须外层遍历全图每个未染色顶点 `s` 作为起点跑 BFS 或 DFS（赋予 `color[s] = 0`）。
>    - 每当从 `u` 访问邻居 `v`：若 `color[v] is None`，赋相反颜色 `1 - color[u]` 并入队/递归；若 `color[v] == color[u]`，立即可判定存在奇环（不可二分）。
> 2. **推盘最少步数 $\to$ 隐式状态空间 BFS 骨架（Tilt）**：
>    - **顶点（State）**：不可变、可哈希的棋盘状态快照（如嵌套元组 `tuple(tuple(row) ...)` 或排序后的动态滑块坐标元组）；
>    - **边（Transition）**：从状态 `S` 朝 4 个方向（上/下/左/右）各模拟一次“整盘滑动直到撞墙或撞到已停稳滑块”得到新状态 `S'`，每条有向边权重统一为 $1$（代表 1 步操作）；
>    - **算法**：从初始状态 `S_init` 出发跑标准 L9 BFS（配合 `visited` 哈希集合与 `parent` 回溯路径），首次命中满足目标判定条件的 `S_goal` 时所处层数即为全局最少步数。

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **二分图正确性等价链**：一个无向图可二染色 $\iff$ 图中不包含任何**奇数长度的环（Odd Cycle）**。证明方向：若 BFS 染出相邻同色边 $(u, v)$，沿 BFS 树从 $u, v$ 回溯到最近公共祖先，左右深度同奇偶，加上 $(u, v)$ 恰构成一条奇环；反之任何奇环都无法二染色。时间复杂度 $O(\lvert V \rvert + \lvert E \rvert)$。
> 2. **隐式状态 BFS 复杂度界定与工程防超时**：
>    - 图算法复杂度**绝不能写“$O(n^2)$”这种模糊符号**，必须拆成可达状态数 $\lvert V_{\text{state}} \rvert$、单次转移模拟代价 $T_{\text{move}}$ 与哈希操作时间！
>    - 若用排序滑块坐标表示配置，$b \times b$ 棋盘放 $k$ 个滑块时总状态上界 $\le \binom{b^2}{k}$，整体复杂度 $O(\lvert V_{\text{reach}} \rvert \cdot (\text{状态拷贝与移动模拟代价}))$。
>    - 必须检查边界：**初始态是否就已经满足目标（直接返回 0 步）**，以及状态集合无法抵达目标时是否正确返回 `None` / 无解。

---

### 二、Problem Session 6（Week 7 课后题：`6-1` / `6-2` / `6-3` 建模引导）

> Week 7 的 `Problem Session 6` 包含三道图论建模练习：**`6-1 Topological Training`**、**`6-2 Never Return`** 与 **`6-3 DigBuild`**（建议先独立读题画图思考 20 分钟以上，再按需逐级展开）。

> [!question]- Level 1：破冰方向提示（苏格拉底追问，零算法名称剧透）
> 1. **`6-1 Topological Training`**：给定一群事件之间的先后依赖约束，什么情况下一条线性的安排顺序算“全部满足”？如果你对原本合法的约束图做一点局部边修改（比如反转或新增一条依赖），究竟出现什么结构才会导致“再也排不出任何合法顺序”？
> 2. **`6-2 Never Return`**：题目要求路径每往前走一步，到指定地标的“参考距离”必须严格变大。先停下来想清楚：每个路口到地标的参考距离是不是一个固定不变的静态属性？这条“步步严格变远”的门槛会把原图里哪些边过滤掉，剩下那些合法保留边还可能绕出闭环吗？
> 3. **`6-3 DigBuild`**：$d_1$ 块 $b_1$ 型方块可以按规则换成 $d_2$ 块 $b_2$ 型方块，题目关心能否无限刷出某类方块（或求最优转换路径）。单次兑换在数量上是**乘以比率** $d_2 / d_1$，有什么初等函数能把连续几步兑换的“比率连乘”变成沿路径相加减的代价？“能够无限放大某种方块数量”在转换链里对应哪种路径结构？

> [!tip]- Level 2：核心建模骨架（模型转换、关键数据结构与算法骨架）
> 1. **`6-1` 拓扑序验证与图变动骨架**：
>    - 给定序列是否合法：记录每个顶点在序列中的位置下标 `pos[u]`，只需逐边验证是否满足 `pos[u] < pos[v]`；
>    - 修改边后是否仍存在合法拓扑序：等价于新图是否仍为 DAG，用 L10 `full_dfs` 检测有向后向边（或入度拓扑排序是否收齐全部 $\lvert V \rvert$ 个点）。
> 2. **`6-2` 两阶段静态距离过滤 + DAG 最短路骨架**：
>    - **第一阶段**：以地标 `gorge` 为源点跑全图静态最短路（无权用 L9 BFS，正权用最短路），算出每个顶点 $v$ 的基准距离 `dist[v]`；
>    - **第二阶段**：构造新有向图 $G_{\text{away}}$，只保留那些严格满足 `dist[u] < dist[v]` 的原图边 $(u, v)$（丢弃等距边与拉近边）。由于沿每条保留边 `dist` 严格递增，$G_{\text{away}}$ **天然是一个 DAG**，且按 `dist` 从小到大排序就是现成拓扑序，直接一趟 DAG Relaxation 即可求解！
> 3. **`6-3` 负对数转换 + Bellman-Ford Witness 传播骨架**：
>    - 把每种方块建成一个顶点；兑换规则 $(d_1, b_1, d_2, b_2)$ 建有向边 $b_1 \to b_2$，倍率 $r = d_2 / d_1$，赋边权 $w = -\ln(d_2 / d_1)$；
>    - 多轮兑换净放大（$\prod r_i > 1$）$\iff \sum w_i < 0$（出现负权环）。从起始已有方块（若全能起步则加超级源点）跑标准 **Bellman-Ford**：第 $\lvert V \rvert$ 轮找 Witness 并做 BFS 传播 $-\infty$，凡被标为 $-\infty$ 的方块类型即可无限刷出。

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **`6-1` 复杂度与概念区分**：核验给定拓扑序只需 $O(\lvert V \rvert + \lvert E \rvert)$；重算是否存在拓扑序同样只需 $O(\lvert V \rvert + \lvert E \rvert)$。千万别混淆“拓扑序存在（DAG）”与“拓扑序唯一（DAG 存在哈密顿路径，即相邻拓扑顶点间均有有向边）”。
> 2. **`6-2` 严格递增去环与边界**：证明 $G_{\text{away}}$ 无环仅需一行反证——沿任意假想环走一圈会得出 `dist[v_0] < dist[v_0]` 矛盾。易漏边界：必须剔除 `dist[u] == dist[v]` 的平级边，且对地标根本不可达的点（`dist = +inf`）不可误连进有限距离节点。总时间由第一阶段决定（无权为线性 $O(\lvert V \rvert + \lvert E \rvert)$）。
> 3. **`6-3` Witness 传播与浮点精度（直击 Part 3 陷阱）**：如果某方块 $t$ 自身处于一个正权/普通转化分支上，但其上游连着某个负对数增益环，**仅看 $t$ 在第 $\lvert V \rvert$ 轮是否降值会漏判（参见 Part 3 陷阱一）**，必须从第 $\lvert V \rvert$ 轮全部 Witness 做 BFS 传播才能抓全所有可无限制造的方块！同时用浮点 $-\ln$ 时记得加容差 `eps` 避免恰好 $1:1$ 循环误判（复杂度按边列表实现为 $O(\lvert V \rvert + \lvert V \rvert \lvert E \rvert)$，其中 $\lvert V \rvert=n$ 为方块种类数，$\lvert E \rvert$ 为规则数）。

---

### 三、Quiz 1（前 6 周综合期中闭卷备考引导）

> **覆盖范围核对**：MIT 6.006 Spring 2020 `Quiz 1` 考查第 1–6 周内容（渐近界与递归式、比较与线性时间排序、Hash Table / BST / 树增强 / Binary Heap 数据结构设计，以及图遍历基础）。**注意：L12 Bellman-Ford 本身不进入 Quiz 1 考纲**，但时间上恰好与 Week 7 重合，借以下三层检验前 6 周根基是否扎实。

> [!question]- Level 1：考前 3 分钟题型识别路由（苏格拉底自问，零具体算法剧透）
> 1. **看到递归式或循环嵌套问运行时间**：每次递归把问题规模拆成了几份、每份缩成多大、合并这一层本身要花多少代价？叶子总和与根部合并代价的增长竞赛到底谁赢了，还是刚好每一层旗鼓相当？
> 2. **看到“设计一个动态数据库支持多类增删改查在指定对数/常数级时间完成”**：哪些查询需要“按唯一键瞬间定位”，哪些查询需要“按数值大小排序、维护动态极值或统计区间/前 $k$ 项”？单一基础容器能同时满足吗？若要多种结构联动，更新数据时怎么互指同步？
> 3. **看到图上“能否到达 / 分组 / 最少步数 / 先修顺序”**：边权是全部相等还是各有不同？图有没有可能分成多个不连通部分？图是直接给齐点边，还是需要自己从操作规则里抽象出来？

> [!tip]- Level 2：高频设计题骨架（复杂度分析与组合数据结构维护模板）
> 1. **Master Theorem 与递归树核对骨架**：
>    - 对 $T(n) = a T(n/b) + f(n)$，先算临界指数 $n^{\log_b a}$，对比叶子主导（Case 1）、各层均衡乘 $\log n$（Case 2）与根部正则主导（Case 3）；若出现非常数系数或减法缩规模 $T(n-c)$，果断手画递归树按层求和。
> 2. **AVL 树节点增强（Subtree Augmentation）通用三步骨架**：
>    - Step 1：**定义附加属性** $x.P$（如 `size`、`sum`、子树极值），明确它**只取决于自身字段与左/右子节点属性** $x.\text{left}.P,\ x.\text{right}.P$；
>    - Step 2：**证明局部 $O(1)$ 维护性**（插入/删除/旋转只影响沿根路径 $O(\log n)$ 个祖先，自底向上重算 `maintain(x)`，保住 $O(\log n)$）；
>    - Step 3：**写出 $O(\log n)$ 查询算法**（从根向下利用左右子树属性走对分支）。
> 3. **组合数据库设计常见范式（Hash Table + 增强 AVL / Heap）**：
>    - 若要求按 `id` 期望 $O(1)$ 查找并按 `score` 在 $O(\log n)$ 做有序/排名/区间查询：用 **Hash Table** 存 `id -> node_ptr` 直接定位 AVL 节点，AVL 树按 `(score, id)` 打破平局（tie-breaking），更新时先查哈希定位再删旧插新。

> [!success]- Level 3：Quiz 考场高频失分雷区与核对清单
> 1. **算法复杂度写错参数与隐藏假设**：值域很大时基数排序（Radix Sort）为 $O(n(1 + \log_n u))$（仅当 $u = n^{O(1)}$ 才线性！）；图算法必须同时写出 $\lvert V \rvert$ 与 $\lvert E \rvert$。
> 2. **AVL 增强违背局部性**：千万别在节点里存“全局排名 `rank`”（插入一个最小值会导致后面 $O(n)$ 个节点全部失效），只能存只依赖子树的局部增量（如 `subtree_size`），查询时再边走边累加。
> 3. **写完设计题的 30 秒口头自查**：(a) 是否交代了需要维护的核心不变量？(b) 每个接口时间界是否标清了“期望（expected）”“均摊（amortized）”或“最坏（worst-case）”？(c) 是否验证了空结构、重复关键字（tie-breaking）与查无此键三大边界？
