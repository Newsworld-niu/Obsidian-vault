---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 常微分方程]]"
order: 5
topics:
  - "[[ODE]]"
status: learning
aliases:
  - "EDO-05 自治系统流与二维相图几何分析"
  - "Flots et portraits de phase : cas autonome"
chapter: "Chapitre 4 : Stabilité des équilibres (Flots et portraits de phase)"
created: 2026-11-23
updated: 2026-11-23
last_reviewed:
---

# EDO-05 自治系统流与二维相图几何分析 `[按首页大纲补全拓展]`

> [!abstract] 导航与大纲定位 `[按首页大纲补全拓展]`
> - **所属课程**：[[00-MOC-课程学习总导航]] $\to$ [[EDO-00-MOC-常微分方程导学与全局脉络]]
> - **前序基础**：[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性]]、[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]、[[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]]
> - **后续延伸**：[[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法]]
> - **配套工具**：[[REF-01-中法数学核心术语与符号对照词典]]、[[REF-03-常微分方程公式定理与解题套路速查表]]
> - **讲义依据说明**：本篇对应刘全升教授讲义第 1 页教学大纲（`Contenu`）第 4 板块前半：**Flots et portraits de phase : cas autonome. Orbites et portraits de phase. Linéarisation et perturbation du flot. Dépendance par rapport à un paramètre.** 以及第 4 板块中 **Le cas affine** 的相图平移结构。因讲义 PDF 正文仅含第 1 章，本篇依据大纲与参考文献（Barilari L3 讲义、Lelong-Ferrand & Arnaudiès Tome 4、Bronson）做全面补全深化。

```mermaid
flowchart LR
    A["自治向量场 f(x) 与时间平移不变性"] --> B["最大流定义域 D 与局部微分同胚群 phi_(t+s) = phi_t o phi_s"]
    B --> C["相空间轨线无交划分与拓扑三分定理"]
    C --> D["一维单调刚性推论与二维首次积分相图绘制 SOP"]
    B --> E["流的含参光滑依赖与一阶变分方程"]
    E --> F["二维线性与仿射系统 (tr A, det A) 相图全分类"]
    F --> G["EDO-06: 平衡点稳定性与 Lyapunov 函数"]
```

---

## §1 自治系统时间平移不变性与最大流（Flot maximal）

> [!tip] 零基础直觉引入：从“随风向变化的航行”到“稳态流场”
> 非自治系统 $x'(t) = f(t, x(t))$ 好比海面上**风向和洋流每时每刻都在改变**：今天 8 点从坐标 $x_0$ 下水漂流 1 小时，与明天 8 点从同一地点 $x_0$ 下水漂流 1 小时，走出的路径通常截然不同。
> 而**自治系统（Système autonome）** $x'(t) = f(x(t))$ 中的向量场 $f : \Omega \to \mathbb{R}^n$ 不显含时间 $t$，宛如一条流动规律永恒不变的河流：你在任何时刻经过点 $x_0$，所受的瞬时速度永远是同一个箭头 $f(x_0)$。因此，只要知道“$t = 0$ 时刻从每一个点 $x_0$ 出发经过时间 $t$ 后会漂到哪里”，就掌握了整片空间全部的动力学！这个把空间点映射为 $t$ 秒后新位置的变换族 $\phi_t(x_0)$，就是所谓的**流（Flot）**。

### 1.1 时间平移不变性与最大流的定义

以下全篇均假定：$\Omega \subset \mathbb{R}^n$ 是非空开集，自治向量场 $f : \Omega \to \mathbb{R}^n$ 至少是**局部 Lipschitz 连续**的（大多数情形下更假设 $f \in C^1(\Omega, \mathbb{R}^n)$ 或 $C^k(\Omega, \mathbb{R}^n)$，$k \ge 1$，因为 $C^1 \implies$ 局部 Lipschitz）。

