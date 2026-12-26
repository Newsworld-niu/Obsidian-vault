---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[数学分析（多元）]]"
order: 1202
chapter: "Chapitre 12 (2/4)"
topics:
  - "[[Multivariable Calculus]]"
  - "[[Integral Calculus]]"
status: learning
created: 2026-12-13
updated: 2026-12-25
last_reviewed:
---

# 12-02 可求积集、Jordan 测度与多元积分性质

> [!info] 本篇定位
> - **系列导航**：[[12-01-多元Riemann积分与Lebesgue可积判据|← 12-01：多元 Riemann 积分与 Lebesgue 判据]] ｜ **12-02（本文）** ｜ [[12-03-Fubini定理|12-03：Fubini 定理 →]]
> - **课程页**：[[数学分析（多元）]]
> - **前置**：[[12-01-多元Riemann积分与Lebesgue可积判据#4.2 Lebesgue 可积判据|12-01 Lebesgue 判据]]、[[12-01-多元Riemann积分与Lebesgue可积判据#5.3 Darboux 可积判据|Darboux 判据]]、[[12-01-多元Riemann积分与Lebesgue可积判据#6 复合函数可积性与代数封闭性|复合与乘积封闭]]、[[11-01-多元函数的微分与基本性质#3.2 区域连通性与零微分推常数|11-01 连通性]]、[[11-02-高阶Frechet微分与多元Taylor公式#2.1 赋范空间上的 Fréchet 可微|11-02 赋范空间]]

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 写出可求积集上函数 Riemann 可积判据的全部前提和结论。 → [[#3.3 可求积集上的 Lebesgue 可积判据]]
> 2. Jordan 零测与 Lebesgue 零测的定义差在哪？ → [[#4.2 Jordan 零测与 Lebesgue 零测]]
> 3. 非负可积函数积分为零，为什么能推出它几乎处处为零？ → [[#5.2 非负函数积分为零推几乎处处为零]]

---

上一篇 [[12-01-多元Riemann积分与Lebesgue可积判据|12-01]] 只处理了边平行于坐标轴的闭盒。要把多元积分推广到圆盘、抛物线弓形这类一般有界区域，先看三个马上能想清的对象：
- 平面里的单位闭圆盘 $\overline{B}(0,1)$：把它套进大正方形 $[-1,1]^2$ 还是更大的矩形 $[-2,3]\times[-1,4]$，在圆盘外补 $0$ 再积分，结果会不会跟着外框变？
- 区间里的有理点集 $\mathbb{Q}\cap[0,1]$：上篇已经证明它是 Lebesgue 零测集，但把常数 $1$ 在它外面补 $0$ 就变成了处处不连续的 Dirichlet 函数。它既然零测，它的「长度」为什么算不出来？
- $[0,1]$ 上的 Thomae 函数 $T$：处处非负、积分等于 $0$，却在每个有理点上都严格大于 $0$。积分为 $0$ 的非负可积函数，究竟能倒推出什么性质？

这三个对象引出本篇的三条主线：先用补零延拓和边界零测定义**可求积集**与一般区域上的积分，再用有限覆盖分清 **Jordan 零测**与 Lebesgue 零测，最后借「非负积分为零推几乎处处为零」搭起多元积分的线性性、区域可加性、中值定理与商空间 $L^1$ 范数。

---

## 1 指示函数与零延拓

想在弯曲的有界区域 $E\subset\mathbb{R}^n$ 上定义积分，不必重新发明弯曲网格：把 $E$ 装进一个大闭盒 $I$ 里，在 $E$ 外面补 $0$，就能直接复用上篇的闭盒积分。

### 1.1 零延拓与指示函数

设 $E\subset I$ 有界，$f:E\to\mathbb{R}$。把 $f$ 在 $I\setminus E$ 上补成 $0$ 得到函数 $\tilde f$，很自然想定义 $\int_E f(x)\,dx:=\int_I\tilde f(x)\,dx$。为了让这个定义站得住，必须先解决两件事：第一，$E$ 上最简单的常函数 $f\equiv 1$ **补零延拓后**什么时候在闭盒 $I$ 上可积（这决定 $E$ 本身有没有体积）；第二，可积性与积分值不能依赖外包闭盒 $I$ 的挑法。

为了把「$E$ 内保留、$E$ 外归零」写成代数表达式，先给集合 $E$ 配一个开关函数。

> [!note] 📘 Déf 12.1.18（指示函数与零延拓，*fonction indicatrice* / *prolongement*）
> 对子集 $E\subset\mathbb{R}^n$，定义 $E$ 的**指示函数**（亦称**示性函数**）$\chi_E:\mathbb{R}^n\to\mathbb{R}$ 为
>
> $$
> \chi_E(x):=\begin{cases} 1, & x\in E, \\ 0, & x\notin E. \end{cases}
> $$
>
> 当 $I\subset\mathbb{R}^n$ 为包含 $E$ 的闭盒时，限制函数 $\chi_E\vert_I$ 就是 $E$ 上常值函数 $f\equiv 1$ 在 $I$ 上的**零延拓**。

^def-12-1-18

本篇按课程惯例用 $\chi_E$ 表示指示函数，它与上篇 [[12-01-多元Riemann积分与Lebesgue可积判据|12-01]] 中写过的 $\mathbf{1}_E$ 是同一个函数。对只定义在 $E$ 上的函数 $f$，后文记 $(f\chi_E)(x)=\tilde f(x)$，它表示分段定义「$x\in E$ 取 $f(x)$，$x\notin E$ 直接规定为 $0$」，绝不代表在 $E$ 外还要计算 $f(x)$。

顺便对照两个容易看串的例子。在 $\mathbb{R}^2$ 上取正方形 $E=[0,1]^2$：全空间函数 $\chi_E:\mathbb{R}^2\to\mathbb{R}$ 在四条边上从 $1$ 跳到 $0$，但限制在 $I=[0,1]^2$ 自身上时，$\chi_E\vert_I\equiv 1$ 处处连续。而在 $\mathbb{R}$ 上取 $E=\mathbb{Q}\cap[0,1]$，限制 $\chi_E\vert_{[0,1]}$ 正是处处不连续的 Dirichlet 函数。

### 1.2 指示函数的不连续点集与边界

把 $\chi_E$ 放到全空间 $\mathbb{R}^n$ 上看，它在哪里连续、在哪里跳变？先回顾四项点集拓扑记号：对 $E\subset\mathbb{R}^n$ 与补集 $E^c:=\mathbb{R}^n\setminus E$，**内部** $\operatorname{int}E$ 是存在开球 $B(x,r)\subset E$ 的点全体，**外部** $\operatorname{ext}E:=\operatorname{int}(E^c)$ 是存在开球 $B(x,r)\subset E^c$ 的点全体，**闭包** $\overline{E}$ 是含 $E$ 的最小闭集，**边界**定义为 $\partial E:=\overline{E}\setminus\operatorname{int}E=\overline{E}\cap\overline{E^c}$。

由此全空间被两两不交地分成三块：$\mathbb{R}^n=\operatorname{int}E\sqcup\partial E\sqcup\operatorname{ext}E$。另外，$\partial E$ 是两个闭集之交因而恒为闭集；当 $E$ 有界时 $\overline{E}$ 也有界，由 $\mathbb{R}^n$ 中的 Heine–Borel 定理（有界闭集即紧集），**有界集的边界 $\partial E$ 必为紧集**。

> [!info] 📐 Prop 12.1.19（指示函数的不连续点集）
> 对任意子集 $E\subset\mathbb{R}^n$，将指示函数 $\chi_E$ 视为全空间 $\mathbb{R}^n$ 上的函数，其不连续点集 $D_{\chi_E}$ 恰好等于 $E$ 的边界：
>
> $$
> D_{\chi_E}=\partial E.
> $$

^prop-12-1-19

**证明.** 对任意 $x\in\mathbb{R}^n$，按全空间三分法逐块检验：
- 若 $x\in\operatorname{int}E$，存在 $r>0$ 使 $B(x,r)\subset E$，其上 $\chi_E\equiv 1$，故 $\chi_E$ 在 $x$ 处连续；
- 若 $x\in\operatorname{ext}E$，存在 $r>0$ 使 $B(x,r)\subset E^c$，其上 $\chi_E\equiv 0$，故 $\chi_E$ 在 $x$ 处连续；
- 若 $x\in\partial E$，对任意 $\delta>0$，开球 $B(x,\delta)$ 同时与 $E$ 及 $E^c$ 相交，无论 $\chi_E(x)$ 取 $1$ 还是 $0$，球内总有点 $y$ 使 $\lvert\chi_E(y)-\chi_E(x)\rvert=1>\frac12$，故 $\chi_E$ 在 $x$ 处不连续。

因此 $D_{\chi_E}=\partial E$。$\blacksquare$

把视野从全空间收回到包含 $E$ 的闭盒 $I$ 上，有一处细节不能跳过：限制函数 $\chi_E\vert_I$ 相对 $I$ 的不连续点集 $D_{\chi_E\vert_I}$ 未必等于 $\partial E$。例如 $E=I=[0,1]$ 时，$\partial E=\{0,1\}$，但 $\chi_E\vert_I\equiv 1$ 处处相对 $I$ 连续，故 $D_{\chi_E\vert_I}=\varnothing\ne\partial E$。所幸丢掉的点全在闭盒边界 $\partial I$ 上，而 $\partial I$ 本身是零测集，因此不影响可积性。

> [!note] 📘 注记（指示函数在闭盒上可积的充要条件）
> 设 $I\subset\mathbb{R}^n$ 为有界闭盒，$E\subset I$。则
>
> $$
> \chi_E\vert_I\in R(I)\iff \operatorname{Leb}(\partial E)=0.
> $$
>
> （沿用 [[12-01-多元Riemann积分与Lebesgue可积判据#3.1 Lebesgue 零测集|12-01 §3.1]] 的简写，这里 $\operatorname{Leb}(A)=0$ 只表示「$A$ 是 Lebesgue 零测集」；本课目前未对一般集合定义实数值的 Lebesgue 测度。）

^rq-12-1-19

**证明.** 若 $I$ 退化（$\lvert I\rvert=0$），则 $I$ 本身零测，由 $I$ 闭得 $\partial E\subset\overline{E}\subset I$ 亦零测，同时退化盒上一切函数的 Riemann 和恒为 $0$，两边同真。下设 $I$ 非退化，显然 $\chi_E\vert_I$ 有界。

先证双包含 $D_{\chi_E\vert_I}\subset\partial E\subset D_{\chi_E\vert_I}\cup\partial I$。左包含由限制保持连续性直接得到（$x\notin\partial E\Rightarrow\chi_E$ 在 $x$ 连续 $\Rightarrow\chi_E\vert_I$ 相对 $I$ 连续）。对右包含，因 $I$ 闭有 $\partial E\subset\overline{E}\subset I$；任取 $x\in\partial E\setminus\partial I$，则 $x\in\operatorname{int}I$，存在小开球 $B(x,r)\subset I$，于是 $x$ 周围的 $E$ 与 $E^c$ 之点都在 $I$ 内，$\chi_E\vert_I$ 在 $x$ 仍跳变，即 $x\in D_{\chi_E\vert_I}$。

最后，$\partial I$ 是 $2n$ 个退化闭盒（每维固定为两端点之一）之并，体积皆为 $0$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（零测集的有限并及子集仍零测）得 $\operatorname{Leb}(\partial I)=0$，进而 $\operatorname{Leb}(D_{\chi_E\vert_I})=0\iff\operatorname{Leb}(\partial E)=0$。再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|12-01 Th 12.1.13]]（闭盒上有界函数可积当且仅当不连续点集零测）即得所证。$\blacksquare$

---

## 2 可求积集与有限集合运算

刚才的注记已经指明，能让常数 $1$ 补零后可积的几何条件是「有界且边界零测」。这一节正式定义这类集合，并检验它们对常见集合运算的封闭性。

### 2.1 可求积集

> [!note] 📘 Déf 12.1.20（可求积集，*ensemble admissible*）
> 设 $E\subset\mathbb{R}^n$。若 $E$ **有界**且其边界 $\partial E$ 是 Lebesgue 零测集（$\operatorname{Leb}(\partial E)=0$），则称 $E$ 为**可求积集**（字面亦译作「允许集」，指允许作为积分区域和定义体积的集合）。

^def-12-1-20

注意这里的逻辑顺序：**可求积集的定义本身就是「有界且边界零测」**。虽然上一节末尾已证 $\chi_E\vert_I\in R(I)\iff\operatorname{Leb}(\partial E)=0$，但「常函数 $1$ 在一般集合 $E$ 上可积（$1\in R(E)$）」这一说法本身，要等 §3 定义有界集上的积分并排除外盒依赖性后，到 [[#^cor-12-1-27|Cor 12.1.27]] 才能正式作为充要条件写出来。先看几类最基本的例子：

- **有界区间（开、闭或半开盒）**：设 $E=\prod_{j=1}^n J_j$，每个 $J_j$ 是端点为 $a_j\le b_j$ 的有界区间，记 $B:=\prod_{r=1}^n[a_r,b_r]$。则 $E\subset B$ 有界，且 $\partial E$ 含于 $B$ 的 $2n$ 个退化侧面之并，每个侧面体积为 $0$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（有限并与子集零测）得 $\operatorname{Leb}(\partial E)=0$，故 $E$ 可求积。
- **$n$ 维开球与闭球**：设 $B(a,r)=\{x\in\mathbb{R}^n:\lVert x-a\rVert<r\}$ 或 $\overline{B}(a,r)$（$r>0$），显然有界。$n=1$ 时边界为两点集，零测；$n\ge 2$ 时边界是球面 $S=\{x:\lVert x-a\rVert=r\}$。记 $x=(x',x_n)\in\mathbb{R}^{n-1}\times\mathbb{R}$，在闭底盒 $K:=\prod_{j=1}^{n-1}[a_j-r,a_j+r]$ 上定义连续函数
  $$
  g_\pm(x'):=a_n\pm\sqrt{\max\bigl(0,\;r^2-\lVert x'-a'\rVert^2\bigr)}.
  $$
  把根号内截断到 $\max(0,\cdot)$ 后，$g_\pm$ 整个定义在闭盒 $K$ 上连续，且 $S\subset\Gamma(g_+)\cup\Gamma(g_-)$；由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-9|12-01 Prop 12.1.9]]（闭盒上连续函数的图像零测）知 $\operatorname{Leb}(S)=0$，故球可求积。
- **空集与高维里的低维线段**：空集 $\varnothing$ 有界且 $\partial\varnothing=\varnothing$，可求积。二维里的线段 $L=[0,1]\times\{0\}\subset\mathbb{R}^2$ 自身是退化闭盒，二维体积为 $0$ 且 $\partial L=L$，所以在 $\mathbb{R}^2$ 里可求积。注意集合是否零测或可求积依赖于所在空间维数 $\mathbb{R}^n$：同一条线段在 $\mathbb{R}^2$ 中零测，在 $\mathbb{R}^1$ 中却不是零测集（尽管在一维里它边界是两点，依然可求积）。
- **反例：$\mathbb{Q}\cap[0,1]\subset\mathbb{R}$ 不可求积**：它含于 $[0,1]$ 故有界，但由于有理数与无理数在 $[0,1]$ 中都稠密，有 $\overline{\mathbb{Q}\cap[0,1]}=[0,1]$ 且 $\operatorname{int}(\mathbb{Q}\cap[0,1])=\varnothing$，因此边界 $\partial(\mathbb{Q}\cap[0,1])=[0,1]$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（非退化闭盒非零测）知 $\partial E$ 不零测，故 $\mathbb{Q}\cap[0,1]$ **不可求积**。

不要以为「只要集合闭且有界（紧集），边界就不会出问题」——下面这个经典紧集同样不可求积。

> [!note]- 折叠注记：紧集也未必可求积（胖 Cantor 集）
> 从 $[0,1]$ 出发构造 Smith–Volterra–Cantor 集 $K$：第 $1$ 步挖去正中长 $\frac14$ 的开区间；第 $2$ 步从剩下的 $2$ 段闭区间正中各挖去长 $\frac{1}{16}$ 的开区间；第 $m$ 步从剩下的 $2^{m-1}$ 段闭区间正中各挖去长 $4^{-m}$ 的开区间。令 $K$ 为所有剩余闭集之交，被挖去的全部开区间记为 $\{U_k\}_{k\ge 1}$，总长度 $\sum_{k=1}^\infty\lvert U_k\rvert=\sum_{m=1}^\infty 2^{m-1}\cdot 4^{-m}=\frac12$。
>
> $K$ 是闭集之交且含于 $[0,1]$，故 $K$ 是**紧集**。第 $m$ 步剩下的每段闭区间长度小于 $2^{-(m-1)}\to 0$，故 $\operatorname{int}K=\varnothing$，从而 $\partial K=K$。
>
> 反设 $\operatorname{Leb}(K)=0$。因 $K$ 紧，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-11|12-01 Lemme 12.1.11]]（紧零测集的有限开盒覆盖）存在有限个开区间 $J_1,\dots,J_r$ 覆盖 $K$ 且 $\sum_{j=1}^r\lvert J_j\rvert<\frac14$。于是 $\{J_1,\dots,J_r\}\cup\{U_k:k\ge 1\}$ 构成紧集 $[0,1]$ 的开覆盖，抽出有限子覆盖 $\{J_1,\dots,J_r,U_{k_1},\dots,U_{k_M}\}$ 并取各区间闭包（长度不变），由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-1-bis|12-01 Lemme 12.1.1-bis]]（闭盒体积次可加性）得
>
> $$
> 1=\lvert[0,1]\rvert\le\sum_{j=1}^r\lvert J_j\rvert+\sum_{s=1}^M\lvert U_{k_s}\rvert<\frac14+\frac12=\frac34,
> $$
>
> 矛盾。因此 $\operatorname{Leb}(\partial K)=\operatorname{Leb}(K)\ne 0$，紧集 $K$ 不可求积。

### 2.2 有限运算封闭与可数并失效

用区间、球这些基本积木做并、交、差拼出的圆环、多边形、挖洞长方体，是不是都可求积？先看两块集合做运算后边界往哪跑。

> [!info] 📐 Lemme 12.1.21（并、交、差的边界包含）
> 对任意子集 $E_1,E_2\subset\mathbb{R}^n$（不要求有界），均有
> - a) $\partial(E_1\cup E_2)\subset\partial E_1\cup\partial E_2$；
> - b) $\partial(E_1\cap E_2)\subset\partial E_1\cup\partial E_2$；
> - c) $\partial(E_1\setminus E_2)\subset\partial E_1\cup\partial E_2$。

^lem-12-1-21

理由非常顺手：由 [[#^prop-12-1-19|Prop 12.1.19]]（$D_{\chi_E}=\partial E$），把并、交、差写成指示函数的连续运算 $\max(\chi_{E_1},\chi_{E_2})$、$\chi_{E_1}\chi_{E_2}$ 和 $\chi_{E_1}(1-\chi_{E_2})$，在 $\partial E_1\cup\partial E_2$ 之外两者都连续，运算结果自然也连续。注意这里只是包含而非相等：拼合 $E_1=[0,1]$ 与 $E_2=[1,2]$ 时，公共点 $1$ 融进并集 $[0,2]$ 的内部，$\partial(E_1\cup E_2)=\{0,2\}\subsetneq\{0,1,2\}$。

> [!info] 📐 Prop 12.1.22（可求积集对有限运算封闭）
> - a) **有限个**可求积集之并，以及**非空有限个**可求积集之交，仍是可求积集；
> - b) 若 $E_1,E_2$ 是可求积集，则差集 $E_1\setminus E_2$ 也是可求积集。

^prop-12-1-22

这里靠两道检验同时过关：有限次并、交、差既保持有界，又由 [[#^lem-12-1-21|Lemme 12.1.21]] 把新边界包在有限个零测老边界之并里。

> [!note]- 折叠证明：Lemme 12.1.21 与 Prop 12.1.22
> **证 Lemme 12.1.21**：记 $\chi_1:=\chi_{E_1},\ \chi_2:=\chi_{E_2}$。按取值 $\{0,1\}$ 逐点核对，有
>
> $$
> \chi_{E_1\cup E_2}=\max(\chi_1,\chi_2),\qquad \chi_{E_1\cap E_2}=\chi_1\chi_2,\qquad \chi_{E_1\setminus E_2}=\chi_1(1-\chi_2).
> $$
>
> 任取 $x\notin\partial E_1\cup\partial E_2$。由 [[#^prop-12-1-19|Prop 12.1.19]]，$\chi_1,\chi_2$ 都在 $x$ 处连续，故上面三个函数都在 $x$ 处连续，即 $x$ 不属于它们各自的不连续点集。再由 Prop 12.1.19 换回边界并取逆否，即同时得到并、交、差三条包含。
>
> **证 Prop 12.1.22**：先看两个可求积集 $E_1,E_2$。设 $E_1\subset B(0,R_1),\ E_2\subset B(0,R_2)$，取 $R=\max(R_1,R_2)$，则 $E_1\cup E_2\subset B(0,R)$，$E_1\cap E_2$ 与 $E_1\setminus E_2$ 都含于 $E_1\subset B(0,R_1)$，三者皆有界。由 [[#^lem-12-1-21|Lemme 12.1.21]]，三者的边界都含于 $\partial E_1\cup\partial E_2$，再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（零测集的有限并及子集仍零测）得三个边界均零测，故 $E_1\cup E_2,E_1\cap E_2,E_1\setminus E_2$ 都可求积。
>
> 再对正整数 $m\ge 1$ 施归纳：$m=1$ 平凡成立（$m=0$ 时空并 $\varnothing$ 也可求积，而空交按惯例为全空间 $\mathbb{R}^n$ 无界，故取交时要求 $m\ge 1$）。设对 $m-1$ 个成立，则 $\bigcup_{i=1}^m E_i=(\bigcup_{i=1}^{m-1}E_i)\cup E_m$ 与 $\bigcap_{i=1}^m E_i=(\bigcap_{i=1}^{m-1}E_i)\cap E_m$ 由两集合情形立得可求积。$\blacksquare$

用 [[#^prop-12-1-22|Prop 12.1.22]] 时留意三件事：零个集合的交是无界全空间 $\mathbb{R}^n$，所以取交的集合至少要有一个（交出来的结果可以是空集）；只要求其中一个集合可求积不够（$[0,1]\setminus(\mathbb{Q}\cap[0,1])=[0,1]\setminus\mathbb{Q}$ 仍不可求积）；逆命题也不成立（$\mathbb{Q}\cap[0,1]$ 与 $[0,1]\setminus\mathbb{Q}$ 各自不可求积，并集却是 $[0,1]$）。

既然零测集对可数并封闭，那「有限个可求积集之并可求积」能不能推广到可数并？不行。

> [!note] 📘 Rq 12.1.23（可数并未必可求积）
> 可数个可求积集的并集未必是可求积集。例如每个单点集 $\{r\}\subset\mathbb{R}$ 都可求积，且 $\mathbb{Q}\cap[0,1]$ 可数（[[PD-03-可数集与无穷基数理论|PD-03]]），但
>
> $$
> \mathbb{Q}\cap[0,1]=\bigcup_{r\in\mathbb{Q}\cap[0,1]}\{r\}
> $$
>
> 不可求积。

^rq-12-1-23

这里容易误以为是「零测集的可数并」出了问题。右边 $\bigcup_{r\in\mathbb{Q}\cap[0,1]}\partial\{r\}=\mathbb{Q}\cap[0,1]$ 依然是零测集；断掉的是边界包含关系 $\partial(\bigcup_k E_k)\subset\bigcup_k\partial E_k$。无理点离每个单点 $\{r_k\}$ 都有正距离 $d_k>0$，有限个正距离的最小值仍为正，但可数个正距离的下确界却会落成 $0$，整条 $[0,1]$ 就都进了并集的边界。此外，可数并 $\bigcup_{k=0}^\infty[k,k+1]=[0,+\infty[$ 还会直接破坏有界性。

---

## 3 有界集上的 Riemann 积分

现在正式把积分从闭盒推广到任意有界集 $E\subset\mathbb{R}^n$，逐一兑现开头提出的良定性与可积判据。

### 3.1 有界集上积分的定义

> [!note] 📘 Déf 12.1.24（有界集上的 Riemann 积分）
> 设 $E\subset\mathbb{R}^n$ **有界**，$f:E\to\mathbb{R}$。在 $\mathbb{R}^n$ 上定义 $f$ 的零延拓
>
> $$
> (f\chi_E)(x)=\tilde f(x):=\begin{cases} f(x), & x\in E, \\ 0, & x\notin E. \end{cases}
> $$
>
> 取任意一个包含 $E$ 的**非退化有界闭盒** $I=\prod_{r=1}^n[a_r,b_r]$（每维均满足 $a_r<b_r$，即 $\lvert I\rvert>0$）。若 $\tilde f\vert_I\in R(I)$，则称 $f$ 在 $E$ 上 **Riemann 可积**，并定义
>
> $$
> \int_E f(x)\,dx:=\int_I\tilde f(x)\,dx=\int_I(f\chi_E)(x)\,dx.
> $$
>
> 否则称 $f$ 在 $E$ 上不可积。

^def-12-1-24

定义里有两个细节要看准。第一，**没有预先假设 $f$ 有界**；只要 $\tilde f\vert_I\in R(I)$，因为外盒 $I$ 非退化，[[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]]（非退化闭盒上可积必有界）立刻推出 $\tilde f\vert_I$ 有界，限制回 $E$ 就自动得到 $f$ 有界。反过来，若 $f$ 在 $E$ 上无界（例如 $E=\,]0,1]$ 上 $f(x)=1/x$），则 $\tilde f$ 在每个非退化外盒上都无界，必不可积。

第二，**外盒必须明确要求非退化**。在 $\mathbb{R}^2$ 中取线段 $E=[0,1]\times\{0\}$ 与无界函数 $f(0,0)=0,\ f(t,0)=1/t\ (0<t\le 1)$：如果允许选退化外盒 $I_0=E$（或 $[-1,2]\times\{0\}$），每块二维面积为 $0$，一切带点 Riemann 和恒为 $0$；可改选非退化外盒 $I_+=[0,1]^2$ 作 $m\times m$ 均匀网格，全取块中心时和为 $0$，仅把左下角 $[0,\frac1m]^2$ 的标记改为 $(\frac{1}{m^2},0)$ 时和就变成 $m^2\cdot m^{-2}=1$，故不可积。限定非退化外盒后，这种因外盒退化造成的可积性冲突就不再出现。

还要分清两种约定：$E$ 恰好是**退化闭盒**时，闭盒版（12-01 的带点和定义）让其上一切实值函数都可积，而这里的 $R(E)$ 只收有界函数。本篇凡是写「有界集 $E$」，都按 [[#^def-12-1-24|Déf 12.1.24]] 理解；两种约定对有界函数给出的积分都是 $0$，在非退化闭盒上则完全一致。

### 3.2 积分与外包闭盒的选择无关

为什么 [[#^def-12-1-24|Déf 12.1.24]] 换一个非退化外盒不会改变结论？若 $f$ 无界，它在任何非退化外盒上都不可积；若它在某个非退化外盒上可积，刚才已推出 $f$ 必有界。一旦 **$f$ 有界**（排除了上节 $1/t$ 那种无界反例），连退化闭盒也不会再引起冲突——下面直接对一般闭盒证明外盒无关性。（后文在不致混淆时，也将限制 $(f\chi_E)\vert_I\in R(I)$ 简记为 $f\chi_E\in R(I)$。）

> [!info] 📐 Prop 12.1.25（外包闭盒无关性）
> 设 $E\subset\mathbb{R}^n$ 有界，$f:E\to\mathbb{R}$ 有界。若 $I_1,I_2\subset\mathbb{R}^n$ 是两个包含 $E$ 的有界闭盒（允许退化闭盒），即 $E\subset I_1\cap I_2$，则
>
> $$
> f\chi_E\in R(I_1)\iff f\chi_E\in R(I_2),
> $$
>
> 且当它们可积时，两个积分值相等：
>
> $$
> \int_{I_1}(f\chi_E)(x)\,dx=\int_{I_2}(f\chi_E)(x)\,dx.
> $$

^prop-12-1-25

为什么换一个大盒子既不改可积性也不改积分值？记 $\tilde f:=f\chi_E$、$J:=I_1\cap I_2$。在公共交盒 $J$ 之外 $\tilde f$ 局部恒为 $0$，所以全空间间断集 $D_{\tilde f}$ 全落在 $J$ 内；在每个外盒 $I_k$ 里，相对间断集 $D_k$ 与 $D_{\tilde f}$ 至多差在零测盒面 $\partial I_k$ 上，因此两边零测性同步等价。

![[analyse-outer-box-extension.svg|780]]

比较积分值时看上面那张图的思路：在公共交盒 $J$ 上画一张网格分割 $P_m$，再把各坐标轴节点向外延长到 $I_1$ 和 $I_2$，同时把外围余段按同一上限细分，使外围步长也趋于 $0$。

对落在 $J$ 之外的新增闭块，不能随便取标记——如果 $E$ 贴着 $J$ 的外墙，把新增块标记取在共面边界 $\partial J$ 上就可能取到非零值。把所有新增闭块的标记统一取成**块中心**，中心至少有一维严格落在 $J$ 之外，贡献恒为 $0$，于是三组 Riemann 和逐项相等，令 $m\to\infty$ 即得两积分相等。

如果不把标记限定在块中心，标记就可能落在共面边界 $\partial J$ 上，等和可能被打破（下面的例子在每个有限网格上都会打破等和）。取 $I_1=[-1,1]$、$I_2=[0,3]$、$E=J=[0,1]$、$f\equiv 1$，以步长 $h=\frac1m$ 划网格：全取中点时三和均为 $1$；只要把 $I_2$ 的新增块 $[1,1+h]$ 的标记改取左端点 $1\in\partial J$，该块就多贡献出 $h$，使 $I_2$ 上的 Riemann 和变成 $1+h\ne 1$。

> [!note]- 折叠证明：Prop 12.1.25（间断集夹逼 + 交盒三情形完整构造）
> 记 $\tilde f:=f\chi_E:\mathbb{R}^n\to\mathbb{R}$，$J:=I_1\cap I_2$。因 $f$ 有界，故 $\tilde f$ 有界；又 $I_1,I_2$ 均为闭盒，故 $J$ 或是空集、或仍是有界闭盒，且 $E\subset J\Rightarrow\overline{E}\subset J$。
>
> **第 1 步（可积性等价）**：记 $D_{\tilde f}$ 为 $\tilde f$ 在全空间 $\mathbb{R}^n$ 中的不连续点集，$D_k$（$k=1,2$）为 $\tilde f\vert_{I_k}$ 相对 $I_k$ 的不连续点集。在闭集 $\overline{E}$ 之外，每点都有落入 $E^c$ 的开球，其上 $\tilde f\equiv 0$ 从而连续，故 $D_{\tilde f}\subset\overline{E}\subset J=I_1\cap I_2$。
>
> 仿照 [[#1.2 指示函数的不连续点集与边界|§1.2]]，限制保持连续得 $D_k\subset D_{\tilde f}\cap I_k=D_{\tilde f}$；反之，若 $x\in D_{\tilde f}\setminus\partial I_k$，由 $D_{\tilde f}\subset I_k$ 知 $x\in\operatorname{int}I_k$，小邻域全含于 $I_k$，故 $x\in D_k$。于是
>
> $$
> D_k\subset D_{\tilde f}\subset D_k\cup\partial I_k\qquad(k=1,2).
> $$
>
> 因为 $\partial I_k$ 零测，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（子集与有限并零测）得 $\operatorname{Leb}(D_1)=0\iff\operatorname{Leb}(D_{\tilde f})=0\iff\operatorname{Leb}(D_2)=0$。
> - 若 $I_1,I_2$ 均非退化，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|12-01 Th 12.1.13]]（Lebesgue 可积判据）立得 $\tilde f\vert_{I_1}\in R(I_1)\iff\tilde f\vert_{I_2}\in R(I_2)$；
> - 若至少有一盒退化（不妨设 $\lvert I_1\rvert=0$），则 $\tilde f\vert_{I_1}\in R(I_1)$ 平凡成立，且 $D_{\tilde f}\subset J\subset I_1$ 零测，故 $D_2$ 亦零测，无论 $I_2$ 退化与否皆有 $\tilde f\vert_{I_2}\in R(I_2)$。
>
> **第 2 步（积分值相等，按交盒 $J$ 分三类）**：设两边均可积。
> - **情形 ①（$J=\varnothing$）**：此时 $E=\varnothing$，$\tilde f\equiv 0$，两积分均为 $0$。
> - **情形 ②（$J\ne\varnothing$ 且 $\lvert J\rvert=0$）**：$J$ 是退化闭盒，至少有一坐标分量 $r_0$ 固定为常数 $c$。对 $k=1,2$：若 $I_k$ 退化，一切和恒为 $0$；若 $I_k$ 非退化，对 $I_k$ 的任意分割 $P$，每个正体积子块在第 $r_0$ 维投影有正长度，必含第 $r_0$ 坐标不等于 $c$ 的点 $\xi_i\notin J$，在该点 $\tilde f(\xi_i)=0$（退化子块体积为 $0$）。按此选标记得 $\sigma(\tilde f;P,\xi)=0$，令 $\lambda(P)\to 0$ 得 $\int_{I_k}\tilde f=0$。两积分均为 $0$。
> - **情形 ③（$\lvert J\rvert>0$）**：此时 $I_1,I_2$ 均非退化。写 $J=\prod_{r=1}^n[\alpha_r,\beta_r]$（$\alpha_r<\beta_r$），$I_k=\prod_{r=1}^n[a_{k,r},b_{k,r}]$（$a_{k,r}\le\alpha_r<\beta_r\le b_{k,r}$）。对每个 $m\ge 1$，将每个 $[\alpha_r,\beta_r]$ 细分至每段长 $\le\frac{1}{m\sqrt{n}}$，构成 $J$ 的乘积网格 $P_m$ 并任选标记 $\xi_m$。
>   对 $k=1,2$，保留 $\alpha_r,\beta_r$ 及 $P_m$ 的原节点，并对所有正长度左余段 $[a_{k,r},\alpha_r]$（当 $a_{k,r}<\alpha_r$）与右余段 $[\beta_r,b_{k,r}]$（当 $\beta_r<b_{k,r}$）同样细分至每段长 $\le\frac{1}{m\sqrt{n}}$，得到 $I_k$ 的乘积网格 $P_{k,m}$。每块各边长均 $\le\frac{1}{m\sqrt{n}}$，故 $\lambda(P_{k,m})\le\frac1m\to 0$。落在 $J$ 内的子块恰为 $P_m$ 的块，沿用标记 $\xi_m$；对任一新增块 $\prod_{r=1}^n[u_r,v_r]\not\subset J$，至少有一维 $r$ 满足 $[u_r,v_r]\subset[a_{k,r},\alpha_r]$ 或 $[\beta_r,b_{k,r}]$ 且 $u_r<v_r$，故其**块中心**的第 $r$ 坐标 $\frac{u_r+v_r}{2}$ 严格小于 $\alpha_r$ 或大于 $\beta_r$，绝不落在 $J$ 内，其处 $\tilde f=0$。
>   给所有新增块取块中心构成 $(P_{1,m},\xi_{1,m})$ 与 $(P_{2,m},\xi_{2,m})$，外围块贡献皆为 $0$，于是
>
> $$
> \sigma(\tilde f;P_{1,m},\xi_{1,m})=\sigma(\tilde f;P_m,\xi_m)=\sigma(\tilde f;P_{2,m},\xi_{2,m}).
> $$
>
>   令 $m\to\infty$，由 $\lambda(P_{k,m})\to 0$ 与已知 $\tilde f\vert_{I_k}\in R(I_k)$，左右两端分别趋于 $\int_{I_1}\tilde f$ 与 $\int_{I_2}\tilde f$，由极限唯一性得两积分相等。$\blacksquare$

### 3.3 可求积集上的 Lebesgue 可积判据

定义好了一般有界集上的积分，但每次都把 $f$ 补零成 $\tilde f$ 再去算 $\tilde f$ 的全部不连续点太麻烦，因为补零往往会在边界 $\partial E$ 上添出一整圈新的跳变。如果 $E$ 本身可求积，这圈边界上的新跳变还用管吗？

> [!tip] 💡 直白讲：补零只会在国境线上添新间断
> 拿单位闭圆盘 $E=\overline{B}(0,1)$ 上的函数 $f(x,y)=x^2+y^2+1$ 来看：它在圆盘里处处连续，但补零成 $\tilde f$ 后，一跨过单位圆周就从 $2$ 跌到 $0$，整条圆周全成了 $\tilde f$ 的不连续点。
>
> 再看 $E$ 内部和外部：在圆盘外部 $\tilde f$ 局部恒为 $0$，处处连续；在圆盘内部 $\tilde f$ 和 $f$ 完全一样，不连续点一个不多、一个不少。补零添出来的额外间断，全都被关在边界 $\partial E$ 上。只要 $E$ 可求积，$\partial E$ 本身零测，这圈额外间断对可积性毫无影响，可不可积就只看 $f$ 自己。

在写出定理之前，先将两个记号明确分开：**$D_f\subset E$** 表示 $f:E\to\mathbb{R}$ **相对定义域 $E$**（子空间拓扑）的不连续点集，判别 $x_0\in E$ 处是否连续只看 $x\in E$ 靠近 $x_0$，不看 $E$ 之外的点；**$D_{\tilde f}\subset\mathbb{R}^n$** 则是零延拓 $\tilde f=f\chi_E$ 在全空间的不连续点集。

> [!info] 📐 Th 12.1.26（可求积集上的 Lebesgue 可积判据）
> 设 $E\subset\mathbb{R}^n$ **可求积**，$f:E\to\mathbb{R}$ **有界**。则
>
> $$
> f\in R(E)\iff D_f\text{ 是 Lebesgue 零测集（即 }\operatorname{Leb}(D_f)=0\text{）}.
> $$
>
> 记 $R(E)$ 为 $E$ 上全体 Riemann 可积函数的集合。

^th-12-1-26

> [!question] 🧭 入手
> - **最自然的想法**：把 $f$ 补零成全空间函数 $\tilde f=f\chi_E$，用双包含 $D_f\subset D_{\tilde f}\subset D_f\cup\partial E$ 夹住 $\tilde f$ 的不连续点集，再借外包闭盒把问题还原到 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|12-01 Th 12.1.13]]（闭盒上的 Lebesgue 可积判据）。
> - **为什么会这么想**：在 $\operatorname{ext}E$ 上 $\tilde f$ 局部恒为 $0$，在 $\operatorname{int}E$ 上 $\tilde f$ 与 $f$ 局部重合，所以补零唯一可能添出新间断的地方就是 $\partial E$。从双包含推出零测等价，直接调用 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（零测集的子集与有限并仍零测），绝不写「$\operatorname{Leb}(A)\le\operatorname{Leb}(B)$」这类数值不等式，因为这门课目前只定义了「零测」这一谓词，并没有给一般集合定义实数值的 Lebesgue 测度。
> - **为什么不选别的路**：不必在弯曲区域 $E$ 上从零重做网格和振幅和，借助零延拓复用闭盒定理省力得多；也不能指望两个方向都能省去「$E$ 可求积」——观察双包含就知道，「$\Rightarrow$」只用到左半边 $D_f\subset D_{\tilde f}$，对任意有界集都成立，但要让「$\Leftarrow$」对 $E$ 上所有有界函数都成立，就需要 $\operatorname{Leb}(\partial E)=0$，把边界上的额外间断压成零测。

顺着上面的思路先自己试着证出双包含 $D_f\subset D_{\tilde f}\subset D_f\cup\partial E$ 并完成双向推导，再展开核对：

> [!note]- 折叠证明：Th 12.1.26（双包含 + 零测集运算）
> 取一个包含 $E$ 的非退化有界闭盒 $I$，记 $\tilde f:=f\chi_E$。因 $f$ 有界，故 $\tilde f\vert_I$ 有界。
>
> **第 1 步（左包含 $D_f\subset D_{\tilde f}$）**：任取 $x_0\in E\setminus D_{\tilde f}$，则 $\tilde f$ 在 $x_0$ 处相对全空间 $\mathbb{R}^n$ 连续。因为 $f=\tilde f\vert_E$ 是 $\tilde f$ 在 $E$ 上的限制，限制保持连续性，故 $f$ 在 $x_0$ 处相对 $E$ 连续，即 $x_0\notin D_f$。取逆否得 $D_f\subset D_{\tilde f}$。
>
> **第 2 步（右包含 $D_{\tilde f}\subset D_f\cup\partial E$）**：任取 $x_0\in\mathbb{R}^n\setminus(D_f\cup\partial E)$。由全空间三分法，$x_0$ 必落在 $\operatorname{ext}E$ 或 $\operatorname{int}E$ 中：
> - 若 $x_0\in\operatorname{ext}E$，存在开球 $B(x_0,r)\subset E^c$，其上 $\tilde f\equiv 0$，故 $\tilde f$ 在 $x_0$ 处连续；
> - 若 $x_0\in\operatorname{int}E$，存在开球 $B(x_0,r)\subset E$，在该球上 $\tilde f$ 与 $f$ 完全重合；又 $x_0\notin D_f$，故 $f$ 在 $x_0$ 处相对 $E$ 连续，从而 $\tilde f$ 在 $x_0$ 处相对 $\mathbb{R}^n$ 连续。
>
> 两种情形皆得 $x_0\notin D_{\tilde f}$。取逆否得 $D_{\tilde f}\subset D_f\cup\partial E$。
>
> **第 3 步（归结到全空间间断集 $D_{\tilde f}$）**：由 [[#^def-12-1-24|Déf 12.1.24]]（有界集上积分定义）、[[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|12-01 Th 12.1.13]]（非退化闭盒上有界函数可积判据）以及 [[#^prop-12-1-25|Prop 12.1.25]] 证明第 1 步已证的 $\operatorname{Leb}(D_{\tilde f\vert_I})=0\iff\operatorname{Leb}(D_{\tilde f})=0$，有
>
> $$
> f\in R(E)\iff \tilde f\vert_I\in R(I)\iff \operatorname{Leb}(D_{\tilde f\vert_I})=0\iff \operatorname{Leb}(D_{\tilde f})=0.
> $$
>
> **第 4 步（双向推导）**：
> - **「$\Rightarrow$」**：若 $f\in R(E)$，则 $\operatorname{Leb}(D_{\tilde f})=0$。由 $D_f\subset D_{\tilde f}$ 与 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（零测集的子集仍零测），得 $\operatorname{Leb}(D_f)=0$（此方向未用到 $E$ 可求积）。
> - **「$\Leftarrow$」**：若 $\operatorname{Leb}(D_f)=0$，结合 $E$ 可求积知 $\operatorname{Leb}(\partial E)=0$。由 Lemme 12.1.7（零测集的有限并及子集仍零测），先得 $\operatorname{Leb}(D_f\cup\partial E)=0$，再由 $D_{\tilde f}\subset D_f\cup\partial E$ 得 $\operatorname{Leb}(D_{\tilde f})=0$，即 $f\in R(E)$。$\blacksquare$

> [!tip] 证明与应用里两个容易走错的地方
> - **不要把 $D_f$ 和 $D_{\tilde f}$ 混成一回事**：判定 $f$ 在边界点 $x_0\in E\cap\partial E$ 是否连续时，只能沿着 $E$ 里面的点逼近 $x_0$，不能从 $E$ 外面跨过来。例如 $[0,1]$ 上的常函数 $f\equiv 1$ 有 $D_f=\varnothing$，而 $D_{\tilde f}=\{0,1\}$。
> - **零测与可积都依赖所在空间维数 $\mathbb{R}^n$**：在 $\mathbb{R}^2$ 里取线段 $E=[0,1]\times\{0\}$，定义 $f(x,0):=\chi_{\mathbb{Q}}(x)$。虽然 $D_f=E$ 铺满整条线段，但线段在 $\mathbb{R}^2$ 中是二维零测集，所以 $f$ 在 $\mathbb{R}^2$ 中 Riemann 可积（二维积分为 $0$）；把同一个函数放回 $\mathbb{R}^1$ 的区间 $[0,1]$ 上，$D_f=[0,1]$ 不再是一维零测集，立刻不可积。

拆掉任何一条条件，定理都用不了：

> [!note] 📘 三个条件各管什么
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | $E$ 有界 | 取包含 $E$ 的非退化闭盒 $I$ | 积分定义本身无从建立 | $\mathbb{R}$ 上 $f\equiv 1$（装不进任何有界闭盒） |
> | $\operatorname{Leb}(\partial E)=0$（与有界合为可求积） | 第 4 步「$\Leftarrow$」压住边界额外间断 | 充分性失效，连续有界函数也未必可积（必要性仍成立） | $E=\mathbb{Q}\cap[0,1]$ 上 $f\equiv 1$：$D_f=\varnothing$，但零延拓 $\chi_E\vert_{[0,1]}$ 是 Dirichlet 函数，由 [[#^rq-12-1-19\|§1.2 注记]] 不可积 |
> | $f$ 有界 | 第 3 步调用闭盒版 Lebesgue 判据 | 充分性失效，连续函数在非紧可求积集上也未必可积（必要性下有界由可积推出） | $E=\,]0,1]$ 上 $f(x)=1/x$：$E$ 可求积且 $D_f=\varnothing$，但非退化外盒 $[0,1]$ 上 $\tilde f$ 无界，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5\|12-01 Prop 12.1.5]] 不可积 |

> [!example] 📝 例题（闭圆盘上的分段函数可积性）
> 设 $E=\overline{B}(0,1)\subset\mathbb{R}^2$，定义 $f(x,y)=1$（当 $y\ge x$）与 $f(x,y)=x^2+y^2$（当 $y<x$）。判断 $f\in R(E)$ 是否成立。

> [!success]- 提示与答案
> **答案速览**：$f\in R(E)$。按三步核对——圆盘可求积、函数有界、相对不连续点全落在对角线段 $y=x$ 上，无需管圆周上的补零跳跃。
>
> 1. 由 [[#2.1 可求积集|§2.1]]，二维闭球 $E=\overline{B}(0,1)$ 可求积。
> 2. 在 $E$ 上显然 $0\le f(x,y)\le 1$，故 $f$ 有界。
> 3. 在相对开集 $E\cap\{y>x\}$ 与 $E\cap\{y<x\}$ 上 $f$ 均连续，故 $D_f\subset\{(x,x):x\in[-1,1]\}$。右边是连续函数 $x\mapsto x$ 在闭区间 $[-1,1]$ 上的图像，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-9|12-01 Prop 12.1.9]] 与 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|Lemme 12.1.7]] 知 $\operatorname{Leb}(D_f)=0$。
>
> 由 [[#^th-12-1-26|Th 12.1.26]] 即得 $f\in R(E)$。

> [!summary] 🔁 总结
> - **核心信号**：问「$f$ 在 $E$ 上能不能积」，先看 $f$ 有没有界（无界就不可积）；有界时，$E$ 可求积就查 $D_f$ 是否零测，$E$ 不可求积就改查零延拓的不连续点集 $D_{\tilde f}$ 是否零测。
> - **后面在哪再用**：后面的 [[#6 综合例题：抛物线下方区域的体积与可积性|§6 综合例题]] 与 [[12-03-Fubini定理|12-03 Fubini 定理]] 中，判断一般弯曲区域上函数可积都要直接调用它。

### 3.4 常数 1 可积与可求积的等价

把常函数 $1$ 放进刚建立的有界集积分框架里，就正式把「可求积集」和「$1$ 可积」连成充要条件。

> [!info] 📐 Cor 12.1.27（常数 1 可积当且仅当可求积）
> 设 $E\subset\mathbb{R}^n$ 有界。常值函数 $1$ 在 $E$ 上 Riemann 可积，当且仅当 $E$ 是可求积集：
>
> $$
> 1\in R(E)\iff E\text{ 可求积（即 }\operatorname{Leb}(\partial E)=0\text{）}.
> $$

^cor-12-1-27

**证明.** 这里不能拿 [[#^th-12-1-26|Th 12.1.26]] 去证「$\Rightarrow$」，因为那条定理预先假设了 $E$ 可求积。直接回到 [[#^def-12-1-24|Déf 12.1.24]]，取包含 $E$ 的非退化闭盒 $I$，注意到 $1\cdot\chi_E=\chi_E$，于是

$$
1\in R(E)\iff \chi_E\vert_I\in R(I)\iff \operatorname{Leb}(\partial E)=0,
$$

第二步来自 [[#^rq-12-1-19|§1.2 注记]]（经由 [[#^prop-12-1-19|Prop 12.1.19]] 的 $D_{\chi_E}=\partial E$）。因为已知 $E$ 有界，右端按 [[#^def-12-1-20|Déf 12.1.20]] 恰为 $E$ 可求积。$\blacksquare$

同理，任意非零常数 $c\ne 0$ 在有界集 $E$ 上可积都等价于 $E$ 可求积；只有常函数 $0$ 例外——哪怕在不可求积集 $\mathbb{Q}\cap[0,1]$ 上，零函数补零后仍恒为 $0$，所以 $0\in R(\mathbb{Q}\cap[0,1])$ 而 $1\notin R(\mathbb{Q}\cap[0,1])$。

---

## 4 Jordan 测度、Jordan 零测与内外逼近

既然对可求积集恒有 $1\in R(E)$，现在可以给一般弯曲区域定义体积，并把「有限个盒子覆盖」的 Jordan 观点与「可数个盒子覆盖」的 Lebesgue 观点对照清楚。

### 4.1 Jordan 体积

> [!note] 📘 Déf 12.1.28（Jordan 体积 / 测度，*volume* / *mesure de Jordan*）
> 设 $E\subset\mathbb{R}^n$ 为可求积集。定义 $E$ 的**体积**（或 **Jordan 测度**）为
>
> $$
> \mu(E):=\int_E 1\,dx.
> $$
>
> 特别地，若 $E$ 是闭 $n$ 维区间（闭盒）$I$，则 $\mu(I)=\lvert I\rvert$。

^def-12-1-28

核对一下新定义与上篇盒体积 $\lvert I\rvert$ 的一致性和几种常见情形：
- **非退化闭盒 $I$**：直接取外盒就是 $I$ 自身，任意带点分割下 $\sigma(1;P,\xi)=\sum_i\lvert I_i\rvert=\lvert I\rvert$，故 $\mu(I)=\lvert I\rvert$。
- **退化闭盒 $I$**：取含 $I$ 的非退化闭盒 $I'$，因 $I$ 至少有一维固定，对 $I'$ 的任意分割，每块正体积子块里都能选到落在 $I$ 之外的标记（$\chi_I=0$），该带点分割的 Riemann 和恒为 $0$，而 $I$ 可求积保证了极限存在，故 $\mu(I)=0=\lvert I\rvert$。
- **开盒与半开盒**：设 $\operatorname{int}I\subset E\subset I$（$I$ 非退化），$E$ 可求积；在 $I$ 的任意分割中给每个非退化子块取**块中心**，中心必落在 $\operatorname{int}I\subset E$ 内，故 $\sigma(\chi_E;P,\xi)=\lvert I\rvert$，取极限即得 $\mu(E)=\lvert I\rvert$。
- **不可求积集**：对 $\mathbb{Q}\cap[0,1]$ 这类不可求积集，$1\notin R(E)$，因此 $\mu(E)$ **没有定义**（不是等于 $0$）。

### 4.2 Jordan 零测与 Lebesgue 零测

上篇定义 Lebesgue 零测集时，允许使用**至多可数个**总体积任意小的盒子盖住集合。如果只允许使用**有限个**盒子，就得到更强的 Jordan 零测概念。

> [!note] 📘 Déf 12.1.29（Jordan 零测集，*ensemble de mesure de Jordan nulle*）
> 设 $E\subset\mathbb{R}^n$。若对任意 $\varepsilon>0$，存在**有限个** $n$ 维有界区间 $I_1,\dots,I_k$，使得
>
> $$
> E\subset\bigcup_{j=1}^k I_j\qquad\text{且}\qquad\sum_{j=1}^k\lvert I_j\rvert<\varepsilon,
> $$
>
> 则称 $E$ 为 **Jordan 零测集**（亦称 **Jordan 零容**）。

^def-12-1-29

留意两处细节。第一，有限个有界盒子之并自动有界，所以任何 Jordan 零测集必然有界——平面上的直线 $\mathbb{R}\times\{0\}$ 是可数条单位线段之并，因而是 Lebesgue 零测集，但无界，不是 Jordan 零测集。第二，量词顺序是「先给 $\varepsilon>0$，再允许挑选有限个盒子 $k=k(\varepsilon)$」：以三分 Cantor 集 $C\subset[0,1]$ 为例，第 $m$ 层留下 $2^m$ 个闭区间，总长 $(\frac23)^m\to 0$，所以 $C$ 是 Jordan 零测集；但若把盒数先固定成常数 $k$，任取 $C$ 中 $k+1$ 个不同点（最小间距 $\delta>0$），任何总长 $<\delta$ 的 $k$ 个区间最多盖住其中 $k$ 个点，绝盖不住 $C$。

什么时候「可数覆盖」能压成「有限覆盖」？在紧集（有界闭集）上一定可以；而对一般有界集（哪怕不闭，如 $\{1/j:j\ge 1\}$），要看的是它的闭包 $\overline{E}$ 是否为 Lebesgue 零测集（见紧接的等价刻画）。

> [!info] 📐 Cor 12.1.30（紧集上两种零测等价）
> 设 $K\subset\mathbb{R}^n$ 为紧集。则
>
> $$
> K\text{ 是 Jordan 零测集}\iff K\text{ 是 Lebesgue 零测集}.
> $$
>
> **注记**：一般而言，Jordan 零测集严格少于 Lebesgue 零测集。

^cor-12-1-30

正向对任意集合都成立（有限族本就是至多可数族）；反向直接接力 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-11|12-01 Lemme 12.1.11]]（紧集零测等价于存在总体积任意小的有限开盒覆盖）。进一步，对一般有界集（未必闭），Jordan 零测还有两条极有用的等价刻画：

> [!info] 📐 命题（有界集 Jordan 零测的三种等价刻画）
> 设 $E\subset\mathbb{R}^n$ 有界。以下三条等价：
> 1. $E$ 是 Jordan 零测集；
> 2. 闭包 $\overline{E}$ 是 Lebesgue 零测集；
> 3. $E$ 可求积且 $\mu(E)=0$。

^prop-jordan-null-eq

思路很清楚：把有限覆盖盒取闭包（体积不变），有限个闭盒之并仍闭，就自动吃进 $\overline{E}$；反过来，$\mu(E)=0$ 时直接用总体积小于 $\varepsilon$ 的上和子块就能盖住 $E$。

> [!note]- 折叠证明：Cor 12.1.30 与有界集 Jordan 零测三等价刻画
> **证 Cor 12.1.30**：有限盒族本身至多可数，故 Jordan 零测无条件蕴含 Lebesgue 零测。反之，设 $K$ 紧且 Lebesgue 零测，给定 $\varepsilon>0$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-11|12-01 Lemme 12.1.11]] 存在有限个开盒 $J_1,\dots,J_r$ 使 $K\subset\bigcup_{j=1}^r J_j$ 且 $\sum_{j=1}^r\lvert J_j\rvert<\varepsilon$；取闭包 $I_j:=\overline{J_j}$ 不改体积，即得有限闭盒覆盖，故 $K$ 是 Jordan 零测集。
>
> **证有界集三等价刻画**：
> - **$(1)\Rightarrow(2)$**：给定 $\varepsilon>0$，取有限盒 $I_1,\dots,I_k$ 覆盖 $E$ 且 $\sum\lvert I_j\rvert<\varepsilon$。取闭包 $\overline{I_1},\dots,\overline{I_k}$（体积不变），有限个闭集之并仍为闭集且包含 $E$，故包含最小闭超集 $\overline{E}$。因此 $\overline{E}$ 是 Jordan 零测集，进而 Lebesgue 零测。
> - **$(2)\Rightarrow(1)$**：因 $E$ 有界，闭包 $\overline{E}$ 有界闭故紧。由 [[#^cor-12-1-30|Cor 12.1.30]] 得 $\overline{E}$ 为 Jordan 零测集，其子集 $E$ 自动为 Jordan 零测集。
> - **$(2)\Rightarrow(3)$**：由 $\partial E\subset\overline{E}$ 及 $E\subset\overline{E}$ 知 $\operatorname{Leb}(\partial E)=0$ 且 $\operatorname{Leb}(E)=0$，故 $E$ 可求积。取非退化闭盒 $I\supset E$，则 $\chi_E\vert_I\in R(I)$；对 $I$ 任取步长 $\lambda(P_k)\to 0$ 的分割列 $P_k$，其中每个非退化子块 $K$ 均非零测集（[[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]），故 $K\not\subset E$，可取标记 $\xi_K\in K\setminus E$ 使 $\chi_E(\xi_K)=0$（退化子块体积为 $0$），恒得 $\sigma(\chi_E;P_k,\xi^{(k)})=0$，令 $k\to\infty$ 即得 $\mu(E)=\int_I\chi_E=0$。
> - **$(3)\Rightarrow(1)$**：若 $E$ 可求积且 $\mu(E)=0$，在非退化闭盒 $I\supset E$ 上由 12-01 Th 12.1.17 有 $\overline{J}(\chi_E)=\mu(E)=0$。对任意 $\varepsilon>0$，取 $I$ 的分割 $P=\{K_1,\dots,K_m\}$ 使 $S(\chi_E,P)<\varepsilon$。所有满足 $K_i\cap E\ne\varnothing$ 的子块恰构成覆盖 $E$ 的有限个闭盒，总体积为 $S(\chi_E,P)<\varepsilon$，故 $E$ 是 Jordan 零测集。$\blacksquare$

下面这道经典反例一针见血地拉开两种零测的差距，也正面回答了开头关于 $\mathbb{Q}\cap[0,1]$ 的疑问。

> [!danger] ✗ 反例：$\mathbb{Q}\cap[0,1]$ 是 Lebesgue 零测集，但不是 Jordan 零测集
> 由 [[12-01-多元Riemann积分与Lebesgue可积判据#^ex-3-1-1|12-01 §3.1 例题]]，$\mathbb{Q}\cap[0,1]$ 可数，给第 $k$ 个有理数罩上长 $\frac{\varepsilon}{2^{k+1}}$ 的小区间，可数个区间总长 $\frac{\varepsilon}{2}<\varepsilon$，故它是 **Lebesgue 零测集**。
>
> 反设 $E=\mathbb{Q}\cap[0,1]$ 是 Jordan 零测集。取 $\varepsilon=1$，存在**有限个**有界区间 $I_1,\dots,I_N$ 使 $E\subset\bigcup_{j=1}^N I_j$ 且 $\sum_{j=1}^N\lvert I_j\rvert<1$。对每个区间取闭包 $K_j:=\overline{I_j}$，长度不变（$\lvert K_j\rvert=\lvert I_j\rvert$）。
>
> 因为**有限个闭集之并依然是闭集**，而 $\overline{E}=[0,1]$ 是包含 $E$ 的最小闭集，所以必有 $[0,1]=\overline{E}\subset\bigcup_{j=1}^N K_j$。再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-1-bis|12-01 Lemme 12.1.1-bis]]（体积有限次可加性）得
>
> $$
> 1=\lvert[0,1]\rvert\le\sum_{j=1}^N\lvert K_j\rvert=\sum_{j=1}^N\lvert I_j\rvert<1,
> $$
>
> 矛盾。因此 $\mathbb{Q}\cap[0,1]$ 不是 Jordan 零测集。

^ce-q-jordan

可数个闭区间之并未必闭，所以 Lebesgue 零测能绕开稠密点集的闭包；有限个闭区间之并必为闭集，所以 Jordan 零测躲不开闭包。把两种零测放在一张表里对照：

| 对比维度 | Lebesgue 零测 | Jordan 零测（零容） | 标杆例子 |
|---|---|---|---|
| 覆盖盒子个数 | 至多可数个，总体积 $<\varepsilon$ | 有限个，总体积 $<\varepsilon$（个数随 $\varepsilon$ 变） | 三分 Cantor 集两者都满足 |
| 对闭包是否敏感 | 不敏感（$E$ 零测不要求 $\overline{E}$ 零测） | 极敏感（有界集上等价于 $\overline{E}$ 零测） | $\mathbb{Q}\cap[0,1]$ 仅满足左栏 |
| 是否自动有界 | 否 | 是（有限个有界盒之并有界） | $\mathbb{R}\times\{0\}\subset\mathbb{R}^2$ 仅满足左栏 |
| 紧集上关系 | 与右栏等价（[[#^cor-12-1-30\|Cor 12.1.30]]） | 与左栏等价；一般情形严格更小 | 紧集 $\{0\}\cup\{1/j\}$ 两者都满足 |

### 4.3 Jordan 可测与可求积的等价

如果不用 Lebesgue 零测，而纯用有限覆盖（Jordan 零测）来限制边界，就得到 Camille Jordan 原本的定义。

> [!note] 📘 Déf 12.1.31（Jordan 可测集，*mesurable au sens de Jordan*）
> 设 $E\subset\mathbb{R}^n$。若 $E$ 有界且其边界 $\partial E$ 是 Jordan 零测集，则称 $E$ 为 **Jordan 可测集**。

^def-12-1-31

> [!info] 📐 Prop 12.1.32（Jordan 可测与可求积等价）
> 对任意子集 $E\subset\mathbb{R}^n$，$E$ 是 Jordan 可测集当且仅当 $E$ 是可求积集。

^prop-12-1-32

**证明.** 两个定义都首先要求 $E$ 有界。当 $E$ 有界时，边界 $\partial E=\overline{E}\cap\overline{E^c}$ 既闭又有界，因而是紧集；直接对紧集 $K=\partial E$ 应用 [[#^cor-12-1-30|Cor 12.1.30]]（紧集上两种零测等价），立得「$\partial E$ 是 Jordan 零测集 $\iff\partial E$ 是 Lebesgue 零测集」。$\blacksquare$

从此「可求积集」与「Jordan 可测集」完全同义，而且只要 $E$ 可求积，它的紧边界 $\partial E$ 立刻就能被总体积任意小的**有限个**盒子盖住。

### 4.4 内外多面体逼近

把指示函数 $\chi_E$ 放进 [[12-01-多元Riemann积分与Lebesgue可积判据#5.3 Darboux 可积判据|12-01 §5.3 Darboux 上下和]]，立刻就能看见 Jordan 体积最直观的几何画面：拿方格纸从里外两头去夹一个图形。

> [!note] 📘 Rq 12.1.33（内外多面体逼近，*polyèdre inscrit / circonscrit*）
> 设 $E\subset\mathbb{R}^n$ 有界，$I$ 为包含 $E$ 的非退化闭盒，$P=\{I_1,\dots,I_k\}$ 是 $I$ 的分割。对 $\chi_E$，每个子块上的下确界 $m_i=1\iff I_i\subset E$，上确界 $M_i=1\iff I_i\cap E\ne\varnothing$，故
>
> $$
> s(\chi_E,P)=\sum_{i:\,I_i\subset E}\lvert I_i\rvert,\qquad S(\chi_E,P)=\sum_{i:\,I_i\cap E\ne\varnothing}\lvert I_i\rvert.
> $$
>
> - $s(\chi_E,P)$ 是所有整块含于 $E$ 的网格子块之并（**内接多面体**）的体积；
> - $S(\chi_E,P)$ 是所有与 $E$ 相交的网格子块之并（**外接多面体**）的体积。
>
> 当 $E$ 可求积时，$\lambda(P)\to 0$ 时内外估值趋于同一极限 $\mu(E)$；当 $E$ 不可求积时，上下积分不等，内外逼近不重合，Jordan 体积无法定义。

^rq-12-1-33

![[analyse-jordan-polyhedra.svg|780]]

看上面那张图：把闭单位圆盘 $E=\overline{B}(0,1)$ 放进正方形 $[-1,1]^2$。在 $10\times 10$ 网格下，每格面积 $\frac{1}{25}=0.04$：整块落在圆盘里的蓝色格子有 $60$ 块，构成内接多面体，$s=\frac{12}{5}=2.40$；跨过圆周的红色格子有 $28$ 块，此外还有 $8$ 块橙色格子仅在一个角点（如 $(\frac45,\frac35)$ 处）刚好碰到圆周——闭块相交照样算进外接多面体，于是外接多面体共 $60+36=96$ 格，$S=\frac{96}{25}=3.84$，两者之差 $S-s=\frac{36}{25}=1.44$ 恰好是全部 $36$ 块混合格的面积。

把网格加密到 $20\times 20$（每格面积 $0.01$），内含格子增至 $276$ 块（$s=2.76$），混合块虽增至 $76$ 块（仍含 $8$ 块角接触格），但总面积缩成 $S-s=\frac{19}{25}=0.76$（$S=3.52$），内估与外估同步把圆面积 $\pi$ 越夹越紧。

留意一处易混的局部记号：单个跨边界混合块上的局部上确界是 $M_i=1$、局部下确界是 $m_i=0$，而 $S(\chi_E,P)$ 和 $s(\chi_E,P)$ 则是把全部子块的 $M_i\lvert I_i\rvert$ 或 $m_i\lvert I_i\rvert$ 求和后的全局体积。

拿不可求积的 $\mathbb{Q}\cap[0,1]\subset[0,1]$ 来对照：任何非退化小闭区间里既含无理数又含有理数，因此没有任何非退化子块整块含于 $E$（删去零长退化块后内接多面体为空），恒有 $s(\chi_E,P)\equiv 0$；而每个非退化子块都与 $E$ 相交，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-drop-deg|12-01 退化子块消去引理]] 恒有 $S(\chi_E,P)\equiv 1$。无论网格怎么加密，内估 $0$ 与外估 $1$ 永远差着 $1$。

为什么只要 $\partial E$ 零测，跨边界混合块的总面积 $S(\chi_E,P)-s(\chi_E,P)$ 就一定缩向 $0$？把同时满足 $I_i\cap E\ne\varnothing$ 与 $I_i\not\subset E$ 的块叫做**混合块**，下面这条几何引理给出严格证明：

> [!note]- 折叠证明：几何引理（混合块必碰 $\partial E$，边界零测推 $S-s\to 0$）
> **1. 每个混合块必与 $\partial E$ 相交**：反设某闭块 $I_i$ 满足 $I_i\cap\partial E=\varnothing$，则由全空间三分法 $I_i\subset\operatorname{int}E\cup\operatorname{ext}E$。闭盒 $I_i$ 是凸集因而连通，而 $\operatorname{int}E$ 与 $\operatorname{ext}E$ 是不交开集，故 $I_i$ 只能整块落在一侧（$I_i\subset\operatorname{int}E\subset E$ 或 $I_i\subset\operatorname{ext}E\subset E^c$），不可能是混合块。（注意反方向不成立：外部闭块 $[1,2]$ 碰到 $E=\,]0,1[$ 的边界点 $1$，但整块落在 $E^c$ 中，不是混合块。）
>
> **2. 若 $\operatorname{Leb}(\partial E)=0$，则 $\lambda(P)\to 0$ 时 $S(\chi_E,P)-s(\chi_E,P)\to 0$**：若 $\partial E=\varnothing$，由第 1 条无混合块，$S-s\equiv 0$。若 $\partial E\ne\varnothing$，因 $E$ 有界知 $\partial E$ 为非空紧零测集。给定 $\varepsilon>0$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-11|12-01 Lemme 12.1.11]] 取有限有界开盒 $J_1,\dots,J_r$ 使 $\partial E\subset U:=\bigcup_{j=1}^r J_j$ 且 $\sum_{j=1}^r\lvert J_j\rvert<\varepsilon$。因 $U$ 有界，闭集 $F:=\mathbb{R}^n\setminus U$ 非空且与非空紧集 $\partial E$ 不交，定义欧氏间距 $d:=\operatorname{dist}(\partial E,F):=\inf\{\lVert x-y\rVert:x\in\partial E,\,y\in F\}$，必有 $d>0$（否则取 $x_j\in\partial E,\,y_j\in F$ 使 $\lVert x_j-y_j\rVert\to 0$，由 $\partial E$ 紧抽收敛子列 $x_{j_l}\to x^*\in\partial E$，则 $y_{j_l}\to x^*$，由 $F$ 闭得 $x^*\in F$，与 $\partial E\cap F=\varnothing$ 矛盾）。当分割步长（最大子块欧氏直径）$\lambda(P)<d$ 时，每个混合块既碰 $\partial E$ 又欧氏直径 $<d$，故整块含于 $U$ 内。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-1-bis|12-01 Lemme 12.1.1-bis]]（有限覆盖比较）得
>
> $$
> S(\chi_E,P)-s(\chi_E,P)=\sum_{i:\,I_i\text{ 混合}}\lvert I_i\rvert\le\sum_{j=1}^r\lvert J_j\rvert<\varepsilon.\qquad\blacksquare
> $$

> [!summary] 🔁 可求积集的四种等价刻画
> 对有界集 $E\subset\mathbb{R}^n$（装在非退化闭盒 $I$ 中），以下四条完全等价：
> 1. $E$ 可求积：$\operatorname{Leb}(\partial E)=0$（[[#^def-12-1-20|Déf 12.1.20]]）；
> 2. $E$ Jordan 可测：$\partial E$ 是 Jordan 零测集（[[#^prop-12-1-32|Prop 12.1.32]]）；
> 3. 常数 $1$ 可积：$1\in R(E)$，即 $\chi_E\vert_I\in R(I)$（[[#^cor-12-1-27|Cor 12.1.27]]）；
> 4. 内外多面体逼近重合：$\lim_{\lambda(P)\to 0}s(\chi_E,P)=\lim_{\lambda(P)\to 0}S(\chi_E,P)$（[[#^rq-12-1-33|Rq 12.1.33]]）。

---

## 5 几乎处处与多元积分的性质

有了一般有界集上的积分和 Jordan 体积，现在引入「几乎处处」语言，建立多元积分的完整运算与估计体系。

### 5.1 几乎处处与零积分基本引理

> [!note] 📘 Déf 12.1.34（几乎处处，*presque partout*, p.p.）
> - a) 沿用前文记号，若 $E\subset\mathbb{R}^n$ 是 Lebesgue 零测集，记作 $\operatorname{Leb}(E)=0$（教材与文献中也记作 $\mathcal{L}(E)=0$；注意它只是「$E$ 为零测集」这一谓词的整体简写）。
> - b) 若某条性质 $\mathcal{P}$ **不成立**的点组成的集合是 Lebesgue 零测集，称 $\mathcal{P}$ **几乎处处成立**（简记 **p.p.**）。
>
> 特别地，对 $f,g:E\to\mathbb{R}$，写 $f=g$ p.p. 于 $E$ 表示 $\operatorname{Leb}\{x\in E:f(x)\ne g(x)\}=0$。

^def-12-1-34

这个概念与概率论里的「几乎必然（p.s.，见 [[PD-11-依概率收敛与强大数定律|PD-11]]）」逻辑相同，只是底层测度换成了 $\mathbb{R}^n$ 中的 Lebesgue 零测。留意例外集不必可数：三分 Cantor 集 $C$ 不可数但零测，因此 $\chi_C=0$ p.p. 依然成立。

下面四条引理把「几乎处处为零」与「非负保号」接进积分里，先用一张表把前提、结论和核心理由合在一起看：

> [!info] 📐 Lemme 12.1.35 a)–d)（零积分与保号基本引理）
> | 编号 | 前提 | 结论 | 一句理由 |
> |---|---|---|---|
> | **a)** | 闭盒 $I$，$f\in R(I)$，$f=0$ p.p. 于 $I$ | $\displaystyle\int_I f(x)\,dx=0$ | 零测集不含非退化闭盒，每个非退化块都能挑出 $f=0$ 的标记；退化块体积为 $0$，标记随便取 |
> | **b)** | 有界集 $E$（不须可求积），$f\in R(E)$，$f=0$ p.p. 于 $E$ | $\displaystyle\int_E f(x)\,dx=0$ | 零延拓 $\tilde f$ 在非退化外盒上同样 p.p. 为 $0$，直接套 a) |
> | **c)** | 闭盒 $I$，$f\in R(I)$，$f\ge 0$ | $\displaystyle\int_I f(x)\,dx\ge 0$ | 每个 Riemann 和非负，极限保持非负 |
> | **d)** | **非退化**闭盒 $I$（$\lvert I\rvert>0$），$f\in R(I)$，$f\ge 0$，且存在连续点 $x_0\in I$ 使 $f(x_0)>0$ | $\displaystyle\int_I f(x)\,dx>0$ | 连续性在 $x_0$ 旁给出正体积小盒 $I_0\subset I$，其上 $f\ge\frac12 f(x_0)$，下和为正 |

^lem-12-1-35-ad

> [!note]- 折叠证明：Lemme 12.1.35 a)–d)（零前向引用）
> **证 a)**：若 $\lvert I\rvert=0$，一切和恒为 $0$，平凡成立。下设 $I$ 非退化，记 $Z:=\{x\in I:f(x)\ne 0\}$，已知 $\operatorname{Leb}(Z)=0$。对 $I$ 的任意分割 $P=\{I_1,\dots,I_k\}$：每个非退化块 $I_i$ 不是零测集（[[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]），故 $I_i\not\subset Z$，可取 $\xi_i\in I_i\setminus Z$ 使 $f(\xi_i)=0$；退化块任取标记，体积本为 $0$。如此构造的带点分割恒有 $\sigma(f;P,\xi)=0$。由已知 $f\in R(I)$，令 $\lambda(P)\to 0$ 得 $\int_I f=0$。
>
> **证 b)**：取含 $E$ 的非退化闭盒 $I$，则 $\tilde f=f\chi_E\in R(I)$，且 $\{x\in I:\tilde f(x)\ne 0\}=\{x\in E:f(x)\ne 0\}$ 零测，对 $\tilde f$ 用 a) 立得 $\int_E f=\int_I\tilde f=0$。
>
> **证 c)**：任意带点分割下 $\sigma(f;P,\xi)=\sum_{i=1}^k f(\xi_i)\lvert I_i\rvert\ge 0$，令 $\lambda(P)\to 0$ 由极限保号性得 $\int_I f\ge 0$。
>
> **证 d)**：设 $I=\prod_{r=1}^n[a_r,b_r]$，每维 $a_r<b_r$。因 $f$ 在 $x_0\in I$ 处相对 $I$ 连续且 $f(x_0)>0$，存在 $\delta>0$ 使对一切满足 $\max_r\lvert y_r-x_{0,r}\rvert\le\delta$ 的 $y\in I$ 均有 $f(y)\ge\frac{f(x_0)}{2}$。定义小闭盒
>
> $$
> I_0:=I\cap\prod_{r=1}^n[x_{0,r}-\delta,x_{0,r}+\delta]=\prod_{r=1}^n[\alpha_r,\beta_r],
> $$
>
> 其中 $\alpha_r:=\max(a_r,x_{0,r}-\delta)$、$\beta_r:=\min(b_r,x_{0,r}+\delta)$。即使 $x_0$ 落在 $\partial I$ 上，每维长度 $\beta_r-\alpha_r\ge\min(\delta,b_r-a_r)>0$，故 $\lvert I_0\rvert>0$。把每维端点 $\{a_r,\alpha_r,\beta_r,b_r\}$ 去重升序排列得 $I$ 的网格分割 $P$，$I_0$ 恰为其中一块。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]] 知 $f$ 有界，再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-17|Th 12.1.17]]（Darboux 判据，下积分记作 $\underline{J}(f)$）与其余块上 $m_i\ge 0$，直接得到
>
> $$
> \int_I f(x)\,dx=\underline{J}(f)\ge s(f,P)\ge\frac{f(x_0)}{2}\lvert I_0\rvert>0.\qquad\blacksquare
> $$

用这四条引理时，三个前提一个都不能省：第一，「几乎处处为零推积分为零」要求先确认 $f$ 可积，Dirichlet 函数 $\chi_{\mathbb{Q}\cap[0,1]}$ 虽几乎处处为零却不可积，谈不上积分为 $0$；第二，「连续正点推积分为正」必须要求 $I$ 非退化，在二维退化线段 $[0,1]\times\{0\}$ 上 $f\equiv 1$ 连续恒正，二维积分却为 $0$；第三，同一结论也要求 $f$ 在 $x_0$ 连续，$[0,1]$ 上单点尖峰 $\chi_{\{1/2\}}$ 在 $\frac12$ 处取 $1>0$，积分仍为 $0$。

### 5.2 非负函数积分为零推几乎处处为零

刚才的 [[#^lem-12-1-35-ad|Lemme 12.1.35]]（几乎处处为零推积分为零）给出的是正向结论。反过来，知道一个非负可积函数的积分等于 $0$，能倒推出什么？这是全篇最核心的引擎之一，后面的区域可加性、中值定理和商空间 $L^1$ 范数都要靠它。

> [!tip] 💡 直白讲：非负函数积分为 0，它敢在连续点抬头吗？
> ![[analyse-positive-bump.svg|780]]
>
> 看上面那张图。在非退化闭盒上，只要非负函数 $f$ 在某个连续点 $x_0$ 处严格大于 $0$（左图），连续性就在 $x_0$ 周围留出一块底面积 $\lvert I_0\rvert>0$、高 $\frac12 f(x_0)$ 的蓝色实心小柱体，总积分不可能等于 $0$。反过来，若总积分恰好是 $0$，$f$ 就只能在间断点处偷偷冒头（右图的孤立尖峰）。而 $f$ 可积说明它的不连续点集 $D_f$ 本来就是零测集，所有非零点就被关进了零测集里。

> [!info] 📐 Lemme 12.1.35 e)（非负积分为零推几乎处处为零）
> - **闭盒版**：设 $I\subset\mathbb{R}^n$ 为有界闭盒，$f\in R(I)$，$f\ge 0$。若 $\displaystyle\int_I f(x)\,dx=0$，则 $f=0$ p.p. 于 $I$。
> - **一般有界集版**：设 $E\subset\mathbb{R}^n$ **有界**（不要求可求积），$f\in R(E)$，$f\ge 0$。若 $\displaystyle\int_E f(x)\,dx=0$，则 $f=0$ p.p. 于 $E$。

^lem-12-1-35-e

> [!question] 🧭 入手
> - **最自然的想法**：先单独处理退化闭盒（它本身就是零测集，结论自动成立）；在非退化闭盒上，对 [[#^lem-12-1-35-ad|Lemme 12.1.35]] 的严格正性结论取逆否，得出 $f$ 在每个连续点都等于 $0$，也就是 $\{f\ne 0\}\subset D_f$，再由 Lebesgue 可积判据知 $D_f$ 零测，子集仍零测。最后把零延拓 $\tilde f\ge 0$ 放进非退化外盒，立刻推出一般有界集版本。
> - **为什么会这么想**：手头刚证好的严格正性（非退化盒上连续正点推正积分），取逆否后恰好把全部非零点送进 $D_f$；而前提 $f\in R(I)$ 经 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|12-01 Th 12.1.13]] 给出的又正好是 $\operatorname{Leb}(D_f)=0$，两段严密接上。
> - **为什么不选别的路**：在实分析里常见对超水平集 $\{f>1/k\}$ 写 Chebyshev 型不等式 $\int_I f\ge\frac1k\operatorname{Leb}(\{f>1/k\})$，但本课没有给一般集合定义实数值的 Lebesgue 测度，不能直接套用。（在 $f\ge 0$、$\int_I f=0$ 的前提下，也可以用上和直接证每个 $\{f>1/k\}$ 都是 Jordan 零测集，再取可数并。）走连续点反证配 Lebesgue 判据，只用「零测」概念就能一步到位。

顺着上面的思路先自己试写一遍，再展开核对：

> [!note]- 折叠证明：Lemme 12.1.35 e)（闭盒版与一般有界集版）
> **闭盒版**：
> 1. 若 $I$ 退化（$\lvert I\rvert=0$），则 $I$ 自身是 Lebesgue 零测集，故子集 $\{x\in I:f(x)\ne 0\}\subset I$ 自动零测，即 $f=0$ p.p. 于 $I$。
> 2. 若 $I$ 非退化（$\lvert I\rvert>0$），任取 $f$ 的一个连续点 $x_0\in I\setminus D_f$。若 $f(x_0)>0$，由非退化闭盒上的 [[#^lem-12-1-35-ad|Lemme 12.1.35 d)]]（连续正点推积分为正）将推出 $\int_I f>0$，与已知 $\int_I f=0$ 矛盾。结合 $f\ge 0$，必有 $f(x_0)=0$。取逆否包含得
>
> $$
> \{x\in I:f(x)\ne 0\}\subset D_f.
> $$
>
>    因 $I$ 非退化且 $f\in R(I)$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]] 知 $f$ 有界，再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|12-01 Th 12.1.13]]（Lebesgue 可积判据）得 $\operatorname{Leb}(D_f)=0$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|Lemme 12.1.7]]（零测集的子集仍零测）得 $\operatorname{Leb}\{x\in I:f(x)\ne 0\}=0$，即 $f=0$ p.p. 于 $I$。
>
> **一般有界集版**：取包含有界集 $E$ 的非退化闭盒 $I$。由 $f\in R(E)$ 与 $f\ge 0$，零延拓 $\tilde f=f\chi_E$ 满足 $\tilde f\in R(I)$、$\tilde f\ge 0$ 且 $\int_I\tilde f=\int_E f=0$。由刚证的闭盒版得 $\tilde f=0$ p.p. 于 $I$；又 $\{x\in E:f(x)\ne 0\}=\{x\in I:\tilde f(x)\ne 0\}$，故 $f=0$ p.p. 于 $E$。$\blacksquare$

> [!tip] 证明与应用里两个容易走错的地方
> - **别漏掉退化盒情形**：严格正性结论要求 $\lvert I\rvert>0$，如果直接对任意闭盒取它的逆否，在退化盒上就会越界；先单拎退化盒一句收掉，逻辑才严密。
> - **连续函数积分为零推「处处为零」，同样需要非退化前提**：一般可积函数只能推出 p.p. 为零；即使加上 $f\in C(I)$（$D_f=\varnothing$），也只有在非退化盒上才得出 $f\equiv 0$——在二维退化线段 $[0,1]\times\{0\}$ 上，连续函数 $f\equiv 1$ 依然积分为 $0$ 却处处为 $1$。

> [!danger] ✗ 反例：去掉非负性，或误升级为处处为零
> - **去掉非负性**：在 $[0,1]$ 上取 $f(x)=2x-1$。正负两段抵消得 $\int_0^1(2x-1)\,dx=0$，但 $f$ 只在 $x=\frac12$ 处为 $0$，几乎处处非零。
> - **误升级为处处为零**：$[0,1]$ 上的 Thomae 函数 $T$ 非负可积且 $\int_0^1 T=0$，却在每个有理点上严格大于 $0$（如 $T(\frac12)=\frac12$）。

^ce-35-e

> [!summary] 🔁 总结
> - **充要合并**：结合 [[#^lem-12-1-35-ad|Lemme 12.1.35 a)–b)]] 与本条，对任意有界集 $E$ 上的非负可积函数 $f\in R(E)$，有 $\int_E f=0\iff f=0\text{ p.p. 于 }E$。
> - **后面在哪再用**：接下来会连续三次调用它——[[#5.4 区域可加性与体积有限可加性|§5.4]] 证明交集体积为 $0$ 时交集积分归零，[[#5.5 连通集上的积分中值定理|§5.5]] 反证连通集上平均值必被取到，以及 [[#5.6 加权中值不等式、Cauchy–Schwarz 与商空间 L¹ 范数|§5.6]] 证明商空间 $L^1$ 范数的正定性。

### 5.3 线性性、商空间、绝对值与单调上下界

把几组基础运算和估计性质并在一起看，分清每条到底只需「$E$ 有界」还是必须「$E$ 可求积」：

> [!info] 📐 积分的代数、商空间与单调性质汇总（Prop 12.1.36、Rq 12.1.37、Prop 12.1.39、Prop 12.1.40 a)–c)）
> | 编号 | 最小前提 | 核心结论 | 一句理由 |
> |---|---|---|---|
> | **Prop 12.1.36** | $E\subset\mathbb{R}^n$ **有界** | a) $R(E)$ 为实向量空间；b) $\mathcal{I}(f):=\int_E f$ 为线性形式（泛函）；c) $f,g\in R(E)$ 且 $f=g$ p.p. $\Rightarrow \mathcal{I}(f)=\mathcal{I}(g)$ | $(\alpha f+\beta g)\chi_E=\alpha f\chi_E+\beta g\chi_E$ 继承闭盒线性性；差函数 $f-g=0$ p.p. 套 [[#^lem-12-1-35-ad\|Lemme 12.1.35 b)]] |
> | **Rq 12.1.37** | $E\subset\mathbb{R}^n$ **有界** | 定义 $f\sim g\iff f=g$ p.p.，记等价类 $[f]:=\{g\in R(E):g=f\text{ p.p.}\}$；商集 $R(E)/\!\sim$ 仍是实向量空间（为 [[#5.6 加权中值不等式、Cauchy–Schwarz 与商空间 L¹ 范数\|§5.6]] 定义 $L^1$ 范数做准备），诱导映射 $\tilde{\mathcal{I}}([f]):=\mathcal{I}(f)$ 良定且线性 | $N:=\{h\in R(E):h=0\text{ p.p.}\}$ 是子空间且 $N\subset\ker\mathcal{I}$ |
> | **Prop 12.1.39** | $E\subset\mathbb{R}^n$ **有界** | $f\in R(E)\Rightarrow\lvert f\rvert\in R(E)$ 且 $\bigl\lvert\int_E f\bigr\rvert\le\int_E\lvert f\rvert$ | $\lvert f\rvert\chi_E=\lvert f\chi_E\rvert$ 由复合保可积得 $\lvert f\rvert\in R(E)$，再对 Riemann 和三角不等式取极限 |
> | **Prop 12.1.40 a)** | $E\subset\mathbb{R}^n$ **有界** | $f,g\in R(E)$ 且 $f\le g$（可放宽至 p.p.）$\Rightarrow \int_E f\le\int_E g$ | 对 $g-f\ge 0$ 用 [[#^lem-12-1-35-ad\|Lemme 12.1.35 c)]]（p.p. 版用表下定义的正负部拆为 $h_+-h_-$） |
> | **Prop 12.1.40 b)** | $E\subset\mathbb{R}^n$ **可求积** | $f\in R(E)$ 且 $m\le f\le M$ $\Rightarrow m\mu(E)\le\int_E f\le M\mu(E)$ | $E$ 可求积保证常数 $m,M\in R(E)$，套两次单调性 |
> | **Prop 12.1.40 c)** | $E\subset\mathbb{R}^n$ **可求积且非空** | $f\in R(E)$，$m=\inf_E f,\ M=\sup_E f$ $\Rightarrow \exists\theta\in[m,M]$ 使 $\int_E f=\theta\mu(E)$ | $E$ 非空且 $f$ 有界使 $m,M$ 有限；$\mu(E)>0$ 取商，$\mu(E)=0$ 任取 $\theta$ |

^prop-12-1-36-40

在 **Prop 12.1.36** 中，把函数空间映到 $\mathbb{R}$ 的线性映射称为**线性形式**（*forme linéaire*）或**线性泛函**（*fonctionnelle*）（个别法语讲义偶将它口语化地称作 *distribution*，但该词在现代分析与概率论中另有专指，宜统一称线性形式）。

另外，**Prop 12.1.39** 的结论只要求 $E$ 有界（因为 $\chi_E\ge 0$ 使 $\lvert f\rvert\chi_E=\lvert f\chi_E\rvert$），不必像部分教材那样多加「$E$ 可求积」。由它配合线性性立刻顺手得到：若 $f,g\in R(E)$，则 $\max(f,g)=\frac{f+g+\lvert f-g\rvert}{2}$、$\min(f,g)=\frac{f+g-\lvert f-g\rvert}{2}$ 以及正负部 $f_\pm=\frac{\lvert f\rvert\pm f}{2}$ 全都在 $R(E)$ 中。

> [!note]- 折叠证明：第一组（Prop 12.1.36 与 Rq 12.1.37）
> 取包含有界集 $E$ 的非退化闭盒 $I$。
>
> **证 Prop 12.1.36**：零函数在 $R(E)$ 中，故 $R(E)$ 非空。任取 $f,g\in R(E)$ 与 $\alpha,\beta\in\mathbb{R}$，有 $(\alpha f+\beta g)\chi_E=\alpha(f\chi_E)+\beta(g\chi_E)$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#2.1 Riemann 和与可积性|12-01 §2.1]]（闭盒积分的线性封闭性）立得 $(\alpha f+\beta g)\chi_E\in R(I)$ 且 $\mathcal{I}(\alpha f+\beta g)=\alpha\mathcal{I}(f)+\beta\mathcal{I}(g)$，即证线性空间与线性形式性质。若进一步有 $f=g$ p.p. 于 $E$，则 $f-g\in R(E)$ 且 $f-g=0$ p.p. 于 $E$，由 [[#^lem-12-1-35-ad|Lemme 12.1.35 b)]]（几乎处处为零推积分为零）得 $\mathcal{I}(f-g)=0$，由线性性即得 $\mathcal{I}(f)=\mathcal{I}(g)$。
>
> **证 Rq 12.1.37**：令 $N:=\{h\in R(E):h=0\text{ p.p. 于 }E\}$。显然 $0\in N$；对 $h_1,h_2\in N$ 与 $\alpha,\beta\in\mathbb{R}$，有 $\{\alpha h_1+\beta h_2\ne 0\}\subset\{h_1\ne 0\}\cup\{h_2\ne 0\}$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（有限并与子集零测）知 $\alpha h_1+\beta h_2\in N$，故 $N$ 是 $R(E)$ 的线性子空间。因 $f\sim g\iff f-g\in N$，$\sim$ 是等价关系，商空间 $R(E)/\!\sim=R(E)/N$ 仍是实向量空间（运算 $[f]+[g]:=[f+g],\ \lambda[f]:=[\lambda f]$ 不依赖代表元）。由刚才的 p.p. 不变性知 $N\subset\ker\mathcal{I}$，故诱导泛函 $\tilde{\mathcal{I}}([f]):=\mathcal{I}(f)$ 良定且线性。$\blacksquare$

> [!note]- 折叠证明：第二组（Prop 12.1.39 与 Prop 12.1.40 a)–c)）
> 取包含有界集 $E$ 的非退化闭盒 $I$。
>
> **证绝对值可积与三角不等式（Prop 12.1.39）**：记 $\tilde f:=f\chi_E\in R(I)$。因为 $\chi_E\ge 0$，有 $\lvert f\rvert\chi_E=\lvert f\chi_E\rvert=\lvert\tilde f\rvert$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^ex-6-2|12-01 §6 例题]]（连续函数复合保持可积，或由 $D_{\lvert\tilde f\rvert\vert_I}\subset D_{\tilde f\vert_I}$ 与 Th 12.1.13）得 $\lvert\tilde f\rvert\vert_I\in R(I)$，即 $\lvert f\rvert\in R(E)$。对 $I$ 的任意带点分割 $(P,\xi)$，实数三角不等式给出 $\lvert\sigma(f\chi_E;P,\xi)\rvert\le\sigma(\lvert f\rvert\chi_E;P,\xi)$；两端极限皆已存在，令 $\lambda(P)\to 0$ 即得 $\bigl\lvert\int_E f\bigr\rvert\le\int_E\lvert f\rvert$。
>
> **证单调性（Prop 12.1.40 a)）**：若 $f\le g$，则 $(g-f)\chi_E\in R(I)$ 且非负，由 [[#^lem-12-1-35-ad|Lemme 12.1.35 c)]]（非负保号）与线性性得 $\int_E g-\int_E f=\int_I(g-f)\chi_E\ge 0$。若只知 $f\le g$ p.p.，记 $h:=g-f\in R(E)$ 并拆成正负部 $h=h_+-h_-$（均在 $R(E)$ 中）；此时 $h_-=0$ p.p.，由 Lemme 12.1.35 b) 得 $\int_E h_-=0$，再由非负保号得 $\int_E h=\int_E h_+\ge 0$。
>
> **证上下界与平均值估计（Prop 12.1.40 b)–c)）**：因 $E$ 可求积，由 [[#^cor-12-1-27|Cor 12.1.27]] 与线性性，常函数 $m,M\in R(E)$ 且积分为 $m\mu(E)$ 与 $M\mu(E)$，对 $m\le f\le M$ 两次用单调性即得上下界估计。进一步设 $E$ 非空，由非退化外盒上 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]] 知 $f$ 有界，故 $m=\inf_E f$ 与 $M=\sup_E f$ 均为有限实数且 $m\le M$：若 $\mu(E)>0$，取 $\theta:=\frac{1}{\mu(E)}\int_E f\in[m,M]$；若 $\mu(E)=0$，由上下界估计得 $\int_E f=0$，任取 $\theta\in[m,M]$ 皆满足 $\int_E f=\theta\mu(E)$。$\blacksquare$

顺手记牢三条最常见的反例：
- **p.p. 相等不传递 Riemann 可积性**：在 $[0,1]$ 上 $0\in R([0,1])$ 与 $\chi_{\mathbb{Q}\cap[0,1]}\notin R([0,1])$ 几乎处处相等，必须先确认两个函数都可积，才能用 [[#^prop-12-1-36-40|Prop 12.1.36 c)]]（p.p. 不变性）写积分相等。
- **$\lvert f\rvert$ 可积推不出 $f$ 可积**：在 $[0,1]$ 上取 $f=\chi_{\mathbb{Q}}-\chi_{\mathbb{R}\setminus\mathbb{Q}}$，则 $\lvert f\rvert\equiv 1\in R([0,1])$，但 $f\notin R([0,1])$。
- **只要式子里出现 $\mu(E)$，集合就必须可求积**：在 $\mathbb{Q}\cap[0,1]$ 上常函数 $0\in R(\mathbb{Q}\cap[0,1])$，但 $\mu(\mathbb{Q}\cap[0,1])$ 无定义，上下界估计与平均值公式写不出来；空集 $\varnothing$ 上 $m,M$ 在 $\mathbb{R}$ 中也不存在。

### 5.4 区域可加性与体积有限可加性

把一块大区域拆成几块相邻子区域分别积分再相加，如果硬要求各块「交集为空」，两块贴在一起的闭瓷砖 $[0,1]^2$ 与 $[1,2]\times[0,1]$ 就会因为共用公共边 $\{1\}\times[0,1]$ 而拆不开。好在二维线段的体积为 $0$，在这条公共边上积分的贡献也为 $0$。

> [!info] 📐 Prop 12.1.38（区域可加性与体积有限可加性）
> 设 $E_1,E_2\subset\mathbb{R}^n$ 为可求积集，$f:E_1\cup E_2\to\mathbb{R}$。
> - a) $f\in R(E_1\cup E_2)\iff f\in R(E_1)$ 且 $f\in R(E_2)$；在此情形下，$f\in R(E_1\cap E_2)$，且有一般容斥公式
>   $$
>   \int_{E_1\cup E_2} f(x)\,dx=\int_{E_1} f(x)\,dx+\int_{E_2} f(x)\,dx-\int_{E_1\cap E_2} f(x)\,dx.
>   $$
> - b) 承接上条，若进一步满足**交集体积为零**（$\mu(E_1\cap E_2)=0$），则
>   $$
>   \int_{E_1\cup E_2} f(x)\,dx=\int_{E_1} f(x)\,dx+\int_{E_2} f(x)\,dx.
>   $$
> - c) Jordan 体积 $\mu$ 在可求积集族上是**有限可加的**（*finiment additive*）：若 $E_1,\dots,E_m$ 可求积且**两两不相交**（或放宽为两两交集体积为零，$\mu(E_i\cap E_j)=0,\ \forall i\ne j$），则
>   $$
>   \mu\Bigl(\bigcup_{i=1}^m E_i\Bigr)=\sum_{i=1}^m\mu(E_i).
>   $$

^prop-12-1-38

**证明.** 借 [[#^prop-12-1-25|Prop 12.1.25]] 取一个同时包含 $E_1\cup E_2$ 的非退化闭盒 $I$。由 [[#^prop-12-1-22|Prop 12.1.22]] 知 $E_1\cup E_2$ 与 $E_1\cap E_2$ 均可求积，由 [[#^cor-12-1-27|Cor 12.1.27]] 知 $\chi_{E_1},\chi_{E_2}\in R(I)$。

- **并集与交集可积性（容斥公式）**：在 $I$ 上逐点有 $f\chi_{E_1}=(f\chi_{E_1\cup E_2})\chi_{E_1}$、$f\chi_{E_2}=(f\chi_{E_1\cup E_2})\chi_{E_2}$ 以及 $f\chi_{E_1\cap E_2}=(f\chi_{E_1})\chi_{E_2}$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^ex-6-2|12-01 §6 例题]]（两个 $R(I)$ 函数之积仍在 $R(I)$ 中）：若 $f\in R(E_1\cup E_2)$，前两式立得 $f\in R(E_1),R(E_2)$；反之，当 $f\in R(E_1)$ 且 $f\in R(E_2)$ 时，第三式已给出 $f\in R(E_1\cap E_2)$（事实上单凭 $f\in R(E_1)$ 即可），又由 $\chi_{E_1\cup E_2}=\chi_{E_1}+\chi_{E_2}-\chi_{E_1\cap E_2}$，在 $E_1\cup E_2$ 内乘以 $f(x)$、在 $I\setminus(E_1\cup E_2)$ 上四项均按零延拓取 $0$，逐点有
  $$
  f\chi_{E_1\cup E_2}=f\chi_{E_1}+f\chi_{E_2}-f\chi_{E_1\cap E_2},
  $$
  由 [[#^prop-12-1-36-40|Prop 12.1.36]]（线性性）即得 $f\in R(E_1\cup E_2)$ 与容斥积分公式。
- **交集体积为零时直接相加**：记 $A:=E_1\cap E_2$，已知 $\chi_A\in R(I)$、$\chi_A\ge 0$ 且 $\int_I\chi_A=\mu(A)=0$。由 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]]（非负积分为零推几乎处处为零）得 $\chi_A=0$ p.p. 于 $I$，即 $\operatorname{Leb}(A)=0$。从而 $\{x\in I:(f\chi_A)(x)\ne 0\}\subset A$ 零测，即 $f\chi_A=0$ p.p. 于 $I$；由 [[#^lem-12-1-35-ad|Lemme 12.1.35 a)]] 得 $\int_A f=\int_I f\chi_A=0$，代入容斥公式即得直接相加。
- **体积有限可加性**：取 $f\equiv 1$ 对 $m\ge 1$ 施归纳。$m=1$ 平凡成立。若对 $m-1$ 块成立，记 $U_{m-1}:=\bigcup_{i=1}^{m-1}E_i$，由 [[#^prop-12-1-22|Prop 12.1.22]] 知 $U_{m-1}$ 与 $U_{m-1}\cap E_m$ 均可求积。每个 $E_i\cap E_m$ 体积为 $0$，由上条证明知 $\operatorname{Leb}(E_i\cap E_m)=0$，故有限并 $U_{m-1}\cap E_m=\bigcup_{i=1}^{m-1}(E_i\cap E_m)$ 仍为 Lebesgue 零测集；再由它可求积及 [[#^lem-12-1-35-ad|Lemme 12.1.35 a)]] 得 $\mu(U_{m-1}\cap E_m)=0$。对 $U_{m-1}$ 与 $E_m$ 应用上面的零体积交集可加性即完成归纳。$\blacksquare$

拼瓷砖是最典型的用法：$E_1=[0,1]^2$ 与 $E_2=[1,2]\times[0,1]$ 共用竖线段 $\{1\}\times[0,1]$，交集非空但二维体积为 $0$，直接相加得 $\int_{[0,2]\times[0,1]}f=\int_{E_1}f+\int_{E_2}f$。但三条前提都省不得：
- 去掉「$E_1,E_2$ 可求积」：取 $E_1=\mathbb{Q}\cap[0,1]$、$E_2=[0,1]\setminus\mathbb{Q}$ 与 $f\equiv 1$，并集上可积但两块各自不可积；
- 去掉「交集体积为 $0$」：$E_1=E_2=[0,1]$ 上 $f\equiv 1$，左端 $1\ne 2$；
- 把多块可加里的「**两两**交集体积为 $0$」换成「总交集为空」：取 $E_1=E_2=[0,1]$、$E_3=\varnothing$，总交集 $E_1\cap E_2\cap E_3=\varnothing$，但 $\mu(E_1\cup E_2\cup E_3)=1\ne 1+1+0$。

### 5.5 连通集上的积分中值定理

在 [[#^prop-12-1-36-40|§5.3 Prop 12.1.40 c)]] 里，平均值 $\theta$ 只保证落在闭区间 $[m,M]$ 内，不一定真的被 $f$ 在 $E$ 里的某个点取到。什么时候一定能在 $E$ 内找到一点 $\xi$ 使 $\int_E f=f(\xi)\mu(E)$？

> [!tip] 💡 直白讲：光靠「区间 + 夹在中间」，在非紧区域上可能漏掉端点
> 一元微积分里证积分中值定理，通常取闭区间 $[a,b]$ 上的连续函数：最值 $m,M$ 都能取到，值域恰好是闭区间 $[m,M]$，平均值 $\theta\in[m,M]$ 自然落进值域里。
>
> 可如果区域 $E$ 不是紧集，例如半开区间 $E=\,]0,1]$ 上取 $f(x)=x$，值域 $f(E)=\,]0,1]$ 是个区间，却不包含下确界 $m=0$。假如光看「$f(E)$ 是区间且 $\theta\in[m,M]$」，万一平均值 $\theta$ 刚好等于那个取不到的端点 $0$，推不出 $\theta\in f(E)$。好在 $f(x)=x$ 在 $]0,1]$ 上处处严格大于 $0$，积分平均值不可能压到 $0$——一般情形下，正是 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]] 把这种「平均值掉在值域外面」的可能堵死了。

