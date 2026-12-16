---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 常微分方程]]"
order: 1
topics:
  - "[[ODE]]"
status: learning
aliases:
  - "微分方程基本概念与Cauchy-Lipschitz局部存在唯一性"
  - "Cauchy-Lipschitz 局部存在唯一性"
  - "Chapitre 1.1-1.2 EDO"
chapter: "Chapitre 1 (§1.1-§1.2) - 基本概念与局部存在唯一性"
created: 2026-11-23
updated: 2026-11-23
last_reviewed:
---

# EDO-01：微分方程基本概念与 Cauchy-Lipschitz 局部存在唯一性 `[PDF原文精讲 + 省略证明补全]`

> [!abstract] 本章定位与来源标注
> **来源标注**：`[PDF原文精讲 + 省略证明补全]` —— 对应刘全升教授讲义 **P.1 大纲（*Équations d'ordre $n$*）** 与 **P.3–4（Chapitre 1, CM1-2: [[#1.1.1 物理背景与几何直觉：速度场与积分曲线|§1.1]]–[[#1.2.1 全局 Lipschitz、局部 Lipschitz、紧集刻画与 $C^1$ 实用判别法|§1.2]]）**。本章逐条精讲原讲义概念与定理（[[#^th-1-1|Théorème 1.1]]、[[#^lem-1-2|Lemme 1.2]]、[[#^th-1-3|Théorème 1.3]]），补全讲义中省略的**高阶方程降阶及 Lipschitz 性质继承证明**、**局部 Lipschitz 紧集等价刻画证明**、**$C^1 \implies$ 局部 Lipschitz 证明**、**Banach 不动点定理完整证明**、**Cauchy-Lipschitz 局部存在唯一性定理完整证明**，并剖析 Peano 非唯一反例与原讲义勘误。
>
> 导学总览：[[EDO-00-MOC-常微分方程导学与全局脉络]] ｜ 下一章：[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] ｜ 术语：[[REF-01-中法数学核心术语与符号对照词典]]

---

## §1.1 微分方程基本概念、高阶降阶法与 Cauchy 问题 `[PDF原文精讲 + 省略证明补全]`

### 1.1.1 物理背景与几何直觉：速度场与积分曲线

> [!tip] 零基础直觉：给定“每个时空点的速度方向”，反推粒子轨迹
> 想象一条河流，在每个时刻 $t$ 和每个位置 $x \in \mathbb{R}^n$，水流都有一个确定的速度向量 $f(t, x) \in \mathbb{R}^n$。如果把一粒微小的尘埃在时刻 $t_0$ 放在位置 $x_0$，它接下来的轨迹 $t \mapsto u(t)$ 在任意时刻 $t$ 的瞬时速度 $u'(t)$ 必须与该时空点 $(t, u(t))$ 的水流速度完全一致，即：
> $$
> u'(t) = f(t, u(t)), \qquad u(t_0) = x_0.
> $$
> 刘全升教授在讲义第 3 页开头精辟地概括了这门学科的本质：常微分方程（EDO）用于刻画**确定性的（déterministes）、有限维的（finis）、可微的（différentiables）**演化过程：
> - **确定性**：没有随机噪声（对比 [[PD-00-MOC-离散概率论导学与全局脉络]] 中的随机演化），当前时空坐标 $(t, x)$ 唯一决定瞬时演化方向 $f(t, x)$；
> - **有限维**：状态变量 $x(t) \in \mathbb{R}^n$ 取值于有限维欧氏空间（区别于需要无穷维函数空间的偏微分方程 EDP）；
> - **可微性**：轨迹关于时间 $t$ 光滑可导。
>
> 几何上，方程 $x'(t) = f(t, x(t))$ 在扩展相空间 $U \subset \mathbb{R} \times \mathbb{R}^n$ 中定义了**积分曲线（courbe intégrale）** $t \mapsto (t, u(t))$，它在每一点的切向量都是 $(1, f(t, u(t))) \in \mathbb{R} \times \mathbb{R}^n$。

### 1.1.2 一般 $n$ 阶方程、显式方程与高阶降阶法（补全大纲 `Équations d'ordre n`）

