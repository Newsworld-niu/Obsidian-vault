---
categories:
  - "[[References]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 常微分方程]]"
topics:
  - "[[Formula Sheet]]"
status: done
aliases:
  - "常微分方程公式定理与解题套路速查表"
  - "REF-03"
  - "EDO速查表"
chapter: "REF-03 - 常微分方程显式求解、全局存在模板、矩阵指数、二维相图与稳定性速查"
created: 2026-11-23
updated: 2026-11-23
---

# ⚡ REF-03：常微分方程公式定理与解题套路速查表

> [!abstract]+ 速查手册定位
> 本表综合 `edo.pdf` 第 1 章原文与首页 *Contenu* 四大板块大纲，提供考场必备的 **五大核心决策工具**：一阶显式求解表、局部到全局标准 4 步证明模板、$\exp(tA)$ 计算选择树、二维线性相图全分类表与平衡点稳定性判别流程图。
>
> 关联笔记：[[00-MOC-课程学习总导航]] · [[EDO-00-MOC-常微分方程导学与全局脉络|EDO-00 导学]] · [[REF-01-中法数学核心术语与符号对照词典|REF-01 词典与勘误]]

---

## 一、一阶常微分方程显式求解与高阶降阶速查表

| 方程类型 | 标准形式 | 求解核心公式 / 换元策略 | 极易漏掉的细节（扣分重灾区） |
| :--- | :--- | :--- | :--- |
| 一阶齐次线性 | $x'(t) = a(t)x(t)$ | $u(t) = x_0 \exp\left(\int_{t_0}^t a(s)\,ds\right)$ | 由 Cauchy-Lipschitz 唯一性，零解 $x\equiv 0$ 与非零解永不相交 |
| 一阶非齐次线性 | $x'(t) = a(t)x(t) + b(t)$ | $u(t) = e^{A(t)}\left(C + \int_{t_0}^t b(s)e^{-A(s)}\,ds\right)$，$A'(t)=a(t)$ | **常数变易法**：把 $C$ 换为 $C(t)$ 代入，必消去 $C(t)a(t)e^{A(t)}$ 得 $C'(t)=b(t)e^{-A(t)}$ |
| 可分离变量 | $x'(t) = f(t)g(x(t))$ | 驻定解 $g(x_0)=0 \Rightarrow x\equiv x_0$；其余 $\int \frac{dx}{g(x)} = \int f(t)\,dt + C$ | **先找 $g$ 的零点作为常数解**；积分隐式解需验证定义域与最大区间（见勘误 `#18`） |
| 伯努利方程（Bernoulli） | $x' + p(t)x = q(t)x^\alpha$ ($\alpha \neq 0,1$) | 令 $z = x^{1-\alpha}$，化为线性 $z' + (1-\alpha)p(t)z = (1-\alpha)q(t)$ | 需单独检查 $\alpha > 0$ 时 $x \equiv 0$ 是否为奇异/普通解 |
| 黎卡提方程（Riccati） | $x' = a(t)x^2 + b(t)x + c(t)$ | 若已知特解 $x_1(t)$，令 $x = x_1 + \frac{1}{z}$ 化为 $z$ 的一阶线性方程 | 无已知特解时通常不可初等积分 |
| 齐次型（变量比值） | $x'(t) = \varphi\left(\frac{x(t)}{t}\right)$ | 令 $z(t) = \frac{x(t)}{t}$，即 $x=tz \Rightarrow tz' = \varphi(z) - z$（分离变量） | 注意避开 $t = 0$ 并检验直线解 $\varphi(z_0)=z_0$ |
| 恰当（全微分）方程 | $P(t,x) + Q(t,x)x' = 0$ ($\partial_x P = \partial_t Q$) | 找势函数 $\Phi(t,x)$ 使 $\partial_t\Phi=P, \partial_x\Phi=Q$，解为 $\Phi(t,x)=C$ | 若不恰当，尝试寻找仅依赖于 $t$ 或 $x$ 的积分因子 $\mu$ |
| $n$ 阶线性/非线性方程 | $x^{(n)} = f(t,x,x',\dots,x^{(n-1)})$ | 令 $Y = (x, x', \dots, x^{(n-1)})^T \in \mathbb{R}^n$，化为一阶组 $Y' = F(t,Y)$ | 线性情形对应**友矩阵（Matrice compagnon）**系统 |

---

## 二、Cauchy-Lipschitz 到全局解标准 4 步证明模板（[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性|EDO-01]]–[[EDO-02-最大解与生命期及全局解判别与初值连续依赖性|EDO-02]]）

![[edo-sortie-de-compacts.svg]]

