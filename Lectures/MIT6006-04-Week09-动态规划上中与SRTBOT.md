---
categories:
  - "[[Lectures]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
order: 4
chapter: "Week 9 (L15–L16)"
topics:
  - "[[Dynamic Programming]]"
  - "[[SRTBOT]]"
status: learning
created: 2026-11-22
updated: 2026-11-22
last_reviewed:
---

# 04｜Week 9（L15–L16）：动态规划（上/中）—— SRTBOT 六步框架、Bowling 与经典序列/区间博弈 DP `[QR 高频重点]`

> **OCW 周次**：Week 9（MIT 6.006 Spring 2020 官方日程：本周课后隔离区演练为 `Problem Session 8`）  
> **讲次**：Lecture 15 & Recitation 15（Dynamic Programming, Part 1: SRTBOT, Fib, DAGs, Bowling）、Lecture 16 & Recitation 16（Dynamic Programming, Part 2: LCS, LIS, Coins）  
> **优先级**：`[QR 高频重点]`（对照 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 4–5 周核心进度，全面覆盖 LeetCode `198`→`213`、`329`、`1143`/`72`、`300`、`322`、`121`→`188`）  
> **系列导航**：[[MIT6006-00-学习导航与官方资源指南|总目录与资源指南]] ｜ 上一篇：[[MIT6006-03-Week08-Dijkstra与Johnson全源最短路|Week 8（L13–L14）Dijkstra 与 Johnson 算法]] ｜ 下一篇：[[MIT6006-05-Week10-动态规划下与Floyd-Warshall|Week 10（L17）DP Part 3：子问题扩展与区间 DP]] ｜ 阶段打卡：[phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md)

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 不看笔记写出 SRTBOT 六个字母对应的完整步骤，并说明哪些 DP 问题与普通 DAG 最短/最长路严格等价、哪些问题（举至少两类反例）只能画依赖 DAG/超图却不等价于 DAG 路径极值 → [[#2. 完整 SRTBOT 六步标准设计框架]]、[[#母题二：DAG 最短路作为 DP（单前驱加权极值 DP 的通用原型）]]
> 2. 在求最长递增子序列（LIS）时，为什么朴素子问题 $L(i) = A[i:]$ 的 LIS 长度无法闭合递推？如何通过加约束修复状态写出 $O(n^2)$ 递推与原问题聚合公式，并说明如何把复杂度进一步压到 $O(n\log n)$（以及中间维护的数组为何通常不是真实 LIS 本身） → [[#第一步：为什么朴素子问题 $L(i)$ 会彻底卡死？（缺失约束信息）]]、[[#第二步：用“子问题加约束（Subproblem Constraint）”打通 $O(n^2)$ SRTBOT]]
> 3. 写出双序列（如 LCS / 编辑距离）与单序列区间博弈（Alternating Coin Game）各自的子问题空间大小、递推边界以及严格无环的填表拓扑序；说明为什么区间 DP 外层不能按 `(i, j)` 从左上到右下正向遍历 → [[#1. 序列子问题设计三大通用模板（Sequence Subproblem Taxonomy）]]、[[#3.1 高危易错坑与反例清单（5 条，均附可手算反例）]]

---

## Part 1：本周知识地图与前置依赖

### 1.1 前置依赖回顾

在进入动态规划（Dynamic Programming, DP）的正式体系之前，先锁定 Week 6–8 已经铺好的三块核心地基——本周你会看到，**合法 DP 普遍可以画出子问题依赖 DAG（或超图）：依赖图决定先算谁（拓扑序），`Relate` 决定如何合并前驱答案；并且每当转移只依赖单个子问题加边权并统一取 $\min/\max$ 时，它就严格化身为 DAG 最短/最长路松弛**：

1. **递归与记忆化（Recursion & Memoization）**：
   - **递归（Recursion）** 通过把大问题拆成“结构相同但规模更小”的子问题来暴力穷举所有合法决策；若暴力决策树在递归过程中反复求解**完全相同的子问题**（重叠子问题，Overlapping Subproblems），只需用哈希表或数组 `memo` 缓存首次计算结果，就能把指数级重复分支折叠为“每个子问题只算一次”。
2. **DAG 拓扑序与单源最短路松弛（L10 & L11）**：
   - **拓扑排序（L10）**：任意有向无环图 $G=(V, E)$ 都存在线性拓扑序（可通过 DFS 后序完成时间的逆序 `order[::-1]` 在 $O(\lvert V \rvert + \lvert E \rvert)$ 时间内算出），保证所有有向边 $(u, v)$ 均满足 $u$ 排在 $v$ 之前。
   - **DAG Relaxation（L11）**：沿着拓扑序依次对节点做松弛，每个点在所有前驱最终定态后才被读取，因此即使**允许负边权**，也能在 $O(\lvert V \rvert + \lvert E \rvert)$ 时间内精确求解带权 DAG 的单源最短路（以及取反边权求最长路）。
3. **最优子结构与分层 DAG 化环思想（L11 & L12）**：
   - 在 Bellman-Ford（L12）中，我们把带环原图展开为 $(\lvert V \rvert + 1)$ 层无环图，定义 $d_k(s, v)$ 为“至多走 $k$ 条边的最短路”，按 $k = 0, 1, \dots, \lvert V \rvert - 1$ 逐层递推——这其实就是**第一个在特定受限参数维度上的动态规划**。本周我们将把这种思想提炼成放之四海而皆准的 **SRTBOT 六步设计法**。

### 1.2 本周逻辑脉络图

```mermaid
flowchart TD
    Pre["前置地基: 递归与记忆化 / L10 拓扑排序 / L11 DAG Relaxation / L12 分层递推"] --> Phil["L15 核心哲学: Careful Brute Force = 子问题依赖 DAG"]
    Phil --> SRTBOT["SRTBOT 六步框架: Subproblems / Relate / Topo / Base / Original / Time"]
    SRTBOT --> Fib["母题 1: Fibonacci (指数树折叠为 O(n))"]
    SRTBOT --> DAGSP["母题 2: DAG 最短路 (依赖 DAG 定拓扑序; 单前驱加权极值等价最短路)"]
    SRTBOT --> Bowl["母题 3: MIT 6.006 Bowling (负数双打正收益 + 父指针重构)"]
    Bowl --> LC15["L15 实战映射: LC 198/213 打家劫舍断环 + LC 329 矩阵递增 DAG"]
    SRTBOT --> SeqTax["L16 序列子问题三分法: 前缀 / 后缀 / 子串"]
    SeqTax --> LCS["双序列前缀后缀: LCS (交换论证证匹配最优 + LC 1143 / 72)"]
    SeqTax --> LIS["单序列约束起点: LIS (朴素失效 -> 钉死起点 x(i) 得 O(n^2) 与 bisect_left O(n log n))"]
    SeqTax --> Coins["区间博弈: MIT 6.006 Alternating Coin Game (子串 X(i,j,p) 与净优势 D(i,j))"]
    SeqTax --> QRExt["QR / LeetCode 延伸: LC 322 零钱兑换完全背包 + LC 121-188 股票三维状态机"]
```

### 1.3 本周要回答的 5 个核心问题

1. 为什么说动态规划不是“凭灵感想出状态转移方程的玄学”，而是“**带记忆化的仔细暴力搜索（Careful Brute Force）**”？**自顶向下记忆化（Top-Down）** 与 **自底向上填表（Bottom-Up）** 如何在**子问题依赖 DAG** 上严格等价？
2. 在 MIT 6.006 **Bowling** 问题中，若球瓶分值允许为**负数**，为什么不能提前把负分球瓶全删掉？如何用 **SRTBOT** 与**父指针（Parent Pointers）** 在 $O(n)$ 时间内求出最优击球方案？
3. 在 **LIS（最长递增子序列）** 中，为什么“直接设 $L(i)$ 为后缀 `A[i:]` 的 LIS 长度”会导致无法写出递推关系？增加什么**子问题约束**能打通 $O(n^2)$ 转移，又如何利用 `tails` 数组的循环不变式将其优化至 $O(n \log n)$？
4. 在 MIT 6.006 课堂的 **Coins（双人交替取硬币博弈）** 中，为什么仅用一端前缀/后缀子问题无法建模，必须动用二维子串 `v[i..j]`？为什么“每步拿两端较大的硬币”的贪心策略会惨败？
5. 在定量研究与工程高频面试题中，**零钱兑换（`LC 322`）** 与 **股票交易状态机（`LC 121` $\to$ `LC 188`）** 各自对应怎样的子问题维数与拓扑序？为什么交易次数上限 $k \ge \lfloor n/2 \rfloor$ 时三维状态机可退化为 $O(n)$ 贪心？

---

## Part 2：Lecture & Recitation 核心概念、SRTBOT 零跳步推导与 Python 实现

> **防剧透声明**：Part 1 至 Part 3 严格只讲 Lecture 15–16、Recitation 15–16 正课理论与 LeetCode 常规建模映射，**100% 不包含**本周 `Problem Session 8` 的任何原题或剧透；PS8 独立建模引导隔离在文末 Part 4 的折叠块内。

---

### 2.1 L15 & R15 动态规划核心哲学与 SRTBOT 六步框架（Fib、DAG 最短路、Bowling） `[QR 高频重点]`

#### 1. 核心哲学：Careful Brute Force、子问题依赖 DAG 与父指针重构

MIT 6.006 讲授动态规划的第一句话极其返璞归真：**Dynamic Programming $\approx$ Careful Brute Force（小心翼翼的暴力穷举）**。

面对一个组合优化或计数问题，若把“局部的第一次选择”暴力枚举一遍（`Relate`），剩下的部分如果能归约为**参数规模更小的同类子问题**，我们就写出了一段递归程序。但朴素递归往往慢到爆炸，因为不同分支会反复跌入**同一个子问题状态**。只要满足以下核心结构：

- **重叠子问题（Overlapping Subproblems）**：不同决策分支指向同一个子问题节点，缓存（Memoize）后所有节点**只计算一次**。
- **最优子结构（Optimal Substructure）**：原问题的最优解由各子问题的最优解拼合而成（无后效性：一旦确定了当前子问题状态，达到该状态之前的历史路径如何走，不影响未来最优决策）。
- **子问题依赖有向无环图（Subproblem Dependency DAG）**：以每个子问题为顶点，若计算子问题 $u$ 的值需要读取子问题 $v$ 的返回值，则画一条有向依赖边 $u \to v$（有时反向画成数据流向边 $v \to u$）。
  - **自顶向下（Top-Down = Recursion + Memoization）**：从原问题节点出发做 DFS，遇已算过的节点直接查 `memo` 返回，天然只访问可达子问题，且由系统递归栈隐式按依赖 DAG 的逆拓扑序完成求值。
  - **自底向上（Bottom-Up = Iterative Table Filling）**：显式找出依赖 DAG 的一条**拓扑序（Topological Order）**（使每个子问题的所有被依赖子问题都排在它前面），用 `for` 循环顺次填表——彻底消除递归栈开销，并常能用滚动变量压缩空间。
  - **生死边界**：如果子问题依赖图里**存在有向环**，Top-Down 会陷入无限递归（`RecursionError`），Bottom-Up 则根本找不到合法的填表顺序——**依赖图必须无环，是使用 DP 的绝对红线！**

> **Parent Pointers（父指针方案重构）**：  
> 仅靠 DP 表（如 `dp[i]`）只能拿到最优**数值**（最高分、最短距离、最大长度）。若题目要求输出**具体方案**（敲哪几个球瓶、取哪条路径、哪几天买卖），只需在每次做 `min`/`max` 决策时额外记录一个 **`parent[state]`（指向带来最优值的下一个状态及所选动作）**。求值结束后，从原问题状态顺着 `parent` 指针一路走到 Base case，即可在 $O(\text{方案步数})$ 时间内无歧义还原出整条最优决策链。

#### 2. 完整 SRTBOT 六步标准设计框架

在 MIT 6.006 中，设计并证明任意一个 DP 算法必须按顺序写出以下六要素（缺一不可）：

| 步骤 | 英文全称 | 必须写清的严格内容 |
| :---: | :--- | :--- |
| **S** | **Subproblems** | 精确定义子问题函数 $x(\text{params})$ 的数学含义、全部参数合法取值范围，以及子问题总数 $\#\text{subproblems}$。 |
| **R** | **Relate** | 写出递推转移方程：通过对**首个（或末个）局部决策**进行暴力枚举，把 $x(\text{state})$ 表达为**更小规模子问题**的 $\min / \max / \sum$。 |
| **T** | **Topological order** | 论证依赖关系为什么**严格无环**（找出随每条转移边严格单调递增或递减的度量），并给出明确的填表迭代顺序。 |
| **B** | **Base cases** | 列出没有依赖出边的最小边界子问题及其精确初值（及不可达状态的哨兵值 `0` / $+\infty$ / $-\infty$）。 |
| **O** | **Original problem** | 说明如何从子问题表读出或聚合出原问题的最终答案（若需输出方案，同步说明如何顺着 `parent` 还原）。 |
| **T** | **Time (& Space)** | 逐项相加计算总时间：$\sum_{s \in \text{Subproblems}} \text{work}(s) + O(\text{Base \& Original})$（当每个子问题工作量一致时即 $\#\text{subproblems} \times \text{work}$），并标明表空间或滚动优化空间。 |

---

#### 3. L15 三大经典母题零跳步推导与双版本 Python 实现

##### 母题一：Fibonacci 数列（认识重叠子问题与指数树折叠）

- **暴力递归瓶颈**：按 $F(n) = F(n-1) + F(n-2)$ 直接递归不缓存，递归树满足运行时间 $T(n) = T(n-1) + T(n-2) + \Theta(1)$。由于 $T(n) \ge F_n = \Theta(\phi^n)$（其中黄金比例 $\phi = \frac{1+\sqrt{5}}{2} \approx 1.618$），求解 $F(50)$ 就需超过 $10^{10}$ 次调用；而本质上真正不同的子问题一共只有 $n+1$ 个！
- **SRTBOT 推导**：
  - **S**：定义 $F(i)$ 为第 $i$ 项斐波那契数（$0 \le i \le n$），共 $n + 1$ 个子问题。
  - **R**：对 $i \ge 2$，$F(i) = F(i-1) + F(i-2)$。
  - **T**：依赖边指向严格更小的下标 $i-1, i-2 < i$，故依赖图无环；拓扑序为 $i = 0, 1, 2, \dots, n$。
  - **B**：$F(0) = 0,\ F(1) = 1$。
  - **O**：直接读取 $F(n)$。
  - **T**：在定长字模型（或固定取模加法 $O(1)$）下，$n+1$ 个子问题 $\times O(1)$ 单次加法 $= \Theta(n)$ 时间（注：若计算精确大整数 $F(n)$ 本身含 $\Theta(n)$ 比特，精确大数加法累计为 $\Theta(n^2)$ 比特操作）；空间 $\Theta(n)$，用两个滚动变量可降至 $O(1)$。
- **正确性归纳证明**：对 $i \ge 0$ 做强归纳。Base cases $i=0, 1$ 成立；假设对所有 $k < i$（$i \ge 2$）表值 `dp[k]` 等于真实 $F_k$，则转移直接计算 `dp[i-1] + dp[i-2] = F_{i-1} + F_{i-2} = F_i`。证毕。

```python
def fib_topdown(n: int) -> int:
    """Top-Down 记忆化递归: O(n) 时间, O(n) 空间 (含递归栈)"""
    memo = {0: 0, 1: 1}
    def dp(i: int) -> int:
        if i not in memo:
            memo[i] = dp(i - 1) + dp(i - 2)
        return memo[i]
    return dp(n)

def fib_bottomup(n: int) -> int:
    """Bottom-Up 滚动空间优化: O(n) 时间, O(1) 额外空间"""
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b
```

##### 母题二：DAG 最短路作为 DP（单前驱加权极值 DP 的通用原型）

L11 已经用拓扑序松弛求出了带权 DAG 单源最短路；L15 从 DP 视角将其反过来作为“依赖图 + 拓扑序求值”的原型示范（也是所有单前驱线性合并极值型 DP 的统一底层模型）：给定带权有向无环图 $G=(V, E, w)$ 与固定源点 $s \in V$（边权 $w: E \to \mathbb{R}$ 可为负），求所有 $v \in V$ 的最短路权 $\delta(s, v)$。

- **SRTBOT 推导（Pull 入边视角）**：
  - **S**：定义 $\delta(s, v)$ 为从固定源点 $s$ 到顶点 $v$ 的最短路径权重，共 $\lvert V \rvert$ 个子问题（$v \in V$）。
  - **R**：对任何 $v \ne s$，考察到达 $v$ 的最后一条边 $(u, v) \in E$（枚举所有入边前驱 $u$）：
    $$\delta(s, v) = \min\big\{\,\delta(s, u) + w(u, v) \;\big|\; (u, v) \in E\,\big\}$$
    （约定空集合取 $\min$ 等于 $+\infty$，即入度为 $0$ 且非源点的顶点不可达。）
  - **T**：子问题依赖边恰为原图边的反向 $(v \leftarrow u)$。因为 $G$ 是 DAG，原图存在拓扑序 $v_1, v_2, \dots, v_{\lvert V \rvert}$，按原图拓扑序依次计算，计算 $v$ 时一切前驱 $u$ 均已求毕！
  - **B**：$\delta(s, s) = 0$（注意：即使原 DAG 中存在指向 $s$ 的有向边 $(x, s)$，由于 $G$ 无环，任何拓扑序排在 $s$ 之前的 $x$ 都不可能从 $s$ 到达，故 $\delta(s, x) = +\infty$，空路径权 $0$ 不会被刷新）。
  - **O**：所有 $\delta(s, v)$ 即为子问题表本身；记录令上式取到最小值的 `parent[v] = u` 即可逆序还原路径。
  - **T**：不同顶点的入度 $\deg^-(v)$ 不同，不能粗暴乘最大度数！利用**按子问题求和**技巧：
    $$\text{Time} = \sum_{v \in V} \Theta\big(1 + \deg^-(v)\big) = \Theta(\lvert V \rvert + \lvert E \rvert), \qquad \text{Space} = \Theta(\lvert V \rvert)$$
- **核心辨析（依赖 DAG 的普遍性 vs 普通 DAG 最短路的等价边界）**：
  > **一般法则**：合法 DP 都能画出**子问题依赖 DAG（或超图）**——依赖图只负责决定**先算谁（拓扑序）**，而 `Relate` 才决定**如何合并前驱答案**。**只有当每次转移仅依赖单个子问题加边权并统一取 $\min$（或 $\max$）时**（如 Bowling、LIS、`LC 322`），才严格等价于普通 DAG 最短/最长路；以下四类经典 DP **共享依赖 DAG 拓扑序，但绝不等价于单路径 DAG 最短路**：
  > 1. **计数 / 求和型 DP**（如 Fibonacci、目标和 `LC 494`、OCW PS7 `7-3 Odd Paths`）：`Relate` 对多条合法分支做**加法汇总**而非取极值；
  > 2. **概率期望加权求和 DP**（如马尔可夫/博弈期望递推）：`Relate` 按转移概率做加权线性组合；
  > 3. **双人交替博弈 DP**（如 L16 Alternating Coin Game）：不同决策层分别取 $\max$（我方）与 $\min$（对手），本质是极小极大博弈树而非单一 `min` 路径；
  > 4. **双子问题合并型区间 / 树形 DP**（如 L17 算术加括号、`LC 312` 戳气球）：一次转移需要同时合并左右**两个**子区间答案，对应超边（Hyperedge）而非普通图边。
- **归纳证明**：按拓扑序位置 $k = 1, \dots, \lvert V \rvert$ 归纳。当处理 $v_k = s$ 时，基例直接赋 `d[s] = 0`；因 $G$ 无环不存在非空回路 $s \leadsto s$，空路径是唯一 $s \leadsto s$ 路径，故 $\delta(s, s) = 0$。对 $v_k \ne s$ 分两类：（1）**若 $v_k$ 从 $s$ 不可达**（包括拓扑序位于 $s$ 之前的一切顶点），则其全部入边前驱 $u$（若有）必同样从 $s$ 不可达且位于 $v_k$ 之前；由归纳假设均有 `d[u] == +inf`，故对入边取 $\min$（或空集取 $\min$）仍得 `d[v_k] == +inf == delta(s, v_k)`。（2）**若 $v_k$ 从 $s$ 可达**（必位于 $s$ 之后且无负环故最短路有限并可取简单路径），取任意一条 $s \leadsto v_k$ 最短路径，设 $v_k$ 的前驱为 $u$；由 L11 最优子结构引理，前缀 $s \leadsto u$ 必为最短路径，且 $u$ 在拓扑序中严格位于 $v_k$ 之前，故归纳假设给出 `d[u] == delta(s, u)`；转移枚举全部入边必包含 $(u, v_k)$，又由三角不等式对一切入边 $(u', v_k)$ 均有 `d[u'] + w(u', v_k) = delta(s, u') + w(u', v_k) >= delta(s, v_k)`，从而 `d[v_k] == delta(s, v_k)`。证毕。

```python
import math

def dag_sp_topdown(n: int, edges: list[tuple[int, int, int]], s: int):
    """Top-Down 拉取式 (Pull) DAG 最短路 DP: O(|V| + |E|)"""
    in_adj = [[] for _ in range(n)]
    for u, v, w in edges:
        in_adj[v].append((u, w))
    memo = {s: 0}
    parent = {s: None}

    def delta(v: int) -> float:
        if v in memo:
            return memo[v]
        best = math.inf
        best_u = None
        for u, w in in_adj[v]:
            cand = delta(u) + w
            if cand < best:
                best = cand
                best_u = u
        memo[v] = best
        parent[v] = best_u
        return best

    dists = [delta(v) for v in range(n)]
    return dists, parent

def dag_sp_bottomup(n: int, edges: list[tuple[int, int, int]], s: int):
    """Bottom-Up 拓扑序推送式 (Push) DAG 最短路: O(|V| + |E|)"""
    out_adj = [[] for _ in range(n)]
    for u, v, w in edges:
        out_adj[u].append((v, w))
    visited = [False] * n
    order = []

    def dfs(u: int) -> None:
        visited[u] = True
        for v, _ in out_adj[u]:
            if not visited[v]:
                dfs(v)
        order.append(u)

    for u in range(n):
        if not visited[u]:
            dfs(u)

    d = [math.inf] * n
    parent = [None] * n
    d[s] = 0
    for u in reversed(order):
        if d[u] == math.inf:
            continue
        for v, w in out_adj[u]:
            if d[u] + w < d[v]:
                d[v] = d[u] + w
                parent[v] = u
    return d, parent
```

##### 母题三：MIT 6.006 Bowling（保龄球模型：含负分的局部决策与父指针）

- **问题定义**：地面摆成一排的 $n$ 个保龄球瓶，分值为 $v_0, v_1, \dots, v_{n-1} \in \mathbb{Z}$（**注意：分值可以为负数！**）。每次掷球你可以选择以下动作之一（且球瓶不能重复击打）：
  1. **跳过**第 $i$ 号球瓶（得 $0$ 分）；
  2. **单打**第 $i$ 号球瓶（得 $+v_i$ 分）；
  3. **双打**第 $i$ 与第 $i+1$ 号两个相邻球瓶（需 $i+1 < n$，得 $+v_i \cdot v_{i+1}$ 分）。
  问总分最大值是多少？并输出具体的击打方案。
- **直觉关键**：千万不要看到 $v_i < 0$ 就以为“负分球瓶不如全跳过”！若相邻两个球瓶都是负数（如 `[-5, -4]`），单打全赔本，但双打得 $(-5)\times(-4) = +20$ 反而赚翻！也不要靠“每步抢最大相邻乘积”贪心：遇到 **`[-4, -5, -5, -4]`** 时，贪心抢走中间的 $(-5)\times(-5)=25$ 并被迫跳过两端 `-4` 只得 `25` 分，而 DP 配成 `(-4, -5)` 与 `(-5, -4)` 两对却能稳拿 **`40`** 分！
- **SRTBOT 推导（后缀子问题法）**：
  - **S**：定义 $B(i)$ 为只考虑后缀球瓶 `v[i:]`（下标 $i, i+1, \dots, n-1$）所能得到的最高总分，参数 $0 \le i \le n$，共 $n+1$ 个子问题。
  - **R**：观察最左边的第 $i$ 号球瓶，它只有三种合法命运——要么被跳过（剩余 `v[i+1:]`），要么被单打（剩余 `v[i+1:]`），要么与 $i+1$ 打包双打（剩余 `v[i+2:]`）：
    $$B(i) = \begin{cases} \max\big\{\, B(i+1),\ v_i + B(i+1),\ v_i v_{i+1} + B(i+2) \,\big\}, & 0 \le i \le n-2 \\ \max\big\{\, B(i+1),\ v_i + B(i+1) \,\big\}, & i = n-1 \end{cases}$$
    （注：把前两项合并写成 $\max(0, v_i) + B(i+1)$ 数值等价，但保留三分支写清动作更便于记录 `parent` 指针。）
  - **T**：$B(i)$ 只依赖 $B(i+1)$ 和 $B(i+2)$，下标严格增大，故依赖图无环；拓扑序为逆序 $i = n, n-1, \dots, 0$。
  - **B**：$B(n) = 0$（空后缀没有任何球瓶可打，得 $0$ 分）。
  - **O**：$B(0)$（整个数组 `v[0:]` 的最大得分）。记录每个状态的最优决策 `choice[i]` 即可从 $i = 0$ 顺藤摸瓜还原全部击打集合。
  - **T**：$(n+1)$ 个子问题 $\times O(1)$ 比较工作量 $= \Theta(n)$ 时间；带方案重构需要 $\Theta(n)$ 空间，若只求分值可用两个滚动变量压缩至 $O(1)$ 空间。
- **零跳步归纳证明**：对 $i$ 从 $n$ 倒推至 $0$ 做数学归纳。
  - *基例*：$i = n$ 时空集唯一方案得分为 $0 = B(n)$，成立。
  - *归纳步*：设对所有 $k > i$，$B(k)$ 等于 `v[k:]` 上所有合法击打方案的最大得分。考虑 `v[i:]`：
    1. **可行性（下界）**：`R` 中三个候选值分别对应“跳过 $i$ 接 `v[i+1:]` 最优解”、“单打 $i$ 接 `v[i+1:]` 最优解”和“双打 $(i,i+1)$ 接 `v[i+2:]` 最优解”。由归纳假设它们都对应合法的互不相交击打方案，故真实最优值 $\text{OPT}(i) \ge B(i)$。
    2. **覆盖性（上界）**：取 `v[i:]` 的任意一个真实最优方案 $P^*$。就第 $i$ 号球瓶而言，$P^*$ 必属于以下互斥三类之一：（a）不打 $i$，剩下部分为 `v[i+1:]` 上的合法方案，得分 $\le \text{OPT}(i+1) = B(i+1)$；（b）单打 $i$，剩下部分在 `v[i+1:]` 上合法，得分 $\le v_i + B(i+1)$；（c）与 $i+1$ 双打（此时必有 $i+1 < n$），剩下部分在 `v[i+2:]` 上合法，得分 $\le v_i v_{i+1} + B(i+2)$。故 $\text{OPT}(i) \le B(i)$。综合得 $\text{OPT}(i) = B(i)$。证毕！

```python
def bowling_topdown(v: list[int]) -> int:
    """MIT 6.006 Bowling Top-Down: O(n) 时间, O(n) 空间"""
    n = len(v)
    memo = {}
    def B(i: int) -> int:
        if i >= n:
            return 0
        if i in memo:
            return memo[i]
        best = max(B(i + 1), v[i] + B(i + 1))
        if i + 1 < n:
            best = max(best, v[i] * v[i + 1] + B(i + 2))
        memo[i] = best
        return best
    return B(0)

def bowling_bottomup(v: list[int]) -> tuple[int, list[tuple[int, ...]]]:
    """MIT 6.006 Bowling Bottom-Up + 父指针重构方案: O(n) 时间与空间"""
    n = len(v)
    B = [0] * (n + 1)
    choice: list[tuple[str, int] | None] = [None] * n
    for i in range(n - 1, -1, -1):
        best_val = B[i + 1]
        best_act = ("skip", i + 1)
        if v[i] + B[i + 1] > best_val:
            best_val = v[i] + B[i + 1]
            best_act = ("hit1", i + 1)
        if i + 1 < n and v[i] * v[i + 1] + B[i + 2] > best_val:
            best_val = v[i] * v[i + 1] + B[i + 2]
            best_act = ("hit2", i + 2)
        B[i] = best_val
        choice[i] = best_act

    plan = []
    i = 0
    while i < n:
        act, nxt = choice[i]
        if act == "hit1":
            plan.append((i,))
        elif act == "hit2":
            plan.append((i, i + 1))
        i = nxt
    return B[0], plan
```

---

#### 4. L15 实战映射：`LC 198` → `LC 213`（打家劫舍断环）与 `LC 329`（矩阵隐式 DAG 最长路）

1. **`LC 198`（House Robber）→ `LC 213`（House Robber II 环形街区）**：
   - **`LC 198` 与 Bowling 同构**：设 $R(i)$ 为从后缀 `nums[i:]` 偷取且相邻两家不能同时偷的最大金额，则 $R(i) = \max\big(R(i+1),\ \text{nums}[i] + R(i+2)\big)$，$R(n) = R(n+1) = 0$，滚动压缩达 $O(n)$ 时间、$O(1)$ 空间。
   - **`LC 213` 的环状依赖困局与拆环定理**：当房屋围成一圈，第 $0$ 间与第 $n-1$ 间成为邻居——如果直接套环上递推，状态会循环依赖！**破局核心**：对于任意合法不相邻独立集（$n \ge 2$），第 $0$ 间与第 $n-1$ 间**不可能同时被选中**，于是全部合法方案必然被以下两个允许越界重叠的子集并集完全覆盖：
     - **Case 1（必定不偷第 $0$ 间）**：问题退化为线性数组 `nums[1:]` 上的 `LC 198`（此时允许偷第 $n-1$ 间）；
     - **Case 2（必定不偷第 $n-1$ 间）**：问题退化为线性数组 `nums[:-1]` 上的 `LC 198`（此时允许偷第 $0$ 间）。
     两类都不偷首尾的方案在两个分支中都被计入，而任意非法同时偷 $0$ 与 $n-1$ 的方案均被彻底禁止，因此 $\max(\text{rob}(\text{nums}[1:]),\ \text{rob}(\text{nums}[:-1]))$ 精确求解环问题（代码改传下标区间 `[1, n)` 与 `[0, n-1)` 遍历以避免切片拷贝，保持严格 $O(1)$ 辅助空间，并守卫 $n=1$ 直接返回 `nums[0]`）！
2. **`LC 329`（矩阵中的最长递增路径）——隐式 DAG 最长路 + `@lru_cache`**：
   - 二维矩阵看似允许上下左右四向移动，好像有环？**错！** 题目强制要求下一步的值**严格大于**当前格子（`matrix[nr][nc] > matrix[r][c]`）。沿任何路径格子数值严格递增，绝不可能回到已经访问过的格子——**矩阵上的可行移动天然构成一张 DAG！**
   - 直接套 L15 记忆化 DAG DP：`dp(r, c) = 1 + max({dp(nr, nc) | 邻格严格更大} ∪ {0})`，总共 $m \times n$ 个子问题、每个至多看 $4$ 个邻居，$O(mn)$ 时间与空间，无需手写拓扑排序，一个 `@lru_cache` 自动按依赖 DAG 逆拓扑序完成求值！

```python
from functools import lru_cache

def _rob_range(nums: list[int], lo: int, hi: int) -> int:
    """区间 [lo, hi) 线性打家劫舍辅助函数: O(hi - lo) 时间, 严格 O(1) 辅助空间 (零切片拷贝)"""
    prev2, prev1 = 0, 0
    for i in range(lo, hi):
        prev2, prev1 = prev1, max(prev1, prev2 + nums[i])
    return prev1

def rob_linear(nums: list[int]) -> int:
    """LC 198: O(n) 时间, 严格 O(1) 空间"""
    return _rob_range(nums, 0, len(nums))

def rob_circle(nums: list[int]) -> int:
    """LC 213: 拆环为两段索引区间 [1, n) 与 [0, n-1), 零切片严格 O(1) 辅助空间"""
    n = len(nums)
    if n == 0:
        return 0
    if n == 1:
        return nums[0]
    return max(_rob_range(nums, 1, n), _rob_range(nums, 0, n - 1))

def longest_increasing_path(matrix: list[list[int]]) -> int:
    """LC 329: 严格递增保证子问题依赖无环 (DAG), O(mn) 时间与空间"""
    if not matrix or not matrix[0]:
        return 0
    m, n = len(matrix), len(matrix[0])

    @lru_cache(maxsize=None)
    def dp(r: int, c: int) -> int:
        best = 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and matrix[nr][nc] > matrix[r][c]:
                best = max(best, 1 + dp(nr, nc))
        return best

    return max(dp(r, c) for r in range(m) for c in range(n))
```

> [!TIP]
> **首读停步线 A（First-Read Checkpoint｜对齐 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 4 周）**  
> 如果你正按第 4 周节奏推进，学完 **SRTBOT 六步框架、Fib/DAG 最短路/Bowling（含父指针还原）** 并独立写通 **`LC 198`、`LC 213`、`LC 329`**，今天即可在此暂歇：先去刷题验收，下周再继续攻克 `2.2` 的经典序列与博弈 DP（L16）。

---

### 2.2 L16 & R16 经典序列与区间博弈 DP（LCS、LIS、Alternating Coin Game）+ QR 延伸 `[QR 高频重点]`

#### 1. 序列子问题设计三大通用模板（Sequence Subproblem Taxonomy）

当输入是一维或多维序列 $A$（长度 $n$）、$B$（长度 $m$）时，MIT 6.006 Lecture 16 总结了切分序列状态空间的三大标准坐标轴：

1. **前缀 `A[:i]`（Prefixes，$0 \le i \le n$，$\Theta(n)$ 个子问题）**：适合从右端（末尾元素 $A[i-1]$）剥离决策的问题；
2. **后缀 `A[i:]`（Suffixes，$0 \le i \le n$，$\Theta(n)$ 个子问题）**：适合从左端（首元素 $A[i]$）剥离决策的问题（与 Bowling、单向递归天然对齐）；
3. **子串/区间 `A[i:j]` 或 `A[i..j]`（Substrings，$0 \le i \le j \le n$，$\Theta(n^2)$ 个子问题）**：当决策可以**同时在序列两端发生**（如轮流取两端硬币），或必须**在区间内部某分割点切开**（如 Week 10 算术加括号）时，单端前缀或后缀丢失了另一端的边界，必须升级为二维区间子问题！
   - 若涉及两条序列 $(A, B)$，通常将两者的前缀或后缀取笛卡尔积，形成 $\Theta(\lvert A \rvert \lvert B \rvert)$ 个子问题。

---

#### 2. 最长公共子序列（Longest Common Subsequence, LCS）与编辑距离（`LC 1143` / `LC 72`）

**概念区分**：**子序列（Subsequence）** 允许跳过元素但不改变相对先后顺序（如 `"ace"` 是 `"abcde"` 的子序列）；**子串（Substring）** 则要求下标必须连续。

- **SRTBOT 推导（MIT 6.006 后缀视角，等价于 `LC 1143` 前缀表格）**：
  - **S**：定义 $L(i, j)$ 为后缀 `A[i:]` 与 `B[j:]` 的最长公共子序列长度（$0 \le i \le \lvert A \rvert,\ 0 \le j \le \lvert B \rvert$），共 $(\lvert A \rvert + 1)(\lvert B \rvert + 1)$ 个子问题。
  - **R**：观察两个后缀的首字符 $A[i]$ 和 $B[j]$（当 $i < \lvert A \rvert$ 且 $j < \lvert B \rvert$）：
    $$L(i, j) = \begin{cases} 1 + L(i+1, j+1), & \text{if } A[i] = B[j] \\ \max\big\{L(i+1, j),\ L(i, j+1)\big\}, & \text{if } A[i] \ne B[j] \end{cases}$$
    （注：写成前缀 `dp[i][j]` 表示 `A[:i]` 与 `B[:j]` 的 LCS 时，转移对称变为若 `A[i-1] == B[j-1]` 取 `1 + dp[i-1][j-1]`，否则 `max(dp[i-1][j], dp[i][j-1])`，与上面完全互为镜像。）
  - **T**：$(i, j)$ 只依赖 $(i+1, j+1)$、$(i+1, j)$、$(i, j+1)$，每次下标之和 $i+j$ 严格增大，依存无环；拓扑序为 $i$ 从 $\lvert A \rvert - 1$ 倒推到 $0$、内层 $j$ 从 $\lvert B \rvert - 1$ 倒推到 $0$。
  - **B**：任意一串耗尽即为空串，$L(\lvert A \rvert, j) = 0$（$\forall j$）且 $L(i, \lvert B \rvert) = 0$（$\forall i$）。
  - **O**：$L(0, 0)$。保存 `parent[i][j]` 动作标记即可沿表还原出一条实际公共子序列字符串。
  - **T**：$\Theta(\lvert A \rvert \lvert B \rvert)$ 子问题 $\times O(1)$ 单状态工作 $= \Theta(\lvert A \rvert \lvert B \rvert)$ 时间；保存完整表与父指针需 $\Theta(\lvert A \rvert \lvert B \rvert)$ 空间（若只需长度可用滚动一维数组降至 $O(\min(\lvert A \rvert, \lvert B \rvert))$ 空间）。
- **为什么要证明“直接匹配首字符”？**：初写 `Relate` 时最自然的疑虑是——万一 $A[i] = B[j]$，直接把它们配成一对，会不会“堵死” $A[i]$ 去匹配 $B$ 更靠后某个更有利的位置？下面这步交换论证专门打消这一顾虑：
- **零跳步正确性证明（重点：为什么 $A[i] = B[j]$ 时直接匹配一定不会错失更优解？）**：
  - 当 $A[i] \ne B[j]$ 时，二者不可能同时作为公共子序列的第一个字符，因此公共子序列要么不包含 $A[i]$（落入 `A[i+1:], B[j:]`），要么不包含 $B[j]$（落入 `A[i:], B[j+1:]`），覆盖完备。
  - 当 $A[i] = B[j]$ 时，任取 `A[i:]` 与 `B[j:]` 的一个最优公共子序列 $S^*$。若 $S^*$ 已经同时用上了 $A[i]$ 和 $B[j]$（即它们是 $S^*$ 的首字符），长度为 $1 + \text{LCS}(A[i+1:], B[j+1:])$。若 $S^*$ 没有同时用到它们——例如 $S^*$ 把 $A[i]$ 匹配给了后面的某个 $B[j']$（$j' > j$），或根本没用 $A[i]$——我们都可以做**交换论证（Exchange Argument）**：把 $S^*$ 首字符在 $A$ 中的出现左移替换成 $A[i]$、在 $B$ 中的出现左移替换成 $B[j]$（或者直接把 $A[i]=B[j]$ 拼到 $S^*$ 最前面，若原本都没用它们甚至严格更长！）。替换后的长度绝不小于原长度且不再占用更靠右的字符，从而证实**贪心直接匹配首字符永远是最优解之一**。结合拓扑归纳即证 `L(i, j)` 严格正确。

> **前瞻连接 `LC 72`（Edit Distance 编辑距离）**：与 LCS 共用同一套 `(i, j)` 双序列网格，把“只能跳过”升级成允许在 `A[i] != B[j]` 时付出代价 $1$ 做三种局部修改——**删除** $A[i]$（$1 + E(i+1, j)$）、**插入** $B[j]$（$1 + E(i, j+1)$）、**替换** $A[i] \to B[j]$（$1 + E(i+1, j+1)$），而 $A[i] = B[j]$ 时 $0$ 代价直接 $E(i+1, j+1)$。相同 $O(\lvert A \rvert \lvert B \rvert)$ 复杂度直接秒杀。

```python
def lcs_with_reconstruction(A: str, B: str) -> tuple[int, str]:
    """MIT 6.006 LCS (后缀表 + 父指针重构, 对应 LC 1143): O(|A||B|) 时间与空间"""
    n, m = len(A), len(B)
    L = [[0] * (m + 1) for _ in range(n + 1)]
    parent = [[None] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            if A[i] == B[j]:
                L[i][j] = 1 + L[i + 1][j + 1]
                parent[i][j] = ("match", i + 1, j + 1)
            elif L[i + 1][j] >= L[i][j + 1]:
                L[i][j] = L[i + 1][j]
                parent[i][j] = ("skipA", i + 1, j)
            else:
                L[i][j] = L[i][j + 1]
                parent[i][j] = ("skipB", i, j + 1)
    res = []
    i, j = 0, 0
    while i < n and j < m:
        kind, ni, nj = parent[i][j]
        if kind == "match":
            res.append(A[i])
        i, j = ni, nj
    return L[0][0], "".join(res)
```

---

#### 3. 最长递增子序列（LIS，`LC 300`）：约束起点构造 $O(n^2)$ 与二分维护 $O(n \log n)$

给定序列 $A = [A_0, \dots, A_{n-1}]$，求**严格递增**（$A_{i_1} < A_{i_2} < \dots < A_{i_k}$）子序列的最大长度 $k$。

##### 第一步：为什么朴素子问题 $L(i)$ 会彻底卡死？（缺失约束信息）
如果你顺着 LCS / Bowling 的惯性直接定义 $L(i)$ 为“后缀 `A[i:]` 中最长递增子序列的长度”，接着试图写 `Relate`：“对于 $A[i]$，要么不选它得 $L(i+1)$，要么选它……”——立刻撞墙！因为只知道最大长度 $L(i+1)$ 根本无法判断是否满足 `A[i] < 首元素`；**甚至即使额外多存“最优解的起跳值”照样会漏解**（见以下两段反例，细节展开于 Part 3 陷阱一）：
- 对比 `[4, 1, 2, 3]` 与 `[4, 5, 6, 7]`：两者 `A[0] = 4` 且后缀长度均为 `L(1) = 3`，答案却分别是 `3` 与 `4`（只存长度 $L$ 彻底分不清）；
- 再看 **`[3, 4, 5, 1, 2]`**：后缀 `A[2:] = [5, 1, 2]` 的唯一最优 LIS 是 `[1, 2]`（长度 `2`、起跳值 `1`），但全局真正最优解 `[3, 4, 5]` 在 `A[2:]` 上接的居然是**局部次优解 `[5]`**（长度仅为 `1`）！只挑局部最优后缀记录信息必定漏掉全局最优。

##### 第二步：用“子问题加约束（Subproblem Constraint）”打通 $O(n^2)$ SRTBOT
MIT 6.006 给出第一个惊艳技巧——把“不确定的起跳值”**钉死在子问题定义里**（这将在 Week 10 L17 升格为通用的“子问题扩展”范式）：

- **S**：定义 $x(i)$ 为后缀 `A[i:]` 中**强制以 $A[i]$ 为首元素**的最长严格递增子序列的长度（$0 \le i < n$），共 $n$ 个子问题。
- **R**：既然首元素已经被钉死为 $A[i]$，接下来只需暴力枚举该子序列的**第二个元素下标** $j$（必须满足 $j > i$ 且 $A[i] < A[j]$）；若后面找不到任何比 $A[i]$ 大的元素，就只留 $A[i]$ 自己（长度为 $1$）：
  $$x(i) = 1 + \max\Big(\big\{x(j) \;\big|\; i < j < n \text{ 且 } A[i] < A[j]\big\} \cup \{0\}\Big)$$
- **T**：$x(i)$ 只依赖严格更大的下标 $j > i$，依存 DAG 无环；拓扑序为 $i = n-1, n-2, \dots, 0$。
- **B**：当集合为空（包括 $i = n-1$）时，$\max\{0\} = 0$，因此 $x(n-1) = 1$ 自然满足。
- **O**：原问题的 LIS 可以从任意元素起步，**切忌直接返回 `x(0)`**！正确答案是遍历全部起点取最大：
  $$\text{LIS}(A) = \max_{0 \le i < n} x(i)$$
  （注：等价写法是在序列头部虚构哨兵 $A_{-1} = -\infty$，原答案即 $x(-1) - 1$。）
- **T**：$n$ 个子问题，第 $i$ 个子问题需扫描 $(n - 1 - i)$ 个后继，总时间 $\sum_{i=0}^{n-1}(n-i) = \Theta(n^2)$；空间 $\Theta(n)$。

- **归纳正确性证明**：对 $i$ 从 $n-1$ 倒推至 $0$ 归纳。任何以 $A[i]$ 开头的合法递增子序列，要么长度仅为 $1$（只含 $A[i]$），要么紧接着在某 $j > i$ 处接上满足 $A[i] < A[j]$ 的元素，其剩余部分恰好构成 `A[j:]` 上以 $A[j]$ 开头的合法递增子序列。由归纳假设 $x(j)$ 是后段精确最长值，故上式枚举完所有合法次元素 $j$ 后必与真实最长值相等；最后原问题枚举所有可能的首元素下标 $i$ 必覆盖全局最优解。证毕。

> [!TIP]
> **首读停步线 B（First-Read Checkpoint｜对齐 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 5 周 LIS 首读通关线）**  
> **通关标准**：给你一个新数组，你能讲清为何只存后缀长度（甚至加存单一最优起点）都无法判断能否接上 `A[i]`，并独立写出 $O(n^2)$ 递推与 `LC 300` 基础版，即可结束当天 LIS 学习。下方 `bisect_left` 优化属于二刷/面试冲刺加餐，初学可先跳过直奔小节 4（Alternating Coin Game）。

##### 第三步：【二刷/面试进阶加速区】耐心排序思想与 `bisect_left` 做到 $O(n \log n)$

**为什么 $O(n^2)$ 存在大量冗余扫描？** 回想 $O(n^2)$ 做法对每个元素都要线性扫一遍之前的所有位置。但如果已扫描前缀里已经出现了十条长度同为 $k = 3$ 的递增子序列，分别结尾于 `9`、`12`、`50`……对于未来任何新数字 `x`，只要能接在 `12` 或 `50` 后面就**必然也能接在 `9` 后面**——因此**同一长度 $k$ 的全部递增子序列中，只有结尾最小的那个代表值才可能对后续延伸最有价值**！维护“每个长度的最小可行结尾”，就把线性扫描压缩成了二分查找：

核心做法是维护数组 `tails`，其中 **`tails[k]` 表示在已扫描前缀中，所有长度为 `k + 1` 的严格递增子序列里，结尾元素的最小值**（`0`-indexed）。

**`tails` 循环不变式与二分替换证明（零跳步）**：
1. **严格单调性不变式**：在任意时刻，`tails` 数组必严格递增，即 `tails[0] < tails[1] < ... < tails[L-1]`。
   - *证明（反证）*：假设对某 $k \ge 1$ 有 `tails[k-1] >= tails[k]`。取一个以 `tails[k]` 结尾、长度为 $k+1$ 的递增子序列，删掉其末元素 `tails[k]`，得到一个长度为 $k$ 的递增子序列，其末元素 $y$ 必严格小于 `tails[k]`（因严格递增）。这就给出了一个长度为 $k$ 且结尾 $y < \text{tails}[k] \le \text{tails}[k-1]$ 的合法序列，与 `tails[k-1]` 的“最小结尾”定义矛盾！故 `tails` 永远严格递增，**具备二分查找资格**。
2. **新元素 `num` 的更新正确性**：用 `idx = bisect_left(tails, num)` 找到第一个满足 `tails[idx] >= num` 的位置（注意：求**严格递增**用 `bisect_left`，保证等于时不接在后面；若求**非严格递增** $\le$ 则改用 `bisect_right`）：
   - 若 `idx == len(tails)`：说明 `num > tails[-1]`，它能直接接在当前最长序列后面，将最优长度延伸 $+1$，追加 `tails.append(num)`；
   - 若 `idx < len(tails)`：则 `tails[idx - 1] < num <= tails[idx]`（当 `idx == 0` 时无需左界）。把 `num` 接在长度为 `idx`、结尾为 `tails[idx - 1]` 的序列后，就构成了一个**长度为 `idx + 1` 且结尾为 `num <= tails[idx]`** 的新序列！用更小的 `num` 更新 `tails[idx] = num` 让后续元素更容易接上，且因为 `tails[idx-1] < num <= tails[idx] < tails[idx+1]`，严格单调性不变式完美保持！
3. **最终长度**：`len(tails)` 即为全序列 LIS 长度。因 `tails` 长度至多增长至最终答案 $L = \text{LIS}(A) \le n$，每轮二分耗时 $O(\log L)$ 且表长始终 $\le L$，故紧致复杂度为 $\Theta(n \log L)$ **时间与** $\Theta(L)$ **空间**（最坏情形 $L=n$ 时为 $O(n \log n)$ **时间、$O(n)$ 空间**）。（注：`tails` 自身存储的并不是一条合法的 LIS，只代表各长度最小可行尾值；若需重构实际序列，可在 $O(n \log L)$ 内额外维护每个元素插入位置的 `pos` 与前驱索引数组 `prev`，此时额外空间为 $\Theta(n)$。）

```python
from bisect import bisect_left

def lis_n2(A: list[int]) -> tuple[int, list[int]]:
    """MIT 6.006 约束起点法 LIS + 父指针重构: O(n^2) 时间, O(n) 空间"""
    n = len(A)
    if n == 0:
        return 0, []
    x = [1] * n
    nxt = [-1] * n
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            if A[i] < A[j] and 1 + x[j] > x[i]:
                x[i] = 1 + x[j]
                nxt[i] = j
    start = max(range(n), key=lambda i: x[i])
    seq = []
    cur = start
    while cur != -1:
        seq.append(A[cur])
        cur = nxt[cur]
    return x[start], seq

def lis_nlogn(A: list[int]) -> int:
    """二分维护最小结尾值 tails 数组 (LC 300 最优解): 最坏 O(n log n) 时间 / O(n) 空间 (紧界 Theta(n log L) / Theta(L))"""
    tails: list[int] = []
    for num in A:
        idx = bisect_left(tails, num)
        if idx == len(tails):
            tails.append(num)
        else:
            tails[idx] = num
    return len(tails)
```

---

#### 4. MIT 6.006 交替取硬币博弈（Alternating Coin Game — L16 原课 `Coins`）

> **课程口径强纠偏提示**：在 MIT 6.006 Spring 2020 Lecture 16 中，课程名 **`Coins`** 指的是经典的**双人零和博弈（Alternating Coin Game）**，**绝不是** LeetCode 322 的单人零钱兑换（Coin Change）！本节先按 L16 原课讲透博弈 DP，下一小节再设专栏横向对比 `LC 322` 与股票状态机。

- **问题定义**：桌面上摆着一排 $n$ 枚硬币，面值依次为 $v_0, v_1, \dots, v_{n-1}$。两位绝顶聪明的玩家——**我方（Me / Player 1）** 与**对手（You / Player 2）**——轮流从当前剩余硬币序列的**最左端或最右端**拿走一枚硬币，由我方先手。双方均采取最优策略（我方最大化我方最终总分；在总分固定的零和结构下，对手最大化对手得分等价于**最小化我方最终得分**）。问我方能够**稳稳保底拿到的最高总分**是多少？
- **为什么必须升级到二维区间（子串）子问题？**  
  因为玩家每回合既可以剥离左端，也可以剥离右端——若干轮过后桌上剩下的必然是一段**连续中间区间 `v[i..j]`**（$0 \le i \le j < n$）。仅靠单一后缀 `v[i:]` 或前缀 `v[:j]` 根本无法表达同时被两头啃掉的局面！

##### 表述 A：MIT 6.006 L16 原版显式轮次状态 `X(i, j, p)`

- **S**：定义 $X(i, j, p)$ 为：面对剩余硬币区间 `v[i..j]`（$0 \le i \le j < n$）且当前轮到玩家 $p \in \{\text{me}, \text{you}\}$ 行动时，**我方（Me）从这一段剩余硬币中能保底拿到的最高得分**。共 $2 \cdot \frac{n(n+1)}{2} = \Theta(n^2)$ 个子问题。
- **R**：无论谁行动，都只有“取左端 $v_i$”或“取右端 $v_j$”两种选择（当 $i < j$）：
  - 当 $p = \text{me}$（轮到我方最大化我方总分）：
    $$X(i, j, \text{me}) = \max\big\{\, v_i + X(i+1, j, \text{you}),\ v_j + X(i, j-1, \text{you}) \,\big\}$$
  - 当 $p = \text{you}$（轮到对手，对手最优策略是压低我方未来得分，且对手拿走的币不计入我方得分）：
    $$X(i, j, \text{you}) = \min\big\{\, X(i+1, j, \text{me}),\ X(i, j-1, \text{me}) \,\big\}$$
- **T**：每次拿走 $1$ 枚硬币，区间长度 $L = j - i + 1$ 严格减 $1$，依赖 DAG 无环；拓扑序为**按区间长度 $L = 1, 2, \dots, n$ 从小到大填表**（即 `j - i` 递增）。
- **B**：当只剩 $1$ 枚硬币（$i = j$）时：轮到我方拿走得 $v_i$，即 $X(i, i, \text{me}) = v_i$；轮到对手拿走我方一分不得，即 $X(i, i, \text{you}) = 0$。
- **O**：原问题答案为先手全区间 $X(0, n-1, \text{me})$。
- **T**：$\Theta(n^2)$ 个子问题 $\times O(1)$ 转移 $= \Theta(n^2)$ 时间，$\Theta(n^2)$ 空间。

##### 表述 B：数学等价压缩——极小极大两步展开与“净得分优势” $D(i, j)$（联系 `LC 486`）

从数学本质上，我们还可以把回合参数 $p$ 彻底消去，得到两个更精炼的等价表述：
1. **Minimax 两步展开法**：把 `you` 的分支直接代回 `me` 的方程（对 $j - i \ge 2$）：
   $$X(i, j) = \max\Big\{\, v_i + \min\big(X(i+2, j),\, X(i+1, j-1)\big),\ v_j + \min\big(X(i+1, j-1),\, X(i, j-2)\big) \,\Big\}$$
   （其中基例 $X(i, i) = v_i$，$X(i, i+1) = \max(v_i, v_{i+1})$）。直觉极其清晰：我先拿左端 $v_i$ 后，理性的对手一定选那个让我后续更难受的区间！
2. **零和净优势法（Net Advantage $D(i, j)$）**：定义 $D(i, j)$ 为**当前行动方**在区间 `v[i..j]` 上“最终自己比对手**多拿到的净分差**”（对应 LeetCode `486` Predict the Winner）。若当前先手拿 $v_i$，下一回合对手变成先手并在 `v[i+1..j]` 取得优势 $D(i+1, j)$，即我方少赚这么多，故：
   $$D(i, j) = \max\big\{\, v_i - D(i+1, j),\ v_j - D(i, j-1) \,\big\}, \qquad D(i, i) = v_i$$
   由于总分 $S = \sum_{t=0}^{n-1} v_t = \text{Score}_1 + \text{Score}_2$ 而 $D(0, n-1) = \text{Score}_1 - \text{Score}_2$，解二元方程组立刻得我方最优总分：
   $$X(0, n-1, \text{me}) = \frac{S + D(0, n-1)}{2}$$
- **正确性归纳证明**：对区间长度 $L = j - i + 1$ 归纳。$L=1$ 时分别只剩 $1$ 枚硬币，我方直接拿走得 $v_i$ 或被对手拿走得 $0$，结论精确。设所有长度 $< L$（$L \ge 2$）的子局面下，表值均为双方完美博弈下的极大极小保证收益。考虑长度 $L$ 的区间：在零和完全信息有限博弈中，若轮到 `me` 选左端 $v_i$，后续状态以 `you` 开局且保证给出 $X(i+1, j, \text{you})$，选右端同理，我方必取两者最大值；若轮到 `you` 行动，因为总币值 $\sum_{t=i}^j v_t$ 为常数，最大化对手余下收益严格等价于最小化我方余下收益，故对手必选令 `me` 后续得分更低的一侧。证毕。

```python
def coins_mit_turn(v: list[int]) -> int:
    """MIT 6.006 L16 原版 Alternating Coin Game X(i, j, p): O(n^2) 时间与空间"""
    n = len(v)
    if n == 0:
        return 0
    # X[i][j][0] 表示轮到 me; X[i][j][1] 表示轮到 you
    X = [[[0, 0] for _ in range(n)] for _ in range(n)]
    for i in range(n):
        X[i][i][0] = v[i]
        X[i][i][1] = 0
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            X[i][j][0] = max(v[i] + X[i + 1][j][1], v[j] + X[i][j - 1][1])
            X[i][j][1] = min(X[i + 1][j][0], X[i][j - 1][0])
    return X[0][n - 1][0]

def coins_net_advantage(v: list[int]) -> int:
    """等价净优势法 D(i, j): (sum(v) + D(0, n-1)) // 2, O(n^2) 时间与空间"""
    n = len(v)
    if n == 0:
        return 0
    D = [[0] * n for _ in range(n)]
    for i in range(n):
        D[i][i] = v[i]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            D[i][j] = max(v[i] - D[i + 1][j], v[j] - D[i][j - 1])
    return (sum(v) + D[0][n - 1]) // 2
```

> [!TIP]
> **首读停步线 C（First-Read Checkpoint｜MIT 6.006 L16 原课收官 vs QR 面试延伸分界）**  
> 至此，**MIT 6.006 Spring 2020 Week 9（L15–L16）正课全部核心内容已完结**（含原课的 `Alternating Coin Game`）。下方第 5 小节为对齐 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 4–5 周刷题进度补充的 **QR / LeetCode 延伸（`LC 322` 零钱兑换与 `LC 121`→`188` 股票状态机）**：若时间充裕建议一气读完再练题；若仅消化 OCW 正课并准备试做 Part 4 的 `Problem Session 8`，也可先暂停在此，后续刷题前再回看第 5 小节。

---

#### 5. QR / LeetCode 延伸对比：零钱兑换（`LC 322`）与股票状态机（`LC 121` → `188`）

为无缝衔接 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 4–5 周的刷题模块 D 与量化仓位控制思考，下面用完全统一的 SRTBOT 语言精讲两大高频扩展题型：

##### 延伸 A：`LC 322` 零钱兑换（Coin Change — 无限面额最小张数 DP）

**题面**：给定无限数量的硬币面额列表 `coins`（正整数）与目标总额 `amount`，求凑出 `amount` 所需的最少硬币**枚数**（若无法凑出返回 `-1`）。
- **与 MIT 6.006 `Coins` 的本质差异**：`LC 322` 是**单人数值容积型优化**（完全背包变体，下一讲 L18 会深挖其与伪多项式时间的关系），不是双人区间博弈！
- **SRTBOT 速写**：
  - **S**：$dp(a)$ = 凑出非负金额 $a$（$0 \le a \le \text{amount}$）所需的最少硬币枚数。
  - **R**：枚举最后放入的那枚硬币面额 $c \in \text{coins}$（需 $c \le a$）：
    $$dp(a) = 1 + \min\big\{\, dp(a - c) \;\big|\; c \in \text{coins},\ c \le a \,\big\}$$
    （无合法 $c$ 时取 $+\infty$ 哨兵，代表金额 $a$ 不可凑出。）
  - **T**：$c \ge 1 \implies a - c < a$，无环；拓扑序 $a = 1, 2, \dots, \text{amount}$。
  - **B**：$dp(0) = 0$（凑 $0$ 元需 $0$ 枚硬币）；$dp(1..\text{amount})$ 初始为 $+\infty$（实现中可用 `amount + 1`）。
  - **O**：若 $dp(\text{amount}) \le \text{amount}$ 则返回该值，否则返回 `-1`。
  - **T**：$O(\text{amount} \cdot \lvert \text{coins} \rvert)$ 时间，$O(\text{amount})$ 空间。
- **扩展辨析**：这里求的是**最少枚数**，外层遍历 `a` 或外层遍历 `c` 结果完全一样；但若变成**计数方案数**，就必须严格区分**组合数（`LC 518`，硬币放外层，防止 `[1,2]` 与 `[2,1]` 算重）** 与**排列数（`LC 377`，金额放外层）**！

##### 延伸 B：`LC 121` → `LC 188` 买卖股票的最佳时机 IV（三维状态机 DP）

**为什么放在 QR 延伸？** 在股票日频/日内交易建模中，**持仓状态（空仓 `0` vs 满仓 `1`）** 与 **换手/交易次数配额（最多执行 $k$ 笔买卖）** 构成一个典型的有限状态自动机（State Machine）。掌握三维状态定义，能把抽象交易约束变成几行无懈可击的转移方程。

- **特例 `LC 121`（$k = 1$）**：仅允许买卖 $1$ 次时，枚举第 $i$ 天卖出并减去历史前 $i-1$ 天最低买入价即可，单次遍历跟踪 `min_price` 与 `max_profit` 做到 $O(n)$ 时间、$O(1)$ 空间。
- **通解 `LC 188`（最多允许 $k$ 笔完整交易，同一时间至多持 $1$ 股）**：
  - **大 $k$ 退化剪枝**：一次完整买卖至少占用 $2$ 天（先买后卖），故长度 $n$ 的序列中有效获利交易至多发生 $\lfloor n / 2 \rfloor$ 笔。若输入 $k \ge \lfloor n / 2 \rfloor$，交易次数上限失去约束，直接把所有相邻正涨幅累加 $\sum_{i=1}^{n-1} \max(0, P_i - P_{i-1})$ 即为最优解（$O(n)$ 时间、$O(1)$ 空间）！
  - **通用 SRTBOT（当 $k < \lfloor n / 2 \rfloor$）**：
    - **S**：定义 $dp(i, t, h)$ 为经过前 $i$ 天（$0 \le i \le n$，对应价格 $P_0, \dots, P_{i-1}$）、累计**已发起买入至多 $t$ 次**（$0 \le t \le k$）、第 $i$ 天收盘时手中持有股数 $h \in \{0, 1\}$ 所能取得的最大现金收益。共 $(n+1)(k+1) \cdot 2$ 个子问题。
    - **R**：对第 $i$ 天（当天股价为 $p = P_{i-1}$，$1 \le i \le n$，$1 \le t \le k$）：
      - 收盘空仓（$h = 0$）：要么昨天空仓今天观望，要么昨天持仓今天卖出套现 $+p$：
        $$dp(i, t, 0) = \max\big\{\, dp(i-1, t, 0),\ dp(i-1, t, 1) + p \,\big\}$$
      - 收盘持仓（$h = 1$）：要么昨天持仓今天继续拿住，要么昨天空仓今天开新仓买入 $-p$（买入动作消耗 $1$ 次交易配额，故昨天只用了 $t-1$ 次）：
        $$dp(i, t, 1) = \max\big\{\, dp(i-1, t, 1),\ dp(i-1, t-1, 0) - p \,\big\}$$
    - **T**：天数 $i$ 严格递增（$i = 1 \to n$），每天状态只读前一天 $i-1$，无环。
    - **B**：开盘前 $i=0$ 时刻及 $0$ 次配额边界：对所有 $0 \le t \le k$，空仓 $dp(0, t, 0) = 0$，**持仓为非法状态** $dp(0, t, 1) = -\infty$；对所有 $0 \le i \le n$，$0$ 次交易上限下 $dp(i, 0, 0) = 0,\ dp(i, 0, 1) = -\infty$。
    - **O**：因 $dp(0, t, 0) = 0$ 对所有 $t$ 成立，归纳可知 $dp(n, t, 0)$ 关于 $t$ 单调非降，故直接读 $dp(n, k, 0)$ 即为“至多 $k$ 笔交易”的全局最大收益。
    - **T**：$O(nk)$ 时间；若原地省去 $i$ 维度并让内层 $t$ **从 $k$ 倒序遍历到** $1$（确保读取 `dp[t-1][0]` 时仍是昨天旧值），空间可压缩为 $O(k)$！

```python
import math

def coin_change(coins: list[int], amount: int) -> int:
    """LC 322 零钱兑换 (无限枚数最小张数): O(amount * |coins|) 时间, O(amount) 空间"""
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return dp[amount] if dp[amount] <= amount else -1

def max_profit_one(prices: list[int]) -> int:
    """LC 121 (k = 1 特例): O(n) 时间, O(1) 空间"""
    min_price = math.inf
    best = 0
    for p in prices:
        if p < min_price:
            min_price = p
        elif p - min_price > best:
            best = p - min_price
    return best

def max_profit_k(k: int, prices: list[int]) -> int:
    """LC 188 股票状态机 (<= k 笔交易): O(nk) 时间, O(k) 滚动空间"""
    n = len(prices)
    if n <= 1 or k == 0:
        return 0
    if k >= n // 2:
        return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, n))
    # dp[t][0]: 空仓 (最多买过 t 次); dp[t][1]: 持仓 (最多买过 t 次)
    dp = [[0, -math.inf] for _ in range(k + 1)]
    for p in prices:
        for t in range(k, 0, -1):
            dp[t][0] = max(dp[t][0], dp[t][1] + p)
            dp[t][1] = max(dp[t][1], dp[t - 1][0] - p)
    return dp[k][0]
```

---

## Part 3：高危易错坑与反例 + 一屏速查表 + 合书脱稿自检

### 3.1 高危易错坑与反例清单（5 条，均附可手算反例）

1. **陷阱一：LIS 子问题忘记钉死起点元素（`L(i)` 乃至 `(L(i), start)` 都无法传递全部合法后缀）**
   - **错误直觉**：“照抄 Bowling 设 $L(i)$ 为后缀 `A[i:]` 的 LIS 长度；实在不行再多存一个该最优解的起跳值 `start_of_LIS(i)`，就能判断 `A[i]` 能不能接上去了吧？”
   - **违背前提**：只保留单条“局部最优后缀”丢掉了次优长度但起跳值更有利的备选分支，不满足无后效性。
   - **两阶段最小数字反例**：
     - **第一击（仅存长度 $L(i)$ 失效）**：对比 **`[4, 1, 2, 3]`** 与 **`[4, 5, 6, 7]`**。二者首元素完全相同（`A[0] = 4`），且后缀 `A[1:]` 的 LIS 长度也完全相同（`L(1) = 3`）；但第一组最优解只能取 `3`（`4` 接不上 `1`），第二组却能接成 `[4, 5, 6, 7]` 得 `4`！
     - **第二击（加存最优起点也失效）**：取 **`[3, 4, 5, 1, 2]`**。看后缀 `A[2:] = [5, 1, 2]`，其唯一最优 LIS 是 `[1, 2]`（长度 `2`，起跳值 `1`）；然而全局真正最优解 `[3, 4, 5]` 在 `A[2:]` 中借用的竟是**局部严格次优解 `[5]`**（长度仅 `1`、起跳值 `5`）！
   - **防错准则**：一旦局部拼接需要比大小或判互斥，别只记录“唯一最优后缀”，直接把每个位置**钉死进子问题定义**（`x(i)` = **必须以 `A[i]` 开头**的 LIS 长度）。

2. **陷阱二：交替取硬币博弈（Coins）盲目使用“每次拿两端较大者”贪心**
   - **错误直觉**：“既然双方都想多拿分，那每一轮我只要在当前最左和最右两枚硬币里挑大的拿，不就稳赚吗？”
   - **违背前提**：忽视了选走一个大数后可能把背后藏着的更大硬币**暴露给对手**，贪心不具备全局最优子结构。
   - **最小 4 枚硬币反例**：设 `v = [3, 9, 1, 2]`。
     - **贪心走法**：第 1 步先手见左 `3` > 右 `2`，抢先拿 **`3`**，剩 `[9, 1, 2]`；对手立刻顺手拿走 **`9`**，剩 `[1, 2]`；先手只能拿 `2`，总分仅为 **$3 + 2 = 5$**！
     - **DP 最优走法**：第 1 步先手**故意拿更小的右端 `2`**，留下 `[3, 9, 1]` 锁死对手！此时对手无论选左 `3`（露出 `[9, 1]` $\to$ 我方拿 `9`）还是选右 `1`（露出 `[3, 9]` $\to$ 我方拿 `9`），我方均稳拿 **$2 + 9 = 11$** 分！
   - **防错准则**：双人博弈先手能主动制造“奇偶/位置陷阱”，必须按区间长度递增跑完 `X(i, j, p)` 或 `D(i, j)`。

3. **陷阱三：子问题依赖成环（Cyclic Subproblem Dependencies，强行填表死循环）**
   - **错误直觉**：“只要我把递归方程写出来再加个 `@lru_cache`，系统自己就会把答案算出来”；或在未验证无环时按随便一个循环方向填表。
   - **违背前提**：SRTBOT 的 **T（Topological Order）** 要求子问题依赖图必须是严格 DAG。
   - **最小反例**：
     - 若对数组 `A` 强行定义 `dp[i] = min(dp[i-1], dp[i+1]) + cost[i]`（双向依赖），则 `dp[0]` 等 `dp[1]` 而 `dp[1]` 又等 `dp[0]`，Top-Down 必爆 `RecursionError`，Bottom-Up 无论正向还是逆向扫描都会读到未初始化的垃圾初值。
     - 在环形打家劫舍 `LC 213` 中，对 `nums = [2, 3, 2]` 如果不按“不偷 `0`”和“不偷 `n-1`”拆环直接套线性数组取模递推，就会同时允许偷第 `0` 间与第 `2` 间，误算出 `2 + 2 = 4`（合法最大值应为 `3`）。
   - **防错准则**：每写完 `Relate`，必须亲手指出**哪一个单调度量**（如下标递增、下标递减、区间长度 `j - i`、或格点高度严格递增）在每次转移中严格变小或变大！

4. **陷阱四：Bowling 见到负数引脚直接全删，或 `LC 213` 遗漏 `n = 1` 切片越界退化**
   - **错误直觉**：“负分球瓶既然白送都亏分，预处理时把所有 $v_i < 0$ 全扔掉/归零不就行了？”以及“直接返回 `max(rob(nums[1:]), rob(nums[:-1]))` 搞定环形偷窃”。
   - **最小数字反例**：
     - Bowling 取 `v = [-5, -4]`（或 `[1, -5, -4]`）：把负数删掉或归零，结果分别是 `0`（或 `1`）；但实际最优方案把两个负数**成对双打**，得 $(-5)\times(-4) = +20$（或 $1 + 20 = 21$）！甚至更隐蔽的 `v = [2, -3, -4]`：若把 `-3, -4` 归零只得 `2`，而实际应单打 `2` 并双打 `(-3, -4)` 得 `2 + 12 = 14`。
     - `LC 213` 取单元素 `nums = [5]`：Python 切片 `nums[1:] == []` 且 `nums[:-1] == []`，若忘了特判 `len(nums) == 1`，会错误返回 `0` 而不是 `5`！
   - **防错准则**：Bowling 的负值相乘能**负负得正**，绝不可预先裁剪输入；写序列切片拆环时必须显式检查 `n == 1` 基例。

5. **陷阱五：`LC 322` 硬币凑数用大面额贪心，以及 `LC 188` 非法持仓状态误初始化为 `0`**
   - **错误直觉**：“凑硬币每次挑最大不超过余数的面额就行”；“DP 表全初始化成 `0` 最省事”。
   - **最小数字反例**：
     - 设 `coins = [1, 3, 4], amount = 6`：大面额贪心先拿 `4`，余 `2` 只能拿两枚 `1`，共 **`3` 枚**（`4+1+1`）；DP 返回 **`2` 枚**（`3+3`）。
     - 在股票 `LC 188` 中若把初始空仓前的非法持仓 `dp[0][t][1]` 错设为 `0` 而非 `-inf`，面对单日下跌序列 `prices = [10, 5]` 时，第一天就能“凭空变出股票”以 `10` 元卖出白捡 `+10` 元暴利！
   - **防错准则**：凡代表**尚未发生的非法状态**（如第 `0` 天持仓 `h=1`、最小张数中的不可达金额），求最大值必须用 `-inf` 哨兵、求最小值必须用 `+inf` 哨兵。

---

### 3.2 一屏速查表（Week 9 核心算法 & QR 延伸总览）

| 算法 / 题型 | 子问题定义（S） | 核心转移（R） | 拓扑序（T）& 边界（B） | 时空复杂度 | 核心直觉 / 防错要点 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Fibonacci** | $F(i)$：第 $i$ 项的值 | $F(i) = F(i-1) + F(i-2)$ | $i = 2 \to n$；$F(0)=0, F(1)=1$ | $\Theta(n)$ / $O(1)$ 滚动 | 折叠指数级重复调用；注意大数比特长度陷阱 |
| **DAG 最短路** | $\delta(s, v)$：$s$ 到 $v$ 最短路权 | $\min_{(u,v)\in E}\{\delta(s,u)+w(u,v)\}$ | 原图拓扑序；$\delta(s,s)=0$ | $\Theta(\lvert V \rvert + \lvert E \rvert)$ / $\Theta(\lvert V \rvert)$ | 单前驱加权极值 DP 原型；按顶点求和算复杂度（计数/博弈/双子合并 DP 不等价） |
| **Bowling** | $B(i)$：`v[i:]` 最高得分 | $\max(B(i+1), v_i+B(i+1), v_i v_{i+1}+B(i+2))$ | $i = n-1 \to 0$；$B(n)=0$ | $\Theta(n)$ / $\Theta(n)$ 或 $O(1)$ | **切勿删负分**（负负得正）；用 `choice` 还原方案 |
| **打家劫舍 (`198/213`)** | $R(i)$：`nums[i:]` 最高金额 | $\max(R(i+1), \text{nums}[i]+R(i+2))$ | 线性 $i$ 倒推；`213` 拆环两段 | $\Theta(n)$ / $O(1)$ | `213` 用下标范围 `[1,n)` 与 `[0,n-1)` 拆环（零切片真 $O(1)$ 空间）；守卫 `n==1` |
| **矩阵递增路径 (`329`)** | $dp(r, c)$：从 $(r,c)$ 出发最长路 | $1 + \max_{\text{邻格更大}} dp(nr, nc)$ | `@lru_cache` 隐式 DAG 逆序 | $\Theta(mn)$ / $\Theta(mn)$ | 数值**严格递增**保证四向移动绝不成环 |
| **LCS (`1143` / `72`)** | $L(i, j)$：`A[i:]` 与 `B[j:]` LCS | 等则 $1+L(i+1,j+1)$；否取 $\max$ | $i, j$ 均倒序；空串为 $0$ | $\Theta(\lvert A \rvert \lvert B \rvert)$ / $O(\min(\lvert A \rvert, \lvert B \rvert))$ | 相等必匹配的**交换论证**；`parent` 重构字符串 |
| **LIS (`300`)** | $x(i)$：**以 `A[i]` 开头**的 LIS 长 | $1 + \max_{j>i, A[i]<A[j]} x(j)$ | $i = n-1 \to 0$；原解 $\max_i x(i)$ | $\Theta(n^2)$ 或最坏 $O(n\log n)$ / $O(n)$（紧界 $\Theta(n\log L)$ / $\Theta(L)$） | 钉死起点破除缺失信息；`tails` 用 `bisect_left` |
| **交替取币 (`Coins`)** | $X(i, j, p)$：`v[i..j]` 轮到 $p$ 我方保底分 | `me` 取 $\max$ 加币；`you` 取 $\min$ 不加 | 区间长度 $j-i+1$ 从 $1 \to n$ | $\Theta(n^2)$ / $\Theta(n^2)$ | 贪心反例 `[3,9,1,2]`；等价净优势 $D(i,j)$ |
| **零钱兑换 (`322`)** | $dp(a)$：凑金额 $a$ 最少枚数 | $1 + \min_{c \le a} dp(a-c)$ | $a = 1 \to \text{amount}$；$dp(0)=0$ | $O(\text{amount}\cdot\lvert C \rvert)$ / $O(\text{amount})$ | 贪心反例 `[1,3,4]` 凑 `6`；非双人博弈 |
| **股票状态机 (`188`)** | $dp(i, t, h)$：前 $i$ 天 $\le t$ 笔持仓 $h$ | 买消耗 $t-1 \to t$；卖同 $t$ | $i = 1 \to n$；非法持仓 $-\infty$ | $O(nk)$ / $O(k)$ | $k \ge \lfloor n/2 \rfloor$ 退化贪心；$t$ 倒序省空间 |

---

### 3.3 合书脱稿自检题（5 题，先自己纸推再点开核对）

1. **【DP 依赖 DAG 与“等价最短路”的边界 & 方案重构】** 不看笔记口述：合法 DP 与“子问题依赖 DAG”究竟是什么关系？**在什么精确条件下**一个 DP 问题才严格等价于普通 DAG 最短/最长路，请举出 **4 类反例**（拥有依赖 DAG 却不等价于普通 DAG 最短路）；再说明带权 DAG 最短路 Pull 递推为何是 $O(\lvert V \rvert + \lvert E \rvert)$ 而非 $O(\lvert V \rvert^2)$，以及如何维护方案重构？

   > [!tip]- 展开核对核心要点
   > 1. **精确边界法则**：合法 DP 都能画出**子问题依赖 DAG（或超图）**——依赖图只决定**先算谁（拓扑序）**，而 `Relate` 决定**如何合并前驱答案**。**只有当每次转移仅依赖单个子问题加边权并统一取 $\min$（或 $\max$）时**，才严格等价于普通 DAG 最短/最长路。
   > 2. **四类不等价反例**：（a）**计数/求和型 DP**（如 Fib、`LC 494`、OCW PS7 `7-3 Odd Paths`，对分支相加而非取极值）；（b）**概率期望加权求和 DP**（按概率加权线性组合）；（c）**双人交替博弈 DP**（如 L16 Coins，不同层交替取 $\max$ 与 $\min$）；（d）**双子问题合并型区间/树形 DP**（如 L17 算术加括号、`LC 312` 戳气球，转移对应同时连接两个子区间的超边）。
   > 3. **Pull 复杂度与方案重构**：每个顶点 $v$ 只扫描入边，总代价 $\sum_{v \in V} O(1 + \deg^-(v)) = O(\lvert V \rvert + \lvert E \rvert)$；维护 **Parent Pointers（`parent[state]`）** 记录最优决策前驱即可在 $O(\text{解长度})$ 内还原方案。

2. **【Bowling 负分反直觉与完整归纳证明】** 在 MIT 6.006 Bowling 问题中，既然允许跳过球瓶拿 `0` 分，为什么不能在运行 DP 前把全部负分球瓶删除？请从 $i=n$ 倒推至 $0$，用数学归纳法不跳步说明 `B(i)` 同时是上界与下界。

   > [!tip]- 展开核对核心要点
   > 1. 相邻两个负数球瓶可以通过**双打**收获乘积 $v_i \cdot v_{i+1} > 0$（最小反例 `v = [-5, -4]` 双打得 `+20`），删去负分球瓶会彻底抹掉这种正收益组合。
   > 2. 归纳证明核心：（a）基例 $B(n)=0$ 精确；（b）归纳假设 $k > i$ 全部精确后，递推式取 max 的三个值各自对应合法不交方案（`B(i)` $\le$ 真实最优 $\text{OPT}(i)$）；（c）任意 `v[i:]` 最优方案 $P^*$ 对第 $i$ 瓶必属于“跳过 / 单打 $i$ / 双打 $(i,i+1)$”三选一，剩余部分都在更短后缀上合法，得分不超过对应分支，故 $\text{OPT}(i) \le B(i)$。两不等式夹逼即得相等。

3. **【LIS 约束状态设计与 $O(n \log n)$ 加速（分层验收）】**
   - **基础首读问**：为什么直接定义 `L(i)` 为 `A[i:]` 的 LIS 长度（甚至额外多存一个起跳值）都无法正确递推？如何修改子问题定义打通 $O(n^2)$ 递推，且原问题答案为什么不能只读 `x(0)`？
   - **二刷进阶追问**：在 $O(n \log n)$ 做法中，请严密证明 `tails` 数组为什么**永远严格递增**，以及用 `bisect_left` 替换而非追加元素时为何不会破坏后续最优性？

   > [!tip]- 展开核对核心要点
   > - **【基础首读答】**：
   >   1. 两阶段反例：`[4, 1, 2, 3]` vs `[4, 5, 6, 7]` 说明只存长度 `L(1)=3` 无法判断能否接上 `A[0]=4`；`[3, 4, 5, 1, 2]` 说明即使多存 `A[2:]` 最优解 `[1, 2]` 的起跳值 `1`，全局最优 `[3, 4, 5]` 依赖的却是局部次优后缀 `[5]`。
   >   2. 改设 `x(i)` 为**强制以 `A[i]` 开头**的 `A[i:]` 最长递增子序列长度，转移枚举后续 `j > i` 且 `A[i] < A[j]` 取 `1 + max(x(j))`（无则 `1`）；因全局 LIS 可从任意位置起跳，原问题答案必须取 $\max_{0 \le i < n} x(i)$（而非 `x(0)`）。
   > - **【二刷进阶答】**：
   >   1. `tails` 严格递增反证：若 `tails[k-1] >= tails[k]`，取长度为 $k+1$ 且以 `tails[k]` 结尾的递增子序列，去掉末元素即得长度为 $k$ 且尾值 $< \text{tails}[k] \le \text{tails}[k-1]$ 的合法序列，与 `tails[k-1]`“最小尾值”定义矛盾！
   >   2. `idx = bisect_left(tails, num)` 找到首个 $\ge \text{num}$ 的下标。因 `tails[idx-1] < num`，将 `num` 接在长度为 `idx`、尾为 `tails[idx-1]` 的序列后形成长度为 `idx+1`、新尾 `num <= tails[idx]` 的序列，为后续提供更宽松的下界且不破坏严格递增；若 `idx == len(tails)` 则直接扩充最长长度 $+1$。

4. **【MIT 6.006 Alternating Coin Game】** 请完整写出原课 `Coins` 问题的二维子问题 `X(i, j, p)` 转移方程（区分轮到 `me` 与轮到 `you`），说明其拓扑序为什么不是下标递增，并举出“每次取两端最大硬币”贪心失效的最小 4 枚硬币反例；再口述净优势写法 `D(i, j)` 如何与总分挂钩。

   > [!tip]- 展开核对核心要点
   > 1. `X(i, j, me) = max(v_i + X(i+1, j, you), v_j + X(i, j-1, you))`；`X(i, j, you) = min(X(i+1, j, me), X(i, j-1, me))`；基例 `X(i,i,me)=v_i, X(i,i,you)=0`；拓扑序为**区间长度 `L = j - i + 1` 从 `1` 递增至 `n`**。
   > 2. 4 枚硬币反例：`[3, 9, 1, 2]`。贪心先手拿 `3` 让出 `9`，最终只拿 `3+2=5`；最优 DP 先手刻意拿 `2` 留下 `[3, 9, 1]`，无论对手选 `3` 还是 `1`，我方都稳收 `2+9=11`。
   > 3. 净优势 `D(i, j) = max(v_i - D(i+1, j), v_j - D(i, j-1))`，基例 `D(i,i) = v_i`；利用 `Score_1 + Score_2 = sum(v)` 与 `Score_1 - Score_2 = D(0, n-1)` 直接算出我方得分 `(sum(v) + D(0, n-1)) / 2`。

5. **【QR 延伸对比：`LC 322` 与 `LC 188` 状态机】** 说明 `LC 322` 零钱兑换为什么不是双人博弈、如何用 `SRTBOT` 写出转移并给出一个贪心反例；再在 `LC 188`（最多 $k$ 笔股票买卖）中写出三维状态 `dp(i, t, h)` 的严格定义、买入/卖出在 `t` 维度上的转移差异、非法状态初值，以及为何 $k \ge \lfloor n/2 \rfloor$ 可退化为线性贪心。

   > [!tip]- 展开核对核心要点
   > 1. `LC 322`：`dp(a) = 1 + min_{c<=a} dp(a-c)`，$dp(0)=0$，时间 $O(\text{amount}\cdot\lvert\text{coins}\rvert)$。贪心反例：`coins = [1, 3, 4], amount = 6`，贪心拿 `4+1+1` 需 3 枚，最优 DP `3+3` 仅 2 枚。
   > 2. `LC 188`：`dp(i, t, h)` 为前 $i$ 天、至多发起 $t$ 次买入且收盘持仓为 $h\in\{0,1\}$ 的最大现金流。空仓 $dp(i,t,0) = \max(dp(i-1,t,0), dp(i-1,t,1)+p)$；持仓买入消耗 1 次配额：$dp(i,t,1) = \max(dp(i-1,t,1), dp(i-1,t-1,0)-p)$。
   > 3. 初始任何“无交易前持仓”`dp(0, t, 1)` 与 `dp(i, 0, 1)` 必须置为 **`-inf`**（不能设 `0`，否则允许凭空卖出）。一笔买+卖跨至少 2 天，故全段至多 $\lfloor n/2 \rfloor$ 笔有效盈利交易，当 $k \ge \lfloor n/2 \rfloor$ 时约束失效，直接累加所有相邻正价差即可 $O(n)$ 求解。

---

## Part 4：⚠️ 防剧透隔离区——本周 Problem Session 8 建模引导

> [!WARNING]
> **防剧透隔离警告（`Problem Session 8` 专属演练区）**
> 1. **先做后看铁律**：MIT 6.006 Spring 2020 Week 9 对应的课堂研讨练习是 **`Problem Session 8`**。在打开下方任何折叠提示之前，请**合上解答**，自己在草稿纸上完整走一遍 **SRTBOT 六步**：写出精确子问题 $x(\cdot)$、枚举局部抉择写出递推式、确认无环拓扑序并计算时间复杂度（思考 **20–30 分钟**）。
> 2. **严格分级展开**：下方按照 `Level 1` $\to$ `Level 2` $\to$ `Level 3` 递进给出通用 DP 状态设计与防错触发器，**绝不直接替你代写最终题解**；卡壳时每次只准多点开一层！

> [!question]- 展开查看 Level 1：破冰自问诊断（不剧透具体技巧，先检查状态卡在哪里）
> 1. **第一刀怎么切？** 如果先写一段不管时间复杂度的暴力递归，当你决定好“第一个元素 / 最左或最右边界 / 最后一步动作”之后，剩下的残局还保持与原问题完全同构的结构吗？
> 2. **往回拼接时到底卡在缺什么信息？** 当你试着写出最朴素的“从第 $i$ 项开始的最优解”却发现方程写不下去时，拿出一张草稿纸圈出：*“我现在差的是前面/后面哪一个离散属性（比如起跳大小、上一步动作模式、或者剩余配额）没在状态里固定住？”*
> 3. **动作剥离方向与依赖顺序怎么看？** 题目的操作只能从序列**单侧**顺序推进，还是能同时啃掉**左右两端**（或必须在中间切开）？如果你把转移画成有向箭头，会不会出现“互相等待”的循环依赖？如果不止加权取最值（比如还要计数或两人轮流对抗），每个状态节点需要用什么合并运算？

> [!tip]- Level 2：核心 SRTBOT 建模骨架与常用升维/降维手法
> 1. **序列子问题三分法与“钉死约束/有限状态标签”骨架**：
>    - **单向剥离 $\implies \Theta(n)$ 前缀 `A[:i]` / 后缀 `A[i:]`**；若转移卡在“不知道上一个被选元素或上一步动作模式”，立刻采用 **约束起点（类比 LIS 钉死首元素 `x(i)`）** 或 **有限模式扩展** $x(i, \text{mode})$（如上升/下降、连续步数、动作类别）。只要 $\text{mode}$ 取值只有常数或极小个 $k$，总状态仍收敛在 $O(n)$ 或 $O(nk)$！
>    - **双向剥离或分段切分 $\implies \Theta(n^2)$ 区间 `A[i..j]`**：按区间长度 $L = j - i + 1$ 递增填表；若遇跳步或打包连续元素（类比 Bowling），在 `Relate` 中枚举有限个跨越步长跳转至 $i+1, i+2, \dots$。
> 2. **双序列/字符串匹配题的“动作对齐”骨架**：
>    - 处理两个序列 $(A, B)$ 的对应关系（匹配、错配惩罚、删除、插入、交错）时，子问题几乎必设二维前缀/后缀 `(i, j)`；把**首字符（或末字符）可能发生的所有合法配对动作**不重不漏地穷举成 2–4 个分支，分别接上 `(i+1, j+1)`、`(i+1, j)`、`(i, j+1)`。
> 3. **图/网格隐式 DAG 最值与稀疏求值骨架**：
>    - 若题目本质是一张严格单调或天然无环的状态图求最长/最短路（类似 `LC 329` 或 DAG DP），直接用 `@lru_cache`（或拓扑序迭代）；记得 **按出边/入边求和算复杂度**：若状态 $u$ 只枚举它真正的合法后继集合，总时间不是 `(状态数) × (最大分支数)`，而是严格的 $\Theta(\lvert V_{\text{sub}} \rvert + \lvert E_{\text{sub}} \rvert)$。

> [!success]- Level 3：正确性归纳证明与复杂度/边界防丢分核对清单
> 在合上 `Problem Session 8` 的草稿准备对拍答案前，按 MIT 6.006 的严谨评分标准逐条排查以下 5 个高频扣分点：
>
> 1. **Base Cases 与哨兵值（极容易丢边界分！）**：
>    - 空后缀 `i == n`（或双序列一方到达末尾 `i == |A|`）时返回值是 `0` 还是 `1`？如果允许“选完前面不一定要恰好停在末尾”或“某个子问题强制以 `i` 结尾/开头而题目要求强制合法”，非法状态是否准确设成了 `-inf`（求 max 时）或 `+inf`（求 min 时）？
>    - 对照检查 **Original Problem**：原问题的答案到底是 `dp[0]`，还是像 LIS 那样必须对全部合法起点/状态取 `max` 或 `min`（$\max_i dp(i)$ / $\max_{\text{mode}} dp(0, \text{mode})$）？
> 2. **双向正确性论证（不要只说“显然满足最优子结构”）**：
>    - **可行性（下界/上界一侧）**：证明你递推式里取 $\min/\max$ 的每一个候选分支，都在原问题下对应一个**真实存在且不违反任何约束的合法方案**（不会出现元素重复使用或跨界违规）。
>    - **完备性（另一侧）**：取原问题任意最优解 $S^*$，按最外层决策分类讨论，证明 $S^*$ 的结构必然精准落入你的某一个转移分支中，从而保证不会漏掉真最优解。
> 3. **无环拓扑序验证**：
>    - 显式指明哪一个参数在每次递推调用中**严格单调变化**（例如 `i` 严格增大、`i+j` 严格增大、区间长度 `j-i` 严格减小）；确保没有任何自环转移（如 `dp[i]` 依赖 `dp[i]` 自身）。
> 4. **Parent Pointers 重构方案核对**：
>    - 若题目问“输出最优选择序列”，确认你在表中存了 `choice[state]` 或 `parent[state]`，并检查还原循环在到达 Base case 时能否正常终止，不会死循环或漏掉最后一个双打/配对元素。
> 5. **时间与空间复杂度精确结算**：
>    - 区分“子问题总数 $\times$ 单个最大工作量”与“按实际图边数累加的紧致界 $\sum_s \text{work}(s)$”；标出空间复杂度（若未用滚动数组则坦诚写 $\Theta(\#\text{subproblems})$，且注意带有方案重构时表空间一般不能压缩为 $O(1)$）。

---

> **下周衔接（Week 10）**：本周的 LIS 钉死起点与股票多维状态已经让人尝到“给子问题增加限制条件”的甜头；[[MIT6006-05-Week10-动态规划下与Floyd-Warshall|05_week10_L17_dp_part3.md]] 将在 **Lecture 17** 中把 **子问题扩展（Subproblem Expansion）** 升华为系统方法论，攻克 $O(\lvert V \rvert^3)$ 原地优化的 **Floyd-Warshall 全源最短路**、应对负数的双极值 **算术加括号区间 DP** 以及 **钢琴指法扩展**。