先用一句话补足一般子集（不必是开集）的**连通性**（*connexe*）概念：称 $E\subset\mathbb{R}^n$ 连通，是指不存在 $\mathbb{R}^n$ 中两个开集 $U,V$ 使 $E\subset U\cup V$、$(U\cap E)\cap(V\cap E)=\varnothing$ 且 $U\cap E\ne\varnothing,\ V\cap E\ne\varnothing$（特别地，像 [[11-01-多元函数的微分与基本性质#3.2 区域连通性与零微分推常数|11-01 §3.2]] 里的路径连通集与凸集都连通）。连续映射保持连通性，而 $\mathbb{R}$ 中的连通子集恰为区间（可以是开、半开、闭区间或单点）。

> [!info] 📐 Prop 12.1.40 d)（连通集上的积分中值定理）
> 设 $E\subset\mathbb{R}^n$ **可求积、非空且连通**，$f\in C(E)\cap R(E)$。则存在 $\xi\in E$ 使得
>
> $$
> \int_E f(x)\,dx=f(\xi)\,\mu(E).
> $$

^prop-12-1-40-d

> [!question] 🧭 入手
> - **最自然的想法**：先处理 $\mu(E)=0$（此时积分为 $0$，因 $E$ 非空任取一点即可）；当 $\mu(E)>0$ 时记平均值 $\theta:=\frac{1}{\mu(E)}\int_E f$，反设 $\theta\notin f(E)$。既然连通集的连续像 $f(E)$ 是不含 $\theta$ 的区间，整个值域就只能完全落在 $\theta$ 的一侧，于是 $h:=\lvert f-\theta\rvert$ 在 $E$ 上处处严格大于 $0$ 却积分为 $0$，调用 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]] 推出 $\operatorname{Leb}(E)=0$，进而 $\mu(E)=0$，与 $\mu(E)>0$ 矛盾。
> - **为什么会这么想**：定理没有假设 $E$ 紧，所以 $f(E)$ 未必包含端点 $m$ 或 $M$，光靠「$\theta\in[m,M]$」过不去端点这一关。把问题统一写成反设「$\theta\notin f(E)$」：连通性与连续性先保证 $f(E)$ 是区间、中间没有空洞，所以 $\theta$ 不在 $f(E)$ 里时，$f(E)$ 只能整个落在 $\theta$ 的一侧（结合 $\theta\in[m,M]$，$\theta$ 只能是取不到的端点 $m$ 或 $M$），$f-\theta$ 因而在 $E$ 上严格同号，于是 $h=\lvert f-\theta\rvert$ 满足 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]] 的「非负且积分为 $0$」条件。
> - **为什么不选别的路**：不能像紧集情形那样套 Weierstrass 最值定理（[[11-03-多元函数极值与曲面切平面#^th-weierstrass|11-03 Th-Weierstrass]]）写 $f(E)=[m,M]$，因为前提没给紧性；也不能像一元微积分那样把变上限积分当原函数套 Lagrange 中值定理，高维弯曲区域上没有现成的一元原函数。

顺着上面的思路先自己试写一遍，再展开核对：

> [!note]- 折叠证明：Prop 12.1.40 d)（非紧连通集的统一反证法）
> **第 1 步（$\mu(E)=0$ 情形）**：因为 $E$ 可求积且 $f\in R(E)$，由 [[#^prop-12-1-36-40|Prop 12.1.40 b)]]（上下界估计）立得 $\int_E f=0$。因为 $E$ 非空，任取一点 $\xi\in E$ 即有 $\int_E f=0=f(\xi)\mu(E)$。
>
> **第 2 步（$\mu(E)>0$ 时构造区间值域）**：记 $\theta:=\dfrac{1}{\mu(E)}\int_E f(x)\,dx$。因为 $E$ 连通且 $f\in C(E)$，值域 $f(E)$ 是 $\mathbb{R}$ 中的一个区间。
>
> **第 3 步（反设 $\theta\notin f(E)$ 并构造严格正函数 $h$）**：反设 $\theta\notin f(E)$。由于 $f(E)$ 是不含 $\theta$ 的区间，要么对一切 $x\in E$ 有 $f(x)<\theta$，要么对一切 $x\in E$ 有 $f(x)>\theta$，即 $f-\theta$ 在 $E$ 上严格同号。令 $h(x):=\lvert f(x)-\theta\rvert$（$x\in E$），则 $h$ 在 $E$ 上处处严格大于 $0$，且 $h=\pm(f-\theta)$。
>
> 因为 $E$ 可求积，由 [[#^cor-12-1-27|Cor 12.1.27]] 与线性性知常函数 $\theta\in R(E)$，从而 $h\in R(E)$ 且
>
> $$
> \int_E h(x)\,dx=\left\lvert\int_E\bigl(f(x)-\theta\bigr)\,dx\right\rvert=\left\lvert\int_E f(x)\,dx-\theta\,\mu(E)\right\rvert=0.
> $$
>
> **第 4 步（调用 Lemme 12.1.35 e) 导出矛盾）**：对 $h\in R(E)$（$h\ge 0$ 且 $\int_E h=0$）调用 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]]（一般有界集版），得 $h=0$ p.p. 于 $E$，即 $\operatorname{Leb}\{x\in E:h(x)\ne 0\}=0$。但 $h$ 在 $E$ 上处处严格大于 $0$，故 $\{x\in E:h(x)\ne 0\}=E$，从而 $\operatorname{Leb}(E)=0$。
>
> 取包含 $E$ 的非退化闭盒 $I$，则 $\chi_E\in R(I)$ 且 $\chi_E=0$ p.p. 于 $I$；由 [[#^lem-12-1-35-ad|Lemme 12.1.35 a)]] 得 $\mu(E)=\int_I\chi_E=0$，与 $\mu(E)>0$ 矛盾。因此必有 $\theta\in f(E)$，即存在 $\xi\in E$ 使 $f(\xi)=\theta$，从而 $\int_E f=f(\xi)\mu(E)$。$\blacksquare$

> [!danger] ✗ 反例：路径连通也未必可求积（有理梳子）
> 不要以为「连通（甚至路径连通）」就能顺带省掉「$E$ 可求积」。在 $\mathbb{R}^2$ 中取「有理梳子」$E=([0,1]\times\{0\})\cup((\mathbb{Q}\cap[0,1])\times[0,1])$ 与 $f\equiv 0$：任意两点都能沿竖齿经底边相连，故 $E$ 路径连通从而连通，且 $f\in C(E)\cap R(E)$；但 $\overline{E}=[0,1]^2$、$\operatorname{int}E=\varnothing$，边界 $\partial E=[0,1]^2$ 非零测，$E$ 不可求积，$\mu(E)$ 无定义，等式右端写不出来。

^ce-40-d

> [!note] 📘 五条前提各管什么
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | $E$ 可求积 | 保证 $\mu(E)$ 有定义且常数 $\theta\in R(E)$ | 右端 $\mu(E)$ 无定义，等式无意义 | [[#^ce-40-d\|有理梳子]] |
> | $E$ 非空 | $\mu(E)=0$ 时任取 $\xi\in E$ | 不存在满足等式的点 $\xi\in E$ | $E=\varnothing$（无 $\xi\in E$ 可取） |
> | $E$ 连通 | 第 2 步推出 $f(E)$ 是区间 | 值域可断成多段，平均值掉进空隙 | $E=[0,1]\cup[2,3]$，两段分取 $0$ 与 $2$：$\theta=1\notin f(E)$ |
> | $f$ 连续 | 第 2 步推出 $f(E)$ 是区间 | 值域可跳空，平均值不被取到 | $[0,1]$ 上 $f=\chi_{[1/2,1]}$：$\theta=\frac12\notin f(E)$ |
> | $f$ 可积 | 保证 $\int_E f$ 存在且 $h\in R(E)$ | 左端积分本身不存在 | $E=\,]0,1]$ 上 $f(x)=1/x$（连续但无界不可积） |

> [!summary] 🔁 总结
> - **核心信号**：在连通可求积区域上要把积分 $\int_E f$ 改写成「某点函数值 $\times$ 区域体积」，先核对 $f$ 连续且可积（非紧集上别忘查有界性）。
> - **补充观察**：若 $\mu(E)>0$ 且平均值恰好等于下确界 $m$（或上确界 $M$），对 $(f-m)\chi_E\ge 0$（或 $(M-f)\chi_E\ge 0$）用 [[#^lem-12-1-35-ad|Lemme 12.1.35 d)]] 的逆否，还能推出 $f$ 在全部内点 $\operatorname{int}E$ 上恒等于 $m$（或 $M$）。

### 5.6 加权中值不等式、Cauchy–Schwarz 与商空间 L¹ 范数

最后收齐本篇的三条不等式与范数结构——它们全部**只需要 $E$ 有界**，不要求 $E$ 可求积。

**1. 加权积分中值不等式（Prop 12.1.40 e)）**

> [!info] 📐 Prop 12.1.40 e)（加权积分中值不等式）
> 设 $E\subset\mathbb{R}^n$ **有界**，$f,g\in R(E)$。若 $m\le f(x)\le M$ 且 $g(x)\ge 0$ 对一切 $x\in E$ 成立，则 $fg\in R(E)$，且
>
> $$
> m\int_E g(x)\,dx\le\int_E f(x)g(x)\,dx\le M\int_E g(x)\,dx.
> $$

^prop-12-1-40-e

取含 $E$ 的非退化闭盒 $I$，由 $\chi_E^2=\chi_E$ 得 $(fg)\chi_E=(f\chi_E)(g\chi_E)$，再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^ex-6-2|12-01 §6 例题]]（乘积封闭性）立得 $fg\in R(E)$；又 $g\ge 0$ 使 $mg\le fg\le Mg$，由单调性与线性性即证（无需除以 $\int_E g$，自动兼容 $\int_E g=0$）。权重非负不能省：在 $[0,1]$ 上取 $f(x)=x$（$m=0,M=1$）与变号权重 $g(x)=x-\frac12$，则 $\int_0^1 g=0$ 而 $\int_0^1 fg=\frac{1}{12}>0=M\int_0^1 g$。

**2. 积分型 Cauchy–Schwarz 不等式**

顺手用同样的乘积封闭性，把线性代数里的 Cauchy–Schwarz 不等式搬到积分里：

> [!info] 📐 命题（积分型 Cauchy–Schwarz 不等式）
> 设 $E\subset\mathbb{R}^n$ **有界**，$f,g\in R(E)$。则 $f^2,g^2,fg\in R(E)$，且
>
> $$
> \left(\int_E f(x)g(x)\,dx\right)^2\le\left(\int_E f(x)^2\,dx\right)\left(\int_E g(x)^2\,dx\right).
> $$

^prop-cauchy-schwarz

> [!note]- 折叠证明：积分型 Cauchy–Schwarz 不等式（二次三项式判别式 + 退化情形）
> 由乘积封闭性，$f^2,g^2,fg\in R(E)$。对任意 $t\in\mathbb{R}$，$(f+tg)^2\ge 0$，由非负保号与线性性得
>
> $$
> q(t):=\int_E\bigl(f(x)+tg(x)\bigr)^2\,dx=t^2\int_E g^2+2t\int_E fg+\int_E f^2\ge 0\qquad(\forall t\in\mathbb{R}).
> $$
>
> - 若 $\int_E g^2>0$，$q(t)$ 是开口向上的非负二次函数，判别式 $\Delta=4(\int_E fg)^2-4(\int_E g^2)(\int_E f^2)\le 0$，即得所证。
> - 若 $\int_E g^2=0$，则 $q(t)=2t\int_E fg+\int_E f^2\ge 0$ 对一切 $t\in\mathbb{R}$ 成立；若 $\int_E fg\ne 0$，取与它异号且绝对值足够大的 $t$ 即得 $q(t)<0$ 矛盾，故 $\int_E fg=0$，不等式两边同为 $0$。
>
> 结合 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]] 还可看出，等号成立当且仅当 $f,g$ 在 $E$ 上几乎处处线性相关。$\blacksquare$

