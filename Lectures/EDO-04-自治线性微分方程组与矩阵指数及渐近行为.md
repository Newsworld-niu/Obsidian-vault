---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 常微分方程]]"
order: 4
topics:
  - "[[ODE]]"
status: learning
aliases:
  - "EDO-04 自治线性微分方程组与矩阵指数及渐近行为"
  - "Équations différentielles linéaires autonomes"
chapter: "Chapitre 3 : Équations différentielles linéaires autonomes"
created: 2026-11-23
updated: 2026-11-23
last_reviewed:
---

# EDO-04 自治线性微分方程组与矩阵指数及渐近行为 `[按首页大纲补全拓展]`

> [!abstract] 导航与大纲定位 `[按首页大纲补全拓展]`
> - **所属课程**：[[00-MOC-课程学习总导航]] $\to$ [[EDO-00-MOC-常微分方程导学与全局脉络]]
> - **前序基础**：[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性]]、[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]、[[EDO-03-非自治线性微分方程组与预解矩阵]]
> - **后续延伸**：[[EDO-05-自治系统流与二维相图几何分析]]、[[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法]]
> - **配套工具**：[[REF-01-中法数学核心术语与符号对照词典]]、[[REF-03-常微分方程公式定理与解题套路速查表]]
> - **讲义依据说明**：本篇对应刘全升教授讲义第 1 页教学大纲（`Contenu`）第 3 板块：**Équations différentielles linéaires autonomes. Calcul de l'exponentielle de matrices : à coefficients complexes, à coefficients réels (déjà fait au deuxième semestre). Comportement asymptotique des solutions.** 因讲义 PDF 仅含第 1 章正文，本篇依据首页大纲及参考文献（Barilari L3 讲义、Lelong-Ferrand & Arnaudiès Tome 4、Bronson）做完整教材级补全与深化。

```mermaid
flowchart LR
    A["L1下学期回顾: 常系数系统与实矩阵特征值"] --> B["矩阵指数定义与分析性质"]
    C["EDO-03: 预解矩阵 R(t,t0)"] --> B
    B --> D["时间求导公式与可交换和公式"]
    D --> E["齐次解 exp((t-t0)A)y0 与 Duhamel 非齐次公式"]
    D --> F["三大计算武器库: 复Jordan与Dunford / 实旋转缩放块 / Cayley-Hamilton插值"]
    F --> G["t 趋于正无穷时解的渐近行为与谱判据"]
    G --> H["EDO-05: 线性相图分类与流"]
    G --> I["EDO-06: Hurwitz矩阵与双曲平衡点稳定性"]
```

---

## §1 矩阵指数的分析定义与核心性质（Exponentielle de matrices）

> [!tip] 零基础直觉引入：如何把标量公式 $y(t) = e^{at}y_0$ 推广到 $n$ 维系统？
> 对于一维线性常系数方程 $y'(t) = a y(t),\; y(0) = y_0$，解是大家都熟知的指数函数 $y(t) = e^{at}y_0$。现在考虑 $n$ 维自治线性系统
> $$
> y'(t) = A y(t), \qquad y(0) = y_0 \in \mathbb{K}^n \quad (\mathbb{K} = \mathbb{R}\text{ 或 }\mathbb{C}),
> $$
> 其中 $A \in \mathcal{M}_n(\mathbb{K})$ 为**常矩阵**（不依赖时间 $t$）。
> 如果该系统存在光滑解 $y(t)$，不断对等式两边求导会得到一个极其漂亮的递推模式：
> $$
> y'(0) = A y_0, \qquad y''(0) = A y'(0) = A^2 y_0, \qquad \dots, \qquad y^{(k)}(0) = A^k y_0.
> $$
> 如果强行模仿实函数的 Maclaurin 级数 $y(t) = \sum_{k=0}^\infty \frac{t^k}{k!}y^{(k)}(0)$，就会形式地写出：
> $$
> y(t) = \left(\sum_{k=0}^\infty \frac{t^k}{k!}A^k\right) y_0.
> $$
> 核心问题随之而来：**无穷个矩阵相加在什么意义下收敛？它何时满足我们习以为常的指数律 $e^{A+B} = e^A e^B$？逐项求导是否合法？** 要把这些问题彻底讲严密，我们需要先在矩阵空间上装备一把合适的“尺子”——从属算子范数。

### 1.1 矩阵代数中的算子范数与收敛性基础

> [!info] 中法双语严格定义：从属算子范数（Norme d'opérateur subordonnée）
> 设 $\mathbb{K} = \mathbb{R}$ 或 $\mathbb{C}$，在 $\mathbb{K}^n$ 上固定任意一个向量范数 $\lVert \cdot \rVert$（例如欧几里得范数 $\lVert x \rVert_2$、$\ell^1$ 范数 $\lVert x \rVert_1$ 或 $\ell^\infty$ 范数 $\lVert x \rVert_\infty$）。对任意矩阵 $A \in \mathcal{M}_n(\mathbb{K})$，定义其**从属算子范数**（norme subordonnée / triple norm）为：
> $$
> \lVert A \rVert := \sup_{x \in \mathbb{K}^n \setminus \{0\}} \frac{\lVert A x \rVert}{\lVert x \rVert} = \sup_{\lVert x \rVert = 1} \lVert A x \rVert.
> $$
> **必须核查的关键性质**：
> 1. **有限性与定义良好**：单位球面 $S = \{x \in \mathbb{K}^n \mid \lVert x \rVert = 1\}$ 在有限维空间中是紧集，连续函数 $x \mapsto \lVert Ax \rVert$ 在紧集上必取到有限最大值，故 $\lVert A \rVert < +\infty$ 且存在 $x^*$ 达到上确界。
> 2. **向量作用相容性**：对任意 $x \in \mathbb{K}^n$，恒有 $\lVert A x \rVert \le \lVert A \rVert \cdot \lVert x \rVert$。
> 3. **代数次乘性（Sous-multiplicativité）**：对任意 $A, B \in \mathcal{M}_n(\mathbb{K})$ 及整数 $k \ge 1$，
> $$
> \lVert A B \rVert \le \lVert A \rVert \cdot \lVert B \rVert, \qquad \lVert A^k \rVert \le \lVert A \rVert^k.
> $$
> 4. **有限维完备性（Espace de Banach）**：$(\mathcal{M}_n(\mathbb{K}), \lVert \cdot \rVert)$ 是 $n^2$ 维赋范向量空间，因而完备。在此空间中，矩阵级数**绝对收敛（$\sum_{k=0}^\infty \lVert M_k \rVert < +\infty$）必蕴含级数收敛**，且极限矩阵的每个元素等于对应元素级数的和；此外，由于所有有限维范数等价，矩阵级数的收敛性与所选范数无关，但次乘性让算子范数（或 Frobenius 范数）成为放缩估算幂级数的最佳工具。

### 1.2 矩阵指数的定义、收敛性与基本性质

> [!important] 严格定理：矩阵指数（Exponentielle d'une matrice）的收敛性与核心性质
> 1. **定义与正规收敛（Convergence normale）**：对任意 $A \in \mathcal{M}_n(\mathbb{K})$ 与 $t \in \mathbb{K}$，矩阵幂级数
> $$
> \exp(A) = e^A := \sum_{k=0}^{\infty} \frac{1}{k!} A^k \quad (\text{约定 } A^0 = I_n)
> $$
> 在 $\mathcal{M}_n(\mathbb{K})$ 中绝对收敛。更进一步，对任意 $T > 0$，函数级数 $\sum_{k=0}^\infty \frac{t^k}{k!} A^k$ 在紧区间 $[-T, T]$ 上关于算子范数**正规收敛**（从而绝对且一致收敛），映射 $t \mapsto \exp(tA)$ 在 $\mathbb{R}$ 上属于 $C^\infty(\mathbb{R}, \mathcal{M}_n(\mathbb{K}))$。
> 2. **时间求导公式（Dérivation）**：对任意 $t \in \mathbb{R}$，
> $$
> \frac{d}{dt}\exp(tA) = A\exp(tA) = \exp(tA)A.
> $$
> 3. **可交换矩阵的和公式（Propriété de morphisme sous commutation）**：若 $A, B \in \mathcal{M}_n(\mathbb{K})$ 满足**可交换条件** $AB = BA$，则
> $$
> \exp(A + B) = \exp(A)\exp(B) = \exp(B)\exp(A).
> $$
> 4. **单参数群、可逆性与代数推论**：
> - 对任意 $t, s \in \mathbb{R}$，有 $(tA)(sA) = (sA)(tA)$，故 $\exp((t+s)A) = \exp(tA)\exp(sA)$ 且 $\exp(0\cdot A) = I_n$；
> - $\exp(A)$ 永远可逆，且 $(\exp(A))^{-1} = \exp(-A)$，即 $\exp : \mathcal{M}_n(\mathbb{K}) \to \mathrm{GL}_n(\mathbb{K})$；
> - **相似不变性**：若 $P \in \mathrm{GL}_n(\mathbb{K})$，则 $\exp(P^{-1} A P) = P^{-1}\exp(A) P$；
> - **转置与共轭**：$\exp(A^\top) = (\exp(A))^\top$，$\exp(A^*) = (\exp(A))^*$（实矩阵的指数仍是实矩阵）；
> - **Jacobi–Liouville 行列式公式**：$\det(\exp(tA)) = \exp(t \operatorname{tr}(A))$。