> [!info] 严格定义：自治系统的时间平移不变性与最大流
> 1. **时间平移不变性引理（Invariance par translation temporelle）**：若 $u : I \to \Omega$ 是自治微分方程 $x' = f(x)$ 的解，则对任意 $\tau \in \mathbb{R}$，平移后的函数
> $$
> v(t) := u(t - \tau), \qquad t \in I + \tau = \{s + \tau \mid s \in I\}
> $$
> 也是方程 $x' = f(x)$ 的解。特别地，**所有自治 Cauchy 问题都可以规范地把初始时刻设为 $t_0 = 0$**：若 $\tilde{u}$ 是以 $t_0 = 0$、初值 $x_0$ 的最大解（生命期为 $]T_-(x_0), T_+(x_0)[$），则以 $(t_0, x_0)$ 为初值的最大解恰为 $u(t) = \tilde{u}(t - t_0)$，生命期为 $]t_0 + T_-(x_0),\, t_0 + T_+(x_0)[$。
> 2. **最大流定义域与流映射（Flot maximal）**：记
> $$
> \mathcal{D} := \bigl\{(t, x) \in \mathbb{R} \times \Omega \;\big|\; T_-(x) < t < T_+(x)\bigr\},
> $$
> 其中 $]T_-(x), T_+(x)[$ 为如下规范 Cauchy 问题的唯一最大解（参见 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]）的生命区间：
> $$
> \begin{cases} \partial_t \Phi(t, x) = f(\Phi(t, x)), & t \in \,]T_-(x), T_+(x)[, \\ \Phi(0, x) = x. \end{cases}
> $$
> 映射 $\Phi : \mathcal{D} \to \Omega$ 称为向量场 $f$ 生成的**最大流**。对于固定的时间 $t \in \mathbb{R}$，定义时间-$t$ 切片定义域和截面映射：
> $$
> \Omega_t := \bigl\{x \in \Omega \;\big|\; (t, x) \in \mathcal{D}\bigr\} = \bigl\{x \in \Omega \;\big|\; T_-(x) < t < T_+(x)\bigr\}, \qquad \phi_t(x) := \Phi(t, x) \quad (x \in \Omega_t).
> $$
> 当对一切 $x \in \Omega$ 均有 $T_-(x) = -\infty$ 且 $T_+(x) = +\infty$ 时（即 $\mathcal{D} = \mathbb{R} \times \Omega$），称向量场 $f$ 是**完备的（champ complet）**，此时流称为**全局流（flot global）**。

### 1.2 单参数局部与全局微分同胚群性质

> [!important] 核心定理：最大流的拓扑开放性、群余圈律与局部微分同胚性
> 设 $f \in C^k(\Omega, \mathbb{R}^n)$（$k \ge 1$），$\Phi : \mathcal{D} \to \Omega$ 为其最大流。则：
> 1. **开域性质与生命期半连续性**：$\mathcal{D}$ 是 $\mathbb{R} \times \Omega$ 中的**开集**（从而对每个 $t \in \mathbb{R}$，$\Omega_t$ 也是 $\Omega$ 中的开集）；函数 $x \mapsto T_+(x)$ 在 $\Omega$ 上**下半连续**，$x \mapsto T_-(x)$ 在 $\Omega$ 上**上半连续**；流映射 $\Phi \in C^k(\mathcal{D}, \Omega)$。
> 2. **单位元**：$\Omega_0 = \Omega$ 且 $\phi_0 = \mathrm{id}_\Omega$。
> 3. **单参数局部群性质（Loi de groupe / cocycle）**：设 $s \in \mathbb{R}$ 且 $x \in \Omega_s$（即 $(s, x) \in \mathcal{D}$）。则对任意 $t \in \mathbb{R}$：
> $$
> (t + s, x) \in \mathcal{D} \iff \bigl(t, \phi_s(x)\bigr) \in \mathcal{D},
> $$
> 换言之，最大生命边界满足**精确平移关系**：
> $$
> T_-\bigl(\phi_s(x)\bigr) = T_-(x) - s, \qquad T_+\bigl(\phi_s(x)\bigr) = T_+(x) - s.
> $$
> 并且一旦上述条件成立，就有**流合成律**：
> $$
> \phi_{t+s}(x) = \phi_t\bigl(\phi_s(x)\bigr) = (\phi_t \circ \phi_s)(x).
> $$
> 4. **时间-$t$ 映射的微分同胚性**：对任意固定 $t \in \mathbb{R}$，映射 $\phi_t : \Omega_t \to \Omega_{-t}$ 是满的 $C^k$ **微分同胚（difféomorphisme de classe $C^k$）**，其逆映射正是倒流时间映射：
> $$
> (\phi_t)^{-1} = \phi_{-t} : \Omega_{-t} \xrightarrow{\;\sim\;} \Omega_t.
> $$
> 5. **完备情形（全局流）**：若 $f$ 完备，则对一切 $t \in \mathbb{R}$ 有 $\Omega_t = \Omega$，且映射 $t \mapsto \phi_t$ 给出群 $(\mathbb{R}, +)$ 到微分同胚群 $\mathrm{Diff}^k(\Omega)$ 的一个群同态。特别地，若 $f(x) = Ax$ 为线性系统，则 $\phi_t(x) = \exp(tA)x$。

> [!note]- 完整严格证明：流群性质 $\phi_{t+s} = \phi_t \circ \phi_s$、开放性与逆映射
> **第一步：时间平移不变性与群合成律**。
> 设 $s \in \,]T_-(x), T_+(x)[$，记 $y := \phi_s(x)$。考察平移后的函数
> $$
> v(\tau) := \phi_{\tau + s}(x), \qquad \tau \in \,]T_-(x) - s,\; T_+(x) - s[.
> $$
> 首先，$v(0) = \phi_s(x) = y$，且对任意 $\tau$ 有 $v'(\tau) = \partial_t\Phi(\tau+s, x) = f(\Phi(\tau+s, x)) = f(v(\tau))$，故 $v$ 是以 $(0, y)$ 为初值的解。
> 其次，验证 $v$ 是最大解：若存在定义在严格更大开区间 $J \supsetneq \,]T_-(x)-s, T_+(x)-s[$ 上的解 $w : J \to \Omega$ 满足 $w(0) = y$，则可定义 $\tilde{w}(t) := w(t - s)$（$t \in J + s \supsetneq \,]T_-(x), T_+(x)[$）。因 $\tilde{w}(s) = w(0) = y = \phi_s(x)$，由最大解与粘合引理（参见 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]），$\tilde{w}$ 在 $s$ 处与 $\Phi(\cdot, x)$ 重合故必为同一个最大解的延拓，这与 $]T_-(x), T_+(x)[$ 的极大性矛盾！
> 由此一举证得：
> - $v$ 的定义域恰为 $y = \phi_s(x)$ 的最大存在区间，即 $T_\pm(\phi_s(x)) = T_\pm(x) - s$；
> - 故 $(t, \phi_s(x)) \in \mathcal{D} \iff T_-(x) - s < t < T_+(x) - s \iff (t+s, x) \in \mathcal{D}$；
> - 且由唯一性得 $\phi_t(\phi_s(x)) = v(t) = \phi_{t+s}(x)$。
>
> **第二步：$\mathcal{D}$ 的开性、下半连续性与逆映射**。
> - **$\mathcal{D}$ 为开集及 $T_+$ 下半连续**：取任意 $(t^*, x^*) \in \mathcal{D}$（不妨设 $t^* \ge 0$）。在紧凑时间闭区间 $[0, t^*]$ 上，紧轨迹 $K_0 = \{\Phi(t, x^*) \mid 0 \le t \le t^*\} \subset \Omega$ 是紧集。由局部一致 Cauchy–Lipschitz 与连续依赖定理（参见 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^th-1-15|定理 1.15]]），沿有限个覆盖 $K_0$ 的局部一致步长 $\delta$ 逐步粘接并利用紧凑区间 $[0, t^* + \varepsilon]$ 上的 Gronwall 估计，存在 $\eta > 0$ 与 $\varepsilon > 0$，使对一切 $x \in B(x^*, \eta)$，从 $x$ 出发的最大解在 $[-\varepsilon, t^* + \varepsilon]$ 上均不离开 $\Omega$！于是 $]-\varepsilon, t^*+\varepsilon[ \times B(x^*, \eta) \subset \mathcal{D}$，证得 $\mathcal{D}$ 为开集；特别取 $(t^* - \varepsilon, x^*)$ 即蕴含 $T_+(x) > t^* - \varepsilon$ 在 $B(x^*, \eta)$ 上成立，即 $T_+$ 下半连续（同理 $T_-$ 上半连续）。
> - **逆映射**：对 $x \in \Omega_t$，由 $(t, x) \in \mathcal{D}$ 与 $0 = -t + t \in \,]T_-(x), T_+(x)[$，利用已证的充要条件知 $(-t, \phi_t(x)) \in \mathcal{D}$，即 $\phi_t(x) \in \Omega_{-t}$，且 $\phi_{-t}(\phi_t(x)) = \phi_{0}(x) = x$。对称地将 $t$ 换为 $-t$ 知对任意 $y \in \Omega_{-t}$ 有 $\phi_t(\phi_{-t}(y)) = y$。加之 $\Phi \in C^k(\mathcal{D}, \Omega)$（[[#§3 流的线性化、微扰与含参依赖性（Linéarisation, perturbation et dépendance par rapport à un paramètre）|§3]] 将严格证明）蕴含截面映射 $\phi_t, \phi_{-t}$ 均为 $C^k$，故 $\phi_t : \Omega_t \to \Omega_{-t}$ 是 $C^k$ 微分同胚！

> [!warning] 局部流不可当作全局流的反例：$x' = x^2$
> 设 $\Omega = \mathbb{R}$，考虑最简单的非线性自治方程 $x' = x^2$。解分离变量得流映射为
> $$
> \phi_t(x) = \frac{x}{1 - tx}.
> $$
> 它的最大生命域为：若 $x > 0$ 则 $T_-(x) = -\infty,\; T_+(x) = \frac{1}{x}$；若 $x < 0$ 则 $T_-(x) = \frac{1}{x},\; T_+(x) = +\infty$；若 $x = 0$ 则 $T_\pm(0) = \pm\infty$。
> 于是最大流定义域 $\mathcal{D} = \{(t, x) \in \mathbb{R}^2 \mid tx < 1\}$ 确为 $\mathbb{R}^2$ 中开集（双曲线 $tx=1$ 所围的连通开域），而时间截面 $\Omega_t$ 当 $t > 0$ 时仅为严格真开区间 $\Omega_t = \,]-\infty, 1/t[$，且可直观验证
> $$
> \phi_t\bigl(\Omega_t\bigr) = \phi_t\bigl(]-\infty, 1/t[\bigr) = \,]-1/t, +\infty[ = \Omega_{-t} \quad (t > 0),
> $$
> 映射 $\phi_t : \Omega_t \to \Omega_{-t}$ 确为双射微分同胚，只是不再覆盖整个 $\mathbb{R}$！

---

## §2 轨线（Orbites）分类与唯一性几何推论

### 2.1 相空间轨线的拓扑分类与互不相交原理

> [!info] 中法双语定义：积分曲线、相空间与轨线
> 给定自治系统 $x' = f(x)$（$x \in \Omega$），称 $\Omega$ 为**相空间（espace des phases）**。必须严格区分以下两个几何对象：
> 1. **积分曲线（Courbe intégrale）**：最大解在**时空积空间 $\mathbb{R} \times \Omega$** 中的图像 $\bigl\{(t, \phi_t(x_0)) \mid t \in \,]T_-(x_0), T_+(x_0)[\bigr\}$。
> 2. **轨线 / 轨道（Orbite / Trajectoire）**：点 $x_0 \in \Omega$ 随时间演化在**相空间 $\Omega$** 中扫出的像集合（忽略时间参数本身，仅保留运动路径与方向箭头）：
> $$
> \mathcal{O}(x_0) := \bigl\{\phi_t(x_0) \;\big|\; t \in \,]T_-(x_0), T_+(x_0)[\bigr\} \subset \Omega.
> $$
> 进一步划分正向半轨 $\mathcal{O}^+(x_0) := \{\phi_t(x_0) \mid t \in [0, T_+(x_0)[\}$ 与负向半轨 $\mathcal{O}^-(x_0) := \{\phi_t(x_0) \mid t \in \,]T_-(x_0), 0]\}$。

> [!important] 核心定理：异轨不相交原理与单轨线拓扑三分定理（Trichotomie des orbites）
> 设 $f : \Omega \to \mathbb{R}^n$ 为局部 Lipschitz 连续向量场。则：
> 1. **轨线划分原理（Partition en orbites）**：相空间 $\Omega$ 中任意两条轨线要么完全重合，要么严格不相交。换言之，“$y \in \mathcal{O}(x)$”定义了 $\Omega$ 上的一个等价关系，所有轨线构成 $\Omega$ 的一个无交划分：
> $$
> \mathcal{O}(x_1) \cap \mathcal{O}(x_2) \neq \varnothing \implies \mathcal{O}(x_1) = \mathcal{O}(x_2).
> $$
> **极重要推论**：若 $x^*$ 是平衡点（$f(x^*) = 0$），则其轨线为单点集 $\mathcal{O}(x^*) = \{x^*\}$。从而**任何非平衡点的轨线绝不可能在有限时间内到达（或离开）平衡点**！若一条非平衡轨线趋近某个平衡点 $x^*$，时间必然趋于 $+\infty$（或 $-\infty$）。
>
> 2. **单轨线拓扑三分定理**：任取 $x_0 \in \Omega$，考察最大解映射 $t \mapsto \phi_t(x_0)$。必出现且仅出现以下三种情形之一：
> - **(i) 平衡点（Point d'équilibre / stationnaire）**：$f(x_0) = 0 \iff$ 最大解为常值函数 $\phi_t(x_0) \equiv x_0$，$T_\pm(x_0) = \pm\infty$，轨线 $\mathcal{O}(x_0) = \{x_0\}$ 为单点；
> - **(ii) 周期闭轨（Orbite périodique / fermée）**：$f(x_0) \neq 0$，且映射 $t \mapsto \phi_t(x_0)$ 不是单射（即存在 $t_1 \neq t_2$ 使 $\phi_{t_1}(x_0) = \phi_{t_2}(x_0)$）。此时必有**全局存在性 $T_-(x_0) = -\infty,\; T_+(x_0) = +\infty$**，且存在唯一的**最小正周期（période fondamentale）$T > 0$**，使得
> $$
> \phi_{t_1}(x_0) = \phi_{t_2}(x_0) \iff t_1 - t_2 \in T\mathbb{Z}.
> $$
> 在几何上，$\mathcal{O}(x_0)$ 同胚（乃至微分同胚）于圆周 $\mathbb{S}^1$，它是首尾无缝相接的光滑闭曲线，**绝不出现“8字形”横截自交（auto-intersection）**；
> - **(iii) 单射开轨线（Orbite injective）**：$f(x_0) \neq 0$，且映射 $t \mapsto \phi_t(x_0)$ 在 $]T_-(x_0), T_+(x_0)[$ 上严格单射，轨线无任何自交。

> [!note]- 完整严格证明：异轨不相交原理与单轨线三分定理
> **1. 证明轨线划分原理**：
> 设 $z \in \mathcal{O}(x_1) \cap \mathcal{O}(x_2)$，则存在 $t_1 \in \,]T_-(x_1), T_+(x_1)[$ 与 $t_2 \in \,]T_-(x_2), T_+(x_2)[$ 使得 $\phi_{t_1}(x_1) = z = \phi_{t_2}(x_2)$。由流群性质知对任意 $s \in \,]T_-(z), T_+(z)[$ 有 $\phi_s(z) = \phi_{s + t_1}(x_1) = \phi_{s + t_2}(x_2)$，且 $T_\pm(z) = T_\pm(x_1) - t_1 = T_\pm(x_2) - t_2$。遍历所有合法时间参数立即得到 $\mathcal{O}(x_1) = \mathcal{O}(z) = \mathcal{O}(x_2)$。
> 若 $f(x^*) = 0$，常函数 $u(t) \equiv x^*$ 显式满足初值问题 $u'(t) = 0 = f(u(t)),\; u(0) = x^*$，由最大解唯一性知 $\phi_t(x^*) \equiv x^*$ 对一切 $t \in \mathbb{R}$ 成立，故 $\mathcal{O}(x^*) = \{x^*\}$。若另一条轨线在有限时刻 $t^*$ 取到 $x^*$，则它与 $\{x^*\}$ 相交进而只能是 $\{x^*\}$ 本身！
>
> **2. 证明拓扑三分定理**：
> 定义稳定子群式时间集合 $G_{x_0} := \{t \in \,]T_-(x_0), T_+(x_0)[ \;\mid\; \phi_t(x_0) = x_0\}$。
> - **若存在 $t_1 < t_2$ 使得 $\phi_{t_1}(x_0) = \phi_{t_2}(x_0)$**：设 $p := t_2 - t_1 > 0$。则由流群性质，
> $$
> \phi_p(x_0) = \phi_{-t_1 + t_2}(x_0) = \phi_{-t_1}\bigl(\phi_{t_2}(x_0)\bigr) = \phi_{-t_1}\bigl(\phi_{t_1}(x_0)\bigr) = x_0!
> $$
> （因为 $0 \in \,]T_-(x_0), T_+(x_0)[$ 且 $\phi_{t_1}(x_0) = \phi_{t_2}(x_0)$ 的时间差移位 $-t_1 \in \,]T_-(\phi_{t_2}(x_0)), T_+(\phi_{t_2}(x_0))[$ 是合法的！）
> 更关键的是，由于 $\phi_p(x_0) = x_0$，利用生命期平移公式得
> $$
> T_+(x_0) = T_+\bigl(\phi_p(x_0)\bigr) = T_+(x_0) - p \quad (\text{若 } T_+(x_0) < +\infty\text{ 则因 } p > 0 \text{ 立即矛盾！})
> $$
> 同理 $T_-(x_0) = T_-(x_0) - p$ 迫使 $T_-(x_0) = -\infty,\; T_+(x_0) = +\infty$！于是解是全局解，且易验证 $G_{x_0} = \{t \in \mathbb{R} \mid \phi_t(x_0) = x_0\}$ 是 $(\mathbb{R}, +)$ 的一个**闭加法子群**（因为映射 $t \mapsto \phi_t(x_0)$ 连续，故 $\{x_0\}$ 的原像闭）。
> - 由实数轴 $(\mathbb{R}, +)$ 的闭子群分类定理，任何闭加法子群必是以下三者之一：
>   1. $G_{x_0} = \mathbb{R}$：解常值，$f(x_0) = \phi_0'(x_0) = 0$（情形 i）；
>   2. $G_{x_0} = T\mathbb{Z}$（其中 $T = \inf\{t > 0 \mid t \in G_{x_0}\} > 0$）：解以 $T$ 为最小正周期，此时对任意 $t$ 有 $\phi_t'(x_0) = f(\phi_t(x_0)) \neq 0$（否则 $x_0$ 会是平衡点归入 $G_{x_0} = \mathbb{R}$），即为光滑闭轨（情形 ii）；
>   3. $G_{x_0} = \{0\}$：若 $\phi_{t_1}(x_0) = \phi_{t_2}(x_0)$ 则 $t_2 - t_1 \in G_{x_0} = \{0\} \implies t_1 = t_2$，故 $t \mapsto \phi_t(x_0)$ 严格单射（情形 iii）。
> （补充：由上述 $T_\pm = \pm\infty$ 证明可直接看出，情形 iii 若非 $T_\pm = \pm\infty$，哪怕是在有限区间上也不可能有 $t_1 \neq t_2$ 满足 $\phi_{t_1}(x_0) = \phi_{t_2}(x_0)$！）

### 2.2 一维自治系统的单调性刚性推论

在三维或二维空间中，轨线可以绕圈成闭合周期轨；但在**一维空间**（$n = 1$，$x \in J \subset \mathbb{R}$ 为开区间）中，由于相空间仅是一条直线，微积分与 Cauchy–Lipschitz 唯一性施加了极强的几何锁定！

> [!important] 推论：一维自治系统解的单调性与禁止振荡定理
> 考察一维自治方程 $x'(t) = f(x(t))$，其中 $f : J \to \mathbb{R}$ 局部 Lipschitz 连续（$J = \,]a, b[ \subset \mathbb{R}$，$-\infty \le a < b \le +\infty$）。设 $u : \,]T_-, T_+[ \to J$ 为任一最大解。则：
> 1. **非平衡解的严格单调性**：若 $f(u(0)) \neq 0$，则对一切 $t \in \,]T_-, T_+[$ 恒有 $f(u(t)) \neq 0$ 且与 $f(u(0))$ **同号**（因为 $u$ 连续且不经过任何平衡点）。从而 $u$ 必为**严格单调函数**（若 $f(u(0)) > 0$ 则严格递增，若 $f(u(0)) < 0$ 则严格递减）。
> 2. **绝无周期振荡**：一维自治系统**绝对不存在非常值的周期解**！
> 3. **正向极限二分律（当 $t \to T_+^-$ 时）**：由于单调函数必有极限，记 $L_+ := \lim_{t \to T_+^-} u(t) \in [a, b]$。必属于以下两种命运之一：
> - **命运 A（有限或无限时间逃离开集 $J$）**：$L_+ = b$ 或 $L_+ = a$（如趋向 $\pm\infty$ 或区间开端点）；此时若 $T_+ < +\infty$，则称为**有限时间爆破（explosion en temps fini）**，典型判别是收敛积分 $\int_{u(0)}^{b} \frac{dx}{f(x)} < +\infty$；
> - **命运 B（无限时间趋于平衡点）**：$L_+ = x^* \in J$ 落在了 $J$ 内部！由紧集停留推论（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^lem-1-6|引理 1.6]] `Sortie de compacts`），$u([0, T_+ [)$ 落在紧集 $[u(0), x^*] \subset J$ 内，故必有 **$T_+ = +\infty$**；并且由 $u(t) \to x^*$ 及 $u'(t) = f(u(t)) \to f(x^*)$ 必迫使 **$f(x^*) = 0$**（即极限必为平衡点！）。

> [!note]- 完整严格证明：为何 $L_+ \in J \implies T_+ = +\infty$ 且 $f(L_+) = 0$？
> 假设 $u(0)$ 满足 $f(u(0)) > 0$（递减情形对称）。因平衡点在 $J$ 中是常值解，由异轨不相交原理，$u$ 的值域不能穿过任何平衡点 $z$（即 $f(z)=0$ 的点）。于是 $u'(t) = f(u(t)) > 0$ 在整个 $]T_-, T_+[$ 上严格成立，$u$ 严格递增，存在极限 $L_+ = \sup_{t \in [0, T_+ [} u(t) \le b$。
> 若 $L_+ \in J$（即 $a < u(0) < L_+ < b$），则对一切 $t \in [0, T_+[$, 均有 $u(t) \in [u(0), L_+] \subset J$。因为闭有界区间 $K = [u(0), L_+]$ 是 $J$ 的紧子集，由出紧引理推论（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^cor-1-8|Corollary 1.8]]）立刻得 **$T_+ = +\infty$**。
> 接下来证明 $f(L_+) = 0$：当 $t \to +\infty$ 时，$u(t) \to L_+$ 且 $f$ 连续，故 $u'(t) = f(u(t)) \to f(L_+)$。若 $f(L_+) = \ell > 0$，则存在 $t_1$ 使对所有 $t \ge t_1$ 有 $u'(t) \ge \ell / 2$，积分得 $u(t) \ge u(t_1) + \frac{\ell}{2}(t - t_1) \to +\infty$，与 $u(t) \le L_+$ 矛盾！同理排除 $\ell < 0$。故必有 $f(L_+) = 0$。

### 2.3 首次积分与二维相图绘制实战套路

> [!info] 严格定义与定理：首次积分（Intégrale première）
> 设 $H \in C^1(\Omega, \mathbb{R})$ 是一非常值光滑函数。若对自治系统 $x' = f(x)$ 的每一条解曲线 $u(t)$，复合函数 $t \mapsto H(u(t))$ 均为常数（即沿轨线守恒），则称 $H$ 为系统 $x' = f(x)$ 的一个**首次积分**（物理中对应守恒能量 / 守恒量）。
>
> **微积分刻画（轨道导数判别法）**：利用链式法则
> $$
> \frac{d}{dt} H\bigl(u(t)\bigr) = \bigl\langle \nabla H(u(t)),\, u'(t) \bigr\rangle = \bigl\langle \nabla H(u(t)),\, f(u(t)) \bigr\rangle =: (L_f H)\bigl(u(t)\bigr),
> $$
> 故 $H$ 为首次积分当且仅当轨道导数（李导数，dérivée de Lie）在 $\Omega$ 上恒为零：
> $$
> \forall x \in \Omega, \qquad L_f H(x) = \sum_{i=1}^n \frac{\partial H}{\partial x_i}(x) f_i(x) = 0.
> $$
> **几何与全局解威力**：若 $H$ 是首次积分，则每条轨线都完全包含在某个等值面 $\{x \in \Omega \mid H(x) = c\}$ 中；特别是当二维系统（$n = 2$）的等值面 $\{H = c\}$ 是紧闭曲线且不含平衡点时，该连通分支直接就是一条**周期闭轨**，且对应解必**全局存在**（$T_\pm = \pm\infty$）！

> [!note]- 二维非线性系统相图手绘五步实战 SOP（Portraits de phase en dimension 2）
> 面对二维自治系统 $x_1' = f_1(x_1, x_2),\; x_2' = f_2(x_1, x_2)$ 时，按以下 5 步即可无死角还原完整相图：
> 1. **寻对称性与显式不变集**：检查 $(x_1, x_2) \mapsto (-x_1, x_2)$、$(x_1, -x_2)$ 等变换或坐标轴（如 $x_1 = 0$ 时是否 $x_1' = 0$）是否把向量场映为自身或反向（时间反演对称）。不变直线（如 $x_1 = 0$）把相平面隔成互相不能穿越的区域！
> 2. **求齐全部平衡点**：解方程组 $f_1(x_1, x_2) = 0,\; f_2(x_1, x_2) = 0$，标出所有孤立点或平衡曲线。
> 3. **画零倾线（Isoclines zéro）分区判方向**：分别画出水平零倾线 $\Gamma_1 = \{f_1 = 0\}$（轨线垂直穿过）和垂直零倾线 $\Gamma_2 = \{f_2 = 0\}$（轨线水平穿过），它们把平面切分成若干个区域；在每个区域内部 $f_1, f_2$ 符号恒定，标出方向箭头（东北 $\nearrow$、西北 $\nwarrow$、西南 $\swarrow$、东南 $\searrow$）。
> 4. **局部线性化与守恒量判断局部/闭轨形态**：在每个平衡点 $x^*$ 处算 Jacobi 矩阵 $Df(x^*)$ 判别（鞍点 / 结点 / 焦点，见 [[#§4 二维线性系统与仿射系统相图全分类（Portraits de phase en dimension 2）|§4]] 与 [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法]]）；若有保守结构 $x'' = -V'(x)$，立即写出能量首次积分 $H(x, y) = \frac{1}{2}y^2 + V(x)$ 并由 $V(x)$ 图像反推相图等势线。
> 5. **拼接分界线（Séparatrices）与无穷远行为**：特别画出鞍点的稳定/不稳定流形（即入流和出流分界线，如同宿环、异宿轨），其余区域内的轨线在方向场夹击下与分界线不相交且单调穿行。

---

## §3 流的线性化、微扰与含参依赖性（Linéarisation, perturbation et dépendance par rapport à un paramètre）

本节严格回应大纲中的：**Linéarisation et perturbation du flot. Dépendance par rapport à un paramètre.** 核心回答：如果把初值 $x_0$ 或系统里的物理参数 $\mu$ 轻轻拨动一点点，或者给右端加上一个微小扰动 $g(t, x)$，整条流 $\phi_t^\mu(x_0)$ 会发生什么定量变化？

### 3.1 连续依赖与系统微扰估计

> [!important] 定理：含参流与微扰系统的 Gronwall 定量控制
> 设 $\Omega \subset \mathbb{R}^n$ 为开集，$\Lambda \subset \mathbb{R}^p$ 为参数开集，$f : \Omega \times \Lambda \to \mathbb{R}^n$ 连续，且对 $(x, \mu)$ 局部 Lipschitz 连续（或 $f \in C^1(\Omega \times \Lambda, \mathbb{R}^n)$）。考察含参 Cauchy 问题：
> $$
> \begin{cases} x'(t) = f\bigl(x(t), \mu\bigr), \\ x(0) = x_0, \end{cases}
> $$
> 记其最大流为 $(t, x_0, \mu) \mapsto \phi_t^\mu(x_0)$，最大定义域为 $\widetilde{\mathcal{D}} \subset \mathbb{R} \times \Omega \times \Lambda$。
> 1. **联合开性与联合连续性**：$\widetilde{\mathcal{D}}$ 是 $\mathbb{R} \times \Omega \times \Lambda$ 中的开集，且 $(t, x_0, \mu) \mapsto \phi_t^\mu(x_0)$ 在 $\widetilde{\mathcal{D}}$ 上连续。
> 2. **微扰定理（Perturbation du flot）**：设基准解 $u(t) = \phi_t^{\mu_0}(x_0)$ 定义在紧区间 $[0, T]$ 上，且在其某个紧管状邻域 $K = \{(x, \mu) \mid \operatorname{dist}(x, u([0, T])) \le r,\; \lVert \mu - \mu_0 \rVert \le r\} \subset \Omega \times \Lambda$ 上，$f$ 关于 $(x, \mu)$ 的 Lipschitz 常数分别为 $L_x, L_\mu$。若另一条曲线 $v : [0, T] \to \Omega$ 始终留在 $\operatorname{dist}(v(t), u(t)) \le r$ 内且满足微扰方程
> $$
> v'(t) = f\bigl(v(t), \mu\bigr) + g\bigl(t, v(t)\bigr), \qquad \sup_{t \in [0, T]} \lVert g(t, v(t)) \rVert \le \varepsilon,
> $$
> 则对一切 $t \in [0, T]$ 都有定量偏差控制：
> $$
> \lVert v(t) - u(t) \rVert \le \Bigl(\lVert v(0) - x_0 \rVert + \bigl(L_\mu \lVert \mu - \mu_0 \rVert + \varepsilon\bigr) t\Bigr) e^{L_x t}.
> $$

### 3.2 流的光滑性与一阶变分方程（Équations aux variations）

> [!important] 定理：流对初值与参数的 $C^k$ 可微性及一阶变分方程
> 设 $k \ge 1$，且 $f \in C^k(\Omega \times \Lambda, \mathbb{R}^n)$。则：
> 1. **光滑性**：最大流 $\Phi(t, x_0, \mu) = \phi_t^\mu(x_0)$ 在 $\widetilde{\mathcal{D}}$ 上属于 $C^k(\widetilde{\mathcal{D}}, \Omega)$（即可以关于初值 $x_0$ 和参数 $\mu$ 分别及联合求导直到 $k$ 阶，且关于 $t$ 甚至可达 $C^{k+1}$ 混合偏导可交换）。
> 2. **流对初值的线性化——关于初值的一阶变分方程**：固定 $(x_0, \mu)$，矩阵值函数 $U(t) := D_{x_0}\phi_t^\mu(x_0) \in \mathcal{M}_n(\mathbb{R})$ 是如下线性非自治初值问题（称为沿着参考轨线 $\phi_t^\mu(x_0)$ 的**变分方程 / 线性化流**）的唯一解：
> $$
> \begin{cases} U'(t) = D_x f\bigl(\phi_t^\mu(x_0), \mu\bigr)\, U(t), & t \in \,]T_-(x_0, \mu), T_+(x_0, \mu)[, \\ U(0) = I_n. \end{cases}
> $$
> **平衡点处的极其重要的特例**：若 $x^*$ 是参数 $\mu$ 下的平衡点（$f(x^*, \mu) = 0 \implies \phi_t^\mu(x^*) \equiv x^*$），则 $D_x f(\phi_t^\mu(x^*), \mu) = D_x f(x^*, \mu)$ 成为常矩阵！上式立刻化为自治线性系统，从而得到**流在平衡点处的切映射就是线性化系统的矩阵指数**：
> $$
> D_{x_0}\phi_t^\mu(x^*) = \exp\bigl(t\, D_x f(x^*, \mu)\bigr).
> $$
> 3. **流对参数的微扰灵敏度——关于参数的一阶变分方程**：矩阵值函数 $W(t) := D_\mu\phi_t^\mu(x_0) \in \mathcal{M}_{n \times p}(\mathbb{R})$ 是如下非齐次线性初值问题的唯一解：
> $$
> \begin{cases} W'(t) = D_x f\bigl(\phi_t^\mu(x_0), \mu\bigr)\, W(t) + D_\mu f\bigl(\phi_t^\mu(x_0), \mu\bigr), \\ W(0) = 0_{n \times p}. \end{cases}
> $$

> [!note]- 完整严格推导：扩充相空间降归技巧、形式求导严格化与 Liouville 体积流公式
> **1. 为何“含参依赖”可完全归结为“无参初值依赖”？**
> 在扩充相空间 $\widetilde{\Omega} := \Omega \times \Lambda \subset \mathbb{R}^{n+p}$ 上引入增广向量场 $\widetilde{f}(x, \mu) := \bigl(f(x, \mu),\, 0\bigr) \in \mathbb{R}^{n+p}$。显然 $\widetilde{f} \in C^k(\widetilde{\Omega}, \mathbb{R}^{n+p})$，而增广自治系统
> $$
> \frac{d}{dt}\begin{pmatrix} x \\ \mu \end{pmatrix} = \begin{pmatrix} f(x, \mu) \\ 0 \end{pmatrix}, \qquad \begin{pmatrix} x(0) \\ \mu(0) \end{pmatrix} = \begin{pmatrix} x_0 \\ \mu_0 \end{pmatrix}
> $$
> 的流正是 $\widetilde{\phi}_t(x_0, \mu_0) = \bigl(\phi_t^{\mu_0}(x_0),\, \mu_0\bigr)$！因此一旦证明了 $C^k$ 初值依赖性，参数 $\mu$ 不过是增广初值的后 $p$ 个分量，一切连续性与光滑性立即可免费获得。
>
> **2. 微扰 Gronwall 估计的证明**：
> 设 $u(t) = x_0 + \int_0^t f(u(s), \mu_0)\,ds$，且 $v(t) = v(0) + \int_0^t [f(v(s), \mu) + g(s, v(s))]\,ds$。对 $t \in [0, T]$ 作差并套用三角不等式与 Lipschitz 条件：
> $$
> \lVert v(t) - u(t) \rVert \le \lVert v(0) - x_0 \rVert + \int_0^t \Bigl(\lVert f(v(s), \mu) - f(u(s), \mu) \rVert + \lVert f(u(s), \mu) - f(u(s), \mu_0) \rVert + \varepsilon\Bigr) ds
> $$
> $$
> \le \lVert v(0) - x_0 \rVert + \bigl(L_\mu \lVert \mu - \mu_0 \rVert + \varepsilon\bigr)T + L_x \int_0^t \lVert v(s) - u(s) \rVert\,ds.
> $$
> 对 $\psi(t) = \lVert v(t) - u(t) \rVert$ 直接应用 Gronwall 引理（参见 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^lem-1-10|引理 1.10]]），注意上界在 $[0, t]$ 上积分为 $t$ 而非 $T$（或在任意子区间 $[0, t_1]$ 上取 $T = t_1$），即得所证不等式！
>
> **3. 形式推导并严格证明一阶变分方程（以 $D_{x_0}\phi_t$ 为例）**：
> 对给定紧区间 $[0, T] \subset \,]T_-(x_0), T_+(x_0)[$ 与方向 $h \in \mathbb{R}^n$，令差商函数 $\Delta_\varepsilon(t) := \frac{\phi_t(x_0 + \varepsilon h) - \phi_t(x_0)}{\varepsilon}$（$\varepsilon \neq 0$ 充分小）。利用积分形式以及 $f \in C^1$ 的积分中值公式（带入 $\gamma_s(\theta) := \phi_s(x_0) + \theta(\phi_s(x_0 + \varepsilon h) - \phi_s(x_0))$）：
> $$
> \Delta_\varepsilon(t) = h + \int_0^t \left(\int_0^1 Df\bigl(\gamma_s(\theta)\bigr)\,d\theta\right) \Delta_\varepsilon(s)\,ds.
> $$
> 记线性算子 $A_\varepsilon(s) := \int_0^1 Df(\gamma_s(\theta))\,d\theta$，$A_0(s) := Df(\phi_s(x_0))$。由连续依赖性知 $\sup_{s\in [0,T]} \lVert A_\varepsilon(s) - A_0(s) \rVert \to 0$（$\varepsilon \to 0$），且由 Gronwall 不等式得 $\lVert \Delta_\varepsilon(t) \rVert \le \lVert h \rVert e^{L_x T}$ 一致有界。
> 记 $z(t) = U(t)h$ 为变分线性初值问题 $z'(t) = A_0(t)z(t),\; z(0) = h$ 的解，作差 $\Delta_\varepsilon(t) - z(t)$ 再次用 Gronwall 引理即得：
> $$
> \sup_{t \in [0, T]} \lVert \Delta_\varepsilon(t) - U(t)h \rVert \le \left(T \lVert h \rVert e^{L_x T} \sup_{s\in [0,T]}\lVert A_\varepsilon(s) - A_0(s)\rVert\right) e^{L_x T} \xrightarrow{\varepsilon \to 0} 0.
> $$
> 这样不仅严格证明了方向导数存在且等于 $U(t)h$，而且一并证明了 $x_0 \mapsto D_{x_0}\phi_t(x_0)$ 的连续性（对 $x_0$ 的一致收敛性），从而 $\Phi \in C^1$；对于一般参数 $\mu$ 只需利用 $D_\mu f(\phi_t^\mu(x_0), \mu)$ 与同样的差商法即可；至于 $C^k$ 高阶可微性，只需将原方程与一阶变分方程合并，视为以 $(x, U, W)$ 为未知量的新 $C^{k-1}$ 方程组，对 $k$ 做数学归纳法即完成全部证明！
>
> **4. 额外几何红利——Liouville 相空间体积演化定理**：
> 由 [[EDO-03-非自治线性微分方程组与预解矩阵]] 中的 Liouville 公式应用于变分方程 $U'(t) = Df(\phi_t(x_0))U(t),\; U(0) = I_n$，得到 Jacobian 行列式演化律：
> $$
> \frac{d}{dt}\det\bigl(D_{x_0}\phi_t(x_0)\bigr) = \operatorname{tr}\bigl(Df(\phi_t(x_0))\bigr) \det\bigl(D_{x_0}\phi_t(x_0)\bigr) = \bigl(\operatorname{div} f\bigr)\bigl(\phi_t(x_0)\bigr) \det\bigl(D_{x_0}\phi_t(x_0)\bigr).
> $$
> 因而**无散度向量场（$\operatorname{div} f \equiv 0$，如一切哈密顿系统）的流保相空间体积（$\det D\phi_t \equiv 1$）**——这就是统计力学与动力系统中的 **Liouville 保体积定理**！

---

## §4 二维线性系统与仿射系统相图全分类（Portraits de phase en dimension 2）

本节在 $\Omega = \mathbb{R}^2$ 上对全部常系数二维线性系统 $y'(t) = Ay(t)$ 及仿射系统 $y'(t) = Ay(t) + b$ 给出完整几何解剖。结合 [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]] 中的三类矩阵指数，相图的几何形状完全由特征值分布控制！

![[edo-phase-portraits-2d.svg]]

> [!info] 矩阵不变量控制平面：迹-行列式平面 $(\tau, \delta)$ 与判别抛物线
> 对任意 $2\times 2$ 实矩阵 $A = \begin{pmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{pmatrix} \in \mathcal{M}_2(\mathbb{R})$，定义两个相似不变量：
> $$
> \tau := \operatorname{tr}(A) = a_{11} + a_{22}, \qquad \delta := \det(A) = a_{11}a_{22} - a_{12}a_{21}.
> $$
> 其特征多项式精确写成：
> $$
> \chi_A(\lambda) = \lambda^2 - \tau \lambda + \delta = 0, \qquad \Delta := \tau^2 - 4\delta.
> $$
> 两个复特征值为 $\lambda_{1,2} = \frac{\tau \pm \sqrt{\Delta}}{2}$。其中**判别抛物线 $\delta = \frac{1}{4}\tau^2$**（即 $\Delta = 0$）、**负半轴 $\delta < 0$**（即 $\delta = 0$ 横轴下方）与**正纵轴 $\tau = 0, \delta > 0$** 将 $(\tau, \delta)$ 参数平面完美分割为六大经典几何家族！

### 4.1 二维线性相图六大几何类型深度精析

1. **鞍点（Col / Point selle）：$\delta < 0$（特征值一负一正 $\lambda_1 < 0 < \lambda_2$）**
   - 设对应实特征向量为 $v_1, v_2$，则通解在特征坐标 $(\xi, \eta)$ 下为 $\xi(t) = \xi_0 e^{\lambda_1 t},\; \eta(t) = \eta_0 e^{\lambda_2 t}$。
   - 消去时间 $t$ 得不变曲线方程 $\lvert \xi \rvert^{-\lambda_2} \lvert \eta \rvert^{\lambda_1}$ 或等价写成 $\lvert \eta \rvert = C \lvert \xi \rvert^{\lambda_2/\lambda_1}$（注意到 $\lambda_2 / \lambda_1 < 0$，即类双曲线族）。
   - **关键几何结构**：直线 $E^s = \mathbb{R}v_1$（称为**稳定流形**）上的轨线在 $t \to +\infty$ 时指数趋于 $0$；直线 $E^u = \mathbb{R}v_2$（称为**不稳定流形**）上的轨线在 $t \to +\infty$ 时沿射线逃向无穷；其余任何不在坐标轴上的轨线都先顺着 $E^s$ 方向靠近原点、随后拐弯贴近 $E^u$ 方向奔向无穷。**原点永远不稳定**！

2. **正常结点（Nœud propre）：$\delta > 0$ 且 $\Delta > 0$（两同号相异实根 $\lambda_1 \neq \lambda_2$）**
   - **稳定结点（Nœud stable）**：$\tau < 0 \implies \lambda_2 < \lambda_1 < 0$；**不稳定结点（Nœud instable）**：$\tau > 0 \implies 0 < \lambda_1 < \lambda_2$（仅箭头反向）。
   - **核心相切方向法则（考试极高频！）**：设 $\lambda_2 < \lambda_1 < 0$（即 $\lvert \lambda_1 \rvert < \lvert \lambda_2 \rvert$）。通解为 $y(t) = c_1 e^{\lambda_1 t} v_1 + c_2 e^{\lambda_2 t} v_2 = e^{\lambda_1 t}\bigl(c_1 v_1 + c_2 e^{(\lambda_2 - \lambda_1)t} v_2\bigr)$，其中 $\lambda_2 - \lambda_1 < 0$：
     - 当 $t \to +\infty$（靠近原点，若稳定）时，$e^{(\lambda_2-\lambda_1)t} \to 0$，只要 $c_1 \neq 0$，一切曲线**在原点附近都相切于绝对值较小特征值对应的特征方向 $v_1$**（俗称“慢方向”）！
     - 当 $t \to -\infty$（逃向无穷远）时，$e^{(\lambda_2-\lambda_1)t} \to +\infty$，曲线**在无穷远渐近平行于绝对值较大特征值对应的特征方向 $v_2$**（“快方向”）；特别地，只有在特征方向 $v_1, v_2$ 本身上才是直线轨线！
     - 不稳定结点（$0 < \lambda_1 < \lambda_2$）同理：离开原点时切于小特征值 $\lambda_1$ 的方向 $v_1$，在无穷远趋向平行于大特征值 $\lambda_2$ 的方向 $v_2$！（一句话通用口诀：**所有非特征直线轨线在原点处相切于 $\lvert \lambda \rvert$ 较小的特征方向，在无穷远处渐近平行于 $\lvert \lambda \rvert$ 较大的特征方向！**）

3. **星形结点（Nœud étoilé）与退化反常结点（Nœud impropre / dégénéré）：$\Delta = 0,\; \delta > 0$（二重实根 $\lambda_0 = \tau / 2 \neq 0$）**
   - **可对角化情形（$A = \lambda_0 I_2$）**：所有方向都是特征方向，轨线全部是以原点为端点（或起点）的**径向直线射线**，称为**星形结点（Nœud étoilé）**。
   - **不可对角化 Jordan 情形（$A \neq \lambda_0 I_2$）**：存在唯一特征直线 $\mathbb{R}v_1$ 和广义向量 $v_2$ 使 $(A-\lambda_0 I_2)v_2 = v_1$。解为 $y(t) = e^{\lambda_0 t}\bigl((c_1 + c_2 t)v_1 + c_2 v_2\bigr)$。当 $c_2 \neq 0$ 时，因 $\frac{c_1 + c_2 t}{c_2} \to \pm\infty$（$\lvert t \rvert \to \infty$），无论 $t \to +\infty$ 还是 $t \to -\infty$，所有弯折轨线呈**反“S”形或“S”形双侧切向特征直线 $v_1$**（稳定时 $t \to +\infty$ 切于 $v_1$ 进原点，不稳定时 $t \to -\infty$ 切于 $v_1$ 进原点）！

4. **焦点（Foyer）：$\Delta < 0$ 且 $\tau \neq 0$（共轭复根 $\alpha \pm i\beta$，$\alpha = \tau/2 \neq 0,\; \beta = \frac{\sqrt{-\Delta}}{2} > 0$）**
   - 在实规范基底下，极坐标满足 $r(t) = r_0 e^{\alpha t},\; \theta'(t) = \pm \beta$，轨线是一族绕原点无限盘旋的**对数螺线（spirales logarithmiques）**：
     - $\tau < 0$（$\alpha < 0$）：**稳定焦点**（向内螺线趋于原点）；
     - $\tau > 0$（$\alpha > 0$）：**不稳定焦点**（向外螺线发散）。
   - **绕行方向（逆时针 vs 顺时针）三秒判断法则**：绝不需要算复特征向量！直接将向量场作用在点 $(1, 0)^\top$ 上：
     $$
     A \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} a_{11} \\ a_{21} \end{pmatrix}.
     $$
     因为轨线不能相交且焦点的旋转角速度方向全局一致，只需看 $(1,0)^\top$ 处速度的纵分量 $a_{21}$ 的正负：
     - **$a_{21} > 0$**：在 $x$ 正半轴向上走 $\implies$ **逆时针旋转（sens trigonométrique / anti-horaire）**；
     - **$a_{21} < 0$**：在 $x$ 正半轴向下走 $\implies$ **顺时针旋转（sens horaire）**！
     （注意：由于 $\Delta = (a_{11}-a_{22})^2 + 4a_{12}a_{21} < 0$，必有 $a_{12}a_{21} < 0$，所以 $a_{21}$ 绝不可能为 $0$！）

5. **中心（Centre）：$\tau = 0$ 且 $\delta > 0$（纯虚特征值 $\pm i\beta$，$\beta = \sqrt{\delta} > 0$）**
   - 所有非零轨线都是绕原点的**同心闭合椭圆**（周期全同为 $T = 2\pi / \beta$），原点处 Lyapunov 稳定但不渐近稳定。同样用 $a_{21}$ 的正负三秒定顺逆时针！

6. **退化情形（Cas dégénéré）：$\delta = \det A = 0$（至少一个零特征值）**
   - **$\operatorname{rk}(A) = 1,\; \tau \neq 0$**：存在整条**平衡点直线** $\mathcal{E} = \ker A$。所有非平衡轨线均是平行于 $A$ 另一特征方向 $v_2$（对应特征值 $\tau$）的直线射线，沿该方向趋向（$\tau < 0$）或背离（$\tau > 0$）平衡点直线 $\mathcal{E}$ 上的对应投影点！
   - **$\operatorname{rk}(A) = 1,\; \tau = 0$（幂零剪切矩阵 $A^2 = 0, A \neq 0$）**：通解 $y(t) = y_0 + t A y_0$，平衡点直线仍为 $\mathcal{E} = \ker A$，其余轨线都是平行于 $\ker A$ 的直线（在直线上半侧与下半侧方向相反，称为**剪切流**）。
   - **$A = 0$**：全平面每一点都是平衡点。

#### 二维线性系统相图分类总表

| 参数条件（$\tau = \operatorname{tr} A,\; \delta = \det A$） | 特征值类型 | 法文名称与相图形态 | 稳定与极限特征（$t \to +\infty$） | 关键几何辅助判断 |
| :--- | :--- | :--- | :--- | :--- |
| $\delta < 0$ | 相异异号实根 $\lambda_1 < 0 < \lambda_2$ | **Col**（鞍点） | 不稳定（仅 $E^s$ 上趋零） | 两条渐近直线 $E^s, E^u$ 分割四象限双曲轨线 |
| $\delta > 0,\; \Delta > 0,\; \tau < 0$ | 相异负实根 $\lambda_2 < \lambda_1 < 0$ | **Nœud stable**（稳定正常结点） | 渐近/指数稳定 | 原点切于 $\lambda_1$（小 $\lvert \lambda \rvert$），无穷平行于 $\lambda_2$ |
| $\delta > 0,\; \Delta > 0,\; \tau > 0$ | 相异正实根 $0 < \lambda_1 < \lambda_2$ | **Nœud instable**（不稳定正常结点） | 不稳定（无穷发散） | 原点切于 $\lambda_1$（小 $\lvert \lambda \rvert$），无穷平行于 $\lambda_2$ |
| $\delta > 0,\; \Delta = 0,\; A = \lambda_0 I_2$ | 重实根（可对角化） | **Nœud étoilé**（星形结点） | $\tau < 0$ 稳定 / $\tau > 0$ 不稳定 | 所有过原点射线均为直线轨线 |
| $\delta > 0,\; \Delta = 0,\; A \neq \lambda_0 I_2$ | 重实根（2 阶 Jordan 块） | **Nœud impropre**（退化反常结点） | $\tau < 0$ 稳定 / $\tau > 0$ 不稳定 | 仅一条特征直线，余轨线呈“S”形相切该直线 |
| $\delta > 0,\; \Delta < 0,\; \tau < 0$ | 共轭复根 $\alpha \pm i\beta,\; \alpha < 0$ | **Foyer stable**（稳定焦点） | 渐近/指数稳定（内旋螺线） | $a_{21} > 0$ 逆时针，$a_{21} < 0$ 顺时针 |
| $\delta > 0,\; \Delta < 0,\; \tau > 0$ | 共轭复根 $\alpha \pm i\beta,\; \alpha > 0$ | **Foyer instable**（不稳定焦点） | 不稳定（外旋螺线） | $a_{21} > 0$ 逆时针，$a_{21} < 0$ 顺时针 |
| $\delta > 0,\; \tau = 0$ | 纯虚特征值 $\pm i\beta$ | **Centre**（中心） | Lyapunov 稳定（非渐近稳定） | 同心闭合椭圆，$a_{21} > 0$ 逆时针，$a_{21} < 0$ 顺时针 |
| $\delta = 0$ | 含 $0$ 特征值 | **Cas dégénéré**（退化情形） | 非渐近稳定或不稳定 | 存在平衡点直线 $\ker A$（平行射入/出或剪切） |

### 4.2 仿射系统相图（Le cas affine）：$y'(t) = A y(t) + b$

> [!important] 仿射系统的平衡点平移与退化分解定理
> 考察 $n$ 维（特别取 $n = 2$）常系数仿射系统 $y'(t) = Ay(t) + b$（$A \in \mathcal{M}_n(\mathbb{R}),\; b \in \mathbb{R}^n$）。其平衡点集合为线性方程组 $Ay + b = 0$ 的解集。分为两种根本情形：
> 1. **正则情形（$\det A \neq 0$，即 $A$ 可逆）**：系统存在**唯一**平衡点 $y^* := -A^{-1}b$。作平移坐标变换 $z(t) := y(t) - y^*$，立刻得到
> $$
> z'(t) = y'(t) = A(z(t) + y^*) + b = A z(t).
> $$
> **几何结论**：仿射系统 $y' = Ay + b$ 的相图**就是齐次线性系统 $z' = Az$ 的相图把原点整体刚性平移到 $y^* = -A^{-1}b$ 处**！两者的拓扑类型（鞍点/结点/焦点/中心）及渐近方向完全一致。
> 2. **奇异情形（$\det A = 0$，即 $0 \in \operatorname{Sp}(A)$）**：
> - **若 $b \in \operatorname{Im} A$**：存在特解 $y_p$ 满足 $Ay_p + b = 0$，全体平衡点构成仿射子空间 $\mathcal{E} = y_p + \ker A$。平移 $z = y - y_p$ 后仍归结为退化齐次系统 $z' = Az$。
> - **若 $b \notin \operatorname{Im} A$**：系统**没有任何平衡点**！由分解性质，所有轨线沿 $b$ 在零特征空间上的投影分量持续漂移逃向无穷（在二维且 $\tau \neq 0$ 时呈现向非零稳态方向逼近并整体平移滑行的**广义抛物线簇**）。

---

## §5 三道典型实战例题完整解答

> [!example] 例题 1（一维相线爆破分析 & 二维无阻尼 Duffing 振子全局相图绘制）
> **(A)** 设一维自治方程为 $x'(t) = (x^2 - 1)(x - 2)$（$x \in \mathbb{R}$）。不用显式积分解出 $x(t)$，试完整分析不同初值 $x_0 \in \mathbb{R}$ 对应的最大解 $u(t)$ 的单调性、当 $t \to +\infty$（或 $t \to T_+(x_0)^-$）时的极限行为以及是否存在有限时间爆破。
>
> **(B)** 考虑一自由度无阻尼双势阱 Duffing 振子：$x''(t) - x(t) + x(t)^3 = 0$。将其化为一阶二维自治系统，求出所有平衡点并判断局部线性化类型；写出其能量首次积分 $H(x, y)$，证明一切最大解均全局存在（$T_\pm = \pm\infty$），并按能量水平 $c$ 完整描述整个相平面中的轨线形态（含闭轨与同宿分界线）。

> [!question]- 完整解答
> **第 (A) 问解答**：
> 1. **平衡点与相线方向**：令 $f(x) = (x+1)(x-1)(x-2)$，平衡点为 $x^*_1 = -1,\; x^*_2 = 1,\; x^*_3 = 2$。它们将 $\mathbb{R}$ 划分为 4 个不变开区间，在各区间内 $f(x)$ 的符号如下：
> - $]-\infty, -1[$：$f(x) < 0$（解严格递减，向左 $\leftarrow$）；
> - $]-1, 1[$：$f(x) > 0$（解严格递增，向右 $\rightarrow$）；
> - $]1, 2[$：$f(x) < 0$（解严格递减，向左 $\leftarrow$）；
> - $]2, +\infty[$：$f(x) > 0$（解严格递增，向右 $\rightarrow$）。
> 2. **按初值 $x_0$ 分类最大解正向命运**：
> - **$x_0 \in \{-1, 1, 2\}$**：常值平衡解，$T_\pm = \pm\infty$。
> - **$x_0 \in \,]-1, 1[$**：由异轨不相交原理，$u(t)$ 被锁在 $[-1, 1]$ 内严格递增，且紧集滞留推论保证 $T_+ = +\infty$，当 $t \to +\infty$ 时 $\lim u(t) = 1$（同样当 $t \to -\infty$ 时 $\lim u(t) = -1$）。
> - **$x_0 \in \,]1, 2[$**：严格递减且被锁在 $[1, 2]$ 内，故 $T_\pm = \pm\infty$，$\lim_{t \to +\infty} u(t) = 1$（从而 $x^*_2 = 1$ 吸引两侧，$x^*_1 = -1$ 与 $x^*_3 = 2$ 排斥两侧）。
> - **$x_0 > 2$**：严格递增且向 $+\infty$ 奔去。正向时间满足 $t = \int_{x_0}^{u(t)} \frac{ds}{(s^2-1)(s-2)}$。当 $s \to +\infty$ 时，被积函数 $\sim \frac{1}{s^3}$ 在 $[x_0, +\infty[$ 上**可积**！因此
> $$
> T_+(x_0) = \int_{x_0}^{+\infty} \frac{ds}{(s^2 - 1)(s - 2)} < +\infty, \qquad \lim_{t \to T_+(x_0)^-} u(t) = +\infty,
> $$
> 发生**正向有限时间爆破**！（注：当 $t \to -\infty$ 时 $u(t) \to 2$。）
> - **$x_0 < -1$**：严格递减向 $-\infty$ 奔去。同样因为 $\int_{-\infty}^{x_0} \frac{ds}{\lvert (s^2-1)(s-2) \rvert} < +\infty$，在有限正向时刻 $T_+(x_0) = \int_{x_0}^{-\infty} \frac{ds}{(s^2-1)(s-2)} < +\infty$ 时 $\lim_{t \to T_+(x_0)^-} u(t) = -\infty$（正向有限时间负向爆破）。
>
> ---
> **第 (B) 问解答**：
> 1. **改写为一阶系统并求平衡点**：令 $y = x'$，系统化为
> $$
> \begin{cases} x' = y, \\ y' = x - x^3 = x(1 - x^2). \end{cases}
> $$
> 令右端为零得三个平衡点：$O(0, 0)$、$E_-(-1, 0)$、$E_+(1, 0)$。
> 2. **局部线性化分类**：计算 Jacobian 矩阵 $Df(x, y) = \begin{pmatrix} 0 & 1 \\ 1 - 3x^2 & 0 \end{pmatrix}$。
> - 在 $O(0, 0)$ 处：$Df(0,0) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$，$\tau = 0,\; \delta = -1 < 0$，$\lambda = \pm 1$，为**鞍点（Col）**，稳定与不稳定特征方向分别为 $y = -x$ 和 $y = x$。
> - 在 $E_\pm(\pm 1, 0)$ 处：$Df(\pm 1, 0) = \begin{pmatrix} 0 & 1 \\ -2 & 0 \end{pmatrix}$，$\tau = 0,\; \delta = 2 > 0$，$\lambda = \pm i\sqrt{2}$，线性化为**中心**（但非线性系统中需用首次积分严格确认确实是中心，而非高阶焦点！）。
> 3. **首次积分与全局存在性**：系统为势函数 $V(x) = -\frac{1}{2}x^2 + \frac{1}{4}x^4$ 对应的保守牛顿系统，机械能为
> $$
> H(x, y) := \frac{1}{2}y^2 - \frac{1}{2}x^2 + \frac{1}{4}x^4 = \frac{1}{2}y^2 + \frac{1}{4}(x^2 - 1)^2 - \frac{1}{4}.
> $$
> 检验轨道导数：$L_f H = (-x + x^3)y + y(x - x^3) \equiv 0$，故 $H$ 是首次积分。
> 对任意初值 $(x_0, y_0)$，记 $c = H(x_0, y_0)$。整个轨迹必留在集合 $K_c = \{(x, y) \in \mathbb{R}^2 \mid H(x, y) = c\}$ 中。由不等式 $\frac{1}{2}y^2 \le c + \frac{1}{4}$ 且 $\frac{1}{4}(x^2 - 1)^2 \le c + \frac{1}{4}$，集合 $K_c$ 在 $\mathbb{R}^2$ 中既有界又闭，即**所有等值线 $K_c$ 均为紧集**！由出紧引理推论（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^cor-1-8|Corollary 1.8]]），每一条最大解均满足 $T_-(x_0, y_0) = -\infty$ 且 $T_+(x_0, y_0) = +\infty$（全局解）。
> 4. **按能量值 $c$ 完整分类相图（注意：上半平面 $y > 0$ 向右、下半平面 $y < 0$ 向左，整体顺时针）**：
> - **$c < -\frac{1}{4}$**：$K_c = \varnothing$。
> - **$c = -\frac{1}{4}$**：$K_{-1/4} = \{(-1, 0), (1, 0)\}$，对应左右两个极小势阱中心平衡点（由此严格确认 $E_\pm$ 确为**非线性中心**！）。
> - **$-\frac{1}{4} < c < 0$**：$y^2 = 2c + x^2 - \frac{1}{2}x^4$ 在 $x > 0$ 与 $x < 0$ 各自围成一条闭曲线（因内部无其他平衡点，它们是两条**对称的“眼形”顺时针周期闭轨**，分别围绕 $(-1, 0)$ 和 $(1, 0)$）。
> - **$c = 0$**：$y^2 = x^2\bigl(1 - \frac{1}{2}x^2\bigr)$，除了平衡点 $(0, 0)$ 外，其余部分在左半平面（$x \in [-\sqrt{2}, 0[$）和右半平面（$x \in \,]0, \sqrt{2}]$）各自构成一条当 $t \to \pm\infty$ 时都渐近趋于原点 $(0, 0)$ 的**同宿轨线（orbites homoclines）**，共同拼成一个穿过 $(0, 0)$ 的“$\infty$”形（“8”字形）分界线 `en huit`！
> - **$c > 0$**：$x$ 穿过 $-\sqrt{1 + \sqrt{1+4c}}$ 与 $+\sqrt{1 + \sqrt{1+4c}}$，等值线是一条光滑连通且不含平衡点的**外围大周期闭轨**，将双阱中心与同宿分界线全部包在内部！

> [!example] 例题 2（含参微扰系统的变分方程求解与精确解验证）
> 考察依赖实参数 $\mu \in \mathbb{R}$ 的二维系统：
> $$
> \begin{cases} x_1'(t) = -x_2(t) + \mu x_1(t)\bigl(1 - x_1(t)^2 - x_2(t)^2\bigr), \\ x_2'(t) = x_1(t) + \mu x_2(t)\bigl(1 - x_1(t)^2 - x_2(t)^2\bigr), \end{cases} \qquad x(0) = x_0 \in \mathbb{R}^2.
> $$
> 记其最大流为 $\phi_t^\mu(x_0)$。
> 1. 求出 $\mu = 0$ 时的基准流 $\phi_t^0(x_0)$ 及关于初值的线性化流矩阵 $U(t) = D_{x_0}\phi_t^0(x_0)$；
> 2. 取定初值 $x_0 = (r_0, 0)^\top$（$r_0 > 0$），写出并求解流在 $\mu = 0$ 处关于参数的**一阶变分方程**，求出 $\left.\frac{\partial}{\partial \mu}\phi_t^\mu(x_0)\right|_{\mu = 0}$；
> 3. 结合极坐标解释该一阶导数随 $r_0$ 变号的动力学几何含义。

> [!question]- 完整解答
> **1. 基准流与关于初值的变分方程**：
> 当 $\mu = 0$ 时，系统化为线性旋转系统 $x' = J_0 x$（其中 $J_0 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$），故全局基准流为旋转矩阵作用：
> $$
> \phi_t^0(x_0) = \exp(t J_0) x_0 = R(t) x_0 = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix} \begin{pmatrix} x_{0,1} \\ x_{0,2} \end{pmatrix}.
> $$
> 因 $D_x f(x, 0) = J_0$ 为常矩阵，关于初值的一阶变分方程 $U'(t) = D_x f(\phi_t^0(x_0), 0)\, U(t),\; U(0) = I_2$ 即为 $U'(t) = J_0 U(t),\; U(0) = I_2$，解得
> $$
> U(t) = D_{x_0}\phi_t^0(x_0) = R(t) = \begin{pmatrix} \cos t & -\sin t \\ \sin t & \cos t \end{pmatrix}.
> $$
> （这与直接对 $\phi_t^0(x_0) = R(t)x_0$ 关于 $x_0$ 求偏导的结果完全相同。）
>
> **2. 对参数 $\mu$ 的一阶变分方程**：
> 当 $x_0 = (r_0, 0)^\top$ 时，基准轨迹为 $\phi_t^0(x_0) = \begin{pmatrix} r_0\cos t \\ r_0\sin t \end{pmatrix}$，其欧氏模长恒为 $r_0$。
> 先求参数导数 $\partial_\mu f(x, \mu) = (1 - x_1^2 - x_2^2)\begin{pmatrix} x_1 \\ x_2 \end{pmatrix}$，代入基准轨迹得非齐次项：
> $$
> D_\mu f\bigl(\phi_t^0(x_0), 0\bigr) = (1 - r_0^2) \begin{pmatrix} r_0 \cos t \\ r_0 \sin t \end{pmatrix} = r_0(1 - r_0^2) R(t) \begin{pmatrix} 1 \\ 0 \end{pmatrix}.
> $$
> 记 $w(t) := \left.\frac{\partial}{\partial \mu}\phi_t^\mu(x_0)\right|_{\mu = 0} \in \mathbb{R}^2$。由 [[#3.2 流的光滑性与一阶变分方程（Équations aux variations）|§3.2]] 参数变分方程定理，$w(t)$ 满足：
> $$
> w'(t) = J_0 w(t) + r_0(1 - r_0^2) R(t)\begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad w(0) = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.
> $$
> 应用 [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]] 中的 Duhamel 公式（注意 $\exp((t-s)J_0) = R(t-s)$ 且 $R(t-s)R(s) = R(t)$）：
> $$
> w(t) = \int_0^t R(t-s) \cdot r_0(1-r_0^2) R(s) \begin{pmatrix} 1 \\ 0 \end{pmatrix} ds = r_0(1 - r_0^2)\int_0^t R(t)\begin{pmatrix} 1 \\ 0 \end{pmatrix} ds = t\, r_0(1 - r_0^2)\begin{pmatrix} \cos t \\ \sin t \end{pmatrix}.
> $$
>
> **3. 几何含义与极坐标交叉验证**：
> 切换为极坐标 $x_1 = r\cos\theta,\; x_2 = r\sin\theta$，计算可得系统等价于解耦方程组 $r' = \mu r(1 - r^2),\; \theta' = 1$（从而 $\theta(t) \equiv t$）。当 $\mu > 0$ 小扰动加入时：
> - 若初始半径 $0 < r_0 < 1$，一阶微扰项 $t r_0(1-r_0^2) > 0$ 沿径向向外推，轨迹螺旋扩张逼近单位圆；
> - 若初始半径 $r_0 > 1$，一阶微扰项 $t r_0(1-r_0^2) < 0$ 沿径向向内缩，轨迹螺旋收缩逼近单位圆；
> - 当 $r_0 = 1$ 时，$w(t) \equiv 0$，单位圆 $r = 1$ 保持不动成为稳定**极限环（cycle limite）**！这展示了从非孤立中心簇（$\mu = 0$）经微扰分岔出孤立极限环的经典机制。

> [!example] 例题 3（含参二维仿射系统全参数相图完整分类）
> 设实参数 $\alpha \in \mathbb{R}$，考察二维仿射微分方程组：
> $$
> y'(t) = A_\alpha y(t) + b, \qquad A_\alpha = \begin{pmatrix} 0 & 1 \\ -(2\alpha + 3) & 2\alpha \end{pmatrix}, \qquad b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}.
> $$
> 试对一切 $\alpha \in \mathbb{R}$ 完整讨论系统的平衡点集、相图拓扑类型、旋转方向（若为焦点或中心）以及奇异情形 $\det A_\alpha = 0$ 的显式渐近几何图形。

> [!question]- 完整解答
> **第一步：计算不变量 $\tau, \delta, \Delta$ 与分段临界值**。
> 对矩阵 $A_\alpha$，直接计算：
> $$
> \tau(\alpha) = \operatorname{tr}(A_\alpha) = 2\alpha, \qquad \delta(\alpha) = \det(A_\alpha) = 2\alpha + 3,
> $$
> $$
> \Delta(\alpha) = \tau(\alpha)^2 - 4\delta(\alpha) = 4\alpha^2 - 4(2\alpha + 3) = 4(\alpha^2 - 2\alpha - 3) = 4(\alpha + 1)(\alpha - 3).
> $$
> 临界阈值从小到大依次为：$\alpha = -\frac{3}{2}$（$\delta = 0$）、$\alpha = -1$（$\Delta = 0$）、$\alpha = 0$（$\tau = 0$）、$\alpha = 3$（$\Delta = 0$）。
> 还要顺便看左下角元素 $a_{21} = -(2\alpha + 3) = -\delta(\alpha)$，它将直接决定所有旋转类的旋向！
>
> **第二步：分段讨论相图类型与平衡点**。
> 除了奇异点 $\alpha = -3/2$ 以外，对一切 $\alpha \neq -3/2$ 均有 $\det A_\alpha = 2\alpha + 3 \neq 0$，故存在唯一平衡点
> $$
> y^*(\alpha) = -A_\alpha^{-1} b = -\frac{1}{2\alpha+3}\begin{pmatrix} 2\alpha & -1 \\ 2\alpha+3 & 0 \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} \frac{1}{2\alpha + 3} \\ 0 \end{pmatrix}.
> $$
> 整个相图就是线性系统 $z' = A_\alpha z$ 平移到点 $y^*(\alpha)$ 处，详细分类如下：
> 1. **$\alpha \in \,]-\infty, -3/2[$**：$\delta < 0$，两实特征值异号，绕 $y^*(\alpha)$ 构成**鞍点（Col）**，不稳定。
> 2. **$\alpha = -3/2$（奇异无平衡点情形）**：此时
> $$
> A_{-3/2} = \begin{pmatrix} 0 & 1 \\ 0 & -3 \end{pmatrix}, \qquad b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}.
> $$
> 注意 $\operatorname{Im}(A_{-3/2}) = \operatorname{Vect}\bigl\{(1, -3)^\top\bigr\}$，而 $b \notin \operatorname{Im}(A_{-3/2})$，故方程 $A_{-3/2}y + b = 0$ 无解——**系统没有任何平衡点**！
> 直接积分解出通解（记初值 $(y_{1,0}, y_{2,0})^\top$）：由 $y_2' = -3y_2 + 1$ 得 $y_2(t) = \frac{1}{3} + \left(y_{2,0} - \frac{1}{3}\right)e^{-3t}$；再积分 $y_1' = y_2$ 得
> $$
> y_1(t) = y_{1,0} + \frac{t}{3} + \frac{1}{3}\left(y_{2,0} - \frac{1}{3}\right)(1 - e^{-3t}).
> $$
> 几何形态：所有轨线均以指数速率贴近水平直线 $y_2 = \frac{1}{3}$，并沿该水平线向右漂移至 $y_1 \to +\infty$（直线 $y_2 = \frac{1}{3}$ 本身是一条自左向右的直行轨线，上侧向下弯折汇入、下侧向上弯折汇入）。
> 3. **$\alpha \in \,]-3/2, -1[$**：$\delta > 0,\; \Delta > 0,\; \tau < 0$，绕 $y^*(\alpha)$ 为**稳定正常结点（Nœud stable）**（特征根 $\lambda_2 < \lambda_1 < 0$，平移中心处切于对应较小 $\lvert\lambda_1\rvert$ 的方向 $(1, \lambda_1)^\top$）。
> 4. **$\alpha = -1$**：$\tau = -2,\; \delta = 1,\; \Delta = 0$，有二重负根 $\lambda_0 = -1$。因为 $A_{-1} = \begin{pmatrix} 0 & 1 \\ -1 & -2 \end{pmatrix} \neq -I_2$，故为**退化稳定反常结点（Nœud impropre stable）**，特征方向唯一为 $(1, -1)^\top$。
> 5. **$\alpha \in \,]-1, 0[$**：$\delta > 0,\; \Delta < 0,\; \tau < 0$，且 $a_{21} = -(2\alpha + 3) < 0$，故绕 $y^*(\alpha)$ 为**顺时针旋转的稳定焦点（Foyer stable）**。
> 6. **$\alpha = 0$**：$\tau = 0,\; \delta = 3 > 0$，且 $a_{21} = -3 < 0$，绕 $y^*(0) = (1/3, 0)^\top$ 为**顺时针旋转的中心（Centre）**，轨线为同心椭圆 $3\bigl(y_1 - \frac{1}{3}\bigr)^2 + y_2^2 = C$。
> 7. **$\alpha \in \,]0, 3[$**：$\delta > 0,\; \Delta < 0,\; \tau > 0$，且 $a_{21} = -(2\alpha+3) < 0$，绕 $y^*(\alpha)$ 为**顺时针旋转的不稳定焦点（Foyer instable）**。
> 8. **$\alpha = 3$**：$\tau = 6,\; \delta = 9,\; \Delta = 0$，$A_3 = \begin{pmatrix} 0 & 1 \\ -9 & 6 \end{pmatrix} \neq 3I_2$，为**退化不稳定反常结点（Nœud impropre instable）**，特征方向 $(1, 3)^\top$。
> 9. **$\alpha \in \,]3, +\infty[$**：$\delta > 0,\; \Delta > 0,\; \tau > 0$，为**不稳定正常结点（Nœud instable）**。

---

## §6 本章核心要点自检清单

- [ ] 能严格证明最大流的时间平移公式 $T_\pm(\phi_s(x)) = T_\pm(x) - s$ 与局部群律 $\phi_{t+s} = \phi_t \circ \phi_s$；
- [ ] 能向零基础同学解释“为何自治系统的轨线既不能横截自交，也不能在有限时间内到达平衡点”，以及“一维自治系统为什么绝不会周期振荡”；
- [ ] 能默写流对初值与流对参数的两个一阶变分方程，并明确写出它们在平衡点处的特殊退化形式；
- [ ] 能看懂 `![[edo-phase-portraits-2d.svg]]` 中的每一种二维相图，利用 $\tau, \delta, \Delta$ 和 $a_{21}$ 快速画出 $y' = Ay + b$ 的相图并标明特征相切方向与顺逆时针旋转方向。

> **下一步学习**：[[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法]] —— 当系统不可积也没有线性结构时，我们如何不求解方程就能严格判断平衡点到底是稳如泰山还是一触即溃？线性化定理与 Lyapunov 函数将给出终极答案！

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