**3. 商空间上的 $L^1$ 范数（Prop 12.1.40 f)）**

在原空间 $R(E)$ 上定义 $N(f):=\int_E\lvert f(x)\rvert\,dx$，只要 $E$ 非空，任取 $x_0\in E$，单点尖峰函数 $\chi_{\{x_0\}}$ 不是零函数，却满足 $N(\chi_{\{x_0\}})=0$，正定性失效，因此 $N$ 在非空集上只是**半范数**（*semi-norme*）。把几乎处处相等的函数合并进 [[#^prop-12-1-36-40|§5.3 商空间]] $R(E)/\!\sim$ 后，正定性就补齐了。

> [!info] 📐 Prop 12.1.40 f)（商空间上的 $L^1$ 范数，*norme*）
> 设 $E\subset\mathbb{R}^n$ **有界**。在商向量空间 $R(E)/\!\sim$ 上定义
>
> $$
> \lVert[f]\rVert:=\int_E\lvert f(x)\rvert\,dx
> $$
>
> （亦常记作 $\lVert[f]\rVert_1$ 或 $\lVert[f]\rVert_{L^1}$）。则 $\lVert\cdot\rVert$ 良定，且是 $R(E)/\!\sim$ 上的一个**范数**（范数公理见 [[11-02-高阶Frechet微分与多元Taylor公式#2.1 赋范空间上的 Fréchet 可微|11-02 §2.1]]）。

^prop-12-1-40-f

> [!note]- 折叠证明：Prop 12.1.40 f)（良定性与范数三条公理）
> 1. **良定性**：设 $[f_1]=[f_2]$，即 $f_1,f_2\in R(E)$ 且 $f_1=f_2$ p.p.。由有界集版 [[#^prop-12-1-36-40|Prop 12.1.39]]（绝对值可积）知 $\lvert f_1\rvert,\lvert f_2\rvert\in R(E)$，又 $\{\lvert f_1\rvert\ne\lvert f_2\rvert\}\subset\{f_1\ne f_2\}$ 零测，由 Prop 12.1.36 c)（p.p. 相等则积分相等）得 $\int_E\lvert f_1\rvert=\int_E\lvert f_2\rvert$，映射不依赖代表元。
> 2. **非负性与正定性**：由 $\lvert f\rvert\ge 0$ 得 $\lVert[f]\rVert\ge 0$。若 $\lVert[f]\rVert=\int_E\lvert f\rvert=0$，由 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]]（一般有界集版）得 $\lvert f\rvert=0$ p.p. 于 $E$，即 $f=0$ p.p.，故 $[f]=[0]$。
> 3. **绝对齐次性**：对任意 $\lambda\in\mathbb{R}$，$\lVert\lambda[f]\rVert=\int_E\lvert\lambda f\rvert=\lvert\lambda\rvert\int_E\lvert f\rvert=\lvert\lambda\rvert\,\lVert[f]\rVert$。
> 4. **三角不等式**：逐点有 $\lvert f+g\rvert\le\lvert f\rvert+\lvert g\rvert$，由 [[#^prop-12-1-36-40|Prop 12.1.40 a)]]（单调性）与线性性得 $\lVert[f]+[g]\rVert=\int_E\lvert f+g\rvert\le\int_E\lvert f\rvert+\int_E\lvert g\rvert=\lVert[f]\rVert+\lVert[g]\rVert$。$\blacksquare$

> [!note]- 折叠注记：通往实分析——商空间 $(R(E)/\!\sim,\lVert\cdot\rVert)$ 完备吗？
> 在 $E=[0,1]$ 上，赋范空间 $(R([0,1])/\!\sim,\lVert\cdot\rVert)$ 并不完备（即存在不收敛的 Cauchy 列）：对整数 $k\ge 1$ 取截断列 $f_k(x):=\min(k,x^{-1/2})\ (x\in\,]0,1])$、$f_k(0):=k$。每个 $f_k$ 在 $[0,1]$ 上连续因而可积，直接积分得 $\int_0^1 f_k=\int_0^{1/k^2}k\,dx+\int_{1/k^2}^1 x^{-1/2}\,dx=2-\frac1k$，故 $m>k\ge 1$ 时 $\lVert[f_m]-[f_k]\rVert=\int_0^1(f_m-f_k)=\frac1k-\frac1m\to 0$。但它不可能在 $R([0,1])/\!\sim$ 中收敛到任何 $[g]$：任取 $g\in R([0,1])$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]] 知 $g$ 有界，取上界 $M\ge 1$ 使 $\lvert g\rvert\le M$（此时 $\frac{1}{4M^2}\le\frac14<1$）；当 $k\ge 2M$ 时，在整段 $[0,\frac{1}{4M^2}]$ 上恒有 $f_k(x)\ge 2M$，故 $\lVert[f_k]-[g]\rVert\ge\int_0^{1/(4M^2)}(2M-M)\,dx=\frac{1}{4M}\not\to 0$。
>
> 在后续实分析课程中，$(R([0,1])/\!\sim,\lVert\cdot\rVert)$ 的完备化空间正是 Lebesgue 可积函数空间 $L^1([0,1])$（其中无界函数 $x^{-1/2}$ 成了合法的极限元）。不过这一完备化对应不能照搬到任意有界集：例如对 [[#2.1 可求积集|§2.1]] 中无内点的胖 Cantor 集 $K$，若 $f\in R(K)$，则每个满足 $f(x)\ne 0$ 的点都是零延拓 $\tilde f\vert_{[0,1]}$ 的不连续点，可积性迫使 $\{x\in K:f(x)\ne 0\}$ 零测，故 $R(K)/\!\sim=\{[0]\}$ 退化为零空间，而实分析中的 $L^1(K)\ne\{0\}$。

---

## 6 综合例题：抛物线下方区域的体积与可积性

下面这道综合题把可求积检验、内外多面体数格子、相对间断集与全空间间断集对比，以及上下界估计串在了一起。

> [!example] 📝 综合例题（抛物线下方区域的体积与 $\sin(1/x)$ 的可积性）
> 设 $E:=\{(x,y)\in\mathbb{R}^2:0\le x\le 1,\ 0\le y\le x^2\}$。不使用 Fubini 定理，完成以下三问：
> 1. 证明 $E$ 可求积。
> 2. 取 $I=[0,1]^2$ 的 $N\times N$ 均匀网格 $P_N$，写出内接与外接多面体体积 $s(\chi_E,P_N)$、$S(\chi_E,P_N)$ 的精确表达式，并由此求出 $\mu(E)$。
> 3. 定义 $f:E\to\mathbb{R}$ 为 $f(x,y)=\sin(1/x)$（$x>0$）、$f(0,0)=0$。求出 $f$ 相对 $E$ 的不连续点集 $D_f$，并与零延拓 $\tilde f$ 在 $\mathbb{R}^2$ 中的不连续点集 $D_{\tilde f}$ 比较；再判断 $f\in R(E)$ 是否成立，若成立，给出 $\int_E f$ 的上下界。

> [!success]- 提示与答案
> **答案速览**：$E$ 的边界由一条抛物线弧和两条坐标线段组成，故可求积；在 $N\times N$ 网格上，混合块数恒为 $2N-1$，夹逼算出 $\mu(E)=\frac13$；$f$ 相对 $E$ 只在原点 $(0,0)$ 处不连续，而补零后整条边界（除可数个 $\sin(1/x)=0$ 的点外）全成了 $\tilde f$ 的间断点，但这不影响 $f\in R(E)$，且 $-\frac13\le\int_E f\le\frac13$。
>
> **第 1 问（证明 $E$ 可求积）**：
> $E\subset[0,1]^2$ 有界，且 $E=\{0\le x\le 1\}\cap\{y\ge 0\}\cap\{y\le x^2\}$ 是闭集之交，故 $E$ 闭，从而 $\partial E\subset E$。开集 $U:=\{(x,y):0<x<1,\ 0<y<x^2\}\subset E$，故 $U\subset\operatorname{int}E$，于是
>
> $$
> \partial E=E\setminus\operatorname{int}E\subset E\setminus U=\Gamma\cup S_1\cup S_2,
> $$
>
> 其中抛物线弧 $\Gamma=\{(x,x^2):x\in[0,1]\}$ 是闭区间上连续函数的图像，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-9|12-01 Prop 12.1.9]] 零测；底边 $S_1=[0,1]\times\{0\}$ 与右边 $S_2=\{1\}\times[0,1]$ 均为二维退化闭盒，故零测。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|Lemme 12.1.7]] 得 $\operatorname{Leb}(\partial E)=0$，由 [[#^def-12-1-20|Déf 12.1.20]] 知 $E$ 可求积。
>
> **第 2 问（精确网格计数与 $\mu(E)=\frac13$）**：
> 记小块 $I_{ij}:=[\frac{i-1}{N},\frac{i}{N}]\times[\frac{j-1}{N},\frac{j}{N}]$（$1\le i,j\le N$），每块面积 $\frac{1}{N^2}$。在第 $i$ 列上，$x^2$ 的最小值为 $(\frac{i-1}{N})^2$、最大值为 $(\frac{i}{N})^2$：
> - **整块含于 $E$**：当且仅当块顶 $\frac{j}{N}\le(\frac{i-1}{N})^2$，即 $j\le\frac{(i-1)^2}{N}$。因 $\frac{(i-1)^2}{N}<N$，第 $i$ 列内含块数恰为 $\lfloor\frac{(i-1)^2}{N}\rfloor$。
> - **与 $E$ 相交**：当且仅当块底 $\frac{j-1}{N}\le(\frac{i}{N})^2$（包含仅在右下角碰触抛物线的块），即 $j\le\frac{i^2}{N}+1$ 且 $j\le N$，故第 $i$ 列相交块数恰为 $\min\bigl(N,\lfloor\frac{i^2}{N}\rfloor+1\bigr)$。
>
> 由 [[#^rq-12-1-33|Rq 12.1.33]] 得
>
> $$
> s_N:=s(\chi_E,P_N)=\frac{1}{N^2}\sum_{i=1}^N\left\lfloor\frac{(i-1)^2}{N}\right\rfloor,\qquad S_N:=S(\chi_E,P_N)=\frac{1}{N^2}\sum_{i=1}^N\min\left(N,\left\lfloor\frac{i^2}{N}\right\rfloor+1\right).
> $$
>
> 对 $1\le i\le N-1$ 有 $\lfloor\frac{i^2}{N}\rfloor+1\le N$，两式伸缩相减立刻看出混合块数恒为 $2N-1$，即 $S_N-s_N=\frac{2N-1}{N^2}$（例如 $N=4$ 时 $s_4=\frac{3}{16},\ S_4=\frac58,\ S_4-s_4=\frac{7}{16}$；$N=10$ 时 $s_{10}=\frac{6}{25},\ S_{10}=\frac{43}{100},\ S_{10}-s_{10}=\frac{19}{100}$）。
>
> 再用 $t-1<\lfloor t\rfloor\le t$ 与平方和公式 $\sum_{k=1}^m k^2=\frac{m(m+1)(2m+1)}{6}$：
>
> $$
> s_N>\frac{1}{N^2}\sum_{i=1}^N\left(\frac{(i-1)^2}{N}-1\right)=\frac{(N-1)(2N-1)}{6N^2}-\frac1N\xrightarrow{N\to\infty}\frac13,
> $$
>
> $$
> S_N\le\frac{1}{N^2}\sum_{i=1}^N\left(\frac{i^2}{N}+1\right)=\frac{(N+1)(2N+1)}{6N^2}+\frac1N\xrightarrow{N\to\infty}\frac13.
> $$
>
> 因为 $s_N\le\mu(E)\le S_N$（[[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-17|12-01 Th 12.1.17]]），由夹逼定理得 $\mu(E)=\frac13$。
>
> **第 3 问（对比 $D_f$ 与 $D_{\tilde f}$、判可积并估界）**：
> - **求 $D_f$**：在 $E\cap\{x>0\}$ 上 $f(x,y)=\sin(1/x)$ 连续。在原点 $(0,0)\in E$ 处，取点列 $p_k:=(\frac{1}{\pi/2+2k\pi},0)\in E$，有 $p_k\to(0,0)$ 但 $f(p_k)=1\ne 0=f(0,0)$，故 $D_f=\{(0,0)\}$。
> - **求 $D_{\tilde f}$**：在 $\operatorname{int}E$ 与 $\operatorname{ext}E$ 上 $\tilde f$ 连续；原点 $(0,0)\in D_f\subset D_{\tilde f}$。易验 $\partial E=\Gamma\cup S_1\cup S_2$：对 $p=(x_0,y_0)\in\partial E$ 且 $x_0>0$，沿 $E$ 内趋近 $p$ 时 $\tilde f\to\sin(1/x_0)$，沿 $E^c$ 趋近 $p$ 时 $\tilde f\to 0$，故 $\tilde f$ 在 $p$ 连续当且仅当 $\sin(1/x_0)=0$，即 $x_0=a_k:=\frac{1}{k\pi}\ (k\ge 1)$。在 $S_2$ 上 $\sin 1\ne 0$，因此
>   $$
>   D_{\tilde f}=\partial E\setminus\bigcup_{k=1}^\infty\bigl\{(a_k,0),\;(a_k,a_k^2)\bigr\}.
>   $$
>   对比可见 $D_f$ 只有一个点，而 $D_{\tilde f}$ 几乎铺满整条边界 $\partial E$，直观验证了 $D_f\subsetneq D_{\tilde f}\subset D_f\cup\partial E$。
> - **可积与上下界**：$E$ 可求积，$\lvert f\rvert\le 1$ 有界，$D_f=\{(0,0)\}$ 零测，由 [[#^th-12-1-26|Th 12.1.26]] 得 $f\in R(E)$。由 [[#^prop-12-1-36-40|Prop 12.1.40 b)]]（上下界估计）与 $\mu(E)=\frac13$，立得
>   $$
>   -\frac13\le\int_E f(x,y)\,dx\,dy\le\frac13.
>   $$

---

## 7 本篇脉络与自测

全篇反复碰到的四个集合标签最容易混淆，合上笔记前再对照一眼：

| 标签 | 定义或刻画 | 例子：$\mathbb{Q}\cap[0,1]$ | 例子：$\mathbb{R}\times\{0\}\subset\mathbb{R}^2$ | 例子：单位闭圆盘 $\overline{B}(0,1)$ |
|---|---|---|---|---|
| **Lebesgue 零测** | 可数盒覆盖总体积 $<\varepsilon$ | 是 | 是 | 否 |
| **Jordan 零测** | 有限盒覆盖总体积 $<\varepsilon$（有界且 $\overline{E}$ 零测） | 否 | 否（无界） | 否 |
| **可求积 / Jordan 可测** | 有界且 $\partial E$ 零测（等价于 $1\in R(E)$） | 否 | 否（无界） | 是 |
| **体积 $\mu(E)=0$** | 可求积且 $\int_E 1=0$（等价于 Jordan 零测） | 无定义 | 无定义 | 否（$\mu=\pi$） |

到现在为止，我们已经能在任意可求积集上定义积分、判断可积并做各种估计，但像 [[#6 综合例题：抛物线下方区域的体积与可积性|§6]] 那样算抛物线下面的面积，还得自己搭网格、做内外夹逼。下一篇 [[12-03-Fubini定理|12-03：Fubini 定理]] 将把多元重积分化成累次一元积分，让重积分能够直接动手算出来。

> [!example] ✍️ 自测（判断题，先自己作答再展开答案）
> 1. 若 $K\subset\mathbb{R}^n$ 是紧集且为 Lebesgue 零测集，则 $K$ 可求积且 $\mu(K)=0$。
> 2. 设 $E\subset\mathbb{R}^n$ 有界，则 $N(f):=\int_E\lvert f(x)\rvert\,dx$ 是 $R(E)$ 上的范数。
> 3. 设 $E$ 可求积、非空且连通，$f\in C(E)\cap R(E)$，$\mu(E)>0$。论证「记 $m=\inf_E f,\ M=\sup_E f,\ \theta=\frac{1}{\mu(E)}\int_E f$，由上下界估计得 $\theta\in[m,M]$；因 $E$ 连通、$f$ 连续，故 $f(E)$ 是区间，从而 $\theta\in f(E)$」是否完整？

> [!success]- 答案
> 1. **对。** 紧集在 $\mathbb{R}^n$ 中有界且闭；因为 $K$ 闭，有 $\partial K\subset K$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（零测集的子集仍零测）得 $\operatorname{Leb}(\partial K)=0$，故 $K$ 可求积。再由 $\chi_K=0$ p.p. 与 [[#^lem-12-1-35-ad|Lemme 12.1.35 a)]]（或直接用 [[#^prop-jordan-null-eq|§4.2 有界集 Jordan 零测三等价刻画]]）立得 $\mu(K)=0$。紧性的「闭」与「有界」两半都不可省：$\mathbb{Q}\cap[0,1]$ 缺闭，二维直线 $\mathbb{R}\times\{0\}$ 缺有界，均不可求积。
> 2. **错。** 对任意非空有界集 $E$，$N(f)$ 只是半范数，不是范数（仅 $E=\varnothing$ 退化为零空间时例外）。由有界集版 [[#^prop-12-1-36-40|Prop 12.1.39]] 知 $N(f)$ 良定，且满足非负、绝对齐次和三角不等式；但只要 $E$ 非空，任取 $x_0\in E$，单点尖峰 $f=\chi_{\{x_0\}}\in R(E)$ 满足 $f\ne 0$ 却 $N(f)=0$，破坏正定性。必须在商空间 $R(E)/\!\sim$ 上定义 $\lVert[f]\rVert:=\int_E\lvert f\rvert$ 才构成范数（[[#^prop-12-1-40-f|Prop 12.1.40 f)]]，同样只需 $E$ 有界）。
> 3. **结论对，但论证不完整。** $E$ 未必是紧集，连通集的连续像 $f(E)$ 虽是区间，却未必包含端点 $m$ 或 $M$（例如 $E=\,]0,1]$ 上 $f(x)=x$，值域 $f(E)=\,]0,1]$ 不含 $m=0$）。还得说明平均值确实取得到，例如用反证法：反设 $\theta\notin f(E)$，则 $f-\theta$ 在 $E$ 上严格同号，$h:=\lvert f-\theta\rvert$ 处处严格大于 $0$ 且 $\int_E h=0$；对 $h$ 应用 [[#^lem-12-1-35-e|Lemme 12.1.35 e)]]（一般有界集版）得 $\operatorname{Leb}(E)=0$，进而由 [[#^lem-12-1-35-ad|Lemme 12.1.35 a)]] 得 $\mu(E)=0$，与 $\mu(E)>0$ 矛盾。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