> [!note]- 完整严格证明：收敛性、可交换和公式、求导公式与相似不变性
> **第一步：证明正规收敛性**。
> 固定任意 $T > 0$。对所有 $t \in [-T, T]$ 与 $k \ge 0$，利用算子范数的次乘性得到：
> $$
> \sup_{t \in [-T, T]} \left\lVert \frac{t^k}{k!} A^k \right\rVert \le \frac{T^k}{k!} \lVert A \rVert^k.
> $$
> 右侧是一列非负实数，其级数为 $\sum_{k=0}^\infty \frac{(T\lVert A \rVert)^k}{k!} = e^{T\lVert A \rVert} < +\infty$。由于 $(\mathcal{M}_n(\mathbb{K}), \lVert \cdot \rVert)$ 是 Banach 空间，函数项级数满足 Weierstrass 判别法（convergence normale），故部分和 $S_N(t) = \sum_{k=0}^N \frac{t^k}{k!} A^k$ 在 $[-T, T]$ 上一致收敛于连续映射 $t \mapsto \exp(tA)$。特别取 $T = 1$ 且 $t = 1$ 即得 $\exp(A)$ 绝对收敛。
>
> **第二步：证明可交换和公式 $AB = BA \implies e^{A+B} = e^A e^B$**。
> 若 $AB = BA$，则对任意整数 $m \ge 0$，矩阵二项式定理成立：
> $$
> \frac{1}{m!}(A+B)^m = \frac{1}{m!}\sum_{p=0}^m \binom{m}{p} A^p B^{m-p} = \sum_{\substack{p+q = m \\ p, q \ge 0}} \frac{A^p}{p!}\cdot \frac{B^q}{q!}.
> $$
> 考察两个绝对收敛级数 $\sum_{p=0}^\infty \frac{A^p}{p!}$ 与 $\sum_{q=0}^\infty \frac{B^q}{q!}$。因为
> $$
> \sum_{p=0}^\infty \left\lVert \frac{A^p}{p!} \right\rVert \cdot \sum_{q=0}^\infty \left\lVert \frac{B^q}{q!} \right\rVert \le e^{\lVert A \rVert} e^{\lVert B \rVert} < +\infty,
> $$
> 由 Banach 代数中绝对收敛级数的 **Cauchy 乘积定理**（参见 [[PD-07-常用离散分布族与可和族级数理论]] 关于可和族与绝对收敛乘积的严格理论）以及矩阵乘法的双线性连续性，有：
> $$
> \exp(A)\exp(B) = \left(\sum_{p=0}^\infty \frac{A^p}{p!}\right)\left(\sum_{q=0}^\infty \frac{B^q}{q!}\right) = \sum_{m=0}^\infty \left(\sum_{p+q=m} \frac{A^p}{p!} \frac{B^q}{q!}\right) = \sum_{m=0}^\infty \frac{(A+B)^m}{m!} = \exp(A+B).
> $$
> 交换 $A$ 与 $B$ 的角色同理得 $\exp(B)\exp(A) = \exp(A+B)$。
>
> **第三步：证明求导公式 $\frac{d}{dt}\exp(tA) = A\exp(tA) = \exp(tA)A$**（提供两种严谨证法）。
> - **证法 A（幂级数逐项求导）**：令 $S_N(t) = \sum_{k=0}^N \frac{t^k}{k!}A^k$，则其导数为
> $$
> S_N'(t) = \sum_{k=1}^N \frac{t^{k-1}}{(k-1)!}A^k = A \sum_{j=0}^{N-1} \frac{t^j}{j!} A^j = A S_{N-1}(t) = S_{N-1}(t) A.
> $$
> 在任意 $[-T, T]$ 上，$S_N(t)$ 逐点（乃至一致）收敛于 $\exp(tA)$，且由于矩阵左乘算子 $M \mapsto AM$ 连续，$S_N'(t) = A S_{N-1}(t)$ 在 $[-T, T]$ 上**一致收敛**于 $A\exp(tA)$。由矢量值函数列逐项求导定理（一致收敛的导数等于极限的导数），即得 $\exp(tA)$ 在 $[-T, T]$ 上可导且导数为 $A\exp(tA) = \exp(tA)A$。由 $T > 0$ 的任意性及数学归纳法可知 $\exp(tA)$ 在 $\mathbb{R}$ 上 $C^\infty$ 光滑，且 $\frac{d^k}{dt^k}\exp(tA) = A^k \exp(tA)$。
> - **证法 B（群性质与差商极限）**：利用已证的 $\exp((t+h)A) = \exp(tA)\exp(hA)$，对 $h \neq 0$ 有
> $$
> \frac{\exp((t+h)A) - \exp(tA)}{h} - A\exp(tA) = \exp(tA) \left(\frac{\exp(hA) - I_n - hA}{h}\right).
> $$
> 当 $\lvert h \rvert \le 1$ 时，余项满足范数估计
> $$
> \left\lVert \frac{\exp(hA) - I_n - hA}{h} \right\rVert = \left\lVert \sum_{k=2}^\infty \frac{h^{k-1}}{k!} A^k \right\rVert \le \lvert h \rvert \sum_{k=2}^\infty \frac{\lVert A \rVert^k}{k!} \le \lvert h \rvert \lVert A \rVert^2 e^{\lVert A \rVert} \xrightarrow{h \to 0} 0.
> $$
> 故导数存在且等于 $\exp(tA)A = A\exp(tA)$。
>
> **第四步：证明相似不变性与 Jacobi–Liouville 公式**。
> 对任意 $k \ge 0$ 有 $(P^{-1}AP)^k = P^{-1}A^k P$。由有限维矩阵乘法 $M \mapsto P^{-1}MP$ 的连续性，将其带入部分和取极限得
> $$
> \exp(P^{-1}AP) = \lim_{N\to\infty} P^{-1}\left(\sum_{k=0}^N \frac{A^k}{k!}\right)P = P^{-1}\exp(A)P.
> $$
> 至于 $\det(\exp(tA)) = e^{t\operatorname{tr} A}$：在 $\mathbb{C}$ 上将 $A$ 相似三角化 $A = P T P^{-1}$（$T$ 上三角，对角元为 $A$ 的特征值 $\lambda_1, \dots, \lambda_n$），则 $\exp(tT)$ 也是上三角阵且对角元为 $e^{t\lambda_1}, \dots, e^{t\lambda_n}$，于是
> $$
> \det(\exp(tA)) = \det(P \exp(tT) P^{-1}) = \det(\exp(tT)) = \prod_{j=1}^n e^{t\lambda_j} = \exp\!\left(t \sum_{j=1}^n \lambda_j\right) = e^{t\operatorname{tr} A}.
> $$
> （注：亦可通过 [[EDO-03-非自治线性微分方程组与预解矩阵]] 中的 Liouville 微分方程 $\frac{d}{dt}\det R(t,0) = \operatorname{tr}(A)\det R(t,0)$ 直接积分得到。）

> [!warning] 高频致命陷阱：矩阵不可交换时 $e^{A+B} \neq e^A e^B$！
> 在做题目化简或推导 Baker–Campbell–Hausdorff 类问题时，切忌顺手把 $e^{A+B}$ 拆成 $e^A e^B$！**典型反例如下**：
>
> **反例 1（两幂零矩阵之和的双曲三角函数反例）**：取
> $$
> A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}.
> $$
> 先检验可交换性：$AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \neq \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = BA$。
> 因为 $A^2 = B^2 = 0$，立即算出
> $$
> e^A = I_2 + A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \qquad e^B = I_2 + B = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}.
> $$
> 故两者的乘积（且顺序不同结果也不同）为：
> $$
> e^A e^B = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad e^B e^A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}.
> $$
> 而 $(A+B)^2 = I_2$，因此 $(A+B)^{2m} = I_2,\; (A+B)^{2m+1} = A+B$，按奇偶项求和得
> $$
> e^{A+B} = \cosh(1) I_2 + \sinh(1)(A+B) = \begin{pmatrix} \cosh 1 & \sinh 1 \\ \sinh 1 & \cosh 1 \end{pmatrix} \approx \begin{pmatrix} 1.543 & 1.175 \\ 1.175 & 1.543 \end{pmatrix}.
> $$
> 显然 $e^{A+B}$、$e^A e^B$、$e^B e^A$ 三者**两两互不相等**！
>
> **反例 2（快速口算反例）**：取 $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$，$B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$，则 $AB = B \neq 0 = BA$。直接计算得
> $$
> e^A e^B = \begin{pmatrix} e & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} e & e \\ 0 & 1 \end{pmatrix}, \qquad e^B e^A = \begin{pmatrix} e & 1 \\ 0 & 1 \end{pmatrix}, \qquad e^{A+B} = \begin{pmatrix} e & e-1 \\ 0 & 1 \end{pmatrix}.
> $$
> （因为 $(A+B)^k = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ 对一切 $k \ge 1$ 成立，故右上角为 $\sum_{k=1}^\infty \frac{1}{k!} = e - 1$。）这也是考场上最容易验证的最小反例。

---

## §2 自治线性系统求解与 Duhamel 常数变易公式

在 [[EDO-03-非自治线性微分方程组与预解矩阵]] 中，我们已经知道线性系统 $y'(t) = A(t)y(t) + b(t)$ 存在全局唯一解且由预解矩阵 $R(t, t_0)$ 给出。当系数矩阵退化为常矩阵 $A(t) \equiv A$ 时，预解矩阵正是矩阵指数：
$$
R(t, t_0) = \exp\bigl((t - t_0)A\bigr).
$$

> [!important] 定理：自治线性初值问题的显式全局解与 Duhamel 公式
> 设 $A \in \mathcal{M}_n(\mathbb{K})$，$J \subset \mathbb{R}$ 为开区间，$t_0 \in J$，$y_0 \in \mathbb{K}^n$。
> 1. **齐次系统（Cas homogène）**：Cauchy 问题
> $$
> \begin{cases} y'(t) = A y(t), & t \in \mathbb{R}, \\ y(t_0) = y_0 \end{cases}
> $$
> 在 $\mathbb{R}$ 上存在**唯一**全局解，其显式表达式为
> $$
> y(t) = \exp\bigl((t - t_0)A\bigr) y_0, \qquad \forall t \in \mathbb{R}.
> $$
> 特别地，当 $t_0 = 0$ 时，$y(t) = \exp(tA)y_0$。
> 2. **非齐次系统与 Duhamel 公式（Cas non homogène et formule de Duhamel）**：若 $b \in C(J, \mathbb{K}^n)$，则 Cauchy 问题
> $$
> \begin{cases} y'(t) = A y(t) + b(t), & t \in J, \\ y(t_0) = y_0 \end{cases}
> $$
> 在整个区间 $J$ 上存在**唯一**解，其显式表达式（常数变易公式 / Duhamel 公式）为：
> $$
> y(t) = \exp\bigl((t - t_0)A\bigr) y_0 + \int_{t_0}^{t} \exp\bigl((t - s)A\bigr) b(s)\,ds, \qquad \forall t \in J.
> $$

