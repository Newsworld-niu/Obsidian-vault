---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 常微分方程]]"
order: 6
topics:
  - "[[ODE]]"
status: learning
aliases:
  - "EDO-06 平衡点稳定性与线性化及Lyapunov函数方法"
  - "Stabilité des équilibres : linéarisation et fonctions de Lyapunov"
chapter: "Chapitre 4 : Stabilité des équilibres (Linéarisation et Lyapunov)"
created: 2026-11-23
updated: 2026-11-23
last_reviewed:
---

# EDO-06 平衡点稳定性与线性化及Lyapunov函数方法 `[按首页大纲补全拓展]`

> [!abstract] 导航与大纲定位 `[按首页大纲补全拓展]`
> - **所属课程**：[[00-MOC-课程学习总导航]] $\to$ [[EDO-00-MOC-常微分方程导学与全局脉络]]
> - **前序基础**：[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]]、[[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]]、[[EDO-05-自治系统流与二维相图几何分析]]
> - **配套工具**：[[REF-01-中法数学核心术语与符号对照词典]]、[[REF-03-常微分方程公式定理与解题套路速查表]]
> - **讲义依据说明**：本篇对应刘全升教授讲义第 1 页教学大纲（`Contenu`）第 4 板块核心：**Équilibres et stabilité : Le cas linéaire, Le cas affine. La stabilité par la linéarisation : Équilibres hyperboliques, Fonctions de Lyapunov.** 因讲义 PDF 正文仅含第 1 章，本篇依据大纲与参考文献（Barilari L3 讲义、Lelong-Ferrand & Arnaudiès Tome 4、Bronson）提供从 $\varepsilon$-$\delta$ 定义、双曲定理双证法到 Lyapunov/LaSalle/Chetaev 方法的完整教材级阐述。

```mermaid
flowchart TD
    A["给定平衡点 x*: f(x*) = 0"] --> B["第一步: 计算 Jacobian 矩阵 Df(x*) 的复特征值"]
    B --> C{"是否所有 Re(λ) != 0 ? (双曲平衡点)"}
    C -- "是: 全部 Re(λ) < 0 (Hurwitz)" --> D["局部指数渐近稳定 (Poincaré-Lyapunov)"]
    C -- "是: 存在 Re(λ) > 0" --> E["必不稳定 (含至少一个不稳定方向)"]
    C -- "否: 存在 Re(λ) = 0 (非双曲)" --> F["线性化完全失效! 改用 Lyapunov 第二方法"]
    F --> G["找能量函数 V >= 0 并计算轨道导数 L_f V"]
    G -- "L_f V <= 0" --> H["Lyapunov 稳定; 结合 LaSalle 或交叉项修正可判渐近稳定"]
    G -- "L_f V < 0" --> I["局部/全局渐近稳定"]
    G -- "扇形区 Chetaev V > 0 且 L_f V > 0" --> J["不稳定 (Chetaev 判据)"]
```

---

## §1 平衡点稳定性严格定义体系与物理直觉

![[edo-lyapunov-stability.svg]]

> [!tip] 零基础物理直觉：碗底的小球、蜂蜜里的弹珠与山顶的铅笔
> 设想我们在一个光滑曲面上放置一颗小钢珠，平衡点就是合力为零的位置：
> 1. **Lyapunov 稳定（像放在绝对光滑碗底的钢珠）**：轻轻推它一下，它永远在碗底附近来回晃动，**不会跑太远**（给一个活动安全界限 $\varepsilon$，只要初始推得足够轻 $\delta$，钢珠一辈子都不会飞出半径 $\varepsilon$ 的圈外），但因为没有摩擦，它也不会停回最低点。
> 2. **渐近稳定（像放在倒满蜂蜜的碗底里的钢珠）**：不仅**一开始不会跑太远**（Lyapunov 稳定），而且随着粘滞阻尼消耗能量，时间越久它离碗底越近，**最终稳稳停回平衡点**（吸引性）。
> 3. **不稳定（像立在尖山顶或倒扣锅底顶端的钢珠）**：哪怕你只给它万分之一的初始微扰，甚至微扰再小，它最终都会滚出安全半径 $\varepsilon$，一去不复返！

### 1.1 四级稳定性概念的精确 $\varepsilon$-$\delta$ 语言

全章默认考察自治系统 $x'(t) = f(x(t))$，其中 $\Omega \subset \mathbb{R}^n$ 为开集，$f \in C^1(\Omega, \mathbb{R}^n)$（或至少局部 Lipschitz 连续），$\phi_t$ 为最大流，且 $x^* \in \Omega$ 为一个**平衡点（point d'équilibre / stationnaire）**，即 $f(x^*) = 0$。

