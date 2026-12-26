---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[数学分析（多元）]]"
order: 1203
chapter: "Chapitre 12 (3/4)"
topics:
  - "[[Multivariable Calculus]]"
  - "[[Integral Calculus]]"
status: learning
created: 2026-12-14
updated: 2026-12-25
last_reviewed:
---

# 12-03 Fubini 定理

> [!info] 本篇定位
> - **系列导航**：[[12-02-可求积集与Jordan测度及积分性质|← 12-02：可求积集与 Jordan 测度]] ｜ **12-03（本文）** ｜ [[12-04-重积分的变量替换公式|12-04：重积分的变量替换公式 →]]
> - **课程页**：[[数学分析（多元）]]
> - **前置**：[[12-01-多元Riemann积分与Lebesgue可积判据#4.1 振幅和判据|12-01 振幅和判据]]、[[12-01-多元Riemann积分与Lebesgue可积判据#5.3 Darboux 可积判据|Darboux 判据]]、[[12-02-可求积集与Jordan测度及积分性质#3.3 可求积集上的 Lebesgue 可积判据|12-02 可求积集判据]]、[[12-02-可求积集与Jordan测度及积分性质#5.2 非负函数积分为零推几乎处处为零|12-02 非负积分为零引理]]

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 截面 $f_x$ 不可积的点上，$F(x)$ 的值为什么不能随便填？ → [[#1.2 外函数与坏截面的处理]]
> 2. 写出 Riemann 版 Fubini 定理的全部前提和三条结论。 → [[#2.1 闭盒上的 Fubini 定理]]
> 3. $f\in R(I\times J)$ 时，截面不可积的那些 $x$ 为什么只构成零测集？ → [[#3.3 证明截面几乎处处可积]]

---

前两篇已经建好闭盒与可求积集上的多元 Riemann 积分，但真要算出具体数值，还缺一件把高维重积分拆成一元积分的工具。先看三个立刻能动手想的对象：
- 抛物线下方区域 $E=\{0\le x\le 1,\ 0\le y\le x^2\}$：上一篇 [[12-02-可求积集与Jordan测度及积分性质#6 综合例题：抛物线下方区域的体积与可积性|12-02 §6]] 靠数 $N\times N$ 网格里的格子才夹出面积 $\frac13$，能不能用一元积分直接算出来？
- 正方形 $[0,1]^2$ 上的单线跳变函数 $f(x,y)=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$（本篇用 $\mathbf{1}_A$ 记集合 $A$ 的指示函数，与 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-18|12-02 Déf 12.1.18]] 的 $\chi_A$ 同义）：它整体 Riemann 可积，但沿 $x=\frac12$ 切出来的竖直截面是处处不连续的 Dirichlet 函数，内层积分根本不存在，外层函数该怎么定义？
- 累次积分 $\int_0^1\bigl(\int_y^1 e^{x^2}\,dx\bigr)dy$：被积函数 $e^{x^2}$ 没有初等原函数，内层写不出初等表达式，没法直接往下算，满足什么条件时才能放心交换积分次序？

这三个问题都指向本篇的核心定理——**Fubini 定理**（[[#^th-12-2-2|Th 12.2.2]]）。它告诉我们，闭盒上有界且整体可积的函数可以拆成先后两次低维积分，并且给出处理坏截面和交换次序的严格条件。

---

## 1 截面与外函数

要把乘积闭盒 $I\times J$ 上的积分拆成两步，先得给「固定一个变量后剩下的切片」和「对切片积分后得到的外层函数」定好记号。

### 1.1 截面函数

> [!tip] 💡 直白讲：沿坐标方向切开高维函数
> 把二元函数 $z=f(x,y)$ 想象成架在水平矩形底座 $I\times J$（$xy$ 平面）上方的曲面。固定 $x\in I$，沿底面竖线 $\{x\}\times J$ 竖直切一刀（平行于 $yz$ 平面），切面轮廓 $y\mapsto f(x,y)$ 称为竖直截面 $f_x$；固定 $y\in J$，沿底面横线 $I\times\{y\}$ 竖直切一刀（平行于 $xz$ 平面），切面轮廓 $x\mapsto f(x,y)$ 称为水平截面 $f^y$（这里的「竖直 / 水平」指底面 $xy$ 平面上的切片方向）。
>
> 切出截面本身只需要固定变量，不要求 $f$ 有界或可积。但即便 $f$ 在整块闭盒上 Riemann 可积，个别切面上依然可能出现不可积的函数，例如开头提到的单线跳变函数。

> [!note] 📘 Notation 12.2.1（前半：截面函数）
> 设 $I\subset\mathbb{R}^n$、$J\subset\mathbb{R}^m$ 为有界闭盒（允许退化），$f:I\times J\to\mathbb{R}$。对任意固定点 $x\in I$ 与 $y\in J$，定义**截面**（*section*）函数：
>
> $$
> f_x : J \to \mathbb{R}, \quad f_x(y) := f(x,y), \qquad f^y : I \to \mathbb{R}, \quad f^y(x) := f(x,y).
> $$

留意上下标和定义域的对应：下标 $x$ 是固定的第一个变量，自由变量在 $J$ 里，所以 $f_x$ 定义在 $J$ 上；上标 $y$ 是固定的第二个变量，自由变量在 $I$ 里，所以 $f^y$ 定义在 $I$ 上。本篇里的 $f_x, f^y$ 专指截面，不表示偏导数或乘方。

挑两个不相交的区间看一眼就能记住归属：取 $I=[0,2]$、$J=[3,6]$，$f(x,y)=x+2y$。固定 $x=0\in I$，竖直截面 $f_0:[3,6]\to\mathbb{R}$ 为 $f_0(y)=2y$，积分得 $\int_3^6 2y\,dy=27$；固定 $y=3\in J$，水平截面 $f^3:[0,2]\to\mathbb{R}$ 为 $f^3(x)=x+6$，积分得 $\int_0^2(x+6)\,dx=14$。

### 1.2 外函数与坏截面的处理

回到开头的单线跳变函数 $f(x,y)=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$。当 $x\ne\frac12$ 时，$f_x\equiv 0$ 处处连续；当 $x=\frac12$ 时，$f_{1/2}=\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ 不可积，普通内层积分 $\int_0^1 f_{1/2}(y)\,dy$ 不存在。

遇到这种「坏截面」，想定义外层函数 $F:I\to\mathbb{R}$ 以便继续谈 $F\in R(I)$ 与 $\int_I F$，既不能留空，也不能随手乱填。按 [[12-01-多元Riemann积分与Lebesgue可积判据#^def-12-1-4|12-01 Déf 12.1.4]]，Riemann 积分要求函数在闭盒 $I$ 的每一点都有有限实值，不能留洞；而 Riemann 可积性对零测集上的改值敏感，在坏点随意填常数可能直接毁掉 $F$ 的可积性（见下节的 [[#^ce-thomae-dirichlet|Thomae–Dirichlet 反例]]）。

解决办法是用每条有界截面都一定存在的 Darboux 下积分顶替。前两篇把 Darboux 下、上积分记作 $\underline{J}(\cdot)$ 与 $\overline{J}(\cdot)$（[[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-16|12-01 Th 12.1.16]]）；由于本篇第二个闭盒记作 $J$，为了避免撞名并标明积分域，本篇统一改记为 $\underline{\int_J} f_x,\ \overline{\int_J} f_x$ 与 $\underline{\int_I} f^y,\ \overline{\int_I} f^y$。

> [!note] 📘 Notation 12.2.1（后半：外函数 $F$ 与 $G$）
> 设 $I\subset\mathbb{R}^n$、$J\subset\mathbb{R}^m$ 为有界闭盒（允许退化），$f:I\times J\to\mathbb{R}$ **有界**。
>
> 定义外函数 $F:I\to\mathbb{R}$ 与 $G:J\to\mathbb{R}$：
>
> $$
> F(x) := \begin{cases} \displaystyle\int_J f_x(y)\,dy, & \text{若 } f_x \in R(J), \\[6pt] \displaystyle\underline{\int_J} f_x(y)\,dy, & \text{否则}, \end{cases} \qquad G(y) := \begin{cases} \displaystyle\int_I f^y(x)\,dx, & \text{若 } f^y \in R(I), \\[6pt] \displaystyle\underline{\int_I} f^y(x)\,dx, & \text{否则}. \end{cases}
> $$

^not-12-2-1

这里先核对三件直接跟定义绑在一起的事：
- **良定与一致有界**：由 $f$ 有界，存在 $M\ge 0$ 使 $\lvert f(x,y)\rvert\le M$ 对一切 $(x,y)\in I\times J$ 成立。每条截面都共享同一界 $\lvert f_x\rvert\le M$、$\lvert f^y\rvert\le M$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^def-12-1-14|12-01 Déf 12.1.14]]，上下 Darboux 积分处处良定，且 $\lvert F(x)\rvert\le M\lvert J\rvert$、$\lvert G(y)\rvert\le M\lvert I\rvert$。（若去掉「$f$ 有界」，即使在退化盒上满足 $f\in R(I\times J)$，也可能出现无界截面使下积分无定义，细节见 [[#3.4 另一条证法、易错点与条件总览|§3.4]]。）
- **两段分支合为同一恒等式**：在 $f_x\in R(J)$ 的好点上，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-17|12-01 Th 12.1.17]]（Darboux 可积判据），普通积分本来就等于下积分。因此处处有
  $$
  F(x) \equiv \underline{\int_J} f_x(y)\,dy \quad (\forall x\in I), \qquad G(y) \equiv \underline{\int_I} f^y(x)\,dx \quad (\forall y\in J).
  $$
- **换用上积分或中间值也够用**：后面 [[#3.2 证明外函数可积与累次积分相等|§3.2]] 会证明，当 $f$ 有界且 $f\in R(I\times J)$ 时，坏点处改取上积分 $\overline{\int_J} f_x$ 或上下积分之间的任意值，外函数同样可积且外积分等于重积分。

拿开头的单线跳变函数 $f(x,y)=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$ 算一遍：$x\ne\frac12$ 时 $F(x)=0$；坏点 $x=\frac12$ 处取下积分得 $F(\frac12)=\underline{\int_0^1}\mathbf{1}_{\mathbb{Q}}(y)\,dy=0$。于是 $F\equiv 0$ 处处连续，外积分自然是 $0$。

---

## 2 Fubini 定理与边界反例

定好外函数 $F,G$ 后，就可以给出闭盒上的 Fubini 定理，再通过四个反例看清定理每一条措辞的边界。

### 2.1 闭盒上的 Fubini 定理

> [!tip] 💡 直白讲：切面包求体积，与网格按行加、按列加
> 设 $I\times J$ 是有界闭盒，$f:I\times J\to\mathbb{R}$ **有界且整体 Riemann 可积**。先拿非负连续的 $f$ 来想，把它的图像看成一块立在矩形底面 $I\times J$ 上的面包：重积分 $\int_{I\times J}f$ 是整块体积；先固定 $x$ 切出一片算截面积 $F(x)$ 再沿 $x$ 叠起来就是 $\int_I F(x)\,dx$，改沿 $y$ 切就是 $\int_J G(y)\,dy$。$f$ 有正有负时，体积按正负抵消来算，算法不变。离散到网格上，这就好比把一张二维数表的所有格子一起加总，等于先按列相加再汇总各列，也等于先按行相加再汇总各行。
>
> 在上述前提下，重积分与这两种先切片再汇总的累次积分全部相等；个别切面可能不可积，但坏切面只占一个零测集，在那里用下积分顶替即可。注意重积分和累次积分仍是两个不同概念。反过来推不行：两个累次积分都存在而且相等，也推不出整体可积；若是无界函数，两种次序甚至可能算出不同的数。

> [!info] 📐 Th 12.2.2（Fubini 定理，*théorème de Fubini*）
> 设 $I\subset\mathbb{R}^n$、$J\subset\mathbb{R}^m$ 为有界闭盒（允许退化），$f:I\times J\to\mathbb{R}$ **有界**且 $f\in R(I\times J)$。（当 $I,J$ 均非退化时，有界性由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]] 自动推出。）沿用 [[#^not-12-2-1|Notation 12.2.1]] 定义的外函数 $F:I\to\mathbb{R}$ 与 $G:J\to\mathbb{R}$，则：
> - **a)** 集合 $\{x\in I : f_x\notin R(J)\}$ 是 $\mathbb{R}^n$ 中的 Lebesgue 零测集，集合 $\{y\in J : f^y\notin R(I)\}$ 是 $\mathbb{R}^m$ 中的 Lebesgue 零测集；
> - **b)** 函数 $F:I\to\mathbb{R}$ 与 $G:J\to\mathbb{R}$ 都是 Riemann 可积的（即 $F\in R(I),\ G\in R(J)$）；
> - **c)** 重积分等于两个**累次积分**（*intégrales itérées*）：
>
> $$
> \begin{aligned}
> \int_{I\times J} f(x,y)\,dx\,dy &= \int_I F(x)\,dx = \int_I \left(\int_J f(x,y)\,dy\right) dx \\
> &= \int_J G(y)\,dy = \int_J \left(\int_I f(x,y)\,dx\right) dy.
> \end{aligned}
> $$

^th-12-2-2

读这条定理时，看清三件事就不容易用错：
1. **两个例外集分属两个因子空间**：坏 $x$ 集在 $\mathbb{R}^n$ 中零测，坏 $y$ 集在 $\mathbb{R}^m$ 中零测。维数 $n,m$ 不必都是 $1$，比如 $n=2,m=1$ 时，定理把三重积分拆成「先一维后二维」和「先二维后一维」。
2. **累次积分记号的简写约定**：在零测的坏截面点上，普通内积分 $\int_J f(x,y)\,dy$ 并不存在。定理最后把 $\int_I\bigl(\int_J f(x,y)\,dy\bigr)dx$ 与 $\int_I F(x)\,dx$ 并列写出，意思是把前者按 [[#^not-12-2-1|Notation 12.2.1]] 理解为 $\int_I F(x)\,dx$（同理把另一侧理解为 $\int_J G(y)\,dy$）。
3. **区分三种不同层次的 Fubini**：离散双指标级数的换序靠非负性或绝对可和（[[PD-07-常用离散分布族与可和族级数理论#4. 反例警示：如果丢掉条件 (1) 和 (2)，离散 Fubini 如何彻底崩溃？|PD-07 离散换序反例]]）；本篇的 Riemann 版限定在有界闭盒与有界可积函数上；而无界区域（如二元高斯分布）或无界密度超出了本篇的范围：通常用测度论里的 Lebesgue 版 Fubini–Tonelli 定理（要求非负可测，或可测且整体绝对可积 $\iint\lvert f\rvert<\infty$），个别题目也可以先截断、再证明极限能换序。

### 2.2 四个反例看清定理边界

下面四个反例分别检验：为什么截面可积只能说「几乎处处」、为什么例外集不能升级成 Jordan 零测且坏点不能随便填值、为什么逆命题不成立，以及无界函数如何越出定理范围。

> [!danger] ✗ 反例：整体可积时，个别截面仍可能完全不可积
> 想推翻「$f\in R(I\times J)$ 就能保证每条截面都可积」，只要把一条一维不可积的 Dirichlet 函数放进二维的一条竖线段里。在 $[0,1]^2$ 上取开头的函数
>
> $$
> f(x,y) := \mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y).
> $$
>
> 在相对开集 $([0,1]\setminus\{\frac12\})\times[0,1]$ 上 $f$ 局部恒为 $0$，处处连续，因此不连续点集 $D_f\subset\{\frac12\}\times[0,1]$。这条竖线段是 $\mathbb{R}^2$ 中的退化闭盒，二维体积为 $0$，故 $\operatorname{Leb}(D_f)=0$；又 $0\le f\le 1$ 有界，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|12-01 Th 12.1.13]]（Lebesgue 可积判据）得 $f\in R([0,1]^2)$（且每个非退化小块都含 $x\ne\frac12$ 的点，下和恒为 $0$，故重积分为 $0$）。
>
> 但在 $x=\frac12$ 处，竖直截面 $f_{1/2}=\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ 处处不连续，不属于 $R([0,1])$。二维里面积为零的一条线，拆回一维就是整段 $[0,1]$，足够放下一个 Dirichlet 函数；所以截面可积的结论只能说「几乎处处」，不能说「处处」。

^ce-single-bad

上面的坏截面集只是一个单点 $\{\frac12\}$，既是 Lebesgue 零测也是 Jordan 零测。如果把坏截面铺满所有有理横坐标，还能保持整体可积吗？

> [!danger] ✗ 反例：坏截面集未必是 Jordan 零测，且坏点统一改填 1 会毁掉外函数可积性
> 想让坏截面集在 $[0,1]$ 里稠密（因而不再是 Jordan 零测），直接取 $\mathbf{1}_{\mathbb{Q}}(x)\mathbf{1}_{\mathbb{Q}}(y)$ 会让函数处处不连续而失去整体可积性。改用 [[12-01-多元Riemann积分与Lebesgue可积判据#4.3 点振幅与层集紧性|12-01 §4.3 的 Thomae 函数]] $T(x)$（$x=p/q\in\,]0,1[$ 既约时取 $1/q$，$T(0)=T(1)=1$，无理点取 $0$）去压住各条有理竖线的振幅，在 $[0,1]^2$ 上令
>
> $$
> h(x,y) := T(x)\mathbf{1}_{\mathbb{Q}}(y).
> $$
>
> 显然 $0\le h\le 1$ 有界。在任意无理横坐标点 $(x_0,y_0)$ 处，$0\le h(x,y)\le T(x)\xrightarrow{x\to x_0}0=h(x_0,y_0)$，故 $h$ 连续。因此不连续点集含于可数条零测线段之并 $(\mathbb{Q}\cap[0,1])\times[0,1]$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（可数并零测）与 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|Th 12.1.13]] 得 $h\in R([0,1]^2)$（每个非退化块都有无理横坐标点，下和恒 $0$，重积分为 $0$）。
>
> 现在看竖直截面：无理点处 $h_x\equiv 0\in R([0,1])$；有理点 $x\in\mathbb{Q}\cap[0,1]$ 处 $T(x)>0$，$h_x=T(x)\mathbf{1}_{\mathbb{Q}}\notin R([0,1])$，下积分为 $0$、上积分为 $T(x)$。由此看出三件事：
> - 坏 $x$ 集正是 $\mathbb{Q}\cap[0,1]$，由 [[12-02-可求积集与Jordan测度及积分性质#4.2 Jordan 零测与 Lebesgue 零测|12-02 §4.2]] 知它是 Lebesgue 零测集，但**不是 Jordan 零测集**，因此定理的零测结论不能加强成 Jordan 零测；
> - 另一侧水平截面在 $y\notin\mathbb{Q}$ 时恒为 $0$、在 $y\in\mathbb{Q}$ 时为 $T\in R([0,1])$，坏 $y$ 集为空，可见两侧例外集可以高度不对称；
> - 在坏 $x$ 上按定义取下积分得 $F\equiv 0\in R([0,1])$（取上积分得 $T\in R([0,1])$），外积分皆为 $0$；若擅自在每个坏点 $x\in\mathbb{Q}\cap[0,1]$ 一律改填 $1$，新函数变成不可积的 Dirichlet 函数 $\mathbf{1}_{\mathbb{Q}\cap[0,1]}$，外函数可积性与外积分一起失效。
>
> 对比上一个单点坏截面例：若只在单点 $x=\frac12$ 改填 $2$，外函数 $2\mathbf{1}_{\{1/2\}}$ 仍然可积且外积分为 $0$。这说明在 $f$ 有界且整体可积下，把坏点取值夹在下、上积分之间是保外函数可积的**充分条件**，而非「越界就一定不可积」的必要条件。

^ce-thomae-dirichlet

前两个反例都满足整体可积。反过来，如果两条累次积分在每一点都有定义而且算出来相等，能不能反推整体可积？

> [!danger] ✗ 反例：两个累次积分处处存在且相等，整体仍可能不可积（逆命题不成立）
> 想推翻逆命题，一个办法是造这样的点集：在 $[0,1]^2$ 里处处稠密（让每块上确界都是 $1$、下确界都是 $0$），却被每条水平线和竖直线至多碰到有限次。直接取 $\mathbb{Q}^2\cap[0,1]^2$ 不行，因为有理竖线上的截面是 Dirichlet 函数，本身就不可积。改成只留**同素数分母**的点对就能做到：在 $[0,1]^2$ 上令
>
> $$
> A := \left\{\left(\frac{m}{p},\,\frac{n}{p}\right) : p\text{ 为素数},\; 1\le m,n\le p-1\right\}, \qquad f := \mathbf{1}_A.
> $$
>
> 先看任意竖直截面 $f_x$：若 $x$ 不能写成素数分母的既约分数，则 $f_x\equiv 0$；若 $x=m/p$（$p$ 为素数，$1\le m\le p-1$），因为 $m$ 与 $p$ 互素，素分母 $p$ 被 $x$ 唯一确定，于是这条竖线至多只碰到 $A$ 的 $p-1$ 个点（$y=\frac1p,\dots,\frac{p-1}{p}$）。只在有限个点非零的函数必定可积且积分为 $0$。对称地，每条水平截面 $f^y$ 也至多在有限个点非零，积分为 $0$。因此两族截面处处可积，两个累次积分处处存在且同为 $0$。
>
> 再看整体可积性：任取非退化子块 $[u_1,v_1]\times[u_2,v_2]\subset[0,1]^2$。因素数有无穷多个，取素数 $p>\max\bigl(\frac{2}{v_1-u_1},\,\frac{2}{v_2-u_2}\bigr)$，则开区间 $]pu_1,pv_1[$ 与 $]pu_2,pv_2[$ 长度均大于 $2$，各自必含整数 $m,n\in\{1,\dots,p-1\}$，从而 $(m/p,n/p)\in A$；同时子块显然含无理点（不在 $A$ 中）。因此任意分割下恒有下和 $s(f,P)=0$、上和 $S(f,P)=1$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-17|12-01 Th 12.1.17]] 知 $f\notin R([0,1]^2)$。

^ce-prime-grid

还有一类经常被误认成「Fubini 反例」的经典算式，两种次序算出相反数，问题出在函数无界、不满足定理前提。

> [!danger] ✗ 边界例：无界函数两种次序算出不同值，是前提越界而非定理反例
> 在 $[0,1]^2\setminus\{(0,0)\}$ 上考察
>
> $$
> f(x,y) := \frac{x^2 - y^2}{(x^2 + y^2)^2},
> $$
>
> 分母仅在原点为零（若在原点补值 $f(0,0):=0$，便可看作 $[0,1]^2$ 上的函数且保持反对称性）。直接求导可得 $\partial_y\bigl(\frac{y}{x^2+y^2}\bigr)=\frac{x^2-y^2}{(x^2+y^2)^2}$。对每个固定的 $x\in\,]0,1]$，截面 $y\mapsto f(x,y)$ 在整个闭区间 $[0,1]$ 上连续，内层常义积分为
>
> $$
> \int_0^1 \frac{x^2 - y^2}{(x^2 + y^2)^2}\,dy = \left[\frac{y}{x^2 + y^2}\right]_0^1 = \frac{1}{1 + x^2},
> $$
>
> 仅在 $x=0$ 处，截面 $f(0,y)=-1/y^2$（$y>0$）在 $y\to 0^+$ 时无界、内层积分发散。外层对 $x\in\,]0,1]$ 取反常积分 $\int_{0^+}^1\frac{1}{1+x^2}\,dx$（或忽略单点 $x=0$ 直接在 $[0,1]$ 上积 $\frac{1}{1+x^2}$），都得到 $\frac{\pi}{4}$。由反对称性 $f(y,x)=-f(x,y)$，先对 $x$ 再对 $y$ 积分却得到 $-\frac{\pi}{4}$。
>
> 本例并未推翻 [[#^th-12-2-2|Th 12.2.2]]，它**不满足定理前提**：沿射线 $y=x/2$ 趋近原点时，$f(x,x/2)=\frac{12}{25x^2}\to+\infty$，无论在原点怎样补值，$f$ 在 $[0,1]^2$ 上都无界，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]] 知它不属于 $R([0,1]^2)$。即便放进测度论的 Lebesgue 版 Fubini–Tonelli 定理，本例也因变号（不满足 Tonelli 非负条件）且不绝对可积而无法直接换序：在区域 $0<y<x/2\ (0<x\le 1)$ 上 $f>0$，有 $\int_0^{x/2}\lvert f\rvert\,dy=\bigl[\frac{y}{x^2+y^2}\bigr]_0^{x/2}=\frac{2}{5x}$，再对 $x\in\,]0,1]$ 积分发散，故 $\iint_{[0,1]^2\setminus\{(0,0)\}}\lvert f\rvert=+\infty$。

^ce-unbounded-improper

---

## 3 Fubini 定理的证明

现在证明 [[#^th-12-2-2|Th 12.2.2]]。动笔之前，先想清楚证明从哪里下手、为什么不走另外几条看似省事的路。

> [!question] 🧭 入手
> - **最自然的想法**：把 $I$ 的分割 $P=\{I_1,\dots,I_k\}$ 与 $J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$ 拼成乘积网格 $R=\{I_i\times J_j\}$。按外层子块 $I_i$ 把二维 Darboux 上下和分组，就能把任意夹在 $[\underline{\int_J} f_x,\ \overline{\int_J} f_x]$ 之间的函数 $\Phi$（同时涵盖外函数 $F$ 与上积分函数）的上下和同时夹进 $[s(f,R), S(f,R)]$；再令网格变细，把两头压拢，外函数可积与累次积分相等就一起证出来。至于坏截面零测，把坏截面按上下积分落差 $>\eta$ 分层，每碰到坏截面的竖带都在全局振幅和里贡献至少 $\eta\lvert I_i\rvert$，总振幅和任意小便把这些竖带的总体积压到任意小。
> - **为什么会这么想**：前提 $f\in R(I\times J)$ 交给我们的核心工具，是细分割上的振幅和 $S(f,R)-s(f,R)$ 可以任意小（[[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-12|12-01 Prop 12.1.12]]）。乘积网格把 $(n+m)$ 维体积拆成 $\lvert I_{ij}\rvert=\lvert I_i\rvert\lvert J_j\rvert$，让双指标求和天然能按外层块 $I_i$ 合并；而在坏截面处用下积分 $\underline{\int_J} f_x$ 顶替，正好让 $F$ 处处有定义且留在夹逼区间 $[\underline{\int_J} f_x,\ \overline{\int_J} f_x]$ 里，所以夹逼对坏截面也照样成立。
> - **为什么不选别的路**：不能指望先证坏截面零测，再凭「$F$ 与普通内积分几乎处处相等」直接推出 $F\in R(I)$。如 [[12-02-可求积集与Jordan测度及积分性质#5.3 线性性、商空间、绝对值与单调上下界|12-02 §5.3]] 与 [[#^ce-thomae-dirichlet|Thomae–Dirichlet 反例]] 所示，Riemann 可积性在零测集改值下并不保持，所以本文改用乘积分割上的双边夹逼，把整体可积性传给外函数。证坏截面零测时，全体坏点集 $N=\{\overline{\int_J} f_x-\underline{\int_J} f_x>0\}$ 上的落差可以任意逼近 $0$，没有统一的正下界；下面的估计要除以一个固定正数，所以先对落差分层，一层一层地估计。另外，先证完外函数可积与积分相等后，用 [[12-02-可求积集与Jordan测度及积分性质#^lem-12-1-35-e|12-02 Lemme 12.1.35 e)]]（非负积分为零推几乎处处为零）两行也能推出截面几乎处处可积；这条捷径完全走得通，只是不如直接覆盖路线自足，也会错过「单层坏集都是 Jordan 零测」的额外信息，下面在 [[#3.4 另一条证法、易错点与条件总览|§3.4]] 并列给出。

### 3.1 乘积分割与步长关系

任取 $I$ 的分割 $P=\{I_1,\dots,I_k\}$ 与 $J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$（正文用 $\ell$ 记块数，避免与数字 $1$ 混淆），定义**乘积分割**（*partition produit*）

$$
R := \bigl\{I_{ij} := I_i \times J_j : 1\le i\le k,\; 1\le j\le \ell\bigr\}.
$$

乘积分割 $R$ 是 $I\times J$ 的合法分割（注意无括号的 $R$ 表示乘积分割，带括号的 $R(I\times J)$ 表示可积函数类），因为两个闭盒的笛卡尔积仍是闭盒、并集拼满 $I\times J$，且两乘积块只要有一个因子下标不同，内部就不相交。

更重要的是步长公式：乘积闭盒的欧氏直径是两因子直径的勾股斜边，因此

$$
\lambda(R) = \sqrt{\lambda(P)^2 + \lambda(Q)^2} \le \sqrt{2}\,\max\bigl(\lambda(P),\,\lambda(Q)\bigr).
$$

不要把 $\lambda(R)$ 误记成 $\max(\lambda(P),\lambda(Q))$：比如 $\lambda(P)=\frac32$、$\lambda(Q)=2$ 时，最大值是 $2$，真实步长却是 $\frac52$，若步长门槛给成 $\frac94$ 就会超标。另外，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-3|12-01 Prop 12.1.3]]（步长基非空），对任意 $\delta>0$ 都存在分割 $P,Q$ 满足 $\max(\lambda(P),\lambda(Q))<\delta$，从而 $\lambda(R)<\sqrt{2}\delta$。

> [!note]- 折叠证明：乘积分割的合法性与步长公式
> 1. **闭盒与覆盖**：按 [[12-01-多元Riemann积分与Lebesgue可积判据#^def-12-1-1|12-01 Déf 12.1.1]]，设 $I_i=\prod_{r=1}^n[a_r,b_r]$、$J_j=\prod_{s=1}^m[c_s,d_s]$，则 $I_i\times J_j$ 仍是 $\mathbb{R}^{n+m}$ 中的闭盒。由集合分配律，$\bigcup_{i=1}^k\bigcup_{j=1}^\ell (I_i\times J_j)=\bigl(\bigcup_{i=1}^k I_i\bigr)\times\bigl(\bigcup_{j=1}^\ell J_j\bigr)=I\times J$。
> 2. **内部两两不交**：由乘积拓扑知 $\operatorname{int}_{\mathbb{R}^{n+m}}(I_i\times J_j)=\operatorname{int}_{\mathbb{R}^n}(I_i)\times\operatorname{int}_{\mathbb{R}^m}(J_j)$（任一因子退化则内部为空）。当 $(i,j)\ne(i',j')$ 时，必有 $i\ne i'$ 或 $j\ne j'$，相应因子内部不相交，故两乘积块内部不相交。
> 3. **步长勾股公式**：由 [[12-01-多元Riemann积分与Lebesgue可积判据#^def-12-1-2|12-01 Déf 12.1.2]]，闭盒欧氏直径是对角线长，对 $(x,y),(x',y')\in I_i\times J_j$ 有 $\lVert(x,y)-(x',y')\rVert^2=\lVert x-x'\rVert^2+\lVert y-y'\rVert^2$，两端分别对 $x,x'\in I_i$ 与 $y,y'\in J_j$ 独立取上确界，得 $\operatorname{diam}(I_i\times J_j)^2=\operatorname{diam}(I_i)^2+\operatorname{diam}(J_j)^2$。再对 $1\le i\le k$ 与 $1\le j\le \ell$ 独立取最大值，即得 $\lambda(R)=\sqrt{\lambda(P)^2+\lambda(Q)^2}\le\sqrt{2}\max(\lambda(P),\lambda(Q))$。
> 4. **任意细的 $(P,Q)$ 存在**：给定 $\delta>0$，分别对 $I$ 与 $J$ 调用 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-3|12-01 Prop 12.1.3]]，即可取出满足 $\lambda(P)<\delta$ 与 $\lambda(Q)<\delta$ 的一对分割（若某盒退化为单点，取单块分割即有步长 $0<\delta$）。$\blacksquare$

### 3.2 证明外函数可积与累次积分相等

先证 [[#^th-12-2-2|Th 12.2.2]] 的后两条结论（外函数可积与累次积分相等），这一步完全不依赖截面几乎处处可积，而且顺手把任意夹在下积分与上积分之间的函数 $\Phi$ 一次证完。

![[analyse-fubini-grid.svg|780]]

看上面那张图左栏：固定外层子块 $I_i$，整条蓝色竖带由 $I_{i1},\dots,I_{i\ell}$ 摞成。竖带里任取一条红色截面 $\{x\}\times J$，它在第 $j$ 个乘积子块 $I_{ij}$ 里的切片下确界不小于该子块上的下确界 $m_{ij}:=\inf_{I_{ij}} f$，切片上确界不超过该子块上的上确界 $M_{ij}:=\sup_{I_{ij}} f$。按这三步先自己试着把证明写一遍，卡住了再展开核对：
- 第 1 步：固定乘积分割 $R=\{I_{ij}\}$ 与任意满足 $\underline{\int_J} f_x\le\Phi(x)\le\overline{\int_J} f_x$ 的函数 $\Phi$，在第 $i$ 条竖带内用与 $x$ 无关的常数和 $\sum_j m_{ij}\lvert J_j\rvert$ 与 $\sum_j M_{ij}\lvert J_j\rvert$ 夹住 $\Phi(x)$。
- 第 2 步：对 $x\in I_i$ 取下确界与上确界，再乘 $\lvert I_i\rvert$ 求和并用 $\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$，得到核心夹逼链 $s(f,R)\le s(\Phi,P)\le\underline{\int_I}\Phi\le\overline{\int_I}\Phi\le S(\Phi,P)\le S(f,R)$。
- 第 3 步：由 $f\in R(I\times J)$ 取细乘积分割把 $S(f,R)-s(f,R)$ 压到 $<\varepsilon$，同时推出 $\Phi\in R(I)$ 与 $\int_I\Phi=\int_{I\times J}f$，最后特取 $F$ 与上积分，并交换变量处理 $G$。

> [!note]- 折叠证明：外函数可积与累次积分相等
> 由前提，$f$ 在 $I\times J$ 上有界，取 $M\ge 0$ 使 $\lvert f(x,y)\rvert\le M$（$\forall (x,y)\in I\times J$）。任取函数 $\Phi:I\to\mathbb{R}$，满足对一切 $x\in I$ 均有
>
> $$
> \underline{\int_J} f_x(y)\,dy \le \Phi(x) \le \overline{\int_J} f_x(y)\,dy.
> $$
>
> 因每条截面满足 $\lvert f_x\rvert\le M$，有 $\lvert\Phi(x)\rvert\le M\lvert J\rvert$，故 $\Phi$ 在 $I$ 上有界，其 Darboux 上下和与上下积分均良定。
>
> **第 1 步（单条竖带内的逐点夹逼）**：任取 $I$ 的分割 $P=\{I_1,\dots,I_k\}$ 与 $J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$，组成乘积分割 $R=\{I_{ij}=I_i\times J_j\}$。记 $m_{ij}:=\inf_{I_{ij}} f$、$M_{ij}:=\sup_{I_{ij}} f$。
>
> 固定 $i\in\{1,\dots,k\}$ 与块内任意一点 $x\in I_i$。对每个 $j\in\{1,\dots,\ell\}$，因切片 $\{x\}\times J_j\subset I_i\times J_j=I_{ij}$，有
>
> $$
> m_{ij} \le \inf_{y\in J_j} f_x(y) \le \sup_{y\in J_j} f_x(y) \le M_{ij}.
> $$
>
> 两边乘以非负体积 $\lvert J_j\rvert\ge 0$ 并对 $j=1,\dots,\ell$ 求和，结合 $s(f_x,Q)\le\underline{\int_J} f_x\le\Phi(x)\le\overline{\int_J} f_x\le S(f_x,Q)$，得到对一切 $x\in I_i$ 成立的链条：
>
> $$
> \sum_{j=1}^{\ell} m_{ij}\lvert J_j\rvert \le s(f_x,Q) \le \underline{\int_J} f_x(y)\,dy \le \Phi(x) \le \overline{\int_J} f_x(y)\,dy \le S(f_x,Q) \le \sum_{j=1}^{\ell} M_{ij}\lvert J_j\rvert.
> $$
>
> **第 2 步（对 $x\in I_i$ 取确界并外层求和）**：上式最左端 $\sum_{j=1}^\ell m_{ij}\lvert J_j\rvert$ 与最右端 $\sum_{j=1}^\ell M_{ij}\lvert J_j\rvert$ 都不含 $x$，分别是 $\Phi$ 在 $I_i$ 上的常数下界与常数上界。对 $x\in I_i$ 取下确界与上确界，得
>
> $$
> \sum_{j=1}^{\ell} m_{ij}\lvert J_j\rvert \le \inf_{x\in I_i} \Phi(x) \le \sup_{x\in I_i} \Phi(x) \le \sum_{j=1}^{\ell} M_{ij}\lvert J_j\rvert.
> $$
>
> 两边同乘 $\lvert I_i\rvert\ge 0$ 并对 $i=1,\dots,k$ 求和。按 [[12-01-多元Riemann积分与Lebesgue可积判据#^def-12-1-1|12-01 Déf 12.1.1]]，闭盒体积是各边长的乘积，故乘积子块的 $(n+m)$ 维体积满足 $\lvert I_{ij}\rvert=\lvert I_i\rvert\lvert J_j\rvert$（其中 $\lvert I_i\rvert$ 为 $n$ 维体积、$\lvert J_j\rvert$ 为 $m$ 维体积）。于是最左端化为 $s(f,R)$，最右端化为 $S(f,R)$，中间两项分别是 $s(\Phi,P)$ 与 $S(\Phi,P)$。再结合上下积分位于任意上下和之间，对一切分割 $P,Q$ 及乘积分割 $R$ 恒有
>
> $$
> s(f,R) \le s(\Phi,P) \le \underline{\int_I} \Phi(x)\,dx \le \overline{\int_I} \Phi(x)\,dx \le S(\Phi,P) \le S(f,R). \tag{*}
> $$
>
> **第 3 步（取细分割压拢两头）**：给定任意 $\varepsilon>0$。因为 $f$ 有界且 $f\in R(I\times J)$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-12|12-01 Prop 12.1.12]]（振幅和判据，且 $S(f,R)-s(f,R)=\sum\operatorname{osc}(f,I_{ij})\lvert I_{ij}\rvert$），存在 $\delta'>0$，使一切步长 $\lambda(R)<\delta'$ 的分割满足 $S(f,R)-s(f,R)<\varepsilon$。
>
> 令 $\delta:=\delta'/\sqrt{2}>0$，由 [[#3.1 乘积分割与步长关系|§3.1]] 取一对分割 $(P,Q)$ 使 $\max(\lambda(P),\lambda(Q))<\delta$，则乘积分割 $R$ 满足 $\lambda(R)<\delta'$。代入 $(*)$ 得
>
> $$
> 0 \le \overline{\int_I} \Phi(x)\,dx - \underline{\int_I} \Phi(x)\,dx \le S(f,R) - s(f,R) < \varepsilon.
> $$
>
> 由 $\varepsilon>0$ 任意，得 $\underline{\int_I}\Phi=\overline{\int_I}\Phi$。因 $\Phi$ 有界，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-17|12-01 Th 12.1.17]]（Darboux 可积判据）立得 $\Phi\in R(I)$，且 $\int_I\Phi=\underline{\int_I}\Phi=\overline{\int_I}\Phi$。
>
> 又因为 $\int_{I\times J} f$ 与 $\int_I \Phi$ 同落在区间 $[s(f,R), S(f,R)]$ 内，有
>
> $$
> \left\lvert \int_I \Phi(x)\,dx - \int_{I\times J} f(x,y)\,dx\,dy \right\rvert \le S(f,R) - s(f,R) < \varepsilon.
> $$
>
> 再由 $\varepsilon>0$ 任意，得 $\int_I\Phi(x)\,dx=\int_{I\times J} f(x,y)\,dx\,dy$。
>
> 特取 $\Phi(x)=F(x)\equiv\underline{\int_J} f_x$（以及上积分函数 $\overline{F}(x):=\overline{\int_J} f_x$），即得 $F\in R(I)$（以及 $\overline{F}\in R(I)$）且
>
> $$
> \int_{I\times J} f(x,y)\,dx\,dy = \int_I F(x)\,dx = \int_I \left(\overline{\int_J} f_x(y)\,dy\right) dx.
> $$
>
> 交换两个变量的角色（$I\leftrightarrow J$、$x\leftrightarrow y$、$P\leftrightarrow Q$），对 $G(y)\equiv\underline{\int_I} f^y$ 重复上述论证，即得 $G\in R(J)$ 且 $\int_J G(y)\,dy=\int_{I\times J} f(x,y)\,dx\,dy$。$\blacksquare$

### 3.3 证明截面几乎处处可积

接着证明 [[#^th-12-2-2|Th 12.2.2]] 的第一条结论：坏截面集 $N:=\{x\in I:f_x\notin R(J)\}$ 在 $\mathbb{R}^n$ 中零测（另一侧坏 $y$ 集对称）。

由 Darboux 可积判据，截面 $f_x$ 不可积当且仅当它的上下积分之差严格大于 $0$。为了拿到统一的正阈值，对每个 $\eta>0$ 定义截面落差层集

$$
N_\eta := \left\{x\in I : \overline{\int_J} f_x(y)\,dy - \underline{\int_J} f_x(y)\,dy > \eta\right\}.
$$

注意不要把这里的 $N_\eta$ 和 [[12-01-多元Riemann积分与Lebesgue可积判据#4.3 点振幅与层集紧性|12-01 §4.3]] 的点振幅层集 $D_\eta$ 混在一起：那里测的是单点振幅 $\ge\eta$，要靠 $D_\eta$ 的紧性从开覆盖抽出有限子覆盖；这里测的是整条截面的上下积分之差（即便把 $>$ 换成 $\ge$ 也未必闭），但下面直接从 $I$ 的有限分割 $P$ 中挑出碰到 $N_\eta$ 的子块，天然就是有限覆盖，不需要紧性。

回看上一节那张图右栏：如果外层子块 $I_i$ 碰到了 $N_\eta$，块内就有一个坏点 $x_i$，整条切片 $\{x_i\}\times J_j$ 都落在乘积块 $I_{ij}$ 里，切片的起伏不超过整块振幅 $\operatorname{osc}(f, I_{ij})$。按下面三步先自己试写一遍，再展开核对：
- 第 1 步：把坏截面集拆成可数并 $N=\bigcup_{r=1}^\infty N_{1/r}$，将问题归约到证明对任意 $\eta>0$ 均有 $\operatorname{Leb}(N_\eta)=0$。
- 第 2 步：对任意乘积分割 $R=\{I_i\times J_j\}$，把碰到 $N_\eta$ 的坏块 $I_i$ 收进指标集 $A$，由切片振幅不超过整块振幅得到 $\eta<\sum_{j=1}^\ell\operatorname{osc}(f,I_{ij})\lvert J_j\rvert$，再乘 $\lvert I_i\rvert$ 对坏块求和并用 $\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$，把坏块总体积压到 $\le\frac{1}{\eta}(S(f,R)-s(f,R))$。
- 第 3 步：给定 $\varepsilon>0$，取步长足够细的乘积分割使全局振幅和 $<\eta\varepsilon$，由此得到覆盖 $N_\eta$ 且总体积 $<\varepsilon$ 的有限闭盒族 $\{I_i:i\in A\}$。

> [!note]- 折叠证明：截面几乎处处可积
> **第 1 步（阈值分层与可数并）**：因 $f$ 在 $I\times J$ 上有界，每条截面 $f_x$ 有界。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-17|12-01 Th 12.1.17]]（Darboux 可积判据），有
>
> $$
> f_x\notin R(J) \iff \overline{\int_J} f_x(y)\,dy - \underline{\int_J} f_x(y)\,dy > 0.
> $$
>
> 对每个正数 $d>0$，由 Archimedean 性质存在正整数 $r>1/d$ 使 $d>1/r$，因此
>
> $$
> N = \{x\in I : f_x\notin R(J)\} = \bigcup_{r=1}^{\infty} N_{1/r}.
> $$
>
> 由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（可数个零测集之并仍零测），只需证对任意 $\eta>0$ 均有 $\operatorname{Leb}(N_\eta)=0$（在 $\mathbb{R}^n$ 中）。
>
> 若 $\lvert J\rvert=0$，则每条截面的上下和恒为 $0$，上下积分均为 $0$，故 $N_\eta=\varnothing$，结论平凡成立。下设 $\lvert J\rvert>0$。
>
> **第 2 步（坏块振幅估计）**：任取 $I$ 的分割 $P=\{I_1,\dots,I_k\}$ 与 $J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$，拼成乘积分割 $R=\{I_{ij}=I_i\times J_j\}$。收集所有碰到 $N_\eta$ 的坏块下标：
>
> $$
> A := \bigl\{1\le i\le k : I_i\cap N_\eta \ne \varnothing\bigr\}.
> $$
>
> 对每个 $i\in A$，选取一个依赖 $i$ 的见证点 $x_i\in I_i\cap N_\eta$。因为上和不小于上积分、下和不大于下积分，有
>
> $$
> \eta < \overline{\int_J} f_{x_i}(y)\,dy - \underline{\int_J} f_{x_i}(y)\,dy \le S(f_{x_i}, Q) - s(f_{x_i}, Q) = \sum_{j=1}^{\ell} \operatorname{osc}(f_{x_i}, J_j)\,\lvert J_j\rvert.
> $$
>
> 对每个 $j$，由于切片 $\{x_i\}\times J_j\subset I_i\times J_j=I_{ij}$，切片上的上确界不超过整块上确界、下确界不低于整块下确界，立得
>
> $$
> \operatorname{osc}(f_{x_i}, J_j) \le \operatorname{osc}(f, I_{ij}).
> $$
>
> 代入上式即得
>
> $$
> \eta < \sum_{j=1}^{\ell} \operatorname{osc}(f, I_{ij})\,\lvert J_j\rvert \qquad (\forall i\in A).
> $$
>
> （也可在每块 $J_j$ 中选两套标记点把上下和之差换成带点函数差再放大到 $\operatorname{osc}(f,I_{ij})$，得到的是同一不等式。）
>
> 将上式两边乘以非负体积 $\lvert I_i\rvert\ge 0$ 并对 $i\in A$ 求和。由于 $A$ 可能为空或某坏块体积 $\lvert I_i\rvert$ 可能为 $0$，求和后保留非严格不等号 $\le$；再利用 $\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$，并由各项非负将外层求和补齐到全部 $1\le i\le k$：
>
> $$
> \eta \sum_{i\in A} \lvert I_i\rvert \le \sum_{i\in A}\sum_{j=1}^{\ell} \operatorname{osc}(f, I_{ij})\,\lvert I_i\rvert\,\lvert J_j\rvert \le \sum_{i=1}^{k}\sum_{j=1}^{\ell} \operatorname{osc}(f, I_{ij})\,\lvert I_{ij}\rvert = S(f,R) - s(f,R).
> $$
>
> 两边同除以 $\eta>0$，得到
>
> $$
> \sum_{i\in A} \lvert I_i\rvert \le \frac{1}{\eta}\sum_{i=1}^{k}\sum_{j=1}^{\ell} \operatorname{osc}(f, I_{ij})\,\lvert I_{ij}\rvert = \frac{S(f,R) - s(f,R)}{\eta}.
> $$
>
> **第 3 步（有限覆盖收尾）**：因为 $N_\eta\subset I=\bigcup_{i=1}^k I_i$，每个 $x\in N_\eta$ 必落在某个满足 $I_i\cap N_\eta\ne\varnothing$ 的子块里，因此有限闭盒族 $\{I_i:i\in A\}$ 覆盖 $N_\eta$。
>
> 给定任意 $\varepsilon>0$。因为 $f$ 有界且 $f\in R(I\times J)$，对目标预算 $\eta\varepsilon>0$ 调用 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-12|12-01 Prop 12.1.12]]（振幅和判据），存在 $\delta'>0$，使一切步长 $\lambda(R)<\delta'$ 的分割满足 $S(f,R)-s(f,R)<\eta\varepsilon$。取 $\delta:=\delta'/\sqrt{2}>0$，由 [[#3.1 乘积分割与步长关系|§3.1]] 取出满足 $\max(\lambda(P),\lambda(Q))<\delta$ 的一对分割 $(P,Q)$，则 $\lambda(R)<\delta'$，代入第 2 步估计得
>
> $$
> \sum_{i\in A} \lvert I_i\rvert \le \frac{S(f,R) - s(f,R)}{\eta} < \frac{\eta\varepsilon}{\eta} = \varepsilon.
> $$
>
> 有限闭盒族本身至多可数，按 [[12-01-多元Riemann积分与Lebesgue可积判据#^def-12-1-6|12-01 Déf 12.1.6]] 立得 $\operatorname{Leb}(N_\eta)=0$，从而 $N=\bigcup_{r=1}^\infty N_{1/r}$ 在 $\mathbb{R}^n$ 中 Lebesgue 零测。
>
> 交换两个变量的角色（$I\leftrightarrow J$、$x\leftrightarrow y$），完全对称地得到 $\{y\in J : f^y\notin R(I)\}$ 在 $\mathbb{R}^m$ 中 Lebesgue 零测。$\blacksquare$

### 3.4 另一条证法、易错点与条件总览

**另一条推出截面几乎处处可积的路**：在 [[#3.2 证明外函数可积与累次积分相等|§3.2]] 里，我们同时证出了下积分函数 $F(x)=\underline{\int_J} f_x$ 与上积分函数 $\overline{F}(x)=\overline{\int_J} f_x$ 都属于 $R(I)$，而且两者的外积分都等于 $\int_{I\times J} f$。于是它们的差 $g(x):=\overline{F}(x)-F(x)$ 满足 $g\in R(I)$、$g\ge 0$ 且 $\int_I g(x)\,dx=0$；直接调用 [[12-02-可求积集与Jordan测度及积分性质#^lem-12-1-35-e|12-02 Lemme 12.1.35 e)]]（非负可积函数积分为零推几乎处处为零），两行就得到 $g=0$ 几乎处处成立，即坏截面集零测。

对比两条路，各有收获：借助 12-02 引理的证法极短；而 [[#3.3 证明截面几乎处处可积|§3.3]] 的直接覆盖证法不依赖 12-02，而且多给出一条结论。因为第 3 步覆盖 $N_\eta$ 的闭盒只有**有限个**，按 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-29|12-02 Déf 12.1.29]]，**每一层 $N_\eta$ 都是 Jordan 零测集**。

只是最后拼回全体坏集时用了可数并 $\bigcup_{r=1}^\infty N_{1/r}$，Jordan 零测对可数并不封闭，合并后就只能保证 Lebesgue 零测。这正好对应 [[#^ce-thomae-dirichlet|Thomae–Dirichlet 反例]]：该例每层 $N_\eta=\{x:T(x)>\eta\}$ 只有有限个点，并起来却成了非 Jordan 零测的 $\mathbb{Q}\cap[0,1]$。

**退化闭盒的前提说明**：定理允许闭盒退化，此时前提中不能省去「$f$ 有界」；保留这一条后，上述两节的证明对退化闭盒也成立（具体边界细节见下方折叠框）。

> [!note]- 退化闭盒的三处边界细节
> 1. **去掉「$f$ 有界」可能使外函数无定义**：取退化盒 $I=\{0\}$、非退化盒 $J=[0,1]$，定义 $f(0,0)=0$、$f(0,y)=1/y$（$0<y\le 1$）。因为 $I\times J$ 退化，一切带点 Riemann 和恒为 $0$，形式上满足 $f\in R(I\times J)$；但截面 $f_0$ 在 $[0,1]$ 上无界，既不属于 $R(J)$，其 Darboux 下积分 $\underline{\int_J} f_0$ 也没有定义（取分点 $0$ 与 $2^{-r}\ (0\le r\le N)$ 算下和可得 $\sum_{r=1}^N 2^{r-1}\cdot 2^{-r}=\frac{N}{2}\to+\infty$）。
> 2. **坏块集非空也保不住严格 $<$**：取 $I=\{0\}$、$J=[0,1]$ 与有界函数 $f(0,y)=\mathbf{1}_{\mathbb{Q}}(y)$，此时 $\underline{\int_J} f_0=0$、$\overline{\int_J} f_0=1$。取 $\eta=\frac12$ 与单块分割 $P=\{\{0\}\}$，坏块指标集 $A=\{1\}$ 非空，但唯一坏块体积 $\lvert I_1\rvert=0$，因此 [[#3.3 证明截面几乎处处可积|§3.3]] 对坏块乘 $\lvert I_i\rvert$ 求和后两端同为 $0$，必须写 $\le$。
> 3. **单侧退化不意味着两个外函数都恒零**：取 $I=\{0\}$、$J=[0,1]$ 与 $f\equiv 1$。整体积分与两个外积分全为 $0$，且 $G\equiv 0$；但 $F(0)=\int_0^1 1\,dy=1\ne 0$，只是把 $F$ 积在退化盒 $I=\{0\}$ 上时才得到外积分 $0$。

**证明里容易走错的两处细节**：在 [[#3.3 证明截面几乎处处可积|§3.3]] 里，如果只把总振幅和压到 $<\varepsilon$，除以 $\eta$ 后得到的是 $\varepsilon/\eta$。因为 $\eta$ 先固定、$\varepsilon$ 任意，这样也能收尾；想直接得到 $<\varepsilon$，就一开始把预算取成 $\eta\varepsilon$。要留意的是，这一步盖住的只是 $N_\eta$ 这一层，不能一次就当成盖住了整个 $N$。另外，控制乘积分割步长 $\lambda(R)<\delta'$ 时，准确条件是 $\lambda(P)^2+\lambda(Q)^2<\delta'^2$；最省事的取法是两个因子步长都小于 $\delta'/\sqrt{2}$，只保证 $\max(\lambda(P),\lambda(Q))<\delta'$ 则可能让对角线超界。

> [!note] 📘 Th 12.2.2 各项条件的作用
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | $I,J$ 为有界闭盒 | 乘积分割 $R=\{I_i\times J_j\}$ 与 Darboux 上下和良定 | 闭盒分割定义不适用；无界区域可用测度论 Fubini–Tonelli，或截断后取极限 | 二元高斯分布（支撑为 $\mathbb{R}^2$） |
> | $f$ 在 $I\times J$ 上有界 | 保证所有截面有界，使下、上积分良定（非退化盒上由可积自动推出） | 退化盒上可出现无界截面，使 $F$ 或 $G$ 无定义；非退化盒上本身已不可积 | 上方折叠注记中的 $1/y$、[[#^ce-unbounded-improper\|边界例]] $\frac{x^2-y^2}{(x^2+y^2)^2}$ |
> | $f\in R(I\times J)$ | 细乘积分割把 $S(f,R)-s(f,R)$ 压向 $0$ | 重积分本身没有定义；外函数可能不可积；两个外积分可能不相等（自测题 1）；也有两个累次积分都存在且相等的情形（素数点阵） | [[#^ce-prime-grid\|素数点阵]]、自测题 1 的 $(2y-1)\mathbf{1}_{\mathbb{Q}}(x)$ |
> | 坏点处取值夹在 $[\underline{\int},\overline{\int}]$ 间 | §3.2 竖带夹逼链的中间不等式 | 坏点随意赋值可能毁掉外函数可积性；但夹在中间仅是充分条件，单点越界仍可能可积 | [[#^ce-thomae-dirichlet\|Thomae–Dirichlet 反例]] 坏点改填 $1$ |

---

## 4 一般弯曲区域上的累次积分与计算

[[#^th-12-2-2|Th 12.2.2]] 写在矩形闭盒上。要做实际的二重积分计算，先看一眼连续函数的闭盒特例，再把它接到一般弯曲区域上。

对有界闭盒 $I\times J$ 上的连续函数 $f\in C(I\times J)$，紧集上的连续函数自动有界且无间断点，故 $f\in R(I\times J)$；同时每条截面 $f_x\in C(J)$、$f^y\in C(I)$ 都连续，两个例外集均为空集，普通意义下的两个累次积分处处有定义且都等于重积分。

### 4.1 连续曲线围成区域上的累次积分

做题时遇到的几乎都是抛物线弓形、三角形、圆盘这类弯曲区域 $E$。把 $E$ 装进一个大矩形 $[a,b]\times[c,d]$ 里，在 $E$ 外面补 $0$ 得到零延拓 $\tilde f=f\mathbf{1}_E$。对大矩形上的 $\tilde f$ 用 [[#^th-12-2-2|Th 12.2.2]]：固定 $x$ 沿竖线穿过区域时，$\tilde f_x(y)$ 只可能在落进 $E$ 的那一段 $[\varphi(x),\psi(x)]$ 上非零、外面全是 $0$，内层积分就自然缩成了变限积分 $\int_{\varphi(x)}^{\psi(x)}f(x,y)\,dy$。

> [!info] 📐 命题（连续曲线围成区域上的累次积分）
> 设 $a\le b$，$\varphi,\psi:[a,b]\to\mathbb{R}$ 连续且对一切 $x\in[a,b]$ 有 $\varphi(x)\le\psi(x)$。记 $x$-型区域
>
> $$
> E := \bigl\{(x,y)\in\mathbb{R}^2 : a\le x\le b,\; \varphi(x)\le y\le \psi(x)\bigr\}.
> $$
>
> 若 $f:E\to\mathbb{R}$ 连续，则 $E$ 可求积、$f\in R(E)$，且
>
> $$
> \int_E f(x,y)\,dx\,dy = \int_a^b \left(\int_{\varphi(x)}^{\psi(x)} f(x,y)\,dy\right) dx.
> $$
>
> 对称地，若 $E=\{u\le y\le v,\ \alpha(y)\le x\le\beta(y)\}$ 为 $y$-型区域（$\alpha,\beta:[u,v]\to\mathbb{R}$ 连续且 $\alpha\le\beta$），$f\in C(E)$，则 $\displaystyle\int_E f(x,y)\,dx\,dy=\int_u^v\left(\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx\right)dy$。

^prop-fubini-region

**证明.** 若 $a=b$，则 $E$ 为二维退化竖线段（可求积且面积为 $0$），两端积分皆为 $0$，结论平凡成立。下设 $a<b$，取常数 $c<\min_{[a,b]}\varphi$ 与 $d>\max_{[a,b]}\psi$，构成非退化外包闭盒 $I\times J=[a,b]\times[c,d]$。

因为 $\varphi,\psi$ 连续，开集 $U:=\{a<x<b,\ \varphi(x)<y<\psi(x)\}$ 含于 $\operatorname{int}E$；又 $E$ 是有界闭盒 $[a,b]\times[c,d]$ 中的闭子集（故紧，且 $\overline{E}=E$），于是 $\partial E=\overline{E}\setminus\operatorname{int}E=E\setminus\operatorname{int}E\subset E\setminus U$，含于四段之并：上下两条连续函数图像 $\{(x,\varphi(x))\}$、$\{(x,\psi(x))\}$（由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-9|12-01 Prop 12.1.9]] 零测）与左右两条竖线段 $\{a\}\times[c,d]$、$\{b\}\times[c,d]$（二维退化闭盒，零测）。由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（有限并与子集零测）知 $\operatorname{Leb}(\partial E)=0$，按 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-20|12-02 Déf 12.1.20]] 得 $E$ 可求积。

因为 $E$ 紧，$f\in C(E)$ 自动有界且相对不连续点集 $D_f=\varnothing$，由 [[12-02-可求积集与Jordan测度及积分性质#^th-12-1-26|12-02 Th 12.1.26]]（可求积集上的 Lebesgue 判据）得 $f\in R(E)$。按 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-24|12-02 Déf 12.1.24]]（与外盒选择无关由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-25|Prop 12.1.25]] 保证），零延拓 $\tilde f:=f\mathbf{1}_E$（即 $E$ 内取 $f(x,y)$、$E$ 外取 $0$）在 $[a,b]\times[c,d]$ 上有界且可积，并且 $\int_E f=\int_{[a,b]\times[c,d]}\tilde f$。

固定任意 $x\in[a,b]$，竖直截面 $\tilde f_x$ 在 $[\varphi(x),\psi(x)]$ 内等于连续函数 $y\mapsto f(x,y)$、其余取 $0$，因此在 $[c,d]$ 上有界且至多在 $y=\varphi(x)$ 与 $y=\psi(x)$ 两点间断。由一维版 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-13|Th 12.1.13]] 知每条竖直截面都属于 $R([c,d])$；将 $[c,d]$ 拆为 $[c,\varphi(x)]$、$[\varphi(x),\psi(x)]$、$[\psi(x),d]$ 三段，首尾两段上 $\tilde f_x$ 至多在一个端点处非零故积分为 $0$，中段上 $\tilde f_x=f(x,\cdot)$，故 $F(x)=\int_c^d\tilde f_x(y)\,dy=\int_{\varphi(x)}^{\psi(x)}f(x,y)\,dy$（当 $\varphi(x)=\psi(x)$ 时 $\tilde f_x$ 至多在单点非零，两边同为 $0$）。

最后对 $\tilde f$ 调用 [[#^th-12-2-2|Th 12.2.2]] 即得 $x$-型公式；交换 $x$ 与 $y$ 即得 $y$-型公式。$\blacksquare$

![[analyse-fubini-regions.svg|780]]

动笔定上下限时，看上面那张图的方法最稳：先画出区域草图，决定先积哪个变量就沿哪个坐标轴的**正方向**画一条穿行箭头——箭头**进入**区域的边界方程是内层下限，**离开**区域的边界方程是内层上限（若进、出的边界方程中途换了，就在换的地方把区域切开），外层范围是区域在另一个坐标轴上的投影。

反过来，遇到内层写不出初等表达式或者上下限别扭的累次积分时，也按同一套流程把积分还原成平面区域、核对有界可求积与整体可积前提，再换另一个方向穿行。下面三道例题直接动手算一遍。

### 4.2 例题 1：弯月形区域的双序计算

> [!example] 📝 例题（弯月形区域上的双序互验）
> 设平面区域 $E:=\bigl\{(x,y)\in\mathbb{R}^2 : 0\le x\le 1,\; x^2\le y\le x\bigr\}$，求 $\displaystyle\int_E xy\,dx\,dy$，并用两种积分次序互验。

> [!success]- 提示与答案
> **答案速览**：$\displaystyle\int_E xy\,dx\,dy=\frac{1}{24}$。区域是上面 [[#4.1 连续曲线围成区域上的累次积分|§4.1]] 图左栏里的弯月形，它同时是 $x$-型区域（$x^2\le y\le x$）和 $y$-型区域（$y\le x\le\sqrt{y}$），两种次序都套用 [[#^prop-fubini-region|§4.1 命题]] 直接算出 $\frac{1}{24}$。
>
> **核对前提**：函数 $\varphi(x)=x^2$ 与 $\psi(x)=x$ 在 $[0,1]$ 上连续且满足 $x^2\le x$，被积函数 $f(x,y)=xy$ 在 $E$ 上连续，满足 [[#^prop-fubini-region|§4.1 命题]] 的全部前提（故 $E$ 可求积、$f\in R(E)$）。同时，在 $[0,1]^2$ 上 $x^2\le y\le x\iff y\le x\le\sqrt{y}$，其中 $\alpha(y)=y$ 与 $\beta(y)=\sqrt{y}$ 在 $[0,1]$ 上连续且 $y\le\sqrt{y}$，也满足 $y$-型前提。
>
> **次序一（先对 $y$ 后对 $x$，竖穿）**：固定 $x\in[0,1]$，竖穿箭头从 $y=x^2$ 进入、从 $y=x$ 离开：
>
> $$
> \int_E xy\,dx\,dy = \int_0^1\left(\int_{x^2}^{x} xy\,dy\right)dx = \int_0^1 x\left[\frac{y^2}{2}\right]_{x^2}^{x}dx = \int_0^1 \frac{1}{2}(x^3 - x^5)\,dx = \frac{1}{2}\left(\frac{1}{4} - \frac{1}{6}\right) = \frac{1}{24}.
> $$
>
> **次序二（先对 $x$ 后对 $y$，横穿互验）**：固定 $y\in[0,1]$，横穿箭头从 $x=y$ 进入、从 $x=\sqrt{y}$ 离开：
>
> $$
> \int_E xy\,dx\,dy = \int_0^1\left(\int_{y}^{\sqrt{y}} xy\,dx\right)dy = \int_0^1 y\left[\frac{x^2}{2}\right]_{y}^{\sqrt{y}}dy = \int_0^1 \frac{1}{2}(y^2 - y^3)\,dy = \frac{1}{2}\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{24}.
> $$
>
> **量级复核**：区域面积 $\mu(E)=\int_0^1(x-x^2)\,dx=\frac16$，在 $E$ 上 $0\le xy\le 1$，由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-36-40|12-02 Prop 12.1.40 b)]]（上下界估计）知积分必落在 $[0,\frac16]$ 内，结果 $\frac{1}{24}$ 合理且双序一致。

### 4.3 例题 2：交换积分次序

现在接回开头的第三个问题：当内层写不出初等表达式时，怎么靠画图换序算出积分。

> [!example] 📝 例题（交换积分次序计算累次积分）
> 计算 $\displaystyle\int_0^1\left(\int_y^1 e^{x^2}\,dx\right)dy$。

> [!success]- 提示与答案
> **答案速览**：$\displaystyle\frac{e-1}{2}$。$e^{x^2}$ 没有初等原函数，内层写不出初等表达式；先还原成上面 [[#4.1 连续曲线围成区域上的累次积分|§4.1]] 图右栏的三角形 $E=\{0\le y\le x\le 1\}$，核对前提后换成先对 $y$ 积分，内层多出的因子 $x$ 正好凑成 $x^2$ 的导数（差系数 $\frac{1}{2}$）。
>
> **第 1 步（还原区域并核对前提）**：原累次积分对应的区域是 $y$-型三角形
>
> $$
> E := \bigl\{(x,y)\in\mathbb{R}^2 : 0\le y\le 1,\; y\le x\le 1\bigr\} = \bigl\{(x,y)\in\mathbb{R}^2 : 0\le x\le 1,\; 0\le y\le x\bigr\}.
> $$
>
> 上下与左右边界均为闭区间上的连续函数，且被积函数 $f(x,y)=e^{x^2}$ 在 $E$ 上连续，满足 [[#^prop-fubini-region|§4.1 命题]] 的 $y$-型与 $x$-型前提。
>
> **第 2 步（换序计算）**：两次调用 [[#^prop-fubini-region|§4.1 命题]]（背后即 [[#^th-12-2-2|Th 12.2.2]]），得
>
> $$
> \int_0^1\left(\int_y^1 e^{x^2}\,dx\right)dy = \int_E e^{x^2}\,dx\,dy = \int_0^1\left(\int_0^x e^{x^2}\,dy\right)dx = \int_0^1 x e^{x^2}\,dx = \left[\frac{1}{2}e^{x^2}\right]_0^1 = \frac{e-1}{2}.
> $$
>
> **区间复核**：三角形面积 $\mu(E)=\frac12$，在 $E$ 上 $1\le e^{x^2}\le e$，积分必在 $[\frac12,\frac e2]\approx[0.500,1.359]$ 内，$\frac{e-1}{2}\approx 0.859$ 落在其中。（不换序时，把内层记作 $H(y)=\int_y^1 e^{x^2}\,dx$ 并对外层分部积分也能算出 $\int_0^1 y e^{y^2}\,dy=\frac{e-1}{2}$，但换序更直接。）

### 4.4 例题 3：回收前两篇的计算题与随机变量应用

最后接回开头的第一个问题，重算上一篇靠数格子夹出的抛物线面积，并把 [[12-01-多元Riemann积分与Lebesgue可积判据#5.3 Darboux 可积判据|12-01 §5.3]] 的 $T(x)$ 换成 $T(x)y$ 试算一遍，再看一道与概率论衔接的小算例。

> [!example] 📝 例题（回收前两篇的计算题，并求两独立均匀随机变量最大值的期望）
> 1. 设 $E=\{0\le x\le 1,\ 0\le y\le x^2\}$，求面积 $\mu(E)$；再求 $[0,1]^2$ 上的积分 $\displaystyle\int_{[0,1]^2} T(x)y\,dx\,dy$（$T$ 为 Thomae 函数）。
> 2. 设 $U,V$ 独立同服从 $[0,1]$ 上的均匀分布（联合密度在 $[0,1]^2$ 上恒为 $1$，故对连续函数 $g$ 有 $\mathbb{E}[g(U,V)]=\int_{[0,1]^2} g(x,y)\,dx\,dy$），求 $\mathbb{E}[\max(U,V)]$。

> [!success]- 提示与答案
> **答案速览**：第 1 问两题分别为 $\frac13$ 与 $0$；第 2 问 $\mathbb{E}[\max(U,V)]=\frac23$（沿对角线 $y=x$ 拆成两块对称三角形再用 Fubini）。
>
> **第 1 问**：
> - 对抛物线区域 $E$，边界 $y=0$ 与 $y=x^2$ 连续，常函数 $1\in C(E)$，由 [[#^prop-fubini-region|§4.1 命题]] 一行算得
>   $$
>   \mu(E) = \int_E 1\,dx\,dy = \int_0^1\left(\int_0^{x^2} 1\,dy\right)dx = \int_0^1 x^2\,dx = \frac{1}{3}.
>   $$
>   这与 [[12-02-可求积集与Jordan测度及积分性质#6 综合例题：抛物线下方区域的体积与可积性|12-02 §6]] 靠 $N\times N$ 网格夹出的结果一致。
> - 对 $f(x,y)=T(x)y$：由 [[12-01-多元Riemann积分与Lebesgue可积判据#^ex-4-6-a|12-01 §4.5 例题]] 已证二维函数 $(x,y)\mapsto T(x)$ 属于 $R([0,1]^2)$，与连续函数 $(x,y)\mapsto y$ 相乘，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^ex-6-2|§6 乘积封闭性]] 知 $f\in R([0,1]^2)$ 且有界。对每个 $x\in[0,1]$，竖直截面 $y\mapsto T(x)y$ 连续，故 $F(x)=\int_0^1 T(x)y\,dy=\frac12 T(x)$。由 [[#^th-12-2-2|Th 12.2.2]]（既保证 $F=\frac12 T\in R([0,1])$，又将重积分化为外积分）与 $T=0$ 几乎处处成立（[[12-02-可求积集与Jordan测度及积分性质#^lem-12-1-35-ad|12-02 Lemme 12.1.35 a)]]）得
>   $$
>   \int_{[0,1]^2} T(x)y\,dx\,dy = \frac{1}{2}\int_0^1 T(x)\,dx = 0.
>   $$
>
> **第 2 问**：函数 $f(x,y)=\max(x,y)$ 在紧闭盒 $[0,1]^2$ 上连续，满足 [[#^th-12-2-2|Th 12.2.2]]。把 $[0,1]^2$ 拆成 $E_1=\{0\le y\le x\le 1\}$ 与 $E_2=\{0\le x\le y\le 1\}$，两者均可求积，交集是对角线段 $\{y=x\}$，二维体积为 $0$。由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-38|12-02 Prop 12.1.38 b)]]（零体积交集的区域可加性）与 [[#^prop-fubini-region|§4.1 命题]]，两块积分对称相等：
>
> $$
> \mathbb{E}[\max(U,V)] = \int_{[0,1]^2}\max(x,y)\,dx\,dy = \int_{E_1} x\,dx\,dy + \int_{E_2} y\,dx\,dy = 2\int_0^1\left(\int_0^x x\,dy\right)dx = 2\int_0^1 x^2\,dx = \frac{2}{3}.
> $$

类似地，如果二维连续随机向量 $(X,Y)$ 的联合密度 $p_{X,Y}$ 在有界闭盒 $I\times J$ 外为零、在 $I\times J$ 上有界且 Riemann 可积，那么把 $p_{X,Y}(x,y)$ 对 $y$ 积分（零测坏点改取下积分、$I$ 外补零，既保可积也不影响后续积分求概率）就给出 $X$ 的边缘密度 $p_X(x)$，而 $\int_I p_X(x)\,dx=\int_{I\times J} p_{X,Y}=1$ 正是 [[#^th-12-2-2|Th 12.2.2]] 的应用。至于支撑无界的二元高斯分布或在边界处无界的联合密度，已经超出有界闭盒与有界函数的范围；密度非负可测，可以用测度论里的 Tonelli 定理保证换序。

---

## 5 推广到 n 维：逐层积分与截面体积

想算一个半径为 $R$ 的三维球的体积，光靠 [[#4.1 连续曲线围成区域上的累次积分|§4.1]] 还不够：那里只管平面上连续曲线围成的区域。要直接对付立体，还缺两样东西：一般 $n$ 维上的逐层积分，以及「把立体切成薄片、把薄片面积沿高度加起来」的依据。[[#^th-12-2-2|Th 12.2.2]] 本身已经对任意维数的闭盒 $I\times J$ 成立，直接就能用来把 §4.1 的平面版本推到高维、并导出切片公式；而连续夹层立体本身的可求积性，则要靠边界零测来确立。

### 5.1 n 维闭盒上的逐层积分

把 [[#^th-12-2-2|Th 12.2.2]] 反复用在 $n$ 维闭盒上，每次剥出一维变量，就得到 $n$ 重逐层积分公式。

> [!info] 📐 Cor 12.2.3（n 维闭盒上的逐层积分）
> 设 $I=\prod_{i=1}^n[a_i,b_i]\subset\mathbb{R}^n$ 为有界闭盒（允许退化），$f:I\to\mathbb{R}$ **有界**且 $f\in R(I)$（当 $I$ 非退化时，有界性由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]] 自动推出）。则
>
> $$
> \begin{aligned}
> \int_I f(x)\,dx &= \int_{a_n}^{b_n}\!\left(\cdots\int_{a_2}^{b_2}\!\left(\int_{a_1}^{b_1} f(x_1,\dots,x_n)\,dx_1\right)dx_2\cdots\right)dx_n \\
> &= \int_{a_n}^{b_n}\!\cdots\int_{a_1}^{b_1} f(x_1,\dots,x_n)\,dx_1\cdots dx_n,
> \end{aligned}
> $$
>
> 其中每一层内积分均按 [[#^not-12-2-1|Notation 12.2.1]] 理解（在零测的坏截面点处取下 Darboux 积分，或取下、上 Darboux 积分之间的任意值）。

^cor-12-2-3

**证明.** 对维数 $n\ge 1$ 归纳。当 $n=1$ 时，$I=[a_1,b_1]$，结论平凡成立。

设结论对 $n-1$ 维闭盒成立（$n\ge 2$）。将 $I$ 拆成乘积闭盒 $I_1\times I''$，其中 $I_1:=[a_1,b_1]\subset\mathbb{R}$，$I'':=\prod_{i=2}^n[a_i,b_i]\subset\mathbb{R}^{n-1}$。对每个 $x''=(x_2,\dots,x_n)\in I''$，按 [[#^not-12-2-1|Notation 12.2.1]] 定义外函数 $G_1(x''):=\underline{\int_{a_1}^{b_1}}f(x_1,x'')\,dx_1$。

因为 $f$ 在 $I$ 上有界，不妨设 $\lvert f\rvert\le M$，于是 $\lvert G_1(x'')\rvert\le M(b_1-a_1)$，$G_1$ 在 $I''$ 上处处有定义且有界。对 $I_1\times I''$ 上的 $f$ 调用 [[#^th-12-2-2|Th 12.2.2]]，得几乎所有 $x''\in I''$ 使 $x_1\mapsto f(x_1,x'')$ 属于 $R(I_1)$，且 $G_1\in R(I'')$ 与 $\int_I f(x)\,dx=\int_{I''} G_1(x'')\,dx_2\cdots dx_n$（结合 [[#3.2 证明外函数可积与累次积分相等|§3.2]]，坏点处改取下、上 Darboux 积分间的任意值时，$G_1$ 同样有界可积且积分不变）。再对有界可积函数 $G_1\in R(I'')$ 套用 $(n-1)$ 维归纳假设，即得逐层积分公式。$\blacksquare$

把 $n$ 个坐标按任意排列重排，不会改变各子闭盒的体积（边长之积）、欧氏直径与分割步长，也不会改变带点 Riemann 和，因此重排坐标后的函数在新闭盒上仍有界可积，且重积分仍等于 $\int_I f(x)\,dx$。再对重排后的函数套用一次 [[#^cor-12-2-3|Cor 12.2.3]]，即知按任意一种变量顺序逐层积分，结果都等于 $\int_I f(x)\,dx$。

### 5.2 一般夹层区域的累次积分与可求积性

回到非盒状区域。如果已经知道被积函数 $f$ 在夹层区域 $E$ 上可积，那么连 $E$ 是否可求积、上下边界函数是否连续都不必提前要求，只需要底区域和上下边界函数有界。

> [!info] 📐 Cor 12.2.4（一般夹层区域上的累次积分）
> 设 $n\ge 2$，$D\subset\mathbb{R}^{n-1}$ **有界**，$\varphi_1,\varphi_2:D\to\mathbb{R}$ **有界**且对一切 $x\in D$ 满足 $\varphi_1(x)\le\varphi_2(x)$。记夹层区域
>
> $$
> E := \bigl\{(x,y)\in\mathbb{R}^{n-1}\times\mathbb{R} : x\in D,\; \varphi_1(x)\le y\le \varphi_2(x)\bigr\}.
> $$
>
> 若 $f\in R(E)$，则外函数 $x\mapsto\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,dy$ 属于 $R(D)$，且
>
> $$
> \int_E f(x,y)\,dx\,dy = \int_D\left(\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,dy\right)dx,
> $$
>
> 其中几乎所有 $x\in D$ 使 $y\mapsto f(x,y)$ 在 $[\varphi_1(x),\varphi_2(x)]$ 上可积；在其余零测的 $x\in D$ 处，内层积分理解为 $\underline{\int_{\varphi_1(x)}^{\varphi_2(x)}} f(x,y)\,dy$（或取下、上 Darboux 积分之间的任意值）。

^cor-12-2-4

先按三步骨架自己试着写一遍，卡住了再展开核对：
- 第 1 步：把夹层区域 $E$ 装进一个非退化乘积闭盒 $I\times J$，将 $f$ 在 $E$ 外补 $0$ 得到零延拓 $f\mathbf{1}_E\in R(I\times J)$。
- 第 2 步：对 $I\times J$ 上的 $f\mathbf{1}_E$ 用 [[#^th-12-2-2|Th 12.2.2]]，得到外函数 $F\in R(I)$，再借 $F$ 在 $I\setminus D$ 上恒为 $0$ 推出 $F\vert_D\in R(D)$ 与 $\int_I F=\int_D F$。
- 第 3 步：对每个 $x\in D$，把竖线 $J$ 上的内层积分缩回到 $[\varphi_1(x),\varphi_2(x)]$，并核对个别坏点处的下、上 Darboux 积分在两端区间上相等。

> [!note]- 折叠证明：Cor 12.2.4（外盒零延拓与坏点下积分核对）
> 若 $D=\varnothing$，则 $E=\varnothing$，两端积分皆为 $0$。下设 $D\ne\varnothing$。因 $D$ 与 $\varphi_1,\varphi_2$ 均有界，可取包含 $D$ 的**非退化**闭盒 $I\subset\mathbb{R}^{n-1}$，再取满足 $c<\inf_D\varphi_1$ 与 $d>\sup_D\varphi_2$ 的闭区间 $J=[c,d]\subset\mathbb{R}$，于是 $E\subseteq I\times J$ 且 $I\times J$ 非退化。
>
> **第 1 步（装进外盒并补 $0$）**：由 $f\in R(E)$ 及 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-24|12-02 Déf 12.1.24]]（有界集上积分由非退化外盒上的零延拓定义），存在某个非退化外盒使 $f\mathbf{1}_E$ 在其上可积；由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-5|12-01 Prop 12.1.5]]（非退化闭盒上可积必有界）知 $f\mathbf{1}_E$（从而 $f$）有界。再由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-25|12-02 Prop 12.1.25]]（外包闭盒无关性），得 $f\mathbf{1}_E\in R(I\times J)$ 且 $\int_E f=\int_{I\times J} f\mathbf{1}_E$。
>
> **第 2 步（套用 Fubini 并缩回底区域 $D$）**：对 $I\times J$ 上的有界可积函数 $f\mathbf{1}_E$ 应用 [[#^th-12-2-2|Th 12.2.2]]，记 $F(x):=\underline{\int_J}(f\mathbf{1}_E)_x(y)\,dy$，则几乎所有 $x\in I$ 使 $(f\mathbf{1}_E)_x\in R(J)$，$F\in R(I)$，且 $\int_E f=\int_I F(x)\,dx$。当 $x\in I\setminus D$ 时，$(f\mathbf{1}_E)(x,y)=0$ 对一切 $y\in J$ 成立，故 $F(x)=0$。由此 $F$ 在 $I$ 上等于 $(F\vert_D)\mathbf{1}_D$；结合 $I\supset D$ 非退化，按 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-24|Déf 12.1.24]] 立得 $F\vert_D\in R(D)$ 与 $\int_I F(x)\,dx=\int_D F(x)\,dx$。
>
> **第 3 步（好点处的竖线缩回）**：固定 $x\in D$，简记 $f_x(y):=f(x,y)$，则 $(f\mathbf{1}_E)_x=f_x\mathbf{1}_{[\varphi_1(x),\varphi_2(x)]}$。因 $f_x$ 有界，由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-25|Prop 12.1.25]]（同时适用退化与非退化闭区间），$(f\mathbf{1}_E)_x\in R(J)$ 当且仅当 $f_x\in R([\varphi_1(x),\varphi_2(x)])$，且可积时 $F(x)=\int_J(f\mathbf{1}_E)_x=\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,dy$。
>
> **坏点处的下、上积分核对**：对个别坏点 $x\in D$（此时必有 $c<\varphi_1(x)<\varphi_2(x)<d$，否则退化闭区间上自动可积），先证 $\underline{\int_J}(f\mathbf{1}_E)_x\le\underline{\int_{\varphi_1(x)}^{\varphi_2(x)}}f_x$：在 $J$ 的任意分割中添入分点 $\varphi_1(x),\varphi_2(x)$ 后下和不减；落在 $[c,\varphi_1(x)]$ 与 $[\varphi_2(x),d]$ 内的每个正长度闭子段都包含区间外取 $0$ 的点（即使沾到端点 $\varphi_i(x)$ 处函数值可能为负），故其上 $\inf(f\mathbf{1}_E)_x\le 0$（退化子段长度为 $0$，贡献为 $0$），略去这些非正项即得该方向不等式。
>
> 再证反方向 $\underline{\int_J}(f\mathbf{1}_E)_x\ge\underline{\int_{\varphi_1(x)}^{\varphi_2(x)}}f_x$：设 $\lvert f\mathbf{1}_E\rvert\le M$，任取 $[\varphi_1(x),\varphi_2(x)]$ 的分割 $Q_0$ 和满足 $0<\delta<\min\bigl(\varphi_1(x)-c,\,d-\varphi_2(x)\bigr)$ 的正数，添入分点 $\varphi_1(x)-\delta$ 与 $\varphi_2(x)+\delta$（以及 $c,d$）扩成 $J$ 的分割 $Q_\delta$。贴着端点的两段缓冲闭区间 $[\varphi_1(x)-\delta,\varphi_1(x)]$、$[\varphi_2(x),\varphi_2(x)+\delta]$ 对下和贡献至少为 $-2M\delta$，而彻底脱离 $[\varphi_1(x),\varphi_2(x)]$ 的外侧闭段 $[c,\varphi_1(x)-\delta]$ 与 $[\varphi_2(x)+\delta,d]$ 上函数恒为 $0$，故 $\underline{\int_J}(f\mathbf{1}_E)_x\ge s((f\mathbf{1}_E)_x,Q_\delta)\ge s(f_x,Q_0)-2M\delta$；先令 $\delta\to 0^+$，再对 $Q_0$ 取上确界，即得反向不等式。
>
> 合起来有 $\underline{\int_J}(f\mathbf{1}_E)_x=\underline{\int_{\varphi_1(x)}^{\varphi_2(x)}}f_x$；以 $-f$ 代 $f$ 得上积分亦相等。结合 [[#3.2 证明外函数可积与累次积分相等|§3.2]] 的夹逼论证，坏点处可在下、上积分之间任取值（同时保持 $I\setminus D$ 上取 $0$），外函数仍属于 $R(D)$ 且外积分不变。$\blacksquare$

> [!note] 📘 注记：为什么不需要 $E$ 可求积
> 上述推论并不要求 $E$（甚至底区域 $D$）可求积，因为前提 $f\in R(E)$ 已经直接保证了零延拓 $f\mathbf{1}_E\in R(I\times J)$。例如取 $D=\mathbb{Q}\cap[0,1]$、$\varphi_1\equiv 0$、$\varphi_2\equiv 1$，则 $E=(\mathbb{Q}\cap[0,1])\times[0,1]$ 与 $D$ 都不可求积（边界分别为 $[0,1]^2$ 与 $[0,1]$）；但对 $E$ 上的函数 $f(x,y)=T(x)$（Thomae 函数），其零延拓在 $[0,1]^2$ 上处处等于 $T(x)$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^ex-4-6-a|12-01 §4.5 例题]] 知 $f\mathbf{1}_E\in R([0,1]^2)$，故 $f\in R(E)$，推论依然成立且两端同为 $0$。

然而，若想计算区域 $E$ 本身的体积 $\mu(E)=\int_E 1$，就必须先确认 $1\in R(E)$，也就是先确认 $E$ 可求积。当底面可求积、上下边界有界且连续时，$E$ 自动可求积，体积也随之化成高度差的积分。

> [!tip] 💡 直白讲：连续顶底封住的可求积底面，体积就是高度差的积分
> 设 $n\ge 2$，底区域 $D\subset\mathbb{R}^{n-1}$ **可求积**，$\varphi_1\le\varphi_2$ 是 $D$ 上两个**有界且连续**的函数。把 $E$ 想象成竖立在底面 $D$ 上方、由底盖 $y=\varphi_1(x)$ 和顶盖 $y=\varphi_2(x)$ 夹出的柱状立体。
>
> 它的边界只会落在两处：底面边界 $\partial D$ 正上方的一圈侧面，以及底面内部 $\operatorname{int}D$ 正上方的两张连续曲面。侧面和两张连续曲面在 $\mathbb{R}^n$ 中都是零测集，因此 $E$ 自动可求积；再把常函数 $1$ 沿每根竖条从 $\varphi_1(x)$ 积到 $\varphi_2(x)$，总体积就等于把高度差 $\varphi_2(x)-\varphi_1(x)$ 沿底面 $D$ 积分。注意「$D$ 可求积」「$\varphi_1,\varphi_2$ 有界」「$\varphi_1,\varphi_2$ 连续」三条缺一都可能让 $E$ 失去可求积性（例子见证明之后）。

> [!info] 📐 Cor 12.2.5（连续夹层区域的可求积性与体积公式）
> 设 $n\ge 2$，$D\subseteq\mathbb{R}^{n-1}$ 可求积（即 Jordan 可测），$\varphi_1,\varphi_2:D\to\mathbb{R}$ **有界且连续**，并满足 $\varphi_1\le\varphi_2$。令
>
> $$
> E := \bigl\{(x,y)\in\mathbb{R}^{n-1}\times\mathbb{R} : x\in D,\; y\in[\varphi_1(x),\varphi_2(x)]\bigr\}.
> $$
>
> 则：
> - **a)** $E$ 在 $\mathbb{R}^n$ 中可求积（Jordan 可测）；
> - **b)** $E$ 的 $n$ 维 Jordan 测度为
>
> $$
> \mu(E) = \int_D\bigl(\varphi_2(x) - \varphi_1(x)\bigr)\,dx.
> $$

^cor-12-2-5

> [!question] 🧭 入手
> - **最自然的想法**：要证 $E$ 可求积，按 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-20|12-02 Déf 12.1.20]] 就是证 $E$ 有界且 $\operatorname{Leb}_{\mathbb{R}^n}(\partial E)=0$。先证 $\partial E$ 包含在三块集合的并里：底面内部上方的两张图像 $\Gamma(\varphi_i\vert_{\operatorname{int}D})$，以及底面边界上方的整片侧面 $\partial D\times J$；再分别证明这三块零测。确立 $E$ 可求积后即有 $1\in R(E)$，再对常函数 $1$ 套用 [[#^cor-12-2-4|Cor 12.2.4]] 算出体积。
> - **为什么会这么想**：手里已有的工具是 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-9|12-01 Prop 12.1.9]]（闭盒上连续函数的图像零测）和 $\operatorname{Leb}_{\mathbb{R}^{n-1}}(\partial D)=0$。$\operatorname{int}D$ 是 $\mathbb{R}^{n-1}$ 中的开集，非空时不可能是闭盒，但可以写成至多可数个有理端点闭盒之并；于是在每块闭盒上套用图像零测，再取可数并即可。对侧面 $\partial D\times J$，把覆盖 $\partial D$ 的 $(n-1)$ 维小盒全部乘上 $J$，总体积乘上常数 $\lvert J\rvert$，同样可以压到任意小。
> - **为什么不选别的路**：不能像 [[#4.1 连续曲线围成区域上的累次积分|§4.1]] 那样直接对整个 $D$ 或闭包 $\overline{D}$ 套用闭盒版图像零测。原因有两点：$D$ 只假设可求积，未必是闭盒甚至未必是闭集（如 $D=\,]0,1[$）；并且 $D$ 上的有界连续函数未必一致连续，也未必能连续延拓到 $\overline{D}$（如 $D=\,]0,1[$ 上的 $\sin(1/x)$ 在 $0$ 附近振荡，无法补全成 $[0,1]$ 上的连续函数）。把 $D$ 按 $\operatorname{int}D$ 与 $D\cap\partial D$ 分开处理，前者用可数个内含闭盒铺满，后者直接收进 $\partial D\times J$，就不需要把 $\varphi_1,\varphi_2$ 延拓到边界。

整理成三步，先按骨架自己试写一遍，再展开核对：
- 第 1 步：利用 $E\subseteq\overline{D}\times J$ 和 $\varphi_1,\varphi_2$ 在 $\operatorname{int}D$ 上的连续性，把边界 $\partial E$ 包进 $\Gamma(\varphi_1\vert_{\operatorname{int}D})\cup\Gamma(\varphi_2\vert_{\operatorname{int}D})\cup(\partial D\times J)$。
- 第 2 步：把开集 $\operatorname{int}D$ 写成至多可数个有理端点闭盒之并，用闭盒图像零测与可数并性质证两片图像零测，再由 $\partial D$ 的覆盖乘以 $J$ 证侧面 $\partial D\times J$ 零测，从而得 $E$ 可求积。
- 第 3 步：由 $E$ 可求积得 $1\in R(E)$，对常函数 $1$ 应用 [[#^cor-12-2-4|Cor 12.2.4]] 即得体积公式。

> [!note]- 折叠证明：Cor 12.2.5（边界分解 + 开内部可数闭盒覆盖 + 柱面零测）
> 若 $D=\varnothing$，则 $E=\varnothing$ 平凡可求积且 $\mu(E)=0=\int_\varnothing(\varphi_2-\varphi_1)\,dx$。下设 $D\ne\varnothing$。
>
> 由 $D$ 可求积知 $D$ 有界（[[12-02-可求积集与Jordan测度及积分性质#^def-12-1-20|12-02 Déf 12.1.20]]）；又 $\varphi_1,\varphi_2$ 在 $D$ 上有界，记 $c:=\inf_D\varphi_1$、$d:=\sup_D\varphi_2$ 与闭区间 $J:=[c,d]$（允许 $c=d$）。显然 $E\subseteq D\times J$，故 $E$ 在 $\mathbb{R}^n$ 中有界。
>
> **第 1 步（边界分解）**：因为 $\overline{D}\times J$ 是闭集且包含 $E$，所以 $\partial E\subseteq\overline{E}\subseteq\overline{D}\times J$。任取 $(x_0,y_0)\in\partial E$，则 $y_0\in J$ 且 $x_0\in\overline{D}=\operatorname{int}D\cup\partial D$。
> - 若 $x_0\in\partial D$，则 $(x_0,y_0)\in\partial D\times J$。
> - 若 $x_0\in\operatorname{int}D$，则 $x_0\in D$。我们验证必有 $y_0=\varphi_1(x_0)$ 或 $y_0=\varphi_2(x_0)$：
>   - 假设 $y_0<\varphi_1(x_0)$，取 $\eta:=\frac12(\varphi_1(x_0)-y_0)>0$。由 $x_0\in\operatorname{int}D$ 及 $\varphi_1$ 在 $x_0$ 处连续，存在开球 $B(x_0,r)\subseteq\operatorname{int}D$，使该球内处处有 $\varphi_1(x)>\varphi_1(x_0)-\eta=y_0+\eta$。此时开邻域 $B(x_0,r)\times\,]y_0-\eta,y_0+\eta[$ 与 $E$ 不相交，矛盾于 $(x_0,y_0)\in\overline{E}$。
>   - 对称地，假设 $y_0>\varphi_2(x_0)$ 同样导出 $(x_0,y_0)\notin\overline{E}$，矛盾。
>   - 假设 $\varphi_1(x_0)<y_0<\varphi_2(x_0)$，取 $\eta:=\frac12\min\bigl(y_0-\varphi_1(x_0),\,\varphi_2(x_0)-y_0\bigr)>0$。由 $\varphi_1,\varphi_2$ 在 $x_0$ 处连续，存在开球 $B(x_0,r)\subseteq\operatorname{int}D$，使该球内同时有 $\varphi_1(x)<y_0-\eta$ 与 $\varphi_2(x)>y_0+\eta$。此时开邻域 $B(x_0,r)\times\,]y_0-\eta,y_0+\eta[\subseteq E$，即 $(x_0,y_0)\in\operatorname{int}E$，矛盾于 $(x_0,y_0)\in\partial E=\overline{E}\setminus\operatorname{int}E$。
>
> 记 $\Gamma(\varphi_i\vert_{\operatorname{int}D}):=\{(x,\varphi_i(x)):x\in\operatorname{int}D\}$（$i=1,2$），由此得到
>
> $$
> \partial E \subseteq \Gamma(\varphi_1\vert_{\operatorname{int}D}) \cup \Gamma(\varphi_2\vert_{\operatorname{int}D}) \cup (\partial D\times J).
> $$
>
> **第 2 步（三块集合在 $\mathbb{R}^n$ 中均零测）**：
> - **两片图像**：收集所有含于 $\operatorname{int}D$ 的有理端点闭盒：
>   $$
>   \mathcal{K} := \left\{\prod_{j=1}^{n-1}[p_j,q_j] \subseteq \operatorname{int}D : p_j,q_j\in\mathbb{Q},\; p_j\le q_j\right\}.
>   $$
>   每个闭盒由 $2(n-1)$ 个有理数唯一决定，而 $\mathbb{Q}^{2(n-1)}$ 可数，故 $\mathcal{K}$ 至多可数。另一方面，对任意 $x=(x_1,\dots,x_{n-1})\in\operatorname{int}D$，由开集性质存在 $\delta>0$ 使 $\prod_{j=1}^{n-1}]x_j-\delta,x_j+\delta[\subseteq\operatorname{int}D$；由 $\mathbb{Q}$ 在 $\mathbb{R}$ 中稠密，对每个 $j$ 选有理数 $p_j\in\,]x_j-\delta,x_j[$ 与 $q_j\in\,]x_j,x_j+\delta[$，则 $x\in\prod_{j=1}^{n-1}[p_j,q_j]\in\mathcal{K}$。于是 $\operatorname{int}D=\bigcup_{K\in\mathcal{K}} K$，进而 $\Gamma(\varphi_i\vert_{\operatorname{int}D})=\bigcup_{K\in\mathcal{K}}\Gamma(\varphi_i\vert_K)$。
>
>   对每个 $K\in\mathcal{K}$，$\varphi_i\vert_K$ 是闭盒 $K\subset\mathbb{R}^{n-1}$ 上的连续函数，由 [[12-01-多元Riemann积分与Lebesgue可积判据#^prop-12-1-9|12-01 Prop 12.1.9]] 知 $\Gamma(\varphi_i\vert_K)$ 在 $\mathbb{R}^n$ 中零测；再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|12-01 Lemme 12.1.7]]（可数个零测集之并仍零测）得 $\operatorname{Leb}_{\mathbb{R}^n}(\Gamma(\varphi_i\vert_{\operatorname{int}D}))=0$（$i=1,2$）。
> - **侧面 $\partial D\times J$**：由 $D$ 可求积知 $\operatorname{Leb}_{\mathbb{R}^{n-1}}(\partial D)=0$。任给 $\varepsilon>0$，按 [[12-01-多元Riemann积分与Lebesgue可积判据#^def-12-1-6|12-01 Déf 12.1.6]] 取至多可数个 $(n-1)$ 维闭盒 $\{B_k\}$，满足 $\partial D\subseteq\bigcup_k B_k$ 且 $\sum_k\lvert B_k\rvert<\frac{\varepsilon}{1+\lvert J\rvert}$（其中 $\lvert J\rvert=d-c\ge 0$，分母恒 $\ge 1$）。则 $\{B_k\times J\}$ 是至多可数个 $n$ 维闭盒，覆盖 $\partial D\times J$，且总体积满足
>   $$
>   \sum_k \lvert B_k\times J\rvert = \sum_k \lvert B_k\rvert\cdot\lvert J\rvert \le \lvert J\rvert\cdot\frac{\varepsilon}{1+\lvert J\rvert} < \varepsilon.
>   $$
>   故 $\operatorname{Leb}_{\mathbb{R}^n}(\partial D\times J)=0$。
>
> 再由 [[12-01-多元Riemann积分与Lebesgue可积判据#^lem-12-1-7|Lemme 12.1.7]]（有限并与子集零测），得 $\operatorname{Leb}_{\mathbb{R}^n}(\partial E)=0$。结合 $E$ 有界，按 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-20|12-02 Déf 12.1.20]] 得 $E$ 可求积（由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-32|12-02 Prop 12.1.32]] 亦即 Jordan 可测）。
>
> **第 3 步（体积公式）**：由 $E$ 可求积及 [[12-02-可求积集与Jordan测度及积分性质#^cor-12-1-27|12-02 Cor 12.1.27]]（可求积推常函数 $1$ 可积）与 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-28|Déf 12.1.28]]（体积定义），有 $1\in R(E)$ 且 $\mu(E)=\int_E 1\,dx\,dy$。对常函数 $1$ 应用 [[#^cor-12-2-4|Cor 12.2.4]]，每个 $x\in D$ 上内层积分 $\int_{\varphi_1(x)}^{\varphi_2(x)} 1\,dy=\varphi_2(x)-\varphi_1(x)$ 均无例外地存在，于是
>
> $$
> \mu(E) = \int_E 1\,dx\,dy = \int_D\left(\int_{\varphi_1(x)}^{\varphi_2(x)} 1\,dy\right)dx = \int_D\bigl(\varphi_2(x) - \varphi_1(x)\bigr)\,dx. \qquad \blacksquare
> $$

三个前提去掉哪一条都可能出问题：去掉「$\varphi_i$ 有界」（取 $D=\,]0,1[$、$\varphi_1\equiv 0$、$\varphi_2(x)=1/x$）会使 $E$ 无界而不可求积；去掉「$\varphi_i$ 连续」（取 $D=[0,1]$、$\varphi_1\equiv 0$、$\varphi_2=\mathbf{1}_{\mathbb{Q}\cap[0,1]}$）会使 $\partial E=[0,1]^2$ 不是零测集，从而 $E$ 不可求积；去掉「$D$ 可求积」（取 $D=\mathbb{Q}\cap[0,1]$、$\varphi_1\equiv 0$、$\varphi_2\equiv 1$）同样使 $\partial E=[0,1]^2$ 不是零测集，从而 $E$ 不可求积。

同时记住，「$\varphi_1,\varphi_2$ 连续」只是保证 $E$ 可求积的充分条件，而非必要条件。例如在 $D=[0,1]$ 上取分段常值函数 $\varphi_1\equiv 0$、$\varphi_2=\mathbf{1}_{[1/2,1]}$，它在 $x=\frac12$ 处间断，但围出的 $E$ 依然可求积且面积为 $\frac12$。

### 5.3 截面求体积与 Cavalieri 原理

[[#^cor-12-2-5|Cor 12.2.5]] 是按 $(n-1)$ 维底面把竖直高度差积分成体积；把视角换过来，沿着一维高度方向把可求积立体切成一叠 $(n-1)$ 维水平薄片，把截面积沿高度积分也能得到总体积。

> [!tip] 💡 直白讲：沿高度水平切片，把截面积加起来
> 上一条 [[#^cor-12-2-5|Cor 12.2.5]] 只适用于每根竖线至多切出一段、能由可求积底面上的两张有界连续曲面夹出的立体。如果有些竖线穿过立体时会切出两段或多段（如带内部空腔的球壳，或中间细、两头粗的沙漏形立体），就不能整块直接套用。
>
> 换一种切法，就像沿高度做水平扫描：只要 $n$ 维立体 $E$（$n\ge 2$）本身**可求积**（有界且边界零测），按高度一层层水平切开，除掉一个一维零测的高度集外，其余各层薄片都在 $\mathbb{R}^{n-1}$ 中可求积，把各层 $(n-1)$ 维截面测度沿高度积分起来就是总体积。

> [!info] 📐 Cor 12.2.6（截面求体积公式）
> 设 $n\ge 2$，$E\subset\mathbb{R}^n$ 可求积（Jordan 可测），$I\subset\mathbb{R}^{n-1}$ 为 $(n-1)$ 维闭盒，$J\subset\mathbb{R}$ 为一维闭区间，且 $E\subseteq I\times J$。对每个 $y\in J$ 记水平截面
>
> $$
> E_y := \bigl\{x\in I : (x,y)\in E\bigr\}.
> $$
>
> 则对几乎所有 $y\in J$，集合 $E_y$ 在 $\mathbb{R}^{n-1}$ 中可求积（Jordan 可测），且
>
> $$
> \mu(E) = \int_J \mu(E_y)\,dy.
> $$
>
> 对个别不可求积的切片 $E_y$，可给 $\mu(E_y)$ 赋 $\displaystyle\underline{\int_I}\mathbf{1}_{E_y}(x)\,dx$ 与 $\displaystyle\overline{\int_I}\mathbf{1}_{E_y}(x)\,dx$ 之间的任意实数值，所得外函数仍属于 $R(J)$ 且积分值不变。

^cor-12-2-6

> [!question] 🧭 入手
> - **最自然的想法**：把体积 $\mu(E)$ 写成指示函数在闭盒 $I\times J$ 上的重积分 $\int_{I\times J}\mathbf{1}_E$，再对 $\mathbf{1}_E$ 调用 [[#^th-12-2-2|Th 12.2.2]]。固定高度 $y$ 后，水平截面 $(\mathbf{1}_E)^y$ 正是切片 $E_y$ 在 $I$ 上的指示函数 $\mathbf{1}_{E_y}\vert_I$。于是「水平截面几乎处处可积」就对应「切片几乎处处可求积」，内层积分 $\int_I\mathbf{1}_{E_y}$ 正是截面测度 $\mu(E_y)$。
> - **为什么会这么想**：本课程的可求积集与体积（[[12-02-可求积集与Jordan测度及积分性质#^rq-12-1-19|12-02 §1.2 注记]] 与 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-28|Déf 12.1.28]]）本来就是用指示函数 $\mathbf{1}_E$ 在外盒上的可积性与积分来刻画的。另外，[[#3.2 证明外函数可积与累次积分相等|§3.2]] 已经把夹在下、上 Darboux 积分之间的任意外函数一次证完，顺带给出例外切片可以放心取值的一个范围（下、上 Darboux 积分之间）。
> - **为什么不选别的路**：不能指望把一般可求积集 $E$ 整块改写成 [[#^cor-12-2-5|Cor 12.2.5]] 那种上下两张连续函数夹出的区域。一般可求积集可以带内部空腔、分岔或零测毛刺，有些竖线与它的交可能断开成多段，某些高度上还可能切出不可求积的切片。直接对指示函数 $\mathbf{1}_E$ 用 Fubini 不依赖边界的解析形状，也能自动把坏切片归进零测例外集。

**证明.** 因为 $E$ 在 $\mathbb{R}^n$ 中可求积，由 [[12-02-可求积集与Jordan测度及积分性质#^cor-12-1-27|12-02 Cor 12.1.27]]（常函数 $1$ 可积）、[[12-02-可求积集与Jordan测度及积分性质#^def-12-1-28|Déf 12.1.28]]（体积定义）与 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-25|Prop 12.1.25]]（外包闭盒无关性，允许退化闭盒），知有界函数 $\mathbf{1}_E\vert_{I\times J}\in R(I\times J)$ 且 $\mu(E)=\int_{I\times J}\mathbf{1}_E(x,y)\,dx\,dy$。

固定任意 $y\in J$（集合截面按惯例用下标 $E_y$ 以免与补集或乘幂混淆，函数的水平截面仍按 [[#1.1 截面函数|§1.1]] 记作上标），指示函数的水平截面 $(\mathbf{1}_E)^y$ 就是 $\mathbf{1}_{E_y}\vert_I$。因为 $E_y\subseteq I$ 有界，由 [[12-02-可求积集与Jordan测度及积分性质#^rq-12-1-19|12-02 §1.2 注记]]（对退化与非退化闭盒均成立）与 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-20|Déf 12.1.20]]，有

$$
(\mathbf{1}_E)^y\in R(I) \iff \operatorname{Leb}_{\mathbb{R}^{n-1}}(\partial E_y)=0 \iff E_y\text{ 在 }\mathbb{R}^{n-1}\text{ 中可求积}.
$$

当 $E_y$ 可求积时，再由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-25|Prop 12.1.25]] 与 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-28|Déf 12.1.28]]，得 $\int_I(\mathbf{1}_E)^y(x)\,dx=\int_I\mathbf{1}_{E_y}(x)\,dx=\mu(E_y)$（此时由 [[12-01-多元Riemann积分与Lebesgue可积判据#^th-12-1-17|12-01 Th 12.1.17]]，下、上 Darboux 积分均等于 $\mu(E_y)$）。

对 $I\times J$ 上的 $\mathbf{1}_E$ 应用 [[#^th-12-2-2|Th 12.2.2]]，先得 $\{y\in J:(\mathbf{1}_E)^y\notin R(I)\}$ 在 $\mathbb{R}$ 中零测，即几乎所有 $y\in J$ 使 $E_y$ 在 $\mathbb{R}^{n-1}$ 中可求积。再令 $\Psi:J\to\mathbb{R}$ 在好切片处取 $\mu(E_y)$、在坏切片处任取 $\bigl[\underline{\int_I}\mathbf{1}_{E_y},\,\overline{\int_I}\mathbf{1}_{E_y}\bigr]$ 内的实数值，则 $\Psi$ 处处夹在 $\underline{\int_I}(\mathbf{1}_E)^y$ 与 $\overline{\int_I}(\mathbf{1}_E)^y$ 之间。由 [[#3.2 证明外函数可积与累次积分相等|§3.2]] 的夹逼论证（交换 $I$ 与 $J$ 的角色），立得 $\Psi\in R(J)$ 且 $\int_J\Psi(y)\,dy=\int_{I\times J}\mathbf{1}_E=\mu(E)$。$\blacksquare$

应用这条公式时留意两点：等式左端的 $\mu(E)$ 是 $n$ 维体积，右端被积函数 $\mu(E_y)$ 是 $(n-1)$ 维截面测度；此外，「几乎所有 $y$」不能加强成「所有 $y$」。例如在 $\mathbb{R}^2$ 中取 $E=(\mathbb{Q}\cap[0,1])\times\{\frac12\}\subseteq[0,1]^2$，它含于闭的零测线段 $[0,1]\times\{\frac12\}$，故边界零测从而可求积（$\mu(E)=0$），但在 $y=\frac12$ 处的切片 $E_{1/2}=\mathbb{Q}\cap[0,1]$ 在 $\mathbb{R}$ 中边界为 $[0,1]$，不可求积。

如果两个可求积立体在每个高度上的截面积都一样，把 [[#^cor-12-2-6|Cor 12.2.6]] 对两边各用一次，就得到经典的三维 Cavalieri 原理（中文里称为祖暅原理）。

> [!info] 📐 Cor 12.2.7（Cavalieri 原理 / 祖暅原理，*principe de Cavalieri*）
> 设 $A,B\subset\mathbb{R}^3$ 为两个可求积集（即三维体积存在，Jordan 可测）。对每个 $c\in\mathbb{R}$，定义高度 $c$ 处的水平截面
>
> $$
> A_c := \bigl\{(x,y)\in\mathbb{R}^2 : (x,y,c)\in A\bigr\}, \qquad B_c := \bigl\{(x,y)\in\mathbb{R}^2 : (x,y,c)\in B\bigr\}.
> $$
>
> 若对一切 $c\in\mathbb{R}$，$A_c$ 与 $B_c$ 均有面积（在 $\mathbb{R}^2$ 中可求积）且 $\mu(A_c)=\mu(B_c)$，则 $\mu(A)=\mu(B)$。

^cor-12-2-7

**证明.** 因为 $A,B$ 均可求积，两者有界，故 $A\cup B$ 有界。取公共二维闭盒 $I\subset\mathbb{R}^2$ 与一维闭区间 $J\subset\mathbb{R}$ 使 $A\cup B\subseteq I\times J$。对任意 $c\in J$，因 $A,B\subseteq I\times J$，有 $A_c=\{(x,y)\in I:(x,y,c)\in A\}$ 与 $B_c=\{(x,y)\in I:(x,y,c)\in B\}$。对 $A$ 与 $B$ 分别套用 [[#^cor-12-2-6|Cor 12.2.6]]，得

$$
\mu(A) = \int_J \mu(A_c)\,dc = \int_J \mu(B_c)\,dc = \mu(B). \qquad \blacksquare
$$

上述条件还可以再放宽：因为 $A,B$ 可求积本身已由 [[#^cor-12-2-6|Cor 12.2.6]] 自动保证对几乎所有 $c\in\mathbb{R}$ 都有 $A_c,B_c$ 可求积，所以只需在这些可求积高度上满足 $\mu(A_c)=\mu(B_c)$ 几乎处处成立。记两者的截面测度外函数为 $\Psi_A,\Psi_B\in R(J)$，由线性性（[[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-36-40|12-02 Prop 12.1.36]]）与 [[12-02-可求积集与Jordan测度及积分性质#^lem-12-1-35-ad|Lemme 12.1.35]]（几乎处处为零的可积函数积分为零），同样有 $\int_J(\Psi_A-\Psi_B)\,dc=0$，结论不变。同一证明对任意维数 $\mathbb{R}^n$（$n\ge 2$）也照样成立。

### 5.4 例题：用截面法与祖暅原理求球体体积

回到开头那个半径为 $R$ 的球：现在既有截面求体积公式，又有祖暅原理，可以直接算出它的体积，再和「圆柱挖去双锥」逐层比截面。

![[analyse-fubini-cavalieri-sphere.svg|780]]

看上面那张图：左边的球体与右边同高的「圆柱挖去双锥」摆在同一高度区间 $[-R,R]$ 内，沿其中任意高度 $z=c$ 水平切一刀，左边截出一个半径 $\sqrt{R^2-c^2}$ 的圆盘，右边截出一个外半径 $R$、内半径 $\lvert c\rvert$ 的圆环，两者面积同为 $\pi(R^2-c^2)$。

> [!example] 📝 例题（用截面法与祖暅原理求球体体积）
> 设 $R>0$，记半径为 $R$ 的三维闭球为 $A:=\{(x,y,z)\in\mathbb{R}^3 : x^2+y^2+z^2\le R^2\}$。证明 $A$ 可求积并计算其体积 $\mu(A)$，再借 [[#^cor-12-2-7|Cor 12.2.7]]（祖暅原理）与「底半径 $R$、高 $2R$ 的圆柱挖去上下对顶双锥」互验。

> [!success]- 提示与答案
> **答案速览**：$\mu(A)=\dfrac{4}{3}\pi R^3$。先用 [[#^cor-12-2-5|Cor 12.2.5]] 确认闭圆盘、闭球 $A$ 与圆柱挖去双锥 $B$ 均可求积；在高度 $z=c\in[-R,R]$ 处，球体截面圆盘与 $B$ 的截面圆环面积同为 $\pi(R^2-c^2)$，既可直接由 [[#^cor-12-2-6|Cor 12.2.6]] 对 $c$ 积分得 $\frac{4}{3}\pi R^3$，也可由 [[#^cor-12-2-7|Cor 12.2.7]] 化为圆柱体积减双锥体积 $2\pi R^3-\frac{2}{3}\pi R^3=\frac{4}{3}\pi R^3$。
>
> **第 1 步（先证各立体可求积，并算圆盘面积）**：对任意 $r\ge 0$，记二维闭圆盘 $D_r:=\{(x,y)\in\mathbb{R}^2:x^2+y^2\le r^2\}$，它可写成夹层区域 $\{x\in[-r,r],\;-\sqrt{r^2-x^2}\le y\le\sqrt{r^2-x^2}\}$。底区间 $[-r,r]$ 可求积，上下边界 $\pm\sqrt{r^2-x^2}$ 有界连续，由 [[#^cor-12-2-5|Cor 12.2.5]] 知 $D_r$ 在 $\mathbb{R}^2$ 中可求积，且面积（$r>0$ 时作一元换元 $x=r\sin\theta$）为
>
> $$
> \mu(D_r) = \int_{-r}^{r} 2\sqrt{r^2-x^2}\,dx = \pi r^2
> $$
>
> （$r=0$ 时 $D_0=\{(0,0)\}$，面积为 $0=\pi\cdot 0^2$）。简记 $D:=D_R$。记上下双锥 $K=K_+\cup K_-$。现在把闭球 $A$、圆柱 $C$、上锥 $K_+$、下锥 $K_-$ 与圆柱挖去双锥 $B$ 分别写成底面 $D$ 上的连续夹层区域：
> - 闭球 $A=\{(x,y,z):(x,y)\in D,\;-\sqrt{R^2-x^2-y^2}\le z\le\sqrt{R^2-x^2-y^2}\}$；
> - 圆柱 $C=D\times[-R,R]$；顶点在原点、底面在 $z=\pm R$ 的上下圆锥面方程为 $z=\pm\sqrt{x^2+y^2}$，故上锥 $K_+=\{(x,y,z):(x,y)\in D,\;\sqrt{x^2+y^2}\le z\le R\}$，下锥 $K_-=\{(x,y,z):(x,y)\in D,\;-R\le z\le-\sqrt{x^2+y^2}\}$；
> - 从圆柱里挖去 $\sqrt{x^2+y^2}<\lvert z\rvert\le R$ 的全部点（连上下底面的开圆盘一起挖掉，只保留公共锥面；与 $C\setminus K$ 只差零测集，见第 4 步），所得立体为 $B=\{(x,y,z):(x,y)\in D,\;-\sqrt{x^2+y^2}\le z\le\sqrt{x^2+y^2}\}$。
>
> 上述上下边界函数在可求积底面 $D$ 上全部有界连续，由 [[#^cor-12-2-5|Cor 12.2.5]] 立得 $A,B,C,K_+,K_-$ 均在 $\mathbb{R}^3$ 中可求积；再由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-22|12-02 Prop 12.1.22]]（有限并保可求积）知双锥 $K=K_+\cup K_-$ 也可求积。
>
> **第 2 步（核对每个高度 $c\in\mathbb{R}$ 的截面积）**：
> - 当 $\lvert c\rvert>R$ 时，$A_c=B_c=\varnothing$，两者可求积且面积同为 $0$。
> - 当 $\lvert c\rvert\le R$ 时，球体截面 $A_c=\{x^2+y^2\le R^2-c^2\}=D_{\sqrt{R^2-c^2}}$ 是闭圆盘，可求积且 $\mu(A_c)=\pi(R^2-c^2)$。
> - 右侧截面 $B_c=\{c^2\le x^2+y^2\le R^2\}=(D_R\setminus D_{\lvert c\rvert})\cup\partial D_{\lvert c\rvert}$。因 $D_R,D_{\lvert c\rvert}$ 可求积且 $\partial D_{\lvert c\rvert}$ 零测（本身可求积、面积为 $0$），由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-22|Prop 12.1.22]] 知 $B_c$ 可求积；又 $D_R=B_c\cup D_{\lvert c\rvert}$ 且交集 $B_c\cap D_{\lvert c\rvert}=\partial D_{\lvert c\rvert}$ 面积为 $0$，由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-38|12-02 Prop 12.1.38]]（交集零体积时的有限可加性）得
>
> $$
> \mu(B_c) = \mu(D_R) - \mu(D_{\lvert c\rvert}) = \pi R^2 - \pi c^2 = \pi(R^2 - c^2) = \mu(A_c).
> $$
>
> **第 3 步（解法一：直接截面积分）**：取外包闭盒 $[-R,R]^2\times[-R,R]\supseteq A$，由 [[#^cor-12-2-6|Cor 12.2.6]] 得
>
> $$
> \mu(A) = \int_{-R}^{R} \mu(A_c)\,dc = \int_{-R}^{R} \pi(R^2 - c^2)\,dc = \pi\left[R^2 c - \frac{c^3}{3}\right]_{-R}^{R} = \frac{4}{3}\pi R^3.
> $$
>
> **第 4 步（解法二：用祖暅原理互验）**：第 2 步已验证对一切 $c\in\mathbb{R}$ 均有 $\mu(A_c)=\mu(B_c)$，由 [[#^cor-12-2-7|Cor 12.2.7]] 得 $\mu(A)=\mu(B)$。另一方面，$C=B\cup K$，交集 $B\cap K$ 是底面 $D$ 上两张连续锥面 $S_\pm:=\{(x,y,\pm\sqrt{x^2+y^2}):(x,y)\in D\}$ 之并。对每张锥面取 $\varphi_1=\varphi_2=\pm\sqrt{x^2+y^2}$ 套用 [[#^cor-12-2-5|Cor 12.2.5]]，知 $S_+,S_-$ 均在 $\mathbb{R}^3$ 中可求积且体积均为 $\int_D 0\,dx\,dy=0$；两锥面只交于原点（体积为 $0$），由 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-22|Prop 12.1.22]] 与 [[12-02-可求积集与Jordan测度及积分性质#^prop-12-1-38|Prop 12.1.38]] 得 $B\cap K$ 可求积且 $\mu(B\cap K)=0$（由 [[12-02-可求积集与Jordan测度及积分性质#^lem-12-1-35-e|12-02 Lemme 12.1.35 e)]] 亦知其零测），进而 $\mu(B)=\mu(C)-\mu(K)$。
>
> 圆柱体积由 [[#^cor-12-2-5|Cor 12.2.5]] 给出 $\mu(C)=\int_D 2R\,dx\,dy=2R\mu(D)=2\pi R^3$。上锥 $K_+$ 在高度 $z\in[0,R]$ 处的截面是半径为 $z$ 的圆盘 $D_z$，由 [[#^cor-12-2-6|Cor 12.2.6]] 得 $\mu(K_+)=\int_0^R\pi z^2\,dz=\frac13\pi R^3$；同理 $\mu(K_-)=\frac13\pi R^3$，且两锥仅交于原点（体积为 $0$），故 $\mu(K)=\frac23\pi R^3$。相减得
>
> $$
> \mu(A) = \mu(B) = 2\pi R^3 - \frac{2}{3}\pi R^3 = \frac{4}{3}\pi R^3.
> $$

> [!summary] 🔁 总结
> - **核心手法**：高维闭盒靠维数归纳逐层剥离；夹层区域靠非退化外盒上的零延拓接回 [[#^th-12-2-2|Th 12.2.2]]；证连续夹层可求积时，把开内部拆成可数个有理端点闭盒来接上闭盒图像零测；求立体体积时，对指示函数 $\mathbf{1}_E$ 用 Fubini 把问题化为截面测度积分。
> - **什么时候想到它**：
>   - 看到多维矩形区域上的积分，用 [[#^cor-12-2-3|Cor 12.2.3]] 挑好算的坐标顺序；
>   - 看到底面可求积、上下边界有界、由两张连续曲面夹出的立体，用 [[#^cor-12-2-5|Cor 12.2.5]] 一次得到可求积性与体积；
>   - 看到旋转体、球体、锥体，或两个等高截面积容易对齐的立体，沿轴切片用 [[#^cor-12-2-6|Cor 12.2.6]] 与 [[#^cor-12-2-7|Cor 12.2.7]]。

---

## 6 全系列脉络与自测

到这里，第 11 章与第 12 章前三篇的主线连成一体：从 [[11-01-多元函数的微分与基本性质|11-01 多元微分与中值定理]] 出发，用 [[11-02-高阶Frechet微分与多元Taylor公式|11-02 高阶微分与 Taylor 公式]] 与 [[11-03-多元函数极值与曲面切平面|11-03 极值与切平面]] 刻画局部形状，再借 [[11-04-隐函数定理-二元与多元及证明|11-04 隐函数定理]] 与 [[11-05-局部逆映射定理与微分同胚|11-05 局部逆映射定理与微分同胚]] 解决局部反解与坐标变换；随后进入积分篇，由 [[12-01-多元Riemann积分与Lebesgue可积判据|12-01 闭盒积分与 Lebesgue 判据]] 判定可积性，由 [[12-02-可求积集与Jordan测度及积分性质|12-02 可求积集与 Jordan 测度]] 把积分推广到弯曲区域，最后由本篇把重积分拆成累次积分，并推广到 $n$ 维逐层积分与截面求体积。

多元积分的**变量替换公式**（例如极坐标、球坐标换元）放在下一篇 [[12-04-重积分的变量替换公式|12-04 重积分的变量替换公式]] 中展开，它会直接接回 [[11-05-局部逆映射定理与微分同胚|11-05]] 建立的微分同胚与雅可比行列式。

> [!example] ✍️ 自测（判断题，先自己作答再展开答案）
> 1. 设 $f:[0,1]^2\to\mathbb{R}$ 有界。如果每条竖直截面 $f_x$ 都可积，并且先对 $y$ 后对 $x$ 的累次积分 $\int_0^1\bigl(\int_0^1 f(x,y)\,dy\bigr)dx$ 存在，那么按 [[#^not-12-2-1|Notation 12.2.1]] 用下积分定义的另一侧外积分 $\int_0^1 G(y)\,dy$ 若存在，也一定与它相等。
> 2. 设 $I,J$ 为有界闭盒，$f:I\times J\to\mathbb{R}$ 有界且 $f\in R(I\times J)$。如果在坏截面点 $x$ 上把 $F(x)$ 改写成落在区间 $[\underline{\int_J} f_x,\ \overline{\int_J} f_x]$ 之外的数，那么修改后的外函数一定不再属于 $R(I)$。
> 3. 设 $I,J$ 为有界闭盒，$f:I\times J\to\mathbb{R}$ 有界且 $f\in R(I\times J)$。对任意固定的 $\eta>0$，层集 $N_\eta=\{x\in I:\overline{\int_J} f_x-\underline{\int_J} f_x>\eta\}$ 是 Jordan 零测集，但全体坏截面集 $N=\{x\in I:f_x\notin R(J)\}$ 未必是 Jordan 零测集。

> [!success]- 答案
> 1. **错。** 反例：在 $[0,1]^2$ 上取有界函数 $f(x,y):=(2y-1)\mathbf{1}_{\mathbb{Q}}(x)$（它在 $y\ne\frac12$ 处均不连续，故 $f\notin R([0,1]^2)$）。对每个 $x\in[0,1]$，竖直截面 $f_x$ 连续，且 $\int_0^1 f(x,y)\,dy=\mathbf{1}_{\mathbb{Q}}(x)\int_0^1(2y-1)\,dy=0$，故 $F\equiv 0$、$\int_0^1 F(x)\,dx=0$。换到另一侧，对每个 $y\in[0,1]$，水平截面 $f^y(x)=(2y-1)\mathbf{1}_{\mathbb{Q}}(x)$ 在 $y<\frac12$ 时下积分为 $2y-1$、在 $y\ge\frac12$ 时下积分为 $0$，于是 $G(y)=\underline{\int_0^1} f^y(x)\,dx=\min(0,2y-1)$ 处处连续（因此 $G\in R([0,1])$），但 $\int_0^1 G(y)\,dy=\int_0^{1/2}(2y-1)\,dy=-\frac14\ne 0$。顺带一提，仅假设 $f$ 有界连外函数可积都保不住：在 $[0,1]^2$ 上取 $g(x,y)=\mathbf{1}_{\mathbb{Q}}(x)$，有 $F=\mathbf{1}_{\mathbb{Q}}\notin R([0,1])$。
> 2. **错。** 逐点夹在 $[\underline{\int_J} f_x,\ \overline{\int_J} f_x]$ 之间只是保外函数可积的充分条件，而非必要条件。反例取 [[#^ce-single-bad|§2.2 单点坏截面例]] $f(x,y)=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$：唯一坏点是 $x=\frac12$，此处上下积分区间为 $[0,1]$。若强行改填越界值 $2$，得到新函数 $\widetilde F(x)=2\mathbf{1}_{\{1/2\}}(x)$，它只在单点间断，依然属于 $R([0,1])$ 且积分仍为 $0$。相反，在 [[#^ce-thomae-dirichlet|Thomae–Dirichlet 例]] 中坏点集 $\mathbb{Q}\cap[0,1]$ 的闭包是整个 $[0,1]$，此时统一改填 $1$ 才把外函数变成了不可积的 Dirichlet 函数。
> 3. **对。** [[#3.3 证明截面几乎处处可积|§3.3]] 对任意 $\eta>0$ 与 $\varepsilon>0$ 构造出的闭盒覆盖 $\{I_i:i\in A\}$ 只有有限个闭盒且总体积 $<\varepsilon$，按 [[12-02-可求积集与Jordan测度及积分性质#^def-12-1-29|12-02 Déf 12.1.29]] 正好说明每层 $N_\eta$ 都是 Jordan 零测集。但全体坏集 $N=\bigcup_{r=1}^\infty N_{1/r}$ 是可数并，Jordan 零测对可数并不封闭；[[#^ce-thomae-dirichlet|Thomae–Dirichlet 反例]] 中 $N=\mathbb{Q}\cap[0,1]$ 就是 Lebesgue 零测但非 Jordan 零测的例子。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