> [!note]- 完整自包含证明（不依赖一般非自治理论，直接用乘积积分因子）
> **齐次情形**：先证存在性。令 $y(t) = \exp((t-t_0)A)y_0$。由 [[#§1 矩阵指数的分析定义与核心性质（Exponentielle de matrices）|§1]] 求导公式与链式法则，对任意 $t \in \mathbb{R}$ 有 $y'(t) = A\exp((t-t_0)A)y_0 = Ay(t)$，且 $y(t_0) = \exp(0)y_0 = y_0$，故其为全局解。
> 再证唯一性（积分因子法）：设 $u : I \to \mathbb{K}^n$ 是任意区间 $I$（$t_0 \in I$）上的解。引入辅助函数
> $$
> z(t) := \exp\bigl(-(t - t_0)A\bigr) u(t), \qquad t \in I.
> $$
> 因为矩阵乘法是双线性光滑映射，对 $z(t)$ 求导得：
> $$
> z'(t) = \left(-A \exp\bigl(-(t-t_0)A\bigr)\right) u(t) + \exp\bigl(-(t-t_0)A\bigr) u'(t) = \exp\bigl(-(t-t_0)A\bigr)\bigl(-Au(t) + Au(t)\bigr) = 0.
> $$
> 由连通区间上导数为零必为常函数，得 $z(t) \equiv z(t_0) = I_n u(t_0) = y_0$。两边左乘可逆矩阵 $\exp((t-t_0)A)$（利用群性质 $\exp((t-t_0)A)\exp(-(t-t_0)A) = I_n$），即得 $u(t) = \exp((t-t_0)A)y_0$。
>
> **非齐次情形**：同理设 $u : J \to \mathbb{K}^n$ 为 $u'(t) = Au(t) + b(t),\; u(t_0) = y_0$ 的任意解，考察 $z(t) = \exp(-(t-t_0)A)u(t)$。求导得：
> $$
> z'(t) = \exp\bigl(-(t-t_0)A\bigr)\bigl(u'(t) - Au(t)\bigr) = \exp\bigl(-(t-t_0)A\bigr) b(t).
> $$
> 上式右端在 $J$ 上连续，故 $z(t)$ 唯一等价于其积分形式：
> $$
> z(t) = z(t_0) + \int_{t_0}^t \exp\bigl(-(s-t_0)A\bigr) b(s)\,ds = y_0 + \int_{t_0}^t \exp\bigl(-(s-t_0)A\bigr) b(s)\,ds.
> $$
> 两边同时左乘常矩阵（关于积分变量 $s$ 为常数）$\exp((t-t_0)A)$，利用线性性与群性质 $\exp((t-t_0)A)\exp(-(s-t_0)A) = \exp((t-s)A)$，立即得到唯一解的 Duhamel 公式：
> $$
> u(t) = \exp\bigl((t-t_0)A\bigr) y_0 + \int_{t_0}^t \exp\bigl((t-s)A\bigr) b(s)\,ds.
> $$

---

## §3 矩阵指数完整计算武器库（Calcul de l'exponentielle de matrices）

在实际做题与理论推导中，直接算无穷级数通常只对幂零矩阵或对角矩阵可行。下面按教学大纲要求系统建立**复系数方法**、**实系数方法**与**多项式降次法**三大计算体系。

### 3.1 武器 ①：复系数对角化、Jordan 块与 Dunford 谱分解（`à coefficients complexes`）

#### (A) 对角化与 Jordan 标准形法
若 $A \in \mathcal{M}_n(\mathbb{C})$ 可对角化，即存在 $P \in \mathrm{GL}_n(\mathbb{C})$ 使 $A = P \operatorname{diag}(\lambda_1, \dots, \lambda_n) P^{-1}$，则由相似不变性：
$$
\exp(tA) = P \operatorname{diag}\bigl(e^{\lambda_1 t}, \dots, e^{\lambda_n t}\bigr) P^{-1}.
$$
当 $A$ **不可对角化**时，在复数域 $\mathbb{C}$ 上任何矩阵都相似于 Jordan 分块对角矩阵 $A = P \operatorname{diag}(J_{m_1}(\lambda_1), \dots, J_{m_s}(\lambda_s)) P^{-1}$，其中单个 $m$ 阶 Jordan 块为
$$
J_m(\lambda) = \lambda I_m + N_m, \qquad N_m = \begin{pmatrix} 0 & 1 & 0 & \cdots & 0 \\ 0 & 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \cdots & 0 & 1 \\ 0 & 0 & \cdots & 0 & 0 \end{pmatrix}.
$$
由于 $(\lambda I_m)$ 与 $N_m$ 显然可交换且 $N_m^m = 0$，应用和公式并截断无穷级数：
$$
\exp\bigl(t J_m(\lambda)\bigr) = \exp(t\lambda I_m)\exp(t N_m) = e^{\lambda t}\sum_{k=0}^{m-1} \frac{t^k}{k!} N_m^k = e^{\lambda t}\begin{pmatrix} 1 & t & \frac{t^2}{2!} & \cdots & \frac{t^{m-1}}{(m-1)!} \\ 0 & 1 & t & \cdots & \frac{t^{m-2}}{(m-2)!} \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 & t \\ 0 & 0 & \cdots & 0 & 1 \end{pmatrix}.
$$

#### (B) Dunford 谱分解定理（Décomposition de Dunford）——免求 Jordan 基底的高效大杀器

> [!important] 定理：Dunford 分解（Décomposition de Dunford-Jordan）
> 设 $A \in \mathcal{M}_n(\mathbb{C})$（或更一般地，特征多项式在基域 $\mathbb{K}$ 上分裂，如所有复矩阵）。则**存在唯一**的一对矩阵 $(D, N) \in \mathcal{M}_n(\mathbb{C})^2$，同时满足以下三条性质：
> 1. **和分解**：$A = D + N$；
> 2. **谱型**：$D$ 可对角化（diagonalisable），$N$ 幂零（nilpotente，即存在 $m \le n$ 使 $N^m = 0$）；
> 3. **可交换性**：$DN = ND$。
>
> **额外强性质（计算核心）**：$D$ 和 $N$ 都可以表示为 $A$ 的多项式，即存在 $P_D, P_N \in \mathbb{C}[X]$ 使得 $D = P_D(A),\; N = P_N(A)$，且 $\operatorname{Sp}(D) = \operatorname{Sp}(A)$。
>
> **对矩阵指数的直接推论**：因为 $DN = ND$ 且 $N^m = 0$（可取 $m$ 为特征子空间或根子空间的最大指标，且恒满足 $m \le n$），于是
> $$
> \exp(tA) = \exp(tD)\exp(tN) = \exp(tD)\sum_{k=0}^{m-1} \frac{t^k}{k!} N^k.
> $$
> **计算优势**：只求 $D, N$ 而不需要把整个 Jordan 基底 $P$ 和 $P^{-1}$ 完整凑出来，尤其在 $\exp(tD)$ 能通过谱投影 $\Pi_j$ 直接线性组合 $\sum_{j=1}^r e^{\lambda_j t}\Pi_j$ 写出时，计算量极低且绝不会丢失对角项！

> [!note]- 完整严格证明：Dunford 分解的存在性、多项式构造与唯一性
> **第一步：核分解引理（Lemme des noyaux）与谱投影构造（存在性）**。
> 设 $A$ 的特征多项式（或极小多项式）分裂为 $\chi_A(X) = \prod_{j=1}^r (X - \lambda_j)^{\alpha_j}$，其中 $\lambda_1, \dots, \lambda_r$ 两两互异，$\alpha_j \ge 1$。记 $Q_j(X) = \prod_{k \neq j} (X - \lambda_k)^{\alpha_k}$。由于多项式族 $\{Q_1, \dots, Q_r\}$ 整体互素（无公共复根），由多项式环 $\mathbb{C}[X]$ 的 **Bézout 恒等式**，存在多项式 $U_1, \dots, U_r \in \mathbb{C}[X]$ 使得
> $$
> \sum_{j=1}^r U_j(X) Q_j(X) = 1.
> $$
> 令多项式 $R_j(X) := U_j(X) Q_j(X)$，并定义矩阵（称为**谱投影算子**，projecteurs spectraux）：
> $$
> \Pi_j := R_j(A) \in \mathbb{C}[A], \qquad j \in \{1, \dots, r\}.
> $$
> 验证 $\{\Pi_j\}$ 是正交幂等完备投影系：
> - **完备性**：$\sum_{j=1}^r \Pi_j = \left(\sum_{j=1}^r R_j\right)(A) = I_n$；
> - **正交性**：当 $j \neq k$ 时，$R_j(X)R_k(X)$ 含有因子 $\chi_A(X) = \prod_{l=1}^r (X-\lambda_l)^{\alpha_l}$，由 Cayley–Hamilton 定理 $\chi_A(A) = 0$，故 $\Pi_j \Pi_k = 0$；
> - **幂等性**：$\Pi_j^2 = \Pi_j \sum_{k=1}^r \Pi_k = \Pi_j I_n = \Pi_j$；
> - **像空间**：$\operatorname{Im} \Pi_j = \ker(A - \lambda_j I_n)^{\alpha_j}$（因为 $(A-\lambda_j I_n)^{\alpha_j}\Pi_j$ 含因子 $\chi_A(A)=0$，而对 $x \in \ker(A-\lambda_j I_n)^{\alpha_j}$ 且 $k \neq j$ 有 $\Pi_k x = 0$ 从而 $x = \Pi_j x$）。于是 $\mathbb{C}^n = \bigoplus_{j=1}^r \ker(A-\lambda_j I_n)^{\alpha_j}$。
>
> **第二步：构造 $D$ 与 $N$**。
> 定义
> $$
> D := \sum_{j=1}^r \lambda_j \Pi_j \in \mathbb{C}[A], \qquad N := A - D = \sum_{j=1}^r (A - \lambda_j I_n)\Pi_j \in \mathbb{C}[A].
> $$
> 检验三条性质：
> 1. **和分解与可交换性**：$A = D + N$；因为 $D, N$ 均是 $A$ 的多项式，任何两个 $A$ 的多项式必可交换，故 $DN = ND$。
> 2. **$D$ 可对角化**：在根子空间直和分解 $\mathbb{C}^n = \bigoplus_{j=1}^r \operatorname{Im}\Pi_j$ 下，对每个 $v \in \operatorname{Im}\Pi_j$ 有 $Dv = \lambda_j v$，故 $D$ 以 $\operatorname{Im}\Pi_j$ 为特征子空间且整个空间是特征子空间直和，$D$ 可对角化！且由此得 $\exp(tD) = \sum_{j=1}^r e^{\lambda_j t}\Pi_j$。
> 3. **$N$ 幂零**：取 $m = \max_{1 \le j \le r} \alpha_j$（若已知极小多项式的重数 $d_j$ 则可进一步取 $m = \max_j d_j$）。利用 $\Pi_j \Pi_k = \delta_{jk}\Pi_j$ 与 $(A - \lambda_j I_n)$ 和 $\Pi_j$ 可交换，对任意幂次 $m$ 有：
> $$
> N^m = \sum_{j=1}^r (A - \lambda_j I_n)^m \Pi_j = 0,
> $$
> 因为对每个 $j$，$(A - \lambda_j I_n)^m$ 作用在 $\operatorname{Im}\Pi_j = \ker(A - \lambda_j I_n)^{\alpha_j}$ 上为零！
>
> **第三步：证明唯一性**。
> 设另有分解 $A = D' + N'$ 满足 $D'$ 可对角化、$N'$ 幂零且 $D'N' = N'D'$。则 $D', N'$ 均与 $A = D' + N'$ 可交换。因为 $D, N \in \mathbb{C}[A]$，而与 $A$ 可交换的矩阵必与 $A$ 的任意多项式可交换，故 $D'$ 与 $D$ 可交换，$N'$ 与 $N$ 可交换！
> - 两可交换的可对角化矩阵 $D, D'$ 可以**同时对角化**，故其差 $D - D'$ 仍可对角化；
> - 两可交换的幂零矩阵 $N, N'$（设 $N^m = 0, (N')^{m'} = 0$）满足二项式展开 $(N' - N)^{m+m'} = \sum_{k=0}^{m+m'}\binom{m+m'}{k}(N')^k (-N)^{m+m'-k} = 0$（每项要么 $k \ge m'$ 要么 $m+m'-k \ge m$），故 $N' - N$ 仍幂零！
> 由 $D + N = D' + N'$ 得 $D - D' = N' - N$，该矩阵**既可对角化又幂零**。一个可对角化矩阵若幂零，则其特征值全为 $0$，相似于零矩阵，从而必为零矩阵！故 $D - D' = N' - N = 0$，即 $D = D',\; N = N'$ 唯一。

> [!note]- Dunford 法计算 $\exp(tA)$ 的三步标准 SOP
> 1. **分解特征多项式**：算出 $\chi_A(X) = \prod_{j=1}^r (X - \lambda_j)^{\alpha_j}$（或更紧凑的极小多项式 $\mu_A(X) = \prod_{j=1}^r (X - \lambda_j)^{d_j}$）。
> 2. **用多项式 Bézout / Lagrange 插值求谱投影 $\Pi_j$**（当 $r = 2$ 时极其简单：若 $(X-\lambda_1)^{d_1}$ 与 $(X-\lambda_2)^{d_2}$ 互素，常可直接配出 $1 = U_1 Q_1 + U_2 Q_2$；若 $r$ 较多，对分式 $\frac{1}{\mu_A(X)} = \sum_{j=1}^r \frac{W_j(X)}{(X-\lambda_j)^{d_j}}$ 做部分分式分解再通分即得 $U_j(X) = W_j(X)$！）。此时 $\Pi_j = U_j(A)Q_j(A)$。
> 3. **直接代公式出结果**：
> $$
> D = \sum_{j=1}^r \lambda_j \Pi_j, \qquad N = A - D, \qquad \exp(tA) = \left(\sum_{j=1}^r e^{\lambda_j t}\Pi_j\right)\left(\sum_{k=0}^{m-1} \frac{t^k}{k!} N^k\right),
> $$
> 其中 $m = \max_j d_j$。由于 $\Pi_j N = N \Pi_j$ 且 $N$ 在某特征子空间上可能为 $0$，展开乘积时往往大半交叉项直接消去！

---

### 3.2 武器 ②：实系数矩阵与二维实旋转-缩放标准块（`à coefficients réels`：L1 回顾与深化）

在实线性系统 $y'(t) = Ay(t)$（$A \in \mathcal{M}_n(\mathbb{R})$）中，当 $A$ 拥有非实共轭复特征值 $\lambda = \alpha + i\beta$ 和 $\bar{\lambda} = \alpha - i\beta$（$\alpha \in \mathbb{R},\; \beta > 0$）时，我们当然希望最终写出的基本解矩阵和 $\exp(tA)$ **完全不带虚数单位 $i$**（全部由 $e^{\alpha t}\cos(\beta t)$ 与 $e^{\alpha t}\sin(\beta t)$ 构成）。

> [!important] 实系数矩阵的标准分块与指数公式（L1 下学期第 10 章核心结论与符号规范）
> 设 $A \in \mathcal{M}_n(\mathbb{R})$，且 $\lambda = \alpha + i\beta$（$\alpha \in \mathbb{R},\; \beta > 0$）是 $A$ 的复特征值，$v \in \mathbb{C}^n \setminus \{0\}$ 是对应的复特征向量，即 $A v = (\alpha + i\beta)v$。将 $v$ 分解为实部与虚部：$v = u + iw$（其中 $u = \operatorname{Re}(v) \in \mathbb{R}^n,\; w = \operatorname{Im}(v) \in \mathbb{R}^n$）。
> 1. **实线性无关性**：由于 $\beta \neq 0$，向量组 $(u, w)$ 在 $\mathbb{R}^n$ 中必线性无关，且张成 $A$ 的二维实不变子空间 $F = \operatorname{Vect}_{\mathbb{R}}(u, w)$。
> 2. **推荐标准实基底取法**：取实基底 $e_1 = u = \operatorname{Re}(v)$，**$e_2 = -w = -\operatorname{Im}(v)$**（即 $v = e_1 - i e_2$）。将 $A(e_1 - i e_2) = (\alpha + i\beta)(e_1 - i e_2) = (\alpha e_1 + \beta e_2) + i(\beta e_1 - \alpha e_2)$ 按实部虚部对齐，立即得到：
> $$
> A e_1 = \alpha e_1 + \beta e_2, \qquad A e_2 = -\beta e_1 + \alpha e_2.
> $$
> 于是 $A$ 在基底 $(e_1, e_2)$ 下的限制矩阵恰为经典的**旋转-缩放实标准块**：
> $$
> B(\alpha, \beta) := \begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix} = \alpha I_2 + \beta J_0, \qquad J_0 := \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}.
> $$
> 3. **二维实标准块的矩阵指数**：因为 $\alpha I_2$ 与 $\beta J_0$ 可交换，且 $J_0^2 = -I_2,\; J_0^3 = -J_0,\; J_0^4 = I_2$，按偶次幂与奇次幂拆级数即得：
> $$
> \exp\bigl(t B(\alpha, \beta)\bigr) = e^{\alpha t}\left(\sum_{k=0}^\infty \frac{(-1)^k (\beta t)^{2k}}{(2k)!} I_2 + \sum_{k=0}^\infty \frac{(-1)^k (\beta t)^{2k+1}}{(2k+1)!} J_0\right) = e^{\alpha t}\begin{pmatrix} \cos(\beta t) & -\sin(\beta t) \\ \sin(\beta t) & \cos(\beta t) \end{pmatrix}.
> $$
> 4. **L1 解空间快捷法与重复复根情形**：
> - 若只求方程组 $y' = Ay$ 的实通解而不必显式写出 $\exp(tA)$：复解 $z(t) = e^{(\alpha+i\beta)t}v$ 的实部与虚部
> $$
> y_1(t) = \operatorname{Re}\bigl(e^{(\alpha+i\beta)t}v\bigr) = e^{\alpha t}\bigl(\cos(\beta t)\, u - \sin(\beta t)\, w\bigr), \qquad y_2(t) = \operatorname{Im}\bigl(e^{(\alpha+i\beta)t}v\bigr) = e^{\alpha t}\bigl(\sin(\beta t)\, u + \cos(\beta t)\, w\bigr)
> $$
> 自动构成对应二维子空间的两个实线性无关解！
> - 若共轭复根 $(\alpha \pm i\beta)$ 有**高重数**（例如实 Jordan 块或 $A = S + N$ 的**实形式 Dunford 分解**：存在唯一可交换分解使 $S$ 在 $\mathbb{R}$ 上半单可分块为实特征值与 $B(\alpha,\beta)$ 块、$N$ 实幂零），则矩阵指数出现**多项式乘旋转振荡项** $t^k e^{\alpha t}\cos(\beta t)$ 与 $t^k e^{\alpha t}\sin(\beta t)$。