> [!info] 中法双语严格定义：Lyapunov 稳定、渐近稳定、指数稳定与不稳定
> 1. **Lyapunov 稳定（Stabilité au sens de Lyapunov）**：称平衡点 $x^*$ 是 **Lyapunov 稳定的**，如果对**任意**允许误差半径 $\varepsilon > 0$，都存在初始扰动半径 $\delta > 0$（$\overline{B}(x^*, \delta) \subset \Omega$），使得凡是满足 $\lVert x_0 - x^* \rVert < \delta$ 的初值 $x_0$，其最大解均**正向全局存在**（$T_+(x_0) = +\infty$）且始终留在 $\varepsilon$-球内：
> $$
> \forall \varepsilon > 0,\; \exists \delta > 0,\; \forall x_0 \in B(x^*, \delta), \quad T_+(x_0) = +\infty \;\text{ 且 }\; \forall t \ge 0,\; \lVert \phi_t(x_0) - x^* \rVert < \varepsilon.
> $$
> 2. **不稳定（Instabilité）**：若 $x^*$ 不是 Lyapunov 稳定的，则称 $x^*$ **不稳定**。写出严格的量词否定式：存在某个逃逸阈值 $\varepsilon_0 > 0$，使得对**任意**小的初始球半径 $\delta > 0$，都能在 $B(x^*, \delta)$ 内找到至少一个点 $x_0$ 与某个有限正向时刻 $t_0 \in [0, T_+(x_0)[$，要么 $T_+(x_0) < +\infty$（爆破或出 $\Omega$），要么在 $t_0$ 时刻冲出 $\varepsilon_0$-球外：
> $$
> \exists \varepsilon_0 > 0,\; \forall \delta > 0,\; \exists x_0 \in B(x^*, \delta),\; \exists t_0 \in [0, T_+(x_0)[, \quad \lVert \phi_{t_0}(x_0) - x^* \rVert \ge \varepsilon_0.
> $$
> （注：若 $\overline{B}(x^*, \varepsilon_0) \subset \Omega$，由连续性知任何最终爆破/出界轨线在出 $\Omega$ 前必先穿过 $\partial B(x^*, \varepsilon_0)$，故上述写为“存在 $t_0 \in [0, T_+(x_0)[$ 使 $\lVert \phi_{t_0}(x_0) - x^* \rVert \ge \varepsilon_0$”已完全囊括有限时间爆破情况！）
> 3. **局部吸引性（Attractivité）**：存在 $\delta_0 > 0$ 使得 $\forall x_0 \in B(x^*, \delta_0)$ 均有 $T_+(x_0) = +\infty$ 且 $\lim_{t \to +\infty} \phi_t(x_0) = x^*$。能够满足收敛至 $x^*$ 的全体点集 $\mathcal{B}(x^*) := \{x_0 \in \Omega \mid T_+(x_0) = +\infty,\; \lim_{t \to +\infty}\phi_t(x_0) = x^*\}$ 称为 $x^*$ 的**吸引域（bassin d'attraction）**。
> 4. **渐近稳定（Stabilité asymptotique）**：若 $x^*$ **同时满足 Lyapunov 稳定和局部吸引性**，则称 $x^*$ **局部渐近稳定**；若更进一步吸引域为全空间 $\mathcal{B}(x^*) = \Omega$（典型取 $\Omega = \mathbb{R}^n$），则称**全局渐近稳定（globalement asymptotiquement stable）**。
> 5. **指数稳定（Stabilité exponentielle）**：存在 $\delta_0 > 0$ 与常数 $C \ge 1,\; \sigma > 0$，使得对一切 $x_0 \in B(x^*, \delta_0)$ 均有 $T_+(x_0) = +\infty$ 且
> $$
> \forall t \ge 0, \qquad \lVert \phi_t(x_0) - x^* \rVert \le C e^{-\sigma t} \lVert x_0 - x^* \rVert.
> $$
> **强弱蕴含链（绝不可逆）**：
> $$
> \text{指数稳定} \implies \text{渐近稳定} \implies \text{Lyapunov 稳定}.
> $$
> （其中“指数稳定 $\implies$ Lyapunov 稳定”只需取 $\delta = \varepsilon / C$；而 $x' = -x^3$ 是渐近稳定却非指数稳定的反例，中心 $x''+x=0$ 是 Lyapunov 稳定却非渐近稳定的反例。）

> [!warning] 极其致命的误区：为什么“渐近稳定”不能只定义成 $\lim_{t \to +\infty}\phi_t(x_0) = x^*$？
> 很多同学在背诵定义时常把“**Lyapunov 稳定**”漏掉，误以为只要附近点最终都会回到 $x^*$ 就是渐近稳定！然而这是**错误的**：**吸引并不蕴含 Lyapunov 稳定！**
>
> 经典极坐标反例（Vinograd / 同宿弧环）：在 $\mathbb{R}^2$ 上考察平面系统（极坐标表达）：
> $$
> r'(t) = r(1 - r), \qquad \theta'(t) = \sin^2\!\left(\frac{\theta}{2}\right) \qquad (\text{可化为光滑直角坐标多项式向量场}).
> $$
> 考察平衡点 $P = (1, 0)$（直角坐标 $(1, 0)$）：
> - **全局吸引性**：单位圆 $r = 1$ 上有 $\theta' = \sin^2(\theta/2) \ge 0$，当 $\theta \neq 0$ 时角速度严格为正，任何从单位圆上某点 $(1, \theta_0)$ 出发的轨线都会沿单位圆逆时针转一圈最终在 $t \to +\infty$ 时趋于 $(1, 0)$；且任何非零点 $(r_0, \theta_0)$ 先趋于单位圆 $r=1$ 再沿圆周趋于 $(1, 0)$！
> - **却不 Lyapunov 稳定**：如果在点 $P(1, 0)$ 上方哪怕只给一个极微小的正角扰动 $(1, \delta)$（$\delta > 0$ 再小），因为 $\theta' > 0$ 只能逆时针转**完整一圈**（绕过最远端 $(-1, 0)$，此时与 $(1, 0)$ 的距离高达 $\varepsilon_0 = 2$！）之后才能从下方回到 $P(1, 0)$！它根本兜不住任何 $\varepsilon_0 < 2$ 的圈！
> 这证明：**“收敛到 $x^*$”与“途中不跑出邻域”是两件独立的事情**，渐近稳定必须两者兼备！

---

## §2 线性系统与仿射系统平衡点的稳定性谱判据（Le cas linéaire et le cas affine）

承接 [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]] [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为#§4 解的渐近行为（Comportement asymptotique des solutions）|§4]] 渐近行为定理，立即给出大纲明确列出的 **Le cas linéaire** 与 **Le cas affine** 完整判据。

> [!important] 定理：线性系统与仿射系统平衡点稳定性充要谱判据
> 1. **线性系统 $y'(t) = A y(t)$（$A \in \mathcal{M}_n(\mathbb{R})$）在原点 $0$ 处的稳定性**：
> - $0$ **指数稳定** $\iff$ $0$ **渐近稳定** $\iff$ $\forall \lambda \in \operatorname{Sp}_{\mathbb{C}}(A),\; \operatorname{Re}(\lambda) < 0$（此时全空间 $\mathbb{R}^n$ 为吸引域，即全局指数渐近稳定，简称 $A$ 为 **Hurwitz 矩阵**）；
> - $0$ **Lyapunov 稳定** $\iff$ $\forall \lambda \in \operatorname{Sp}_{\mathbb{C}}(A),\; \operatorname{Re}(\lambda) \le 0$，且所有满足 $\operatorname{Re}(\lambda) = 0$ 的特征值均有 $m_{\mathrm{alg}}(\lambda) = m_{\mathrm{g\acute{e}o}}(\lambda)$（半单）；
> - $0$ **不稳定** $\iff$ $\exists \lambda \in \operatorname{Sp}_{\mathbb{C}}(A)$ 使 $\operatorname{Re}(\lambda) > 0$，或 $\exists \lambda$ 使 $\operatorname{Re}(\lambda) = 0$ 且 $m_{\mathrm{g\acute{e}o}}(\lambda) < m_{\mathrm{alg}}(\lambda)$。
> （换言之，对线性系统而言，“渐近稳定”与“全局指数稳定”完全等价！）
>
> 2. **仿射系统 $y'(t) = A y(t) + b$（$b \in \mathbb{R}^n$）的平衡点稳定性**：
> - 当 $-b \notin \operatorname{Im} A$ 时，系统无平衡点；
> - 当 $-b \in \operatorname{Im} A$ 时，任取平衡点 $y^* \in \mathcal{E} = \{y \mid Ay + b = 0\}$，令偏差 $z(t) := y(t) - y^*$，则 $z'(t) = A z(t)$。因此：**仿射系统平衡点 $y^*$ 的稳定性与线性系统 $z' = Az$ 原点 $0$ 的稳定性完全一致！**
> - **重要推论（退化零特征值情形的辨析）**：当 $\det A = 0$ 且 $-b \in \operatorname{Im} A$ 时，平衡点形成至少一维的仿射子空间 $\mathcal{E} = y^* + \ker A$。此时哪怕 $A$ 的非零特征值全在左半平面、$0$ 半单使得 $y^*$ 是 **Lyapunov 稳定**的，由于任何邻域内都有属于 $\mathcal{E}$ 的**其他平衡点**停在原地不趋于 $y^*$，故 $y^*$ **绝对不可能是渐近稳定的**！（任何渐近稳定的平衡点在相空间中必定是孤立的。）

> [!note]- 完整严格证明：从算子范数性质到 $\varepsilon$-$\delta$ 稳定性互推
> - **指数估计 $\implies$ Hurwitz 情形**：若 $A$ 为 Hurwitz 矩阵，由 [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]] [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为#§4 解的渐近行为（Comportement asymptotique des solutions）|§4]] 定理，取任意 $\sigma \in \,]0, -\alpha(A)[$ 即存在 $C_\sigma \ge 1$ 使 $\lVert e^{tA} \rVert \le C_\sigma e^{-\sigma t}$ 对所有 $t \ge 0$ 成立。从而对一切 $y_0 \in \mathbb{R}^n$ 有 $\lVert \phi_t(y_0) \rVert = \lVert e^{tA} y_0 \rVert \le C_\sigma e^{-\sigma t} \lVert y_0 \rVert$，直接满足**全局指数稳定**的定义，从而必**全局渐近稳定**。
> - **Lyapunov 稳定 $\iff \sup_{t \ge 0} \lVert e^{tA} \rVert < +\infty$**：
>   - 若 $\sup_{t \ge 0}\lVert e^{tA} \rVert = M < +\infty$（等价于谱条件 ii），则对任意 $\varepsilon > 0$，取 $\delta := \varepsilon / M > 0$，凡 $\lVert y_0 \rVert < \delta$ 均有 $\lVert e^{tA}y_0 \rVert \le M \lVert y_0 \rVert < \varepsilon$ 对所有 $t \ge 0$ 成立，故 Lyapunov 稳定；
>   - 反之，若原点 Lyapunov 稳定，取 $\varepsilon = 1$，存在 $\delta > 0$ 使得 $\lVert y_0 \rVert < \delta \implies \forall t \ge 0,\; \lVert e^{tA} y_0 \rVert < 1$。由线性齐次性，对任意非零向量 $x \in \mathbb{R}^n$，取 $y_0 = \frac{\delta}{2\lVert x \rVert}x$（其范数为 $\delta/2 < \delta$），则对一切 $t \ge 0$ 有 $\lVert e^{tA} x \rVert < \frac{2}{\delta} \lVert x \rVert$，即 $\sup_{t\ge 0} \lVert e^{tA} \rVert \le \frac{2}{\delta} < +\infty$！再结合 [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]] [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为#§4 解的渐近行为（Comportement asymptotique des solutions）|§4]] 的有界充要条件即证毕。

---

## §3 线性化第一方法与双曲平衡点（La stabilité par la linéarisation : Équilibres hyperboliques）

当系统是非线性的 $x' = f(x)$（$f \in C^1(\Omega, \mathbb{R}^n)$）且 $f(x^*) = 0$ 时，我们把坐标系平移到 $x^*$，设扰动向量 $y := x - x^*$，则 $f(x^* + y) = Df(x^*) y + R(y)$，其中非线性高阶余项满足
$$
R(y) = o(\lVert y \rVert) \quad (y \to 0), \qquad \text{即 }\; \lim_{y \to 0} \frac{\lVert R(y) \rVert}{\lVert y \rVert} = 0.
$$
那么，直接丢掉高阶小项 $R(y)$ 后得到的切线性系统 $z' = Df(x^*) z$，何时能忠实决定非线性系统在 $x^*$ 附近的真实稳定性呢？关键界限就在于平衡点是否**双曲**！

> [!info] 严格定义：双曲平衡点（Équilibre hyperbolique）
> 设 $f \in C^1(\Omega, \mathbb{R}^n)$，$x^* \in \Omega$ 为平衡点（$f(x^*) = 0$），$A := Df(x^*) \in \mathcal{M}_n(\mathbb{R})$ 为 $f$ 在 $x^*$ 处的 Jacobi 矩阵。若 $A$ **没有任何特征值落在虚轴上**，即
> $$
> \forall \lambda \in \operatorname{Sp}_{\mathbb{C}}\bigl(Df(x^*)\bigr), \qquad \operatorname{Re}(\lambda) \neq 0,
> $$
> 则称 $x^*$ 为系统的一个**双曲平衡点（équilibre hyperbolique）**。
> **顺带的拓扑推论**：由于 $0 \notin \operatorname{Sp}_{\mathbb{C}}(Df(x^*))$，$Df(x^*)$ 必可逆；由反函数定理，任何双曲平衡点都必然是**孤立平衡点**（其充分小邻域内不存在第二个平衡点）。

> [!important] 核心定理：Poincaré–Lyapunov 线性化稳定性定理
> 设 $f \in C^1(\Omega, \mathbb{R}^n)$，$x^* \in \Omega$ 满足 $f(x^*) = 0$，记 $A = Df(x^*)$。
> 1. **Hurwitz 稳定判定**：若 $A$ 的所有复特征值实部**严格小于零**（$\forall \lambda \in \operatorname{Sp}_{\mathbb{C}}(A),\; \operatorname{Re}(\lambda) < 0$），则 $x^*$ 在原非线性系统中是**局部指数渐近稳定**的（从而也局部渐近稳定与 Lyapunov 稳定）。进一步地，对任意 $\sigma \in \,]0, -\alpha(A)[$，存在 $\delta > 0$ 与 $C \ge 1$ 使一切 $\lVert x_0 - x^* \rVert < \delta$ 的解对所有 $t \ge 0$ 满足 $\lVert \phi_t(x_0) - x^* \rVert \le C e^{-\sigma t} \lVert x_0 - x^* \rVert$。
> 2. **不稳定判定**：若 $A$ **至少存在一个特征值** $\lambda_0 \in \operatorname{Sp}_{\mathbb{C}}(A)$ 满足实部**严格大于零**（$\operatorname{Re}(\lambda_0) > 0$），则 $x^*$ 在原非线性系统中**必不稳定**！（注：无论其余特征值实部是负还是零，只要有一个正实部特征值就足以引发不稳定。）

> [!note]- 完整严格证明：定理第 1 部分（Duhamel + Gronwall 证法 与 Lyapunov 矩阵方程证法）及第 2 部分（不稳定锥证法）
> 设平移后新坐标为 $y = x - x^*$，系统改写为 $y'(t) = Ay(t) + R(y(t))$，其中 $R \in C^1$（实际上只需 $R$ 连续且在原点满足 $R(y) = o(\lVert y \rVert)$）。
>
> ### 一、证明稳定部分（$\forall \lambda,\; \operatorname{Re}(\lambda) < 0$）—— 两种经典全满分证法
> #### 证法 A：指数估计 + Duhamel 公式 + Gronwall 引导时间法
> 取固定 $\sigma \in \,]0, -\alpha(A)[$。由 [[#§2 线性系统与仿射系统平衡点的稳定性谱判据（Le cas linéaire et le cas affine）|§2]] 已知存在 $C \ge 1$ 使得对一切 $t \ge 0$ 有 $\lVert e^{tA} \rVert \le C e^{-\sigma t}$。再择定一个严格正的小衰减率 $\sigma' \in \,]0, \sigma[$（实际上稍后可知可以取任意 $\gamma \in \,]0, \sigma[$, 或直接取 $\varepsilon = \frac{\sigma - \sigma'}{C} > 0$）。
> 由于 $R(y) = o(\lVert y \rVert)$，存在 $r > 0$（且 $\overline{B}(x^*, r) \subset \Omega$）使得
> $$
> \lVert y \rVert \le r \implies \lVert R(y) \rVert \le \varepsilon \lVert y \rVert, \qquad \varepsilon := \frac{\sigma - \sigma'}{C} > 0.
> $$
> 现令 $\delta := \frac{r}{2C} \le \frac{r}{2} < r$。任取初值 $y_0$ 满足 $\lVert y_0 \rVert < \delta$，设 $y(t) = \phi_t(x^* + y_0) - x^*$ 为最大解，最大生命期含 $[0, T_+[$.
> **引导时间（Bootstrap）断言**：对一切 $t \in [0, T_+[$, 恒有 $\lVert y(t) \rVert < r$（从而不离开紧集 $\overline{B}(x^*, r)$，立得 $T_+ = +\infty$！）。
> - *反证*：若断言不成立，因 $\lVert y(0) \rVert = \lVert y_0 \rVert < r/2 < r$，定义首次到达半径 $r$ 的时间 $T_1 := \inf\{t \in [0, T_+[ \mid \lVert y(t) \rVert = r\}$。由连续性，$0 < T_1 < T_+$，且对一切 $t \in [0, T_1]$ 均有 $\lVert y(t) \rVert \le r$，从而 $\lVert R(y(t)) \rVert \le \varepsilon \lVert y(t) \rVert$。
> - 将 $y'(t) = Ay(t) + R(y(t))$ 视为以 $R(y(t))$ 为已知右端的非齐次系统，套用 Duhamel 公式（[[EDO-04-自治线性微分方程组与矩阵指数及渐近行为]] [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为#§2 自治线性系统求解与 Duhamel 常数变易公式|§2]]）：
> $$
> y(t) = e^{tA} y_0 + \int_0^t e^{(t-s)A} R\bigl(y(s)\bigr)\,ds, \qquad \forall t \in [0, T_1].
> $$
> 取范数并利用 $\lVert e^{(t-s)A} \rVert \le C e^{-\sigma(t-s)}$ 放缩：
> $$
> \lVert y(t) \rVert \le C e^{-\sigma t} \lVert y_0 \rVert + \int_0^t C e^{-\sigma(t-s)} \varepsilon \lVert y(s) \rVert\,ds.
> $$
> 两边同乘 $e^{\sigma t}$ 并令 $\psi(t) := e^{\sigma t}\lVert y(t) \rVert$，得
> $$
> \psi(t) \le C \lVert y_0 \rVert + C\varepsilon \int_0^t \psi(s)\,ds, \qquad \forall t \in [0, T_1].
> $$
> 应用 Gronwall 引理（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^lem-1-10|引理 1.10]]）：
> $$
> \psi(t) \le C \lVert y_0 \rVert e^{C\varepsilon t} \implies \lVert y(t) \rVert \le C \lVert y_0 \rVert e^{(C\varepsilon - \sigma)t} = C \lVert y_0 \rVert e^{-\sigma' t}, \qquad \forall t \in [0, T_1].
> $$
> 在 $t = T_1$ 处代入得 $r = \lVert y(T_1) \rVert \le C \lVert y_0 \rVert e^{-\sigma' T_1} < C \frac{r}{2C} = \frac{r}{2}$，矛盾！
> - 因此引导时间断言成立：解永远滞留在紧集 $\overline{B}(x^*, r) \subset \Omega$ 内，故 $T_+ = +\infty$，且上述 Gronwall 不等式对**一切 $t \ge 0$** 成立，即 $\lVert y(t) \rVert \le C e^{-\sigma' t} \lVert y_0 \rVert$，得证局部指数渐近稳定！
>
> #### 证法 B：Lyapunov 矩阵方程 $A^\top P + PA = -I_n$ 与二次型构造法
> 当 $\forall \lambda \in \operatorname{Sp}_{\mathbb{C}}(A),\; \operatorname{Re}(\lambda) < 0$ 时，因 $\lVert e^{sA} \rVert \le C e^{-\sigma s}$，无穷反常积分
> $$
> P := \int_0^{+\infty} \bigl(e^{sA}\bigr)^\top e^{sA}\,ds \in \mathcal{M}_n(\mathbb{R})
> $$
> 绝对收敛。显然 $P^\top = P$ 对称，且对一切 $y \neq 0$ 有 $\langle y, P y \rangle = \int_0^{+\infty} \lVert e^{sA} y \rVert_2^2\,ds > 0$（正定对称阵），从而在 $\mathbb{R}^n$ 上定义等价的适配欧氏二次型 $V(y) := \langle y, Py \rangle = \lVert y \rVert_P^2$（存在 $0 < c_1 \le c_2$ 使 $c_1 \lVert y \rVert_2^2 \le V(y) \le c_2 \lVert y \rVert_2^2$）。
> 验证矩阵恒等式：
> $$
> A^\top P + P A = \int_0^{+\infty} \bigl(A^\top e^{sA^\top} e^{sA} + e^{sA^\top} e^{sA} A\bigr)\,ds = \int_0^{+\infty} \frac{d}{ds}\bigl(e^{sA^\top} e^{sA}\bigr)\,ds = \Bigl[e^{sA^\top} e^{sA}\Bigr]_0^{+\infty} = -I_n!
> $$
> 现在直接沿着非线性系统 $y' = Ay + R(y)$ 对 $V(y(t))$ 求导：
> $$
> \frac{d}{dt} V\bigl(y(t)\bigr) = \langle y', Py \rangle + \langle y, Py' \rangle = \langle y, (A^\top P + PA)y \rangle + 2\langle Py, R(y) \rangle = -\lVert y \rVert_2^2 + 2\langle Py, R(y) \rangle.
> $$
> 取 $r > 0$ 使 $\lVert y \rVert_2 \le r \implies \lVert R(y) \rVert_2 \le \frac{1}{4\lVert P \rVert_2}\lVert y \rVert_2$，则由 Cauchy–Schwarz 不等式，
> $$
> \frac{d}{dt} V(y(t)) \le -\lVert y \rVert_2^2 + \frac{1}{2}\lVert y \rVert_2^2 = -\frac{1}{2}\lVert y \rVert_2^2 \le -\frac{1}{2c_2} V(y(t))!
> $$
> 对一阶微分不等式 $\frac{d}{dt}(e^{\frac{t}{2c_2}} V(y(t))) \le 0$ 积分即得 $V(y(t)) \le e^{-\frac{t}{2c_2}} V(y_0)$，立证指数衰减！（同时可见，任意 Hurwitz 线性系统自带显式二次 Lyapunov 函数！）
>
> ---
> ### 二、证明不稳定部分（$\exists \lambda_0 \in \operatorname{Sp}_{\mathbb{C}}(A),\; \operatorname{Re}(\lambda_0) > 0$）
> **步骤 1：实不变子空间正/非正谱分解**。按复特征值实部符号将实空间直和分解为 $\mathbb{R}^n = E_+ \oplus E_-$，其中 $\sigma(A|_{E_+}) \subset \{\operatorname{Re}\lambda > \alpha_0\}$（由假设 $E_+ \neq \{0\}$，可取 $\alpha_0 > 0$ 为最小正实部的一半，或者直接做谱移 $\alpha_0 > 0$ 把 $E_+$ 与 $E_-$ 严格分离：取正数 $\beta > 0$ 避开所有特征值实部且使 $\beta < \min\{\operatorname{Re}\lambda \mid \operatorname{Re}\lambda > 0\}$，令 $E_+$ 为所有 $\operatorname{Re}\lambda > \beta$ 的实根子空间直和，$E_-$ 为所有 $\operatorname{Re}\lambda < \beta$ 的实根子空间直和！）。
> **步骤 2：构造“半正定减半负定”排斥二次函数（双侧 Lyapunov 矩阵方程）**。
> 考察矩阵 $A_+ := A|_{E_+} - \beta I_{E_+}$（特征值实部全部严格大于 $0$，即 $-A_+$ 是 Hurwitz 矩阵！）与 $A_- := A|_{E_-} - \beta I_{E_-}$（特征值实部全部严格小于 $0$，即 $A_-$ 是 Hurwitz 矩阵！）。
> 仿照证法 B，分别对 $-A_+$ 和 $A_-$ 解 Lyapunov 矩阵方程，得到两个对称正定二次型 $Q_+(y_+)$ 和 $Q_-(y_-)$ 满足：
> $$
> \langle \nabla Q_+(y_+),\, A_+ y_+ \rangle = +\lVert y_+ \rVert_2^2, \qquad \langle \nabla Q_-(y_-),\, A_- y_- \rangle = -\lVert y_- \rVert_2^2.
> $$
> 因为 $A y_+ = A_+ y_+ + \beta y_+$ 且 $A y_- = A_- y_- + \beta y_-$，令 $W(y) := Q_+(y_+) - Q_-(y_-)$（将 $y = y_+ + y_-$ 按投影分解），直接算出 $W$ 沿线性部分 $Ay$ 的导数为：
> $$
> \langle \nabla W(y), Ay \rangle = 2\beta W(y) + \lVert y_+ \rVert_2^2 + \lVert y_- \rVert_2^2 \ge 2\beta W(y) + \frac{1}{2}\lVert y \rVert_2^2!
> $$
> 加上高阶小项 $R(y) = o(\lVert y \rVert_2)$，存在 $r > 0$ 使当 $\lVert y \rVert_2 \le r$ 时 $\lvert \langle \nabla W(y), R(y) \rangle \rvert \le \frac{1}{4}\lVert y \rVert_2^2$，从而
> $$
> \frac{d}{dt} W\bigl(y(t)\bigr) \ge 2\beta W\bigl(y(t)\bigr) + \frac{1}{4}\lVert y(t) \rVert_2^2 \ge 2\beta W\bigl(y(t)\bigr).
> $$
> **步骤 3：导出逃逸矛盾**。取 $\varepsilon_0 = r$。对任意 $\delta \in \,]0, r[$，选取纯在 $E_+$ 方向上的极小非零初值 $y_0 = y_{0,+} \in E_+ \setminus \{0\}$ 且 $\lVert y_0 \rVert_2 < \delta$。此时 $y_{0,-} = 0$，故 $W(y_0) = Q_+(y_{0,+}) > 0$！
> 只要轨线还留在 $\overline{B}(0, r)$ 内，就有 $\frac{d}{dt}(e^{-2\beta t} W(y(t))) \ge 0$，从而
> $$
> W\bigl(y(t)\bigr) \ge e^{2\beta t} W(y_0) \xrightarrow{t \to +\infty} +\infty!
> $$
> 但连续函数 $W$ 在紧集 $\overline{B}(0, r)$ 上有界！这就迫使轨线 $y(t)$ **绝不能永远留在 $\overline{B}(0, r)$ 内**：要么在有限时间 $T_+ < +\infty$ 离开定义域，要么必存在有限时刻 $t_0 > 0$ 使 $\lVert y(t_0) \rVert_2 = r = \varepsilon_0$！由 [[#§1 平衡点稳定性严格定义体系与物理直觉|§1]] 不稳定定义，$x^*$ 必不稳定！

> [!quote] 高阶拓扑视角：Hartman–Grobman 局部拓扑共轭定理（L3 衔接）
> 如果不仅想问稳定性，还想问“双曲平衡点附近的相图整体长什么样”？**Hartman–Grobman 定理**给出了惊人的回答：
> 设 $f \in C^1(\Omega, \mathbb{R}^n)$ 且 $x^*$ 为**双曲平衡点**（即 $\forall \lambda \in \operatorname{Sp}_{\mathbb{C}}(Df(x^*)),\; \operatorname{Re}(\lambda) \neq 0$）。那么存在 $x^*$ 的某个开邻域 $U \subset \Omega$、$0$ 的某个开邻域 $V \subset \mathbb{R}^n$ 以及一个**同胚映射**（双连续双射，注意通常**只是 $C^0$ 同胚而不一定是 $C^1$ 微分同胚**！）$h : U \to V$（$h(x^*) = 0$），将非线性系统的局部流共轭为线性系统 $\dot{z} = Df(x^*) z$ 的流：
> $$
> h\bigl(\phi_t(x)\bigr) = \exp\bigl(t\, Df(x^*)\bigr)\, h(x), \qquad \forall x \in U,\; \forall t \text{ 使 } \phi_t(x) \in U.
> $$
> **重要补充（不区分结点与焦点的同胚本质）**：在拓扑同胚 $C^0$ 意义下，稳定结点与稳定焦点其实是拓扑等价的；**非双曲**平衡点（有 $\operatorname{Re}\lambda = 0$）则完全不适用 Hartman–Grobman 定理，因为哪怕极小的高阶扰动都能撕碎其拓扑结构！

> [!warning] 非双曲平衡点（$\exists \lambda \in \operatorname{Sp}_{\mathbb{C}}(Df(x^*)),\; \operatorname{Re}(\lambda) = 0$）线性化失效反例集
> 当 $Df(x^*)$ 出现**零特征值或纯虚特征值**时，切线性矩阵“什么也决定不了”（只要加上不同的高阶非线性项，稳定性可以任意变成渐近稳定、Lyapunov 稳定或不稳定！）。以下是考试必背的两组标杆反例：
>
> **反例组 A（一维零特征值 $f'(0) = 0$ 的三种命运）**：
> 以下三个方程在 $x^* = 0$ 处的线性化矩阵**全都是 $[0]$**，但真实行为截然不同：
> 1. $x' = -x^3$：显式解 $x(t) = \operatorname{sgn}(x_0)\frac{1}{\sqrt{x_0^{-2} + 2t}}$，全实轴 $\mathbb{R}$ 上**全局渐近稳定**，但注意它只是 $O(t^{-1/2})$ **代数衰减**，而**不是指数稳定**！
> 2. $x' = +x^3$：显式解 $x(t) = \operatorname{sgn}(x_0)\frac{1}{\sqrt{x_0^{-2} - 2t}}$，不仅**不稳定**，而且所有非零初值都在有限时间 $T_+(x_0) = \frac{1}{2x_0^2} < +\infty$ 处**爆破**！
> 3. $x' = 0$：每个初值都静止不动，**Lyapunov 稳定但非渐近稳定**。
>
> **反例组 B（二维线性中心加三阶阻尼/反阻尼项变焦点）**：
> 考察实参数 $\sigma \in \{-1, 0, +1\}$ 的平面系统：
> $$
> \begin{cases} x' = -y + \sigma x(x^2 + y^2), \\ y' = x + \sigma y(x^2 + y^2). \end{cases}
> $$
> 在原点 $(0, 0)$ 处，无论 $\sigma$ 取什么值，线性化 Jacobi 矩阵永远是 $Df(0,0) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$，特征值永远是纯虚数 $\pm i$（线性中心，非双曲！）。
> 但考察平方半径 $r^2 = x^2 + y^2$ 的导数：
> $$
> \frac{d}{dt}(x^2 + y^2) = 2(x x' + y y') = 2\sigma (x^2 + y^2)^2 \implies r' = \sigma r^3.
> $$
> - 当 $\sigma = -1$ 时，$r' = -r^3 \implies$ 原点变为**全局渐近稳定焦点**（虽然以 $O(t^{-1/2})$ 慢速螺线旋入）；
> - 当 $\sigma = +1$ 时，$r' = +r^3 \implies$ 原点变为**不稳定焦点**（且有限时间逃至无穷）；
> - 当 $\sigma = 0$ 时，$r' = 0 \implies$ 原点才是真正的**中心**（Lyapunov 稳定）。
> 这说明：**二维线性化得出“中心（$\pm i\beta$）”时，原非线性系统绝不能直接判定为稳定中心！** 必须借助对称性（时间可逆性）、首次积分或 Lyapunov 函数进一步判定。

---

## §4 Lyapunov 函数直接法（第二方法：Fonctions de Lyapunov, LaSalle et Chetaev）

当平衡点**非双曲**（例如特征值含 $0$ 或 $\pm i\omega$），或者当我们不想仅知道“极其局部”，而是想明确划定出**吸引域的大小**甚至证明**全局渐近稳定**时，我们需要绕开解方程和线性化，直接用能量标尺（Lyapunov 函数）把稳定性的几何实质“称重”出来！

### 4.1 Lyapunov 函数与轨道导数的严格定义

> [!info] 中法双语严格定义：正定函数、轨道导数与 Lyapunov 函数
> 设 $U \subset \Omega$ 为平衡点 $x^*$ 的一个开邻域，$V \in C^1(U, \mathbb{R})$。
> 1. **正定性（Définie positive）**：称 $V$ 在 $x^*$ 处（关于 $x^*$）是**正定的**，如果
> $$
> V(x^*) = 0, \qquad \text{且}\quad \forall x \in U \setminus \{x^*\},\; V(x) > 0.
> $$
> 2. **沿向量场的轨道导数（Dérivée orbitale / dérivée le long des trajectoires）**：定义连续函数 $L_f V : U \to \mathbb{R}$ 为：
> $$
> L_f V(x) := DV(x)\bigl(f(x)\bigr) = \bigl\langle \nabla V(x),\, f(x) \bigr\rangle = \sum_{i=1}^n \frac{\partial V}{\partial x_i}(x) f_i(x).
> $$
> 链式法则保证：对任何停留在 $U$ 内的解 $x(t)$，都有 $\frac{d}{dt} V(x(t)) = (L_f V)(x(t))$。
> 3. **广义与严格 Lyapunov 函数**：
> - 若 $V$ 在 $x^*$ 处正定且 $\forall x \in U,\; L_f V(x) \le 0$，称 $V$ 为系统在 $x^*$ 处的**（弱/广义）Lyapunov 函数（fonction de Lyapunov large）**；
> - 若 $V$ 在 $x^*$ 处正定且 $\forall x \in U \setminus \{x^*\},\; L_f V(x) < 0$，称 $V$ 为**严格 Lyapunov 函数（fonction de Lyapunov stricte）**。

### 4.2 Lyapunov 稳定、渐近稳定、LaSalle 不变性原理与 Chetaev 不稳定定理

> [!important] 核心定理组：Lyapunov 第二方法（直接法）四大支柱定理
> 设 $f : \Omega \to \mathbb{R}^n$ 局部 Lipschitz 连续（或 $C^1$），$x^* \in \Omega$ 为平衡点（$f(x^*) = 0$），$U \subset \Omega$ 为 $x^*$ 的开邻域，$V \in C^1(U, \mathbb{R})$ 在 $x^*$ 处正定。
>
> 1. **Lyapunov 稳定定理**：若 $\forall x \in U,\; L_f V(x) \le 0$，则 $x^*$ 是 **Lyapunov 稳定**的。
> 2. **Lyapunov 渐近稳定定理**：若 $\forall x \in U \setminus \{x^*\},\; L_f V(x) < 0$（严格 Lyapunov 函数），则 $x^*$ 是**局部渐近稳定**的。
> 3. **全局渐近稳定定理（径向无界条件 / Barbashin–Krasovskii）**：若 $U = \Omega = \mathbb{R}^n$，$V \in C^1(\mathbb{R}^n, \mathbb{R})$ 在 $x^*$ 处正定且严格满足 $L_f V(x) < 0$（$\forall x \neq x^*$），**外加径向无界条件（coercivité / radialement non bornée）**：
> $$
> \lim_{\lVert x \rVert \to +\infty} V(x) = +\infty,
> $$
> 则 $x^*$ 是**全局渐近稳定**的（全空间 $\mathbb{R}^n$ 上所有解均存在到 $+\infty$ 且收敛至 $x^*$）。
> 4. **LaSalle 不变性原理（Principe d'invariance de LaSalle，处理 $L_f V \le 0$ 半负定绝招）**：设 $K \subset U$ 是**紧集**且为流的正不变集（如满足 $\{x \in U \mid V(x) \le c\}$ 的一个紧连通分支），且 $L_f V(x) \le 0$ 在 $K$ 上成立。记集合 $Z := \{x \in K \mid L_f V(x) = 0\}$，令 $M$ 为包含在 $Z$ 内的**最大不变子集**（即所有完全滞留在 $Z$ 内的整条轨线的并集）。则从 $K$ 内任一点出发的解均满足 $T_+ = +\infty$ 且当 $t \to +\infty$ 时 $\operatorname{dist}(\phi_t(x_0), M) \to 0$。特别地，**如果 $M = \{x^*\}$（即没有任何整条非平凡轨线能一直躺在 $\{L_f V = 0\}$ 中），则 $x^*$ 仍渐近稳定，且 $K$ 全包含在吸引域内！**
> 5. **Chetaev 不稳定定理**：设 $\mathcal{W} \subset U$ 是一个开区域，满足 $x^* \in \overline{\mathcal{W}}$（即 $x^*$ 是 $\mathcal{W}$ 的边界极限点），且存在 $V \in C^1(U, \mathbb{R})$ 与 $r > 0$ 使在 $\mathcal{W}_r := \mathcal{W} \cap B(x^*, r)$ 上同时满足：
> - (a) $\forall x \in \mathcal{W}_r,\; V(x) > 0$ 且 $L_f V(x) > 0$；
> - (b) $\forall x \in (\partial \mathcal{W}) \cap B(x^*, r),\; V(x) = 0$（特别地 $V(x^*) = 0$）。
> 则平衡点 $x^*$ 在原系统中**不稳定**！

> [!note]- 完整严格证明：Lyapunov 稳定定理、渐近稳定反证法与 Chetaev 定理
> ### 证明一：Lyapunov 稳定定理（紧球面最小值与出紧引理）
> 给定任意 $\varepsilon > 0$。缩小 $\varepsilon$（不妨替换 $\varepsilon$ 为 $\min(\varepsilon, \varepsilon_1)$）使得闭球 $\overline{B}(x^*, \varepsilon) \subset U$。
> 记球面 $S_\varepsilon := \{x \in \mathbb{R}^n \mid \lVert x - x^* \rVert = \varepsilon\}$。由于 $S_\varepsilon$ 是有限维空间中的有界闭集，故为**紧集**。又因为 $x^* \notin S_\varepsilon$ 且 $V$ 在 $U \setminus \{x^*\}$ 上严格正定，连续函数 $V$ 在紧集 $S_\varepsilon$ 上必取到严格正的最小值：
> $$
> m := \min_{x \in S_\varepsilon} V(x) > 0.
> $$
> 由于 $V$ 在 $x^*$ 处连续且 $V(x^*) = 0 < m$，存在 $\delta \in \,]0, \varepsilon[$ 使得
> $$
> \forall x_0 \in B(x^*, \delta), \qquad V(x_0) < m.
> $$
> 现任取 $x_0 \in B(x^*, \delta)$，设 $x(t) = \phi_t(x_0)$ 为其最大解。我们断定：对所有 $t \in [0, T_+(x_0)[$，恒有 $\lVert x(t) - x^* \rVert < \varepsilon$。
> *反证*：若不然，存在 $t_1 \in \,]0, T_+(x_0)[$ 使得 $\lVert x(t_1) - x^* \rVert \ge \varepsilon$。由中值定理（连续函数 $t \mapsto \lVert x(t) - x^* \rVert$ 在 $0$ 处 $< \delta < \varepsilon$），必存在最小穿出时刻 $t^* \in \,]0, t_1]$ 使 $\lVert x(t^*) - x^* \rVert = \varepsilon$（即 $x(t^*) \in S_\varepsilon$）且对一切 $t \in [0, t^*]$ 有 $x(t) \in \overline{B}(x^*, \varepsilon) \subset U$。
> 因为在 $[0, t^*]$ 上 $\frac{d}{dt} V(x(t)) = L_f V(x(t)) \le 0$，函数 $t \mapsto V(x(t))$ 单调非增，故得矛盾：
> $$
> m \le V\bigl(x(t^*)\bigr) \le V(x_0) < m!
> $$
> 于是解曲线 $x([0, T_+(x_0)[)$ 始终落在紧集 $\overline{B}(x^*, \varepsilon) \subset \Omega$ 内。由出紧引理推论（[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性#^cor-1-8|Corollary 1.8]]）立得 **$T_+(x_0) = +\infty$** 且 $\forall t \ge 0,\; \lVert \phi_t(x_0) - x^* \rVert < \varepsilon$，即 $x^*$ Lyapunov 稳定！
>
> ---
> ### 证明二：Lyapunov 渐近稳定定理（紧环域上的严格反证法）
> 因为 $L_f V < 0 \implies L_f V \le 0$，由证明一已经获得 $x^*$ 的 **Lyapunov 稳定性**：固定 $r > 0$ 使 $\overline{B}(x^*, r) \subset U$，必存在 $\delta > 0$ 使任何从 $x_0 \in B(x^*, \delta)$ 出发的解都满足 $T_+(x_0) = +\infty$ 且 $\forall t \ge 0,\; x(t) \in B(x^*, r)$。
> 下面证明吸引性：$\lim_{t \to +\infty} x(t) = x^*$。
> 因为 $V(x(t))$ 在 $[0, +\infty[$ 上单调递减且有下界 $0$，单调有界原理保证极限存在：
> $$
> \ell := \lim_{t \to +\infty} V\bigl(x(t)\bigr) \ge 0.
> $$
> **第一步：反证 $\ell = 0$**。假设 $\ell > 0$。因为 $V$ 在 $x^*$ 处连续且 $V(x^*) = 0$，存在 $\rho \in \,]0, r[$ 使得 $\forall x \in B(x^*, \rho),\; V(x) < \ell$。
> 但对一切 $t \ge 0$ 均有 $V(x(t)) \ge \ell$，这意味着轨线 $x(t)$ **绝不可能进入 $B(x^*, \rho)$**！再结合 $x(t) \in \overline{B}(x^*, r)$，整条正向轨线必永远被困在**紧闭环域（couronne compacte）**内：
> $$
> x(t) \in K_{\rho, r} := \bigl\{x \in \mathbb{R}^n \;\big|\; \rho \le \lVert x - x^* \rVert \le r\bigr\}, \qquad \forall t \ge 0.
> $$
> 因为 $x^* \notin K_{\rho, r}$，而连续函数 $L_f V$ 在 $U \setminus \{x^*\}$ 上严格为负，故它在紧集 $K_{\rho, r}$ 上必取到严格负的最大值：
> $$
> -\alpha := \max_{x \in K_{\rho, r}} L_f V(x) < 0 \qquad (\alpha > 0).
> $$
> 对 $\frac{d}{dt} V(x(t)) = L_f V(x(t)) \le -\alpha$ 从 $0$ 到 $t$ 积分：
> $$
> V\bigl(x(t)\bigr) \le V(x_0) - \alpha t \xrightarrow{t \to +\infty} -\infty,
> $$
> 这与 $V(x(t)) \ge \ell > 0$ 严重矛盾！因此必有 $\ell = \lim_{t \to +\infty} V(x(t)) = 0$。
>
> **第二步：由 $V(x(t)) \to 0$ 推出 $x(t) \to x^*$**。任取 $\eta \in \,]0, r[$。同样考察紧环域 $K_{\eta, r} = \{\eta \le \lVert x - x^* \rVert \le r\}$，正定函数 $V$ 在紧集 $K_{\eta, r}$ 上取到严格正的最小值 $\mu_\eta := \min_{K_{\eta, r}} V > 0$。因为 $\lim_{t \to +\infty} V(x(t)) = 0$，存在时刻 $T_\eta > 0$ 使对一切 $t \ge T_\eta$ 有 $V(x(t)) < \mu_\eta$。由于已经知道 $x(t) \in B(x^*, r)$，故 $x(t)$ 不能落在 $K_{\eta, r}$ 内，只能迫使 $\lVert x(t) - x^* \rVert < \eta$（$\forall t \ge T_\eta$）！由 $\eta$ 的任意性即证 $\lim_{t \to +\infty} x(t) = x^*$。
>
> *(注：全局情形的径向无界条件 $\lim_{\lVert x \rVert \to +\infty} V(x) = +\infty$ 保证对任意 $x_0 \in \mathbb{R}^n$，集合 $\{x \in \mathbb{R}^n \mid V(x) \le V(x_0)\}$ 有界闭从而是正不变紧集，故解全在紧集内存在到 $+\infty$ 且上面紧环域论证对任意 $r$ 都成立，即全空间收敛至 $x^*$！如果没有径向无界条件，$V$ 在无穷远可能有界导致轨迹沿着渐近线逃至无穷而使局部结论无法全局化。)*
>
> ---
> ### 证明三：Chetaev 不稳定定理
> 取定阈值 $\varepsilon_0 := r / 2 > 0$，使 $\overline{B}(x^*, \varepsilon_0) \subset U \cap B(x^*, r)$。
> 任取 $\delta \in \,]0, \varepsilon_0[$。因为 $x^* \in \overline{\mathcal{W}}$，在 $B(x^*, \delta)$ 内必能找到一点 $x_0 \in \mathcal{W} \cap B(x^*, \delta)$。由假设 (a) 知 $v_0 := V(x_0) > 0$。
> *反证*：假若从 $x_0$ 出发的解 $x(t) = \phi_t(x_0)$ 一直停留在 $\overline{B}(x^*, \varepsilon_0)$ 内且 $T_+(x_0) = +\infty$。只要 $x(t)$ 在 $\mathcal{W} \cap \overline{B}(x^*, \varepsilon_0)$ 内，就有 $L_f V(x(t)) > 0 \implies V(x(t))$ 严格递增，故 $V(x(t)) \ge v_0 > 0$。
> 但根据条件 (b)，在边界 $(\partial \mathcal{W}) \cap \overline{B}(x^*, \varepsilon_0)$ 上恒有 $V = 0 < v_0$！因此连续曲线 $x(t)$ **永远不可能触及或穿过 $\partial \mathcal{W}$**，从而一直留在紧集
> $$
> K := \bigl\{x \in \overline{\mathcal{W}} \cap \overline{B}(x^*, \varepsilon_0) \;\big|\; V(x) \ge v_0\bigr\} \subset \mathcal{W} \cap B(x^*, r)
> $$
> 内部！而连续函数 $L_f V$ 在紧集 $K$ 上处处严格为正，必有严格正的最小值 $\beta := \min_K L_f V > 0$。积分即得 $V(x(t)) \ge v_0 + \beta t \to +\infty$，与连续函数 $V$ 在紧集 $K$ 上有界矛盾！故 $x(t)$ 必先离开 $\overline{B}(x^*, \varepsilon_0)$，证得 $x^*$ 不稳定。

---

## §5 三大经典实战模型与例题完整精讲

> [!example] 实战一（无阻尼与有阻尼非线性单摆：线性化、能量法、LaSalle 原理与交叉项修正严格 Lyapunov 函数）
> 考察摆长为 $l$、重力和线阻尼作用下的非线性单摆方程（记 $\omega_0^2 = g/l > 0$，阻尼系数 $\gamma \ge 0$）：
> $$
> \theta''(t) + \gamma \theta'(t) + \omega_0^2 \sin\theta(t) = 0.
> $$
> 令状态向量 $x = (x_1, x_2)^\top = (\theta, \theta')^\top \in \mathbb{R}^2$，系统化为 $x_1' = x_2,\; x_2' = -\gamma x_2 - \omega_0^2 \sin x_1$。
> 1. 求出所有平衡点；说明为何**倒立平衡点** $( (2m+1)\pi, 0)$（$m \in \mathbb{Z}$）总是双曲不稳定的，而**下垂平衡点** $(2m\pi, 0)$ 在无阻尼 $\gamma = 0$ 时是非双曲的；
> 2. 在 $\gamma = 0$（无阻尼）时，用机械能证明 $(0, 0)$ 是 **Lyapunov 稳定**的（但非渐近稳定）；
> 3. 在 $\gamma > 0$（有阻尼）时，机械能的轨道导数仅为半负定 $L_f V = -\gamma x_2^2 \le 0$，无法直接套用严格 Lyapunov 定理！试用**法 A（LaSalle 不变性原理）**与**法 B（构造交叉项修正的严格 Lyapunov 函数）**两种方式完整证明 $(0, 0)$ **局部渐近稳定**，并用法 A 刻画明确的子水平集吸引域！

> [!question]- 完整解答（包含双证法与严格消元代数细节）
> **1. 平衡点与线性化判定**：
> 令 $f(x_1, x_2) = (x_2,\; -\gamma x_2 - \omega_0^2 \sin x_1)^\top = 0$，得平衡点为 $(k\pi, 0)$（$k \in \mathbb{Z}$）。计算 Jacobian 矩阵：
> $$
> Df(x_1, x_2) = \begin{pmatrix} 0 & 1 \\ -\omega_0^2 \cos x_1 & -\gamma \end{pmatrix}.
> $$
> - **倒立点 $x_1 = (2m+1)\pi,\; x_2 = 0$**：$\cos((2m+1)\pi) = -1$，故 $Df = \begin{pmatrix} 0 & 1 \\ \omega_0^2 & -\gamma \end{pmatrix}$，$\det = -\omega_0^2 < 0$，特征值 $\lambda_{1,2} = \frac{-\gamma \pm \sqrt{\gamma^2 + 4\omega_0^2}}{2}$ 一正一负。因此它是**双曲鞍点，必不稳定**（不论 $\gamma \ge 0$ 为何值）。
> - **下垂点 $x_1 = 2m\pi,\; x_2 = 0$**：$\cos(2m\pi) = 1$，$Df(0,0) = \begin{pmatrix} 0 & 1 \\ -\omega_0^2 & -\gamma \end{pmatrix}$，特征方程 $\lambda^2 + \gamma\lambda + \omega_0^2 = 0$。
>   - 当 $\gamma > 0$ 时，由 $\operatorname{tr} = -\gamma < 0$ 且 $\det = \omega_0^2 > 0$ 知两根实部严格负（Hurwitz），线性化定理其实已直接保证 $(0,0)$ **局部指数渐近稳定**！但为了确定真实的**非无穷小吸引域**（单摆到底摆到多大角度才会倒过去？）并掌握能量法构造技巧，仍需构造 Lyapunov 函数。
>   - 当 $\gamma = 0$ 时，特征值为纯虚根 $\pm i\omega_0$，**非双曲**，线性化完全失效！
>
> **2. 无阻尼情形（$\gamma = 0$）的 Lyapunov 稳定证明**：
> 选取无量纲化机械能（势能零点平移至 $(0,0)$）：
> $$
> V(x_1, x_2) := \frac{1}{2}x_2^2 + \omega_0^2(1 - \cos x_1).
> $$
> 取开邻域 $U = \,]-\pi, \pi[ \times \mathbb{R}$。因为 $1 - \cos x_1 = 2\sin^2(x_1/2) > 0$ 在 $]-\pi, \pi[ \setminus \{0\}$ 上严格成立，故 $V(0,0) = 0$ 且在 $U \setminus \{(0,0)\}$ 上严格大于 $0$（正定）。计算轨道导数：
> $$
> L_f V(x_1, x_2) = \omega_0^2(\sin x_1) x_2 + x_2(-\omega_0^2 \sin x_1) \equiv 0 \le 0.
> $$
> 由 Lyapunov 稳定定理，$(0,0)$ 是 **Lyapunov 稳定**的！同时由于机械能 $V$ 沿着任何非零轨线保持为正常数 $V(x_0) > 0$，解绝不可能趋于 $(0,0)$（否则能量须趋于 $0$），故非渐近稳定（实际上是真实中心）。
>
> **3. 有阻尼情形（$\gamma > 0$）证明渐近稳定与吸引域的双解法**：
> 此时沿系统求轨道导数得到：
> $$
> L_f V(x_1, x_2) = -\gamma x_2^2 \le 0.
> $$
> 注意它在整个 $x_1$ 轴（即 $x_2 = 0$ 的静止瞬间时刻）上都等于零，故 $V$ 不是严格 Lyapunov 函数！
>
> **法 A：LaSalle 不变性原理 + 显式吸引域刻画**。
> 取任意能量阈值 $c \in \,]0, 2\omega_0^2[$（$2\omega_0^2$ 正是倒立点 $(\pm\pi, 0)$ 的势能高度！），考察连通子水平集：
> $$
> K_c := \bigl\{(x_1, x_2) \in [-\pi, \pi] \times \mathbb{R} \;\big|\; V(x_1, x_2) \le c\bigr\}.
> $$
> 因为 $V(\pm\pi, x_2) = \frac{1}{2}x_2^2 + 2\omega_0^2 \ge 2\omega_0^2 > c$，故 $K_c$ 与直线 $x_1 = \pm\pi$ 严格脱开，严格落在 $U = \,]-\pi, \pi[ \times \mathbb{R}$ 内部，且由 $\frac{1}{2}x_2^2 \le c$ 知 $K_c$ 有界闭，从而是**正不变紧集**（因为 $L_f V \le 0$ 蕴含 $V$ 不增）。
> 令 $Z = \{(x_1, x_2) \in K_c \mid L_f V = 0\} = \{(x_1, x_2) \in K_c \mid x_2 = 0\}$。若某条整条轨线 $(x_1(t), x_2(t))$ 始终落在 $Z$ 中，则必有 $x_2(t) \equiv 0 \implies x_2'(t) \equiv 0$。代入第二个方程得：
> $$
> 0 = x_2'(t) = -\gamma \cdot 0 - \omega_0^2 \sin x_1(t) \implies \sin x_1(t) \equiv 0.
> $$
> 在 $]-\pi, \pi[$ 内 $\sin x_1 = 0$ 只有唯一解 $x_1 = 0$！因此包含在 $Z$ 内的最大不变子集仅为单点 $M = \{(0, 0)\}$。由 **LaSalle 不变性原理**，$(0,0)$ 渐近稳定，且整个开放能量盆地
> $$
> \mathcal{U}_{\mathrm{est}} = \bigcup_{0 < c < 2\omega_0^2} K_c = \bigl\{(x_1, x_2) \in \,]-\pi, \pi[ \times \mathbb{R} \;\big|\; \tfrac{1}{2}x_2^2 + \omega_0^2(1 - \cos x_1) < 2\omega_0^2\bigr\}
> $$
> 全部包含在 $(0,0)$ 的吸引域内！（物理含义极美：只要总能量低于翻过顶点的势垒 $2\omega_0^2$，不管摆角多大幅度，有阻尼单摆最终一定停回竖直下垂！）
>
> **法 B：构造交叉项修正严格 Lyapunov 函数 $\widetilde{V}$**。
> 为什么 $L_f V$ 缺少 $-x_1^2$ 项？因为 $V$ 里没有交叉项 $x_1 x_2$！取小参数 $\varepsilon \in \,]0, \gamma[$，构造：
> $$
> \widetilde{V}(x_1, x_2) := \frac{1}{2}x_2^2 + \varepsilon x_1 x_2 + \frac{1}{2}\varepsilon \gamma x_1^2 + \omega_0^2(1 - \cos x_1).
> $$
> 1. **正定性检验**：把前三项配完全平方得
> $$
> \widetilde{V}(x_1, x_2) = \frac{1}{2}(x_2 + \varepsilon x_1)^2 + \frac{1}{2}\varepsilon(\gamma - \varepsilon)x_1^2 + \omega_0^2(1 - \cos x_1).
> $$
> 因为 $0 < \varepsilon < \gamma$，每一项均非负，且 $\widetilde{V}(x_1, x_2) = 0 \iff x_1 = 0$ 且 $x_2 + \varepsilon x_1 = 0 \iff (x_1, x_2) = (0,0)$！故 $\widetilde{V}$ 在 $U = \,]-\pi, \pi[\times\mathbb{R}$ 上**严格正定**！
> 2. **轨道导数严格负定检验**：求偏导后乘向量场：
> $$
> L_f \widetilde{V}(x_1, x_2) = (\varepsilon x_2 + \varepsilon\gamma x_1 + \omega_0^2\sin x_1) x_2 + (x_2 + \varepsilon x_1)(-\gamma x_2 - \omega_0^2 \sin x_1).
> $$
> 展开后神奇地发生双重抵消（$+\varepsilon\gamma x_1 x_2$ 消去 $-\varepsilon\gamma x_1 x_2$，$+\omega_0^2 x_2\sin x_1$ 消去 $-\omega_0^2 x_2\sin x_1$），只剩下：
> $$
> L_f \widetilde{V}(x_1, x_2) = -(\gamma - \varepsilon)x_2^2 - \varepsilon \omega_0^2 x_1 \sin x_1.
> $$
> 因为 $\gamma - \varepsilon > 0$，且在 $x_1 \in \,]-\pi, \pi[ \setminus \{0\}$ 上恒有 $x_1 \sin x_1 > 0$，故对一切 $(x_1, x_2) \in U \setminus \{(0,0)\}$ 严格成立 $L_f \widetilde{V}(x_1, x_2) < 0$！直接套用 **Lyapunov 渐近稳定定理**再次完美证毕！

> [!example] 实战二（Lotka–Volterra 捕食-被捕食模型：非双曲中心、Lyapunov 稳定、全球存在性与周期平均值定律）
> 考察生态学经典的 Lotka–Volterra 微分方程组（其中常数 $a, b, c, d > 0$）：
> $$
> \begin{cases} x'(t) = x(t)\bigl(a - b y(t)\bigr), \\ y'(t) = y(t)\bigl(-c + d x(t)\bigr), \end{cases}
> $$
> 在生物学正象限 $\Omega_+ := \,]0, +\infty[ \times \,]0, +\infty[$ 上研究（$x$ 为被捕食者数量，$y$ 为捕食者数量）。
> 1. 证明若初值 $(x_0, y_0) \in \Omega_+$，则最大解始终留在 $\Omega_+$ 内；求 $\overline{\Omega_+}$ 上的全部平衡点并用线性化判别 $(0,0)$，说明为何内部平衡点 $E^* = (x^*, y^*) := \left(\frac{c}{d}, \frac{a}{b}\right)$ 处**线性化无法判定真实稳定性**；
> 2. 借助严格凸辅助函数 $\varphi(u) := u - 1 - \ln u$（$u > 0$）构造 Lyapunov 函数（同时也是首次积分）$V(x, y)$，一次性严格证明：**$E^*$ 是 Lyapunov 稳定的**、**$\Omega_+$ 内一切最大解均全局存在（$T_\pm = \pm\infty$）**；
> 3. 说明为何所有从 $\Omega_+ \setminus \{E^*\}$ 出发的解都是**闭合周期轨**，并证明 **Volterra 周期平均值第一定律**：沿任一周期为 $T$ 的闭轨，捕食者与被捕食者的时间平均值恰好等于平衡点坐标 $\frac{1}{T}\int_0^T x(t)\,dt = x^*$ 与 $\frac{1}{T}\int_0^T y(t)\,dt = y^*$！

> [!question]- 完整解答
> **1. 正象限不变性与线性化失效分析**：
> - **正象限 $\Omega_+$ 的正负双向不变性**：观察方程本身，直线 $x = 0$（即 $y$ 轴，其上满足 $x' = 0,\; y' = -cy$）与直线 $y = 0$（即 $x$ 轴，其上满足 $x' = ax,\; y' = 0$）分别是系统的**不变轨线集合**。由 [[EDO-05-自治系统流与二维相图几何分析]] 中的异轨不相交原理（Cauchy–Lipschitz 唯一性），任何从 $x_0 > 0,\; y_0 > 0$ 出发的解绝不可能在正/负生命期内触及或穿过两条坐标轴，因此对一切 $t \in \,]T_-, T_+[$ 均有 $x(t) > 0,\; y(t) > 0$（也可直接将 $x'(t)/x(t) = a - by(t)$ 积分写成 $x(t) = x_0 \exp(\int_0^t (a-by(s))\,ds) > 0$）。
> - **平衡点与线性化**：在 $\overline{\Omega_+}$ 中令右端为零，只有两个平衡点：$O(0, 0)$ 与内部平衡点 $E^*\left(\frac{c}{d}, \frac{a}{b}\right)$。计算 Jacobi 矩阵：
> $$
> Df(x, y) = \begin{pmatrix} a - by & -bx \\ dy & -c + dx \end{pmatrix}.
> $$
> - 在 $O(0,0)$ 处：$Df(0,0) = \begin{pmatrix} a & 0 \\ 0 & -c \end{pmatrix}$，特征值 $a > 0,\; -c < 0$，故 $O$ 为**双曲鞍点，不稳定**。
> - 在 $E^*(c/d, a/b)$ 处：
> $$
> Df(E^*) = \begin{pmatrix} 0 & -\frac{bc}{d} \\ \frac{ad}{b} & 0 \end{pmatrix}, \qquad \chi(\lambda) = \lambda^2 + ac = 0 \implies \lambda = \pm i\sqrt{ac}.
> $$
> 特征值实部为零（**非双曲平衡点**），故线性化无法排除 $E^*$ 是高阶弱稳定或弱不稳定焦点的可能！
>
> **2. 对数凸 Lyapunov 函数与全局存在性**：
> 考察函数 $\varphi(u) := u - 1 - \ln u$（$u > 0$）。求导得 $\varphi'(u) = 1 - \frac{1}{u}$、$\varphi''(u) = \frac{1}{u^2} > 0$，故 $\varphi$ 在 $]0, +\infty[$ 上严格凸，在 $u = 1$ 处取到全局严格极小值 $\varphi(1) = 0$，且当 $u \to 0^+$ 或 $u \to +\infty$ 时均有 $\lim \varphi(u) = +\infty$。
> 据此在 $\Omega_+$ 上定义光滑函数：
> $$
> V(x, y) := c\,\varphi\!\left(\frac{x}{x^*}\right) + a\,\varphi\!\left(\frac{y}{y^*}\right) = c\left(\frac{dx}{c} - 1 - \ln\frac{dx}{c}\right) + a\left(\frac{by}{a} - 1 - \ln\frac{by}{a}\right).
> $$
> - **正定性与边界无穷大**：在 $\Omega_+$ 上恒有 $V(x, y) \ge 0$，且 $V(x, y) = 0 \iff x = x^*,\; y = y^*$（在 $E^*$ 处**严格正定**）。进一步地，对任意常数 $C \ge 0$，集合 $K_C := \{(x, y) \in \Omega_+ \mid V(x, y) \le C\}$ 因为 $\varphi(u) \to +\infty$（$u \to 0^+$ 或 $+\infty$），不仅在 $(+\infty)$ 方向有界，而且**与坐标轴 $x = 0, y = 0$ 也严格保持正距离**！因此 **$K_C$ 是开域 $\Omega_+$ 内的紧子集**！
> - **轨道导数为零**：注意到 $c/x^* = d,\; a/y^* = b$，计算得：
> $$
> L_f V(x, y) = c\left(\frac{1}{x^*} - \frac{1}{x}\right)x(a - by) + a\left(\frac{1}{y^*} - \frac{1}{y}\right)y(-c + dx) = (dx - c)(a - by) + (by - a)(dx - c) \equiv 0!
> $$
> - **一石二鸟的严格结论**：
>   1. 因为 $L_f V \equiv 0 \le 0$，$V$ 是弱 Lyapunov 函数，故内部平衡点 **$E^*$ 必 Lyapunov 稳定**（非渐近稳定，因非零初值有 $V \equiv V_0 > 0$）；
>   2. 对任意初值 $(x_0, y_0) \in \Omega_+$，记 $C_0 = V(x_0, y_0)$，则整个最大轨线无论正向还是负向都永远停留在 $\Omega_+$ 的紧子集 $K_{C_0}$ 中。由 [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性]] 出紧引理推论（双向应用），一切最大解均有 **$T_- = -\infty$ 且 $T_+ = +\infty$**！
>
> **3. 闭合周期轨与 Volterra 平均值第一定律**：
> - **为何必为闭轨**：由 $V$ 严格凸（Hessian 矩阵 $D^2 V(x,y) = \operatorname{diag}(c/x^2, a/y^2) \succ 0$）且当 $(x,y) \to \partial \Omega_+ \cup \{\infty\}$ 时 $V \to +\infty$，对于任意 $C > 0$，水平集 $V^{-1}(C) = \{(x, y) \in \Omega_+ \mid V(x, y) = C\}$ 是 $\Omega_+$ 内的一条**单连通光滑闭合卵形曲线**（因为每条从 $E^*$ 出发的射线与 $V^{-1}(C)$ 严格交于唯一一点），且由 $\nabla V(x, y) = (d - c/x,\; b - a/y)^\top \neq (0,0)$ 知该闭曲线上**没有任何平衡点**。一个紧连通的一维无边界流形（圆周 $\mathbb{S}^1$）上沿永不消失的切向量场运动，必在有限时间 $T > 0$ 内绕行一周回到起点（如直接沿相角 $\theta$ 积分 $\int_0^{2\pi} \frac{d\theta}{\theta'} < +\infty$ 即见），故每一条非常值轨线都是**严格周期闭轨**！
> - **证明 Volterra 周期平均值定律**：对闭轨 $(x(t), y(t))$（周期为 $T > 0$），在 $[0, T]$ 上把第一个方程除以 $x(t) > 0$ 并积分：
> $$
> \frac{1}{T}\int_0^T \bigl(a - b y(t)\bigr)\,dt = \frac{1}{T}\int_0^T \frac{x'(t)}{x(t)}\,dt = \frac{\ln x(T) - \ln x(0)}{T} = 0!
> $$
> 立即解得 $\frac{1}{T}\int_0^T y(t)\,dt = \frac{a}{b} = y^*$！同理将第二个方程除以 $y(t) > 0$ 从 $0$ 积分到 $T$ 得：
> $$
> \frac{1}{T}\int_0^T \bigl(-c + d x(t)\bigr)\,dt = \frac{\ln y(T) - \ln y(0)}{T} = 0 \implies \frac{1}{T}\int_0^T x(t)\,dt = \frac{c}{d} = x^*!
> $$
> （这就是著名的生态学启发：**如果在周期波动的渔场均匀撒网捕鱼——使 $a$ 减小、$c$ 增大——反而会导致被捕食的食用鱼平均数量 $x^* = c/d$ 升高、掠食性鲨鱼数量 $y^* = a/b$ 下降**！）

> [!example] 实战三（零线性化高阶系统对比：Chetaev 不稳定判定 vs Lyapunov 全局渐近稳定构造）
> 考察如下两个在原点 $(0, 0)$ 处线性化矩阵**均为零矩阵 $Df(0, 0) = 0_{2\times 2}$** 的非线性平面系统：
> $$
> (\text{S}_1)\;\begin{cases} x' = y^3 + x^5, \\ y' = x^3 + y^5, \end{cases} \qquad\qquad (\text{S}_2)\;\begin{cases} x' = -y^3 - x^5, \\ y' = x^3 - y^5. \end{cases}
> $$
> 1. 对系统 $(\text{S}_1)$，通过构造适当的 Chetaev 扇形区域与函数 $V_1(x, y)$，严格证明原点 $(0,0)$ **不稳定**；
> 2. 对系统 $(\text{S}_2)$，构造全局正定且径向无界的多项式 Lyapunov 函数 $V_2(x, y)$ 消去交叉高阶项，严格证明原点 $(0,0)$ **全局渐近稳定**。

> [!question]- 完整解答
> **1. 系统 $(\text{S}_1)$ 的 Chetaev 不稳定性证明**：
> 观察系统 $(\text{S}_1)$ 在第一象限的行为：当 $x > 0,\; y > 0$ 时，$x' > 0$ 且 $y' > 0$，轨迹同时向右上方冲！
> 选取 Chetaev 扇形开区域为第一象限：
> $$
> \mathcal{W} := \bigl\{(x, y) \in \mathbb{R}^2 \;\big|\; x > 0,\; y > 0\bigr\},
> $$
> 显然原点 $(0,0) \in \overline{\mathcal{W}}$。取测试函数 $V_1(x, y) := xy \in C^1(\mathbb{R}^2, \mathbb{R})$。验证 Chetaev 定理的三条条件（取任意 $r > 0$，例如 $r = 1$）：
> - 在区域内部 $\mathcal{W}_r = \mathcal{W} \cap B(0, r)$ 上：由于 $x > 0,\; y > 0$，显然恒有 $V_1(x, y) = xy > 0$；
> - 在区域边界 $(\partial \mathcal{W}) \cap B(0, r)$ 上（即 $x = 0, y \ge 0$ 或 $y = 0, x \ge 0$）：恒有 $V_1(x, y) = xy = 0$；
> - 计算轨道导数：
> $$
> L_f V_1(x, y) = y(y^3 + x^5) + x(x^3 + y^5) = x^4 + y^4 + x^5 y + x y^5.
> $$
> 在 $\mathcal{W}_r$ 上每一项都严格为正，故 $L_f V_1(x, y) \ge x^4 + y^4 > 0$！
> 完全满足 [[#§4 Lyapunov 函数直接法（第二方法：Fonctions de Lyapunov, LaSalle et Chetaev）|§4]] **Chetaev 不稳定定理**的全部假设，从而 $(\text{S}_1)$ 的原点 $(0,0)$ **不稳定**！
>
> **2. 系统 $(\text{S}_2)$ 的全局渐近稳定证明**：
> 先试算常见的欧氏二次型 $V(x,y) = \frac{1}{2}(x^2+y^2)$：会得出 $L_f V = x(-y^3 - x^5) + y(x^3 - y^5) = xy(x^2 - y^2) - (x^6 + y^6)$，其中混合项 $xy(x^2 - y^2)$ 符号不定且**次数（4 次）比耗散项（6 次）更低**！这说明二次型选错了。
> 为抵消 $-y^3$ 和 $+x^3$ 这对旋转耦合项（注意 $(-y^3)x^3 + (x^3)y^3 = 0$！），应匹配 4 次幂次构造如下函数：
> $$
> V_2(x, y) := \frac{1}{4}\bigl(x^4 + y^4\bigr).
> $$
> 验证三个核心性质：
> 1. **正定性**：$V_2(0,0) = 0$，且对一切 $(x,y) \neq (0,0)$ 有 $V_2(x,y) > 0$；
> 2. **径向无界性**：当 $r = \lVert (x,y) \rVert_2 \to +\infty$ 时，由基本不等式 $x^4 + y^4 \ge \frac{1}{2}(x^2 + y^2)^2$ 知 $V_2(x,y) \ge \frac{1}{8}(x^2 + y^2)^2 \to +\infty$；
> 3. **轨道导数全局严格负定**：
> $$
> L_f V_2(x, y) = x^3(-y^3 - x^5) + y^3(x^3 - y^5) = -x^3 y^3 - x^8 + x^3 y^3 - y^8 = -\bigl(x^8 + y^8\bigr).
> $$
> 对一切 $(x,y) \in \mathbb{R}^2 \setminus \{(0,0)\}$ 严格成立 $L_f V_2(x,y) < 0$！
> 由 [[#§4 Lyapunov 函数直接法（第二方法：Fonctions de Lyapunov, LaSalle et Chetaev）|§4]] **全局渐近稳定定理（径向无界条件）**，系统 $(\text{S}_2)$ 的原点 $(0,0)$ **全局渐近稳定**！（尽管它不是指数稳定的，因为衰减仅是多项式级的。）

---

## §6 本章核心要点自检清单 & 知识闭环

- [ ] 能用清晰的数学语言写出 **Lyapunov 稳定**、**不稳定**（完整量词否定式）、**渐近稳定**与**指数稳定**的 $\varepsilon$-$\delta$ 定义，并能举例反驳“吸引即渐近稳定”；
- [ ] 能不查阅笔记写出并证明 **Poincaré–Lyapunov 线性化稳定性定理**中 Hurwitz 情形的两种标准证法（Duhamel + Gronwall 法 与 Lyapunov 矩阵方程 $A^\top P + PA = -I_n$ 法）；
- [ ] 牢记**双曲平衡点（$\operatorname{Re}\lambda \neq 0$）**的定义，能立刻举出非双曲失效反例（$x' = \pm x^3$ 及中心加 $\sigma r^2$ 扰动）；
- [ ] 能独立默写 **Lyapunov 渐近稳定定理的紧环域反证法证明**与 **Chetaev 不稳定定理的证明**；
- [ ] 对半负定导数 $L_f V \le 0$，熟练掌握 **LaSalle 不变性原理**与**构造交叉项修正严格 Lyapunov 函数**两大进阶工具，并能完整处理单摆与 Lotka–Volterra 模型。

> **全章复习串联**：至此，《常微分方程》大纲四大部分已全部完结！建议立刻对照 [[REF-03-常微分方程公式定理与解题套路速查表]] 与 [[REF-01-中法数学核心术语与符号对照词典]] 进行刷题复盘，或返回 [[EDO-00-MOC-常微分方程导学与全局脉络]] 审视从存在唯一性到相图与稳定性的全书宏观图谱。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
