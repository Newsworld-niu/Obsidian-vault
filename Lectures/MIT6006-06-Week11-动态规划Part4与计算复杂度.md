---
categories:
  - "[[Lectures]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
order: 6
chapter: "Week 11 (L18–L19)"
topics:
  - "[[Dynamic Programming]]"
  - "[[Computational Complexity]]"
status: learning
created: 2026-11-22
updated: 2026-11-22
last_reviewed:
---

# 06｜Week 11：动态规划 Part 4（数值子问题与伪多项式时间）与计算复杂度理论（L18–L19）

> **OCW 周次**：MIT 6.006 Spring 2020 Week 11  
> **覆盖讲次**：Lecture 18 & Recitation 18（Dynamic Programming, Part 4: Rods, Subset Sum, Pseudopolynomial `[QR 高频重点]`）+ Lecture 19 & Recitation 19（Complexity `[完整掌握/进阶选修]`）  
> **本周隔离区练习**：`Problem Session 9` & `Problem Set 8`（仅置于文末 Part 4 的 `> [!WARNING]` 隔离区与三级 Obsidian 折叠 Callout（`[!question]-` / `[!tip]-` / `[!success]-`）中；**Part 1–3 保持 100% 防剧透**）  
> **配套导航链接**：
> - 全套 Week 6+ 笔记总目录与资源指南：[[MIT6006-00-学习导航与官方资源指南|00_README_roadmap_and_resources.md]]
> - 上一周笔记（L17 DP Part 3：Floyd-Warshall 与区间 DP）：[[MIT6006-05-Week10-动态规划下与Floyd-Warshall|05_week10_L17_dp_part3.md]]
> - 阶段一执行打卡与 LeetCode 清单：[phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md)（对齐第 6 周 L18 与模块 E `416` 分割等和子集 / `494` 目标和；按完整掌握标准补全 L19 复杂度理论）

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 写出 0-1 背包与完全背包在一维空间压缩时内层容量循环各自的方向要求，构造一个不超过 2 个元素的最小反例演示方向写反如何破坏语义，并用输入编码比特长度辨析为什么 Rod Cutting 的 $\Theta(L^2)$ 是真多项式时间而 Subset Sum 的 $\Theta(nT)$ 只是伪多项式时间 → [[#1. Rod Cutting（切钢条：数值长度本身就是唯一状态）]]、[[#4. 输入规模 vs 数值大小：伪多项式时间（Pseudopolynomial Time）]]、[[#3.1 高危易错坑与反例清单（5 条）]]
> 2. 不看笔记区分 $P$、$NP$、$NP$-Hard 与 $NP$-Complete 四个概念（说明 $NP$ 不是“非多项式”，并举出一个 $NP$-Hard 但非 $NP$-Complete 的经典问题）；写出多项式归约 $A \le_p B$ 的严格定义、证明新问题 $B$ 为 $NP$-Complete 时归约箭头应指向哪端，以及遗漏反向证明会造成什么漏洞 → [[#2. 五大核心复杂度类与层级谱系：$P \subseteq NP \subseteq EXP \subsetneq R \subsetneq \text{All Problems}$]]、[[#3. 多项式时间归约（$A \le_p B$）：严格定义与头号方向铁律]]
> 3. 脱稿复述从 `3-SAT` 到 `Subset Sum` 的多项式归约核心构造（数位设计、如何彻底杜绝加法进位串扰以及双向正确性要点），并彻底解释为什么“存在 $O(nT)$ DP 算法”与“`Subset Sum` 是 $NP$-Complete”之间毫无矛盾 → [[#3.2 一屏速查表（L18–L19 核心算法与复杂度判别总表）]]、[[#3.3 合书脱稿自检题（5 题，先独立纸推再点开核对）]]

---

## Part 1：本周知识地图与前置依赖

### 1.1 前置依赖回顾

在进入数值型 DP 与计算复杂度理论前，先确认以下三条前序核心支柱已经就位：

1. **SRTBOT 六步设计框架（L15–L16）**：任何动态规划都必须清晰写出 `S`（Subproblems 子问题语义与参数域）、`R`（Relate 状态转移方程与全部决策分支）、`T`（Topological order 无环拓扑计算顺序）、`B`（Base cases 边界值）、`O`（Original problem 原问题读出方式）与 `T`（Time/Space 复杂度），并能用 **Parent Pointers** 回溯具体构造方案。
2. **子问题扩展（Subproblem Expansion，L16–L17）**：当仅靠下标后缀 `A[i:]` 无法形成无后效性转移（即出现信息缺失或环状依赖）时，需要在子问题签名中**追加约束参数**（例如 L17 中的中间顶点前缀 $k$ 或钢琴手指 $f$）。L18 把“目标数值 / 剩余容量 $t$”作为新参数送入状态空间。
3. **Word-RAM 模型与 Counting / Radix Sort 伏笔（L5）**：在 MIT 6.006 的 $w$-bit Word-RAM 计算模型中，单个机器字可存 $w$ 比特整数（假设 $w \ge \log_2 n$），字内加减乘除与随机访存记为 $O(1)$ 步。早在 L5 学 Counting Sort（$O(n + u)$）和 Radix Sort（$O(n \log_n u)$）时就已埋下关键伏笔：如果键的值域上界 $u$ 远大于元素个数 $n$（例如 $u = 2^n$），看似“线性”的 $O(n + u)$ 实际上对输入比特数是指数级。L18–L19 将把这一洞见严格提升为**伪多项式时间**与 **$P$ vs $NP$** 的核心分野。

### 1.2 本周逻辑脉络图

```mermaid
flowchart TD
    Pre["前置地基: SRTBOT框架 / 子问题扩展 / L5 Word-RAM与Counting Sort"] --> L18["L18 DP Part 4: 数值参数进入状态空间"]
    L18 --> Rod["Rod Cutting 切钢条: 长度l即状态 / 无界复用 / O(L^2)"]
    L18 --> Sub["Subset Sum & 0-1 Knapsack: 物品只能用一次 / 增维 x(i, t) / O(nT)"]
    Sub --> Loop["1D空间压缩方向证明: 0-1背包逆序t vs 完全背包正序t"]
    Loop --> LC["LeetCode 映射: 416分割等和子集 & 494目标和"]
    Sub --> Size["输入比特长度 b = Theta(n log T) vs 数值大小 T"]
    Size --> Pseudo["伪多项式时间 O(nT) = O(n * 2^(log T)): 对比特长度是指数级"]
    Pseudo --> L19["L19 复杂度理论: 判定问题(YES/NO) vs 优化问题(二分等价)"]
    L19 --> Hierarchy["复杂度谱系: P subset NP subset EXP subsetneq R subsetneq All"]
    L19 --> Red["多项式归约 A <=_p B: 多项式构造 + 完备性与可靠性双向等价"]
    Red --> Trap["方向铁律: 证B难必从已知NP-Hard问题A归约到B (A <=_p B)"]
    Red --> Chain["基础归约链: Partition <=_p Subset Sum <=_p 0-1 Knapsack"]
    Red --> SAT["L19巅峰归约: 3-SAT <=_p Subset Sum (十进制无进位构造)"]
    SAT --> Paradox["悖论彻底消解: 归约产出指数级T, 故O(nT)伪多项式DP不推翻P != NP"]
    Pseudo -.->|"为何同一问题既可DP又难解?"| Paradox
```

### 1.3 本周要回答的 5 个核心问题

1. 为什么 **Rod Cutting（切钢条）** 仅需一维状态 $x(\ell)$ 就能在 $O(L^2)$ 解决，而 **Subset Sum / 0-1 Knapsack** 却必须增维引入下标 $i$ 写成 $x(i, t)$？
2. 把 0-1 背包的二维表压缩为一维数组 `dp[t]` 时，为什么内层容量**必须逆序遍历**，而完全背包**必须正序遍历**？如何构造最小反例当场抓出循环方向错误？
3. **Counting Sort** $O(n+u)$ 与 **Subset Sum** $O(nT)$ 为什么被称为**伪多项式时间（Pseudopolynomial）** 而非真正的多项式时间？它和**强多项式**、**弱多项式**究竟有何本质差异？
4. 为什么 $NP$ **绝不等于“非多项式（Non-Polynomial）”**？如何用“多项式时间验证器”严格刻画 $NP$，并解释为何证明新问题 $B$ 是 $NP$-Hard 时方向绝不能写成 $B \le_p A$？
5. 既然 `Subset Sum` 存在 $O(nT)$ 动态规划算法，L19 又证明 `3-SAT` $\le_p$ `Subset Sum` 说明它是 $NP$-Complete，为什么这**并不会**推出 $P = NP$？

---

## Part 2：Lecture & Recitation 核心概念、零跳步证明与 Python 实现

> **防剧透声明**：Part 2 仅覆盖 Lecture 18–19 与 Recitation 18–19 的标准教学内容，以及 `phase1_checklist.md` 中指定的 LeetCode `416`、`494`；**绝不剧透** `Problem Session 9` 与 `Problem Set 8` 的具体习题。

---

### 2.1 `[QR 高频重点]` L18 & R18 数值型子问题与伪多项式时间（Rods、Subset Sum、0-1 Knapsack）

#### 1. Rod Cutting（切钢条：数值长度本身就是唯一状态）

- **问题定义**：给定一根整数总长为 $L \in \mathbb{Z}^+$ 的钢条，以及每种整数长度 $p \in \{1, 2, \dots, L\}$ 对应的市场售价 $v(p) \ge 0$（设 $v(0)=0$，允许同一种长度切出多次，切割本身无成本）。求一组正整数切分 $\ell_1 + \ell_2 + \dots + \ell_k = L$，使总售价 $\sum_{j=1}^k v(\ell_j)$ 最大。
- **暴力搜索瓶颈**：钢条共有 $L - 1$ 个整数刻度，每个刻度独立选择“切”或“不切”，共有 $2^{L-1}$ 种切法，暴力枚举耗时 $\Omega(2^L)$。
- **SRTBOT 严格设计**：
  - **S (Subproblems)**：$x(\ell)$ = 切分长度为 $\ell$ 的钢条可获得的最大总收益，其中 $\ell \in \{0, 1, \dots, L\}$（共 $L+1$ 个子问题）。
  - **R (Relation)**：当 $\ell \ge 1$ 时，考虑切下来的**第一段**长度 $p \in \{1, 2, \dots, \ell\}$（注意：允许 $p = \ell$，表示整根不切）。第一段换取收益 $v(p)$，剩余长度 $\ell - p$ 可以**不受任何历史限制地**继续最优切分：
    $$x(\ell) = \max_{1 \le p \le \ell} \big\{ v(p) + x(\ell - p) \big\}$$
  - **T (Topological order)**：由于 $p \ge 1$，始终满足 $\ell - p \le \ell - 1 < \ell$，子问题严格指向更小长度，拓扑序为 $\ell = 0, 1, \dots, L$（无环 DAG）。
  - **B (Base cases)**：$x(0) = 0$。
  - **O (Original problem)**：$x(L)$（同时维护 `first_cut[l]` 记录最优第一刀长度 $p^*$，即可 $O(L)$ 回溯出完整切分方案）。
  - **T (Time & Space)**：外层枚举 $\ell \in \{1, \dots, L\}$，内层枚举 $p \in \{1, \dots, \ell\}$，总操作次数为 $\sum_{\ell=1}^L \ell = \frac{L(L+1)}{2} = \Theta(L^2)$；空间复杂度 $\Theta(L)$。

- **零跳步正确性证明（强归纳法）**：
  - **归纳基**：$\ell = 0$ 时只有空切法，最大收益 $OPT(0) = 0 = x(0)$。
  - **归纳步**：固定 $\ell \ge 1$，假设对一切 $0 \le \ell' < \ell$ 都有 $x(\ell') = OPT(\ell')$。
    1. *证明 $x(\ell) \le OPT(\ell)$（可行性下界）*：设使转移式取最大值的第一刀为 $p^* \in \{1, \dots, \ell\}$。由归纳假设存在总长 $\ell - p^*$ 的合法切分获得收益 $x(\ell - p^*)$，把长度 $p^*$ 拼接上去即构成总长 $\ell$ 的合法切分，其总收益等于 $v(p^*) + x(\ell - p^*) = x(\ell)$，故最优解不会小于它，即 $x(\ell) \le OPT(\ell)$。
    2. *证明 $OPT(\ell) \le x(\ell)$（最优性上界）*：任取长度 $\ell$ 的某个最优切分 $(\ell_1, \ell_2, \dots, \ell_k)$。因 $\ell \ge 1$，必有 $k \ge 1$ 且第一段长度 $p = \ell_1 \in \{1, \dots, \ell\}$。后 $k-1$ 段之和为 $\ell - p$，它们构成了总长 $\ell - p$ 的一个合法切分，故其总收益必不超过 $OPT(\ell - p) = x(\ell - p)$。于是：
       $$OPT(\ell) = v(p) + \sum_{j=2}^k v(\ell_j) \le v(p) + x(\ell - p) \le \max_{1 \le q \le \ell} \{v(q) + x(\ell - q)\} = x(\ell)$$
    结合两不等式得 $x(\ell) = OPT(\ell)$。证毕！

- **与完全背包（Unbounded Knapsack）的深层对比**：
  - 在切钢条中，每一种长度 $p$ 都可以**无限次使用**，所以切掉 $p$ 之后剩下的长度 $\ell - p$ 依然面对完全相同的可选长度全集，状态无需记忆“切过哪些长度”。如果只允许切 $m$ 种指定模具长度 $\{w_0, \dots, w_{m-1}\}$ 且仍可无限重复使用，只需把 $p \in \{1, \dots, \ell\}$ 缩小为 $w_j \le \ell$，复杂度就变为 $\Theta(m L)$——这正是**完全背包（Unbounded Knapsack）** 的标准形式。
  - **输入规模特别提醒**：在标准 Rod Cutting 问题中，输入**已经把长度为 $L$ 的完整价格表 $[v(1), \dots, v(L)]$ 全部给了出来**，也就是说输入本身就已经包含 $L$ 个数字，规模至少为 $\Omega(L)$！因此 $\Theta(L^2)$ 对输入规模而言是**真正的多项式时间**。切莫把它与下面目标数值 $T$ 仅占 $\log_2 T$ 比特的 Subset Sum 混淆！

---

#### 2. Subset Sum 与 0-1 Knapsack（有限次选择迫使状态增维）

- **Subset Sum 问题定义**：给定 $n$ 个正整数 $A = [a_0, a_1, \dots, a_{n-1}]$（$a_i \in \mathbb{Z}^+$）与目标非负整数 $T \in \mathbb{Z}_{\ge 0}$。判定是否存在下标子集 $S \subseteq \{0, 1, \dots, n-1\}$，使得 $\sum_{i \in S} a_i = T$。
- **为什么一维状态 $x(t)$ 彻底失效？** 如果模仿切钢条只设一维 $x(t)$ 表示“能否凑出和 $t$”，当 $A = [3]$ 且 $T = 6$ 时，$x(3) = \text{True}$ 会让 $x(6)$ 误以为可以再拿一次 `3` 而凑出 $6$。因为每个元素**最多使用 1 次**，剩余可支配的物品集合会随决策缩水，必须把**物品后缀起始下标** $i$ 扩充进子问题。

- **Subset Sum 的 SRTBOT 严格建模（MIT 6.006 后缀范式）**：
  - **S (Subproblems)**：$x(i, t) \in \{\text{True}, \text{False}\}$ 表示“能否从后缀 `A[i:]`（即索引 $\{i, i+1, \dots, n-1\}$）中选出一个子集，使其元素和**恰好等于** $t$”，其中 $0 \le i \le n$，$0 \le t \le T$。总子问题数为 $(n+1)(T+1)$。
  - **R (Relation)**：考察元素 $a_i$（$0 \le i < n$），只有两种互斥选择——**不选** $a_i$（剩余目标仍为 $t$），或 **选** $a_i$（剩余目标变为 $t - a_i$）。因剩余元素全为正整数，任何子集和必定 $\ge 0$，故仅当 $a_i \le t$ 时才可能选 $a_i$：
    $$x(i, t) = \begin{cases} x(i+1, t) \;\lor\; x(i+1, t - a_i), & \text{若 } a_i \le t \\ x(i+1, t), & \text{若 } a_i > t \end{cases}$$
  - **T (Topological order)**：$x(i, t)$ 只依赖行号更大的 $i+1$ 行，故外层按 $i = n, n-1, \dots, 0$ 递减（严格 DAG），内层 $t$ 按任意顺序遍历 $\{0, \dots, T\}$ 均可。
  - **B (Base cases)**：当 $i = n$（空后缀）时，只有空集和为 $0$：
    $$x(n, 0) = \text{True}; \qquad x(n, t) = \text{False} \quad (\forall 1 \le t \le T)$$
    （顺带可知对任意 $i$，均有 $x(i, 0) = \text{True}$。）
  - **O (Original problem)**：$x(0, T)$。若 $x(0, T) = \text{True}$，从 $(0, T)$ 开始沿着 `dp[i+1][t]` 是否为 `False`（若是，说明必须选 $a_i$ 并跳转 $(i+1, t - a_i)$，否则可跳转 $(i+1, t)$）即可在 $O(n)$ 时间还原具体子集。
  - **T (Time & Space)**：每个子问题转移仅查至多 2 个单元，耗时 $O(1)$，故总时间为 $\Theta(nT)$，二维表空间 $\Theta(nT)$（若不还原方案可压缩至 $\Theta(T)$ 空间）。

- **零跳步归纳证明**：对后缀长度 $k = n - i \in \{0, 1, \dots, n\}$ 做数学归纳：
  - *归纳基*（$k=0$ 即 $i=n$）：空后缀的唯一子集是 $\emptyset$，和为 $0$，与 $x(n, 0)=\text{True}$ 及 $x(n, t>0)=\text{False}$ 吻合。
  - *归纳步*：假设第 $i+1$ 行的 $x(i+1, t')$ 对一切 $0 \le t' \le T$ 正确。对于第 $i$ 行和任意 $0 \le t \le T$，后缀 `A[i:]` 中存在和为 $t$ 的子集 $S$，当且仅当以下两互斥情形至少成立其一：
    1. $i \notin S$：此时 $S$ 就是 `A[i+1:]` 的一个和为 $t$ 的子集，由归纳假设等价于 $x(i+1, t) = \text{True}$；
    2. $i \in S$：令 $S' = S \setminus \{i\} \subseteq \{i+1, \dots, n-1\}$，则 $\sum_{j \in S'} a_j = t - a_i$。由于所有 $a_j > 0$，必有 $t - a_i \ge 0$（即 $a_i \le t$），在此前提下由归纳假设等价于 $x(i+1, t - a_i) = \text{True}$。
    于是 $x(i, t)$ 的分段逻辑析取式精确等价于存在性判定。证毕！

- **推广至 0-1 Knapsack（0-1 背包）**：
  - 给定 $n$ 件物品，第 $i$ 件拥有整数体积 $s_i \in \mathbb{Z}^+$ 和价值 $v_i \in \mathbb{R}_{\ge 0}$，背包容量 $S \in \mathbb{Z}^+$。
  - **SRTBOT 差异要点**：将子问题 $x(i, s)$ 改为“从后缀 `items[i:]` 中选出总重量**不超过** $s$（$\le s$）的最大总价值”；转移变为 $x(i, s) = \max\big\{x(i+1, s),\; v_i + x(i+1, s - s_i)\text{ (if } s_i \le s\text{)}\big\}$；边界对一切 $0 \le s \le S$ 均有 $x(n, s) = 0$；最终答案 $x(0, S)$，时间复杂度 $\Theta(nS)$。

---

#### 3. 1D 空间压缩的循环方向严密证明（为什么 0-1 逆序而完全背包正序）

把二维表压缩成一维滚动数组 `dp[0..T]` 时（记当前外层处理第 $i$ 个物品 $a = a_i$，更新前数组处于状态 $dp_{\text{old}}$，更新后得到 $dp_{\text{new}}$），0-1 背包转移方程要求读取**上一轮**尚未包含当前物品的值：
$$dp_{\text{new}}[t] = dp_{\text{old}}[t] \;\lor\; dp_{\text{old}}[t - a] \qquad (t \ge a)$$

- **定理（逆序遍历的循环不变量）**：若内层循环按 **`t = T, T-1, ..., a` 从大到小**执行 `dp[t] = dp[t] or dp[t - a]`，则在计算下标 $t$ 的瞬间，数组下标 $\{0, 1, \dots, t\}$ 中存的全是 $dp_{\text{old}}$，而下标 $\{t+1, \dots, T\}$ 中存的是 $dp_{\text{new}}$。
  - **证明**：对迭代步做归纳。开始时所有下标均是 $dp_{\text{old}}$，显然成立。假设在访问 $t$ 之前不变量成立：由于 $a > 0$（正整数元素），必有 $t - a < t$，因此此刻数组在 $t$ 和 $t - a$ 两个位置上读取到的**必定都是上一轮的旧值 $dp_{\text{old}}[t]$ 与** $dp_{\text{old}}[t - a]$！赋完新值后，$t$ 成为 $dp_{\text{new}}$，而 $\{0, \dots, t-1\}$ 仍保持为 $dp_{\text{old}}$，不变量得以维持到循环结束。证毕！
- **为什么内层正序遍历会悄然退化成完全背包？**
  - 若把内层改成 **`t = a, a+1, ..., T` 从小到大**更新 `dp[t] = dp[t] or dp[t - a]`，则当访问到 $t$ 时，由于 $t - a < t$ **在本轮内已经被写成了新值** $dp_{\text{new}}[t - a]$，实际执行的是：
    $$dp_{\text{new}}[t] = dp_{\text{old}}[t] \;\lor\; dp_{\text{new}}[t - a]$$
    这意味着状态 $t - a$ 中可能**已经选过当前物品至少一次**，此时再叠加一件当前物品相当于允许同一件物品选 $0, 1, 2, \dots$ 无限次——这恰好是**完全背包（Unbounded Knapsack）** 的状态转移方程！
- **最小 2 物品手算追踪（`A = [3, 4]`, `T = 6`）**：
  - 真实 0-1 子集和只有 $\emptyset \to 0,\ \{3\}\to 3,\ \{4\}\to 4,\ \{3,4\}\to 7$，故答案应为 `False`。
  - 初始 `dp = [T, F, F, F, F, F, F]`，处理第一个元素 `a = 3`：
    - **正确（逆序 `t = 6 -> 3`）**：`t=6` 查 `dp[3]=F` 维持 `F`；`t=5,4` 保持 `F`；最后 `t=3` 查 `dp[0]=T` 把 `dp[3]` 改为 `T`。轮末得 `[T, F, F, T, F, F, F]`（仅含 `0, 3`）。继续处理 `a=4` 得 `0, 3, 4`，`dp[6] = False`。
    - **错误（正序 `t = 3 -> 6`）**：`t=3` 立刻把 `dp[3]` 改写为 `T`；随后到 **`t=6`** 时，读到刚刚被改写过的 **`dp[6-3] = dp[3] = True`**，于是错误地把 **`dp[6]` 改成 `True`**——相当于偷偷拿了两次元素 `3` 凑成 `3 + 3 = 6`！

---

#### 4. 输入规模 vs 数值大小：伪多项式时间（Pseudopolynomial Time）

在算法分析中，“复杂度是多少”必须相对于**输入编码的比特长度（Input Size $b$）** 来衡量，而不是随手挑一个字母当多项式底数！

- **输入比特长度**：对于 Subset Sum 实例 $(A, T)$（先丢弃所有 $> T$ 的元素，每个数至多有 $\lfloor \log_2 T \rfloor + 1$ 个二进制位），编码这 $n+1$ 个整数需要的总比特数是：
  $$b = \Theta(n \log_2 T)$$
  （在 Word-RAM 模型中，机器字长 $w \ge \log_2 T$ 使得单字加法耗时 $O(1)$，但输入占用的真实信息比特数依然包含 $\log_2 T$ 因子。）
- **为什么 $O(nT)$ 是伪多项式时间？** 把 $T$ 改写成比特长度 $k = \log_2 T$ 的函数：
  $$O(n T) = O\big(n \cdot 2^{\log_2 T}\big) = O(n \cdot 2^k)$$
  随着数字本身二进制位数 $k$ 的增加，运行时间呈**指数级增长**！这类时间复杂度是“输入**数值大小（magnitude）** 的多项式，却对输入**比特长度（bit-length）** 呈指数级”的算法，就叫做**伪多项式时间（Pseudopolynomial Time）算法**。

下表清晰区分算法复杂度中的三大概念（注意：**强多项式 $\subsetneq$ 弱多项式 $\subsetneq$ 伪多项式**）：

| 复杂度类型 | 运行时间上界定义（输入 $n$ 个数，数值上界 $T$） | 对数值比特位数 $\log_2 T$ 的依赖 | 典型代表算法 |
| :--- | :--- | :--- | :--- |
| **强多项式（Strongly Polynomial）** | 算术操作数仅为 $O(\text{poly}(n))$，且中间数值位长保持在输入比特长度的多项式内 | **完全独立于** $\log_2 T$（仅每次算术操作耗时受字长影响） | Merge Sort $O(n \log n)$、Dijkstra、Floyd-Warshall $O(\lvert V \rvert^3)$、Rod Cutting（当输入给定全长 $L$ 价格表时输入尺寸 $\Omega(L)$，故 $O(L^2)$ 为多项式） |
| **弱多项式（Weakly Polynomial）** | $O(\text{poly}(n, \log_2 T))$ | **多项式依赖** $\log_2 T$ | 欧几里得算法 $\gcd(a,b)$ 耗时 $O(\log(\min(a,b)))$、整数二分查找 $O(\log T)$、线性规划内点法 |
| **伪多项式（Pseudopolynomial）** | $O(\text{poly}(n, T)) = O(\text{poly}(n, 2^{\log_2 T}))$ | **指数级依赖** $\log_2 T$ | L5 Counting Sort $O(n+u)$、试除法判素数 $O(\sqrt{N})$、Subset Sum $O(nT)$、0-1 Knapsack $O(nS)$ |

> **一句话判断法**：如果把输入里所有整数同时乘以 $2^{100}$（即在二进制末尾多添 100 个 `0`，文件大小仅仅增加区区十几个字节），强/弱多项式算法几乎不变慢，而**伪多项式算法的运行时间会暴增 $2^{100}$ 倍**！

---

#### 5. Clean Python 3 模板与 LeetCode `416` / `494` 实战

```python
def rod_cutting(values: list[int]) -> tuple[int, list[int]]:
    """
    Rod Cutting: values[p] is the price of a rod of length p (values[0] = 0).
    Time: O(L^2), Space: O(L). Returns (max_revenue, optimal_cuts).
    """
    L = len(values) - 1
    dp = [0] * (L + 1)
    first_cut = [0] * (L + 1)
    for length in range(1, L + 1):
        best_val, best_p = -1, 0
        for p in range(1, length + 1):
            cand = values[p] + dp[length - p]
            if cand > best_val:
                best_val, best_p = cand, p
        dp[length] = best_val
        first_cut[length] = best_p

    cuts = []
    rem = L
    while rem > 0:
        cuts.append(first_cut[rem])
        rem -= first_cut[rem]
    return dp[L], cuts


def subset_sum_2d(A: list[int], T: int) -> tuple[bool, list[int]]:
    """
    Subset Sum with full 2D DP table and subset reconstruction.
    Time: O(nT), Space: O(nT). Assumes A contains positive integers, T >= 0.
    """
    n = len(A)
    dp = [[False] * (T + 1) for _ in range(n + 1)]
    dp[n][0] = True
    for i in range(n - 1, -1, -1):
        a = A[i]
        for t in range(T + 1):
            dp[i][t] = dp[i + 1][t] or (a <= t and dp[i + 1][t - a])

    if not dp[0][T]:
        return False, []
    chosen = []
    t = T
    for i in range(n):
        if not dp[i + 1][t]:  # Must include A[i]
            chosen.append(A[i])
            t -= A[i]
    return True, chosen


def knapsack_01_1d(sizes: list[int], values: list[int], capacity: int) -> int:
    """
    0-1 Knapsack with 1D space compression (MUST iterate capacity backwards).
    Time: O(n * capacity), Space: O(capacity).
    """
    dp = [0] * (capacity + 1)
    for s, v in zip(sizes, values):
        for c in range(capacity, s - 1, -1):
            dp[c] = max(dp[c], dp[c - s] + v)
    return dp[capacity]
```

**LeetCode 实战映射（对齐 [phase1_checklist.md](file:///Users/news/RoadMap/phase1_checklist.md) 第 6 周 & 模块 E）**：

1. **LeetCode `416` 分割等和子集（Partition Equal Subset Sum）**
   - **题干**：给定只含正整数的非空数组 `nums`，判断是否可以将其分割成两个元素和相等的子集。
   - **建模转化**：设数组总和 $S = \sum \text{nums}[i]$。如果 $S$ 为奇数，两个整数子集和不可能相等，直接返回 `False`；如果 $S$ 为偶数，只要能选出一个子集使得其和为 $T = S / 2$，剩下的补集和必然自动等于 $S - S/2 = S/2$。直接套用逆序一维 Subset Sum！
   - **复杂度**：$O(n \cdot S)$ 时间（伪多项式，因题面限制 $n \le 200,\ \text{nums}[i] \le 100$ 故 $S/2 \le 10000$ 可轻松通过），$O(S)$ 空间。

2. **LeetCode `494` 目标和（Target Sum）**
   - **题干**：给定非负整数数组 `nums` 与整数 `target`，在每个数字前添 `+` 或 `-` 号，求使得表达式结果恰好等于 `target` 的不同添加方案数。
   - **正负子集代数归约（零跳步推导）**：设添 `+` 号的元素组成子集和为 $P$，添 `-` 号的元素组成子集和为 $N$，全体元素和为 $S = \sum \text{nums}[i]$。于是：
     $$\begin{cases} P + N = S \\ P - N = \text{target} \end{cases} \implies 2P = S + \text{target} \implies P = \frac{S + \text{target}}{2}$$
   - **必须同时检查的两条合法性边界**：
     1. $\lvert \text{target} \rvert > S$：即使全添 `+` 或全添 `-` 也够不到 `target`，返回 `0`；
     2. $(S + \text{target}) \bmod 2 \ne 0$：$P$ 不是整数，不可能由整数元素凑出，返回 `0`。
   - **含 `0` 元素的关键细节**：本题输入可能包含 `0`（而 `+0` 与 `-0` 算两种不同符号方案！）。用 `dp[t]` 表示从已扫描元素中选出和为 $t$ 的方案数，初始化 `dp[0] = 1`，**坚持内层逆序 `range(P, x - 1, -1)` 执行 `dp[t] += dp[t - x]`**：当遇到 `x = 0` 时，逆序循环会把每个 `dp[t]` 执行 `dp[t] += dp[t - 0]` 即 `dp[t] *= 2`——正好精准刻画了“该 `0` 既可入正集（`+0`）也可入负集（`-0`），使和为 $t$ 的方案数翻倍”！

```python
def can_partition(nums: list[int]) -> bool:
    """LeetCode 416: Partition Equal Subset Sum. Time O(n * sum), Space O(sum)."""
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for x in nums:
        for t in range(target, x - 1, -1):
            if dp[t - x]:
                dp[t] = True
    return dp[target]


def find_target_sum_ways(nums: list[int], target: int) -> int:
    """LeetCode 494: Target Sum via Subset-Sum counting. Time O(n * P), Space O(P)."""
    total = sum(nums)
    if abs(target) > total or (total + target) % 2 == 1:
        return 0
    P = (total + target) // 2
    dp = [0] * (P + 1)
    dp[0] = 1
    for x in nums:
        # Backward loop remains exact even when x == 0 (doubles dp[t] for +0 / -0)
        for t in range(P, x - 1, -1):
            dp[t] += dp[t - x]
    return dp[P]
```

> [!TIP]
> **首读停步线（First-Read Checkpoint｜对齐 `phase1_checklist.md` 红线 2 与第 6 周进度）**  
> 如果你当前处于期末前**第一遍首读冲刺阶段**，只要完整吃透上方 **2.1（Rod Cutting、Subset Sum 与 0-1 背包逆序循环证明、伪多项式时间本质，以及 LeetCode `416` / `494` 独立敲通）**，并能合书完成文末 3.3 中标有 **`[L18 首读必做]` 的第 1–3 题**，就可以在这里安全停步，把精力留给校内期末考与 60 日股票数据排雷！  
> 下方 **2.2（L19 计算复杂度理论与多项式归约）** 与 3.3 的 **`[L19 进阶选修]` 第 4–5 题** 按“完整掌握”标准全展开，留待寒假或二刷进阶时系统攻克。

---

### 2.2 `[完整掌握/进阶选修]` L19 & R19 计算复杂度理论：P、NP、NP-Complete 与多项式归约

#### 1. 判定问题（Decision Problems）vs 优化问题（Optimization Problems）

- **判定问题的统一形式**：为了抛开“输出图还是输出整数还是输出路径”的表面差异，复杂度理论集中研究**输出只有 `YES` 或 `NO` 的判定问题**（等价于给定编码输入串 $x \in \{0, 1\}^*$，判定 $x \in L$ 是否成立）。
- **优化问题与判定问题的等价转化**：任意整数目标的优化问题（例如求最短/最长简单路径、0-1 背包最大价值）都可以附加一个阈值参数 $K$ 改写为判定问题（例如 `KNAPSACK-DEC(items, S, K)`：是否存在总重 $\le S$ 且总价值 $\ge K$ 的方案？）。
  - 如果优化问题能在多项式时间求解，判定问题只需算出最优值后与 $K$ 比大小，立刻也在多项式时间内解决；
  - 反过来，如果判定问题在 $P$ 中且目标上界 $K_{\max}$ 的比特长度是输入的 $\text{poly}(\lvert x \rvert)$，在 $[0, K_{\max}]$ 上对 $K$ 做**二分查找**仅需调用 $O(\log K_{\max}) = O(\text{poly}(\lvert x \rvert))$ 次判定器即可锁定精确最优值（甚至配合逐元素测试还原解）。因此**判定版若是 $NP$-Hard，优化版必定至少同样难**！

#### 2. 五大核心复杂度类与层级谱系：$P \subseteq NP \subseteq EXP \subsetneq R \subsetneq \text{All Problems}$

设输入实例的比特长度为 $n = \lvert x \rvert$。记住一条关键封闭性：**多项式的复合、和、积仍然是多项式**（若 $p_1(n) = n^a, p_2(n) = n^b$，则 $p_1(p_2(n)) = n^{ab}$ 仍是 $n$ 的多项式）。

1. **Class $R$（可判定问题 / Decidable / Recursive）与停机问题直觉**：
   - **定义**：存在一个在**所有**合法有限输入 $x$ 上都保证停机并输出正确 `YES / NO` 的算法。
   - **不可判定反例（Halting Problem $\notin R$）**：并非所有定义清晰的问题都能写程序求解！考虑 `HALT(P, x)`：给定一段程序代码 $P$ 和输入 $x$，判定 $P(x)$ 是否会在有限步内停机。用 Alan Turing 的自指反证法：假设存在总能停机并答对的算法 `Halt(P, x)`，构造恶作剧程序 `Paradox(P)`：调用 `Halt(P, P)`，若返回 `YES`（会停机）则故意进入 `while True: pass` 死循环；若返回 `NO`（不停机）则立刻 `return`。把 `Paradox` 自己的代码喂给自己运行 `Paradox(Paradox)`：它停机 $\iff$ `Halt(Paradox, Paradox)` 说不停机 $\iff$ 它不停机，直接矛盾！故 `HALT` $\notin R$，证明 $R \subsetneq \text{All Problems}$。
2. **Class $EXP$（指数时间 / Exponential Time）**：
   - 存在确定性算法在 $O(2^{n^c})$ 时间内判定（$c$ 为常数）。时间层次定理（Time Hierarchy Theorem）已经严格证明 $P \subsetneq EXP$（存在确定必须耗时指数级、绝无多项式解法的问题）。
3. **Class $P$（多项式时间 / Polynomial Time，“高效可解”）**：
   - 存在**确定性（Deterministic）** 算法 $A$ 与常数 $c \ge 0$，对任意输入 $x$ 都在 $O(\lvert x \rvert^c)$ 时间内停机，且 $x \in L \iff A(x) = \text{YES}$。代表问题：`Sorting`、`Shortest Path`（单源无负权环）、`MST`、`2-SAT`、`Rod Cutting`（全表输入）。
4. **Class $NP$（非确定性多项式时间 / Nondeterministic Polynomial Time，“高效可验证”）**：
   - **第一警钟**：$NP$ **绝对不是 “Non-Polynomial”！** $NP$ 是 **Nondeterministic Polynomial** 的缩写。比如排序和最短路都属于 $P$，因此**全都在 $NP$ 里**！
   - **基于验证器（Verifier）的严谨定义（MIT 6.006 核心标准）**：判定问题 $L \in NP$，当且仅当存在一个**确定性多项式时间验证器** $V(x, y)$ 及多项式 $p(\cdot)$，满足：
     - **多项式运行时间**：给定 $(x, y)$ 且 $\lvert y \rvert \le p(\lvert x \rvert)$，$V(x, y)$ 在 $O(\lvert x \rvert^c)$ 时间内停机；
     - **完备性（Completeness）**：若 $x \in L$（`YES` 实例），则**存在**长度 $\lvert y \rvert \le p(\lvert x \rvert)$ 的**凭证（Certificate / Witness）** $y$，使得 $V(x, y) = \text{YES}$；
     - **可靠性（Soundness）**：若 $x \notin L$（`NO` 实例），则对**任意**长度 $\lvert y \rvert \le p(\lvert x \rvert)$ 的凭证 $y$，必有 $V(x, y) = \text{NO}$（绝对不能让伪造凭证蒙混过关！）。
   - *直觉理解*：自己从零找出数独/哈密顿回路/子集和可能很难，但只要朋友把填好的答案/节点序列/选中下标（即凭证 $y$）拍在你桌上，你能在多项式时间内当场验算真伪！
   - **包含链证明（$P \subseteq NP \subseteq EXP$）**：
     - *$P \subseteq NP$*：若 $L \in P$，有快速求解器 $A(x)$。构造验证器 $V(x, y)$ 直接忽略 $y$、自己跑一遍 $A(x)$ 并输出其结果，耗时 $O(\lvert x \rvert^c)$，完备性与可靠性自明。
     - *$NP \subseteq EXP$*：若 $L \in NP$，凭证长至多 $p(n) = O(n^k)$。确定性算法只需暴力枚举全部 $2^{p(n)+1}-1$ 个长度不超过 $p(n)$ 的二进串 $y$，逐个输入 $V(x, y)$ 测试，若有任一返回 `YES` 则输出 `YES`，全不过则输出 `NO`。总耗时 $O(2^{p(n)} \cdot \text{poly}(n)) = O(2^{n^{k+1}}) \in EXP$。
     - **世纪悬案**：至今不知道 $P = NP$ 还是 $P \ne NP$（仅知 $P \subseteq NP \subseteq EXP$ 且两头 $P \ne EXP$，所以至少有一个真包含，主流学界普遍认为 $P \ne NP$）。
5. **Class $NP$-Hard 与 Class $NP$-Complete（$NPC$）**：
   - $B$ **是 $NP$-Hard（$NP$ 难）**：对**所有** $L \in NP$，都有 $L \le_p B$（即 $B$ 至少和整个 $NP$ 里最难的问题一样难；**注意 $NP$-Hard 不要求** $B \in NP$，例如停机问题 `HALT` 也是 $NP$-Hard！）。
   - $B$ **是 $NP$-Complete（$NP$ 完全）**：必须**同时满足以下两个条件**：
     1. **$B \in NP$**（别忘了先证明它存在短凭证和多项式时间验证器！）；
     2. $B$ **是 $NP$-Hard**（即 $\forall L \in NP,\ L \le_p B$）。
   - **Cook–Levin 定理的历史作用**：若每次都要逐一将所有 $NP$ 问题归约到 $B$，工作根本无法完成。Cook（1971）与 Levin（1973）直接从通用图灵机计算表出发，证明了布尔可满足性问题 **`SAT`（及随后的 `3-SAT`）是 $NP$-Complete**。此后只要借助**归约传递性**，选定一个已知的 $NP$-Complete 问题 $A$（如 `3-SAT`）证明 $A \le_p B$，立刻推出对一切 $L \in NP$ 均有 $L \le_p A \le_p B$，从而一次性证明 $B$ 是 $NP$-Hard！

```python
def verify_subset_sum(A: list[int], T: int, cert_indices: list[int]) -> bool:
    """
    Polynomial-time verifier V(x, y) demonstrating Subset Sum is in NP.
    Certificate y = cert_indices (subset of distinct valid indices into A).
    """
    if len(set(cert_indices)) != len(cert_indices):  # No duplicate reuse
        return False
    if any(idx < 0 or idx >= len(A) for idx in cert_indices):
        return False
    return sum(A[idx] for idx in cert_indices) == T
```

---

#### 3. 多项式时间归约（$A \le_p B$）：严格定义与头号方向铁律

- **形式化定义（Karp Many-One Reduction）**：称判定问题 $A$ **多项式时间归约**到判定问题 $B$，记作 **$A \le_p B$**，如果存在一个确定性函数 $f$ 满足：
  1. **多项式时间可计算**：对任何 $A$ 的输入实例 $x$，算法能在 $O(\lvert x \rvert^c)$ 时间内计算并输出 $B$ 的实例 $f(x)$（这也自动意味着 $\lvert f(x) \rvert = O(\lvert x \rvert^c)$）；
  2. **双向真值等价（If and Only If）**：
     $$x \in A \iff f(x) \in B$$
     即：$x$ **是 $A$ 的 `YES` 实例 $\iff f(x)$ 是 $B$ 的 `YES` 实例**。
- **缺一不可的双向证明规范**：
  - **正向（Completeness / 完备性）**：假设 $x$ 是 $A$ 的 `YES` 实例 $\implies$ 构造性证明 $f(x)$ 也是 $B$ 的 `YES` 实例（把 $A$ 的解映射成 $B$ 的解）。
  - **反向（Soundness / 可靠性）**：假设 $f(x)$ 是 $B$ 的 `YES` 实例 $\implies$ 证明 $x$ 必定也是 $A$ 的 `YES` 实例（或者等价证明逆否命题：$x$ 是 `NO` $\implies f(x)$ 是 `NO`！通常从 $B$ 的解里把 $A$ 的解提取出来）。
- **传递性定理及证明**：若 $A \le_p B$（经由 $f$，耗时 $\le c_1 \lvert x \rvert^{k_1}$）且 $B \le_p C$（经由 $g$，耗时 $\le c_2 \lvert y \rvert^{k_2}$），则 $h(x) = g(f(x))$ 满足：
  - $f(x)$ 输出比特长 $\lvert f(x) \rvert \le c_1 \lvert x \rvert^{k_1} + \lvert x \rvert$，故 $g(f(x))$ 耗时 $O((\lvert x \rvert^{k_1})^{k_2}) = O(\lvert x \rvert^{k_1 k_2})$，总时间仍为 $\lvert x \rvert$ 的多项式；
  - $x \in A \iff f(x) \in B \iff g(f(x)) \in C$。因此 $A \le_p C$。
- **#1 头号方向陷阱（务必刻进本能！）**：
  - 读法口诀：**“$A \le_p B$ 读作：$A$ 不比 $B$ 更难（$A$ 的难度 $\le B$ 的难度）”**！
  - 因为只要 $B$ 有快速算法 `Solve_B`，我们就能用 `Solve_A(x) = Solve_B(f(x))` 快速解出 $A$（总耗时 $\text{poly}(\lvert x \rvert) + \text{poly}(\lvert f(x) \rvert) = \text{poly}(\lvert x \rvert)$）：
    - **若 $B \in P$，则** $A \in P$；
    - **取逆否命题：若 $A$ 是 $NP$-Hard，则 $B$ 必是 $NP$-Hard！**
  - 所以要证明**新问题 $B$ 很难（$NP$-Hard）**：必须选一个**已知 $NP$-Complete 问题** $A$，把 $A$ **归约到 $B$（$A \le_p B$）**——用你的新问题 $B$ 去“解决”老牌难题 $A$！
  - **绝对禁止写反**：若你辛辛苦苦写了 $B \le_p \text{3-SAT}$，你只是说明“能用 `3-SAT` 来解 $B$”，连小学数学的排序都能归约到 `3-SAT`，这**绝对证明不了 $B$ 是 $NP$-Hard**！

---

#### 4. 零跳步归约实战证明：`Partition <=_p Subset Sum <=_p 0-1 Knapsack` 与 `3-SAT <=_p Subset Sum`

##### 实战 A：两跳经典归约链 `Partition <=_p Subset Sum <=_p 0-1 Knapsack`

1. **证明 `Partition` $\le_p$ `Subset Sum`**：
   - *问题回顾*：`Partition` 给定正整数数组 $A = [a_0, \dots, a_{n-1}]$，总和 $S = \sum_{i=0}^{n-1} a_i$，问是否存在子集 $I$ 满足 $\sum_{i \in I} a_i = \sum_{j \notin I} a_j = S/2$。
   - *多项式构造 $f(A)$*：计算总和 $S$（$O(n \log(\max a_i))$ 多项式时间）。若 $S$ 为偶数，输出 Subset Sum 实例 $(A, T = S/2)$；若 $S$ 为奇数，输出固定的 `NO` 实例 `([2], 1)`。
   - *双向等价证明*：
     - **正向（`YES => YES`）**：若 $A$ 是 `Partition` 的 `YES` 实例，则两边子集和相等必推出总和 $S = 2 \sum_{i \in I} a_i$ 为偶数，故 $f(A) = (A, S/2)$，而子集 $I$ 的和恰好是 $S/2$，是 `Subset Sum` 的 `YES` 实例。
     - **反向（`f(A) is YES => A is YES`）**：若 $f(A)$ 是 `Subset Sum` 的 `YES` 实例，由于 `([2], 1)` 必为 `NO`，故 $S$ 必为偶数且存在 $I \subseteq \{0,\dots,n-1\}$ 满足 $\sum_{i \in I} a_i = S/2$。此时补集 $I^c$ 之和自动为 $S - S/2 = S/2 = \sum_{i \in I} a_i$，故 $A$ 是 `Partition` 的 `YES` 实例。证毕！

2. **证明 `Subset Sum` $\le_p$ `0-1 Knapsack (Decision)`**：
   - *先证成员性*：`0-1 Knapsack (Decision)` 给定容量 $W$、目标价值 $V$ 与物品 $(w_i, v_i)$，问是否存在子集 $I$ 使 $\sum_{i\in I} w_i \le W$ 且 $\sum_{i\in I} v_i \ge V$。用选定子集 $I$ 作凭证可多项式时间验算两个不等式，故 $\in NP$。
   - *多项式构造 $f(A, T)$*：对每个 $a_i \in A$，构造重量 $w_i = a_i$ 且价值 $v_i = a_i$ 的物品；设背包容量 $W = T$，目标价值下限 $V = T$。线性时间 $O(n \log T)$ 即可写完。
   - *双向等价证明*：
     - **正向（`YES => YES`）**：若存在 $I$ 使 $\sum_{i\in I} a_i = T$，则 $\sum_{i\in I} w_i = T \le W$ 且 $\sum_{i\in I} v_i = T \ge V$，故 $f(A, T)$ 是 `0-1 Knapsack` 的 `YES` 实例。
     - **反向（`f(A, T) is YES => YES`）**：若存在 $I$ 同时满足 $\sum_{i\in I} w_i \le T$ 与 $\sum_{i\in I} v_i \ge T$，由于对所有 $i$ 都有 $w_i = v_i = a_i$，两不等式上下夹逼出 $T \le \sum_{i\in I} a_i \le T \implies \sum_{i\in I} a_i = T$，故 $(A, T)$ 是 `Subset Sum` 的 `YES` 实例。
   - **推论**：下面一旦证明 `Subset Sum` 是 $NP$-Complete，立刻由传递性推出 **`0-1 Knapsack (Decision)` 也是 $NP$-Complete**！（注：`3-SAT <=_p Subset Sum <=_p Partition` 同样成立，需补两个大数使总和恰对齐双倍结构。）

---

##### 实战 B（L19 巅峰证明）：`3-SAT <=_p Subset Sum`（十进制无进位 Gadget 构造）

- **`3-SAT` 问题回顾**：给定 $n$ 个布尔变量 $x_1, \dots, x_n$ 与 $m$ 个子句 $C_1, \dots, C_m$，每个子句恰好是 3 个文字（literal，即 $x_i$ 或 $\neg x_i$）的析取，如 $C_j = (\ell_{j,1} \lor \ell_{j,2} \lor \ell_{j,3})$。问是否存在布尔赋值 $\tau: \{x_1,\dots,x_n\} \to \{\text{True}, \text{False}\}$ 使所有子句同时为真？
- **无痛预处理（排除重言式与冗余文字）**：在正式编码前，先用 $O(n+m)$ 时间扫描公式：① 如果某个子句同时包含某变量及其否定 $(x_i \lor \neg x_i \lor \dots)$，它对任何赋值都恒为真，直接删去（若全被删空，输出固定 `YES` 实例 `([1], 1)`）；② 合并同一子句内的重复文字（如 $x_1 \lor x_1 \lor x_2 \to x_1 \lor x_2$）；③ 删去在剩余所有子句中从未出现的自由变量。这样保证剩余每个子句中**至多出现 3 个不同变量且互不冲突**，且每个变量至少出现在 1 个子句中（顺便保证下面生成的 $2n + 2m$ 个整数**两两严格互异**，即使 Subset Sum 要求元素互异的集合版本也完全成立！）。
- **Gadget 设计动机（为什么自然导出“十进制无进位列 + `{1, 2}` 松弛凑 `4`”？）**：
  要在只允许“挑出一组数字求和”的 Subset Sum 里模拟 `3-SAT`，必须把两类布尔逻辑同时硬编码进同一个整数加法中：① 每个变量 $x_i$ **只能真假二选一**；② 每个子句 $C_j$ 至少有 1 个、至多有 3 个文字为真（允许 $\{1, 2, 3\}$，唯独绝不允许 $0$）。
  如果普通整数相加把不同约束混为一谈，高低位之间就会串扰；最自然的隔离办法就是**把十进制数的每一个数位变成一条独立线性方程**——只要确保任意一列所有数字加满都不超过 $9$（不会向上进位），标量加法就严格等价于 $(n+m)$ 维向量逐列对齐。于是变量列目标设为 `1` 天然强迫 $v_i$ 与 $v_i'$ 二选一；而为了让子句列“放行 $\{1, 2, 3\}$ 却封死 `0`”，只需配两个同列松弛数 `1` 和 `2`（它们的全部子集和恰好是 $\{0, 1, 2, 3\}$）并把子句目标设为 `4`：只要变量贡献 $\in \{1, 2, 3\}$ 就能凑出 `4`，若变量贡献 `0` 则松弛全拿最多也只有 `3`，直接堵死伪解！
- **十进制按列编码 Gadget 构造**：
  把每个正整数写成长度为 $n + m$ 位的**十进制（base-10）整数**：前 $n$ 列分别对应变量 $x_1, \dots, x_n$，后 $m$ 列分别对应子句 $C_1, \dots, C_m$。我们一共生成 **$2n + 2m$** 个整数与 **1 个目标整数** $T$：
  1. **变量数对（共 $2n$ 个数：$v_i, v_i'$，$i = 1, \dots, n$）**：
     - 在变量列 $x_k$（$1 \le k \le n$）上：若 $k = i$ 则 $v_i$ 和 $v_i'$ 均填 **`1`**；若 $k \ne i$ 则均填 **`0`**。
     - 在子句列 $C_j$（$1 \le j \le m$）上：若文字 $x_i$ 出现在子句 $C_j$ 中，则 $v_i$ 在该位填 **`1`**（否则 `0`）；若文字 $\neg x_i$ 出现在子句 $C_j$ 中，则 $v_i'$ 在该位填 **`1`**（否则 `0`）。
  2. **松弛/填充数对（Slack Numbers，共 $2m$ 个数：$s_j, s_j'$，$j = 1, \dots, m$）**：
     - 所有前 $n$ 个变量列全填 **`0`**；
     - 所有其他子句列 $C_r\ (r \ne j)$ 全填 **`0`**；
     - 仅在自己对应的子句列 $C_j$ 上：$s_j$ **填 `1`，而 $s_j'$ 填 `2`**。
  3. **目标数字** $T$：
     - 在全部前 $n$ 个变量列上填 **`1`**；
     - 在全部后 $m$ 个子句列上填 **`4`**！（即十进制形如 $\underbrace{11\cdots 1}_{n}\underbrace{44\cdots 4}_{m}$。）

- **具体 3-SAT 实例对齐表**：以 $n=3$ 变量、$m=2$ 子句的标准 3-SAT 实例 $C_1 = (x_1 \lor \neg x_2 \lor x_3),\ C_2 = (\neg x_1 \lor x_2 \lor \neg x_3)$ 为例，展示构造出的 $2\times 3 + 2\times 2 = 10$ 个整数与目标 $T = 11144$：

  | 构造出的整数 | $x_1$ 列 | $x_2$ 列 | $x_3$ 列 | $C_1$ 列 | $C_2$ 列 | 语义说明 |
  | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
  | $v_1 = 10010$ | `1` | `0` | `0` | `1` | `0` | 令 $x_1 = \text{True}$（满足 $C_1$） |
  | $v_1' = 10001$ | `1` | `0` | `0` | `0` | `1` | 令 $x_1 = \text{False}$（满足 $C_2$） |
  | $v_2 = 01001$ | `0` | `1` | `0` | `0` | `1` | 令 $x_2 = \text{True}$（满足 $C_2$） |
  | $v_2' = 01010$ | `0` | `1` | `0` | `1` | `0` | 令 $x_2 = \text{False}$（满足 $C_1$） |
  | $v_3 = 00110$ | `0` | `0` | `1` | `1` | `0` | 令 $x_3 = \text{True}$（满足 $C_1$） |
  | $v_3' = 00101$ | `0` | `0` | `1` | `0` | `1` | 令 $x_3 = \text{False}$（满足 $C_2$） |
  | $s_1,\ s_1'$ | `0, 0` | `0, 0` | `0, 0` | `1, 2` | `0, 0` | $C_1$ 的松弛填充数（`10, 20`） |
  | $s_2,\ s_2'$ | `0, 0` | `0, 0` | `0, 0` | `0, 0` | `1, 2` | $C_2$ 的松弛填充数（`1, 2`） |
  | **目标** $T = 11144$ | **`1`** | **`1`** | **`1`** | **`4`** | **`4`** | 前 $n$ 位全 `1`，后 $m$ 位全 `4` |

- **第一步：确认归约耗时是多项式时间**
  - 一共写下 $2n + 2m + 1$ 个正整数，每个整数只有 $n + m$ 个十进制位（占用 $\Theta(n+m)$ 比特）。因此整份 Subset Sum 实例的**总比特长度是** $\Theta((n+m)^2)$，构造整张表格仅需 $O((n+m)^2)$ 多项式时间！
- **第二步：核心物理性质——十进制相加绝对不会产生任何进位（NO CARRY）！**
  - 哪怕把全部 $2n + 2m$ 个整数**全部选进去相加**：
    - 在任意变量列 $x_i$：只有 $v_i$ 和 $v_i'$ 为 `1`，其余全是 `0`，该列最大可能和为 $1 + 1 = 2 < 10$；
    - 在任意子句列 $C_j$：子句中至多有 3 个不同文字（故变量数在此列至多 3 个 `1`），加上 $s_j = 1$ 与 $s_j' = 2$，该列最大可能和为 $3 + 1 + 2 = 6 < 10$！
  - 因此，**在十进制逐位加法中绝无可能向高位进位**！“选出子集总和等于 $T$” **100% 严格等价于** “在每一个单独列上，被选中数字在该列的和恰好等于 $T$ 的对应数字”。
- **第三步：双向等价零跳步证明**
  1. **完备性（`3-SAT YES => Subset Sum YES`）**：设存在满足赋值 $\tau$。
     - 对每个 $i = 1, \dots, n$：若 $\tau(x_i) = \text{True}$ 则选 $v_i$，若 $\tau(x_i) = \text{False}$ 则选 $v_i'$。此时每个变量列 $x_i$ 之和恰好为 `1`（匹配 $T$）。
     - 考察每个子句列 $C_j$：因为 $\tau$ 满足所有子句，且一个子句有至多 3 个不同文字，故刚才选出的变量数在 $C_j$ 列贡献的 `1` 的个数 $c_j \in \{1, 2, 3\}$：
       - 若 $c_j = 1$：补选 $s_j$ 与 $s_j'$，列和 $= 1 + 1 + 2 = 4$；
       - 若 $c_j = 2$：补选 $s_j'$，列和 $= 2 + 2 = 4$；
       - 若 $c_j = 3$：补选 $s_j$，列和 $= 3 + 1 = 4$。
     - 所有 $n + m$ 列之和逐位等于 $T$ 且零进位，总和严格等于 $T$！
  2. **可靠性（`Subset Sum YES => 3-SAT YES`）**：设存在子集 $S$ 使其元素和等于 $T$。
     - 由零进位性质，每一列的数字和必须精确等于 $T$ 的对应数位。
     - 先看每个变量列 $x_i$（$i=1,\dots,n$）：该列只有 $v_i$ 和 $v_i'$ 非零（均为 `1`），而目标该位为 `1`，所以 $S$ **必须从 $\{v_i, v_i'\}$ 中恰好选且只选一个**！据此定义良定义布尔赋值：选中 $v_i$ 则令 $\tau(x_i) = \text{True}$，选中 $v_i'$ 则令 $\tau(x_i) = \text{False}$。
     - 再看任意子句列 $C_j$（$j=1,\dots,m$）：该列目标位为 `4`，而在松弛数里只有 $s_j, s_j'$ 在该列非零，它们加满最多只能贡献 $1 + 2 = 3$。因此，前面选出的变量数在 $C_j$ 列**至少贡献了** $4 - 3 = 1$！
     - 变量数在 $C_j$ 列贡献 `1` 当且仅当对应文字在赋值 $\tau$ 下为 `True`，故子句 $C_j$ 至少有 1 个文字为真，即 $\tau$ 满足所有 $m$ 个子句！
- **结论**：结合前文已证 `Subset Sum` $\in NP$ 与库克-莱文定理链 `3-SAT` $\in NPC$，正式证明 **`Subset Sum` 是 $NP$-Complete**！（顺理成章，`Partition` 和 `0-1 Knapsack (Decision)` 也全都是 $NP$-Complete！）

---

##### 终极悖论彻底消解：为何 `Subset Sum` 既有 $O(nT)$ DP 算法，又是 $NP$-Complete？

把 L18 与 L19 拼在同一张桌面上一眼看穿：
1. 为什么上面的 `3-SAT <=_p Subset Sum` 是合法的多项式归约？因为我们写入 Subset Sum 的目标数字 $T$ 只用了 $n+m$ 个十进制数字（占 $O(n+m)$ 比特），写下整份实例的总耗时确实只是 $O((n+m)^2)$！
2. 但是，这个写起来只有 $O(n+m)$ 比特的数字，它的**实际数值大小（Magnitude）** 却高达：
   $$T = \underbrace{11\cdots 1}_{n}\underbrace{44\cdots 4}_{m} \ge 10^{n+m-1} = \Omega\big(2^{3.32(n+m)}\big)$$
3. 当你试图把 L18 的动态规划往这个归约出来的实例上跑时，DP 表的列数是 $T$ 而不是 $\log_2 T$——运行时间 $O(nT) = O\big((n+m) \cdot 10^{n+m}\big)$ 直接退化成**指数时间**！
4. **一言以蔽之**：$O(nT)$ 只是**伪多项式时间**，仅当输入数值 $T$ 本身较小（例如 $T = O(\text{poly}(n))$，或用一元编码表示）时才跑得飞快；在一般二进制输入下，它根本不是 $P$ 算法，因此**绝不会**推出 $P = NP$！

---

## Part 3：高危易错坑与反例 + 一屏速查表 + 合书脱稿自检

### 3.1 高危易错坑与反例清单（5 条）

1. **陷阱一：0-1 背包 / LC 416 一维空间压缩时内层容量正序遍历**
   - **错觉**：二维压缩成一维只是省内存，内层 `for t in range(a, T+1)` 从小到大和从大到小结果应该一样。
   - **最小反例**：取单元素数组 `A = [3]`，目标 `T = 6`（真实 0-1 子集和显然是 `False`）。初始化 `dp = [True, False, False, False, False, False, False]`。若内层正序执行 `for t in range(3, 7)`，在 `t=3` 时把 `dp[3]` 写成 `True`，紧接着在 **`t=6`** 时读到刚写好的 `dp[6-3] = dp[3] = True`，把 **`dp[6]` 错判成 `True`**（把同一个 `3` 当成两件用）！必须改成逆序 `for t in range(T, a - 1, -1)` 才能锁定旧值。
2. **陷阱二：把伪多项式 $O(nT)$ 误认为真正的多项式时间** $O(\text{poly}(n, \log T))$
   - **错觉**：看到复杂度里只出现 $n$ 和 $T$ 的一次方相乘，没有 $2^n$，就以为算法已经是多项式级的快速算法。
   - **数值反例**：设只有 $n = 20$ 个数，每个数占 $100$ 个二进制位（十进制仅 31 位长，整份输入文件还不到 $250$ 字节！），此时 $T = 2^{100} \approx 1.27 \times 10^{30}$。输入比特长度仅仅 $b \approx 2000$ 比特，而 $O(nT)$ 算法需要执行 $\sim 2.5 \times 10^{31}$ 次循环（以 $10^9$ 次/秒计算也要跑约 $8 \times 10^{14}$ 年！），而真正多项式算法（如 $O(n^2 \log T)$）只需 $\sim 4 \times 10^4$ 次操作瞬间完成。
3. **陷阱三：证明 $NP$-Hard 时把多项式归约方向写反（$B \le_p A$ 而非 $A \le_p B$）**
   - **错觉**：“我想证明我的新问题 $B$ 很难，所以我写个程序把 $B$ 转化成已知难题 `3-SAT`（即构造 $B \le_p \text{3-SAT}$）。”
   - **逻辑反例**：连最简单的 **`Sorting` 或 `Shortest Path`** 都能轻松转化成布尔约束归约到 `3-SAT`（`Shortest Path <=_p 3-SAT` 成立），或者反过来把已知简单题归约进 $B$（`Sorting <=_p B`），这**什么硬度都证明不了**！证明 $B$ 是 $NP$-Hard 必须构造 **$A \le_p B$**（拿硬石头 $A$ 归约进 $B$，表明“要是 $B$ 能秒解，$A$ 也能跟着被秒解”）。
4. **陷阱四：多项式归约只证了单向（`x in A => f(x) in B`），遗漏反向/可靠性证明**
   - **错觉**：“只要我说明怎么把 $A$ 的解改造成 $B$ 的解，归约就证完了！”
   - **构造反例**：取任何问题 $A$（哪怕是 `Halting Problem`！）和 $B = \text{Subset Sum}$，定义常数映射 $f(x) \equiv ([1], 1)$（永远输出同一个固定的 `YES` 实例）。它在 $O(1)$ 多项式时间完成，且对于一切 $x \in A$（`YES` 实例），$f(x)$ 100% 是 `YES`（完备性完美成立！）。但它同时把所有 `NO` 实例也映射成了 `YES`，完全不能用 $B$ 判定 $A$（可靠性崩塌）。**双向 `x in A <=> f(x) in B` 缺一不可**。
5. **陷阱五：把 $NP$ 误解为“非多项式（Non-Polynomial）”，或混淆 $NP$-Hard 与 $NP$-Complete**
   - **辨析反例**：① `Shortest Path`、`MST`、`Sorting` 全部属于 $P$，因此**严格属于** $NP$（$P \subseteq NP$）！如果 $NP$ 是“非多项式”，$P$ 和 $NP$ 就互斥了；② `Halting Problem` 是 $NP$-**Hard 但非 $NP$-Complete**，因为它甚至不可判定（$\notin R$，更不在 $NP$ 中），却能把任何 $NP$ 问题归约到它（构造程序“穷举验证凭证，找到则停机否则死循环”即可把任意 $NP$ 实例归约到停机判定）。

---

### 3.2 一屏速查表（L18–L19 核心算法与复杂度判别总表）

| 算法 / 概念 | 核心状态 / 定义域 | 时间复杂度 | 真实性质 & 关键边界 / 条件 | 典型对应或归约链 |
| :--- | :--- | :--- | :--- | :--- |
| **Rod Cutting** | $x(\ell) = \max_{1 \le p \le \ell}\{v(p)+x(\ell-p)\}$ | $\Theta(L^2)$ | 无界可复用，输入已给全长 $L$ 价目表（规模 $\Omega(L)$）故为**真多项式** | 退化为全物品尺寸齐备的完全背包 |
| **Subset Sum (2D/1D)** | $x(i, t) = x(i+1, t) \lor x(i+1, t-a_i)$ | $\Theta(nT)$ | 1D 压缩**内层逆序** `T -> a_i`；含比特长 $\log_2 T$ 故为**伪多项式** | `LC 416`（$T=S/2$）、`LC 494`（$P=(S+\text{target})/2$） |
| **0-1 vs 完全背包** | 容量限制下最大价值（可/不可复用） | $\Theta(nS)$ | 0-1 内层**逆序**防重复；完全背包内层**正序**促无限复用 | `Subset Sum <=_p 0-1 Knapsack`（$w_i=v_i=a_i$） |
| **复杂度三层级** | $n$ 个数，数值上界 $T$ | 强 $\text{poly}(n)$ / 弱 $\text{poly}(n, \log T)$ / 伪 $\text{poly}(n, T)$ | 强不依赖数值大小；弱依赖位长 $\log T$；伪对位长呈指数 $2^{\log T}$ | 强：Dijkstra；弱：$\gcd$；伪：Counting Sort / DP4 |
| **Class** $P$ **vs** $NP$ | $P$: 多项式可判定；$NP$: 多项式可验证 | 确定 $O(\lvert x \rvert^c)$ / 验证 $V(x,y)$ $O(\lvert x \rvert^c)$ | $P \subseteq NP \subseteq EXP \subsetneq R$；$NP$ 凭证长 $\lvert y \rvert = \text{poly}(\lvert x \rvert)$ | $P$: Shortest Path；$NP$: 3-SAT、Subset Sum |
| $NP$-**Hard vs** $NPC$ | $NP$-Hard: $\forall L \in NP, L \le_p B$ | $NPC = (B \in NP) \land (B \text{ is } NP\text{-Hard})$ | 停机问题 $NP$-Hard 但 $\notin NP$；任一 $NPC \in P \iff P = NP$ | `3-SAT <=_p Subset Sum <=_p 0-1 Knapsack` |
| **多项式归约** $A \le_p B$ | 多项式计算 $f$ 且 $x \in A \iff f(x) \in B$ | 计算 $f(x)$ 耗时 $O(\lvert x \rvert^c)$ | **必证双向**（Completeness + Soundness）；**方向不可反** | `3-SAT <=_p Subset Sum`：列和 $\le 6 < 10$ 零进位 |

---

### 3.3 合书脱稿自检题（5 题，先独立纸推再点开核对）

1. **`[L18 首读必做]`【一维滚动压缩的循环方向与证明】** 不看代码，写出一维空间压缩下 0-1 背包与完全背包各自的内层容量遍历方向；自己构造一个不超过 2 个正整数的极小反例，演示方向写反时状态如何被污染，并用循环不变量证明正确方向为什么等价于二维表转移。

   > [!tip]- 展开核对核心要点
   > 1. **遍历方向**：0-1 背包内层容量必须**逆序**（`range(T, a - 1, -1)`）；完全背包内层容量必须**正序**（`range(a, T + 1)`）。
   > 2. **反例追踪**：`A = [3, 4], T = 6`。正序处理 `a = 3` 时，`t = 3` 把 `dp[3]` 改成 `True`，随后 `t = 6` 访问 `dp[6-3] = dp[3]` 读到的是本轮新值 `True`，导致 `dp[6]` 被错置为 `True`（相当于拿了两次 `3`）。
   > 3. **不变量证明**：逆序扫描时，访问 `t` 的瞬间，所有下标 $\le t$ 的单元均未在本轮被写入，仍保有上一轮旧值 $dp_{\text{old}}$；因 $a > 0 \implies t - a < t$，读取到的 `dp[t]` 与 `dp[t-a]` 必定都是 $dp_{\text{old}}$，故完美模拟二维转移。

2. **`[L18 首读必做]`【真多项式 vs 伪多项式时间辨析】** 比较 Rod Cutting（$\Theta(L^2)$）与 Subset Sum（$\Theta(nT)$）在计算复杂度分类上的本质区别：从“输入编码比特长度”出发判断各自是否属于真正的多项式时间算法，并严格对比强多项式、弱多项式与伪多项式的界限。

   > [!tip]- 展开核对核心要点
   > 1. **输入规模差异**：Rod Cutting 的输入包含全部 $L$ 种长度的价值表 $[v(1), \dots, v(L)]$，输入大小本身至少为 $\Omega(L)$，故 $\Theta(L^2)$ 是输入长度的多项式；而 Subset Sum 的输入是 $n$ 个数与二进制编码的目标 $T$，总比特长度仅 $b = \Theta(n \log_2 T)$，故 $\Theta(nT) = \Theta(n \cdot 2^{\log_2 T})$ 在输入比特长度上呈**指数级**。
   > 2. **三者对比**：强多项式为 $O(\text{poly}(n))$ 算术步且中间比特不爆炸（完全独立于数值上界 $T$）；弱多项式为 $O(\text{poly}(n, \log T))$（如欧几里得 $\gcd$）；伪多项式为 $O(\text{poly}(n, T))$（对 $\log T$ 指数级）。

3. **`[L18 首读必做]`【Target Sum（LC 494）转化与零元素边界】** 给定非负整数数组与整数 `target`，如何通过代数方程将“配 `+`/`-` 号凑目标和的方案数”归约到更基础的子集计数 DP？写出全部前置无解判据，并说明当数组含若干个 `0` 时，一维滚动数组更新为何仍能精确计入 `+0` 与 `-0` 的全部组合？

   > [!tip]- 展开核对核心要点
   > 1. **代数转化**：设 `+` 子集和为 $P$、`-` 子集和为 $N$、全和为 $S$，联立 $P + N = S$ 与 $P - N = \text{target}$ 得 $P = \frac{S + \text{target}}{2}$。
   > 2. **无解判据**：若 $\lvert \text{target} \rvert > S$ 或 $(S + \text{target}) \bmod 2 \ne 0$，直接返回 `0`。
   > 3. **含 `0` 正确性**：当 `x = 0` 时，逆序循环 `for t in range(P, -1, -1)` 对每个 $t$ 执行 `dp[t] += dp[t - 0]`，相当于把每个状态原来的方案数翻倍（`dp[t] *= 2`），恰好对应当前这个 `0` 取 `+0` 与 `-0` 均维持子集和 $t$ 不变、总选法乘 $2$ 的事实；正序则会把同一 `0` 反复叠加导致错乱，逆序再次救场！

4. **`[L19 进阶选修]`【多项式归约定义、方向铁律与双向性】** 写出 $A \le_p B$ 的严格定义；欲证明新问题 $B$ 是 $NP$-Complete，需要验证哪两个条件，且归约箭头应当指向哪一端（若把箭头写反会发生什么逻辑荒谬）？此外，举出一个“仅满足 `YES => YES` 却不能构成合法归约”的极端反例。

   > [!tip]- 展开核对核心要点
   > 1. $A \le_p B$ **定义**：存在确定性多项式时间可计算映射 $f$，使对任意 $x$ 满足 $x \in A \iff f(x) \in B$。
   > 2. $NPC$ **双条件**：① 存在多项式尺寸凭证与多项式时间验证器（$B \in NP$）；② 从已知 $NP$-Complete 问题 $A$ 归约到 $B$（$A \le_p B$），保证若 $B \in P$ 则 $A \in P$（从而全 $NP \subseteq P$）。若写成 $B \le_p A$，连排序都能归约到 `3-SAT`，完全不能下推 $B$ 的难度。
   > 3. **单向反例**：常数函数 $f(x) \equiv y_{\text{yes}}$（把所有输入全映射成 $B$ 的一个固定 `YES` 实例）在 $O(1)$ 时间算完且恒满足 `x in A => f(x) in B`，却把 `NO` 实例全映射成 `YES`，丧失可靠性。

5. **`[L19 进阶选修]`【`3-SAT` 到 `Subset Sum` 归约与悖论调和】** 脱稿口述如何把任意 `3-SAT` 公式（$n$ 变量 $m$ 子句）多项式时间转化为 `Subset Sum` 实例：各整数数位与目标数字 $T$ 如何设计？如何封死整数相加时的位间串扰并完成双向正确性证明？最后解释为何存在 $O(nT)$ DP 算法却依然不推翻 $P \ne NP$。

   > [!tip]- 展开核对核心要点
   > 1. **构造**：预处理去掉永真子句、合并同子句重复文字并删自由变量后，构造 $n+m$ 位十进制数：$2n$ 个变量数 $(v_i, v_i')$（在 $x_i$ 列均为 `1`，在含对应文字的子句列为 `1`）和 $2m$ 个松弛数 $(s_j, s_j')$（仅在 $C_j$ 列分别填 `1` 和 `2`）；目标 $T$ 前 $n$ 位为 `1`，后 $m$ 位为 `4`。
   > 2. **零进位**：变量列至多加得 $1+1=2 < 10$；子句列至多 3 个文字加两松弛数得 $3+1+2=6 < 10$，逐位加法无任何进位，总和等于 $T$ 等价于逐列和等于对应数位。
   > 3. **双向等价**：正向按真值赋值选 $v_i/v_i'$ 再用 $s_j,s_j'$ 把每列从 $\{1,2,3\}$ 补到 `4`；反向由前 $n$ 列目标 `1` 强制每个 $i$ 恰好二选一得出良定义赋值 $\tau$，且因松弛数在 $C_j$ 列最多贡献 $1+2=3$，迫使变量数至少贡献 $1$，保证每个子句至少一文字为真。
   > 4. **悖论消解**：该归约写下的数据仅占 $O(n+m)$ 比特（耗时 $O((n+m)^2)$ 多项式），但其中 $T$ 的**数值大小**已达 $\Omega(10^{n+m-1})$，塞进 $O(nT)$ 伪多项式 DP 仍是指数时间，绝不推出 $P = NP$。

---

## Part 4：⚠️ 防剧透隔离区——本周 Problem Session 9 与 Problem Set 8 建模引导

> [!WARNING]
> **防剧透停步线（STOP & TRY FIRST）**
> 以下折叠区针对 MIT 6.006 Spring 2020 Week 11 配套练习 **`Problem Session 9`** 与 **`Problem Set 8`**。
> **请先打开 OCW 原题独立草稿纸推至少 30 分钟**，只在卡壳时按 **Level 1 $\to$ Level 2 $\to$ Level 3** 逐级展开下方对应题型的建模启发，严禁跳过思考直接通读！
> *（合规声明：为避免剧透并严格遵守不捏造未核实原题编号与原题文字的原则，下文按 PS9 与 PS8 覆盖的核心题型原型提供苏格拉底式诊断引导，请对照你手头的 OCW 题面按原型匹配。）*

---

### 原型一：含数值容量或组合约束的优化 / 计数设计题（对应 PS9 / PS8 算法设计题）

> [!question]- Level 1：苏格拉底破冰诊断（先回答这 3 个问题）
> 1. 做完一步选择后，剩下的子问题里究竟只有“剩余预算/目标值”在变，还是“哪些物品还没被考虑过”也在同步缩小？仅仅记录当前剩余数值，足以唯一确定后续全部合法选择吗？
> 2. 若题目同时给了两个独立上限（或要求把元素分入多组配平），如果只保留其中一个维度而扔掉另一个，你在后续转移时会不会因为“不知道先前还剩多少额度/差多少”而卡住？
> 3. 写出运行时间表达式后，把每个变量替换成输入编码的**二进制位数（bit-length）** 试试：假如把题目里所有整数同乘以 $2^{100}$，你的算法运行时间是只多了几个比特操作，还是直接暴增 $2^{100}$ 倍？

> [!tip]- Level 2：核心建模骨架（SRTBOT 增维与复杂度校准模板）
> 1. **一维 vs 多维状态判断与扩展骨架**：
>    - 若物品可**无限次复用**（类 Rod Cutting / 完全背包），一维数值状态 `x(b)` 往往已足；若每件物品**只能选有限次**（如 0-1），则必须把元素后缀下标 $i$ 与数值预算/目标 $b$ 一起塞进状态 `x(i, b)`。
>    - 若同时限制两个整数参数（例如重量上限 $W$ 与件数/第二维度上限 $K$，或追踪两组之和的差值 $d = S_1 - S_2$）：把子问题扩展为 `x(i, b_1, b_2)`，转移仅枚举第 $i$ 件物品的 $2$ 到 $3$ 种分配去向（不选 / 进集合 A / 进集合 B）。
>    - **压缩对称性技巧（两堆/三堆分拆类题）**：若总和 $S$ 固定且把元素分到 $A$ 与补集 $B$，无需同时记录 `sum(A)` 和 `sum(B)`，只需记一维 `sum(A)` 即可由 $S - \text{sum}(A)$ 算出另一堆；若分成三堆则记 `(s1, s2)`，第三堆自动等于前缀已分配和减去 $s_1$ 与 $s_2$！
> 2. **真多项式 vs 伪多项式诊断骨架**：
>    - 若参数 $B$ 的取值范围受题目额外保证 $B = O(\text{poly}(n))$（或输入本身给了长度 $B$ 的列表，如切钢条的 $v[1..L]$），则 $O(nB)$ 为**真多项式时间**；
>    - 若 $B$ 仅作为单个二进制整数输入（只占 $\log_2 B$ 比特），则 $O(nB)$ 属于**伪多项式时间**！

> [!success]- Level 3：正确性关键转折与复杂度核对要点
> 1. **转移范围边界与负数偏移（Offsetting）**：如果子问题中出现负数值差值（例如部分物品收益为负，或追踪差值 $s_1 - s_2 \in [-S, S]$），千万记得在数组下标上加统一偏移量 `+S`（或用字典/偏置表），同时在归纳证明里明确指出为什么任何合法部分和绝对不会越出 $[-S, S]$ 界外。
> 2. **Base Case 的“恰好等于” vs “至多等于”区分**：若状态含义是“和**恰好**等于 $t$”，空后缀 $i = n$ 时只有 `x(n, 0)` 为合法初始态（其余 `t != 0` 全部设为 `False` 或 $-\infty$ 不可达哨兵）；若状态含义是“和**不超过** $t$”，则空后缀所有 `t >= 0` 都初始化为合法基准值 `0`。搞混这两者是 DP4 设计题最常见的扣分点！
> 3. **可回溯 vs 省空间权衡**：MIT 6.006 考试与作业常要求在算法末尾加一句“如何重建最优解”。注意：只有保留二维/高维整张表（或额外记录 `parent` 选择表）才能 $O(n)$ 还原选择方案；压缩成 1D 滚动数组后只能返回数值答案，若题干要求输出方案本身，切忌盲目压缩掉下标维度 $i$！

---

### 原型二：新问题计算难度定位与等价转换证明题（对应 PS9 / PS8 复杂度证明题）

> [!question]- Level 1：苏格拉底破冰诊断（先回答这 3 个问题）
> 1. 证明某个判定问题“属于最难的那一档”需要回答两件截然不同的事：第一，如果朋友直接塞给你一份候选解，你能在多项式时间内验明真伪吗？第二，要证明这题不比老牌难题简单，究竟该把“已知难题翻译成新问题”，还是把“新问题翻译成已知难题”？
> 2. 剥开题面的应用外壳，它的核心骨架最像哪一种组合约束——“布尔变量二选一满足多组或门”？“一组整数凑总和/均分”？还是“图上挑互斥顶点/覆盖全边/走遍全图”？
> 3. 假想你造出了一套翻译规则，反问自己一句：目标问题的求解器有没有可能“钻空子”（例如利用多余元素、数值进位、跨组串联）拼出一个满足目标要求、却根本还原不回原问题合法解的伪解？

> [!tip]- Level 2：核心建模骨架（已知源问题选型与四步证明固定模板）
> 1. **常见已知 $NP$-Complete 源问题匹配路由表**：
>    - 带布尔逻辑、互斥选真假、多组析取约束 $\implies$ 优先选 **`3-SAT`**；
>    - 涉及整数加和、分组配平、容量价值预算 $\implies$ 优先选 **`Subset Sum`**、**`Partition`** 或 **`0-1 Knapsack`**；
>    - 涉及图上选互不相邻点集 / 全连通团 / 边覆盖 / 穿行所有点 $\implies$ 优先选 **`Independent Set`** / **`Clique`** / **`Vertex Cover`** / **`Hamiltonian Path (Cycle)`**。
> 2. **满分 $NP$-Completeness 证明四步固定模板**：
>    - **第 1 步（成员性 $B \in NP$）**：明确写出凭证 $y$ 的数据结构并说明其比特大小 $\lvert y \rvert = \text{poly}(\lvert x \rvert)$；写出验证器 $V(x, y)$ 的全部检查步骤，证明运行时间为 $\text{poly}(\lvert x \rvert)$ 且满足“是 `YES` 实例 $\iff$ 存在通过 $V$ 的合法凭证”。
>    - **第 2 步（构造归约映射 $f: A \to B$）**：选定已知 $NP$-Complete 问题 $A$（构造 **$A \le_p B$**），给出从任意 $A$ 实例 $x$ 构造出 $B$ 实例 $f(x)$ 的明确规则，并逐项核对运行时间（及输出尺寸）是 $\lvert x \rvert$ 的多项式——特别留心如果构造了大整数，要说明它的**比特数** $\log_2(\text{值})$ 是多项式而不是数值本身！
>    - **第 3 步（完备性 Completeness：$x \in A \implies f(x) \in B$）**：从 $A$ 的任一合法解出发，直接给出在 $f(x)$ 中对应的合法解，并逐条验算满足 $B$ 的全部约束。
>    - **第 4 步（可靠性 Soundness：$f(x) \in B \implies x \in A$）**：切忌直接跳步！从 $f(x)$ 的任意一个合法解出发，利用你构造的 Gadget 互斥性/零进位/预算夹逼性质，严谨推出它必然对应回 $A$ 的一个无矛盾合法解。

> [!success]- Level 3：正确性关键转折与防坑核对要点
> 1. **最容易漏掉的 Gadget“互斥/不越界”检查**：在构造图或整数 Gadget 时，不仅要证明“按正经思路选能拼出解”，更要在第 4 步检查：**“$B$ 的求解器有没有可能作弊，把两个不同区域的配件混选在一起，或者靠进位/跨边凑出不对应 $A$ 合法解的伪解？”** 这就是为什么 `3-SAT <=_p Subset Sum` 必须专程证明最大列和 $\le 6 < 10$（封死作弊进位通道），以及 `Subset Sum <=_p 0-1 Knapsack` 必须设 $W = T$ 且 $V = T$（用上下夹逼封死和偏大或偏小）！
> 2. **多源变体防坑（参数固定为常数 vs 随输入增长）**：如果问题把某个参数限制死了（例如 `2-SAT` 每子句只有 2 个文字，或预算上限 $T \le n^2$），它可能瞬间跌落回 $P$！在选源问题或做归约前，一定要确认被归约后的实例 $f(x)$ 完全遵守问题 $B$ 的全部输入约束（例如不能把带重边的图塞进要求简单图的定义里，也不能在要求元素互异的集合里塞进两个相等的大数）。

---

### 原型三：复杂度边界辨析与反例构造题（对应 PS9 / PS8 概念判断与真伪辨析题）

> [!question]- Level 1：苏格拉底破冰诊断（先回答这 3 个问题）
> 1. 看到时间复杂度中出现整数参数（如 $k, T, W$）时，先确认输入格式：这个参数是作为单个二进制整数传进来的，还是输入文件里真的老老实实给了一张长度为 $k$ 的数组表？
> 2. 题干声称“某新发现的算法能推翻 $P \ne NP$”或“已证明某题属于 $NP$-Hard”时，它究竟对**所有合法输入**成立，还是偷偷把某个输入参数钉死成了小常数，或者把归约方向写反了？
> 3. “目前还没找到多项式算法”与“已经证明不存在多项式算法”是一回事吗？另外，一个连算法都无法保证停机的问题，能归入 $NP$-Hard 或 $NP$-Complete 吗？

> [!tip]- Level 2：核心判别骨架（四大高发命题自检表）
> 1. **命题 A：“某算法跑出 $O(n^2 W)$，所以它证明了该 $NPC$ 问题在 $P$ 中”** $\implies$ 假！核对 $W$ 是不是单独输入的一个二进制整数（只占 $\log_2 W$ 比特），若是则 $O(n^2 W) = O(n^2 \cdot 2^{\log W})$ 只是**伪多项式时间**。
> 2. **命题 B：“某问题只存在指数级已知算法，所以它一定不是 $P$ / 一定是 $NP$-Hard”** $\implies$ 假！“尚未找到多项式算法”不等价于“不存在”（且在 $P \ne NP$ 假设下，Ladner 定理甚至证明了存在既不在 $P$ 中也不是 $NP$-Complete 的 **NP-Intermediate** 问题，如猜测中的图同构或大整数分解直觉）；反过来即使在 $P$ 内的某些简单题也可能因写出笨代码而跑出指数时间。
> 3. **命题 C：“为了证 $B \in NP$，需要找一个 $NP$-Complete 问题归约到 $B$”** $\implies$ 完全搞反！证 $B \in NP$ 只需找**多项式时间验证器** $V(x, y)$（或构造 $B \le_p \text{已知 } NP \text{ 问题}$）；找 $A \le_p B$ 是为了证 $B$ **是 $NP$-Hard**。
> 4. **命题 D：“若某问题能被某程序在多项式时间解决所有 $k \le 10$ 的情形，就能归约打破 $NP$-Completeness”** $\implies$ 假！把任意原本是输入的参数钉死为常数（例如固定子句数、固定背包容量、固定环长 $k=3$），往往能用暴力枚举 $O(n^k)$ 变成多项式时间，但这并不是原问题的通用解法。

> [!success]- Level 3：终极自检对照话术（答辨析题必写的两句话）
> 1. **下结论先锚定条件**：如果是未证明的猜想命题（如“$B$ 是否在 $P$ 中”且 $B \in NPC$），标准严密表述必须加上 **“Assuming $P \ne NP$, $B \notin P$”**，而不要在未经证明时把 $P \ne NP$ 当成已知定理来用！
> 2. **区分“特例可解”与“全输入多项式可解”**：当一个 $NP$-Complete 问题同时拥有伪多项式 DP（如 Subset Sum、0-1 Knapsack）时，规范总结应表述为：**“若数值大小被 $n$ 的多项式上界约束（或输入采用一元编码），该伪多项式算法退化为真正的多项式时间算法；但在标准二进制编码的一般输入下，它仍然需要指数时间，与该问题的 $NP$-Completeness 完全自洽。”**