> [!important]+ 考场通用证明模板：证明某初值问题的最大解为全局解（$t_+ = \sup J$，$t_- = \inf J$）
> **前提准备**：验证 $f : J \times \Omega \to \mathbb{R}^n$ 连续且对第二变元局部 Lipschitz（最常见验证法：$f$ 对 $x$ 为 $C^1$，或 $\partial_x f$ 在紧集上有界）。
> 1. **Step 1（取最大解）**：由 Cauchy-Lipschitz 最大解定理（Théorème 1.4），存在唯一最大解 $u : ]t_-, t_+[ \to \Omega$（$t_0 \in ]t_-, t_+[$）。以下以右侧为例证明 $t_+ = \sup J$（左侧同理，或由时间反演 $s = -t$）。
> 2. **Step 2（反设与逃离紧集）**：反设 $t_+ < \sup J$。由 **Sortie de compacts 引理（Lemme 1.6）**，$u(t)$ 当 $t \uparrow t_+$ 时必须最终离开 $\Omega$ 的任意紧子集 $K \subset \Omega$。
> 3. **Step 3（先验估计困住轨线）**：在 $[t_0, t_+[$ 上寻找一条与解具体形式无关的**先验估计（Estimation a priori）**，把 $u([t_0, t_+[)$ 困进某个紧集 $K \subset \Omega$ 中。常用三大武器：
>    - **武器 A（次线性增长 + Gronwall）**：若在紧区间 $[t_0, t_+]$ 上 $\lVert f(t,x) \rVert \le C_1 + C_2 \lVert x \rVert$，则由积分形式 $\lVert u(t) \rVert \le \lVert x_0 \rVert + C_1(t_+ - t_0) + C_2 \int_{t_0}^t \lVert u(s) \rVert\,ds$，代入 **Gronwall 引理** 得 $\lVert u(t) \rVert \le (\lVert x_0 \rVert + C_1(t_+ - t_0))e^{C_2(t_+ - t_0)} =: R$，落入闭球 $K = \bar{B}(0, R) \subset \mathbb{R}^n$。
>    - **武器 B（守恒量 / Lyapunov 能量单调）**：若存在径向无界能量 $V(x)$ 满足 $\frac{d}{dt}V(u(t)) \le 0$（或 $\le c V(u(t))$），则 $u(t) \in \{x \in \Omega : V(x) \le M\} =: K$（若此下水平集为 $\Omega$ 的紧子集，同时自动禁止趋向 $\partial\Omega$！）。
>    - **武器 C（上下解 / 栅栏函数 / 最大值原则）**：证明某分量被常数区间 $[a, b] \subset \Omega$ 夹逼（如利用驻定解作为不可穿越屏障，因为解唯一性不允许轨线相交）。
> 4. **Step 4（推出矛盾）**：有界闭集 $K \subset \Omega$ 必紧，且 $u([t_0, t_+[) \subset K$ 与 Lemme 1.6（或 Corollaire 1.8）矛盾，故 $t_+ = \sup J$！

### 附：非自治线性组核心公式（[[EDO-03-非自治线性微分方程组与预解矩阵|EDO-03]]）
- **全局存在性**：若 $A \in C(J, \mathcal{M}_n(\mathbb{R}))$ 且 $b \in C(J, \mathbb{R}^n)$，则满足全局次线性条件（在任意紧子区间 $I \subset J$ 上 $C_2 = \sup_{t\in I}\lVert A(t)\rVert$，$C_1 = \sup_{t\in I}\lVert b(t)\rVert$），故一切最大解均定义于整个 $J$。
- **预解矩阵 $R(t,s)$ 性质**：$\partial_t R(t,s) = A(t)R(t,s)$，$R(s,s) = I_n$；群裂变 $R(t,u)R(u,s) = R(t,s)$；逆矩阵 $R(t,s)^{-1} = R(s,t)$。
- **Liouville-Jacobi 行列式公式**：$\det R(t,s) = \exp\left(\int_s^t \operatorname{tr} A(u)\,du\right)$。
- **Duhamel 非齐次通解公式**：$u(t) = R(t,t_0)x_0 + \int_{t_0}^t R(t,s)b(s)\,ds$。

---

## 三、矩阵指数 $\exp(tA)$ 计算方法选择树（[[EDO-04-自治线性微分方程组与矩阵指数及渐近行为|EDO-04]]）

```mermaid
flowchart TD
    S["计算矩阵指数 exp(tA)"] --> Q1{"是否对角 / 幂零 / 2x2 纯旋转?"}
    Q1 -- "是" --> M1["直接按幂级数展开或分块口算"]
    Q1 -- "否" --> Q2{"A 在 C 或 R 上是否可对角化?"}
    Q2 -- "在 R 上可对角化" --> M2["求特征值与基底 P，得 exp(tA) = P diag(e^(t*lambda_i)) P^(-1)"]
    Q2 -- "仅在 C 上可对角化 (共轭复根)" --> M3["求复特征向量 v = u + iw，取 Re/Im 构造实基解或化为伸缩旋转块"]
    Q2 -- "不可对角化 (有重根且几何重数不足)" --> Q3{"矩阵阶数 n 是否 <= 3 或只求单个 e^(tA)?"}
    Q3 -- "快速考场计算" --> M4["方法一：Dunford 分解 A = D + N (先用多项式确定 D，或用极小多项式余数法)"]
    Q3 -- "规范化分块 / 通解" --> M5["方法二：化为 Jordan 标准型 A = P J P^(-1)，块内计算 e^(t*lambda) * exp(t*N_k)"]
```

| 方法 | 核心公式 | 最适用场景 |
| :--- | :--- | :--- |
| 幂零定义直接展开 | $N^m = 0 \Rightarrow \exp(tN) = \sum_{k=0}^{m-1} \frac{t^k}{k!} N^k$ | 严格上三角/下三角阵、各行成比例且 $\operatorname{tr}=0$ 的 2 阶阵 |
| Dunford 分解 | $A = D + N, DN = ND \Rightarrow \exp(tA) = \exp(tD)\exp(tN)$ | 只有单一重特征根 $\lambda_0$ 时直接取 $D = \lambda_0 I$，$N = A - \lambda_0 I$！ |
| 特征多项式余数法（Cayley-Hamilton） | 令 $e^{tz} = Q(z)\chi_A(z) + R(z)$（$\deg R \le n-1$），代入重根与导数值定出 $R(z)$，则 $e^{tA} = R(A)$ | $n=2, 3$ 不可对角化或不想求逆矩阵 $P^{-1}$ 时极快 |
| 复特征根实化（$2\times 2$ 典型块） | $B = \begin{pmatrix} a & -b \\ b & a \end{pmatrix} \Rightarrow \exp(tB) = e^{at} \begin{pmatrix} \cos(bt) & -\sin(bt) \\ \sin(bt) & \cos(bt) \end{pmatrix}$ | 实系数系统的振荡衰减 / 增长 / 周期运动 |

---

## 四、二维线性相图 $(\operatorname{tr} A, \det A)$ 全分类表（[[EDO-05-自治系统流与二维相图几何分析|EDO-05]]）

![[edo-phase-portraits-2d.svg]]

设二维系统 $x' = Ax$，特征多项式为 $\chi_A(\lambda) = \lambda^2 - \tau\lambda + \delta$，其中 $\tau = \operatorname{tr} A$，$\delta = \det A$，判别式 $\Delta = \tau^2 - 4\delta$。

| $(\tau, \delta, \Delta)$ 条件 | 特征根 $\lambda_1, \lambda_2$ | 相图几何名称（法文） | Lyapunov 稳定性 | 渐近行为与几何特征 |
| :--- | :--- | :--- | :--- | :--- |
| $\delta < 0$ ($\Delta > 0$) | 两异号实根 $\lambda_1 < 0 < \lambda_2$ | **鞍点**（*Col / Point selle*） | **不稳定** | 沿稳定子空间趋 $0$，沿不稳定子空间趋 $\infty$，其余为双曲型轨线 |
| $\tau < 0, \; 0 < \delta < \frac{\tau^2}{4}$ | 两不同负实根 $\lambda_1 < \lambda_2 < 0$ | **稳定结点**（*Nœud stable*） | **渐近稳定**（汇点） | $t \to +\infty$ 轨线切向于**较慢**特征方向（$\max\{\lambda_1,\lambda_2\}$）趋 $0$ |
| $\tau > 0, \; 0 < \delta < \frac{\tau^2}{4}$ | 两不同正实根 $0 < \lambda_1 < \lambda_2$ | **不稳定结点**（*Nœud instable*） | **不稳定**（源点） | $t \to +\infty$ 沿**较快**特征方向逃离原点；$t \to -\infty$ 趋 $0$ |
| $\tau \neq 0, \; \Delta = 0$ | 二重实根 $\lambda = \tau / 2$ | **星形结点**（可对角化）或 **退化结点**（不可对角化） | $\tau < 0$ **渐近稳定**；$\tau > 0$ **不稳定** | 可对角化为径向射线；不可对角化时有单项切线 $t e^{\lambda t}$ |
| $\tau < 0, \; \Delta < 0$ | 共轭复根 $\alpha \pm i\beta$ ($\alpha < 0$) | **稳定焦点**（*Foyer stable*） | **渐近稳定**（汇点） | 螺旋式指数衰减盘旋趋向原点 |
| $\tau > 0, \; \Delta < 0$ | 共轭复根 $\alpha \pm i\beta$ ($\alpha > 0$) | **不稳定焦点**（*Foyer instable*） | **不稳定**（源点） | 螺旋式指数发散远离原点 |
| $\tau = 0, \; \delta > 0$ | 纯虚根 $\pm i\beta$ ($\beta > 0$) | **中心**（*Centre*） | **Lyapunov 稳定（非渐近）** | 围绕原点的同心椭圆族（周期轨道） |
| $\delta = 0, \; \tau \neq 0$ | $\lambda_1 = 0, \lambda_2 = \tau$ | **退化直线平衡点** | $\tau < 0$ **稳定（非孤立）**；$\tau > 0$ **不稳定** | 整条 $\ker A$ 均为平衡点，轨线平行于 $\operatorname{Im} A$ 直线 |

---

## 五、平衡点稳定性判别流程图与 Lyapunov 构造模板（[[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法|EDO-06]]）

![[edo-lyapunov-stability.svg]]

```mermaid
flowchart TD
    E0["给定自治系统 x' = f(x) 与平衡点 f(x*) = 0"] --> E1["计算雅可比矩阵 A = Df(x*) 及其特征值集合 Sp(A)"]
    E1 --> E2{"x* 是否双曲? (所有 Re(lambda) != 0)"}
    E2 -- "是：全部 Re(lambda) < 0" --> R1["汇点 (Puits)：x* 局部渐近稳定且指数稳定！"]
    E2 -- "是：存在至少一个 Re(lambda) > 0" --> R2["含不稳定方向：x* 不稳定！(无论其他特征根是否负实部)"]
    E2 -- "否：临界情形 (max Re(lambda) = 0)" --> E3["线性化失效！必须回到原非线性系统分析"]
    E3 --> E4{"尝试构造候选 Lyapunov 函数 V(x) (V(x*)=0, 邻域内 V > 0)"}
    E4 -- "V'(x) = <grad V, f> < 0 (去心邻域严格负)" --> R3["严格 Lyapunov：x* 局部渐近稳定 (若 V 径向无界则全局渐近稳定)"]
    E4 -- "V'(x) <= 0 (半负定)" --> E5{"检查 V'(x) = 0 集合中除 x* 外是否还有完整不变轨道?"}
    E5 -- "无其他整条轨道 (LaSalle 不变原理)" --> R4["x* 渐近稳定！"]
    E5 -- "存在闭轨或守恒量 V'(x) = 0" --> R5["x* Lyapunov 稳定 (非渐近稳定)"]
    E4 -- "找不到减函数，尝试找上升方向 / 构造区域 U 使 V>0 且 V'>0" --> R6["Chetaev 判别法或显式反例轨线：x* 不稳定"]
```

> [!tip]+ 四大经典 Lyapunov 函数 $V(x)$ 构造套路（`EDO-06` 核心考题）
> 1. **待定系数二次型法**：设 $V(x, y) = a x^2 + b y^2$（$a, b > 0$），计算 $\dot{V}(x,y) = 2ax f_1 + 2by f_2$，通过选取 $a/b$ 的比值**精准消去交叉项 $xy$**，剩下的全是 $-c_1 x^4 - c_2 y^4$ 或半负定高次偶幂！
> 2. **力学能量法（哈密顿 + 阻尼）**：对二阶方程 $x'' + h(x, x')x' + g(x) = 0$（如非线性摆或带摩擦振子，$x g(x) > 0$），设 $y = x'$，直接取总机械能：
> $$
> V(x, y) = \frac{1}{2}y^2 + \int_0^x g(s)\,ds \implies \dot{V}(x, y) = -h(x, y)y^2
> $$
>    当阻尼 $h \ge 0$ 时 $\dot{V} \le 0$，配合 **LaSalle 不变原理**（若 $y \equiv 0 \Rightarrow x'' \equiv 0 \Rightarrow g(x) \equiv 0 \Rightarrow x \equiv 0$）立证渐近稳定！
> 3. **首次积分法（守恒系统）**：若 $\dot{H} \equiv 0$ 且 $H$ 在 $x^*$ 处有严格局部极小（如 $D^2 H(x^*)$ 正定），则 $V(x) = H(x) - H(x^*)$ 证明 $x^*$ 是非线性中心（Lyapunov 稳定）。
> 4. **连续线性化 Lyapunov 方程（理论武器）**：当 $A = Df(x^*)$ 所有特征值实部严格为负时，存在正定对称矩阵 $P$ 满足 $A^T P + P A = -I_n$，此时 $V(x) = (x-x^*)^T P (x-x^*)$ 就是通吃的局部严格 Lyapunov 函数。
