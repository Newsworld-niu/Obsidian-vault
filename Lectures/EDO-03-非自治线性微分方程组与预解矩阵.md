---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 常微分方程]]"
order: 3
topics:
  - "[[ODE]]"
status: learning
aliases:
  - "非自治线性微分方程组与预解矩阵"
  - "La résolvante et systèmes linéaires non autonomes"
  - "Liouville-Jacobi 与 Duhamel 公式"
chapter: "Chapitre 2 - 非自治线性微分方程组与预解矩阵"
created: 2026-11-23
updated: 2026-11-23
last_reviewed:
---

# EDO-03：非自治线性微分方程组与预解矩阵 `[按首页大纲补全拓展]`

> [!abstract] 本章定位与来源标注
> **来源标注**：`[按首页大纲补全拓展]` —— 严格遵循刘全升教授讲义 **P.1 教学大纲（*Contenu*）第 2 板块**：*« Équations différentielles linéaires non autonomes. Équations différentielles linéaires. Existence et unicité globales. La résolvante. Cas non homogène. Équations différentielles linéaires d'ordre $n$. »*，并结合 P.1 所列三本法语参考教材（Davide Barilari *Équation différentielle*；J. Lelong-Ferrand & J.-M. Arnaudiès *Cours de Mathématiques, tome 4*；R. Bronson）系统展开全部定义、定理、严格证明与计算方法。
>
> 上一章：[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] ｜ 导学：[[EDO-00-MOC-常微分方程导学与全局脉络]] ｜ 下一章：[[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]]

---

## §2.1 非自治一阶线性微分方程组与全局存在唯一性 `[按首页大纲补全拓展]`

### 2.1.1 物理直觉与算子范数准备

> [!tip] 零基础直觉：L1 留下的承诺如何兑现？为什么线性系统“绝不会有限爆破”？
> 在 L1 下学期第 10 章（见讲义 P.1 *Note*），我们已经听过这样一个结论：“变系数线性系统 $y'(t) = A(t)y(t) + b(t)$ 的 Cauchy 问题总有唯一解”。当时只是作为已知结论拿来用，现在手握 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] 的次线性全局解定理（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^th-1-9|Théorème 1.9]]），我们终于能一举证明它！
>
> 为什么像 $x' = x^2$ 那样简单的非线性方程都会在有限时间爆破，而系数随便随时间剧烈摆动的线性系统 $y'(t) = A(t)y(t) + b(t)$（只要 $A(t), b(t)$ 在开区间 $J$ 上连续）却**永远不会在 $J$ 内部提前爆炸**？
> 直观原因在于“速度至多与状态成正比”：在 $J$ 的任意紧子区间 $I$ 上，系数矩阵的放大倍数 $\lVert A(t) \rVert_{\mathrm{op}}$ 是有界的，因此状态至多以指数速度 $\mathrm{e}^{C \lvert t - t_0 \rvert}$ 增长——指数函数虽然长得快，但在任何有限时刻都取有限值！只要时间不跑出 $A(t)$ 或 $b(t)$ 连续的区间 $J$，解就永远活着！

> [!info] 严格定义：非自治一阶线性微分方程组与 Cauchy 问题
> 设数域 $\mathbb{K} \in \{\mathbb{R}, \mathbb{C}\}$，$J \subset \mathbb{R}$ 为非空开区间，$n \in \mathbb{N}^*$。给定连续矩阵值函数与连续向量值函数：
> $$
> A \in C\big(J, \mathcal{M}_n(\mathbb{K})\big), \qquad b \in C\big(J, \mathbb{K}^n\big),
> $$
> 1. **非齐次一阶线性微分方程组（Système différentiel linéaire non homogène / avec second membre）**：
>    $$
>    y'(t) = A(t) y(t) + b(t), \qquad t \in J. \tag{LNH}
>    $$
> 2. **伴随齐次线性微分方程组（Système différentiel linéaire homogène associé）**：
>    $$
>    y'(t) = A(t) y(t), \qquad t \in J. \tag{LH}
>    $$
> 3. **Cauchy 问题**：给定初始时刻 $t_0 \in J$ 与初始向量 $y_0 \in \mathbb{K}^n$，求 $u \in C^1(J, \mathbb{K}^n)$ 满足 $u'(t) = A(t) u(t) + b(t)$（$\forall t \in J$）且 $u(t_0) = y_0$。
>
> **关于复数域 $\mathbb{K} = \mathbb{C}$ 与前面实空间理论的衔接**：作为实线性空间，$\mathbb{C}^n \simeq \mathbb{R}^{2n}$；若把 $y = u + \mathrm{i} v$、$A = A_1 + \mathrm{i} A_2$ 拆成实部与虚部，复线性系统等价于 $\mathbb{R}^{2n}$ 上的实线性系统。而乘法 $\mathbb{C} \times \mathbb{C}^n \to \mathbb{C}^n$ 的线性性在求导、积分、算子范数与 Gronwall 不等式中完全保留，因此第 1 章的全部定理对 $\mathbb{K} = \mathbb{C}$ 同样无缝适用！

为测量矩阵 $A(t)$ 的大小，在 $\mathbb{K}^n$ 上固定任意一个范数 $\lVert \cdot \rVert$（例如欧氏范数或无穷范数），并为其诱导的矩阵空间 $\mathcal{M}_n(\mathbb{K})$ 配备**从属算子范数（norme d'opérateur / norme subordonnée）**：
$$
\lVert M \rVert_{\mathrm{op}} := \sup_{\lVert y \rVert = 1} \lVert M y \rVert = \sup_{y \ne 0} \frac{\lVert M y \rVert}{\lVert y \rVert}.
$$
算子范数满足两个关键性质：
1. **向性相容性**：$\lVert M y \rVert \le \lVert M \rVert_{\mathrm{op}} \lVert y \rVert$（$\forall M \in \mathcal{M}_n(\mathbb{K}),\, y \in \mathbb{K}^n$）；
2. **次乘性**：$\lVert M_1 M_2 \rVert_{\mathrm{op}} \le \lVert M_1 \rVert_{\mathrm{op}} \lVert M_2 \rVert_{\mathrm{op}}$，且 $\lVert \cdot \rVert_{\mathrm{op}}$ 与 $\mathcal{M}_n(\mathbb{K})$ 上的元素范数（例如 $\max_{i, j} \lvert m_{ij} \rvert$）等价，因此若 $t \mapsto A(t)$ 连续，则实函数 $t \mapsto \lVert A(t) \rVert_{\mathrm{op}}$ 在 $J$ 上**连续**！

### 2.1.2 全局存在唯一性定理与 Gronwall 增长估计

> [!important] 定理 2.1（非自治线性系统的全局存在唯一性定理，兑现 L1 讲义 P.1 结论）
> 设 $J \subset \mathbb{R}$ 为开区间，$A \in C(J, \mathcal{M}_n(\mathbb{K}))$，$b \in C(J, \mathbb{K}^n)$。则对**任意** $(t_0, y_0) \in J \times \mathbb{K}^n$：
> 1. Cauchy 问题 $y'(t) = A(t)y(t) + b(t),\; y(t_0) = y_0$ 存在**唯一的全局解** $u \in C^1(J, \mathbb{K}^n)$（即最大存在区间恰为整个 $J$）；
> 2. **定量先验增长估计**：对一切 $t \in J$，该解满足：
> $$
> \lVert u(t) \rVert \le \left(\lVert y_0 \rVert + \left\lvert \int_{t_0}^t \lVert b(s) \rVert\,ds \right\rvert\right) \exp\!\left(\left\lvert \int_{t_0}^t \lVert A(s) \rVert_{\mathrm{op}}\,ds \right\rvert\right).
> $$

^th-2-1