^sec-3-2

> [!warning] 考场重灾区：基底列向量取 $+\operatorname{Im}(v)$ 还是 $-\operatorname{Im}(v)$？
> 很多同学背诵公式时容易把 $P$ 的第二列写成 $+\operatorname{Im}(v)$ 而仍套用 $\begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}$，导致符号全部反号！请务必记住口诀并**现场验算 $AP = PB$**：
> - 若取 $P = \bigl[\operatorname{Re}(v) \;\; -\operatorname{Im}(v)\bigr]$，则 $B = \begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}$，且 $\exp(tB) = e^{\alpha t}\begin{pmatrix} \cos\beta t & -\sin\beta t \\ \sin\beta t & \cos\beta t \end{pmatrix}$（标准逆时针旋转阵 $R(\beta t)$）；
> - 若取 $P = \bigl[\operatorname{Re}(v) \;\; +\operatorname{Im}(v)\bigr]$，则由 $A u = \alpha u - \beta w,\; A w = \beta u + \alpha w$ 知矩阵为 $B' = \begin{pmatrix} \alpha & \beta \\ -\beta & \alpha \end{pmatrix}$，从而 $\exp(tB') = e^{\alpha t}\begin{pmatrix} \cos\beta t & \sin\beta t \\ -\sin\beta t & \cos\beta t \end{pmatrix}$！
> 无论采用哪种约定，只要写出 $P$ 后口算验证一列 $A e_1$ 与 $P \cdot \mathrm{col}_1(B)$ 是否相等，就能 100% 杜绝符号错误。

---

### 3.3 武器 ③：Cayley–Hamilton 降次与 Hermite–Lagrange 多项式插值法

> [!important] 定理：多项式降次与 Hermite 插值公式（Méthode de Cayley-Hamilton / polynôme interpolateur）
> 设 $A \in \mathcal{M}_n(\mathbb{C})$ 的特征多项式（或极小多项式）为 $\mu(X) = \prod_{j=1}^r (X - \lambda_j)^{d_j}$，其次数为 $d = \deg \mu \le n$。对任意固定 $t \in \mathbb{R}$，存在唯一次数严格小于 $d$ 的多项式 $R_t(X) \in \mathbb{C}_{d-1}[X]$，满足在每个特征根 $\lambda_j$ 处的 **Hermite 插值条件**：
> $$
> R_t^{(l)}(\lambda_j) = \left.\frac{d^l}{d\lambda^l}\bigl(e^{t\lambda}\bigr)\right|_{\lambda=\lambda_j} = t^l e^{\lambda_j t}, \qquad \forall j \in \{1, \dots, r\},\; \forall l \in \{0, 1, \dots, d_j - 1\}.
> $$
> 那么，矩阵指数精确等于该多项式在 $A$ 处的取值：
> $$
> \exp(tA) = R_t(A).
> $$

