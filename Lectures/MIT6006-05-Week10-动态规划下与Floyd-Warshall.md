---
categories:
  - "[[Lectures]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
order: 5
chapter: "Week 10 (L17)"
topics:
  - "[[Dynamic Programming]]"
  - "[[Floyd-Warshall]]"
status: learning
created: 2026-11-22
updated: 2026-11-22
last_reviewed:
---

# 05｜Week 10（L17）：动态规划（下）—— 子问题扩展、Floyd-Warshall APSP、算术加括号与钢琴指法 `[QR 高频重点]`

> **OCW 周次**：Week 10（MIT 6.006 Spring 2020 官方日程：**本周无 Problem Session**，课后独立演练为 `Quiz 2` 与 `Problem Set 7`）  
> **讲次**：Lecture 17 & Recitation 17（Dynamic Programming, Part 3: APSP, Parens, Piano）  
> **优先级**：`[QR 高频重点]`（对照 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 6 周：区间 DP 与 LeetCode `516` / `312`；第 5 周已铺垫 PS7 状态设计）  
> **系列导航**：[[MIT6006-00-学习导航与官方资源指南|总目录与资源指南]] ｜ 上一篇：[[MIT6006-04-Week09-动态规划上中与SRTBOT|Week 9（L15–L16）DP Part 1–2：SRTBOT 与经典序列 DP]] ｜ 下一篇：[[MIT6006-06-Week11-动态规划Part4与计算复杂度|Week 11（L18–L19）DP Part 4 与复杂性理论]] ｜ 阶段打卡：[phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md)

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 同样在全源最短路里增加一维参数 $k$，为什么按“路径至多 $k$ 条边”扩展在稠密图上只能做到 $O(\lvert V \rvert^4)$，而改按“允许使用的中间节点前缀”定义就能降到 $\Theta(\lvert V \rvert^3)$？请写出原地空间压缩的安全性证明（说明 $k$ 必须放最外层以及无负环为何保证第 $k$ 行列不被提前污染） → [[#2. Floyd-Warshall 的顶点前缀扩展：完整 SRTBOT 与零跳步归纳证明]]、[[#3. 空间优化至 $O(\lvert V \rvert^2)$ 原地更新的安全性证明与负环检测]]
> 2. 算术表达式加括号允许 $\{+, \times\}$ 与负数时，构造一个极小反例说明只存子区间最大值为什么会丢掉全局最优解，再从函数性质证明为什么只需额外记录一个极值就能彻底闭合并保证不遗漏任何中间取值 → [[#3. 子问题扩展：SRTBOT、双线性四角极值证明与 Python 实现]]、[[#3.1 高危易错坑与最小反例清单（4 条）]]
> 3. 用“子问题扩展”思想对比钢琴指法与戳气球（`LC 312`）：前者为什么朴素后缀状态 `x(i)` 无法计算接缝代价、增加哪一维参数即可解耦；后者为什么正向枚举“第一个戳破的气球”会破坏子区间独立性、应如何重新定义区间状态与决策顺序 → [[#2.4 钢琴指法（Piano Fingering）与 Recitation 17 状态扩展思维]]、[[#3.1 高危易错坑与最小反例清单（4 条）]]

---

## Part 1：本周知识地图与前置依赖

### 1.1 前置依赖回顾

在进入 Lecture 17 与 Recitation 17 之前，确保以下三块地基已在脑中打牢（本讲每道母题都会直接调用它们）：

1. **SRTBOT 六步框架与子问题依赖 DAG（L15）**：
   - 动态规划的本质是 **“带有记忆化的仔细暴力搜索”（Careful Brute Force）**。所有合法 DP 都能画出**子问题依赖 DAG（或超图）**：依赖图决定先算谁（拓扑序 `T`），`Relate` 决定如何合并前驱子问题的答案——例如本章的算术加括号与 `LC 312` 每次都要把**两个子区间**的答案组合起来，就不再是普通图上的单路径最短路。
   - **生杀线**：任何合法的 `SRTBOT` 建模必须同时满足两条硬约束——① 依赖关系**无环（Acyclic）**（即存在严格拓扑序 `T`）；② 当前子问题的返回值足以完整支撑上层 `Relate` 转移，不能缺失关键边界或符号特征信息。
2. **序列与子串（区间）子问题设计模板（L16）**：
   - 单序列前缀 `A[:i]` 或后缀 `A[i:]` 产生 $\Theta(n)$ 个子问题；区间/子串 `A[i:j]`（$0 \le i \le j \le n$）产生 $\Theta(n^2)$ 个子问题，通常以**区间长度 $L = j - i$ 从小到大**作为拓扑序。
   - 我们在 L16 的 **LIS（最长递增子序列）** 已经初尝“加约束”的威力：朴素“`A[i:]` 上的 LIS 长度”无法直接拼接转移，一旦加上“必须以 `A[i]` 开头”这一约束，转移立刻打通。L17 将把这一招升格为通用范式——**子问题扩展（Subproblem Expansion）**。
3. **全源最短路（APSP）与 Johnson 算法基准（L14）**：
   - 给定带权有向图 $G = (V, E, w)$（允许负边权），要求出所有顶点对 $(u, v) \in V \times V$ 的最短路权 $\delta(u, v)$，并识别负权环。
   - 前置两种基准做法：跑 $\lvert V \rvert$ 次 Bellman-Ford 需 $O(\lvert V \rvert^2 \lvert E \rvert)$；**Johnson 算法**通过超级源点算势函数 $h(v)$ 将边权非负化后跑 $\lvert V \rvert$ 次 Dijkstra，复杂度为 $O(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert)$（Fibonacci 堆理论最优）或 $O(\lvert V \rvert (\lvert V \rvert + \lvert E \rvert) \log \lvert V \rvert)$（二叉堆）。本周将用纯 DP 视角给出结构极简的 $O(\lvert V \rvert^3)$ **Floyd-Warshall** 算法。

### 1.2 本周逻辑脉络图

```mermaid
flowchart TD
    Pre["前置地基: L15 SRTBOT / L16 区间与约束起点 / L14 APSP与Johnson"] --> Core["L17 核心主题: 子问题扩展 (Subproblem Expansion / Adding Constraints)"]
    Core --> Why1["动机一: 打破图转移中的环 (加单调递增参数 k)"]
    Core --> Why2["动机二: 补足局部转移缺失的信息 (加极值或状态维度)"]
    Why1 --> BF["APSP 试探: 边数扩展 d(u, v, k) 得 O(V^4)"]
    BF -->|"换用顶点前缀集合 {0..k-1}"| FW["Floyd-Warshall: O(V^3) 时间与 O(V^2) 原地覆盖证明"]
    FW --> NegC["负环判别: 对角线 d(v, v) 小于 0 与 Johnson 算法稀疏稠密对比"]
    Why2 --> Paren["算术加括号: 含负数时单存 max 失效, 需扩展 opt in {max, min}"]
    Paren --> Interval["区间 DP 范式: 按区间长度 L 递增与母题迁移"]
    Interval --> LC516["LC 516 最长回文子序列: 两端匹配收缩"]
    Interval --> LC312["LC 312 戳气球: 选最后戳破气球切断跨区间耦合"]
    Why2 --> Piano["钢琴指法与 R17: 后缀加当前手指 f 得 O(n F^2) 与高维和弦扩展"]
```

### 1.3 本周要回答的 5 个核心问题

1. 当朴素子问题在局部转移时遭遇“信息不足”或“依赖成环”时，**子问题扩展（Subproblem Expansion）** 如何通过增加约束维度（如顶点前缀下标 $k$、极值符号 $\text{opt} \in \{\max, \min\}$、当前手指 $f$）恢复无环 DAG 与最优子结构？
2. 同样是加一维参数 $k$，为什么 Bellman-Ford 的“边数上限 $k$”做 APSP 在稠密图上需要 $O(\lvert V \rvert^4)$，而 Floyd-Warshall 把 $k$ 定义为“允许使用的中间顶点前缀 $\{0, \dots, k-1\}$”就能降到 $O(\lvert V \rvert^3)$？
3. Floyd-Warshall 原地压缩成二维矩阵 `d[u][v] = min(d[u][v], d[u][k] + d[k][v])` 后，第 `k` 轮循环中既读又写同一张表——为什么在**无负权环**时不会破坏 `d[u][k]` 与 `d[k][v]` 的旧值语义？若存在负权环，对角线 `d[v][v] < 0` 又如何保证必然暴露？
4. 为什么算术加括号允许**负数**后，只保留区间最大值的 `x(i, j)` 会产生错误答案？如何通过 `min` + `max` 双状态打通，并将这种“按区间分割 / 按最后一步决策”的思维迁移到 LeetCode `516` 与 `312`？
5. 在钢琴指法问题中，只写一维状态 `x(i)` 为什么算不出音符交接处的过渡代价？扩展出 `x(i, f)` 后为什么能在手指数 $F = 5$ 为常数时达到 $O(n)$ 线性时间，且还能进一步扩展到双手和弦与多步历史约束？

---

## Part 2：Lecture 17 & Recitation 17 核心概念、子问题扩展与 Python 实现

> **防剧透声明**：Part 1 至 Part 3 仅覆盖 Lecture 17、Recitation 17 正课知识与常规 LeetCode 映射，**100% 不剧透**本周 `Quiz 2` 与 `Problem Set 7` 的具体题目与解答；相关演练引导统一隔离在文末 Part 4 的折叠框中。

### 2.1 核心主题：子问题扩展（Subproblem Expansion / Adding Constraints）

写不出 DP 转移方程时，90% 的卡壳都不是“不够聪明”，而是**你最初定义的子问题带的信息太少，或者允许的路径产生了自环依赖**。Lecture 17 给出了一套高度工程化的修补法则——**子问题扩展（Subproblem Expansion）**：

1. **为什么朴素子问题会失败？两大经典病因**：
   - **病因 A（依赖成环，Cyclic Dependence）**：在一般有向图中求最短路，若只定义 $d(u, v)$ 为“$u$ 到 $v$ 的最短路”，展开一步转移 $d(u, v) = \min_{(u, x) \in E} \{w(u, x) + d(x, v)\}$，当图里有环 $u \to x \to u$ 时，子问题 $d(u, v)$ 依赖 $d(x, v)$ 而 $d(x, v)$ 又依赖 $d(u, v)$——依赖图成环，拓扑序不存在！
     - **解法**：加入一个**在转移中严格单调递减（或有限受控增大）的层级参数** $k$（如“最多 $k$ 条边”或“仅允许使用前 $k$ 个节点做中转”），把图强行拉直成有向无环的分层 DAG。
   - **病因 B（信息缺失 / 非马尔可夫性，Missing Information）**：子问题只返回了一个最优数值，但父问题的转移代价或合法性**还依赖于达到该最优解时的某项边界/极值特征**。
     - **解法**：把父问题做决策时**唯独缺少的那一点额外信息**直接“加进子问题参数列表里”（Adding Constraints），强行规定子问题必须满足该附加特征。
     - **本周三大例证**：
       - 算术加括号中，负数相乘会反转大小号 $\implies$ 必须补参数 $\text{opt} \in \{\max, \min\}$（状态数 $\times 2$）。
       - 钢琴指法中，音符 $i$ 到 $i+1$ 的跨指难度取决于两边分别用了哪根手指 $\implies$ 必须补参数“音符 $t_i$ 所用手指 $f$”（状态数 $\times F$）。
       - `LC 312` 戳气球中，先戳中间气球会改变左右邻居关系 $\implies$ 必须改用**逆向区间界定**“开区间 `(l, r)` 内最后一个被戳破的气球 $k$”，锁死边界 `arr[l]` 与 `arr[r]`。

2. **子问题扩展的设计代价与平衡铁律**：
   - 每增加一个取值范围为 $K$ 的扩展参数，总子问题数量就乘上 $\lvert K \rvert$。
   - 只要 $\lvert K \rvert$ 是**常数**（如 $\max/\min$ 的 $2$、单手手指的 $5$）或**低阶多项式**（如顶点数 $\lvert V \rvert$），总运行时间仍稳居低阶多项式甚至线性时间；只有当缺失信息是指数级历史集合（如记录“已访问过的所有节点子集 $S \subseteq V$”）时，才需要进入指数级状态压缩 DP 或 NP 难问题领域（留待第 11 周 L19）。

---

### 2.2 APSP via DP：Bellman-Ford 边数扩展回顾 & Floyd-Warshall 算法 `[QR 高频重点]`

#### 1. 问题设定与“边数扩展”的 $O(\lvert V \rvert^4)$ 基准

给定有向带权图 $G = (V, E, w)$，为方便编号记 $V = \{0, 1, \dots, n-1\}$（其中 $n = \lvert V \rvert$），允许边权 $w(u, v) \in \mathbb{R}$ 为负。目标是求所有有序顶点对 $(u, v) \in V \times V$ 的最短路径权值 $\delta(u, v)$，并在图存在负权环时正确检出。

先套用 L12（Bellman-Ford）的**边数上限扩展（Hop-count Expansion）** 尝试求解 APSP：
- 定义 $d_{\text{hop}}(u, v, k)$ = 从 $u$ 到 $v$ **至多使用 $k$ 条边**的最短路权（$k \in \{0, 1, \dots, n-1\}$）。
- **转移**：枚举最后一条边 $(x, v) \in E$（或者不加边保持 $k-1$ 条边）：
  $$d_{\text{hop}}(u, v, k) = \min\Big\{\, d_{\text{hop}}(u, v, k-1),\;\; \min_{(x, v) \in E} \big(d_{\text{hop}}(u, x, k-1) + w(x, v)\big) \,\Big\}$$
- **复杂度分析**：每个状态 $d_{\text{hop}}(u, v, k)$ 的入度扫描成本按固定 $(u, k)$ 均摊到全部 $v$ 需 $O(\lvert V \rvert + \lvert E \rvert)$，共 $n$ 层（$k = 1 \dots n-1$）且有 $n$ 个起点 $u$，故总时间为 **$O(\lvert V \rvert^2 \lvert E \rvert)$**。在稠密图（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）上，这直接退化为 **$O(\lvert V \rvert^4)$**！（即便改用路径对半拆分 $d_{\text{hop}}(u, v, 2k) = \min_{x \in V}(d_{\text{hop}}(u, x, k) + d_{\text{hop}}(x, v, k))$ 配合矩阵快速幂，也仍需 $O(\lvert V \rvert^3 \log \lvert V \rvert)$。）

**核心发问**：能不能换一种对路径的“逐步放开限制方式”，让每升高一层 $k$ 时，每个子问题 $(u, v)$ 只需检查 **$O(1)$** 个候选分支，从而砍掉内层整整一重 $\lvert V \rvert$ 的扫描？

#### 2. Floyd-Warshall 的顶点前缀扩展：完整 SRTBOT 与零跳步归纳证明

**动机桥梁（为什么顶点前缀完胜边数扩展）**：边数扩展每升高一层 $k$，路径最后一步可能从任意入邻节点 $x$ 转移过来（或对半切分任意中点 $x \in V$），导致单状态转移度数达 $O(\lvert V \rvert)$、在稠密图上总时间为 $O(\lvert V \rvert^4)$。如果我们改为按**允许作为中间节点的顶点前缀** $\{0, \dots, k-1\}$ 逐层扩展，那么每次把 $k-1$ 推进到 $k$ 时，只多开放了**唯一一个新候选节点** $k-1$——每个点对 $(u, v)$ 只需做一个二选一的 $O(1)$ 抉择（“经过 $k-1$”或“跳过 $k-1$”），直接把单状态转移度数从 $O(\lvert V \rvert)$ 压到 $O(1)$，总复杂度降为 $O(\lvert V \rvert^3)$！

**关键定义**：把所有顶点编号为 $V = \{0, 1, \dots, n-1\}$，记前 $k$ 个顶点组成的前缀集合为：
$$V_k = \{0, 1, \dots, k-1\} \quad (V_0 = \varnothing,\;\; V_n = V)$$
所谓“严格中间节点”，指路径 $v_0 \to v_1 \to \dots \to v_m$ 中除起点 $v_0 = u$ 与终点 $v_m = v$ 以外的内部顶点 $\{v_1, \dots, v_{m-1}\}$。

- **S (Subproblems)**：$d(u, v, k)$ = 从 $u$ 到 $v$ 的所有**中间节点全部属于** $V_k = \{0, \dots, k-1\}$ 的简单路径中的最小权值（$u, v \in V$，$k \in \{0, 1, \dots, n\}$）。总子问题数为 $n^2 (n+1) = \Theta(\lvert V \rvert^3)$。
- **R (Relate)**：当 $k \ge 1$ 时，新解禁了一个候选中间节点 $k - 1$（即 $V_k = V_{k-1} \cup \{k-1\}$）。考察任意一条只使用 $V_k$ 作中间节点的最优**简单路径** $p$（在无负权环假设下，任意非简单路径包含的环总权 $\ge 0$，删掉环后路径更短或相等，因此总存在简单最优路径）：
  1. $p$ **不经过中间节点** $k - 1$：则 $p$ 的所有中间节点都属于 $V_{k-1}$，最短权正是 $d(u, v, k-1)$。
  2. $p$ **经过中间节点** $k - 1$：因为 $p$ 是**简单路径**，节点 $k-1$ 在整条路径内部至多出现一次。在 $k-1$ 处把 $p$ 劈成前缀 $p_1: u \leadsto (k-1)$ 与后缀 $p_2: (k-1) \leadsto v$ 两段——由于 $k-1$ 既作为 $p_1$ 的终点又作为 $p_2$ 的起点，且不再于内部重复，故 $p_1$ 和 $p_2$ 的所有严格中间节点**必定全落在 $V_{k-1}$ 内**！由最优子结构，此情况的最短总权为 $d(u, k-1, k-1) + d(k-1, v, k-1)$。
  综合两种穷尽情况：
  $$d(u, v, k) = \min\Big\{\, d(u, v, k-1),\;\; d(u, k-1, k-1) + d(k-1, v, k-1) \,\Big\}$$
- **T (Topological Order)**：第 $k$ 层仅依赖第 $k - 1$ 层（严格减小 $1$），故按 $k = 1, 2, \dots, n$ **从小到大**计算（同一层内 $(u, v)$ 顺序任意）。
- **B (Base cases)**：当 $k = 0$ 时，$V_0 = \varnothing$，不允许任何中间节点，只能原地不动或走一条直接边：
  $$d(u, v, 0) = \begin{cases} 0, & u = v \text{（若存在负权自环 }(u,u)\text{，则直接边会触发负环检测）} \\ w(u, v), & (u, v) \in E \text{ 且 } u \ne v\text{（有重边时取最小权）} \\ +\infty, & \text{其他情况（无直连边）} \end{cases}$$
- **O (Original problem)**：全部顶点均允许作为中间节点，故原问题答案为所有点对 $(u, v)$ 的 $d(u, v, n)$。
- **T (Time & Space)**：共有 $\Theta(\lvert V \rvert^3)$ 个子问题，每个转移仅做 **1 次加法 + 1 次取小**（严格 $O(1)$），故总时间为 **$\Theta(\lvert V \rvert^3)$**。朴素三维表占空间 $\Theta(\lvert V \rvert^3)$；采用下文的原地二维数组后空间降至 **$\Theta(\lvert V \rvert^2)$**。

**【零跳步数学归纳法正确性证明】**（假设图 $G$ 中不含负权环）
- **归纳命题** $P(k)$：对所有 $u, v \in V$，$d(u, v, k)$ 等于从 $u$ 到 $v$ 且严格中间节点集合 $\subseteq V_k$ 的所有路径（记其下确界为 $\delta_k(u, v)$）的最短路径权值。
- **基例** $k = 0$：$V_0 = \varnothing$ 意味着路径内部不能有任何顶点，只剩下“$0$ 条边的空路径”（仅当 $u = v$ 时合法，权 $0$）和“$1$ 条边的直连路径”（当 $(u, v) \in E$ 时权为 $w(u, v)$，无负自环时 $u=v$ 取 $0$ 更优或相等）。若无边且 $u \ne v$，路径集为空，权下确界为 $+\infty$。Base case 定义与 $\delta_0(u, v)$ 完全一致，$P(0)$ 成立。
- **归纳步（假设 $P(k-1)$ 成立，证 $P(k)$）**：
  - **上界方向（$d(u, v, k) \ge \delta_k(u, v)$）**：若转移取第一项 $d(u, v, k-1)$，由 $P(k-1)$ 存在一条中间节点 $\subseteq V_{k-1} \subseteq V_k$ 的合法路径权等于 $d(u, v, k-1)$；若取第二项且两项均有限，由 $P(k-1)$ 存在中间节点 $\subseteq V_{k-1}$ 的路径 $p_1: u \leadsto (k-1)$ 与 $p_2: (k-1) \leadsto v$，拼接 $p_1 \circ p_2$ 的中间节点必属于 $V_{k-1} \cup \{k-1\} = V_k$（即便拼接后经过重复点，因无负权环，删掉多余闭环不增大总权且不扩大中间节点集），因此 $d(u, v, k)$ 必定是某条合法路径的权（或更高），从而 $d(u, v, k) \ge \delta_k(u, v)$。
  - **下界方向（$d(u, v, k) \le \delta_k(u, v)$）**：若 $\delta_k(u, v) = +\infty$ 则不等式平凡成立；否则因无负权环，必存在一条简单路径 $p^*$ 达到 $\delta_k(u, v)$，且 $p^*$ 的中间节点 $\subseteq V_k$。若 $k - 1$ 不是 $p^*$ 的中间节点，则 $p^*$ 的中间节点全在 $V_{k-1}$ 中，由 $P(k-1)$ 知 $d(u, v, k-1) \le w(p^*) = \delta_k(u, v)$；若 $k - 1$ 是 $p^*$ 的中间节点，由简单性知 $k - 1$ 在 $p^*$ 中恰好出现一次，拆成 $p^* = p_1^* \circ p_2^*$，其中 $p_1^*: u \leadsto (k-1)$ 与 $p_2^*: (k-1) \leadsto v$ 的中间节点均不再含 $k - 1$，故全部属于 $V_{k-1}$。由 $P(k-1)$ 得 $d(u, k-1, k-1) \le w(p_1^*)$ 且 $d(k-1, v, k-1) \le w(p_2^*)$，相加有 $d(u, k-1, k-1) + d(k-1, v, k-1) \le w(p^*) = \delta_k(u, v)$。两类情况中取 $\min$ 后必有 $d(u, v, k) \le \delta_k(u, v)$。
  - 夹逼即得 $d(u, v, k) = \delta_k(u, v)$，$P(k)$ 得证！

#### 3. 空间优化至 $O(\lvert V \rvert^2)$ 原地更新的安全性证明与负环检测

在实际代码中，我们并不开三维数组 `d[n][n][n+1]`，而是只保留一张二维矩阵 `d[u][v]`，在第 `k` 轮（对应上文刚解禁第 `k` 号顶点，即把第 $k$ 步对应成顶点下标 `k`）直接**原地覆盖（In-place）**：
```python
for k in range(n):
    for u in range(n):
        for v in range(n):
            d[u][v] = min(d[u][v], d[u][k] + d[k][v])
```
初学者最致命的疑惑在于：**第 `k` 轮循环中，内层既在修改 `d[u][v]`，又在读取同一张表里的 `d[u][k]` 与 `d[k][v]`——如果之前已经按某个顺序算过了 `(u, k)` 或 `(k, v)`，会不会把第 `k+1` 层的“新值”当成第 `k` 层的“旧值”误用，从而破坏转移公式？**

**【严格安全性证明（无负权环假设下）】**：
考察固定外层轮次 `k` 内部，任何一个形如 `d[u][k]`（第 `k` 列）或 `d[k][v]`（第 `k` 行）的元素被原地公式更新时会发生什么：
1. 当循环执行到 `(u, k)`（更新第 `k` 列元素）时，原地公式计算：
   $$d_{\text{new}}[u][k] = \min\Big\{\, d_{\text{old}}[u][k],\;\; d_{\text{old}}[u][k] + d[k][k] \,\Big\}$$
   因为图**没有负权环**，从节点 `k` 出发再回到 `k` 的任何闭环路径总权值都 $\ge 0$，且空路径权值为 $0$，因此整个算法过程始终满足 **$d[k][k] = 0$**（至少 $d[k][k] \ge 0$）。于是 $d_{\text{old}}[u][k] + d[k][k] \ge d_{\text{old}}[u][k]$，取 $\min$ 的结果**恒等于** $d_{\text{old}}[u][k]$！
2. 完全对称地，当循环执行到 `(k, v)`（更新第 `k` 行元素）时：
   $$d_{\text{new}}[k][v] = \min\Big\{\, d_{\text{old}}[k][v],\;\; d[k][k] + d_{\text{old}}[k][v] \,\Big\} = d_{\text{old}}[k][v]$$
   第 `k` 行的所有元素在整个第 `k` 轮同样**纹丝不动**！
3. 至于 `(k, k)` 本身，$\min(d[k][k], 2 d[k][k]) = 0$ 也保持不变。
4. 结论：在第 `k` 轮的任何时刻，`d[u][k]` 和 `d[k][v]` 无论是否已经历过本轮的赋值语句，其存储的数值都**严格等于第 `k` 轮开始前的旧值**（即三维表中的 $d(u, k, k)$ 与 $d(k, v, k)$），而待更新的 `d[u][v]` 之前只在本轮被写一次。因此，**无负权环时原地二维数组更新与三维数组 $d(u, v, k)$ 的数值逐项完全等价！**

**【负权环检测与受影响点对标记】**：
- **充要判别条件**：存在负权环 $\iff$ 三重循环结束后至少存在一个顶点 $v \in V$ 满足 **`d[v][v] < 0`**。
  - **充分性**：若存在某 $v$ 使 `d[v][v] < 0`，说明我们实际拼接出了一条从 $v$ 到 $v$ 且总权严格为负的闭合路径，必含负权环。
  - **必要性**：假设图含负权环 $C$，取 $C$ 中顶点编号最大的节点记为 $k^*$。沿环 $C$ 从 $k^*$ 走一圈回到 $k^*$，路径所有中间节点编号都严格小于 $k^*$（属于 $V_{k^*}$）。即便此前各轮未提前暴露，最晚在 `k = k*` 这一轮之前，绕环一圈所需路径段均已被算成负权之和，从而导致最迟在第 `k*` 轮结束（或更早）使 `d[k*][k*] < 0`（并且一旦取到负值，`d[k*][k*]` 在后续轮次中只减不增，必保持 $< 0$）。
- **工程注意**：存在负环时原地更新可能使负数绝对值在单轮内被反复累加（指数级变小，但不会影响 $< 0$ 的符号）。若需精确指出哪些点对 $(u, v)$ 的最短路因可达负环而变为 $-\infty$，只需在主循环后检查：是否存在某个满足 `d[t][t] < 0` 的负环顶点 $t$，使得 `d[u][t] < inf` 且 `d[t][v] < inf`；若是，则 $\delta(u, v) = -\infty$。

#### 4. Floyd-Warshall vs Johnson's Algorithm 严格对比

| 对比维度 | Floyd-Warshall（L17，纯 DP） | Johnson 算法（L14，势能重加权 + Dijkstra） | $\lvert V \rvert \times$ Bellman-Ford（L12 朴素复用） |
| :--- | :--- | :--- | :--- |
| **时间复杂度** | **$\Theta(\lvert V \rvert^3)$**（紧界） | 二叉堆 $O(\lvert V \rvert (\lvert V \rvert + \lvert E \rvert)\log \lvert V \rvert)$；Fibonacci 堆 $O(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert)$ | $O(\lvert V \rvert^2 \lvert E \rvert)$（稠密图 $O(\lvert V \rvert^4)$） |
| **空间复杂度** | $O(\lvert V \rvert^2)$（原地二维矩阵） | $O(\lvert V \rvert^2)$（存结果矩阵）或 $O(\lvert V \rvert + \lvert E \rvert)$（流式单行输出） | $O(\lvert V \rvert^2)$（存结果） |
| **负边权支持** | 支持，结束看 `d[v][v] < 0` 判负环 | 支持，超级源点 1 次 Bellman-Ford 判负环并算势 $h(v)$ | 支持，第 $\lvert V \rvert$ 轮松弛判负环 |
| **最优适用图结构** | **稠密图**（$\lvert E \rvert = \Theta(\lvert V \rvert^2)$）或中小规模图（$\lvert V \rvert \le 400$） | **稀疏图**（$\lvert E \rvert = O(\lvert V \rvert)$ 时达 $O(\lvert V \rvert^2 \log \lvert V \rvert) \ll \lvert V \rvert^3$） | 几乎全面劣于前两者，极少用于 APSP |
| **工程常数与实现** | 4 行三重循环，邻接矩阵缓存极佳，常数极小 | 需实现势函数 $h(v)$、超源点与堆优 Dijkstra，代码量较大 | 仅作教学对照基准 |

#### 5. Floyd-Warshall 完整 Python 3 实现（含路径重建与负环识别）

```python
import math


def floyd_warshall(n: int, edges: list[tuple[int, int, float]]):
    """
    MIT 6.006 L17 Floyd-Warshall 全源最短路（0-indexed，支持负权边与负环标记）
    返回: (d, nxt, has_neg_cycle)
      - d[u][v]: u 到 v 的最短路权（不可达为 inf；受负环影响为 -inf）
      - nxt[u][v]: u 到 v 最短路上 u 的下一个顶点（用于重构路径）
    """
    INF = math.inf
    d = [[INF] * n for _ in range(n)]
    nxt: list[list[int | None]] = [[None] * n for _ in range(n)]

    for v in range(n):
        d[v][v] = 0.0
        nxt[v][v] = v

    for u, v, w in edges:
        if w < d[u][v]:  # 兼顾重边取最小与负权自环检测
            d[u][v] = float(w)
            nxt[u][v] = v

    # 核心三重循环：k 必须放在最外层！
    for k in range(n):
        for u in range(n):
            if d[u][k] == INF:
                continue
            for v in range(n):
                if d[k][v] == INF:
                    continue
                cand = d[u][k] + d[k][v]
                if cand < d[u][v]:
                    d[u][v] = cand
                    nxt[u][v] = nxt[u][k]

    # 对角线 < 0 即存在负权环；进一步传播 -inf 到受影响点对
    has_neg_cycle = any(d[v][v] < 0 for v in range(n))
    if has_neg_cycle:
        for t in range(n):
            if d[t][t] < 0:
                for u in range(n):
                    if d[u][t] != INF:
                        for v in range(n):
                            if d[t][v] != INF:
                                d[u][v] = -INF
                                nxt[u][v] = None

    return d, nxt, has_neg_cycle


def reconstruct_path(nxt: list[list[int | None]], u: int, v: int) -> list[int] | None:
    if nxt[u][v] is None:
        return None
    path = [u]
    while u != v:
        u = nxt[u][v]
        if u is None:
            return None
        path.append(u)
    return path
```

---

### 2.3 算术加括号（Arithmetic Parenthesization）与区间 DP `[QR 高频重点]`

#### 1. 问题定义

给定含 $n$ 个整数操作数与 $n - 1$ 个二元运算符的算术表达式：
$$a_0 \;\text{op}_1\; a_1 \;\text{op}_2\; a_2 \;\cdots\; \text{op}_{n-1}\; a_{n-1}$$
其中 $a_i \in \mathbb{Z}$（**关键：操作数可以是任意正数、$0$ 或负数！**），$\text{op}_k \in \{+, \times\}$。在不改变操作数顺序的前提下，任意插入括号改变结合顺序，求该表达式能够算出的**最大值**。

#### 2. 为什么只存 `max` 会失败？（反例铁证）

直觉常诱惑我们定义单一区间子问题 $M(i, j)$ = 子表达式 `a[i..j-1]` 的最大取值，并试图写出：
$$M(i, j) \stackrel{\text{错误!}}{=} \max_{i < k < j} \big\{\, M(i, k) \;\text{op}_k\; M(k, j) \,\big\}$$

**【极简 4 操作数反例】**：考虑表达式 `(-5) * 1 + (-2) * 3`（即 $a = [-5, 1, -2, 3]$，$\text{op} = [\times, +, \times]$）：
- 先看右侧长度为 $3$ 的子表达式 `[1, 4)`，即 `1 + (-2) * 3`，它共有两种合法加括号方式：
  - `(1 + (-2)) * 3 = (-1) * 3 = -3`（区间**最大值**）
  - `1 + ((-2) * 3) = 1 + (-6) = -5`（区间**最小值**）
- 再看左侧长度为 $3$ 的子表达式 `[0, 3)`，即 `(-5) * 1 + (-2)`：
  - `((-5) * 1) + (-2) = -7`（最小值）
  - `(-5) * (1 + (-2)) = (-5) * (-1) = 5`（最大值）
- 现在考察整个区间 `[0, 4)`：
  - **错误算法的全部候选值**：
    - `k=1`（按 `*` 切分）：`M(0,1) * M(1,4) = (-5) * (-3) = 15`
    - `k=2`（按 `+` 切分）：`M(0,2) + M(2,4) = (-5) + (-6) = -11`
    - `k=3`（按 `*` 切分）：`M(0,3) * M(3,4) = 5 * 3 = 15`
    - 只存 `max` 的 DP 最终给出 **`15`**！
  - **真实全局最优解**：将右侧 `[1, 4)` 取其**最小值 `-5`**，与左侧 `-5` 相乘：
    $$(-5) \times \big(1 + ((-2) \times 3)\big) = (-5) \times (-5) = \mathbf{25} > 15$$
- **本质病根**：乘以一个负数时，函数 $f(y) = c \cdot y$（$c < 0$）是**严格递减**的，右区间的**最小值**反而制造出了全局**最大值**！单靠 $M(i, j)$ 丢失了“区间能压低到多负”的极端信息。

#### 3. 子问题扩展：SRTBOT、双线性四角极值证明与 Python 实现

既然需要同时掌握每个子区间“能冲多高”和“能压多低”，我们扩充一个 $2$ 值维度 $\text{opt} \in \{\max, \min\}$：

- **S (Subproblems)**：$x(i, j, \text{opt})$ = 子表达式 `a[i..j-1]`（半开区间 $[i, j)$，满足 $0 \le i < j \le n$）通过合法加括号能取到的极值，其中 $\text{opt} \in \{\max, \min\}$。总子问题数为 $2 \cdot \frac{n(n+1)}{2} = \Theta(n^2)$。
- **R (Relate)**：当 $j - i \ge 2$ 时，任何一种合法加括号方式都对应一棵二叉树，必存在**最后一步（最外层）才执行的运算符** $\text{op}_k$（$i < k < j$），把原式拆为左半 $[i, k)$ 与右半 $[k, j)$。联合枚举极值类型 $s_L, s_R \in \{\max, \min\}$ 的四种角落组合：
  $$x(i, j, \max) = \max_{\substack{i < k < j \\ s_L, s_R \in \{\max, \min\}}} \Big\{\, x(i, k, s_L) \;\text{op}_k\; x(k, j, s_R) \,\Big\}$$
  $$x(i, j, \min) = \min_{\substack{i < k < j \\ s_L, s_R \in \{\max, \min\}}} \Big\{\, x(i, k, s_L) \;\text{op}_k\; x(k, j, s_R) \,\Big\}$$
  （注：此四角公式甚至无需对 $+$ 与 $\times$ 分别写分支，若日后将运算符集合扩充到减法 $-$，四角落公式依然无需改动直接成立！）
- **T (Topological Order)**：左右子区间长度 $k - i$ 与 $j - k$ 均严格小于父区间长度 $j - i$，故按**区间长度 $L = j - i$ 从 $2$ 递增至** $n$（等效地，令 $i$ 从 $n-1$ 逆序到 $0$、$j$ 从 $i+2$ 顺序到 $n$）。
- **B (Base cases)**：当区间长度 $L = 1$（$j = i + 1$）时无运算符：
  $$x(i, i+1, \max) = x(i, i+1, \min) = a_i, \quad \forall i \in \{0, \dots, n-1\}$$
- **O (Original problem)**：$x(0, n, \max)$。
- **T (Time & Space)**：子问题数 $\Theta(n^2)$，每个子问题遍历 $j - i - 1 = O(n)$ 个分割点 $k$（每个 $k$ 计算 $4$ 个角组合为 $O(1)$），总时间 **$\Theta(n^3)$**，空间 **$\Theta(n^2)$**。

**【归纳证明与“为什么只保留 $\max$ 和 $\min$ 绝不漏解”】**：
- 对区间长度 $L = j - i$ 做强归纳，归纳命题 $P(L)$ 为：对所有长为 $L$ 的区间 $[i, j)$，$x(i, j, \max)$ 与 $x(i, j, \min)$ 分别严格等于所有合法加括号结果集合 $S_{i,j}$ 的最大值与最小值。
- $L = 1$ 时 $S_{i,i+1} = \{a_i\}$ 平凡成立。
- 设长度 $< L$ 均成立。任取 $[i, j)$（长 $L \ge 2$）及某合法括号方案，设其最后一步运算符为 $\text{op}_k$，左右子表达式算出某具体值 $u \in S_{i,k}$ 与 $v \in S_{k,j}$。由归纳假设：
  $$m_L := x(i, k, \min) \le u \le x(i, k, \max) =: M_L, \qquad m_R := x(k, j, \min) \le v \le x(k, j, \max) =: M_R$$
  关键代数性质：**无论是加法 $f(u, v) = u + v$ 还是乘法 $f(u, v) = u \cdot v$（甚至减法 $u - v$），固定其中一个自变量时，函数关于另一个自变量都是仿射线性（即单调非增或单调非减）的！**
  因此，当 $(u, v)$ 在矩形 $[m_L, M_L] \times [m_R, M_R]$ 内任意取值时，先固定 $u$ 把 $v$ 推向端点 $\{m_R, M_R\}$ 之一只会让函数值更大或更小；再固定端点处的 $v$ 把 $u$ 推向端点 $\{m_L, M_L\}$ 之一，必得出：
  $$\min_{s_L, s_R \in \{\min, \max\}} f\big(x(i,k,s_L), x(k,j,s_R)\big) \le u \;\text{op}_k\; v \le \max_{s_L, s_R \in \{\min, \max\}} f\big(x(i,k,s_L), x(k,j,s_R)\big)$$
  而又因归纳假设 $m_L, M_L \in S_{i,k}$ 且 $m_R, M_R \in S_{k,j}$ 全部都是真正可达的括号结果，四角组合中的每一个也必定属于 $S_{i,j}$！于是对所有 $k$ 取极值后，$x(i, j, \max) = \max S_{i,j}$ 且 $x(i, j, \min) = \min S_{i,j}$ 严丝合缝成立。

```python
import math


def max_parenthesization(nums: list[int], ops: list[str]) -> tuple[int, str]:
    """
    MIT 6.006 L17 算术加括号（允许负数，支持 '+' 与 '*'）
    返回: (最大计算结果, 带完整括号的最优表达式字符串)
    """
    n = len(nums)
    if n == 0:
        raise ValueError("nums must be non-empty")
    if len(ops) != n - 1:
        raise ValueError("ops length must equal len(nums) - 1")

    dp_max = [[-math.inf] * (n + 1) for _ in range(n + 1)]
    dp_min = [[math.inf] * (n + 1) for _ in range(n + 1)]
    choice: dict[tuple[int, int, int], tuple[int, int, int]] = {}

    for i in range(n):
        dp_max[i][i + 1] = nums[i]
        dp_min[i][i + 1] = nums[i]

    def apply_op(a: float, op: str, b: float) -> float:
        return a + b if op == "+" else a * b

    # 拓扑序：按区间长度 length = j - i 从小到大枚举
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length
            for k in range(i + 1, j):
                op = ops[k - 1]
                for sL in (0, 1):  # 0 表示 min，1 表示 max
                    valL = dp_max[i][k] if sL == 1 else dp_min[i][k]
                    for sR in (0, 1):
                        valR = dp_max[k][j] if sR == 1 else dp_min[k][j]
                        cand = apply_op(valL, op, valR)
                        if cand > dp_max[i][j]:
                            dp_max[i][j] = cand
                            choice[(i, j, 1)] = (k, sL, sR)
                        if cand < dp_min[i][j]:
                            dp_min[i][j] = cand
                            choice[(i, j, 0)] = (k, sL, sR)

    def build(i: int, j: int, opt: int) -> str:
        if j - i == 1:
            return str(nums[i]) if nums[i] >= 0 else f"({nums[i]})"
        k, sL, sR = choice[(i, j, opt)]
        return f"({build(i, k, sL)} {ops[k - 1]} {build(k, j, sR)})"

    return int(dp_max[0][n]), build(0, n, 1)
```

#### 4. LeetCode 区间 DP 双核映射（`516` 与 `312`）

对照 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 6 周与第 3 节模块 E：

1. **`LC 516` 最长回文子序列（Longest Palindromic Subsequence）**：
   - **SRTBOT**：定义 $dp(i, j)$ 为闭区间 `s[i..j]` 内的最长回文子序列长度（$0 \le i \le j < n$）。
   - **Relate**：看左右两端字符 `s[i]` 与 `s[j]`：
     - 若 `s[i] == s[j]`（$i < j$），两头可同时选入回文两端，贡献 $2 + dp(i+1, j-1)$；
     - 否则 `s[i]` 与 `s[j]` 至多留一个，取 $\max\{dp(i+1, j),\; dp(i, j-1)\}$。
   - **Topological Order**：按区间长度 $L = j - i + 1$ 从 $2$ 到 $n$ 递增（Base case：$L=1$ 时 $dp[i][i]=1$，空区间 $i > j$ 置 $0$）。复杂度 $\Theta(n^2)$ 时间、$\Theta(n^2)$ 空间（本质上也等价于 `LCS(s, reversed(s))`）。

2. **`LC 312` 戳气球（Burst Balloons）——“边界锁死 + 逆向选最后一步”的巅峰示范**：
   - **为什么正向选“第一个戳破的气球”会彻底失效？**
     - 假设试图用常规分割思路枚举 `[i..j]` 中**第一个**被戳破的气球 `k`。戳掉 `k` 之后，原本被 `k` 隔开的 `k-1` 和 `k+1` 突然直接贴在了一起！以后无论先戳 `k-1` 还是 `k+1`，左子区间 `[i..k-1]` 的得分都会依赖右子区间 `[k+1..j]` 剩下谁在边缘——**子问题之间发生跨区间耦合，不再独立！**
   - **L17 破局技巧（选“区间内最后一个戳破的气球”）**：
     - 首先在数组首尾各补一个不会爆破的虚拟边界气球 `1`：令 `arr = [1] + nums + [1]`（长 $m = n + 2$）。
     - **S (Subproblems)**：定义**开区间**子问题 $dp(l, r)$（$0 \le l < r < m$）= **在保证外侧边界气球 `arr[l]` 和 `arr[r]` 完好保留的前提下**，戳光开区间 `(l, r)` 内所有气球 `{l+1, ..., r-1}` 能获得的最大硬币数。
     - **R (Relate)**：枚举开区间 `(l, r)` 内**最后一个**被戳破的气球 `k`（$l < k < r$）。当轮到 `k` 爆破的瞬间，它左侧 `(l, k)` 与右侧 `(k, r)` 的所有气球均已化为乌有；因此紧贴着 `k` 的左右两个存活气球**确定无疑正是外边界 `arr[l]` 与 `arr[r]`**！而在戳破 `k` 之前，`k` 像一堵墙一样隔开了左右两边：左半段 `(l, k)` 的外部边界始终是 `l` 和 `k`，右半段 `(k, r)` 的外部边界始终是 `k` 和 `r`，**彻底无后效性**！
       $$dp(l, r) = \max_{l < k < r} \Big\{\, dp(l, k) + dp(k, r) + arr[l] \cdot arr[k] \cdot arr[r] \,\Big\}$$
     - **T & B & O**：Base case 为区间跨度 $r - l < 2$（空开区间得 $0$ 分）；拓扑序按**开区间跨度 $L = r - l$ 从 $2$ 递增至** $m - 1$；原问题为 `dp[0][m - 1]`；复杂度 $\Theta(n^3)$ 时间、$\Theta(n^2)$ 空间。

```python
def longest_palindrome_subseq(s: str) -> int:
    """LeetCode 516：最长回文子序列，O(n^2) 时间与空间"""
    n = len(s)
    if n == 0:
        return 0
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        dp[i][i] = 1

    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            if s[i] == s[j]:
                dp[i][j] = 2 + dp[i + 1][j - 1]
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]


def max_coins(nums: list[int]) -> int:
    """LeetCode 312：戳气球（开区间 + 枚举最后一个戳破的气球），O(n^3)"""
    arr = [1] + nums + [1]
    m = len(arr)
    dp = [[0] * m for _ in range(m)]

    # 拓扑序：按开区间跨度 length = r - l 从 2 递增到 m - 1
    for length in range(2, m):
        for l in range(m - length):
            r = l + length
            best = 0
            for k in range(l + 1, r):
                best = max(best, dp[l][k] + dp[k][r] + arr[l] * arr[k] * arr[r])
            dp[l][r] = best
    return dp[0][m - 1]
```

> [!TIP]
> **首读停步线（First-Read Checkpoint｜Day 1 vs Day 2 拆分建议）**  
> 对照 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 6 周节奏，如果今天是第一天集中攻克 L17：只要把上方的 **Day 1 核心（2.1 子问题扩展总原则 + 2.2 `Floyd-Warshall` $O(\lvert V \rvert^3)$ 顶点前缀推导与原地覆盖证明 + 2.3 算术加括号 $\max/\min$ 双状态与 `LC 516` / `LC 312`）** 独立敲通并过一遍 3.1 陷阱清单第 1–4 条、3.3 自检第 1–4 题，就可以在这里安全停步，明日再切入 **Day 2**！  
> 下方 **2.4（钢琴指法 $O(nF^2)$ 与 R17 和弦/多阶高维状态扩展思维）**、**3.3 第 5 题** 以及 **Part 4（`Quiz 2` 与 `Problem Set 7` 建模演练）** 留待 Day 2 精学与练习时一并推进。

---

### 2.4 钢琴指法（Piano Fingering）与 Recitation 17 状态扩展思维

#### 1. 问题定义与朴素状态卡点

给定一段由 $n$ 个依次弹奏的单音符构成的乐谱 $T = [t_0, t_1, \dots, t_{n-1}]$，手上有 $F$ 根可用手指（单手钢琴时 $F = 5$）。已知任意相邻两音的换指代价函数 $d(t_i, f, t_{i+1}, f') \ge 0$，表示用手指 $f$ 弹完音符 $t_i$ 后紧接着用手指 $f'$ 弹音符 $t_{i+1}$ 的别扭程度（若跨度超出物理极限可设为 $+\infty$）。目标是选出一组指法序列 $f_0, \dots, f_{n-1} \in \{0, \dots, F-1\}$，最小化总难度 $\sum_{i=0}^{n-2} d(t_i, f_i, t_{i+1}, f_{i+1})$。

**卡点诊断**：如果我们只写一维后缀子问题 $x(i)$ = “弹完 `t[i:]` 的最小总代价”，试图从 $x(i+1)$ 递推 $x(i)$，立刻卡死——因为 $x(i+1)$ 的最优方案到底让第 $i+1$ 个音符用了哪根手指 $f'$，已经被“压缩抹掉”了！不知道 $f'$（以及 $t_i$ 自己用的手指 $f$），根本算不出接缝代价 $d(t_i, f, t_{i+1}, f')$。

#### 2. 子问题扩展：固定当前手指 $f$（SRTBOT 与归纳证明）

只需把“**当前第一个音符强制使用手指** $f$”作为约束条件塞进子问题：

- **S (Subproblems)**：$x(i, f)$ = 弹奏后缀音符 `t[i:]` 的最小总代价，**附加约束：音符 $t_i$ 必须使用手指 $f$ 弹奏**（$0 \le i < n$，$0 \le f < F$）。共有 $n F$ 个子问题。
- **R (Relate)**：当 $0 \le i \le n - 2$ 且 $t_i$ 的手指 $f$ 已钉死后，唯一需要作出的局部决策就是下一音符 $t_{i+1}$ 改用哪根手指 $f'$：
  $$x(i, f) = \min_{f' \in \{0, \dots, F-1\}} \Big\{\, d(t_i, f, t_{i+1}, f') + x(i+1, f') \,\Big\}$$
- **T (Topological Order)**：$i$ 依赖 $i + 1$，因此按 $i = n - 2, n - 3, \dots, 0$ **倒序**计算；固定 $i$ 时不同手指 $f$ 之间互不依赖。
- **B (Base cases)**：只剩最后一个音符 $t_{n-1}$ 时，后面再无换指过渡：
  $$x(n - 1, f) = 0, \quad \forall f \in \{0, \dots, F-1\}$$
- **O (Original problem)**：首音符 $t_0$ 可以选用任意一根手指开始，故全局最优解为：
  $$\min_{f \in \{0, \dots, F-1\}} x(0, f)$$
- **T (Time & Space)**：共有 $\Theta(n F)$ 个子问题，每个转移枚举 $F$ 种下一指 $f'$，总时间 **$\Theta(n F^2)$**，空间 **$\Theta(n F)$**（仅求总代价时滚动一维数组空间可再压至 $\Theta(F)$）。由于人类单手手指数 $F = 5$ 是固定常数，$F^2 = 25$ 为常数因子，实际运行时间就是极快的 $\Theta(n)$ **线性时间**！

**【归纳证明要点】**：对 $i$ 从 $n - 1$ 倒推归纳到 $0$。在位置 $i$ 处，任何满足 $f_i = f$ 的合法后缀指法方案必然先选定某下一指 $f_{i+1} = f'$，从而总代价严格拆成两部分之和：接缝代价 $d(t_i, f, t_{i+1}, f')$（仅依赖 $f, f'$，与后续 $i+2 \dots n-1$ 完全无关）加上后缀 `t[i+1:]` 以 $f'$ 开头的总代价。对余下后缀取最小即由归纳假设给回 $x(i+1, f')$，再对 $f'$ 取 $\min$ 即保证不漏任何全局合法方案且不产生虚高假解。

#### 3. Recitation 17 延伸思维：高维和弦与多阶历史状态扩展

在 L17 与 R17 中，钢琴指法还是练习“**把状态维数按需拉宽**”的绝佳练兵场：
1. **和弦 / 双音同时发声（Chord Expansion）**：假设同一拍最多同时按下 $k$ 个键（如双手或双指和弦），只需将单个手指 $f$ 扩展为**手指配置向量** $\vec{f} \in \{0, \dots, F-1\}^k$（或加单调不交叉约束的组合数 $\binom{F}{k}$）。子问题写成 $x(i, \vec{f})$，时间变成 $\Theta(n \cdot \lvert \text{配置数} \rvert^2)$——只要和弦音数 $k$ 与总手指数 $F$ 有界（如 $F=10, k=2$ 时配置数不超过 $100$），对乐谱长度 $n$ 依然是严格的 $O(n)$ **线性时间**！
2. **多步历史依赖（$k$-阶马尔可夫指法）**：若人体工学惩罚不仅看“上一根手指 $\to$ 这一根手指”，还看“上两根手指 $(f_{i-1}, f_i) \to f_{i+1}$”（例如防止三连跨指打结），则将子问题扩展为 $x(i, f, f')$（分别钉死 $t_i$ 用 $f$、$t_{i+1}$ 用 $f'$），转移枚举 $t_{i+2}$ 用的 $f''$，总时间为 $\Theta(n F^3)$——**状态里永远只打包“未来转移真正需要回看的那最小份历史摘要”**。

#### 4. 钢琴指法 Python 3 标准模板（含指法序列回溯）

```python
import math
from typing import Callable


def piano_fingering(
    notes: list[int],
    num_fingers: int,
    transition_cost: Callable[[int, int, int, int], float],
) -> tuple[float, list[int]]:
    """
    MIT 6.006 L17 钢琴指法 DP：O(n * F^2) 时间，返回 (最小难度, 最优指法序列)
    transition_cost(note_i, finger_i, note_next, finger_next) 返回过渡代价
    """
    n = len(notes)
    if n == 0:
        return 0.0, []

    dp = [[math.inf] * num_fingers for _ in range(n)]
    parent: list[list[int | None]] = [[None] * num_fingers for _ in range(n)]

    for f in range(num_fingers):
        dp[n - 1][f] = 0.0

    for i in range(n - 2, -1, -1):
        for f in range(num_fingers):
            best = math.inf
            best_next = None
            for f_next in range(num_fingers):
                cost = transition_cost(notes[i], f, notes[i + 1], f_next) + dp[i + 1][f_next]
                if cost < best:
                    best = cost
                    best_next = f_next
            dp[i][f] = best
            parent[i][f] = best_next

    start_f = min(range(num_fingers), key=lambda f: dp[0][f])
    min_cost = dp[0][start_f]
    if min_cost == math.inf:
        return math.inf, []

    fingers = [start_f]
    curr_f = start_f
    for i in range(n - 1):
        nxt_f = parent[i][curr_f]
        assert nxt_f is not None
        fingers.append(nxt_f)
        curr_f = nxt_f
    return min_cost, fingers
```

---

## Part 3：高危易错坑与反例 + 一屏速查表 + 合书脱稿自检

### 3.1 高危易错坑与最小反例清单（4 条）

1. **陷阱一：Floyd-Warshall 把 `k` 写在最内层循环 `(u, v, k)` 而不是最外层 `(k, u, v)`**
   - **错觉**：“三重循环无非把所有 `(u, k, v)` 组合都试一遍，循环嵌套顺序随便写都行。”
   - **最小 4 节点有向反例**：顶点 $\{0, 1, 2, 3\}$，有向边为 $0 \to 2$（权 $1$）、$2 \to 3$（权 $1$）、$3 \to 1$（权 $1$）。显然存在路径 $0 \to 2 \to 3 \to 1$，真实最短路 $\delta(0, 1) = 3$。
     - 若错误写出 `for u in range(4): for v in range(4): for k in range(4): d[u][v] = min(d[u][v], d[u][k] + d[k][v])`：
     - 外层第一时间执行 `u = 0, v = 1` 时，尝试 `k = 2` 需要 `d[0][2] + d[2][1] = 1 + inf = inf`（因为 `(2, 1)` 尚未算到），尝试 `k = 3` 需要 `d[0][3] + d[3][1] = inf + 1 = inf`（因为 `(0, 3)` 也还没算到）！随后虽然算出了 `d[0][3] = 2` 与 `d[2][1] = 2`，但程序**永不再回到 `(u=0, v=1)`**，最终错误输出 **`d[0][1] = inf`**（若加一条直连边 $0 \to 1$ 权 $10$，则会错输出 $10$）。
     - **根本原因**：`k` 是 $d(u, v, k)$ 的**拓扑分层维**，必须放最外层保证层间严格依赖！

2. **陷阱二：算术加括号遇到负数时只维护 `max` 子问题**
   - **错觉**：“最优子结构等于最大总和只能由最大子段拼成。”
   - **最小 4 操作数反例**：`(-5) * 1 + (-2) * 3`。若只追踪 `max`，右段 `1 + (-2) * 3` 仅返回最大值 `-3`，左侧与 `-5` 相乘只得 `15`（其他切法最高也是 `15`）。但真实最大值为 `(-5) * (1 + ((-2) * 3)) = (-5) * (-5) = 25`，核心正是右段取到了最小值 `-5`。只要出现负数乘积，必须成对维护 $(\max, \min)$。

3. **陷阱三：区间 DP 外层正向遍历 `(i, j)` 而非按区间长度 `L = j - i` 递增**
   - **错觉**：“所有二维矩阵 DP 都是 `for i in range(n): for j in range(i+2, n+1):` 从左上角扫到右下角。”
   - **最小 3 元素反例**：对长度为 $3$ 的算术加括号（`i=0, j=3`）或 `LC 516` 字符串 `"aba"`（`i=0, j=2`）。计算 `[0, 3)` 拆成 `[0, 1)` 与 `[1, 3)`（或 `dp[0][2]` 读取 `dp[1][2]` 与 `dp[1][1]`）时，若外层正处于 `i = 0`，**`i = 1` 那一行尚未开始计算**，读到的全是垃圾初始值 `0` 或 `-inf`！必须按**长度 `L` 从小到大**（或 `i` 逆序 `n-1 -> 0`、`j` 正序）严格顺着拓扑序填表。

4. **陷阱四：`LC 312` 戳气球正向选择“第一个被戳破的气球”**
   - **错觉**：“区间 DP 就是先切一刀选第一步操作在哪里。”
   - **反例解析**：对 `[3, 1, 5, 8]`，若先戳破下标 `1`（值 `1`）得 `3*1*5=15`，剩 `[3, 5, 8]`——此时原本隔着 `1` 的 `3` 与 `5` 变成了相邻气球。后续无论是戳 `5` 还是戳 `8`，左子段和右子段边界都会互相侵入彼此；因为左半边无法脱离右半边独立定值，所以“第一步戳谁”根本拆不出独立子问题！唯有倒过来枚举**最后一个**被戳破的气球 `k` 并使用补哨兵后的开区间 `(l, r)`，才能让外边界 `arr[l]` 与 `arr[r]` 恒定不变。

---

### 3.2 一屏速查表（Week 10 / Lecture 17 核心母题对比）

| 算法 / 问题 | 子问题定义（State & Expansion） | 关键扩展维度 | 拓扑序（Topo Order） | 时间复杂度 | 空间复杂度 | 适用前提 / 高频陷阱 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hop-Count APSP**（BF 基准） | $d_{\text{hop}}(u,v,k)$：至多 $k$ 条边的最短路 | 边数上限 $k$ | $k = 1 \to \lvert V \rvert - 1$ | $O(\lvert V \rvert^2 \lvert E \rvert)$（稠密 $\lvert V \rvert^4$） | $O(\lvert V \rvert^2)$ | 稠密图慢，仅为理解分层而设 |
| **Floyd-Warshall** | $d(u,v,k)$：中间节点 $\subseteq \{0,\dots,k-1\}$ | 顶点前缀 $k$ | $k = 0 \to n-1$ **在最外层** | **$\Theta(\lvert V \rvert^3)$** | $O(\lvert V \rvert^2)$ 原地 | 无负环时原地安全；结束看 `d[v][v] < 0` 判负环 |
| **Johnson 算法**（L14 对照） | $\lvert V \rvert$ 次势能重加权 Dijkstra | 势函数 $h(v)=\delta(x,v)$ | 超源 BF 后对每个 $s$ 跑堆优化 | $O(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert)$ | $O(\lvert V \rvert^2)$ | **稀疏图**完胜 Floyd-Warshall |
| **算术加括号**（Parens） | $x(i, j, \text{opt})$：$[i,j)$ 最值 | $\text{opt} \in \{\max, \min\}$ | 区间长度 $L = j - i$ 递增 | **$\Theta(n^3)$** | $\Theta(n^2)$ | 含负数乘积必须存 `min` + `max` 四角组合 |
| **最长回文子序列**（`LC 516`） | $dp(i, j)$：闭区间 `s[i..j]` 最长回文长度 | 区间端点 $(i, j)$ | 区间长度 $j-i+1$ 递增 | $\Theta(n^2)$ | $\Theta(n^2)$ | `s[i]==s[j]` 时加 $2$ 收缩内层；勿正向填 `i` |
| **戳气球**（`LC 312`） | $dp(l, r)$：留着 `l,r` 戳光 `(l,r)` 的最大币 | 开区间边界 $(l, r)$ | 跨度 $r - l$ 从 $2 \to n+1$ | **$\Theta(n^3)$** | $\Theta(n^2)$ | 首尾补 `1`；枚举**最后**戳破的 `k`，绝非第一个 |
| **钢琴指法**（Piano） | $x(i, f)$：$t_i$ 用手指 $f$ 弹完 `t[i:]` 最小代价 | 当前手指 $f$ | 音符下标 $i = n-2 \to 0$ | **$\Theta(n F^2)$**（$F=5$ 为 $O(n)$） | $\Theta(n F)$ | 缺 $f$ 算不出接缝代价；可扩至和弦/多阶历史 |

---

### 3.3 合书脱稿自检题（5 题，先自己在纸上推导再展开核对）

1. **【Floyd-Warshall 前缀设计】** 同样是加一维 $k$，为什么按“路径至多 $k$ 条边”推不出 $O(\lvert V \rvert^3)$，而把 $k$ 改成“允许使用的中间节点前缀 $\{0, \dots, k-1\}$”就能做到 $O(\lvert V \rvert^3)$？转移中为什么要求原路径是**简单路径**？

   > [!tip]- 展开核对核心要点
   > 1. 边数扩展每升一层要枚举入度邻居全集（均摊扫描 $O(\lvert V \rvert + \lvert E \rvert)$ 对每起点），在稠密图上 $O(\lvert V \rvert^2 \lvert E \rvert) = O(\lvert V \rvert^4)$；而顶点前缀扩展每次只新解禁**唯一一个**顶点 `k-1`，因此只有“绕道 `k-1`”与“不绕道 `k-1`”两个固定分支，单状态转移降至 $O(1)$，总时间 $\Theta(\lvert V \rvert^3)$。
   > 2. 转移将经过 `k-1` 的路径从 `k-1` 处拆成 `u ~> (k-1)` 和 `(k-1) ~> v` 两半时，依赖“**`k-1` 不会在路径内部重复出现两次**”，从而确保前后两段的严格中间节点都绝不包含 `k-1`（均落入 $V_{k-1}$）。这正依赖于无负权环下最优路径可以取成简单路径的性质。

2. **【原地空间压缩安全性】** 不看代码，请口述并写出代数不等式证明：在无负权环时，Floyd-Warshall 把三维数组压成原地二维数组 `d[u][v] = min(d[u][v], d[u][k] + d[k][v])`，为什么同一轮 `k` 内先更新出的新值不会污染后面要读取的 `d[u][k]` 和 `d[k][v]`？

   > [!tip]- 展开核对核心要点
   > 1. 唯一被同一个循环读取的本轮潜在修改项是第 `k` 列 `d[u][k]` 与第 `k` 行 `d[k][v]`。
   > 2. 当原地代码尝试覆盖 `d[u][k]` 时，表达式是 `min(d_old[u][k], d_old[u][k] + d[k][k])`。
   > 3. 因为图中没有负权环，任何从 `k` 回到 `k` 的路径权均 $\ge 0$（空路径权 $0$），故整个算法过程恒有 `d[k][k] == 0`（至少 $\ge 0$）。
   > 4. 于是 `d_old[u][k] + d[k][k] >= d_old[u][k]`，第 `k` 列 `d[u][k]` 与对称的第 `k` 行 `d[k][v]` 在第 `k` 轮期间**数值恒等于轮初旧值**，绝不会被提前覆写。

3. **【算术加括号扩展证明】** 当运算符为 $\{+, \times\}$ 且操作数含负数时，为什么只留 `max` 与 `min` 两个极值就能保证不丢失全局最优解（为什么中间某个可取的数值不需要记录）？

   > [!tip]- 展开核对核心要点
   > 1. 构造四数反例（如 `(-5) * 1 + (-2) * 3`）可立即见证只存 `max` 得 `15`，漏掉了利用右区间最小值 `-5` 得到的 `25`。
   > 2. 完整依据：**仿射单调性（Affine Monotonicity）**——无论是 $f(u, v) = u + v$ 还是 $u \cdot v$，固定一个变量后函数关于另一个变量都是单调线性函数。
   > 3. 因此当 $(u, v) \in [m_L, M_L] \times [m_R, M_R]$ 时，$f(u, v)$ 的上下界**必然在矩形四个顶点 $\{m_L, M_L\} \times \{m_R, M_R\}$ 上取到**，任何中间值都严格夹在四角极值之间且不可能产生超越四角的结果；由归纳假设四角又都是真正可达的合法值，故 `max` 与 `min` 完全充分。

4. **【戳气球区间边界建模】** 在 LeetCode `312`（戳气球）中，为什么直接仿照常规区间 DP 枚举“区间中第一个被戳破的气球”会导致子问题无法独立拆解？应该如何重新定义区间状态与决策顺序，才能让左右子区间彻底解耦？

   > [!tip]- 展开核对核心要点
   > 1. 若先戳 `k`，戳完后 `k-1` 和 `k+1` 突然直接相邻，导致左区间算积分时必须知道右区间还剩哪个边界没戳，左右子区间发生跨区耦合。
   > 2. 逆向思维：设开区间 `(l, r)` 默认外边界 `arr[l]` 和 `arr[r]` 暂时不戳，枚举区间内**最后一个**戳破的 `k`（$l < k < r$）。在 `k` 被戳破的瞬间，`(l, k)` 与 `(k, r)` 均已清空，紧贴 `k` 的左右气球确定是 `arr[l]` 和 `arr[r]`（得币 `arr[l]*arr[k]*arr[r]`）。在戳 `k` 之前，`k` 把左右两段完全隔离，两段分别以 `(l, k)` 与 `(k, r)` 作为自己的不变边界，彻底独立。

5. **【钢琴指法与一般化扩展】** 用一句话总结“子问题扩展”如何修补钢琴指法问题；若规则改成“连续三音禁止跨越两根手指以上（即状态代价依赖前两拍指法）”，状态维数和总时间复杂度会怎么变化？

   > [!tip]- 展开核对核心要点
   > 1. 朴素 `x(i)` 丢失了 $t_i$ 与 $t_{i+1}$ 接缝处的指法信息；扩展成 $x(i, f)$（钉死第 $i$ 音用手指 $f$）后，枚举下一音手指 $f'$ 即可精确算出接缝代价 $d(t_i, f, t_{i+1}, f')$，共 $nF$ 个状态、$\Theta(nF^2)$ 时间（$F=5$ 为 $O(n)$）。
   > 2. 若代价或合法性额外依赖连续三拍指法，只需把最小必要历史信息继续打包进状态：扩展为 $x(i, f, f')$（第 $i$ 音用 $f$ 且第 $i+1$ 音用 $f'$），转移枚举第 $i+2$ 音的手指 $f''$，状态数变为 $\Theta(n F^2)$，时间复杂度变为 $\Theta(n F^3)$（仍对 $n$ 线性）。

---

## Part 4：⚠️ 防剧透隔离区——本周 Quiz 2 与 Problem Set 7 建模引导（本周无 Problem Session）

> [!WARNING]
> **防剧透隔离警告（Week 10 专属日程提醒）**
> 1. **日程提醒**：根据 MIT 6.006 Spring 2020 官方教学安排，**Week 10 没有 Problem Session（No Problem Sessions）**，本周的独立练习与考核材料为 **`Quiz 2`** 与 **`Problem Set 7`**。
> 2. **独立作答红线**：请务必先在**合书、不看任何提示**的情况下限时模拟 `Quiz 2` 历年/对应模块训练，并按 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 要求从 `Problem Set 7` 中挑选 **2 道状态设计建模题**在草稿纸上独立试推（单题思考不超过 30 分钟；卡壳后再按顺序逐层点开下方折叠提示）。
> 3. **禁止跳过**：下方全部引导严格折叠在三个递进层级中；未自行纸推前**切勿直接点开 Level 2 / Level 3**。

> [!question]- Level 1：苏格拉底式诊断提问（Quiz 2 与 PS7 卡壳自检，不给模型提示）
> 1. **`Quiz 2` 图论与最短路诊断四问**：
>    - **边权与图结构诊断**：题面给的图是无向还是有向？边权全为 $1$、属于有限小整数集、全部非负，还是允许负权？图结构本身是否天然无环？
>    - **问题目标与规模诊断**：要求单源最短路（SSSP）还是全源最短路（APSP）？图的边数 $\lvert E \rvert$ 与顶点数 $\lvert V \rvert$ 处于稀疏关系（$\Theta(\lvert V \rvert)$）还是稠密关系（$\Theta(\lvert V \rvert^2)$）？
>    - **约束转换诊断**：如果题面加了“最多经过 $k$ 条特殊边 / 携带状态切换 / 不能连续选同色边”等额外约束，能否通过改造图拓扑结构解决，而无需重写最短路算法本身？
>    - **负环边界诊断**：当允许负权边时，如果负权环不在起点本身上，而是在从起点出发可达的某条下游支路上，你的算法如何确保所有受其影响的终点都能被识别？
> 2. **`Problem Set 7` DP 建模诊断四问**：
>    - **卡点定位诊断**：试写最朴素的序列后缀/前缀或区间状态后，顺着写转移方程时到底卡在哪里——是因为依赖图出现了环，还是因为子问题返回的单个数值丢失了下一步转移所需的某项信息？
>    - **信息维度诊断**：那份缺失的“连接处/极值/状态”信息一共有多少种可能取值（常数、$O(n)$ 还是指数级）？如果把它写进状态参数列表，状态总数还在多项式范围吗？
>    - **决策顺序与边界锁死诊断**：面对区间合并或消除类问题，如果正向决策（选“第一步做什么”）会改变相邻关系或破坏子区间独立性，换一个反方向视角（比如考察“最后一步留下/执行什么”）能否使子区间的外部边界在拆分前保持恒定？
>    - **输出要求诊断**：题目只求最终最优数值，还是要求恢复完整最优决策序列？若是后者，转移过程中除了数值还需保存哪一类轻量回溯指针？

> [!tip]- Level 2：路由骨架与子问题扩展建模模板（触发解法结构，仍不写完整解答）
> 1. **`Quiz 2` 核心算法路由与图变换三连问**：
>    - **标准工具箱路由**：
>      - 无权最小步数 / 多源扩散 / 隐式状态图 $\implies$ **BFS**（$O(\lvert V \rvert + \lvert E \rvert)$）；
>      - 依赖序 / 判环 / DAG 最短与最长路 $\implies$ **DFS 拓扑排序 + DAG 一步松弛**（$O(\lvert V \rvert + \lvert E \rvert)$）；
>      - 非负边权单源最短路 $\implies$ **Dijkstra**（或小整数边权拆分转 BFS）；
>      - 一般负边权或限 $k$ 步最短路 $\implies$ **Bellman-Ford**（注意 Round $\lvert V \rvert$ 负环检测与 Witness BFS/DFS 向可达点传播 $-\infty$）；
>      - 全源最短路（APSP） $\implies$ 稀疏图优先 **Johnson**（$O(\lvert V \rvert \lvert E \rvert + \lvert V \rvert^2 \log \lvert V \rvert)$），稠密图优先 **Floyd-Warshall**（$O(\lvert V \rvert^3)$）。
>    - **图变换三连问**：
>      1. 遇到“有限配额 / 状态切换” $\implies$ 先画**分层图（Layered Graph / 复制 $k+1$ 层节点）** 再套标准最短路；
>      2. 遇到多起点或需要统一起始势能 $\implies$ 考虑加**超级源点 / 超级汇点**；
>      3. 确认时间上界时先核对 $\lvert E \rvert$ 处于稀疏还是稠密区，避免在稠密图跑 $\lvert V \rvert \times$ Bellman-Ford 或在稀疏图盲跑 $O(\lvert V \rvert^3)$ 算法。
> 2. **`Problem Set 7` 子问题扩展模板与 SRTBOT 防卡死四步法**：
>    - **两大高频扩展模板**：
>      - **序列相邻耦合型**（“下一步代价/合法性依赖上一个位置的选择”）$\implies$ 后缀/前缀加一维约束参数 `dp(i, state)`，按方向倒序/正序转移（类比 L17 钢琴指法 $x(i, f)$）；
>      - **区间极值翻转或边界耦合型**（“出现负数乘法”或“消除元素改变邻接”）$\implies$ 采用半开/开区间 `(i, j)` 按长度递增填表，并视需要扩展 $\text{opt} \in \{\max, \min\}$ 或**首尾补哨兵后枚举最后一步决策**锁死外边界（类比算术加括号与 `LC 312`）。
>    - **SRTBOT 防卡死四步模板**：
>      - **Step 1**：先写最朴素一维 `dp(i)` 或二维 `dp(i, j)`；
>      - **Step 2**：强行写 `Relate`，圈出“还差哪一个变量没法决定”；
>      - **Step 3**：把缺失变量升维成 `dp` 的约束参数，并同步设计 `parent` 回溯指针；
>      - **Step 4**：画依赖箭头确定严格无环拓扑序（长度 `j - i` 递增或下标倒序），并核对所有 Base case 与越界情况。

> [!success]- Level 3：交卷 / 对答案前的高危边界与复杂度自查表
> 在合笔检查 `Quiz 2` 纸面推理或核对 `Problem Set 7` 时，逐条过一遍以下六项自查清单：
>
> 1. **图建模连通性与虚点边界**：新建的超级源点 / 虚拟分层边权重设成 `0` 还是 `1`？如果原问题允许在任一层结束，是否记得在各层目标点之间取 $\min$（或连一条权 `0` 边到超级汇点）？
> 2. **DP 不可达/非法状态的哨兵值**：求最小值时不可达子问题应初始化为 **`+inf`**（而非常见的 `0` 或 `-1`），求最大值时不可达或空集边界应注意是否用 **`-inf`**，防止在 `min` / `max` 比较时把“非法状态”当成“零代价捷径”混入答案！
> 3. **区间下标约定全篇统一**：检查自己写的到底是闭区间 `[i..j]` 还是半开区间 `[i, j)`——
>    - 若用半开 `[i, j)`：单个元素是 `j == i + 1`，全长是 `[0, n)`，分割点 `k` 满足 `i < k < j`（拆成 `[i, k)` 和 `[k, j)`），长度循环 `L` 从 `2` 到 `n`。
>    - 若用闭区间 `[i..j]`：单个元素是 `i == j`，空区间 `i > j`，分割点通常分拆为 `[i..k]` 和 `[k+1..j]`。两者绝不可在同一个方程里混用！
> 4. **复杂度论证严密性检查（6.006 评分标准）**：必须明确写出：
>    - **子问题总数** $\#\text{subproblems}$（含所有附加扩展参数维度）；
>    - **单状态非递归工作量** $\text{work per subproblem}$（特别是内层循环枚举了几个分割点 $k$ 或几种手指 $f'$）；
>    - **合并总时间** $\#\text{subproblems} \times \text{work} + \text{O(原问题汇总时间)}$，以及是否有父指针空间复杂度 $\Theta(\#\text{subproblems})$。
> 5. **正确性证明必备三件套**：Base case 检验 + 归纳法假设与最优子结构（证明不仅最优解能被转移覆盖，且任何转移分支都对应真实合法解，不存在“非法构造”）。