> [!note]- 折叠证明：定理 2.1（验证局部 Lipschitz + 次线性增长 $\to$ 调用 EDO-02 Théorème 1.9 + 直接证明增长估计）
> **第一步：套用第 1 章通用非线性理论证明全局存在唯一性**。
> 定义全空间开集 $U := J \times \mathbb{K}^n$（此处 $\Omega = \mathbb{K}^n$ 是全空间！）及右端向量场
> $$
> f(t, y) := A(t) y + b(t), \qquad (t, y) \in J \times \mathbb{K}^n.
> $$
> 1. **联合连续性**：因为 $A$ 与 $b$ 在 $J$ 上连续，双线性乘法 $(M, y) \mapsto M y$ 连续，故 $f \in C(J \times \mathbb{K}^n, \mathbb{K}^n)$。
> 2. **局部 Lipschitz 与次线性增长**：任取 $J$ 的一个紧子区间 $I \subset J$。由于 $t \mapsto \lVert A(t) \rVert_{\mathrm{op}}$ 与 $t \mapsto \lVert b(t) \rVert$ 在紧区间 $I$ 上连续，它们在 $I$ 上均达到最大值（有限）：
>    $$
>    L_I := \sup_{t \in I} \lVert A(t) \rVert_{\mathrm{op}} < +\infty, \qquad B_I := \sup_{t \in I} \lVert b(t) \rVert < +\infty.
>    $$
>    于是对一切 $(t, y_1), (t, y_2) \in I \times \mathbb{K}^n$：
>    $$
>    \lVert f(t, y_1) - f(t, y_2) \rVert = \lVert A(t)(y_1 - y_2) \rVert \le \lVert A(t) \rVert_{\mathrm{op}} \lVert y_1 - y_2 \rVert \le L_I \lVert y_1 - y_2 \rVert.
>    $$
>    由此立得 $f$ 在 $J \times \mathbb{K}^n$ 上关于第二变量**局部 Lipschitz**（因为 $J$ 中任意点 $t_0$ 都包含在某个紧区间 $[t_0-a, t_0+a] \subset J$ 中！）。并且对一切 $(t, y) \in I \times \mathbb{K}^n$：
>    $$
>    \lVert f(t, y) \rVert = \lVert A(t) y + b(t) \rVert \le \lVert A(t) \rVert_{\mathrm{op}} \lVert y \rVert + \lVert b(t) \rVert \le (B_I + 1) + (L_I + 1) \lVert y \rVert,
>    $$
>    严格满足 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] **[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^th-1-9|Théorème 1.9]]** 的次线性增长条件（取 $C_1 = B_I + 1 > 0,\; C_2 = L_I + 1 > 0$）！
> 3. 因此由 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^th-1-4|Théorème 1.4]]（最大解存在唯一） 与 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^th-1-9|Théorème 1.9]]（次线性增长 $\Rightarrow$ 全局解），对一切 $(t_0, y_0) \in J \times \mathbb{K}^n$，Cauchy 问题存在唯一最大解 $u$，且其定义域必为全区间 $J$（即 $u \in C^1(J, \mathbb{K}^n)$）。
>
> **第二步：证明变系数 Gronwall 增长估计（独立于紧区间常数 $L_I$ 的精确积分形式）**。
> 为不失一般性先考察 $t \in J \cap [t_0, +\infty[$（左半侧用时间反演同理），记 $\alpha(s) := \lVert A(s) \rVert_{\mathrm{op}}$，$\beta(s) := \lVert b(s) \rVert$。由积分形式 $u(t) = y_0 + \int_{t_0}^t \big(A(s) u(s) + b(s)\big)\,ds$ 取范数：
> $$
> \lVert u(t) \rVert \le \lVert y_0 \rVert + \int_{t_0}^t \beta(s)\,ds + \int_{t_0}^t \alpha(s) \lVert u(s) \rVert\,ds.
> $$
> 固定任意目标点 $T \in J$（$T \ge t_0$），记 $C_0 := \lVert y_0 \rVert + \int_{t_0}^T \beta(s)\,ds \ge 0$（对一切 $t \in [t_0, T]$ 都有 $\lVert y_0 \rVert + \int_{t_0}^t \beta(s)\,ds \le C_0$）。令 $g(t) := \int_{t_0}^t \alpha(s) \lVert u(s) \rVert\,ds$（$t \in [t_0, T]$），则 $g'(t) = \alpha(t) \lVert u(t) \rVert \le \alpha(t) \big(C_0 + g(t)\big)$，即：
> $$
> g'(t) - \alpha(t) g(t) \le C_0 \alpha(t).
> $$
> 乘以积分因子 $\exp\!\big(-\int_{t_0}^t \alpha(s)\,ds\big)$ 求导并从 $t_0$ 到 $T$ 积分（与 Gronwall 证明完全一致），即得 $C_0 + g(T) \le C_0 \exp\!\big(\int_{t_0}^T \alpha(s)\,ds\big)$。由于 $T$ 任意，代入 $\lVert u(T) \rVert \le C_0 + g(T)$ 便得到定理中精确的带积分上界的不等式！$\blacksquare$

> [!warning] 常见盲区：什么时候线性方程“不能”定义在 $\mathbb{R}$ 上？
> 考题常给非正规（未归一化）线性方程，例如：
> $$
> t y'(t) + y(t) = \sin t.
> $$
> **绝对禁止在 $\mathbb{R}$ 上直接宣称存在全局唯一解！** 必须先除以首项系数 $t$ 化为显式方程 $y'(t) = -\frac{1}{t} y(t) + \frac{\sin t}{t}$，系数 $A(t) = -\frac{1}{t}$ 在 $t = 0$ 处**不连续**！所以[[#^th-2-1|定理 2.1]] 只能分别在两个连通开区间 $J_- = \,]-\infty, 0[$ 和 $J_+ = \,]0, +\infty[$ 上保证存在唯一全局解！

---

## §2.2 齐次线性系统解空间结构、基本解矩阵与 Liouville-Jacobi 公式 `[按首页大纲补全拓展]`

### 2.2.1 齐次解空间的向量空间结构与初值同构

> [!tip] 零基础直觉：把无限维的函数空间“压缩”到有限维的 $\mathbb{K}^n$
> 一个一般非线性微分方程的所有解组成一个奇形怪状的集合，两个解相加通常不再是解。但对于齐次线性系统 $y'(t) = A(t)y(t)$，由于求导和乘矩阵 $A(t)$ 都是线性的，**解的线性组合依然是解**！
> 更神奇的是：**$t_0$ 时刻的初值向量与全局解曲线是一一对应的线性同构**。这意味着虽然每个解是定义在连续时间轴 $J$ 上的光滑函数，但整个解空间 $\mathcal{S}_H$ 的维数不多不少正好等于空间维数 $n$！

> [!important] 定理 2.2（齐次解空间维数定理与基本解系）
> 记齐次线性系统 $y'(t) = A(t) y(t)$（$A \in C(J, \mathcal{M}_n(\mathbb{K}))$）在全区间 $J$ 上的所有解构成的集合为：
> $$
> \mathcal{S}_H := \big\{ y \in C^1(J, \mathbb{K}^n) \;\big|\; \forall t \in J,\; y'(t) = A(t) y(t) \big\}.
> $$
> 则：
> 1. $\mathcal{S}_H$ 是 $\mathbb{K}$-向量空间 $C^1(J, \mathbb{K}^n)$ 的一个**线性子空间**；
> 2. 对任意固定时刻 $t_0 \in J$，**求值映射（application d'évaluation）**
> $$
> \operatorname{ev}_{t_0} : \mathcal{S}_H \longrightarrow \mathbb{K}^n, \qquad y \longmapsto y(t_0)
> $$
> 是一个**向量空间同构（isomorphisme d'espaces vectoriels）**；从而 $\dim_{\mathbb{K}} \mathcal{S}_H = n$；
> 3. **逐点线性无关与全局线性无关的等价性**：任取 $n$ 个齐次解 $y_1, \dots, y_n \in \mathcal{S}_H$，下列三个命题等价：
>    - (a) $(y_1, \dots, y_n)$ 是 $\mathcal{S}_H$ 的一组基（称为**基本解系 / système fondamental de solutions**）；
>    - (b) 存在**某一个**时刻 $t_0 \in J$，使得向量组 $\big(y_1(t_0), \dots, y_n(t_0)\big)$ 在 $\mathbb{K}^n$ 中线性无关；
>    - (c) 对**一切**时刻 $t \in J$，向量组 $\big(y_1(t), \dots, y_n(t)\big)$ 都在 $\mathbb{K}^n$ 中线性无关。

^th-2-2

> [!note]- 折叠证明：定理 2.2（线性同构与基的逐点等价性）
> **1. $\mathcal{S}_H$ 是线性子空间**：常值零函数 $0 \in \mathcal{S}_H$；若 $y_1, y_2 \in \mathcal{S}_H$ 且 $\lambda, \mu \in \mathbb{K}$，则 $(\lambda y_1 + \mu y_2)'(t) = \lambda y_1'(t) + \mu y_2'(t) = \lambda A(t)y_1(t) + \mu A(t)y_2(t) = A(t)(\lambda y_1 + \mu y_2)(t)$，故 $\lambda y_1 + \mu y_2 \in \mathcal{S}_H$。
>
> **2. $\operatorname{ev}_{t_0}$ 是线性同构**：
> - **线性性**：$\operatorname{ev}_{t_0}(\lambda y_1 + \mu y_2) = (\lambda y_1 + \mu y_2)(t_0) = \lambda y_1(t_0) + \mu y_2(t_0) = \lambda \operatorname{ev}_{t_0}(y_1) + \mu \operatorname{ev}_{t_0}(y_2)$。
> - **双射性（恰好等价于全局存在唯一性！）**：对任意 $y_0 \in \mathbb{K}^n$，由[[#^th-2-1|定理 2.1]]，以 $y(t_0) = y_0$ 为初值的 Cauchy 问题在 $J$ 上存在**存在且唯一**的解 $y \in \mathcal{S}_H$。存在性给出 $\operatorname{ev}_{t_0}$ 满射，唯一性给出 $\operatorname{ev}_{t_0}$ 单射（等价地 $\ker \operatorname{ev}_{t_0} = \{0\}$）。
> 因此 $\operatorname{ev}_{t_0}$ 是同构，故 $\dim_{\mathbb{K}} \mathcal{S}_H = \dim_{\mathbb{K}} \mathbb{K}^n = n$。
>
> **3. $(a) \iff (b) \iff (c)$**：
> 由同构映射把空间的一组基映成目标空间的一组基，$(a) \implies (c) \implies (b) \implies (a)$ 立即可得（具体来说，若存在 $\lambda_1, \dots, \lambda_n \in \mathbb{K}$ 使 $\sum_{j=1}^n \lambda_j y_j(t_0) = 0$，则 $y := \sum_{j=1}^n \lambda_j y_j \in \mathcal{S}_H$ 满足 $y(t_0) = 0$，由零解唯一性必有 $y \equiv 0$ 在全区间 $J$ 上成立！）。$\blacksquare$

### 2.2.2 基本解矩阵、Wronskien 与 Liouville-Jacobi 公式

> [!info] 严格定义：矩阵微分方程、基本解矩阵 (`Matrice fondamentale`) 与 Wronskien
> 1. 考察取值于矩阵空间的齐次线性矩阵方程：
> $$
> X'(t) = A(t) X(t), \qquad t \in J, \quad X \in C^1\big(J, \mathcal{M}_n(\mathbb{K})\big).
> $$
> 若记 $X(t) = \big(C_1(t) \;\mid\; C_2(t) \;\mid\; \dots \;\mid\; C_n(t)\big)$ 为其 $n$ 个列向量，则 $X'(t) = A(t) X(t) \iff$ 每一列 $C_j(t)$ 都是向量系统 $y' = A(t)y$ 的解（$C_j \in \mathcal{S}_H$）。
> 2. **基本解矩阵（Matrice fondamentale）**：称矩阵值解 $X \in C^1(J, \mathcal{M}_n(\mathbb{K}))$ 为齐次系统 $(LH)$ 的一个**基本解矩阵**，如果它的 $n$ 个列向量 $C_1, \dots, C_n$ 构成 $\mathcal{S}_H$ 的一组基——等价地（由[[#^th-2-2|定理 2.2]]），在**某一点**（从而在**一切点** $t \in J$）矩阵 $X(t)$ 都可逆，即 $X(t) \in \mathrm{GL}_n(\mathbb{K})$！
> 3. **Wronskien 行列式**：对于任意矩阵解 $X \in C^1(J, \mathcal{M}_n(\mathbb{K}))$（即其列 $C_1, \dots, C_n \in \mathcal{S}_H$），定义其 **Wronskien** 为标量函数：
> $$
> W_X(t) := \det X(t) = \det\big(C_1(t), \dots, C_n(t)\big), \qquad t \in J.
> $$

在物理和几何中，如果把 $n$ 个独立初值向量在相空间中张成一个平行多面体，随着时间推进，$W_X(t) = \det X(t)$ 度量了这个平行多面体的**有向体积（volume orienté）**随时间的膨胀与收缩！令人惊叹的是，哪怕我们根本算不出复杂的矩阵解 $X(t)$，它的行列式 $W_X(t)$ 竟然只受矩阵对角元之和——**迹（trace）** $\operatorname{tr} A(t) = \sum_{i=1}^n a_{ii}(t)$ 控制！

> [!important] 定理 2.3（Théorème de Liouville-Jacobi / 刘维尔-雅可比公式）
> 设 $A \in C(J, \mathcal{M}_n(\mathbb{K}))$，且 $X \in C^1(J, \mathcal{M}_n(\mathbb{K}))$ 是矩阵微分方程 $X'(t) = A(t) X(t)$ 的**任意**矩阵解（甚至无需事先假设 $X(t)$ 可逆！）。则其 Wronskien $W(t) := \det X(t)$ 满足一阶标量齐次线性微分方程：
> $$
> W'(t) = \operatorname{tr}\big(A(t)\big) W(t), \qquad \forall t \in J.
> $$
> 从而对一切 $t, t_0 \in J$，均有 **Liouville-Jacobi 公式**：
> $$
> \det X(t) = \det X(t_0)\,\exp\!\left(\int_{t_0}^t \operatorname{tr} A(s)\,ds\right).
> $$
> **推论（可逆性的全区间刚性）**：由于指数函数永不为零，若在某一点 $t_0 \in J$ 处 $\det X(t_0) \ne 0$，则对一切 $t \in J$ 均有 $\det X(t) \ne 0$；反之若在某一点奇异，则全区间处处奇异（这再次给出[[#^th-2-2|定理 2.2]] 第 3 条的独立分析证明！）。

^th-2-3

> [!note]- 折叠证明：Liouville-Jacobi 公式（多重线性求导 + 稠密性延拓至一般矩阵，无任何漏洞）
> **第一步：用行列式的 $n$-多重线性（multilinéarité）求导法则计算 $W'(t)$**。
> 记 $X(t) = \big(C_1(t), \dots, C_n(t)\big)$，其中每列 $C_j \in C^1(J, \mathbb{K}^n)$。因为行列式映射 $\det : (\mathbb{K}^n)^n \to \mathbb{K}$ 是**连续的 $n$-多重线性交替映射**，由多线性映射的乘积求导法则（或直接按 Leibniz 展开式 $\sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{i=1}^n x_{\sigma(i), i}(t)$ 逐项求导再按列重新分组），得：
> $$
> W'(t) = \frac{d}{dt}\det\big(C_1(t), \dots, C_n(t)\big) = \sum_{j=1}^n \det\big(C_1(t), \dots, C_{j-1}(t), C_j'(t), C_{j+1}(t), \dots, C_n(t)\big).
> $$
> （*注：通俗记法即“每次只对一列求导，其余列不动，再把 $n$ 项加起来”！*）
> 代入微分方程 $C_j'(t) = A(t) C_j(t)$，得：
> $$
> W'(t) = \sum_{j=1}^n \det\big(C_1(t), \dots, A(t) C_j(t), \dots, C_n(t)\big). \tag{*}
> $$
>
> **第二步：证明纯线性代数恒等式 $\sum_{j=1}^n \det(M_1, \dots, B M_j, \dots, M_n) = \operatorname{tr}(B) \det M$**。
> 对任意固定矩阵 $B \in \mathcal{M}_n(\mathbb{K})$ 与 $M = (M_1, \dots, M_n) \in \mathcal{M}_n(\mathbb{K})$：
> - **情形 1：假设 $M \in \mathrm{GL}_n(\mathbb{K})$ 可逆**。
>   此时 $(M_1, \dots, M_n)$ 构成 $\mathbb{K}^n$ 的一组基，因此向量 $B M_j$ 可以用基 $(M_1, \dots, M_n)$ 唯一线性表出：
>   $$
>   B M_j = \sum_{i=1}^n \alpha_{ij} M_i,
>   $$
>   这等价于矩阵乘法 $B M = M \Lambda$，其中矩阵 $\Lambda = (\alpha_{ij}) = M^{-1} B M$ 与 $B$ 相似！利用行列式关于第 $j$ 列的线性性与交替性（当 $i \ne j$ 时第 $j$ 列出现 $M_i$ 与第 $i$ 列重复，行列式为零！）：
>   $$
>   \det\big(M_1, \dots, B M_j, \dots, M_n\big) = \sum_{i=1}^n \alpha_{ij} \det\big(M_1, \dots, M_i, \dots, M_n\big) = \alpha_{jj} \det M.
>   $$
>   对 $j = 1, \dots, n$ 求和，并利用相似矩阵迹不变性 $\operatorname{tr}(\Lambda) = \operatorname{tr}(M^{-1} B M) = \operatorname{tr}(B)$，得：
>   $$
>   \sum_{j=1}^n \det\big(M_1, \dots, B M_j, \dots, M_n\big) = \left(\sum_{j=1}^n \alpha_{jj}\right) \det M = \operatorname{tr}(\Lambda) \det M = \operatorname{tr}(B) \det M.
>   $$
> - **情形 2：延拓到任意（包括不可逆）矩阵 $M \in \mathcal{M}_n(\mathbb{K})$**。
>   固定 $B$，注意到等式两端关于矩阵 $M$ 的 $n^2$ 个元都是**连续的多项式函数**！对任意 $M \in \mathcal{M}_n(\mathbb{K})$，考虑扰动矩阵 $M_\varepsilon := M + \varepsilon I_n$。多项式 $\varepsilon \mapsto \det(M + \varepsilon I_n)$ 至多有 $n$ 个根，因此当 $\varepsilon \ne 0$ 充分小时必有 $M_\varepsilon \in \mathrm{GL}_n(\mathbb{K})$（即 $\mathrm{GL}_n(\mathbb{K})$ 在 $\mathcal{M}_n(\mathbb{K})$ 中稠密！）。对 $M_\varepsilon$ 应用情形 1 并令 $\varepsilon \to 0$，由多项式连续性立即得恒等式对**一切** $M \in \mathcal{M}_n(\mathbb{K})$ 成立！
>   （*备选纯代数验证：对不可逆 $M$ 也可直接用一阶多项式展开 $\det(M + \varepsilon B M) = \det M \det(I_n + \varepsilon B)$，当 $M \in \mathrm{GL}_n$ 时比较 $\varepsilon^1$ 次系数；由多项式恒等式在稠密集 $\mathrm{GL}_n$ 上相等即在整个空间上系数全相等！*）
>
> **第三步：代入积分得出 Liouville-Jacobi 公式**。
> 在 $(*)$ 式中令 $B = A(t)$，$M = X(t)$，得：
> $$
> W'(t) = \operatorname{tr}\big(A(t)\big) W(t), \qquad \forall t \in J.
> $$
> 这恰好是 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#1.4.1 标量一阶线性微分方程与常数变易法|§1.4.1]]（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^th-1-11|Théorème 1.11]]）中的一阶标量线性齐次方程（注：若 $\mathbb{K} = \mathbb{C}$，积分因子法 $z(t) = W(t)\exp(-\int_{t_0}^t \operatorname{tr} A(s)\,ds) \implies z'(t) = 0$ 同样对复值函数毫发无损地成立！），立即得出：
> $$
> \det X(t) = \det X(t_0)\,\exp\!\left(\int_{t_0}^t \operatorname{tr} A(s)\,ds\right). \quad \blacksquare
> $$

---

## §2.3 预解矩阵 (`La résolvante` $R(t, s)$)：性质、偏微分方程与非交换反例 `[按首页大纲补全拓展]`

### 2.3.1 预解矩阵的定义、存在唯一性与矩阵表示

> [!tip] 零基础直觉：相空间演化的“时空转移算子” $R(t, s)$
> 在 L1 学习常系数系统 $y' = Ay$ 时，如果 $s$ 时刻的状态是 $y_s$，那么 $t$ 时刻的状态就是 $\mathrm{e}^{(t-s)A} y_s$。算子 $\mathrm{e}^{(t-s)A}$ 只依赖时间差 $t - s$，因为矩阵 $A$ 是常数的，“昨天”和“今天”规律一模一样。
>
> 但对于**非自治系统** $y'(t) = A(t)y(t)$，系统规律本身随绝对时刻变化——今天上午 9 点出发演进 1 小时，与晚上 9 点出发演进 1 小时，结果完全不同！因此转移矩阵不再只依赖时间差 $t - s$，而必须同时记住**出发时刻 $s$** 和 **到达时刻 $t$**。这个把“$s$ 时刻任意状态 $y_s$”线性映射为“$t$ 时刻状态 $y(t)$”的唯一矩阵 $R(t, s)$，就是**预解矩阵（la résolvante）**！

> [!important] 定义与定理 2.4（预解矩阵 `La résolvante` 的定义与基本表示）
> 设 $A \in C(J, \mathcal{M}_n(\mathbb{K}))$。对任意给定初始时刻 $s \in J$，存在**唯一**的矩阵值函数 $t \mapsto R(t, s) \in C^1(J, \mathcal{M}_n(\mathbb{K}))$，满足矩阵 Cauchy 问题：
> $$
> \begin{cases}
> \dfrac{\partial R}{\partial t}(t, s) = A(t) R(t, s), & \forall t \in J, \\
> R(s, s) = I_n.
> \end{cases}
> $$
> 映射 $(t, s) \in J \times J \longmapsto R(t, s) \in \mathrm{GL}_n(\mathbb{K})$ 称为系统 $y'(t) = A(t)y(t)$ 的**预解矩阵（或状态转移矩阵 / la résolvante du système）**。
>
> **四大核心刻画与性质**：
> 1. **初值求解公式**：对任意 $(t_0, y_0) \in J \times \mathbb{K}^n$，齐次 Cauchy 问题 $y' = A(t)y,\; y(t_0) = y_0$ 的唯一全局解就是：
>    $$
>    y(t) = R(t, t_0) y_0, \qquad \forall t \in J \qquad (\text{即 } R(t, t_0) = \operatorname{ev}_t \circ \operatorname{ev}_{t_0}^{-1}).
>    $$
> 2. **与基本解矩阵 $X(t)$ 的关系**：若 $X \in C^1(J, \mathrm{GL}_n(\mathbb{K}))$ 是 $(LH)$ 的**任意**一个基本解矩阵，则：
>    $$
>    R(t, s) = X(t) X(s)^{-1}, \qquad \forall t, s \in J
>    $$
>    （且 $X(t) X(s)^{-1}$ 与所选基本解矩阵 $X$ 无关！特别地，$\det R(t, s) = \exp\!\left(\int_s^t \operatorname{tr} A(\tau)\,d\tau\right)$）。
> 3. **群胚复合律（Cocycle / Chasles 性质）与逆元**：对任意 $t, s, u \in J$，
>    $$
>    R(s, s) = I_n, \qquad R(t, s) R(s, u) = R(t, u), \qquad R(t, s)^{-1} = R(s, t).
>    $$
> 4. **联合 $C^1$ 正则性与双向偏微分方程**：$R \in C^1(J \times J, \mathrm{GL}_n(\mathbb{K}))$，且关于两个时间自变量分别满足：
>    $$
>    \frac{\partial R}{\partial t}(t, s) = A(t) R(t, s), \qquad \frac{\partial R}{\partial s}(t, s) = -R(t, s) A(s), \qquad \forall (t, s) \in J \times J.
>    $$

> [!note]- 折叠证明：定理 2.4 全部性质逐条严格证明（特别注意反向偏导 $\partial_s R = -R A(s)$！）
> **1. $R(t, s)$ 的存在唯一性与 $y(t) = R(t, t_0) y_0$**：
> 对每个 $j \in \{1, \dots, n\}$，记 $e_j$ 为 $\mathbb{K}^n$ 第 $j$ 个标准基向量。由[[#^th-2-1|定理 2.1]]，以 $C_j(s) = e_j$ 为初值的齐次 Cauchy 问题 $C_j'(t) = A(t) C_j(t)$ 存在唯一全局解 $C_j \in C^1(J, \mathbb{K}^n)$。将 $C_1(t), \dots, C_n(t)$ 拼成列矩阵 $R(t, s) := \big(C_1(t) \;\mid\; \dots \;\mid\; C_n(t)\big)$，它显然是矩阵 Cauchy 问题的唯一解！
> 进一步地，对任意 $y_0 \in \mathbb{K}^n$，函数 $y(t) := R(t, t_0) y_0$ 满足 $y(t_0) = R(t_0, t_0) y_0 = I_n y_0 = y_0$，且由于常向量 $y_0$ 不依赖 $t$：
> $$
> y'(t) = \frac{\partial R}{\partial t}(t, t_0) y_0 = \big(A(t) R(t, t_0)\big) y_0 = A(t) y(t).
> $$
> 由全局唯一性（[[#^th-2-1|定理 2.1]]），这就是过 $(t_0, y_0)$ 的唯一解！且由此直接说明 $R(t, t_0) = \operatorname{ev}_t \circ \operatorname{ev}_{t_0}^{-1} \in \mathrm{GL}_n(\mathbb{K})$。
>
> **2. $R(t, s) = X(t) X(s)^{-1}$ 与行列式公式**：
> 设 $X \in C^1(J, \mathrm{GL}_n(\mathbb{K}))$ 为任意基本解矩阵，固定 $s \in J$，令 $M(t) := X(t) X(s)^{-1}$。注意 $X(s)^{-1}$ 是不依赖 $t$ 的常矩阵！求导得：
> $$
> M'(t) = X'(t) X(s)^{-1} = \big(A(t) X(t)\big) X(s)^{-1} = A(t) M(t), \qquad M(s) = X(s) X(s)^{-1} = I_n.
> $$
> 由矩阵 Cauchy 问题解的唯一性，必有 $R(t, s) = X(t) X(s)^{-1}$！由此可见 $X(t) X(s)^{-1}$ 完全不依赖 $X$ 的选取。再由 Liouville-Jacobi 公式（[[#^th-2-3|定理 2.3]]）得：
> $$
> \det R(t, s) = \frac{\det X(t)}{\det X(s)} = \exp\!\left(\int_s^t \operatorname{tr} A(\tau)\,d\tau\right).
> $$
>
> **3. 复合律 $R(t, s) R(s, u) = R(t, u)$ 与逆矩阵 $R(t, s)^{-1} = R(s, t)$**：
> - 用 $R(t, s) = X(t) X(s)^{-1}$ 秒杀：$R(t, s) R(s, u) = \big(X(t) X(s)^{-1}\big)\big(X(s) X(u)^{-1}\big) = X(t) X(u)^{-1} = R(t, u)$！
> - （*也可不用 $X$，直接固定 $s, u$ 看矩阵函数 $t \mapsto R(t, s) R(s, u)$：它满足与 $R(t, u)$ 相同的线性方程 $\partial_t(\cdot) = A(t)(\cdot)$ 且在 $t = s$ 处两者都等于 $R(s, u)$，由唯一性相等！*）
> - 令 $u = t$：$R(t, s) R(s, t) = R(t, t) = I_n$，故 $R(t, s)$ 必可逆且 $R(t, s)^{-1} = R(s, t)$！
>
> **4. 联合 $C^1(J \times J)$ 正则性与第二偏导 $\partial_s R(t, s) = -R(t, s) A(s)$**：
> 选取全区间基本解矩阵 $X \in C^1(J, \mathrm{GL}_n(\mathbb{K}))$（例如取 $X(t) = R(t, t_0)$）。因为矩阵求逆映射 $\mathrm{Inv} : \mathrm{GL}_n(\mathbb{K}) \to \mathrm{GL}_n(\mathbb{K}),\; M \mapsto M^{-1}$ 是 $C^\infty$ 映射（克莱姆法则伴随矩阵除以行列式，且其微分为 $D(\mathrm{Inv})(M)(H) = -M^{-1} H M^{-1}$），所以复合映射 $s \mapsto X(s)^{-1}$ 属于 $C^1(J, \mathrm{GL}_n(\mathbb{K}))$，且导数为：
> $$
> \frac{d}{ds}\big(X(s)^{-1}\big) = -X(s)^{-1} X'(s) X(s)^{-1} = -X(s)^{-1} A(s) X(s) X(s)^{-1} = -X(s)^{-1} A(s).
> $$
> 于是 $(t, s) \mapsto R(t, s) = X(t) X(s)^{-1}$ 两个偏导均在 $J \times J$ 上连续，从而 $R \in C^1(J \times J, \mathrm{GL}_n(\mathbb{K}))$，且：
> $$
> \frac{\partial R}{\partial s}(t, s) = X(t) \frac{d}{ds}\big(X(s)^{-1}\big) = -X(t) X(s)^{-1} A(s) = -R(t, s) A(s)!
> $$
> （*注意顺序：$A(s)$ 在**右边**，且带负号！不可写成 $-A(s)R(t,s)$，因为一般矩阵乘法不交换！*）$\blacksquare$

### 2.3.2 致命诱惑与经典反例：$R(t, s) \ne \exp\!\left(\int_s^t A(\tau)\,d\tau\right)$！

初学者面对 $y'(t) = A(t) y(t)$ 时，受标量情形 $x(t) = x_0 \exp(\int_{t_0}^t a(s)\,ds)$ 的“强力肌肉记忆”诱惑，几乎有一半人会在第一次做题时写下这个致命错式：
$$
\text{错误！} \quad R(t, s) \stackrel{\text{一般不等于}}{=} \exp\!\left(\int_s^t A(\tau)\,d\tau\right).
$$

> [!warning] 什么时候公式才成立？什么时候绝不成立？
> 记 $B(t) := \int_s^t A(\tau)\,d\tau$（固定 $s$）。要使 $M(t) := \exp(B(t))$ 等于 $R(t, s)$，必须有 $M'(t) = A(t) M(t)$。
> 对矩阵指数幂级数 $\exp(B(t)) = \sum_{k=0}^\infty \frac{B(t)^k}{k!}$ 逐项求导时：
> $$
> \frac{d}{dt}\big(B(t)^2\big) = B'(t) B(t) + B(t) B'(t) = A(t) B(t) + B(t) A(t).
> $$
> 只有当 **$A(t)$ 与 $B(t)$（或者更充分地，对一切 $\tau_1, \tau_2 \in J$ 有 $A(\tau_1) A(\tau_2) = A(\tau_2) A(\tau_1)$）可交换**时，才有 $\frac{d}{dt}(B(t)^k) = k A(t) B(t)^{k-1}$，从而 $\frac{d}{dt} \exp(B(t)) = A(t) \exp(B(t))$，此时（例如常系数 $A(t) \equiv A$，或对角矩阵 $A(t)$，或 $A(t) = \varphi(t) A_0$）确实有：
> $$
> R(t, s) = \exp\!\left(\int_s^t A(\tau)\,d\tau\right) \quad \text{（特别是自治情形：} R(t, s) = \mathrm{e}^{(t - s)A} \text{）}.
> $$
> 反之，一旦不同时刻的矩阵 $A(t)$ **互不交换**，一般就有 $R(t, s) \ne \exp\!\left(\int_s^t A(\tau)\,d\tau\right)$！

> [!example] 显式 $2 \times 2$ 非交换反例：精准算穿 $R(t, 0)$ 与 $\exp\!\left(\int_0^t A(\tau)\,d\tau\right)$ 的差异
> 取 $J = \mathbb{R}$ 上的 $2 \times 2$ 上三角时变矩阵：
> $$
> A(t) := \begin{pmatrix} 1 & 2t \\ 0 & 0 \end{pmatrix}.
> $$
> 1. **验证非交换性**：取 $t_1 = 0$ 与 $t_2 = 1$：
>    $$
>    A(0) A(1) = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}, \qquad A(1) A(0) = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}.
>    $$
>    显然 $A(0) A(1) \ne A(1) A(0)$！
> 2. **求真正的预解矩阵 $R(t, 0)$**：设矩阵列满足 $\partial_t R(t, 0) = A(t) R(t, 0)$，即若 $y = (y_1, y_2)^\top$：
>    $$
>    \begin{cases}
>    y_1'(t) = y_1(t) + 2t y_2(t), \\
>    y_2'(t) = 0.
>    \end{cases}
>    $$
>    由第二式得 $y_2(t) = y_2(0)$；代入第一式得标量一阶线性方程 $y_1'(t) - y_1(t) = 2t y_2(0)$。用积分因子 $\mathrm{e}^{-t}$ 积分（分部积分 $\int_0^t 2s\mathrm{e}^{-s}\,ds = 2 - 2(t + 1)\mathrm{e}^{-t}$）：
>    $$
>    y_1(t) = y_1(0)\mathrm{e}^t + y_2(0) \cdot 2\big(\mathrm{e}^t - t - 1\big).
>    $$
>    于是**真正的预解矩阵**为：
>    $$
>    R(t, 0) = \begin{pmatrix} \mathrm{e}^t & 2(\mathrm{e}^t - t - 1) \\ 0 & 1 \end{pmatrix} \qquad \Big(\text{右上角幂级数：} t^2 + \frac{1}{3} t^3 + \frac{1}{12} t^4 + \cdots \Big).
>    $$
> 3. **计算错误的猜测 $\exp(B(t))$**：
>    记 $B(t) := \int_0^t A(\tau)\,d\tau = \begin{pmatrix} t & t^2 \\ 0 & 0 \end{pmatrix}$。注意 $B(t)^2 = \begin{pmatrix} t^2 & t^3 \\ 0 & 0 \end{pmatrix} = t B(t)$，用归纳法得对一切 $k \ge 1$ 均有 $B(t)^k = t^{k-1} B(t)$！于是当 $t \ne 0$ 时直接求和：
>    $$
>    \exp\big(B(t)\big) = I_2 + \sum_{k=1}^\infty \frac{t^{k-1}}{k!} B(t) = I_2 + \frac{\mathrm{e}^t - 1}{t} B(t) = \begin{pmatrix} \mathrm{e}^t & t(\mathrm{e}^t - 1) \\ 0 & 1 \end{pmatrix} \qquad \Big(\text{右上角幂级数：} t^2 + \frac{1}{2} t^3 + \frac{1}{6} t^4 + \cdots \Big).
>    $$
> 4. **精准比对误差**：对**一切** $t \ne 0$，$R(t, 0) \ne \exp\big(\int_0^t A(\tau)\,d\tau\big)$！两者在 $t = 0$ 处同值、一阶导相同、甚至二阶导（$t^2$ 项）都相同，但从 $t^3$ 项（交换子 $[A(t), B(t)] \ne 0$ 介入的那一阶）起分道扬镳：$\frac{1}{3} t^3 \ne \frac{1}{2} t^3$！

---

## §2.4 非齐次线性方程组：常数变易法与 Duhamel 公式 `[按首页大纲补全拓展]`

### 2.4.1 仿射解空间结构与向量常数变易法

> [!tip] 零基础直觉：叠加原理与“脉冲响应积分”
> 在标量情形（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#1.4.1 标量一阶线性微分方程与常数变易法|§1.4.1]]）我们用“常数变易法”求出了特解。在 $n$ 维向量系统 $y'(t) = A(t)y(t) + b(t)$ 中，把齐次通解 $X(t) c$ 中的常向量 $c \in \mathbb{K}^n$ 替换成随时间变化的向量函数 $c(t)$，同样会魔法般地消去烦人的 $A(t) X(t) c(t)$ 项！
>
> **物理上的 Duhamel 原理直觉**：在时间段 $[t_0, t]$ 内，非齐次驱动项 $b(s)$（比如外加推力或源项）在每个微元时刻 $[s, s+ds]$ 对系统注入了一个瞬时脉冲增量 $b(s)\,ds$；这个在 $s$ 时刻产生的小扰动，接着沿着**齐次系统**演化到终点 $t$，于是到了时刻 $t$ 时它变成了 $R(t, s) b(s)\,ds$。线性性允许我们把所有过去时刻 $s \in [t_0, t]$ 注入并演化到现在的响应直接积分叠加起来，再加上初始状态 $y_0$ 演化过来的 $R(t, t_0)y_0$，就构成了全部响应！

> [!important] 定理 2.5（非齐次线性系统的仿射结构、常数变易法与 Formule de Duhamel）
> 设 $A \in C(J, \mathcal{M}_n(\mathbb{K}))$，$b \in C(J, \mathbb{K}^n)$，$t_0 \in J$，$y_0 \in \mathbb{K}^n$。
> 1. **仿射解空间结构**：记 $(LNH)$ 在 $J$ 上的全体解集合为 $\mathcal{S}_{NH}$。若 $y_p \in \mathcal{S}_{NH}$ 是 $(LNH)$ 的任一特解，则：
>    $$
>    \mathcal{S}_{NH} = y_p + \mathcal{S}_H = \{ y_p + y_h \mid y_h \in \mathcal{S}_H \},
>    $$
>    即 $(LNH)$ 的通解是齐次通解加上一个特解。
> 2. **Duhamel 公式（预解矩阵形式）**：以 $(t_0, y_0)$ 为初值的唯一全局解 $y \in C^1(J, \mathbb{K}^n)$ 由 **Formule de Duhamel** 唯一给出：
>    $$
>    y(t) = R(t, t_0) y_0 + \int_{t_0}^t R(t, s) b(s)\,ds, \qquad \forall t \in J.
>    $$
> 3. **向量常数变易法（基本解矩阵 $X(t)$ 形式）**：设 $X \in C^1(J, \mathrm{GL}_n(\mathbb{K}))$ 为 $(LH)$ 的任一基本解矩阵，令 $y(t) = X(t) c(t)$（其中 $c \in C^1(J, \mathbb{K}^n)$），则 $y$ 是 $(LNH)$ 的解当且仅当 $c'(t)$ 满足线性代数方程组：
>    $$
>    X(t) c'(t) = b(t) \iff c'(t) = X(t)^{-1} b(t), \qquad \forall t \in J.
>    $$
>    从而满足 $y(t_0) = y_0$ 的唯一解也可写为：
>    $$
>    y(t) = X(t) X(t_0)^{-1} y_0 + X(t) \int_{t_0}^t X(s)^{-1} b(s)\,ds, \qquad \forall t \in J.
>    $$

^th-2-5

> [!note]- 折叠证明：定理 2.5 完整证明（双向推导 + 含参变上限积分求导验算）
> **1. 仿射结构**：$y \in \mathcal{S}_{NH} \iff (y - y_p)'(t) = (A(t)y(t) + b(t)) - (A(t)y_p(t) + b(t)) = A(t)(y(t) - y_p(t)) \iff y - y_p \in \mathcal{S}_H$。
>
> **2. 常数变易法的双向等价证明**：
> 由于对每个 $t \in J$ 均有 $X(t) \in \mathrm{GL}_n(\mathbb{K})$ 且 $t \mapsto X(t)^{-1}$ 属于 $C^1(J, \mathrm{GL}_n(\mathbb{K}))$，任何一个 $y \in C^1(J, \mathbb{K}^n)$ 都唯一对应一个 $c(t) := X(t)^{-1} y(t) \in C^1(J, \mathbb{K}^n)$，且 $y(t) = X(t) c(t)$。对乘积求导：
> $$
> y'(t) = X'(t) c(t) + X(t) c'(t) = A(t) X(t) c(t) + X(t) c'(t) = A(t) y(t) + X(t) c'(t).
> $$
> 将其代入 $y'(t) = A(t)y(t) + b(t)$，消去两端的 $A(t)y(t)$，立即得到充要条件：
> $$
> X(t) c'(t) = b(t) \iff c'(t) = X(t)^{-1} b(t).
> $$
> 在 $t_0$ 到 $t$ 上积分得 $c(t) = c(t_0) + \int_{t_0}^t X(s)^{-1} b(s)\,ds$。再由初值 $y(t_0) = X(t_0) c(t_0) = y_0$ 解出 $c(t_0) = X(t_0)^{-1} y_0$，两边左乘 $X(t)$ 即得：
> $$
> y(t) = X(t) X(t_0)^{-1} y_0 + \int_{t_0}^t X(t) X(s)^{-1} b(s)\,ds = R(t, t_0) y_0 + \int_{t_0}^t R(t, s) b(s)\,ds
> $$
> （其中把不依赖积分变量 $s$ 的常矩阵 $X(t)$ 移入积分号内，再代入 $R(t, s) = X(t) X(s)^{-1}$！）。
>
> **3. 不依赖 $X(t)$、直接对 Duhamel 积分公式求导验算（含参变上限积分求导法）**：
> 因为 $R \in C^1(J \times J, \mathcal{M}_n(\mathbb{K}))$，定义 $z(t) := \int_{t_0}^t R(t, s) b(s)\,ds$。由 Leibniz 含参变上限积分求导公式（注意 $t$ 同时出现在上限和被积函数中）：
> $$
> z'(t) = R(t, t) b(t) + \int_{t_0}^t \frac{\partial R}{\partial t}(t, s) b(s)\,ds = I_n b(t) + \int_{t_0}^t A(t) R(t, s) b(s)\,ds = b(t) + A(t) z(t).
> $$
> 且 $z(t_0) = 0$。加上齐次解部分 $R(t, t_0)y_0$，即直接验证了 Duhamel 公式满足 $(LNH)$ 与初值 $y(t_0) = y_0$！$\blacksquare$

> [!tip] 考场省时计算绝招：别急着求逆矩阵 $X(s)^{-1}$！
> 在实际算题时，不要一上来就用伴随矩阵硬算 $X(s)^{-1}$！根据关系 $X(s) c'(s) = b(s)$，只需把 $X(s)$ 作为系数矩阵、把未知导数向量 $c'(s) = (c_1'(s), \dots, c_n'(s))^\top$ 作为未知数，直接**做行初等变换（高斯消元）或 Cramer 法则**解出 $c'(s)$，然后再逐分量积分得到 $c(s)$，通常能省下一半以上的计算量与出错率！

---

## §2.5 $n$ 阶标量线性微分方程、伴随矩阵与标量 Wronskien `[按首页大纲补全拓展]`

### 2.5.1 $n$ 阶标量线性方程与伴随矩阵（`Matrice compagnon`）

> [!info] 严格定义：$n$ 阶规范化标量线性微分方程与伴随矩阵
> 设 $J \subset \mathbb{R}$ 为开区间，给定连续系数函数 $a_0, a_1, \dots, a_{n-1} \in C(J, \mathbb{K})$ 与连续右端项 $g \in C(J, \mathbb{K})$。**（已规范化首一化的）$n$ 阶标量线性微分方程**为：
> $$
> x^{(n)}(t) + a_{n-1}(t) x^{(n-1)}(t) + \dots + a_1(t) x'(t) + a_0(t) x(t) = g(t), \qquad t \in J. \tag{$E_n$}
> $$
> 对应齐次方程（$g \equiv 0$）记为 $(H_n)$。
> 按 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] 的标准降阶法，引入状态向量 $X(t) = \big(x(t), x'(t), \dots, x^{(n-1)}(t)\big)^\top \in \mathbb{K}^n$，则 $(E_n)$ 完全等价于一阶线性系统 $X'(t) = A(t) X(t) + B(t)$，其中：
> $$
> A(t) = \begin{pmatrix}
> 0 & 1 & 0 & \cdots & 0 \\
> 0 & 0 & 1 & \cdots & 0 \\
> \vdots & \vdots & \vdots & \ddots & \vdots \\
> 0 & 0 & 0 & \cdots & 1 \\
> -a_0(t) & -a_1(t) & -a_2(t) & \cdots & -a_{n-1}(t)
> \end{pmatrix}, \qquad
> B(t) = \begin{pmatrix}
> 0 \\
> 0 \\
> \vdots \\
> 0 \\
> g(t)
> \end{pmatrix}.
> $$
> 矩阵 $A(t)$ 称为 $(H_n)$ 的**伴随矩阵（matrice compagnon）**。由于 $A, B$ 在 $J$ 上连续，由[[#^th-2-1|定理 2.1]]（线性系统全局存在唯一） 与[[#^th-2-2|定理 2.2]]（齐次解空间维数为 $n$） 立即得出：
> 1. **全局存在唯一性**：给定任意 $t_0 \in J$ 和 $n$ 个初始导数值 $(x_0, x_1, \dots, x_{n-1}) \in \mathbb{K}^n$，$(E_n)$ 在全区间 $J$ 上存在唯一的 $C^n(J, \mathbb{K})$ 解，使 $x^{(k)}(t_0) = x_k$（$0 \le k \le n-1$）；
> 2. **解空间结构**：齐次解空间 $\mathcal{S}_H^{(n)}$ 是 $C^n(J, \mathbb{K})$ 的 **$n$ 维**线性子空间（映射 $x \mapsto (x(t_0), x'(t_0), \dots, x^{(n-1)}(t_0))^\top$ 是线性同构）；非齐次通解为 $x_p + \mathcal{S}_H^{(n)}$。

### 2.5.2 标量 Wronskien、Abel-Liouville 公式与降阶法

> [!important] 定理 2.6（标量 Wronskien 与 Abel-Liouville 公式）
> 设 $x_1, \dots, x_n \in C^{n-1}(J, \mathbb{K})$。定义它们的**标量 Wronskien** 为：
> $$
> W(x_1, \dots, x_n)(t) := \det \begin{pmatrix}
> x_1(t) & x_2(t) & \cdots & x_n(t) \\
> x_1'(t) & x_2'(t) & \cdots & x_n'(t) \\
> \vdots & \vdots & \ddots & \vdots \\
> x_1^{(n-1)}(t) & x_2^{(n-1)}(t) & \cdots & x_n^{(n-1)}(t)
> \end{pmatrix}.
> $$
> 当 $x_1, \dots, x_n \in \mathcal{S}_H^{(n)}$ 均为齐次 $n$ 阶方程 $(H_n)$ 的解时：
> 1. 矩阵 $\Phi(t) = (X_1(t), \dots, X_n(t))$ 满足 $\Phi'(t) = A(t) \Phi(t)$。注意伴随矩阵的迹恰为 $\operatorname{tr} A(t) = -a_{n-1}(t)$！代入[[#^th-2-3|定理 2.3]]（Liouville-Jacobi 公式） 立刻得到 **Abel-Liouville 公式**：
>    $$
>    W(t) = W(t_0)\,\exp\!\left(-\int_{t_0}^t a_{n-1}(s)\,ds\right), \qquad \forall t, t_0 \in J.
>    $$
> 2. $x_1, \dots, x_n$ 构成 $\mathcal{S}_H^{(n)}$ 的基（线性无关）$\iff \exists t_0 \in J$ 使 $W(t_0) \ne 0 \iff \forall t \in J,\; W(t) \ne 0$。

> [!warning] 三个高频考场致命错误（务必避开！）
> 1. **未首一化就直接套公式！**
>    面对 $a_n(t) x^{(n)} + a_{n-1}(t) x^{(n-1)} + \cdots + a_0(t) x = g(t)$，套用 Abel-Liouville 公式前**必须先除以 $a_n(t)$**，此时真正的指数项里的函数是 $-\dfrac{a_{n-1}(t)}{a_n(t)}$，且区间 $J$ 必须是不含 $a_n(t)$ 零点的连通开区间！
> 2. **Peano 警告：对任意函数而言，“$W \equiv 0$”推不出“线性相关”！**
>    若 $x_1, x_2 \in C^1(\mathbb{R})$ **不是**某个正则线性方程组的解（例如在同一点处系数发散），即便 $W(x_1, x_2) \equiv 0$，它们也可能是线性无关的！经典反例：在 $\mathbb{R}$ 上取 $x_1(t) = t^2$ 与 $x_2(t) = t \lvert t \rvert \in C^1(\mathbb{R})$。验证：$t \ge 0$ 时 $x_2 = t^2$ 故 $W=0$；$t \le 0$ 时 $x_2 = -t^2$ 故 $W=0$。所以 $W(x_1, x_2) \equiv 0$ 恒为零，但显然 $x_1, x_2$ 在 $\mathbb{R}$ 上**线性无关**！（原因：它们不可能同时成为某个在 $\mathbb{R}$ 上连续系数二阶方程 $x'' + a_1(t)x' + a_0(t)x = 0$ 的解！）反之，任何区间上只要 $W(t_0) \ne 0$（对一般 $C^{n-1}$ 函数都成立！），就一定线性无关。
> 3. **Lagrange 常数变易法的严格公式（以二阶 $x'' + a_1(t)x' + a_0(t)x = g(t)$ 为例）**：
>    设 $x_1, x_2$ 是对应齐次方程的一组基本解系（$W(t) = x_1 x_2' - x_1' x_2 \ne 0$）。将其伴随系统 $X(t) = \begin{pmatrix} x_1 & x_2 \\ x_1' & x_2' \end{pmatrix}$ 代入[[#^th-2-5|定理 2.5]]（向量常数变易法） 的矩阵常数变易条件 $X(t) \begin{pmatrix} c_1'(t) \\ c_2'(t) \end{pmatrix} = \begin{pmatrix} 0 \\ g(t) \end{pmatrix}$：
>    $$
>    \begin{cases}
>    c_1'(t) x_1(t) + c_2'(t) x_2(t) = 0, \\
>    c_1'(t) x_1'(t) + c_2'(t) x_2'(t) = g(t).
>    \end{cases}
>    $$
>    由 Cramer 法则瞬间解出：
>    $$
>    c_1'(t) = -\frac{x_2(t) g(t)}{W(t)}, \qquad c_2'(t) = \frac{x_1(t) g(t)}{W(t)},
>    $$
>    于是特解为 $x_p(t) = c_1(t) x_1(t) + c_2(t) x_2(t)$。切记第一条方程右端是 **$0$**，第二条方程右端是规范化后的 **$g(t)$**！

> [!note]- 实用技巧折叠：当二阶齐次方程已知一个非零解 $x_1(t)$ 时的降阶方法（Abaissement de l'ordre）
> 对于二阶变系数齐次方程 $x'' + a_1(t)x' + a_0(t)x = 0$，如果在某子区间 $J_0 \subset J$ 上观察到了一个**处处非零**的特解 $x_1(t) \ne 0$（常靠猜多项式 $t^k$、指数 $\mathrm{e}^{\lambda t}$ 等），求第二个线性无关解 $x_2$ 有**两条等效捷径**：
> - **捷径一（Abel-Liouville Wronskien 公式——最快！）**：直接令 $W(t) = x_1(t) x_2'(t) - x_1'(t) x_2(t) = \exp\!\big(-\int_{t_0}^t a_1(s)\,ds\big)$，两边同除以 $x_1(t)^2$：
>   $$
>   \left(\frac{x_2(t)}{x_1(t)}\right)' = \frac{W(t)}{x_1(t)^2} = \frac{\exp\!\left(-\int_{t_0}^t a_1(s)\,ds\right)}{x_1(t)^2} \implies x_2(t) = x_1(t) \int_{t_0}^t \frac{\exp\!\left(-\int_{t_0}^s a_1(\tau)\,d\tau\right)}{x_1(s)^2}\,ds.
>   $$
> - **捷径二（D'Alembert 常数变易代换 $x(t) = c(t) x_1(t)$）**：直接代入二阶方程，$c(t) x_1'' + \cdots$ 中 $c(t)$ 项系数恰为 $x_1'' + a_1 x_1' + a_0 x_1 = 0$ 自动消去，只剩下关于 $u(t) := c'(t)$ 的一阶线性方程 $x_1 u' + (2x_1' + a_1 x_1) u = 0$（同样适用于全非齐次方程，甚至 $x_1$ 有零点时也能先在不含零点区间求出再检验延拓！）。

---

## §2.6 典型例题与习题全解 (`Exercices corrigés`)

> [!question]- 例题 3.1：完整求解非自治 $2 \times 2$ 线性系统、显式计算预解矩阵 $R(t, s)$ 与 Duhamel 公式
> **题目**：在区间 $J = \,]0, +\infty[$ 上考虑非自治线性系统：
> $$
> y'(t) = A(t) y(t) + b(t), \qquad A(t) = \begin{pmatrix} \dfrac{1}{t} & t \\ 0 & \dfrac{2}{t} \end{pmatrix}, \qquad b(t) = \begin{pmatrix} t^2 \\ t^3 \end{pmatrix}, \qquad y(1) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}.
> $$
> （1）求齐次系统 $y' = A(t) y$ 的一个基本解矩阵 $X(t)$，并用 Liouville-Jacobi 公式检验 $\det X(t)$；
> （2）显式计算对所有 $t, s \in \,]0, +\infty[$ 的预解矩阵 $R(t, s)$，并验证 $\partial_s R(t, s) = -R(t, s) A(s)$；
> （3）利用 Duhamel 公式（或常数变易法）求满足 $y(1) = (1, 0)^\top$ 的唯一全局解。
>
> **解答**：
> **（1）求基本解矩阵 $X(t)$ 与检验 Liouville-Jacobi**：
> 写开齐次系统 $y' = A(t)y$（$y = (y_1, y_2)^\top$）：
> $$
> \begin{cases}
> y_2'(t) = \dfrac{2}{t} y_2(t), \\
> y_1'(t) = \dfrac{1}{t} y_1(t) + t y_2(t).
> \end{cases}
> $$
> - 先解第二式：$\frac{y_2'}{y_2} = \frac{2}{t} \implies y_2(t) = c_2 t^2$（$t > 0$）。
> - 代入第一式：$y_1'(t) - \frac{1}{t} y_1(t) = c_2 t^3$。积分因子为 $\mathrm{e}^{-\int \frac{1}{t}\,dt} = \frac{1}{t}$：
>   $$
>   \left(\frac{y_1(t)}{t}\right)' = c_2 t^2 \implies \frac{y_1(t)}{t} = c_1 + \frac{c_2}{3} t^3 \implies y_1(t) = c_1 t + \frac{c_2}{3} t^4.
>   $$
> 分别取 $(c_1, c_2) = (1, 0)$ 与 $(0, 3)$（为消去分数，取 $c_2 = 3$ 更清爽），得到一组基本解矩阵：
> $$
> X(t) = \begin{pmatrix} t & t^4 \\ 0 & 3 t^2 \end{pmatrix}, \qquad t \in \,]0, +\infty[.
> $$
> **Liouville-Jacobi 检验**：直接算 $\det X(t) = 3 t^3$；另一方面 $\operatorname{tr} A(t) = \frac{1}{t} + \frac{2}{t} = \frac{3}{t}$，取 $t_0 = 1$ 有 $\det X(1) \exp\!\left(\int_1^t \frac{3}{\tau}\,d\tau\right) = 3 \cdot \mathrm{e}^{3 \ln t} = 3 t^3$，完全吻合！
>
> **（2）显式计算预解矩阵 $R(t, s)$ 并验算 $\partial_s R = -R A(s)$**：
> 先求 $X(s)^{-1}$：
> $$
> X(s)^{-1} = \frac{1}{3s^3} \begin{pmatrix} 3s^2 & -s^4 \\ 0 & s \end{pmatrix} = \begin{pmatrix} \dfrac{1}{s} & -\dfrac{s}{3} \\ 0 & \dfrac{1}{3s^2} \end{pmatrix}.
> $$
> 因此对一切 $t, s > 0$，预解矩阵为：
> $$
> R(t, s) = X(t) X(s)^{-1} = \begin{pmatrix} t & t^4 \\ 0 & 3t^2 \end{pmatrix} \begin{pmatrix} \dfrac{1}{s} & -\dfrac{s}{3} \\ 0 & \dfrac{1}{3s^2} \end{pmatrix} = \begin{pmatrix} \dfrac{t}{s} & \dfrac{t^4 - t s^3}{3s^2} \\ 0 & \dfrac{t^2}{s^2} \end{pmatrix}.
> $$
> 检验：$R(s, s) = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$。再计算关于 $s$ 的偏导数：
> $$
> \frac{\partial R}{\partial s}(t, s) = \begin{pmatrix} -\dfrac{t}{s^2} & \dfrac{-2 t^4}{3s^3} - \dfrac{t}{3} \\ 0 & -\dfrac{2t^2}{s^3} \end{pmatrix},
> $$
> 而直接做矩阵右乘：
> $$
> -R(t, s) A(s) = -\begin{pmatrix} \dfrac{t}{s} & \dfrac{t^4 - ts^3}{3s^2} \\ 0 & \dfrac{t^2}{s^2} \end{pmatrix} \begin{pmatrix} \dfrac{1}{s} & s \\ 0 & \dfrac{2}{s} \end{pmatrix} = -\begin{pmatrix} \dfrac{t}{s^2} & t + \dfrac{2t^4 - 2ts^3}{3s^3} \\ 0 & \dfrac{2t^2}{s^3} \end{pmatrix} = \begin{pmatrix} -\dfrac{t}{s^2} & -\dfrac{2t^4}{3s^3} - \dfrac{t}{3} \\ 0 & -\dfrac{2t^2}{s^3} \end{pmatrix},
> $$
> 两者严丝合缝相等！
>
> **（3）用 Duhamel 公式求初值问题唯一解**：
> 对 $y(1) = (1, 0)^\top$，先算齐次演化项 $R(t, 1) \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} t \\ 0 \end{pmatrix}$；再算非齐次积分项：
> $$
> R(t, s) b(s) = \begin{pmatrix} \dfrac{t}{s} & \dfrac{t^4 - t s^3}{3s^2} \\ 0 & \dfrac{t^2}{s^2} \end{pmatrix} \begin{pmatrix} s^2 \\ s^3 \end{pmatrix} = \begin{pmatrix} t s + \dfrac{1}{3} t^4 s - \dfrac{1}{3} t s^4 \\ t^2 s \end{pmatrix}.
> $$
> 关于 $s$ 从 $1$ 到 $t$ 积分：
> $$
> \int_1^t R(t, s) b(s)\,ds = \begin{pmatrix} t \dfrac{t^2 - 1}{2} + \dfrac{t^4}{3}\dfrac{t^2 - 1}{2} - \dfrac{t}{3}\dfrac{t^5 - 1}{5} \\ t^2 \dfrac{t^2 - 1}{2} \end{pmatrix} = \begin{pmatrix} \dfrac{t^6}{10} - \dfrac{t^4}{6} + \dfrac{t^3}{2} - \dfrac{13 t}{30} \\ \dfrac{t^4 - t^2}{2} \end{pmatrix}.
> $$
> 加上齐次项 $\begin{pmatrix} t \\ 0 \end{pmatrix}$，得最终唯一全局解（$t \in \,]0, +\infty[$）：
> $$
> y(t) = \begin{pmatrix} \dfrac{t^6}{10} - \dfrac{t^4}{6} + \dfrac{t^3}{2} + \dfrac{17 t}{30} \\ \dfrac{t^4 - t^2}{2} \end{pmatrix}.
> $$
> （验算：$y(1) = (1, 0)^\top$，且 $y_2' = 2t^3 - t = \frac{2}{t}\frac{t^4 - t^2}{2} + t^3$；$y_1' = \frac{3}{5}t^5 - \frac{2}{3}t^3 + \frac{3}{2}t^2 + \frac{17}{30}$，而 $\frac{1}{t}y_1 + t y_2 + t^2 = (\frac{1}{10}t^5 - \frac{1}{6}t^3 + \frac{1}{2}t^2 + \frac{17}{30}) + (\frac{1}{2}t^5 - \frac{1}{2}t^3) + t^2$ 完全一致！）

> [!question]- 例题 3.2：二阶变系数线性微分方程求解（去首项、Abel-Liouville 降阶与 Lagrange 常数变易）
> **题目**：在开区间 $J = \,]0, +\infty[$ 上求下面二阶非齐次线性微分方程的全体解：
> $$
> t x''(t) - (t + 1) x'(t) + x(t) = t^2 \mathrm{e}^t, \qquad t > 0.
> $$
> （提示：齐次方程有一个非常简单的指数函数解。）
>
> **解答**：
> 1. **先规范化首一化（务必写！）**：由于 $t > 0$，方程两边除以 $t$ 得规范化方程：
>    $$
>    x''(t) - \left(1 + \frac{1}{t}\right) x'(t) + \frac{1}{t} x(t) = t \mathrm{e}^t.
>    $$
>    这里 $a_1(t) = -1 - \frac{1}{t}$，$a_0(t) = \frac{1}{t}$，$g(t) = t \mathrm{e}^t$ 在 $]0, +\infty[$ 上均连续，故齐次解空间为二维，且非齐次方程在 $]0, +\infty[$ 上全局适定。
> 2. **找齐次基本解系 $(x_1, x_2)$**：
>    代入尝试 $x_1(t) = \mathrm{e}^t$：$t \mathrm{e}^t - (t + 1) \mathrm{e}^t + \mathrm{e}^t = 0$，验证 $x_1(t) = \mathrm{e}^t > 0$ 是齐次方程的非零解！
>    用 **Abel-Liouville 降阶公式** 求第二个线性无关解 $x_2$：注意 $-\int a_1(t)\,dt = \int (1 + \frac{1}{t})\,dt = t + \ln t$，故 Wronskien $W(t)$ 取常数倍 $C t \mathrm{e}^t$（取 $C = -1$ 凑整）：
>    $$
>    \left(\frac{x_2(t)}{\mathrm{e}^t}\right)' = \frac{W(t)}{x_1(t)^2} = \frac{-t \mathrm{e}^t}{\mathrm{e}^{2t}} = -t \mathrm{e}^{-t}.
>    $$
>    分部积分得：
>    $$
>    \frac{x_2(t)}{\mathrm{e}^t} = \int (-t \mathrm{e}^{-t})\,dt = (t + 1)\mathrm{e}^{-t} \implies x_2(t) = t + 1!
>    $$
>    （直接代回原方程检验 $x_2(t) = t + 1$：$t(0) - (t+1)(1) + (t+1) = 0$，完全正确！且 $W(x_1, x_2)(t) = \det\begin{pmatrix} \mathrm{e}^t & t+1 \\ \mathrm{e}^t & 1 \end{pmatrix} = -t \mathrm{e}^t \ne 0$ 对所有 $t > 0$ 成立，故 $(x_1, x_2)$ 是基本解系。）
> 3. **用 Lagrange 常数变易法求特解 $x_p(t)$（牢记用规范化右端 $g(t) = t \mathrm{e}^t$！）**：
>    解 Cramer 方程组：
>    $$
>    \begin{cases}
>    c_1'(t) \mathrm{e}^t + c_2'(t) (t + 1) = 0, \\
>    c_1'(t) \mathrm{e}^t + c_2'(t) \cdot 1 = t \mathrm{e}^t.
>    \end{cases}
>    $$
>    两式相减立刻消去 $c_1'(t) \mathrm{e}^t$（都不用背 Cramer 公式！）：
>    $$
>    c_2'(t) t = -t \mathrm{e}^t \implies c_2'(t) = -\mathrm{e}^t \implies c_2(t) = -\mathrm{e}^t.
>    $$
>    代回第一式得 $c_1'(t) \mathrm{e}^t = -(t + 1)(-\mathrm{e}^t) = (t + 1)\mathrm{e}^t \implies c_1'(t) = t + 1 \implies c_1(t) = \frac{t^2}{2} + t$。
>    故特解为：
>    $$
>    x_p(t) = \left(\frac{t^2}{2} + t\right)\mathrm{e}^t - \mathrm{e}^t(t + 1) = \left(\frac{t^2}{2} - 1\right)\mathrm{e}^t
>    $$
>    （去掉其中的齐次部分 $-\mathrm{e}^t$，可取更简洁特解 $\tilde{x}_p(t) = \frac{1}{2} t^2 \mathrm{e}^t$）。
> 4. **写出全部通解**（$t > 0$）：
>    $$
>    x(t) = \lambda \mathrm{e}^t + \mu (t + 1) + \frac{1}{2} t^2 \mathrm{e}^t, \qquad (\lambda, \mu) \in \mathbb{R}^2.
>    $$

> [!question]- 例题 3.3：周期非自治系统与 Floquet 单值矩阵（预解矩阵的高阶综合考题）
> **题目**：设 $A \in C(\mathbb{R}, \mathcal{M}_n(\mathbb{R}))$ 是以 $T > 0$ 为周期的连续周期矩阵函数，即 $A(t + T) = A(t)$（$\forall t \in \mathbb{R}$）。考虑齐次线性系统：
> $$
> y'(t) = A(t) y(t), \qquad t \in \mathbb{R}.
> $$
> 记 $R(t, s)$ 为其预解矩阵，并定义**单值矩阵（matrice de monodromie）** $M := R(T, 0) \in \mathrm{GL}_n(\mathbb{R})$。
> （1）证明对一切 $t, s \in \mathbb{R}$ 都有平移不变性：$R(t + T, s + T) = R(t, s)$；
> （2）证明对一切 $t \in \mathbb{R}$ 与整数 $k \in \mathbb{Z}$，有 $R(t + kT, 0) = R(t, 0) M^k$；
> （3）证明系统存在非平凡（不恒为零）的 $T$-周期解，**当且仅当** $1$ 是单值矩阵 $M$ 的特征值（即 $\det(M - I_n) = 0$）；
> （4）当 $n = 2$ 时，若进一步满足 $\int_0^T \operatorname{tr} A(s)\,ds = 0$ 且 $\operatorname{tr}(M) = 2$，求 $M$ 的所有特征值及行列式，并问此时是否必定存在非平凡 $T$-周期解？
>
> **解答**：
> 1. **证明 $R(t + T, s + T) = R(t, s)$**：
>    固定 $s \in \mathbb{R}$，定义函数 $U(t) := R(t + T, s + T)$。求导并利用 $A$ 的周期性：
>    $$
>    U'(t) = \frac{\partial R}{\partial t}(t + T, s + T) = A(t + T) R(t + T, s + T) = A(t) U(t).
>    $$
>    同时，$U(s) = R(s + T, s + T) = I_n$。因此 $U(t)$ 与 $R(t, s)$ 满足完全相同的矩阵 Cauchy 问题！由解的唯一性，$U(t) = R(t, s)$ 对一切 $t \in \mathbb{R}$ 成立。
> 2. **证明 $R(t + kT, 0) = R(t, 0) M^k$**：
>    先由复合律与第（1）问得：
>    $$
>    R(t + T, 0) = R(t + T, T) R(T, 0) = R(t, 0) M.
>    $$
>    由此对 $k \in \mathbb{N}$ 数学归纳：设 $R(t + kT, 0) = R(t, 0) M^k$，则
>    $$
>    R\big(t + (k+1)T, 0\big) = R\big((t + kT) + T, T\big) R(T, 0) = R(t + kT, 0) M = R(t, 0) M^{k+1}.
>    $$
>    对负整数 $k = -m$（$m \in \mathbb{N}^*$），令 $t' = t - mT$ 代入正整数式 $R(t' + mT, 0) = R(t', 0) M^m$，即得 $R(t, 0) = R(t - mT, 0) M^m \implies R(t - mT, 0) = R(t, 0) M^{-m}$。故对一切 $k \in \mathbb{Z}$ 成立。
> 3. **非平凡 $T$-周期解与 $1 \in \operatorname{Sp}(M)$ 的等价性**：
>    设 $y(t) = R(t, 0) y_0$（$y_0 \in \mathbb{R}^n$）为系统任一解。
>    - 若 $y$ 是 $T$-周期解，则特别地 $y(T) = y(0) \implies M y_0 = y_0$。若 $y$ 非平凡，由全局唯一性必有 $y_0 \ne 0$，故 $1$ 是 $M$ 的特征值（$y_0$ 为特征向量）。
>    - 反之，若 $1 \in \operatorname{Sp}(M)$，取非零特征向量 $y_0 \ne 0$ 使 $M y_0 = y_0$，则对应解 $y(t) = R(t, 0) y_0 \not\equiv 0$ 满足：
>      $$
>      y(t + T) = R(t + T, 0) y_0 = R(t, 0) M y_0 = R(t, 0) y_0 = y(t), \qquad \forall t \in \mathbb{R}!
>      $$
>      因此 $y$ 是非平凡 $T$-周期解！
> 4. **二维情形推论**：
>    由 Liouville-Jacobi 公式，$\det M = \det R(T, 0) = \exp\!\big(\int_0^T \operatorname{tr} A(s)\,ds\big) = \mathrm{e}^0 = 1$。因为 $M \in \mathcal{M}_2(\mathbb{R})$ 且 $\operatorname{tr}(M) = 2, \det M = 1$，其特征多项式为：
>    $$
>    \chi_M(\lambda) = \lambda^2 - \operatorname{tr}(M)\lambda + \det M = \lambda^2 - 2\lambda + 1 = (\lambda - 1)^2.
>    $$
>    故 $M$ 唯一特征值为 $\lambda = 1$（重数 2），从而 $1 \in \operatorname{Sp}(M)$，由第（3）问可知此时**必定存在**至少一条非平凡 $T$-周期解！

---

## 本章核心知识小结与下章预告

1. **三组公式刻在骨子里**：
   - **Liouville-Jacobi 公式**：$\det X(t) = \det X(t_0) \exp(\int_{t_0}^t \operatorname{tr} A(s)\,ds)$（伴随矩阵中 $\operatorname{tr} A(t) = -a_{n-1}(t)$）。
   - **预解矩阵四大性质**：$R(t, s) = X(t) X(s)^{-1}$、$R(t, s)R(s, u) = R(t, u)$、$\partial_t R = A(t) R$、$\partial_s R = -R A(s)$（且非交换时 $R(t, s) \ne \exp(\int_s^t A(\tau)\,d\tau)$）。
   - **Duhamel 公式**：$y(t) = R(t, t_0) y_0 + \int_{t_0}^t R(t, s) b(s)\,ds$。
2. **下一章预告**：非自治线性系统一般算不出 $R(t, s)$ 的初等闭式表达式；但当 $A(t) \equiv A$ 为常矩阵时，矩阵可与自身任意时刻交换，预解矩阵瞬间简化为**矩阵指数** $R(t, s) = \exp((t - s)A)$！下一章 [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]] 将系统梳理 $\exp(tA)$ 的复/实计算方法与解当 $t \to \pm \infty$ 时的渐近行为。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