> [!note]- 完整严格证明与二阶矩阵三条免求特征向量黄金公式
> **证明**：首先在多项式空间 $\mathbb{C}[X]$ 中对多项式 $S_N(X) = \sum_{k=0}^N \frac{t^k}{k!}X^k$ 关于 $\mu(X)$ 做带余除法：
> $$
> S_N(X) = Q_N(X)\mu(X) + R_{N, t}(X), \qquad \deg R_{N, t} < d.
> $$
> 由有限维多项式空间上的线性泛函连续性或直接把 $R_{N,t}(X)$ 写成唯一满足 $\mu$ 根处前 $d_j-1$ 阶导数与 $S_N$ 匹配的 Hermite 插值基多项式的线性组合，当 $N \to \infty$ 时，整函数 $e^{t\lambda}$ 及其任意阶导数在有限点集 $\{\lambda_1, \dots, \lambda_r\}$ 上是 $S_N^{(l)}(\lambda_j)$ 的极限，故多项式系数收敛，从而 $R_{N, t}(X) \to R_t(X)$（在有限维空间 $\mathbb{C}_{d-1}[X]$ 中按系数收敛），其中 $R_t(X)$ 满足 Hermite 条件 $R_t^{(l)}(\lambda_j) = t^l e^{\lambda_j t}$。
> 现在将 $X = A$ 代入带余除法并利用 $\mu(A) = 0$（无论取极小多项式还是特征多项式均成立），得到：
> $$
> S_N(A) = Q_N(A)\mu(A) + R_{N, t}(A) = R_{N, t}(A).
> $$
> 令 $N \to \infty$：左端依定义收敛于 $\exp(tA)$；右端由于矩阵多项式映射 $R \mapsto R(A)$ 是有限维向量空间间的连续线性映射，收敛于 $R_t(A)$。故 $\exp(tA) = R_t(A)$。
>
> **二阶矩阵（$n = 2$）三条考场秒杀公式**（直接设 $R_t(X) = c_0(t) + c_1(t)X$ 求解 Hermite 插值）：
> 1. **两相异特征值 $\lambda_1 \neq \lambda_2$**：
> $$
> \exp(tA) = e^{\lambda_1 t}\frac{A - \lambda_2 I_2}{\lambda_1 - \lambda_2} + e^{\lambda_2 t}\frac{A - \lambda_1 I_2}{\lambda_2 - \lambda_1}.
> $$
> 2. **二重特征值 $\lambda_1 = \lambda_2 = \lambda_0$**（此时 $(A-\lambda_0 I_2)^2 = 0$）：
> $$
> \exp(tA) = e^{\lambda_0 t}\bigl(I_2 + t(A - \lambda_0 I_2)\bigr).
> $$
> 3. **实矩阵共轭复根 $\alpha \pm i\beta$（$\beta > 0$）**：将情况 1 中 $\lambda_{1,2} = \alpha \pm i\beta$ 代入整理得全实数公式：
> $$
> \exp(tA) = e^{\alpha t}\left(\cos(\beta t) I_2 + \frac{\sin(\beta t)}{\beta}(A - \alpha I_2)\right).
> $$

#### 四种计算方法适用场景对比速查表

| 方法名称 | 核心思路 | 适用规模与前提 | 核心优势 | 常见陷阱 |
| :--- | :--- | :--- | :--- | :--- |
| **Jordan 标准形法** | $A = P J P^{-1} \implies e^{tA} = P e^{tJ} P^{-1}$ | 理论推导与 $n \le 4$ 复矩阵 | 直观揭示所有广义特征向量几何结构 | 构造 Jordan 链并求 $P^{-1}$ 计算量较大 |
| **Dunford 谱分解法** | $A = D + N,\; DN=ND$，用 Bézout 算 $\Pi_j$ | 特征根已知且需全套解结构的 $n \ge 3$ 矩阵 | **免求特征向量与逆矩阵 $P^{-1}$** | 忘验算 $DN = ND$ 或多项式系数算错 |
| **实旋转-缩放分块法** | 复特征向量拆实部 $-\operatorname{Im}$ 化 $B(\alpha,\beta)$ | $A \in \mathcal{M}_n(\mathbb{R})$ 含共轭复根 | 直接输出无虚数 $i$ 的实函数形式 | 基底取 $+\operatorname{Im}(v)$ 时未翻转 $\beta$ 符号 |
| **Cayley–Hamilton 插值** | $\exp(tA) = R_t(A),\; \deg R_t \le n-1$ | **几乎全部 $2\times 2$ 矩阵**及极小多项式次数低的 $3\times 3$ 矩阵 | $n=2$ 时三秒出答案，完全免求特征向量 | 重根时忘记对 $R_t(\lambda)$ 求导配 Hermite 条件 |

---

## §4 解的渐近行为（Comportement asymptotique des solutions）

> [!tip] 直觉过渡：从算出来到“一眼看出长期命运”
> 在工程控制、生态动力系统与后续 [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法]] 中，我们常常并不需要把 $\exp(tA)$ 的几十个元素全算出来，而是关心：当时间 $t \to +\infty$ 时，系统 $y'(t) = Ay(t)$ 的解到底会**全部衰减回原点、一直保持有界震荡，还是会冲向无穷远**？通过 Jordan 块指数的显式结构，这一问题只取决于 $A$ 的复特征值实部与代数/几何重数！

> [!info] 概念准备：一般解的指数-多项式形式与谱横坐标
> 由复 Jordan 标准形 $\exp(tJ_m(\lambda))$ 的表达式可知，对任意初值 $y_0 \in \mathbb{K}^n$，解 $y(t) = e^{tA}y_0$ 的每一个坐标分量均可以写成有限个**指数-多项式函数（polynômes exponentiels）**之和：
> $$
> y_i(t) = \sum_{j=1}^r P_{i,j}(t) e^{\lambda_j t},
> $$
> 其中 $\lambda_1, \dots, \lambda_r$ 是 $A$ 在 $\mathbb{C}$ 上的互异特征值，且多项式 $P_{i,j}(t)$ 的次数**不超过对应于 $\lambda_j$ 的最大 Jordan 块阶数减一**（即 $d_j - 1$，其中 $d_j$ 为 $\lambda_j$ 在极小多项式中的重数）。
> 定义矩阵 $A$ 的**谱横坐标（abscisse spectrale）**为 $\alpha(A) := \max\{\operatorname{Re}(\lambda) \mid \lambda \in \operatorname{Sp}_{\mathbb{C}}(A)\}$。