> [!info] 严格定义（讲义 P.3）：$n$ 阶常微分方程与显式化
> 1. **$n$ 阶常微分方程（Équation différentielle ordinaire d'ordre $n$）**：设未知函数 $x$ 取值于 $\mathbb{R}$（或更一般地取值于 $\mathbb{R}^d$），由隐式关系
> $$
> F\big(t, x(t), x'(t), \dots, x^{(n)}(t)\big) = 0
> $$
> 给出的方程称为 $n$ 阶常微分方程（其中只出现关于单个自变量 $t$ 的导数，故称“常”微分方程 *ordinaire*）。
> 2. **显式方程 / 已解方程（Équation différentielle résolue d'ordre $n$）**：若最高阶导数 $x^{(n)}$ 已被显式解出，写为
> $$
> x^{(n)} = f\big(t, x, x', \dots, x^{(n-1)}\big),
> $$
> 则称为**显式（已解）常微分方程**；否则称为**非显式方程（équation non-résolue）**。
>
> **注（与多元微积分隐函数定理的联系）**：对于非显式方程 $F(t, x, \dots, x^{(n)}) = 0$，若 $F$ 为 $C^1$ 映射且在某一点处关于最高阶导数分量的偏导数满足 $\frac{\partial F}{\partial x^{(n)}} \ne 0$，则由隐函数定理（Théorème des fonctions implicites），在该点邻域内可以局部将其显式化为 $x^{(n)} = f(t, x, \dots, x^{(n-1)})$；当 $\frac{\partial F}{\partial x^{(n)}} = 0$ 时则可能出现奇异解（solutions singulières）或分支现象。

为什么整个第 1 章的定理（Cauchy-Lipschitz、最大解、Gronwall、连续依赖性）**全部只针对一阶向量方程组 $X'(t) = \tilde{f}(t, X(t))$ 来叙述**？因为任何 $n$ 阶显式常微分方程都可以**完全等价地化为一阶向量方程组**！这是讲义 P.1 大纲中专门列出的核心条目 *Équations d'ordre $n$*。

> [!important] 定理（$n$ 阶显式常微分方程的标准降阶法与 Lipschitz 性质继承）
> 考虑标量 $n$ 阶显式方程及其初值问题（若 $x \in \mathbb{R}^d$，只需将下面每块替换为 $\mathbb{R}^d$，维数变为 $nd$）：
> $$
> \begin{cases}
> x^{(n)}(t) = f\big(t, x(t), x'(t), \dots, x^{(n-1)}(t)\big), \\
> x(t_0) = \alpha_0, \; x'(t_0) = \alpha_1, \; \dots, \; x^{(n-1)}(t_0) = \alpha_{n-1},
> \end{cases}
> $$
> 其中 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}$ 连续，$(t_0, \alpha_0, \dots, \alpha_{n-1}) \in U$。引入**状态向量（vecteur d'état）**：
> $$
> X(t) = \begin{pmatrix} x_1(t) \\ x_2(t) \\ \vdots \\ x_{n-1}(t) \\ x_n(t) \end{pmatrix} := \begin{pmatrix} x(t) \\ x'(t) \\ \vdots \\ x^{(n-2)}(t) \\ x^{(n-1)}(t) \end{pmatrix} \in \mathbb{R}^n, \qquad X_0 := \begin{pmatrix} \alpha_0 \\ \alpha_1 \\ \vdots \\ \alpha_{n-2} \\ \alpha_{n-1} \end{pmatrix},
> $$
> 并定义向量场 $\tilde{f} : U \to \mathbb{R}^n$ 为：
> $$
> \tilde{f}(t, X) = \tilde{f}(t, x_1, x_2, \dots, x_n) := \begin{pmatrix} x_2 \\ x_3 \\ \vdots \\ x_n \\ f(t, x_1, x_2, \dots, x_n) \end{pmatrix}.
> $$
> 则有如下两个核心等价结论：
> 1. **解的双向等价性**：函数 $x : I \to \mathbb{R}$（$I$ 为含 $t_0$ 的开区间）是上述 $n$ 阶 Cauchy 问题的 $C^n$ 解，**当且仅当** $X : I \to \mathbb{R}^n$ 是一阶向量型 Cauchy 问题
> $$
> \begin{cases}
> X'(t) = \tilde{f}\big(t, X(t)\big), \\
> X(t_0) = X_0
> \end{cases}
> $$
> 的 $C^1$ 解。此时还原标量解只需取第一分量：$x(t) = x_1(t)$。
> 2. **连续性与 Lipschitz 性质继承**：$\tilde{f}$ 在 $U$ 上连续 $\iff$ $f$ 在 $U$ 上连续；进一步地，$\tilde{f}$ 在 $U$ 上关于第二变量 $X \in \mathbb{R}^n$ 全局（或局部）Lipschitz，**当且仅当** $f$ 在 $U$ 上关于 $(x_1, \dots, x_n) \in \mathbb{R}^n$ 全局（或局部）Lipschitz。因此，只要 $f$ 对 $(x, x', \dots, x^{(n-1)})$ 局部 Lipschitz（例如 $f \in C^1(U)$），该 $n$ 阶 Cauchy 问题就存在唯一的最大解！

> [!note]- 折叠证明：高阶降阶的双向等价性与 Lipschitz 常数精确估计
> **1. 证明解的双向等价性**：
> - （$\implies$）若 $x \in C^n(I, \mathbb{R})$ 满足 $n$ 阶 Cauchy 问题，令 $X(t) = (x(t), x'(t), \dots, x^{(n-1)}(t))^\top$。因为 $x$ 是 $n$ 阶可导的，各分量 $x_k = x^{(k-1)}$ 均至少 $C^1$，且满足 $(t, X(t)) \in U$ 与 $X(t_0) = X_0$。逐分量求导：
>   - 对 $1 \le k \le n-1$：$x_k'(t) = x^{(k)}(t) = x_{k+1}(t)$；
>   - 对 $k = n$：$x_n'(t) = x^{(n)}(t) = f(t, x_1(t), \dots, x_n(t))$。
>   故 $X'(t) = \tilde{f}(t, X(t))$ 对所有 $t \in I$ 成立。
> - （$\Longleftarrow$）反之，若 $X(t) = (x_1(t), \dots, x_n(t))^\top$ 满足一阶系统 $X'(t) = \tilde{f}(t, X(t))$ 及初值 $X(t_0) = X_0$。因为 $\tilde{f}$ 连续且 $X$ 可导（从而连续），$X' = \tilde{f}(\cdot, X(\cdot))$ 连续，即 $X \in C^1(I, \mathbb{R}^n)$。由分量方程：
>   $$
>   x_1' = x_2, \quad x_2' = x_3, \quad \dots, \quad x_{n-1}' = x_n, \quad x_n' = f(t, x_1, \dots, x_n).
>   $$
>   由于 $x_2 \in C^1$，故 $x_1' = x_2 \in C^1 \implies x_1 \in C^2$；递推下去由归纳法立即得 $x_k = x_1^{(k-1)}$ 对所有 $1 \le k \le n$ 成立且 $x_1 \in C^{n-1}$；再由 $x_n = x_1^{(n-1)}$ 可导且 $x_n' = f(t, x_1, x_1', \dots, x_1^{(n-1)})$ 连续，得 $x_1 \in C^n(I, \mathbb{R})$ 且满足原 $n$ 阶方程与全部 $n$ 个初值条件。
>
> **2. 证明 Lipschitz 性质的双向继承**：
> 在 $\mathbb{R}^n$ 上选取无穷范数 $\lVert X \rVert_\infty := \max_{1 \le k \le n} \lvert x_k \rvert$（由于 $\mathbb{R}^n$ 上所有范数等价，Lipschitz 性质与局部 Lipschitz 性质的成立与否与所选范数无关，仅 Lipschitz 常数的数值随范数缩放）。
> 对任意 $(t, X), (t, Y) \in V \subset U$（其中 $V$ 为任意子集，例如 $V = U$ 或某局部邻域 $U_0$），直接计算差向量各分量：
> $$
> \tilde{f}(t, X) - \tilde{f}(t, Y) = \begin{pmatrix} x_2 - y_2 \\ \vdots \\ x_n - y_n \\ f(t, X) - f(t, Y) \end{pmatrix}.
> $$
> 因此：
> $$
> \lVert \tilde{f}(t, X) - \tilde{f}(t, Y) \rVert_\infty = \max\!\Big(\max_{2 \le k \le n} \lvert x_k - y_k \rvert,\; \lvert f(t, X) - f(t, Y) \rvert\Big).
> $$
> - （$\Longleftarrow$）若 $f$ 在 $V$ 上关于第二变量 $L$-Lipschitz（即 $\lvert f(t, X) - f(t, Y) \rvert \le L \lVert X - Y \rVert_\infty$），注意对每个 $2 \le k \le n$ 都有 $\lvert x_k - y_k \rvert \le \lVert X - Y \rVert_\infty$，于是：
> $$
> \lVert \tilde{f}(t, X) - \tilde{f}(t, Y) \rVert_\infty \le \max(1, L) \lVert X - Y \rVert_\infty,
> $$
> 即 $\tilde{f}$ 在 $V$ 上关于 $X$ 是 $\max(1, L)$-Lipschitz 的！
> - （$\implies$）反之，若 $\tilde{f}$ 在 $V$ 上关于 $X$ 是 $\tilde{L}$-Lipschitz 的，则最后一个分量自然受总范数控制：
> $$
> \lvert f(t, X) - f(t, Y) \rvert \le \lVert \tilde{f}(t, X) - \tilde{f}(t, Y) \rVert_\infty \le \tilde{L} \lVert X - Y \rVert_\infty.
> $$
> **特别提醒**：哪怕 $f$ 本身带有非常小的 Lipschitz 常数（如 $L = 0$），只要 $n \ge 2$，$\tilde{f}$ 的前 $n-1$ 个线性分量决定了 $\tilde{L} \ge 1$，但这完全不影响局部分析与全局存在性。$\blacksquare$

### 1.1.3 Cauchy 问题的三要素与解的严格定义

> [!info] 严格定义（讲义 P.3）：Cauchy 问题 (1.1) 与解的定义
> 一阶 **Cauchy 问题（Problème de Cauchy）** 记为：
> $$
> \begin{cases}
> x'(t) = f(t, x(t)), \\
> x(t_0) = x_0.
> \end{cases} \tag{1.1}
> $$
> 该问题的完整数学陈述包含以下**三项数据（les données）**：
> - **(i) 定义域开集**：$U \subset \mathbb{R} \times \mathbb{R}^n$ 是一个**开集（ensemble ouvert）**；常见典型情形为直积圆柱开集 $U = J \times \Omega$，其中 $J \subset \mathbb{R}$ 是开区间，$\Omega \subset \mathbb{R}^n$ 是开集；
> - **(ii) 右端向量场**：$f : U \to \mathbb{R}^n$ 是一个**连续映射（application continue）**，法语常称 *« membre de droite de l'équation différentielle »*；
> - **(iii) 初始条件（donnée initiale）**：一个落在定义域内部的点 $(t_0, x_0) \in U$。
>
> **解（Solution）的定义**：称映射 $u : I \to \mathbb{R}^n$ 是 Cauchy 问题 $(1.1)$ 的一个解，如果满足以下全部条件：
> 1. $I \subset \mathbb{R}$ 是一个**包含 $t_0$ 的开区间**（$t_0 \in I$）；
> 2. **图在开集内**：对一切 $t \in I$，有 $(t, u(t)) \in U$；
> 3. **可导与满足方程**：$u$ 在 $I$ 上处处可导，且对一切 $t \in I$ 满足 $u'(t) = f(t, u(t))$；
> 4. **满足初值**：$u(t_0) = x_0$。

为什么定义中要求了这么多看似“吹毛求疵”的拓扑条件？考场大题的证明第一步往往就卡在下面三个追问上：

> [!warning] 条件深度拆解：为什么 $U$ 必须开？$I$ 为什么是开区间？解自动具有什么正则性？
> 1. **为什么 $U \subset \mathbb{R} \times \mathbb{R}^n$ 必须是开集？**
>    - 若 $(t_0, x_0) \in U$ 落在边界上（例如 $U$ 是闭集或某处带边界），则可能既无法向左也无法向右在 $t_0$ 的双向邻域内保证 $(t, u(t)) \in U$，甚至连构建局部存在性的安全闭圆柱 $[t_0-a, t_0+a] \times \overline{B(x_0, r)} \subset U$ 都做不到。开集性保证每一个点 $(t_0, x_0) \in U$ 周围在时间和空间两个方向上都有正半径的“安全活动空间”。
> 2. **为什么规定解的定义域 $I$ 是“区间”而非一般开集？**
>    - 若 $I$ 不是区间（比如两个不连通的开区间 $]0, 1[ \, \cup \, ]2, 3[$），则在 $]2, 3[$ 这一支上可以独立任意更换积分常数，根本谈不上“初值 $x(t_0) = x_0$ 唯一决定整个轨迹”！连通性（在 $\mathbb{R}$ 中等价于区间）是唯一性与粘合引理（见 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]）的生命线。
> 3. **为什么要求“可导”就自动送你 $C^1$ 正则性（Bootstrap 效应）？**
>    - 定义只要求 $u$ 在 $I$ 上可导，因此 $u$ 连续；而 $f$ 在 $U$ 上连续，于是复合函数 $t \mapsto f(t, u(t))$ 连续。由方程 $u'(t) = f(t, u(t))$ 立刻推出 $u'$ 连续，即 **$u \in C^1(I, \mathbb{R}^n)$ 自动成立**！更一般地，用数学归纳法可得：若 $f \in C^k(U, \mathbb{R}^n)$（$k \ge 0$），则任意解自动满足 $u \in C^{k+1}(I, \mathbb{R}^n)$（称为正则性提升 *effet régularisant* / *bootstrap*）。

> [!quote] 原讲义 P.3–4 排版勘误标注 (`Errata P.3–4`)
> - **P.3 倒数第 1 行**：原文 `u'(t) = f(t, u(t) pour tout t ∈ I` 遗漏了右括号 `)`，完整公式应为 $u'(t) = f(t, u(t))$。
> - **P.4–6 多处重音与拼写缺失**：原讲义 LaTeX 源码在编译时丢失了若干带重音字母，如 `par rapport  la` 实为 `par rapport à la`、`probleme` 实为 `problème`、`in point fixe` 实为 `un point fixe`、`hypothèses` 被断字符打断。
> - **P.4 公式编号跳跃**：[[#^def-1-1|定义 1.1]] 中为 $(1.2)$，[[#^lem-1-2|引理 1.2]] 中直接跳至 $(1.4)$（缺少 $(1.3)$）。本笔记按原讲义实际编号保留 $(1.1), (1.2), (1.4)$，以便对照查证。

---

## §1.2 存在性与唯一性：Lipschitz 条件、Banach 不动点与 Cauchy-Lipschitz 定理 `[PDF原文精讲 + 省略证明补全]`

### 1.2.1 全局 Lipschitz、局部 Lipschitz、紧集刻画与 $C^1$ 实用判别法

> [!info] Définition 1.1（讲义 P.4）：关于第二变量的全局与局部 Lipschitz 条件
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，映射 $f : U \to \mathbb{R}^n$。
> 1. **全局 Lipschitz（Globalement Lipschitz par rapport à la deuxième variable）**：如果存在常数 $L > 0$（注：允许 $L \ge 0$，取正数只是为避免分母为零），使得对一切 $(t, x), (t, y) \in U$（注意是**同一个时刻 $t$** 下的两个状态 $x, y$！），均有：
> $$
> \lVert f(t, x) - f(t, y) \rVert \le L \lVert x - y \rVert, \tag{1.2}
> $$
> 则称 $f$ 在 $U$ 上关于第二变量（全局）Lipschitz。
> 2. **局部 Lipschitz（Localement Lipschitz par rapport à la deuxième variable）**：如果对任意一点 $(t_0, x_0) \in U$，都存在包含它的开邻域 $U_0 \subset U$（注：讲义写 `un voisinage U_0 ⊂ U`），使得 $f$ 在 $U_0$ 上关于第二变量是（全局）Lipschitz 的（即存在依赖 $U_0$ 的常数 $L_{U_0} > 0$，使不等式 $(1.2)$ 对一切 $(t, x), (t, y) \in U_0$ 成立），则称 $f$ 在 $U$ 上关于第二变量局部 Lipschitz。
>
> **关键注意**：该条件**只要求关于状态变量 $x$（第二变量）Lipschitz**，关于时间变量 $t$（第一变量）只需要在 $(t, x)$ 上联合连续即可！例如 $f(t, x) = \sqrt{\lvert t \rvert} \cdot x$ 在 $t=0$ 处关于 $t$ 不可导也不 Lipschitz，但它关于 $x$ 全局连续且满足 $\lvert f(t, x) - f(t, y) \rvert = \sqrt{\lvert t \rvert} \lvert x - y \rvert$，因此在 $\mathbb{R} \times \mathbb{R}$ 上是关于 $x$ 局部 Lipschitz 的。

^def-1-1

讲义 P.4 在 [[#^def-1-1|Définition 1.1]] 之后随即给出了一个极为重要却没有给出证明的等价刻画（*Remarquons que...*），以及做题时最常用的 $C^1$ 判别法。下面把这两个核心性质完整补全！

> [!important] 性质 1.1（紧集等价刻画，讲义 P.4 Remarque）与性质 1.2（$C^1$ 充分判别法）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，且 $f : U \to \mathbb{R}^n$ 连续。
> 1. **紧集等价刻画**：$f$ 在 $U$ 上关于第二变量局部 Lipschitz，**当且仅当**对任意紧集 $K \subset U$，存在常数 $L_K > 0$，使得对一切 $(t, x), (t, y) \in K$，都有：
> $$
> \lVert f(t, x) - f(t, y) \rVert \le L_K \lVert x - y \rVert.
> $$
> 2. **$C^1$ 实用判别法**：若 $f$ 在 $U$ 上关于空间变量 $x$ 的一阶偏导数 $\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_n}$ 均存在且在 $U$ 上联合连续（特别地，若 $f \in C^1(U, \mathbb{R}^n)$），则 $f$ 在 $U$ 上关于第二变量必局部 Lipschitz。

^pty-1-1

> [!note]- 折叠证明：紧集等价刻画（反证法+有限空间连续有界性）与 $C^1$ 中值不等式证明
> **（一）证明紧集等价刻画**：
> - **（$\Longleftarrow$ 充分性）**：设对任意紧集 $K \subset U$，$f$ 在 $K$ 上关于 $x$ 是 $L_K$-Lipschitz 的。任取 $(t_0, x_0) \in U$，因为 $U$ 是开集，存在 $a > 0, r > 0$ 使得闭圆柱
> $$
> K := [t_0 - a, t_0 + a] \times \overline{B(x_0, r)} \subset U.
> $$
> 在有限维空间 $\mathbb{R} \times \mathbb{R}^n$ 中，$K$ 是有界闭集，因而是**紧集**。于是 $f$ 在 $K$ 上满足 Lipschitz 不等式 $(1.2)$，取开邻域 $U_0 := \,]t_0 - a, t_0 + a[\, \times B(x_0, r) \subset K \subset U$，则 $f$ 在 $U_0$ 上关于 $x$ 是 Lipschitz 的。因此 $f$ 局部 Lipschitz。
> - **（$\implies$ 必要性——考场经典反证法）**：假设 $f$ 在 $U$ 上连续且关于第二变量局部 Lipschitz，取定任意紧集 $K \subset U$。用反证法：假设不存在满足条件的统一常数 $L_K$，则对每一个正整数 $k \in \mathbb{N}^*$，都存在一对点 $(t_k, x_k), (t_k, y_k) \in K$，使得：
> $$
> \lVert f(t_k, x_k) - f(t_k, y_k) \rVert > k \lVert x_k - y_k \rVert. \tag{*}
> $$
> 首先，由于 $f$ 在紧集 $K$ 上连续，故 $f$ 在 $K$ 上有界：记 $M := \sup_{(t, z) \in K} \lVert f(t, z) \rVert < +\infty$。代入 $(*)$ 式立即得到：
> $$
> \lVert x_k - y_k \rVert < \frac{\lVert f(t_k, x_k) - f(t_k, y_k) \rVert}{k} \le \frac{2M}{k} \xrightarrow{k \to \infty} 0.
> $$
> 其次，因为 $(t_k, x_k) \in K$ 且 $K$ 紧，由 Bolzano-Weierstrass 定理，存在子列 $\{(t_{k_j}, x_{k_j})\}_{j \ge 1}$ 收敛于某个极限点 $(\bar{t}, \bar{x}) \in K \subset U$。又因为 $\lVert y_{k_j} - x_{k_j} \rVert \to 0$，三角形不等式给出 $(t_{k_j}, y_{k_j}) \to (\bar{t}, \bar{x})$（这两个点列趋于**同一个**极限点！）。
> 现在对极限点 $(\bar{t}, \bar{x}) \in U$ 应用“局部 Lipschitz”假设：存在 $(\bar{t}, \bar{x})$ 的开邻域 $U_0 \subset U$ 和常数 $L_0 > 0$，使 $f$ 在 $U_0$ 上关于第二变量 $L_0$-Lipschitz。由于 $(t_{k_j}, x_{k_j})$ 和 $(t_{k_j}, y_{k_j})$ 都收敛到 $(\bar{t}, \bar{x})$，当 $j$ 足够大时，**两个点同时落入同一个邻域 $U_0$ 内**！从而有：
> $$
> \lVert f(t_{k_j}, x_{k_j}) - f(t_{k_j}, y_{k_j}) \rVert \le L_0 \lVert x_{k_j} - y_{k_j} \rVert.
> $$
> 但当 $k_j > L_0$ 时这与 $(*)$ 式 $\lVert f(t_{k_j}, x_{k_j}) - f(t_{k_j}, y_{k_j}) \rVert > k_j \lVert x_{k_j} - y_{k_j} \rVert$ 矛盾（注意由 $(*)$ 的严格大于号必有 $x_{k_j} \ne y_{k_j}$）。矛盾证毕！
>
> **（二）证明 $C^1$ 实用判别法**：
> 任取 $(t_0, x_0) \in U$。由 $U$ 是开集，选取 $a > 0, r > 0$ 使得紧圆柱 $K := [t_0 - a, t_0 + a] \times \overline{B(x_0, r)} \subset U$，令开邻域 $U_0 := \,]t_0 - a, t_0 + a[\, \times B(x_0, r)$。
> 记 $D_x f(t, z) \in \mathcal{L}(\mathbb{R}^n, \mathbb{R}^n)$ 为 $f$ 关于空间变量 $x$ 的偏微分（其矩阵就是 Jacobian 矩阵 $\big(\frac{\partial f_i}{\partial x_j}(t, z)\big)$）。因为偏导数在 $U$ 上连续，所以 $(t, z) \mapsto \lVert D_x f(t, z) \rVert_{\mathrm{op}}$ 在紧集 $K$ 上连续且有界：
> $$
> L := \sup_{(t, z) \in K} \lVert D_x f(t, z) \rVert_{\mathrm{op}} < +\infty.
> $$
> 关键一步在于**凸性（convexité）**：球 $B(x_0, r)$ 是凸集！于是对任意 $(t, x), (t, y) \in U_0$，连接 $x$ 与 $y$ 的整条线段
> $$
> \gamma(\theta) := (1 - \theta)x + \theta y, \quad \theta \in [0, 1]
> $$
> 完全包含在 $B(x_0, r)$ 中，从而 $(t, \gamma(\theta)) \in U_0 \subset K$ 对一切 $\theta \in [0, 1]$ 成立。构造辅助函数 $\varphi(\theta) := f(t, (1 - \theta)x + \theta y)$，则 $\varphi \in C^1([0, 1], \mathbb{R}^n)$ 且 $\varphi'(\theta) = D_x f(t, \gamma(\theta))(y - x)$。由微积分基本定理：
> $$
> \lVert f(t, y) - f(t, x) \rVert = \lVert \varphi(1) - \varphi(0) \rVert = \left\lVert \int_0^1 D_x f(t, \gamma(\theta))(y - x)\,d\theta \right\rVert \le \int_0^1 \lVert D_x f(t, \gamma(\theta)) \rVert_{\mathrm{op}} \lVert y - x \rVert\,d\theta \le L \lVert y - x \rVert.
> $$
> 因此 $f$ 在 $U_0$ 上关于第二变量 $L$-Lipschitz。$\blacksquare$

> [!warning] 两个极易丢分的精细陷阱
> 1. **为什么紧集刻画证明中“直接用有限开覆盖取 $\max_i L_i$”会失败？** 因为在有限覆盖 $K \subset \bigcup_{i=1}^m U_i$ 中，点 $(t, x)$ 可能在 $U_1$ 里而 $(t, y)$ 在 $U_2$ 里，它们俩可能不属于同一个 $U_i$，从而无法直接套用任何一个局部 Lipschitz 不等式！必须像上面反证法那样利用 $f$ 在紧集 $K$ 上的有界性，先迫使 $\lVert x_k - y_k \rVert \to 0$，再让它们同时掉进极限点的同一个邻域 $U_0$ 中（这里其实悄悄用到了 $f$ 在 $U$ 上**连续**）。
> 2. **$C^1$ 只是充分条件，不是必要条件！** 典型例子是 $f(t, x) = \lvert x \rvert$：它在 $x = 0$ 处不可导（更非 $C^1$），却满足三角不等式 $\big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x - y \rvert$，在整个 $\mathbb{R} \times \mathbb{R}$ 上关于 $x$ 是全局 $1$-Lipschitz 的！

---

### 1.2.2 积分等价引理、Banach 不动点定理与 Cauchy-Lipschitz 定理完整证明

> [!tip] 核心思想：为什么先变成积分方程再找不动点？
> 微分算子 $\frac{d}{dt}$ 是“无界算子”——两个函数在 $\lVert \cdot \rVert_\infty$ 意义下非常接近，它们的导数却可以相差十万八千里（比如 $\frac{1}{k} \sin(k^2 t) \to 0$ 但导数 $k \cos(k^2 t)$ 剧烈震荡发散）。相反，积分算子 $\int_{t_0}^t (\cdot)\,ds$ 是“平滑且收缩的”：只要把区间长度 $\delta$ 缩得足够小，积分算子就会变成严格压缩映射，从而把微分方程转化为在完备空间 $C([t_0-\delta, t_0+\delta], \mathbb{R}^n)$ 中寻找**唯一不动点**的问题！

> [!important] Lemme 1.2（讲义 P.4：Forme intégrale / 积分等价形式）
> 设 $I \subset \mathbb{R}$ 是一个包含 $t_0$ 的非空开区间（若允许闭区间解，则只需 $I$ 为包含 $t_0$ 的非退化区间），且 $u : I \to \mathbb{R}^n$ 满足 $(t, u(t)) \in U$ 对一切 $t \in I$ 成立。则：
> $u$ 是 Cauchy 问题 $(1.1)$ 在区间 $I$ 上的解，**当且仅当** $u \in C(I, \mathbb{R}^n)$ 且满足积分方程：
> $$
> u(t) = x_0 + \int_{t_0}^t f(s, u(s))\,ds, \qquad \forall t \in I. \tag{1.4}
> $$
> 若将右端记为算子 $(Tu)(t) := x_0 + \int_{t_0}^t f(s, u(s))\,ds$，则 Cauchy 问题的解恰好就是积分算子 $T$ 的**不动点（point fixe）**，即 $u = Tu$。

^lem-1-2

> [!note]- 折叠证明：Lemme 1.2 双向等价
> - **（$\implies$）**：设 $u$ 是 $(1.1)$ 在区间 $I$ 上的解。则 $u$ 在 $I$ 上可导，故必连续，即 $u \in C(I, \mathbb{R}^n)$。由 $f$ 在 $U$ 上连续及 $(s, u(s)) \in U$，复合函数 $s \mapsto f(s, u(s)) = u'(s)$ 在 $I$ 上连续。对任意 $t \in I$，在 $t_0$ 与 $t$ 之间应用向量值函数的微积分基本定理（即逐分量积分）：
> $$
> u(t) - u(t_0) = \int_{t_0}^t u'(s)\,ds = \int_{t_0}^t f(s, u(s))\,ds.
> $$
> 代入初值 $u(t_0) = x_0$，即得 $u(t) = x_0 + \int_{t_0}^t f(s, u(s))\,ds$。
> - **（$\Longleftarrow$）**：反之，设 $u \in C(I, \mathbb{R}^n)$ 满足 $(1.4)$ 式与 $(t, u(t)) \in U$。
>   1. 取 $t = t_0$ 得 $u(t_0) = x_0 + \int_{t_0}^{t_0} f(s, u(s))\,ds = x_0$，满足初值条件；
>   2. 由于 $u$ 连续且 $f$ 连续，被积函数 $s \mapsto f(s, u(s))$ 在 $I$ 上连续。由微积分基本定理（原函数定理），变上限积分 $t \mapsto \int_{t_0}^t f(s, u(s))\,ds$ 在 $I$ 上处处可导（在闭区间端点为单侧可导），且其导数为 $f(t, u(t))$。对 $(1.4)$ 两端求导即得 $u'(t) = f(t, u(t))$ 对一切 $t \in I$ 成立。$\blacksquare$

> [!important] Théorème 1.3（讲义 P.4：Théorème du point fixe de Banach / Banach 不动点定理）
> 设 $(E, d)$ 是一个**完备度量空间（espace métrique complet）**（非空）。若映射 $T : E \to E$ 是一个**压缩映射（contraction）**，即存在常数 $K \in \,]0, 1[$（注：讲义写 `$K \in ]0, 1[$`，其实 $K = 0$ 时 $T$ 为常值映射也显然成立），使得：
> $$
> d(Tx, Ty) \le K d(x, y), \qquad \forall x, y \in E,
> $$
> 则：
> 1. **存在性与唯一性**：$T$ 在 $E$ 中存在**唯一不动点** $x^* \in E$（即 $Tx^* = x^*$）；
> 2. **Picard 迭代全局收敛性**：对任意初始点 $x_0 \in E$，定义迭代序列 $x_{k+1} = T x_k$（即 $x_k = T^k x_0$），必有 $\lim_{k \to \infty} T^k x_0 = x^*$，并且具有几何速度误差估计：
> $$
> d(x_k, x^*) \le \frac{K^k}{1 - K} d(x_1, x_0) \quad (\text{先验估计}), \qquad d(x_k, x^*) \le \frac{K}{1 - K} d(x_k, x_{k-1}) \quad (\text{后验估计}).
> $$

^th-1-3

> [!note]- 折叠证明：Banach 不动点定理完整证明（唯一性 + Cauchy 列 + 误差估计）
> **第一步：证明唯一性**。
> 设 $x^*, y^* \in E$ 都是 $T$ 的不动点，即 $Tx^* = x^*$ 且 $Ty^* = y^*$。则：
> $$
> d(x^*, y^*) = d(Tx^*, Ty^*) \le K d(x^*, y^*) \implies (1 - K) d(x^*, y^*) \le 0.
> $$
> 因为 $K \in \,]0, 1[$，故 $1 - K > 0$，从而 $d(x^*, y^*) \le 0$，结合非负性只能 $d(x^*, y^*) = 0$，即 $x^* = y^*$。
>
> **第二步：构造 Picard 迭代并证明其为 Cauchy 序列**。
> 任取 $x_0 \in E$，令 $x_{k+1} := T x_k = T^{k+1} x_0$（$k \ge 0$）。对所有 $k \ge 0$，归纳可得相邻两项的距离呈指数衰减：
> $$
> d(x_{k+1}, x_k) = d(Tx_k, Tx_{k-1}) \le K d(x_k, x_{k-1}) \le \dots \le K^k d(x_1, x_0).
> $$
> 对任意整数 $m > k \ge 0$，利用三角不等式与等比级数求和：
> $$
> d(x_m, x_k) \le \sum_{j=k}^{m-1} d(x_{j+1}, x_j) \le \sum_{j=k}^{m-1} K^j d(x_1, x_0) = K^k \frac{1 - K^{m-k}}{1 - K} d(x_1, x_0) \le \frac{K^k}{1 - K} d(x_1, x_0). \tag{**}
> $$
> 由于 $0 < K < 1$，当 $k \to \infty$ 时 $\frac{K^k}{1 - K} d(x_1, x_0) \to 0$，故 $\{x_k\}_{k \ge 0}$ 是 $(E, d)$ 中的 **Cauchy 序列**。
>
> **第三步：利用完备性取极限并验证不动点**。
> 因为 $(E, d)$ 完备，存在极限 $x^* \in E$ 使得 $\lim_{k \to \infty} x_k = x^*$。注意 $T$ 是 Lipschitz 映射（常数为 $K$），因而 $T$ 在 $E$ 上**连续**。对迭代关系 $x_{k+1} = T x_k$ 两边令 $k \to \infty$，得：
> $$
> x^* = \lim_{k \to \infty} x_{k+1} = \lim_{k \to \infty} T x_k = T\left(\lim_{k \to \infty} x_k\right) = T x^*,
> $$
> 故 $x^*$ 是 $T$ 的不动点！最后，在 $(**)$ 式中固定 $k$ 令 $m \to \infty$（利用度量 $d(\cdot, x_k)$ 的连续性），立刻得到先验误差估计 $d(x^*, x_k) \le \frac{K^k}{1 - K} d(x_1, x_0)$；同理把 $x_0$ 换为 $x_{k-1}$ 并取 $1$ 步（或写 $d(x^*, x_k) = d(Tx^*, Tx_{k-1}) \le K d(x^*, x_{k-1}) \le K d(x^*, x_k) + K d(x_k, x_{k-1})$）即得后验估计 $d(x^*, x_k) \le \frac{K}{1 - K} d(x_k, x_{k-1})$。$\blacksquare$

> [!warning] Banach 不动点定理的三个条件缺一不可（考场经典反例）
> - **缺完备性**：$E = \,]0, 1]$（配备通常距离），$T(x) = \frac{x}{2}$。$T : E \to E$ 是 $\frac{1}{2}$-压缩映射，但在 $E$ 内无不动点（“不动点” $0 \notin E$）。
> - **将 $K < 1$ 弱化为 $d(Tx, Ty) < d(x, y)$**：$E = [0, +\infty[$，$T(x) = x + e^{-x}$。注意到 $T'(x) = 1 - e^{-x} \in [0, 1[$，故 $\lvert T(x) - T(y) \rvert < \lvert x - y \rvert$（$\forall x \ne y$），但 $T(x) > x$ 永远没有不动点！（因为 $\sup T' = 1$，压缩比不够严格）。
> - **未验证自映射 $T(E) \subset E$**：若只证明压缩性而不证明 $T$ 把闭球映射到自身内部，迭代序列可能直接跑出定义域 $U$ 外而无法继续迭代——这正是下面证明 Cauchy-Lipschitz 时必须小心地选取 $\delta$ 使 $\lVert Tu(t) - x_0 \rVert \le r$ 的根本原因！

现在我们可以给出全章最核心定理的完整、无懈可击的证明！

> [!important] Théorème 1.1（讲义 P.4：Théorème de Cauchy-Lipschitz / 局部存在唯一性定理）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ **连续**（讲义正文 P.3 已规定 $f$ 连续，P.4 定理陈述中简记为局部 Lipschitz）且在 $U$ 上关于第二变量**局部 Lipschitz**。
> 则对任意初值 $(t_0, x_0) \in U$，存在 $\delta > 0$，使得 Cauchy 问题 $(1.1)$ 在闭区间 $[t_0 - \delta, t_0 + \delta]$ 上（从而在开区间 $]t_0 - \delta, t_0 + \delta[$ 上）存在**唯一**的解。

^th-1-1

> [!note]- 折叠证明：Théorème 1.1（Cauchy-Lipschitz 局部存在唯一性）逐行完整证明
> 整个证明分为四个严谨步骤，也是 L2 期中/期末必考的长证明模板：
>
> **第一步：构造紧致安全圆柱（Cylindre de sécurité）与提取一致常数 $M, L$**。
> 因为 $(t_0, x_0) \in U$ 且 $U$ 是 $\mathbb{R} \times \mathbb{R}^n$ 中的开集，存在 $a > 0$ 与 $r > 0$，使得紧闭圆柱
> $$
> Q := [t_0 - a, t_0 + a] \times \overline{B(x_0, r)} \subset U.
> $$
> 1. 由于 $f$ 在紧集 $Q$ 上连续，故 $f$ 在 $Q$ 上有界：
> $$
> M := \sup_{(t, x) \in Q} \lVert f(t, x) \rVert < +\infty.
> $$
> 2. 由[[#^pty-1-1|性质 1.1]]（局部 Lipschitz 的紧集刻画），存在常数 $L > 0$ 使得对一切 $(t, x), (t, y) \in Q$：
> $$
> \lVert f(t, x) - f(t, y) \rVert \le L \lVert x - y \rVert.
> $$
> （注：更直接地，第一步取 $a, r$ 时也可直接取在 $(t_0, x_0)$ 的局部 Lipschitz 邻域 $U_0$ 内部，这样连[[#^pty-1-1|性质 1.1]] 都无需提前调用。）
>
> **第二步：构造完备度量空间 $(E_\delta, d_\infty)$**。
> 设 $0 < \delta \le a$（具体大小在第三步选定）。考虑空间 $C([t_0 - \delta, t_0 + \delta], \mathbb{R}^n)$，赋予一致收敛范数（即无穷范数）与诱导度量：
> $$
> d_\infty(u, v) := \lVert u - v \rVert_\infty = \sup_{t \in [t_0 - \delta, t_0 + \delta]} \lVert u(t) - v(t) \rVert.
> $$
> 在其中定义以常值函数 $t \mapsto x_0$ 为中心、半径为 $r$ 的闭球：
> $$
> E_\delta := \Big\{ u \in C([t_0 - \delta, t_0 + \delta], \mathbb{R}^n) \;\Big|\; \forall t \in [t_0 - \delta, t_0 + \delta],\; \lVert u(t) - x_0 \rVert \le r \Big\}.
> $$
> - 一方面，$E_\delta$ 非空（常值函数 $u_0(t) \equiv x_0 \in E_\delta$），且因为 $\mathbb{R}^n$ 完备，函数空间 $\big(C([t_0 - \delta, t_0 + \delta], \mathbb{R}^n), d_\infty\big)$ 是**完备度量空间**（一致收敛的连续函数列的极限仍连续）。
> - 另一方面，$E_\delta$ 是完备空间中的**闭子集**：若 $\{u_k\} \subset E_\delta$ 在 $d_\infty$ 下收敛于 $u$，则对每个 $t$ 有 $\lVert u(t) - x_0 \rVert = \lim_{k \to \infty} \lVert u_k(t) - x_0 \rVert \le r$，故 $u \in E_\delta$。完备度量空间的闭子集仍完备，因此 **$(E_\delta, d_\infty)$ 是非空完备度量空间**。
>
> **第三步：构造 Picard 积分算子并精确选取收缩尺度 $\delta$**。
> 对任意 $u \in E_\delta$ 与任意 $t \in [t_0 - \delta, t_0 + \delta]$，均有 $(t, u(t)) \in [t_0 - a, t_0 + a] \times \overline{B(x_0, r)} = Q \subset U$，因此积分算子
> $$
> (Tu)(t) := x_0 + \int_{t_0}^t f(s, u(s))\,ds, \qquad t \in [t_0 - \delta, t_0 + \delta]
> $$
> 良定义，且因为 $s \mapsto f(s, u(s))$ 连续，变上限积分给出 $Tu \in C([t_0 - \delta, t_0 + \delta], \mathbb{R}^n)$（实际上甚至 $C^1$）。
> 现在**选取参数 $\delta$**：
> $$
> \delta := \min\!\left(a,\; \frac{r}{2(M + 1)},\; \frac{1}{2L}\right) > 0.
> $$
> （之所以在分母写 $M+1$，是为了防止 $f \equiv 0$ 导致 $M = 0$ 时出现除以零；只用 $\frac{r}{M+1}$ 即可，加个 $2$ 还能留出严格余量 $\le \frac{r}{2} < r$。）
> 下面验证 $T$ 满足 Banach 定理的两个条件：
> 1. **自映射 $T(E_\delta) \subset E_\delta$**：对任意 $u \in E_\delta$ 及任意 $t \in [t_0 - \delta, t_0 + \delta]$，由积分三角不等式：
> $$
> \lVert (Tu)(t) - x_0 \rVert = \left\lVert \int_{t_0}^t f(s, u(s))\,ds \right\rVert \le \left\lvert \int_{t_0}^t \lVert f(s, u(s)) \rVert\,ds \right\rvert \le M \lvert t - t_0 \rvert \le M \delta \le \frac{M}{M+1}\cdot\frac{r}{2} < r.
> $$
> 故 $Tu \in E_\delta$。
> 2. **压缩性（$1/2$-contraction）**：对任意 $u, v \in E_\delta$ 及任意 $t \in [t_0 - \delta, t_0 + \delta]$，由于 $(s, u(s)), (s, v(s)) \in Q$，应用 Lipschitz 估计：
> $$
> \lVert (Tu)(t) - (Tv)(t) \rVert = \left\lVert \int_{t_0}^t \big(f(s, u(s)) - f(s, v(s))\big)\,ds \right\rVert \le \left\lvert \int_{t_0}^t L \lVert u(s) - v(s) \rVert\,ds \right\rvert \le L \lvert t - t_0 \rvert\, d_\infty(u, v) \le L \delta \, d_\infty(u, v).
> $$
> 两端关于 $t \in [t_0 - \delta, t_0 + \delta]$ 取上确界，结合 $\delta \le \frac{1}{2L}$ 得：
> $$
> d_\infty(Tu, Tv) \le \frac{1}{2} d_\infty(u, v), \qquad \forall u, v \in E_\delta.
> $$
>
> **第四步：由 Banach 定理得局部存在性，并补全“无条件唯一性”**。
> 由 Banach 不动点定理（[[#^th-1-3|Théorème 1.3]]），$T$ 在 $E_\delta$ 中存在**唯一不动点** $u \in E_\delta$。由 [[#^lem-1-2|Lemme 1.2]]（等价积分方程），$u$ 即为 $(1.1)$ 在 $[t_0 - \delta, t_0 + \delta]$ 上的一个解（限制到开区间 $]t_0 - \delta, t_0 + \delta[$ 即严格符合 [[#1.1.3 Cauchy 问题的三要素与解的严格定义|§1.1]] 的解定义）。
>
> **关键细节（很多教材略过但必须会写！）：为什么不存在一个“跑出了 $E_\delta$（即中途穿出球 $\overline{B(x_0, r)}$）的别的解 $v$”？**
> 设 $v : [t_0 - \delta, t_0 + \delta] \to \mathbb{R}^n$ 是 $(1.1)$ 的任意解（尚未假设 $v \in E_\delta$，只知 $(t, v(t)) \in U$）。我们断言必有 $v \in E_\delta$。用反证法考察右半区间 $[t_0, t_0 + \delta]$（左半区间同理）：若集合 $A := \{t \in [t_0, t_0 + \delta] \mid \lVert v(t) - x_0 \rVert > r\}$ 非空，令 $t^* := \inf A$。因为 $v$ 连续且 $\lVert v(t_0) - x_0 \rVert = 0 < r$，故 $t^* > t_0$，且由连续性必有 $\lVert v(t^*) - x_0 \rVert = r$，同时对一切 $s \in [t_0, t^*]$ 均有 $\lVert v(s) - x_0 \rVert \le r$，从而 $(s, v(s)) \in Q$。此时把 [[#^lem-1-2|Lemme 1.2]] 用在 $[t_0, t^*]$ 上：
> $$
> r = \lVert v(t^*) - x_0 \rVert = \left\lVert \int_{t_0}^{t^*} f(s, v(s))\,ds \right\rVert \le M (t^* - t_0) \le M \delta \le \frac{r}{2} < r,
> $$
> 矛盾！同理 $[t_0 - \delta, t_0]$ 上也不可能越出 $\overline{B(x_0, r)}$。因此任何在 $[t_0 - \delta, t_0 + \delta]$ 上的解都自动满足 $v \in E_\delta$，从而由 $T$ 在 $E_\delta$ 内不动点的唯一性得出 $v = u$！
>
> **关于闭区间 $[t_0-\delta, t_0+\delta]$ 与开区间 $]t_0-\delta, t_0+\delta[$ 的衔接说明**：Théorème 1.1 的框中写作“定义在 $[t_0 - \delta, t_0 + \delta]$ 上”，这是因为证明中必须在紧区间上用 $d_\infty$ 构造完备空间；若要严格匹配 [[#1.1.3 Cauchy 问题的三要素与解的严格定义|§1.1]] 定义中的开区间要求，只需在最终结论中将 $u$ 限制到 $]t_0 - \delta, t_0 + \delta[$ 即可（且由唯一性，其实在 $[t_0 - \delta, t_0 + \delta]$ 与 $]t_0 - \delta, t_0 + \delta[$ 上的解都唯一，在端点处由连续性唯一确定）。$\blacksquare$

> [!tip] 证明中尺度 $\delta$ 的物理与数值意义（为什么需要两个限制？）
> 注意公式 $\delta = \min\!\big(a,\; \frac{r}{2(M+1)},\; \frac{1}{2L}\big)$ 中的两项分水岭：
> - $\delta \le \frac{r}{2(M+1)}$ 负责**空间安全（不撞墙）**：哪怕速度一直开到最大 $M$，在时间 $\delta$ 内走过的路程也到不了边界球面 $\partial B(x_0, r)$；
> - $\delta \le \frac{1}{2L}$ 负责**压缩性（迭代必收敛）**：在构造性证明中，序列 $u_0(t) \equiv x_0$，$u_{k+1}(t) = x_0 + \int_{t_0}^t f(s, u_k(s))\,ds$ 称为 **Picard 逐次逼近（itérés de Picard）**。事实上可以证明，即便不用 $L \delta < 1$，由于 $k$ 次积分自带 $\frac{(L\lvert t-t_0\rvert)^k}{k!}$ 的阶乘衰减，Picard 序列实际上只要满足 $\delta \le \min(a, \frac{r}{M})$ 就能在 $[t_0-\delta, t_0+\delta]$ 上一致收敛！但用 $L \delta \le \frac{1}{2}$ 配合 Banach 定理是最简洁标准、L2 考试最推荐的写法。

---

### 1.2.3 经典反例剖析：Peano 非唯一现象与仅连续时的存在性

当 $f$ **连续但不是局部 Lipschitz** 时，Cauchy 问题的解还会存在吗？还会唯一吗？

> [!info] 补充定理（Théorème de Peano-Arzelà，仅连续时的局部存在性）
> 若 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ **仅连续**（不要求局部 Lipschitz），则对任意 $(t_0, x_0) \in U$，Cauchy 问题 $(1.1)$ **至少存在一个局部解**（证明在更高阶课程中通常使用 Arzelà-Ascoli 定理与 Euler 折线逼近法），但**不再保证唯一性**！

> [!warning] 教科书级核心反例：Peano 漏斗（$x' = 2\sqrt{\lvert x \rvert},\; x(0) = 0$）
> 考虑全空间 $U = \mathbb{R} \times \mathbb{R}$ 上的自治 Cauchy 问题：
> $$
> \begin{cases}
> x'(t) = 2\sqrt{\lvert x(t) \rvert}, \\
> x(0) = 0.
> \end{cases}
> $$
> 1. **连续但非局部 Lipschitz**：函数 $f(t, x) = 2\sqrt{\lvert x \rvert}$ 在 $\mathbb{R} \times \mathbb{R}$ 上显然连续；但在 $x = 0$ 的任意邻域内，差商比
> $$
> \frac{\lvert f(t, x) - f(t, 0) \rvert}{\lvert x - 0 \rvert} = \frac{2\sqrt{\lvert x \rvert}}{\lvert x \rvert} = \frac{2}{\sqrt{\lvert x \rvert}} \xrightarrow{x \to 0} +\infty,
> $$
> 不可能有上界，因此 $f$ 在任何包含 $(t, 0)$ 的开邻域上都**不是局部 Lipschitz 的**（直觉上切线斜率在 $x=0$ 处垂直）。
> 2. **无穷多条全局 $C^1(\mathbb{R})$ 解（“Peano 漏斗 / Faisceau de Peano”）**：
>    显然常值函数 $u_0(t) \equiv 0$ 是一个解。但同时，对任意选取的“起跳时刻” $\alpha \ge 0$ 与“着陆时刻” $\beta \le 0$，定义分段函数：
>    $$
>    u_{\beta, \alpha}(t) := \begin{cases}
>    -(t - \beta)^2, & t < \beta, \\
>    0, & \beta \le t \le \alpha, \\
>    (t - \alpha)^2, & t > \alpha.
>    \end{cases}
>    $$
>    我们来逐段验证：
>    - 对 $t > \alpha$：$u'_{\beta, \alpha}(t) = 2(t - \alpha) = 2\sqrt{(t - \alpha)^2} = 2\sqrt{\lvert u_{\beta, \alpha}(t) \rvert}$；
>    - 对 $t < \beta$：$u'_{\beta, \alpha}(t) = -2(t - \beta) = 2(\beta - t) = 2\sqrt{\lvert -(t - \beta)^2 \rvert} = 2\sqrt{\lvert u_{\beta, \alpha}(t) \rvert}$；
>    - 在拼接点 $t = \alpha$ 与 $t = \beta$ 处，左右极限和左右导数均为 $0$，且 $2\sqrt{\lvert 0 \rvert} = 0$。
>    于是对**任意一对参数 $(\beta, \alpha) \in \,]-\infty, 0] \times [0, +\infty[$**，$u_{\beta, \alpha}$ 都是原 Cauchy 问题在全实轴 $\mathbb{R}$ 上的 $C^1$ 解！在物理上这对应著名的**无摩擦诺顿穹顶（Norton's dome）与漏水桶时间反演悖论**：一个在原点静止的粒子可以在未来任意时刻 $\alpha \ge 0$“自发启动”并沿着抛物线跑掉，而不违反微分方程。
> 3. **为什么不直接套用分离变量法 $\frac{dx}{2\sqrt{x}} = dt$ 就以为只有一条非零解？** 因为当 $x(0) = 0$ 时，你在 $t = 0$ 就除以了 $0$！并且粒子离开 $x = 0$ 之前到底已经在 $x = 0$ 上“躺了多久”（参数 $\alpha$），是完全无法由初值条件唯一决定的。

---

## §1.2.4 典型例题与习题全解 (`Exercices corrigés`)

> [!question]- 例题 1.1：高阶非自治方程的降阶、开定义域构造与局部存在唯一性判定
> **题目**：考虑二阶非自治方程及其初值条件（$t_0 > 0, x_0 > 0, v_0 \in \mathbb{R}$）：
> $$
> \begin{cases}
> x''(t) + \dfrac{\sin t}{t} x'(t) - \ln\big(x(t)\big) = \mathrm{e}^{-t^2}, \\
> x(t_0) = x_0, \qquad x'(t_0) = v_0.
> \end{cases}
> $$
> （1）写出使其化为一阶显式向量系统的等价形式，并精确指出使右端满足 Cauchy-Lipschitz 条件的开集 $U \subset \mathbb{R} \times \mathbb{R}^2$；
> （2）证明该 Cauchy 问题存在唯一的最大解（无需具体求解，只需严格验证局部存在唯一性前提，最大解存在性见 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]）。
>
> **解答**：
> 1. **标准降阶构造**：引入状态向量 $X(t) = \begin{pmatrix} x_1(t) \\ x_2(t) \end{pmatrix} := \begin{pmatrix} x(t) \\ x'(t) \end{pmatrix} \in \mathbb{R}^2$，初值为 $X_0 = \begin{pmatrix} x_0 \\ v_0 \end{pmatrix}$。将原方程改写为显式二阶方程：
> $$
> x''(t) = \mathrm{e}^{-t^2} + \ln(x(t)) - \frac{\sin t}{t} x'(t).
> $$
> 于是等价的一阶向量系统为 $X'(t) = \tilde{f}(t, X(t))$，其中：
> $$
> \tilde{f}(t, x_1, x_2) = \begin{pmatrix} x_2 \\ \mathrm{e}^{-t^2} + \ln(x_1) - \dfrac{\sin t}{t} x_2 \end{pmatrix}.
> $$
> **定义域开集 $U$ 的精准选取**：
> - 对数 $\ln(x_1)$ 要求 $x_1 > 0$；
> - 因子 $\frac{\sin t}{t}$ 在 $t = 0$ 处没有直接定义（虽可通过补充定义 $\operatorname{sinc}(0) = 1$ 光滑延拓到 $\mathbb{R}$，但题设已给 $t_0 > 0$，且若不补充延拓，$t = 0$ 不在原表达式自然定义域内）。
> 因此取直积开集：
> $$
> U := \,]0, +\infty[\, \times \big(\,]0, +\infty[\, \times \mathbb{R}\big) \subset \mathbb{R} \times \mathbb{R}^2,
> $$
> 它是三个开集的笛卡尔积，故必为 $\mathbb{R} \times \mathbb{R}^2$ 中的开集，且初值 $(t_0, x_0, v_0) \in U$。（若题目事先约定将 $\frac{\sin t}{t}$ 在 $t=0$ 处解析延拓为 $1$，则开集可扩大至 $\mathbb{R} \times \,]0, +\infty[\, \times \mathbb{R}$。）
> 2. **验证 Cauchy-Lipschitz 条件**：
> 在开集 $U$ 上，分量函数 $\tilde{f}_1(t, x_1, x_2) = x_2$ 与 $\tilde{f}_2(t, x_1, x_2) = \mathrm{e}^{-t^2} + \ln(x_1) - \frac{\sin t}{t} x_2$ 均为初等光滑函数的四则运算与复合，因此 $\tilde{f} \in C^1(U, \mathbb{R}^2)$（偏导数 $\partial_{x_1} \tilde{f}_2 = \frac{1}{x_1}$、$\partial_{x_2} \tilde{f}_2 = -\frac{\sin t}{t}$ 均在 $U$ 上连续）。由**[[#^pty-1-1|性质 1.2]]（$C^1$ 实用判别法）**，$\tilde{f}$ 在 $U$ 上关于第二变量 $X = (x_1, x_2)$ 局部 Lipschitz。再由 [[#^th-1-1|Théorème 1.1]]（Cauchy-Lipschitz 局部存在唯一），存在 $\delta > 0$ 使一阶系统在 $]t_0 - \delta, t_0 + \delta[$ 上有唯一解 $X(t)$，从而原二阶方程有唯一局部 $C^2$ 解 $x(t) = x_1(t)$。

> [!question]- 例题 1.2：三种典型右端函数在全局/局部 Lipschitz 性质上的精准辨析
> **题目**：分别在开集 $U = \mathbb{R} \times \mathbb{R}$ 上判断下列三个右端函数 $f(t, x)$ 是否（1）连续；（2）关于 $x$ 局部 Lipschitz；（3）关于 $x$ 全局 Lipschitz：
> - (a) $f_1(t, x) = \dfrac{t^2 x}{1 + x^2}$；
> - (b) $f_2(t, x) = \lvert x \rvert + \cos t$；
> - (c) $f_3(t, x) = x^{2/3}$（定义为实立方根的平方 $\lvert x \rvert^{2/3}$）。
>
> **解答**：
> - **(a) $f_1(t, x) = \frac{t^2 x}{1 + x^2}$**：
>   1. 连续且 $C^1(\mathbb{R} \times \mathbb{R})$，故关于 $x$ **局部 Lipschitz**。
>   2. **不是全局 Lipschitz**！计算偏导数：
>   $$
>   \frac{\partial f_1}{\partial x}(t, x) = t^2 \frac{1 - x^2}{(1 + x^2)^2}.
>   $$
>   取 $x = 0$，当 $t \to +\infty$ 时，$\big\lvert \frac{\partial f_1}{\partial x}(t, 0) \big\rvert = t^2 \to +\infty$。若存在全局常数 $L$，则对一切 $t \in \mathbb{R}$ 和 $y \ne 0$ 有 $\lvert f_1(t, y) - f_1(t, 0) \rvert / \lvert y \rvert = \frac{t^2}{1 + y^2} \le L$，令 $y \to 0$ 得 $t^2 \le L$ 对所有 $t \in \mathbb{R}$ 成立，矛盾！**易错点**：很多同学看到 $\frac{x}{1+x^2}$ 有界就误以为全局 Lipschitz，忽略了系数 $t^2$ 关于时间无界！
> - **(b) $f_2(t, x) = \lvert x \rvert + \cos t$**：
>   1. 在 $\mathbb{R} \times \mathbb{R}$ 上连续（但在 $x = 0$ 处**不是 $C^1$**）。
>   2. 由反三角不等式，对任意 $(t, x), (t, y) \in \mathbb{R} \times \mathbb{R}$：
>   $$
>   \lvert f_2(t, x) - f_2(t, y) \rvert = \big\lvert \lvert x \rvert - \lvert y \rvert \big\rvert \le \lvert x - y \rvert.
>   $$
>   因此 $f_2$ 在 $\mathbb{R} \times \mathbb{R}$ 上关于 $x$ **全局 $1$-Lipschitz**，从而自动也是局部 Lipschitz（反例说明 $C^1$ 不是必要条件）。
> - **(c) $f_3(t, x) = \lvert x \rvert^{2/3}$**：
>   1. 在 $\mathbb{R} \times \mathbb{R}$ 上连续，在 $\mathbb{R} \times \mathbb{R}^*$（去掉 $x = 0$ 直线后）属于 $C^1$ 从而局部 Lipschitz。
>   2. 但在整个 $U = \mathbb{R} \times \mathbb{R}$ 上**不是局部 Lipschitz**：在 $x = 0$ 处，
>   $$
>   \frac{\lvert f_3(t, x) - f_3(t, 0) \rvert}{\lvert x - 0 \rvert} = \lvert x \rvert^{-1/3} \xrightarrow{x \to 0} +\infty.
>   $$
>   故若初值取 $x(t_0) = 0$，Cauchy-Lipschitz 失效（事实上像 Peano 反例一样，$u(t) \equiv 0$ 与 $u(t) = \frac{1}{27}(t - t_0)^3 \mathbf{1}_{[t_0, +\infty[}(t)$ 都是它的解）。

> [!question]- 例题 1.3：手算 Picard 迭代序列与显式验证局部收缩尺度 $\delta$
> **题目**：考虑 Cauchy 问题
> $$
> \begin{cases}
> x'(t) = 2t\big(1 + x(t)\big), \\
> x(0) = 0.
> \end{cases}
> $$
> （1）在安全圆柱 $Q = [-a, a] \times [-r, r]$（取 $a = 1, r = 3$）上按 [[#^th-1-1|Théorème 1.1]] 证明过程计算 $M, L$ 与收缩步长 $\delta$；
> （2）直接写出前 4 项 Picard 逼近序列 $u_0, u_1, u_2, u_3$，归纳写出 $u_k(t)$ 的通项并求极限 $\lim_{k \to \infty} u_k(t)$。
>
> **解答**：
> 1. **计算 $M, L, \delta$**：
>    记 $f(t, x) = 2t(1 + x)$。在 $Q = [-1, 1] \times [-3, 3]$ 上：
>    $$
>    M = \sup_{(t, x) \in Q} \lvert 2t(1 + x) \rvert = 2 \cdot 1 \cdot (1 + 3) = 8,
>    $$
>    对任意 $(t, x), (t, y) \in Q$，有 $\lvert f(t, x) - f(t, y) \rvert = 2\lvert t \rvert \lvert x - y \rvert \le 2 \lvert x - y \rvert$，故可取 $L = 2$。
>    按照证明中公式 $\delta = \min\!\left(a, \frac{r}{2(M+1)}, \frac{1}{2L}\right) = \min\!\left(1, \frac{3}{18}, \frac{1}{4}\right) = \frac{1}{6}$。于是我们在 $[-\frac{1}{6}, \frac{1}{6}]$ 上保证了 Picard 算子是 $E_{1/6}$ 上的 $\frac{1}{2}$-压缩（注意实际上该线性方程的真解定义在全实轴 $\mathbb{R}$ 上，这里体现了定理给出的是**局部保证下界**）。
> 2. **计算 Picard 逐次逼近序列**：
>    从常值初猜 $u_0(t) \equiv 0$ 出发，使用积分递推 $u_{k+1}(t) = 0 + \int_0^t 2s(1 + u_k(s))\,ds$：
>    - $u_0(t) = 0$；
>    - $u_1(t) = \int_0^t 2s(1 + 0)\,ds = t^2$；
>    - $u_2(t) = \int_0^t 2s(1 + s^2)\,ds = t^2 + \frac{t^4}{2} = t^2 + \frac{t^4}{2!}$；
>    - $u_3(t) = \int_0^t 2s\left(1 + s^2 + \frac{s^4}{2!}\right)ds = t^2 + \frac{t^4}{2!} + \frac{t^6}{3!}$。
>    用数学归纳法易证对一切 $k \ge 1$：
>    $$
>    u_k(t) = \sum_{j=1}^k \frac{(t^2)^j}{j!} = \left(\sum_{j=0}^k \frac{(t^2)^j}{j!}\right) - 1.
>    $$
>    当 $k \to \infty$ 时，$u_k(t)$ 在任意紧区间上一致收敛于 $u(t) = \mathrm{e}^{t^2} - 1$。验证：$u(0) = 0$，且 $u'(t) = 2t \mathrm{e}^{t^2} = 2t(1 + u(t))$。

---

## 本章核心知识小结与下章预告

1. **三句话带走本章**：
   - 高阶显式方程必先写成一阶系统，然后查三要素：**开集 $U$**、**联合连续 $f$**、**关于 $x$ 局部 Lipschitz**（$C^1$ 最常用，紧集刻画最本质）。
   - **Cauchy-Lipschitz = 积分方程 + 完备空间闭球 $E_\delta$ + Banach 不动点**；缺了局部 Lipschitz 只剩 Peano 存在性而失去唯一性（如 $x' = 2\sqrt{\lvert x \rvert}$）。
2. **下一章解决的悬念**：[[#^th-1-1|Théorème 1.1]] 只保证在某个微小的 $[t_0 - \delta, t_0 + \delta]$ 上有解。如果不断向右向左拼长，解最长能延拓到哪里（生命期 `durée de vie`）？什么时候会有限时间“爆破”？什么时候能活满整个时间轴？若把初值 $(t_0, x_0)$ 稍微拨动一点点，轨迹误差会如何指数膨胀？请继续阅读 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