> [!important] 核心定理：自治线性系统解当 $t \to +\infty$ 时的渐近行为完整谱判据
> 设 $A \in \mathcal{M}_n(\mathbb{K})$（$\mathbb{K} = \mathbb{R}$ 或 $\mathbb{C}$），考察系统 $y'(t) = Ay(t)$ 在 $t \to +\infty$ 时的全局行为（注：若考虑 $t \to -\infty$，等价于将 $A$ 替换为 $-A$，即反转所有特征值实部符号）：
>
> 1. **全局指数趋零（Convergence vers $0$）**：下列条件等价：
> - (a) 对一切初值 $y_0 \in \mathbb{K}^n$，均有 $\lim_{t \to +\infty} e^{tA} y_0 = 0$（等价于 $\lim_{t \to +\infty} \lVert e^{tA} \rVert = 0$）；
> - (b) $A$ 的所有复特征值实部严格为负，即 $\alpha(A) < 0$（此时称 $A$ 为 **Hurwitz 矩阵**）：
> $$
> \forall \lambda \in \operatorname{Sp}_{\mathbb{C}}(A), \quad \operatorname{Re}(\lambda) < 0;
> $$
> - (c) 对任意实数 $\sigma \in \,]0, -\alpha(A)[$，存在常数 $C_\sigma \ge 1$ 使得对一切 $t \ge 0$ 有**指数衰减估计**：
> $$
> \lVert \exp(tA) \rVert \le C_\sigma e^{-\sigma t}.
> $$
>
> 2. **全体解有界（Solutions toutes bornées sur $[0, +\infty[$）**：下列条件等价：
> - (a) 对一切初值 $y_0 \in \mathbb{K}^n$，均有 $\sup_{t \ge 0} \lVert e^{tA} y_0 \rVert < +\infty$（等价于 $\sup_{t \ge 0} \lVert e^{tA} \rVert < +\infty$）；
> - (b) 满足以下两条谱条件：
>   - (i) 所有复特征值实部非正：$\forall \lambda \in \operatorname{Sp}_{\mathbb{C}}(A),\; \operatorname{Re}(\lambda) \le 0$；
>   - (ii) 对于每一个落在虚轴上的特征值（$\operatorname{Re}(\lambda) = 0$），其**代数重数等于几何重数**（$m_{\mathrm{alg}}(\lambda) = m_{\mathrm{g\acute{e}o}}(\lambda)$，即对应 Jordan 块全为 $1$ 阶 / 半单特征值，等价于 $\ker(A-\lambda I_n)^2 = \ker(A-\lambda I_n)$ 或在极小多项式中重数 $d_j = 1$）。
>
> 3. **存在无界/发散解（Existence de solutions non bornées）**：当且仅当上述有界条件被破坏，分为两种机制：
> - **指数发散**：存在 $\lambda \in \operatorname{Sp}_{\mathbb{C}}(A)$ 满足 $\operatorname{Re}(\lambda) > 0$；
> - **多项式共振发散**：虽有 $\forall \lambda,\; \operatorname{Re}(\lambda) \le 0$，但存在虚轴特征值 $\lambda = i\omega$（$\omega \in \mathbb{R}$）满足 $m_{\mathrm{g\acute{e}o}}(i\omega) < m_{\mathrm{alg}}(i\omega)$（即至少存在一个阶数 $m \ge 2$ 的 Jordan 块），此时存在以 $t^{m-1}$ 阶增长的无界解（注意：若 $\omega \neq 0$，该解的实部仍会反复穿零点，故不存在 $\lim_{t\to+\infty} y(t)$，但其范数 $\limsup_{t\to+\infty}\lVert y(t)\rVert = +\infty$！）。

> [!note]- 完整双向严格证明：三类渐近行为与实矩阵有界性判据
> 注意：因为实矩阵 $A \in \mathcal{M}_n(\mathbb{R})$ 满足 $e^{tA}$ 在 $\mathbb{C}^n$ 上有界/趋零当且仅当它在实子空间 $\mathbb{R}^n$ 上有界/趋零（将复向量拆成实部与虚部 $z = x + iy$ 即可，且 $e^{tA}z = e^{tA}x + i e^{tA}y$），下面只需对 $\mathbb{C}^n$ 上的算子完成双向证明，即可同时覆盖 $\mathbb{K} = \mathbb{R}$ 与 $\mathbb{K} = \mathbb{C}$。
>
> **一、证明“全体解趋于 $0 \iff \forall \lambda,\; \operatorname{Re}(\lambda) < 0$”与指数估计**：
> - **($\implies$)**：任取 $\lambda \in \operatorname{Sp}_{\mathbb{C}}(A)$ 及其非零特征向量 $v \in \mathbb{C}^n \setminus \{0\}$。因为 $Av = \lambda v$，直接展开幂级数得 $e^{tA}v = e^{\lambda t}v$。从而
> $$
> \lVert e^{tA} v \rVert = \lvert e^{\lambda t} \rvert \lVert v \rVert = e^{\operatorname{Re}(\lambda) t} \lVert v \rVert.
> $$
> 若全体解当 $t \to +\infty$ 时趋于 $0$，则必有 $e^{\operatorname{Re}(\lambda) t} \to 0$，这迫使 $\operatorname{Re}(\lambda) < 0$。
> - **($\Longleftarrow$)**：假设 $\alpha(A) < 0$，取任意 $\sigma \in \,]0, -\alpha(A)[$，于是对每个特征值 $\lambda_j$ 均有 $\operatorname{Re}(\lambda_j) \le \alpha(A) < -\sigma$。利用相似化为复 Jordan 标准形 $A = P J P^{-1}$，只需估计每个 Jordan 块 $J_m(\lambda_j)$ 在 $t \ge 0$ 时的范数：
> $$
> \lVert e^{t J_m(\lambda_j)} \rVert \le e^{\operatorname{Re}(\lambda_j) t} \sum_{k=0}^{m-1} \frac{t^k}{k!} \lVert N_m \rVert^k = e^{-\sigma t} \left(e^{(\operatorname{Re}(\lambda_j) + \sigma) t} \sum_{k=0}^{m-1} \frac{t^k}{k!}\right).
> $$
> 由于 $\operatorname{Re}(\lambda_j) + \sigma < 0$，括号内的函数在 $[0, +\infty[$ 上连续且当 $t \to +\infty$ 时趋于 $0$，因此它在 $[0, +\infty[$ 上有界（记上界为 $M_j < +\infty$）。于是 $\lVert e^{tA} \rVert \le \lVert P \rVert \lVert P^{-1} \rVert (\max_j M_j) e^{-\sigma t} =: C_\sigma e^{-\sigma t} \xrightarrow{t \to +\infty} 0$。
>
> **二、证明“全体解在 $[0, +\infty[$ 有界 $\iff \operatorname{Re}(\lambda) \le 0$ 且 $\operatorname{Re}(\lambda) = 0$ 处均半单”**：
> - **($\Longleftarrow$)**：在复 Jordan 标准形 $J = \operatorname{diag}(J_{m_1}(\lambda_1), \dots, J_{m_s}(\lambda_s))$ 中，所有实部 $\operatorname{Re}(\lambda_l) < 0$ 的块由上一段已知在 $[0, +\infty[$ 上趋于 $0$ 从而有界；所有实部 $\operatorname{Re}(\lambda_l) = 0$ 的块，由半单条件（代数重数等于几何重数）必有阶数 $m_l = 1$，故该块指数就是标量 $e^{i\omega_l t}$，模恒为 $\lvert e^{i\omega_l t} \rvert = 1$！从而 $\lVert e^{tJ} \rVert$ 在 $[0, +\infty[$ 上有界，进而 $\lVert e^{tA} \rVert \le \lVert P \rVert \lVert P^{-1} \rVert \lVert e^{tJ} \rVert$ 一致有界。
> - **($\implies$)**（反证法）：
>   1. 若存在 $\lambda$ 使 $\operatorname{Re}(\lambda) > 0$，取特征向量 $v \neq 0$，则 $\lVert e^{tA}v \rVert = e^{\operatorname{Re}(\lambda)t}\lVert v \rVert \to +\infty$，无界！
>   2. 若 $\forall \lambda,\; \operatorname{Re}(\lambda) \le 0$，但存在纯虚特征值 $\lambda = i\omega$（$\omega \in \mathbb{R}$）满足 $m_{\mathrm{g\acute{e}o}}(i\omega) < m_{\mathrm{alg}}(i\omega)$，则广义特征空间严格大于特征空间，必存在阶数为 $2$ 的广义特征向量 $v_2 \in \ker(A - i\omega I_n)^2 \setminus \ker(A - i\omega I_n)$。令 $v_1 := (A - i\omega I_n)v_2 \neq 0$，显然 $(A - i\omega I_n)v_1 = 0$。利用矩阵指数直接展开 $e^{tA}v_2 = e^{i\omega t} e^{t(A - i\omega I_n)}v_2$：因为 $(A - i\omega I_n)^2 v_2 = 0$，泰勒级数在第 $1$ 项截断，得
> $$
> e^{tA} v_2 = e^{i\omega t} \bigl(v_2 + t(A - i\omega I_n)v_2\bigr) = e^{i\omega t}(v_2 + t v_1).
> $$
> 由反三角不等式，对 $t \ge 0$ 有
> $$
> \lVert e^{tA} v_2 \rVert = \lvert e^{i\omega t} \rvert \cdot \lVert v_2 + t v_1 \rVert \ge t\lVert v_1 \rVert - \lVert v_2 \rVert \xrightarrow{t \to +\infty} +\infty!
> $$
> 若 $A$ 为实矩阵，则 $\operatorname{Re}(e^{tA}v_2) = e^{tA}\operatorname{Re}(v_2)$ 与 $\operatorname{Im}(e^{tA}v_2) = e^{tA}\operatorname{Im}(v_2)$ 必至少有一个在 $[0, +\infty[$ 上无界，故存在实无界解！矛盾。

> [!warning] 经典反例剖析：为什么仅看 $\operatorname{Re}(\lambda) \le 0$ 不足以保证有界？（$t\cos t$ 共振陷阱）
> 很多初学者容易误记：“特征值实部全部 $\le 0$ 时解就有界。” 这是**完全错误**的！只要虚轴上出现亏格 Jordan 块，哪怕特征值全在虚轴上、没有一个实部为正，系统也会像处于无阻尼受迫共振中的弹簧一样发生**多项式级无界发散**。
>
> 考察 $4\times 4$ 实分块上三角矩阵（对应四阶标量方程 $(D^2 + 1)^2 u = 0$）：
> $$
> A = \begin{pmatrix} 0 & -1 & 1 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & -1 \\ 0 & 0 & 1 & 0 \end{pmatrix} = \begin{pmatrix} J_0 & I_2 \\ 0 & J_0 \end{pmatrix}, \qquad J_0 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}.
> $$
> 1. **谱特征分析**：$\chi_A(X) = (X^2 + 1)^2 = (X - i)^2 (X + i)^2$，故所有特征值 $\pm i$ 的实部**均为 $0$**。但计算 $\operatorname{rk}(A - iI_4)$ 可知 $\dim\ker(A - iI_4) = 1 < 2 = m_{\mathrm{alg}}(i)$，即 $i$ 与 $-i$ 均对应 $2$ 阶 Jordan 块！
> 2. **显式计算 $\exp(tA)$**：将 $A$ 拆分为可交换的半单部分与幂零部分 $A = \begin{pmatrix} J_0 & 0 \\ 0 & J_0 \end{pmatrix} + \begin{pmatrix} 0 & I_2 \\ 0 & 0 \end{pmatrix} = D + N$，其中 $N^2 = 0$。从而
> $$
> \exp(tA) = \begin{pmatrix} R(t) & 0 \\ 0 & R(t) \end{pmatrix}\begin{pmatrix} I_2 & t I_2 \\ 0 & I_2 \end{pmatrix} = \begin{pmatrix} R(t) & t R(t) \\ 0 & R(t) \end{pmatrix}, \qquad R(t) = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}.
> $$
> 3. **构造无界实解**：取初值 $y_0 = (0, 0, 1, 0)^\top$，立刻得到显式实解
> $$
> y(t) = \exp(tA)y_0 = \begin{pmatrix} t\cos t \\ t\sin t \\ \cos t \\ \sin t \end{pmatrix}, \qquad \lVert y(t) \rVert_2 = \sqrt{t^2 + 1} \xrightarrow{t \to +\infty} +\infty.
> $$
> 其第一分量恰为经典的振幅线性爆破振荡函数 **$t\cos t$**——它既不单调趋于无穷，也不保持有界，而是以不断放大的振幅永远穿过 $0$ 点！

---

## §5 四道典型实战例题完整精讲

> [!example] 例题 1（复系数 Jordan 标准形与 Dunford 谱分解双法求 $\exp(tA)$）
> 设复矩阵
> $$
> A = \begin{pmatrix} 1+i & 1 & 0 \\ -1 & -1+i & 1 \\ 0 & 0 & -1+i \end{pmatrix} \in \mathcal{M}_3(\mathbb{C}).
> $$
> 试用**法一（Dunford 谱分解）**与**法二（Jordan 标准形）**分别计算 $\exp(tA)$，并验证两种方法结果完全一致。

> [!question]- 完整解答（含逐行验证与双法核对）
> **预处理：求特征多项式与特征值**。
> 按第 3 行展开特征多项式：
> $$
> \chi_A(X) = \det(X I_3 - A) = \bigl(X - (-1+i)\bigr)\det\begin{pmatrix} X - (1+i) & -1 \\ 1 & X - (-1+i) \end{pmatrix}.
> $$
> 记 $Y = X - i$，则 $2\times 2$ 行列式为 $(Y - 1)(Y + 1) + 1 = Y^2 = (X - i)^2$。因此
> $$
> \chi_A(X) = (X - i)^2\bigl(X - (i - 1)\bigr).
> $$
> 矩阵 $A$ 有两个互异复特征值：$\lambda_1 = i$（代数重数 $2$）和 $\lambda_2 = i - 1$（代数重数 $1$）。
>
> ---
> **法一：Dunford 谱分解法（无需凑 Jordan 基底 $P$）**
> 1. **计算移位矩阵**：
> $$
> M_1 := A - i I_3 = \begin{pmatrix} 1 & 1 & 0 \\ -1 & -1 & 1 \\ 0 & 0 & -1 \end{pmatrix}, \qquad M_2 := A - (i-1)I_3 = M_1 + I_3 = \begin{pmatrix} 2 & 1 & 0 \\ -1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}.
> $$
> 算平方得
> $$
> M_1^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & -2 \\ 0 & 0 & 1 \end{pmatrix} \neq 0, \qquad M_1^2 M_2 = 0.
> $$
> 2. **利用 Bézout 恒等式求谱投影 $\Pi_1, \Pi_2$**：观察到多项式恒等式
> $$
> 1 = \bigl(1 - (X-i)^2\bigr) + (X-i)^2 = (1 - X + i)\bigl(X - (i-1)\bigr) + (X - i)^2.
> $$
> 其中第一项含因子 $(X - (i-1))$，第二项含因子 $(X - i)^2$！直接将 $X = A$ 代入即得两个正交谱投影：
> $$
> \Pi_1 = I_3 - M_1^2 = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{pmatrix}, \qquad \Pi_2 = M_1^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & -2 \\ 0 & 0 & 1 \end{pmatrix}.
> $$
> 3. **写出 Dunford 分解 $A = D + N$**：
> $$
> D = i\Pi_1 + (i-1)\Pi_2 = i(\Pi_1 + \Pi_2) - \Pi_2 = i I_3 - M_1^2 = \begin{pmatrix} i & 0 & -1 \\ 0 & i & 2 \\ 0 & 0 & i-1 \end{pmatrix},
> $$
> $$
> N = A - D = M_1 + M_1^2 = \begin{pmatrix} 1 & 1 & 1 \\ -1 & -1 & -1 \\ 0 & 0 & 0 \end{pmatrix}.
> $$
> 核对：$N^2 = 0$（第 1、2 行之和为零且第 3 行为零），$DN = ND = iN$。
> 4. **合成 $\exp(tA)$**：注意到 $M_1^2 N = 0$，而 $\exp(tD) = e^{it}\Pi_1 + e^{(i-1)t}\Pi_2 = e^{it}\bigl(I_3 + (e^{-t}-1)M_1^2\bigr)$，于是
> $$
> \exp(tA) = \exp(tD)(I_3 + tN) = e^{it}\bigl(I_3 + tN + (e^{-t}-1)M_1^2\bigr) = e^{it}\begin{pmatrix} 1+t & t & t + e^{-t} - 1 \\ -t & 1-t & -t - 2(e^{-t}-1) \\ 0 & 0 & e^{-t} \end{pmatrix}.
> $$
>
> ---
> **法二：Jordan 标准形法（验证一致）**
> 1. **求特征空间与 Jordan 链**：
> - 对 $\lambda_1 = i$：$\ker(M_1)$ 由 $x_1 + x_2 = 0,\; x_3 = 0$ 张成，但 $M_1^2 \neq 0$ 表明 $i$ 对应一个 $2$ 阶 Jordan 块。先取 $v_2 = (1, 0, 0)^\top \in \ker(M_1^2) \setminus \ker(M_1)$，令
> $$
> v_1 := M_1 v_2 = \begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix} \in \ker(M_1) \setminus \{0\}.
> $$
> - 对 $\lambda_2 = i - 1$：解 $M_2 v_3 = 0$（即 $2x_1 + x_2 = 0,\; -x_1 + x_3 = 0$），取 $v_3 = (1, -2, 1)^\top$。
> 2. **构造过渡矩阵 $P$ 与求逆 $P^{-1}$**：令 $P = [v_1 \;\; v_2 \;\; v_3] = \begin{pmatrix} 1 & 1 & 1 \\ -1 & 0 & -2 \\ 0 & 0 & 1 \end{pmatrix}$，$\det P = 1$。直接凑出标准基的表示：$e_1 = v_2,\; e_2 = v_2 - v_1,\; e_3 = v_3 - 2v_1 + v_2$，得全整数逆矩阵
> $$
> P^{-1} = \begin{pmatrix} 0 & -1 & -2 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}, \qquad J = P^{-1} A P = \begin{pmatrix} i & 1 & 0 \\ 0 & i & 0 \\ 0 & 0 & i-1 \end{pmatrix}.
> $$
> 3. **回代相乘**：
> $$
> \exp(tA) = P e^{tJ} P^{-1} = e^{it}\begin{pmatrix} 1 & 1 & 1 \\ -1 & 0 & -2 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & t & 0 \\ 0 & 1 & 0 \\ 0 & 0 & e^{-t} \end{pmatrix}\begin{pmatrix} 0 & -1 & -2 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} = e^{it}\begin{pmatrix} 1+t & t & t + e^{-t} - 1 \\ -t & 1-t & -t - 2(e^{-t}-1) \\ 0 & 0 & e^{-t} \end{pmatrix}.
> $$
> 两种方法所得矩阵每个元素完全吻合，且在 $t = 0$ 时退化为 $I_3$。

> [!example] 例题 2（实系数矩阵含实特征值与共轭复特征值求 $\exp(tA)$）
> 设实矩阵
> $$
> A = \begin{pmatrix} 3 & 2 & -4 \\ 4 & 3 & -4 \\ 4 & 4 & -5 \end{pmatrix} \in \mathcal{M}_3(\mathbb{R}).
> $$
> 计算实数矩阵指数 $\exp(tA)$（要求最终表达式不含虚数单位 $i$），并据此写出初值问题 $y'(t) = Ay(t),\; y(0) = (1, 0, 0)^\top$ 的唯一实解。

> [!question]- 完整解答
> **第一步：计算特征多项式**。
> $$
> \chi_A(X) = \det\begin{pmatrix} X-3 & -2 & 4 \\ -4 & X-3 & 4 \\ -4 & -4 & X+5 \end{pmatrix}.
> $$
> 将第 1 行减去第 3 行（保持其余行不变，或直接列变换 $C_1 \leftarrow C_1 + C_3$）：将第 3 列加到第 1 列得
> $$
> \chi_A(X) = \det\begin{pmatrix} X+1 & -2 & 4 \\ 0 & X-3 & 4 \\ X+1 & -4 & X+5 \end{pmatrix} = (X+1)\det\begin{pmatrix} 1 & -2 & 4 \\ 0 & X-3 & 4 \\ 1 & -4 & X+5 \end{pmatrix}.
> $$
> 将第 1 行乘以 $-1$ 加到第 3 行，再按第 1 列展开：
> $$
> \chi_A(X) = (X+1)\det\begin{pmatrix} X-3 & 4 \\ -2 & X+1 \end{pmatrix} = (X+1)\bigl((X-3)(X+1) + 8\bigr) = (X+1)(X^2 - 2X + 5).
> $$
> 特征值为：实特征值 $\lambda_1 = -1$，以及共轭复特征值 $\lambda_{2,3} = 1 \pm 2i$（即 $\alpha = 1,\; \beta = 2$）。
>
> **第二步：求实特征向量与复特征向量，构造标准实基底**。
> - 对 $\lambda_1 = -1$：解 $(A + I_3)e_1 = 0$，即 $\begin{pmatrix} 4 & 2 & -4 \\ 4 & 4 & -4 \\ 4 & 4 & -4 \end{pmatrix} e_1 = 0$，解得 $x_2 = 0,\; x_1 = x_3$，取
> $$
> e_1 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}.
> $$
> - 对 $\lambda_2 = 1 + 2i$：解 $(A - (1+2i)I_3)v = 0$：
> $$
> \begin{pmatrix} 2-2i & 2 & -4 \\ 4 & 2-2i & -4 \\ 4 & 4 & -6-2i \end{pmatrix}\begin{pmatrix} v_1 \\ v_2 \\ v_3 \end{pmatrix} = 0.
> $$
> 第 2 行减第 1 行得 $(2+2i)v_1 - 2i v_2 = 0 \implies v_2 = \frac{2+2i}{2i}v_1 = (1 - i)v_1$。取 $v_1 = 1$，则 $v_2 = 1 - i$，代入第 1 行得 $4 v_3 = (2-2i) + 2(1-i) = 4(1-i) \implies v_3 = 1 - i$。因此复特征向量为：
> $$
> v = \begin{pmatrix} 1 \\ 1-i \\ 1-i \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} - i\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}.
> $$
> 按 [[#^sec-3-2|§3.2]] 规范取 $e_2 = \operatorname{Re}(v) = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ 与 $e_3 = -\operatorname{Im}(v) = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$，构成过渡矩阵
> $$
> P = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}, \qquad \det P = 1.
> $$
> 现场验算 $A e_2 = (1, 3, 3)^\top = e_2 + 2e_3$ 与 $A e_3 = (-2, -1, -1)^\top = -2e_2 + e_3$，确证：
> $$
> B = P^{-1} A P = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & 2 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 0 & 1 \end{pmatrix}.
> $$
>
> **第三步：计算 $\exp(tA) = P \exp(tB) P^{-1}$**。
> 由实标准块指数公式得：
> $$
> \exp(tB) = \begin{pmatrix} e^{-t} & 0 & 0 \\ 0 & e^t \cos(2t) & -e^t \sin(2t) \\ 0 & e^t \sin(2t) & e^t \cos(2t) \end{pmatrix}.
> $$
> 先计算左乘 $P \exp(tB)$：
> $$
> P \exp(tB) = \begin{pmatrix} e^{-t} & e^t\cos(2t) & -e^t\sin(2t) \\ 0 & e^t\bigl(\cos(2t)+\sin(2t)\bigr) & e^t\bigl(\cos(2t)-\sin(2t)\bigr) \\ e^{-t} & e^t\bigl(\cos(2t)+\sin(2t)\bigr) & e^t\bigl(\cos(2t)-\sin(2t)\bigr) \end{pmatrix}.
> $$
> 再右乘 $P^{-1}$ 整理得到全实数结果：
> $$
> \exp(tA) = \begin{pmatrix} e^t(\cos 2t + \sin 2t) & -e^{-t} + e^t\cos 2t & e^{-t} - e^t(\cos 2t + \sin 2t) \\ 2e^t\sin 2t & e^t(\cos 2t + \sin 2t) & -2e^t\sin 2t \\ 2e^t\sin 2t & -e^{-t} + e^t(\cos 2t + \sin 2t) & e^{-t} - 2e^t\sin 2t \end{pmatrix}.
> $$
> 检验：$t = 0$ 时为 $I_3$；对 $t$ 求导并令 $t = 0$ 恰等于 $A$。
> 故满足 $y(0) = (1, 0, 0)^\top$ 的唯一实解就是 $\exp(tA)$ 的第一列：
> $$
> y(t) = e^t\begin{pmatrix} \cos(2t) + \sin(2t) \\ 2\sin(2t) \\ 2\sin(2t) \end{pmatrix}.
> $$

> [!example] 例题 3（Duhamel 常数变易公式求解重根共振非齐次初值问题）
> 求解如下 $2$ 维非齐次线性初值问题（要求最终不留未定积分号）：
> $$
> y'(t) = \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix} y(t) + \begin{pmatrix} e^{2t} \\ 0 \end{pmatrix}, \qquad y(0) = \begin{pmatrix} 1 \\ -1 \end{pmatrix}.
> $$

> [!question]- 完整解答
> **第一步：利用二阶重根公式秒杀 $\exp(tA)$**。
> 记 $A = \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix}$。由 $\operatorname{tr}(A) = 4$ 且 $\det(A) = 4$，得特征多项式 $\chi_A(X) = X^2 - 4X + 4 = (X - 2)^2$，有二重实特征值 $\lambda_0 = 2$。
> 计算幂零部分 $N = A - 2I_2 = \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix}$，容易验证 $N^2 = 0$，从而由武器 ③（二阶重根公式）：
> $$
> \exp(tA) = e^{2t}\bigl(I_2 + t(A - 2I_2)\bigr) = e^{2t}\begin{pmatrix} 1-t & t \\ -t & 1+t \end{pmatrix}.
> $$
>
> **第二步：代入 Duhamel 公式计算齐次项与特解项**。
> 由 [[#§2 自治线性系统求解与 Duhamel 常数变易公式|§2]] 定理，唯一解为
> $$
> y(t) = \exp(tA) y(0) + \int_0^t \exp\bigl((t-s)A\bigr) b(s)\,ds.
> $$
> 1. 齐次部分：
> $$
> \exp(tA) y(0) = e^{2t}\begin{pmatrix} 1-t & t \\ -t & 1+t \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} = e^{2t}\begin{pmatrix} 1 - 2t \\ -1 - 2t \end{pmatrix}.
> $$
> 2. 非齐次卷积项：被积函数为
> $$
> \exp\bigl((t-s)A\bigr) b(s) = e^{2(t-s)}\begin{pmatrix} 1-(t-s) & t-s \\ -(t-s) & 1+(t-s) \end{pmatrix}\begin{pmatrix} e^{2s} \\ 0 \end{pmatrix} = e^{2t}\begin{pmatrix} 1 - t + s \\ -t + s \end{pmatrix}.
> $$
> （这里 $e^{-2s}$ 与非齐次项 $e^{2s}$ 相抵消，正是系统特征根与外激励频率一致时的“线性共振”表现！）逐分量从 $0$ 到 $t$ 积分：
> $$
> \int_0^t \exp\bigl((t-s)A\bigr) b(s)\,ds = e^{2t}\begin{pmatrix} \int_0^t (1 - t + s)\,ds \\ \int_0^t (-t + s)\,ds \end{pmatrix} = e^{2t}\begin{pmatrix} t - \frac{t^2}{2} \\ -\frac{t^2}{2} \end{pmatrix}.
> $$
>
> **第三步：合并结果并回代验算**。
> $$
> y(t) = e^{2t}\begin{pmatrix} 1 - t - \frac{t^2}{2} \\ -1 - 2t - \frac{t^2}{2} \end{pmatrix}.
> $$
> 验算：$y(0) = (1, -1)^\top$；求导得 $y_1'(t) = e^{2t}(1 - 3t - t^2)$，而 $y_1 + y_2 + e^{2t} = e^{2t}(1 - 3t - t^2)$；$y_2'(t) = e^{2t}(-4 - 5t - t^2)$，而 $-y_1 + 3y_2 = e^{2t}(-4 - 5t - t^2)$。完全正确！

> [!example] 例题 4（含参矩阵族 $t \to +\infty$ 渐近行为精细判别）
> 设参数 $\mu \in \mathbb{R}$，考察实线性微分方程组 $y'(t) = A_\mu y(t)$，其中
> $$
> A_\mu = \begin{pmatrix} \mu^2 - 1 & \mu + 1 & 0 \\ 0 & \mu^2 - 1 & 1 \\ 0 & 0 & \mu - 1 \end{pmatrix}.
> $$
> 试按参数 $\mu \in \mathbb{R}$ 完整讨论：
> 1. $\mu$ 取何值时，系统**一切解**当 $t \to +\infty$ 时趋于 $0$？
> 2. $\mu$ 取何值时，系统**一切解**在 $[0, +\infty[$ 上有界（但不一定趋于 $0$）？
> 3. $\mu$ 取何值时，系统存在 $t \to +\infty$ 时**无界发散**的解？并在每个临界点处写出显式解机制。

> [!question]- 完整解答
> **第一步：提取谱信息与临界参数**。
> 由于 $A_\mu$ 是上三角矩阵，其复特征值直接由对角元读出：
> $$
> \lambda_1 = \lambda_2 = \mu^2 - 1, \qquad \lambda_3 = \mu - 1 \quad (\text{均为实数}).
> $$
> 令特征值符号发生改变，得到两个临界参数 $\mu = -1$ 和 $\mu = 1$：
> - 当 $\mu \in \,]-1, 1[$ 时，$\mu^2 - 1 < 0$ 且 $\mu - 1 < 0$；
> - 当 $\mu > 1$ 时，$\mu^2 - 1 > 0$ 且 $\mu - 1 > 0$；
> - 当 $\mu < -1$ 时，$\mu^2 - 1 > 0$ 而 $\mu - 1 < 0$。
>
> **第二步：逐区间与临界点利用 [[#§4 解的渐近行为（Comportement asymptotique des solutions）|§4]] 谱判据定理判别**。
> 1. **情形 $\mu \in \,]-1, 1[$**：所有特征值严格小于 $0$（Hurwitz 条件成立）。因此**一切解当 $t \to +\infty$ 时指数衰减趋于 $0$**（包括全局有界性自动满足）。
> 2. **情形 $\mu \in \,]-\infty, -1[ \cup ]1, +\infty[$（即 $\lvert \mu \rvert > 1$）**：特征值 $\lambda_1 = \mu^2 - 1 > 0$ 严格为正，故**存在指数爆破的无界解**（只要初值沿 $\lambda_1$ 特征空间的分量非零，就有 $\lVert y(t) \rVert \sim c e^{(\mu^2-1)t} \to +\infty$）。
> 3. **临界点 $\mu = -1$（易错精细点！）**：此时
> $$
> A_{-1} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & -2 \end{pmatrix}.
> $$
> 特征值为 $0$（代数重数 $m_{\mathrm{alg}}(0) = 2$）和 $-2$（代数重数 $1$）。全部特征值满足 $\operatorname{Re}(\lambda) \le 0$，但必须检查零特征值的几何重数！
> 计算矩阵秩：$\operatorname{rk}(A_{-1} - 0 I_3) = 1$，故几何重数为
> $$
> m_{\mathrm{g\acute{e}o}}(0) = \dim\ker(A_{-1}) = 3 - 1 = 2 = m_{\mathrm{alg}}(0)!
> $$
> 零特征值是**半单**的（两个 $1$ 阶 Jordan 块）！事实上可以直接算出
> $$
> \exp(t A_{-1}) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & \frac{1 - e^{-2t}}{2} \\ 0 & 0 & e^{-2t} \end{pmatrix}.
> $$
> 对任意初值 $y_0 = (a, b, c)^\top$，解为 $y(t) = \bigl(a,\; b + \frac{c}{2}(1 - e^{-2t}),\; c e^{-2t}\bigr)^\top$。当 $t \to +\infty$ 时，**全体解都在 $[0, +\infty[$ 上有界**（且收敛至极限向量 $(a, b + c/2, 0)^\top$），但并非全部趋于 $0$。
> 4. **临界点 $\mu = 1$（非半单退化共振！）**：此时
> $$
> A_1 = \begin{pmatrix} 0 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}.
> $$
> 唯一特征值 $0$ 的代数重数为 $3$，而 $\operatorname{rk}(A_1) = 2 \implies m_{\mathrm{g\acute{e}o}}(0) = 1 < 3$！计算得 $A_1^2 = \begin{pmatrix} 0 & 0 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \neq 0,\; A_1^3 = 0$，从而
> $$
> \exp(t A_1) = I_3 + t A_1 + \frac{t^2}{2} A_1^2 = \begin{pmatrix} 1 & 2t & t^2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix}.
> $$
> 取初值 $y_0 = (0, 0, 1)^\top$ 得 $y(t) = (t^2, t, 1)^\top$，以 **$t^2$ 多项式速率发散至无穷大**。
>
> **结论汇总**：
> - 一切解趋于 $0$：$\mu \in \,]-1, 1[$；
> - 一切解在 $[0, +\infty[$ 上有界：$\mu \in [-1, 1[$；
> - 存在无界解：$\mu \in \,]-\infty, -1[ \cup [1, +\infty[$。

---

## §6 本章核心要点自检清单

- [ ] 能用算子范数次乘性证明 $\exp(tA)$ 在紧集上的正规收敛性，并会严格证明求导公式与 $AB=BA \implies e^{A+B}=e^A e^B$；
- [ ] 能随手写出不可交换时 $e^{A+B} \neq e^A e^B$ 的反例；
- [ ] 熟练掌握复矩阵的 Jordan 标准形与 **Dunford 谱分解 $A=D+N$**，理解为何 Dunford 分解不必寻找 Jordan 过渡矩阵 $P$；
- [ ] 对实矩阵共轭复根，能零失误利用 $P = [\operatorname{Re}(v) \;\; -\operatorname{Im}(v)]$ 得到纯实数矩阵指数，并会使用二阶矩阵三条 Cayley–Hamilton 黄金公式；
- [ ] 牢记 $t \to +\infty$ 时解**全部趋于 $0$**（Hurwitz 条件）与**全部有界**（$\operatorname{Re}(\lambda) \le 0$ 且虚轴根全半单）的充要谱条件，并能解释 $t\cos t$ 反例的机理。

> **下一步学习**：[[EDO-05-自治系统流与二维相图几何分析]] —— 我们将把线性系统的一维参数群 $\exp(tA)$ 推广至一般非线性自治系统的局部/全局流 $\phi_t(x)$，并系统绘出二维相图的全部几何家族。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
