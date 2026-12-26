---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[常微分方程（Barilari 2026）]]"
order: 1
chapter: "Chapitre 1 (1/3)"
topics:
  - "[[ODE]]"
status: learning
created: 2026-12-24
updated: 2026-12-24
last_reviewed:
---

# EDO-2026-01 Cauchy 问题与局部存在唯一性

> [!info] 本篇定位
> - **系列导航**：**第 1 篇（本文）** ｜ [[EDO-2026-02-最大解与生命期|第 2 篇：最大解与生命期 →]]
> - **课程页**：[[常微分方程（Barilari 2026）]]
> - **前置**：一元微积分（微积分基本定理、中值定理）、多元微分（有限增量不等式）、度量空间基础（紧集、完备性）

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 写出 Cauchy 问题积分等价命题的前提和结论。 → [[#1.2 积分方程等价（Prop 1.1）]]
> 2. 写出 Cauchy–Lipschitz 定理的前提和结论。 → [[#3.1 直白讲与定理陈述（Th 1.3）]]
> 3. 只假设 $f$ 连续时，Cauchy 问题的解是否一定存在且唯一？ → [[#5. 放弱假设：Peano 定理与唯一性边界]]

---

## 1. Cauchy 问题与积分方程等价

先看三个长得差不多的一阶初值问题：
- $x'(t) = x(t),\ x(0) = 1$：在 $\mathbb{R}$ 上只有一条解 $x(t) = e^t$；
- $x'(t) = \sqrt{\lvert x(t)\rvert},\ x(0) = 0$：有无穷多条解；
- $x'(t) = -H(x(t)),\ x(0) = 0$（$x \neq 0$ 时 $H(x) = x / \lvert x\rvert$，$H(0) = 1$）：在 $0$ 的任何邻域上都没有解。

三个方程形式很像，结局却完全不同。差别出在哪里，怎样判断一个初值问题有没有解、解是否唯一？本篇围绕局部存在唯一性定理来回答这个问题。

### 1.1 Cauchy 问题与解的定义（Déf 1.1）

把显式解出导数的微分方程 $x'(t) = f(t, x(t))$（称为**正规形式**）与初值条件合写在一起，就是 **Cauchy 问题**（*problème de Cauchy*）：

$$
\begin{cases}
x'(t) = f(t, x(t)), \\
x(t_0) = x_0.
\end{cases}
$$

构成这个问题的已知数据有三项：一个开集 $U \subset \mathbb{R} \times \mathbb{R}^n$；一个连续映射 $f : U \to \mathbb{R}^n$（常称方程的**右端函数**）；以及一个初始点 $(t_0, x_0) \in U$。常见情形下，$U$ 取作乘积形式 $J \times \Omega$，其中 $J \subset \mathbb{R}$ 是开区间、$\Omega \subset \mathbb{R}^n$ 是开集。

虽然记号写成一个等式，但 $x(t) \in \mathbb{R}^n$ 是向量，所以它对应着一个由 $n$ 个一阶方程组成的方程组。记分量 $x = (x_1, \dots, x_n)$ 与 $f = (f_1, \dots, f_n)$，方程 $x'(t) = f(t, x(t))$ 等价于

$$
\begin{cases}
x_1'(t) = f_1\bigl(t, x_1(t), \dots, x_n(t)\bigr), \\
\quad \vdots \\
x_n'(t) = f_n\bigl(t, x_1(t), \dots, x_n(t)\bigr).
\end{cases}
$$

解一条微分方程，不只要找出函数表达式，还要说清它在哪个时间区间上有定义。

> [!note] 📘 Déf 1.1（Cauchy 问题的解，*solution du problème de Cauchy*）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 连续，$(t_0, x_0) \in U$。该 Cauchy 问题的一个**解**是指定义在区间 $I \subset \mathbb{R}$ 上的可导函数 $u : I \to \mathbb{R}^n$，满足：
> - $I$ 是内部非空的区间（至少含两个点），$t_0 \in I$，且 $u(t_0) = x_0$；
> - 对所有 $t \in I$，有 $(t, u(t)) \in U$；
> - 对所有 $t \in I$，有 $u'(t) = f(t, u(t))$（若 $I$ 含端点，端点处的导数理解为单侧导数）。

^def-1-1

由此可见，一个解完整来说是一对 $(u, I)$：定义区间 $I$ 本身也是未知量的一部分，[[EDO-2026-02-最大解与生命期|下一篇]]研究最大解时会专门刻画它。同时，只要 $u$ 是解，由 $u$ 可导必连续且 $f$ 连续，复合映射 $t \mapsto u'(t) = f(t, u(t))$ 也连续，因此任何解在 $I$ 上自动是 $C^1$ 函数。

### 1.2 积分方程等价（Prop 1.1）

求导会放大小扰动，直接对微分方程做极限或不动点分析很不方便；相反，积分天然会把函数变平滑，也更容易控制大小。把微分方程和初值条件合并成一条积分方程，是整套理论的第一步。

> [!info] 📐 Prop 1.1（积分方程等价）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 连续，$(t_0, x_0) \in U$。设 $I \subset \mathbb{R}$ 是包含 $t_0$ 且内部非空的区间，$u : I \to \mathbb{R}^n$ 满足对所有 $t \in I$ 都有 $(t, u(t)) \in U$。则 $u$ 是该 Cauchy 问题的解，当且仅当 $u \in C(I, \mathbb{R}^n)$ 且对所有 $t \in I$ 满足积分方程
>
> $$
> u(t) = x_0 + \int_{t_0}^{t} f(s, u(s))\,ds.
> $$

^prop-1-1

**证明**：
- （$\Rightarrow$）若 $u$ 是解，按 [[#^def-1-1|Déf 1.1]]（解的定义），$u$ 在 $I$ 上可导（因而连续），$u(t_0) = x_0$，且 $u'(s) = f(s, u(s))$。因为 $f$ 与 $u$ 都连续，导函数 $u' = f(\cdot, u)$ 在 $I$ 上连续。对每个分量用微积分基本定理，对任意 $t \in I$ 有
  $$u(t) - x_0 = u(t) - u(t_0) = \int_{t_0}^{t} u'(s)\,ds = \int_{t_0}^{t} f(s, u(s))\,ds.$$
- （$\Leftarrow$）若 $u \in C(I, \mathbb{R}^n)$ 满足该积分方程，代入 $t = t_0$ 立即得 $u(t_0) = x_0$。又因为 $s \mapsto (s, u(s))$ 连续且取值在 $U$ 内，$f$ 在 $U$ 上连续，所以被积函数 $s \mapsto f(s, u(s))$ 在 $I$ 上连续。由变上限积分求导定理（端点处取单侧导数），$u$ 在 $I$ 上可导且 $u'(t) = f(t, u(t))$。$\blacksquare$

把微分方程改写成积分方程后，求一个解就等价于找积分算子 $(Tu)(t) = x_0 + \int_{t_0}^{t} f(s, u(s))\,ds$ 的不动点。但在动用不动点工具之前，先得看清：方程必须满足哪些条件，解才不会干脆不存在，或者从同一点分叉成好几条？

---

## 2. 为什么需要正规形式与局部 Lipschitz 条件

### 2.1 无解的两种情况：非正规形式与不连续右端

上面默认方程写成正规形式 $x' = f(t, x)$ 且右端 $f$ 连续。如果这两条前提里有一条不成立，会发生什么？

先看写不成正规形式的情形：方程不是正规形式时，即使隐式方程 $\Phi(t, x, x') = 0$ 中的 $\Phi$ 光滑，Cauchy 问题也可能无解。考虑

$$
\begin{cases}
x(t)x'(t) + t = 0, \\
x(0) = 0.
\end{cases}
$$

这里 $\Phi(t, x, x') = xx' + t$ 对所有变量都是 $C^\infty$ 函数。但假设存在定义在包含 $0$ 且内部非空的区间 $I$ 上的可导解 $u$，考察辅助函数 $h(t) = \frac{1}{2}\bigl(u(t)^2 + t^2\bigr)$，则对所有 $t \in I$ 有

$$
h'(t) = u(t)u'(t) + t = 0.
$$

因为 $I$ 是区间，$h$ 在 $I$ 上恒为常数，从而 $u(t)^2 + t^2 = 2h(t) = 2h(0) = 0$。这在 $t \neq 0$ 时不可能成立，故该初值问题无解。症结在于初值点 $(0, 0)$ 处 $x'$ 的系数 $x$ 为零，方程在 $(0, 0)$ 附近解不出 $x'$，无法写成正规形式 $x' = f(t, x)$（在 $x \neq 0$ 的区域里它倒可以改写成 $x' = -t/x$）。

就算方程已经写成正规形式 $x' = f(t, x)$，只要右端 $f$ 不连续，依然可能无解。开头提到的第三个方程就是这种情形。

> [!example] 📝 练习 1（不连续右端导致邻域无解）
> 考虑定义在 $\mathbb{R}$ 上的常微分方程
>
> $$
> \begin{cases}
> x'(t) = -H(x(t)), \\
> x(t_0) = 0,
> \end{cases}
> \qquad
> H(x) = \begin{cases}
> \dfrac{x}{\lvert x\rvert}, & x \neq 0, \\
> 1, & x = 0.
> \end{cases}
> $$
>
> 给出一个简明论证，说明该问题在 $t_0$ 的任意邻域上都没有解。

^ex-1

> [!success]- 提示与答案
> 直观上看，$x > 0$ 时速度是 $-1$，$x < 0$ 时速度是 $+1$，两侧都把点往 $0$ 推；可到了 $x = 0$，方程又规定速度必须是 $-1$，点既停不住，又走不出去。把这段直觉写成不等式，最顺手的量是平方 $g(t) = \frac{1}{2}u(t)^2$。
>
> 反设在 $t_0$ 的某个邻域 $I$ 上存在可导解 $u : I \to \mathbb{R}$。令 $g(t) := \frac{1}{2}u(t)^2$，则 $g$ 在 $I$ 上可导，且对所有 $t \in I$ 有
>
> $$
> g'(t) = u(t)u'(t) = -u(t)H(u(t)) = -\lvert u(t)\rvert \le 0
> $$
>
> （当 $u(t) = 0$ 时，左右两边都是 $0$）。因此 $g$ 在 $I$ 上单调不增。
>
> 因为 $I$ 是 $t_0$ 的邻域，存在 $\eta > 0$ 使 $[t_0, t_0 + \eta] \subset I$。对任意 $t \in [t_0, t_0 + \eta]$，结合 $g \ge 0$ 与 $g(t_0) = 0$，得到
>
> $$
> 0 \le g(t) \le g(t_0) = 0 \implies u(t) = 0.
> $$
>
> 于是 $u$ 在 $[t_0, t_0 + \eta]$ 上恒为零，从而在该区间上 $u'(t) = 0$（在 $t_0$ 处右导数为 $0$）。但这与方程在 $t_0$ 处给出的 $u'(t_0) = -H(u(t_0)) = -H(0) = -1$ 矛盾。因此该问题在 $t_0$ 的任何邻域上都没有解。$\blacksquare$
>
> **补充观察**：上面的矛盾用到了 $I$ 含有 $t_0$ 右侧的点。若只取单侧区间 $I = (-\infty, t_0]$，函数 $u(t) = t_0 - t$ 确实是解：当 $t < t_0$ 时 $u(t) > 0$，故 $u'(t) = -1 = -H(u(t))$；在右端点 $t_0$ 处 $u(t_0) = 0$，左导数为 $-1 = -H(0)$。因此「在 $t_0$ 的邻域上无解」依赖于定义区间包含 $t_0$ 右侧的点（仅取单侧 $[t_0, t_0 + \eta]$ 时同样无解，上面的证明原样适用）。

这两个例子说明，方程写不成正规形式，或右端 $f$ 不连续时，解的存在就没有保证，所以下面总假设方程是正规形式且 $f$ 连续。另一方面，建模往往要求**确定性**：给定演化规律和 $t = t_0$ 时的初始状态，系统在接下来一小段时间内的演化轨迹应当只有一条。为此，通常还要对 $f$ 关于空间变量 $x$ 的变化率加以约束。

### 2.2 局部 Lipschitz 条件与 $C^1$ 判别（Déf 1.2、Prop 1.2）

直觉上，局部 Lipschitz 条件限制了「在同一时刻 $t$，稍微挪动状态 $x$ 时，速度场 $f(t, x)$ 最多能变化多剧烈」。如果两粒尘埃相距很近，速度差被距离的常数倍压住，它们就不会瞬间被拉开。

> [!note] 📘 Déf 1.2（关于第二变量局部 / 全局 Lipschitz，*localement / globalement Lipschitz par rapport à la deuxième variable*）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 连续（全文记 $\lVert \cdot \rVert$ 为 $\mathbb{R}^n$ 上的欧氏范数；因有限维空间范数等价，换成任一范数定义均不变）。
> - 若对每个**连通紧集** $K \subset U$，存在常数 $L = L(K) > 0$，使得对所有 $(t, x), (t, y) \in K$ 都有
>   $$\lVert f(t, x) - f(t, y)\rVert \le L\lVert x - y\rVert,$$
>   则称 $f$ 在 $U$ 上关于第二变量**局部 Lipschitz**。
> - 若存在统一的常数 $L > 0$，使上式对 $U$ 内任意 $(t, x), (t, y)$ 均成立，则称 $f$ 在 $U$ 上关于第二变量**全局 Lipschitz**。

^def-1-2

定义只要求 $f$ 关于空间变量 $x$ 满足 Lipschitz 估计，对时间变量 $t$ 仅需连续即可。对连续函数 $f : U \to \mathbb{R}^n$ 而言，下面三种说法完全等价：在每个连通紧集上 Lipschitz、在每个紧集上 Lipschitz、每一点都有邻域使 $f$ 在其上关于 $x$ 是 Lipschitz（后面的证明会顺带展示为什么紧性可以把局部估计升级到任意紧集）。

实际做题时，很少直接拿定义去配常数 $L(K)$。绝大多数时候，看一眼 $f$ 是否 $C^1$ 就够了。

> [!info] 📐 Prop 1.2（$C^1$ 蕴含局部 Lipschitz）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，若 $f \in C^1(U, \mathbb{R}^n)$，则 $f$ 在 $U$ 上关于第二变量局部 Lipschitz。

^prop-1-2

**证明**：分两步，先在每点附近的小凸盒子里用**有限增量不等式**（多元中值不等式：只要两点间的整条线段都在区域内，函数差就被线段上导数范数的最大值乘以距离控制），再借紧性推到任意紧集 $K \subset U$。

**第 1 步（局部凸盒估计）**：任取 $(\bar t, \bar x) \in U$。因为 $U$ 是开集，存在 $r > 0$ 使闭柱体 $Q := [\bar t - r, \bar t + r] \times \overline B(\bar x, r) \subset U$（这里 $\overline B(\bar x, r) = \{x \in \mathbb{R}^n : \lVert x - \bar x\rVert \le r\}$）。对任意 $(t, x), (t, y) \in Q$，连结它们的线段 $s \mapsto (t, y + s(x - y))$（$s \in [0, 1]$）完全落在凸集 $Q$ 内。

记 $D_x f$ 为 $f$ 关于 $x$ 的偏微分，诱导算子范数为 $\lVert D_x f\rVert$；由 $f \in C^1$ 知 $\lVert D_x f\rVert$ 在紧集 $Q$ 上连续，因此有有限最大值。对 $s \mapsto f(t, y + s(x - y))$ 用复合求导与微积分基本定理，再用向量积分不等式 $\bigl\lVert \int_0^1 g(s)\,ds\bigr\rVert \le \int_0^1 \lVert g(s)\rVert\,ds$，得

$$
\lVert f(t, x) - f(t, y)\rVert = \left\lVert \int_{0}^{1} D_x f\bigl(t, y + s(x - y)\bigr)(x - y)\,ds\right\rVert \le \left(\max_{Q}\lVert D_x f\rVert\right)\lVert x - y\rVert.
$$

**第 2 步（推到任意紧集 $K \subset U$）**：反设存在紧集 $K \subset U$（甚至不必连通），其上不存在统一常数 $L(K)$。那么对每个正整数 $k$，都能找到 $(t_k, x_k), (t_k, y_k) \in K$ 使

$$
\lVert f(t_k, x_k) - f(t_k, y_k)\rVert > k\lVert x_k - y_k\rVert.
$$

因为 $f$ 在紧集 $K$ 上连续，所以有界，记 $\lVert f\rVert \le M_K$。由此立刻得到 $\lVert x_k - y_k\rVert < 2M_K / k \to 0$。再由 $K$ 紧，抽取子列使 $(t_{k_j}, x_{k_j}) \to (\bar t, \bar x) \in K$，结合距离趋于零，另一列也收敛到同一点 $(t_{k_j}, y_{k_j}) \to (\bar t, \bar x)$。

当 $j$ 足够大时，两点都落入第 1 步在 $(\bar t, \bar x)$ 附近取好的凸盒 $Q$ 内，同时 $k_j \ge \max_Q \lVert D_x f\rVert$。这时第 1 步的不等式与反设给出的 $> k_j \lVert x_{k_j} - y_{k_j}\rVert$ 直接矛盾（注意反设已迫使 $x_{k_j} \neq y_{k_j}$）。因此 $L(K)$ 存在。$\blacksquare$

这里不能省去第 2 步、直接对一般连通紧集 $K$ 把常数写成 $\max_K \lVert D_x f\rVert$，因为非凸集合里两点间的线段可能跑出 $K$ 甚至跑出 $U$。上面的证明也只用到了 $f$ 与 $D_x f$ 在 $U$ 上连续，不需要 $f$ 对时间 $t$ 可微。

> [!danger]- ✗ 补充反例：非凸连通紧集上，Lipschitz 常数不能直接取成 $\max_K \lVert D_x f\rVert$
> 取 $n = 1$，裂平面开集 $U = \mathbb{R}^2 \setminus \{(t, 0) : t \le 0\}$，令 $f(t, x) = \arg(t, x) \in (-\pi, \pi)$（辐角主值），则 $f \in C^\infty(U, \mathbb{R})$。取单位圆上的连通紧圆弧
>
> $$
> K = \bigl\{(\cos\theta, \sin\theta) : \lvert\theta\rvert \le \pi - \eta\bigr\} \subset U \qquad \left(0 < \eta < \frac{\pi}{2}\right).
> $$
>
> 直接求偏导得 $\partial_x f(t, x) = \dfrac{t}{t^2 + x^2}$（全梯度为 $\nabla f(t, x) = \bigl(-\frac{x}{t^2+x^2},\ \frac{t}{t^2+x^2}\bigr)$），在单位圆弧 $K$ 上 $\max_K \lvert \partial_x f\rvert = 1$（甚至梯度模长恒为 $\lVert \nabla f\rVert = 1$）。但圆弧两端点 $\theta = \pm(\pi - \eta)$ 具有相同横坐标 $t = -\cos\eta$，纵坐标为 $x = \sin\eta$ 与 $y = -\sin\eta$，于是
>
> $$
> \frac{\lvert f(t, x) - f(t, y)\rvert}{\lvert x - y\rvert} = \frac{2(\pi - \eta)}{2\sin\eta} = \frac{\pi - \eta}{\sin\eta} \xrightarrow{\eta \to 0^+} +\infty.
> $$
>
> 哪怕取 $\eta = \pi / 6$，比值已达 $5\pi / 3 \approx 5.24 > 1 = \max_K \lvert \partial_x f\rvert$。能把这个比值压成有限常数的，是上面第 2 步的紧性反证法，单靠一次有限增量不等式办不到。

---

## 3. Cauchy–Lipschitz 局部存在唯一性定理

有了积分改写（[[#^prop-1-1|Prop 1.1]]）和局部 Lipschitz 控制（[[#^def-1-2|Déf 1.2]]），剩下的核心问题就落在一个地方：怎样选一块合适的小区域，既把解关在里面，又把积分算子压成压缩映射？

### 3.1 直白讲与定理陈述（Th 1.3）

> [!tip] 💡 直白讲：用一个「安全盒子」同时搞定不出界和压缩
> 在 $(t_0, x_0)$ 周围的开集 $U$ 里，先框出一块带余量的紧柱体 $K = [t_0 - a, t_0 + a] \times \overline B(x_0, r)$。因为 $K$ 是紧集，$f$ 在 $K$ 里的速度大小有个正上界 $M$（即斜率不会超过 $M$），对 $x$ 也有一个固定的 Lipschitz 常数 $L$。
>
> 现在在 $K$ 的严格内部再画一个小一点的「安全盒子」$[t_0 - \delta, t_0 + \delta] \times \overline B(x_0, \varepsilon)$。从中心 $(t_0, x_0)$ 出发的任何**解曲线**，只要还留在盒子里，斜率就不超过 $M$，被夹在斜率 $\pm M$ 的两条红色虚线之间。经过时间 $\delta$，它上下最多挪动 $M\delta$。
>
> ![[edo2026-cauchy-box.svg|780]]
>
> 看上面那张图里的两道门槛，就能明白 $\delta$ 该怎么选：
> - **第一道门槛（$\delta < \varepsilon / M$）**：在左右边界 $t = t_0 \pm \delta$ 处，安全锥（图里过点 $(t_0, x_0)$、斜率 $\pm M$ 的两条红色虚线夹出的区域）的高度 $M\delta$ 严格小于盒子半高 $\varepsilon$。于是解曲线碰不到盒子的顶和底：一方面积分算子 $T$ 把盒内函数映回盒内，另一方面任何解也逃不出盒子。
> - **第二道门槛（$\delta < 1 / (2L)$）**：两条盒内曲线 $u, v$ 在积分算子 $T$ 作用后，差值最多被放大 $L$ 倍再乘以积分区间长度 $\delta$，总共乘上 $L\delta < \frac{1}{2}$。每作用一次 $T$，两条曲线的最大距离至少减半，不动点也就唯一确定了。

把这幅画面写成精确结论，就是常微分方程最核心的局部定理。

> [!info] 📐 Th 1.3（Cauchy–Lipschitz 局部存在唯一性定理，*Théorème de Cauchy–Lipschitz*）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 连续且在 $U$ 上关于第二变量局部 Lipschitz。则对任意 $(t_0, x_0) \in U$，存在 $\delta > 0$，使得 Cauchy 问题
>
> $$
> \begin{cases}
> x'(t) = f(t, x(t)), \\
> x(t_0) = x_0
> \end{cases}
> $$
>
> 在闭区间 $[t_0 - \delta, t_0 + \delta]$ 上存在**唯一**的解。

^th-1-3

### 3.2 入手思路与完整证明

> [!question] 🧭 入手
> - **最自然的想法**：用 [[#^prop-1-1|Prop 1.1]]（积分方程等价）把问题翻译成「在函数空间里找 $(Tu)(t) = x_0 + \int_{t_0}^{t} f(s, u(s))\,ds$ 的不动点」，再套用完备度量空间上的压缩不动点定理。
> - **为什么必须把定义域缩成小盒空间 $X$**：直接在整个 $C(I, \mathbb{R}^n)$ 上用 $T$，会碰到两个独立的障碍。第一，$f$ 只在开集 $U$ 上有定义，任意连续曲线的图像 $(s, u(s))$ 可能会跑出 $U$，导致 $Tu$ 根本没定义；第二，即便 $U = \mathbb{R} \times \mathbb{R}^n$、$Tu$ 总有定义，局部 Lipschitz 也给不出对所有曲线通用的常数 $L$（例如 $f = x^2$，曲线取得越高，$L$ 越大），$T$ 一般不是压缩映射。把函数取值限制在闭球 $\overline B(x_0, \varepsilon)$ 内并压小 $\delta$，一次解决两个问题。
> - **为什么证完不动点还没结束**：不动点定理只保证「取值始终留在 $\overline B(x_0, \varepsilon)$ 里的解」唯一。理论上，会不会还有另一条解中途冲出这个小球，从而根本不在空间 $X$ 里面？所以还要把唯一性推广到**所有**解，这里用最后一段「反证无解出盒」来完成。

正式动笔前，先把要用到的不动点工具单独备好（第 6 节做逐次逼近时还会直接复用它）。这里用 $y_0, y_n, \bar y$ 表示度量空间里的点，避免和 Cauchy 问题的初值 $x_0$ 撞名。

> [!note] 📘 预备工具：Picard 不动点定理（*Théorème du point fixe de Picard*）
> 设 $(X, d)$ 为非空**完备度量空间**（空间内每个 Cauchy 列都收敛到空间内的点），$T : X \to X$ 为**压缩映射**，即存在常数 $k \in [0, 1)$，使对任意 $y, z \in X$ 有 $d(T(y), T(z)) \le k\,d(y, z)$。则 $T$ 在 $X$ 中存在唯一不动点 $\bar y$；且对任意初始点 $y_0 \in X$，迭代序列 $y_n := T^n(y_0)$ 均收敛于 $\bar y$，并满足 $d(y_n, \bar y) \le k^n d(y_0, \bar y)$。
>
> **短证明**：任取 $y_0 \in X$，归纳可得 $d(y_{n+1}, y_n) \le k^n d(y_1, y_0)$。对任意 $m > n$，三角不等式给出
> $$d(y_m, y_n) \le \sum_{j=n}^{m-1} d(y_{j+1}, y_j) \le \frac{k^n}{1 - k}\,d(y_1, y_0) \xrightarrow{n \to \infty} 0,$$
> 故 $(y_n)$ 是 Cauchy 列，由完备性收敛到某 $\bar y \in X$。压缩映射必连续，在 $y_{n+1} = T(y_n)$ 两端取极限得 $\bar y = T(\bar y)$。若 $\bar z$ 也是不动点，则 $d(\bar y, \bar z) = d(T(\bar y), T(\bar z)) \le k\,d(\bar y, \bar z)$，因 $k < 1$ 必有 $\bar y = \bar z$。最后，由 $T(\bar y) = \bar y$ 反复套用压缩不等式即得 $d(y_n, \bar y) \le k^n d(y_0, \bar y)$。$\blacksquare$

^th-picard

按这四步先自己试着推一遍，卡住了再展开细节：
1. 在 $U$ 内取紧柱体 $K$，定出严格正的速度上界 $M$、Lipschitz 常数 $L$，以及落在 $K$ 内部的安全盒子参数 $\varepsilon, \delta$。
2. 在完备空间 $X = C([t_0 - \delta, t_0 + \delta], \overline B(x_0, \varepsilon))$ 上，用 $\delta < \varepsilon / M$ 验证 $T(X) \subset X$。
3. 用 $\delta < 1 / (2L)$ 验证 $T$ 是 $\frac{1}{2}$-压缩，由不动点定理得到盒内唯一解。
4. 在 $t > t_0$ 与 $t < t_0$ 两侧反证任何解都逃不出 $\overline B(x_0, \varepsilon)$，把唯一性推广到全部解。

> [!note]- 折叠证明：Th 1.3（Cauchy–Lipschitz 局部存在唯一性）
> **第 1 步（选紧柱体 $K$ 与内部安全盒子）**：因为 $U$ 是开集且 $(t_0, x_0) \in U$，可以取 $a > 0$ 与 $r > 0$，使闭柱体
>
> $$
> K := [t_0 - a, t_0 + a] \times \overline B(x_0, r) \subset U.
> $$
>
> $K$ 是 $\mathbb{R}^{1+n}$ 中的有界闭集，因而是紧集；它又是凸集，因而连通。由于 $f$ 在紧集 $K$ 上连续，最大范数有限；为了避免 $f \equiv 0$ 时出现除以零，取严格正的上界
>
> $$
> M := 1 + \max_{(t, x) \in K} \lVert f(t, x)\rVert > 0.
> $$
>
> 按局部 Lipschitz 的定义（[[#^def-1-2|Déf 1.2]]），在连通紧集 $K$ 上存在常数 $L > 0$，使对任意 $(t, x), (t, y) \in K$ 有 $\lVert f(t, x) - f(t, y)\rVert \le L\lVert x - y\rVert$。
>
> 接着任取 $\varepsilon \in (0, r)$（例如 $\varepsilon = r / 2$），再选 $\delta > 0$ 满足
>
> $$
> \delta < \min\left(a,\ \frac{\varepsilon}{M},\ \frac{1}{2L}\right).
> $$
>
> 记闭区间 $I_\delta := [t_0 - \delta, t_0 + \delta]$，那么安全盒子 $C := I_\delta \times \overline B(x_0, \varepsilon)$ 严格含于 $K$ 的内部 $\operatorname{int}(K) = (t_0 - a, t_0 + a) \times B(x_0, r)$（这为后面的推论预留了正的缓冲边距）。
>
> **第 2 步（构造完备空间 $X$ 并验证 $T(X) \subset X$）**：定义函数空间
>
> $$
> X := C\bigl(I_\delta, \overline B(x_0, \varepsilon)\bigr) = \bigl\{u \in C(I_\delta, \mathbb{R}^n) : \forall\, t \in I_\delta,\ \lVert u(t) - x_0\rVert \le \varepsilon\bigr\},
> $$
>
> 赋予由一致收敛范数诱导的度量 $d(u, v) := \lVert u - v\rVert_\infty = \sup_{t \in I_\delta} \lVert u(t) - v(t)\rVert$。
> - $X$ 非空：常值函数 $u(t) \equiv x_0$ 属于 $X$。
> - $X$ 完备：$C(I_\delta, \mathbb{R}^n)$ 关于 $\lVert \cdot\rVert_\infty$ 是完备空间（连续函数列的一致极限仍连续）。若序列 $(u_k) \subset X$ 一致收敛于 $u$，对每个 $t \in I_\delta$ 在 $\lVert u_k(t) - x_0\rVert \le \varepsilon$ 两端取极限即得 $\lVert u(t) - x_0\rVert \le \varepsilon$，故 $X$ 是完备空间的闭子集，从而完备。
>
> 对任意 $u \in X$ 与 $s \in I_\delta$，点 $(s, u(s))$ 落在 $C \subset K \subset U$ 内，且 $s \mapsto f(s, u(s))$ 连续。因此积分算子
>
> $$
> (Tu)(t) := x_0 + \int_{t_0}^{t} f(s, u(s))\,ds \qquad (t \in I_\delta)
> $$
>
> 良好定义，且 $Tu \in C(I_\delta, \mathbb{R}^n)$。利用向量积分不等式 $\left\lVert \int_{t_0}^{t} g(s)\,ds\right\rVert \le \left\lvert \int_{t_0}^{t} \lVert g(s)\rVert\,ds\right\rvert$（同时覆盖 $t \ge t_0$ 与 $t < t_0$ 两种情形），对任意 $t \in I_\delta$ 有
>
> $$
> \lVert (Tu)(t) - x_0\rVert = \left\lVert \int_{t_0}^{t} f(s, u(s))\,ds\right\rVert \le \left\lvert \int_{t_0}^{t} \lVert f(s, u(s))\rVert\,ds\right\rvert \le M\lvert t - t_0\rvert \le M\delta < \varepsilon.
> $$
>
> 于是 $Tu \in X$，即 $T$ 把 $X$ 映入自身。
>
> **第 3 步（验证 $T$ 是 $\frac{1}{2}$-压缩并得盒内唯一解）**：任取 $u, v \in X$ 与 $t \in I_\delta$。因为 $(s, u(s)), (s, v(s)) \in K$，利用 $K$ 上的 Lipschitz 常数 $L$ 估计：
>
> $$
> \begin{aligned}
> \lVert (Tu)(t) - (Tv)(t)\rVert
> &= \left\lVert \int_{t_0}^{t} \bigl(f(s, u(s)) - f(s, v(s))\bigr)\,ds\right\rVert \\
> &\le \left\lvert \int_{t_0}^{t} \lVert f(s, u(s)) - f(s, v(s))\rVert\,ds\right\rvert \\
> &\le \left\lvert \int_{t_0}^{t} L\lVert u(s) - v(s)\rVert\,ds\right\rvert \\
> &\le L\lVert u - v\rVert_\infty \lvert t - t_0\rvert \le L\delta\lVert u - v\rVert_\infty \le \frac{1}{2}\lVert u - v\rVert_\infty.
> \end{aligned}
> $$
>
> 对 $t \in I_\delta$ 取上确界，得到 $\lVert Tu - Tv\rVert_\infty \le \frac{1}{2}\lVert u - v\rVert_\infty$，所以 $T : X \to X$ 是压缩常数为 $\frac{1}{2}$ 的压缩映射。由 [[#^th-picard|Picard 不动点定理]]（完备空间压缩映射有唯一不动点），$T$ 在 $X$ 中存在唯一不动点 $u_*$。结合 [[#^prop-1-1|Prop 1.1]]（积分方程等价），$u_*$ 就是该 Cauchy 问题在 $I_\delta$ 上**取值在 $\overline B(x_0, \varepsilon)$ 内**的唯一解。
>
> **第 4 步（排除逃出盒子的解）**：设 $u : I_\delta \to \mathbb{R}^n$ 是该 Cauchy 问题的**任意**一个解。我们来证一个更强的结论：对所有 $t \in I_\delta$ 都有 $\lVert u(t) - x_0\rVert < \varepsilon$（由此自然有 $u \in X$）。
>
> 先看右侧 $[t_0, t_0 + \delta]$。反设集合 $E_+ := \{t \in [t_0, t_0 + \delta] : \lVert u(t) - x_0\rVert \ge \varepsilon\}$ 非空。由于 $t \mapsto \lVert u(t) - x_0\rVert$ 连续，$E_+$ 是闭区间内的非空闭集（因而紧），故能取到最小值 $t_1 := \min E_+$。因为 $\lVert u(t_0) - x_0\rVert = 0 < \varepsilon$，必有 $t_1 > t_0$；对所有 $s \in [t_0, t_1)$ 有 $\lVert u(s) - x_0\rVert < \varepsilon$，由连续性得 $\lVert u(t_1) - x_0\rVert = \varepsilon$，并且整个闭区间 $[t_0, t_1]$ 上都有 $(s, u(s)) \in C \subset K$。
>
> 由此在 $[t_0, t_1]$ 上 $\lVert u'(s)\rVert = \lVert f(s, u(s))\rVert \le M$。将连续函数 $u'$ 从 $t_0$ 积到 $t_1$，得到
>
> $$
> \varepsilon = \lVert u(t_1) - x_0\rVert = \left\lVert \int_{t_0}^{t_1} u'(s)\,ds\right\rVert \le \int_{t_0}^{t_1} \lVert u'(s)\rVert\,ds \le M(t_1 - t_0) \le M\delta < \varepsilon,
> $$
>
> 矛盾。
>
> 左侧 $[t_0 - \delta, t_0]$ 完全对称：反设 $E_- := \{t \in [t_0 - \delta, t_0] : \lVert u(t) - x_0\rVert \ge \varepsilon\}$ 非空，取其最大值 $t_2 := \max E_- < t_0$，则 $\lVert u(t_2) - x_0\rVert = \varepsilon$ 且 $[t_2, t_0]$ 上 $(s, u(s)) \in C \subset K$，同样推得
>
> $$
> \varepsilon = \lVert u(t_2) - x_0\rVert = \left\lVert \int_{t_2}^{t_0} u'(s)\,ds\right\rVert \le \int_{t_2}^{t_0} M\,ds = M(t_0 - t_2) \le M\delta < \varepsilon,
> $$
>
> 再次矛盾。因此 $u \in X$，从而 $u$ 也是 $T$ 在 $X$ 中的不动点，必有 $u = u_*$。$\blacksquare$

把第 4 步稍微延伸一步，还能顺手得到更小子区间上的唯一性（[[EDO-2026-02-最大解与生命期|下一篇]]粘贴最大解时会用到）：设 $J \subset [t_0 - \delta, t_0 + \delta]$ 是任意包含 $t_0$ 的子区间（不必是闭区间），$u$ 是定义在 $J$ 上的解。任取 $J$ 内含 $t_0$ 的闭子区间 $I'$，把第 4 步用到闭区间 $I'$ 上可知 $u|_{I'}$ 不会逃出 $\overline B(x_0, \varepsilon)$；而 $T$ 在 $C(I', \overline B(x_0, \varepsilon))$ 上仍是 $\frac{1}{2}$-压缩，$u|_{I'}$ 与 $u_*|_{I'}$ 都是它的不动点，故二者在 $I'$ 上相等。由 $I' \subset J$ 的任意性，$u$ 与 $u_*$ 在整个 $J$ 上重合。

> [!tip] 证明里两个容易走错的地方
> - **漏掉第 4 步，或只证 $t > t_0$ 一侧**：不动点定理只保证盒内（空间 $X$ 中）的解唯一，单凭它无法排除中途跑出 $\overline B(x_0, \varepsilon)$ 的解；而且区间 $[t_0 - \delta, t_0 + \delta]$ 往左往右都走，右侧取最小出球时刻 $t_1 = \min E_+$ 后，左侧别忘了对称取最大出球时刻 $t_2 = \max E_-$。
> - **在 $t < t_0$ 时忘给积分外层加绝对值**：在左半区间上 $\int_{t_0}^{t} \lVert g(s)\rVert\,ds \le 0$。如果漏掉外层绝对值，写成 $\lVert Tu - Tv\rVert_\infty \le \sup \int_{t_0}^{t} L\lVert u(s) - v(s)\rVert\,ds$，不等式在 $u, v$ 仅于左侧不同时一般不成立（例如 $f(t, x) = x$）。

以后遇到「证明某 Cauchy 问题存在唯一局部解」的题目，先查两件事：方程是否为正规形式，以及右端 $f$ 是否关于 $x$ 局部 Lipschitz（多数时候直接看 $f \in C^1$，用 [[#^prop-1-2|Prop 1.2]] 就够了）。

---

## 4. 两个直接推论：一致存在时间与解的正则性

顺着局部存在唯一性定理，马上可以追问两件事：一是打开 [[#^th-1-3|Th 1.3]] 的证明，看看初值微调时存在半径 $\delta$ 能不能保持统一；二是回到方程 $u'(t) = f(t, u(t))$ 本身，看看右端 $f$ 更光滑时解会自动获得多高的光滑度。

### 4.1 附近初值共用同一个 $\delta$（Cor 1.4）

如果把初值 $(t_0, x_0)$ 微微挪动一点到 $(t_1, x_1)$，按 [[#^th-1-3|Th 1.3]]（局部存在唯一性）当然能重新找到一个存在半径 $\delta_1$。但当 $(t_1, x_1)$ 靠近 $(t_0, x_0)$ 时，$\delta_1$ 会不会越缩越小、趋于零？[[EDO-2026-02-最大解与生命期|下一篇]]把局部解一步步往外接长时，最怕的就是每走一步存在时间越缩越小，还没走出有界区域就缩成零了。

单看 [[#^th-1-3|Th 1.3]] 的陈述，只知道「存在某个 $\delta$」，还推不出附近初值能共用它。回到上面 [[#3.1 直白讲与定理陈述（Th 1.3）|3.1 节]] 那张安全盒子图：证明里构造的小盒子严格留在紧柱体 $K$ 内部，四周留有紫色边距 $a - \delta > 0$ 和 $r - \varepsilon > 0$。初值挪动不超过这圈边距时，平移后的小盒子仍在 $K$ 内，常数 $M, L$ 与证明里的 $\delta$ 都不必更换。

> [!info] 📐 Cor 1.4（一致存在时间）
> 在 [[#^th-1-3|Th 1.3]] 的条件下，对任意 $(t_0, x_0) \in U$，存在 $(t_0, x_0)$ 在 $U$ 中的邻域 $V$，使得对所有 $(t_1, x_1) \in V$，Cauchy 问题
>
> $$
> \begin{cases}
> x'(t) = f(t, x(t)), \\
> x(t_1) = x_1
> \end{cases}
> $$
>
> 在区间 $[t_1 - \delta, t_1 + \delta]$ 上均存在**唯一**解，且其中的 $\delta > 0$ 可直接取为 [[#^th-1-3|Th 1.3]] 证明中构造的那个 $\delta$，对 $V$ 内所有初值一致。

^cor-1-4

**证明**：沿用 [[#^th-1-3|Th 1.3]] 证明中的紧柱体 $K = [t_0 - a, t_0 + a] \times \overline B(x_0, r) \subset U$，以及常数 $M > 0$、$L > 0$、$\varepsilon \in (0, r)$ 和 $\delta \in \bigl(0, \min(a, \varepsilon / M, 1 / (2L))\bigr)$。取开邻域

$$
V := \bigl(t_0 - (a - \delta),\ t_0 + (a - \delta)\bigr) \times B(x_0,\ r - \varepsilon) \subset U.
$$

任取 $(t_1, x_1) \in V$。对平移后盒子 $[t_1 - \delta, t_1 + \delta] \times \overline B(x_1, \varepsilon)$ 中的任意一点 $(t, x)$，三角不等式给出

$$
\lvert t - t_0\rvert \le \lvert t - t_1\rvert + \lvert t_1 - t_0\rvert < \delta + (a - \delta) = a,
\qquad
\lVert x - x_0\rVert \le \lVert x - x_1\rVert + \lVert x_1 - x_0\rVert < \varepsilon + (r - \varepsilon) = r.
$$

于是 $[t_1 - \delta, t_1 + \delta] \times \overline B(x_1, \varepsilon) \subset \operatorname{int}(K) \subset K$。在这个平移后的盒子里，$K$ 上的速度上界 $M$、Lipschitz 常数 $L$ 与不等式 $\delta < \min(\varepsilon / M, 1 / (2L))$ 全部原封不动成立。把 [[#^th-1-3|Th 1.3]] 证明的第 2–4 步对 $(t_1, x_1)$ 逐字重做一遍，立即得到 $[t_1 - \delta, t_1 + \delta]$ 上的唯一解。$\blacksquare$

### 4.2 解的光滑度提升与 Taylor 展开（Cor 1.5）

微分方程 $u'(t) = f(t, u(t))$ 让解可以自动提升光滑度：把 $u$ 目前已知的光滑度代回右边，就能推高 $u'$ 的光滑度，进而把 $u$ 自身再推高一阶，一直推到至少比 $f$ 高一阶（个别解还可能更光滑）。

> [!info] 📐 Cor 1.5（解的正则性，*régularité des solutions*）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$k \in \mathbb{N}$（含 $k = 0$）。若 $f \in C^k(U, \mathbb{R}^n)$，则方程 $x'(t) = f(t, x(t))$ 的任意解 $u : I \to \mathbb{R}^n$ 均为 $C^{k+1}(I, \mathbb{R}^n)$ 函数。特别地，若 $f \in C^\infty(U, \mathbb{R}^n)$，则 $u \in C^\infty(I, \mathbb{R}^n)$。

^cor-1-5

**证明**：对 $k \in \mathbb{N}$ 做数学归纳。
- 当 $k = 0$ 时，$f$ 连续，解 $u$ 可导故连续，因此 $u'(t) = f(t, u(t))$ 连续，即 $u \in C^1(I, \mathbb{R}^n)$。
- 设对 $k - 1$（$k \ge 1$）成立，现假设 $f \in C^k(U, \mathbb{R}^n)$。特别地 $f \in C^{k-1}(U, \mathbb{R}^n)$，由归纳假设有 $u \in C^k(I, \mathbb{R}^n)$。从而映射 $t \mapsto u'(t) = f(t, u(t))$ 是 $C^k$ 映射 $t \mapsto (t, u(t))$ 与 $f$ 的复合，属于 $C^k(I, \mathbb{R}^n)$，于是 $u \in C^{k+1}(I, \mathbb{R}^n)$。$\blacksquare$

注意这个证明根本用不到唯一性：$k = 0$ 时即使解不唯一，每条解也仍是 $C^1$；而当 $k \ge 1$ 时，[[#^prop-1-2|Prop 1.2]]（$C^1$ 蕴含局部 Lipschitz）已自动保证了局部唯一性。

知道解是 $C^\infty$ 之后，哪怕求不出解的初等表达式，也可以直接对恒等式 $u'(t) = f(t, u(t))$ 逐次求导，算出解在 $t_0$ 处的任意阶 Taylor 展开。

> [!example] 📝 练习 2（用方程逐次求导算 Taylor 展开）
> 求下面 Cauchy 问题的解在 $t = 0$ 处的 Taylor 展开（至少到二阶，并尝试算到三阶）：
>
> $$
> \begin{cases}
> x'(t) = \dfrac{t + 2}{t^2 + x(t)^2}, \\
> x(0) = 1.
> \end{cases}
> $$

^ex-2

> [!success]- 提示与答案
> 先确认正则性再动笔求导。右端含有分式时，把分母乘到左边写成 $u'(t)\bigl(t^2 + u(t)^2\bigr) = t + 2$ 再求导，比反复套商的求导法则省事得多，也更不容易算错。
>
> **第 1 步（确认存在唯一与 $C^\infty$）**：记 $U = \mathbb{R}^2 \setminus \{(0, 0)\}$，$f(t, x) = \dfrac{t + 2}{t^2 + x^2}$ 是 $U$ 上分母不为零的有理函数，故 $f \in C^\infty(U, \mathbb{R})$。由于 $(0, 1) \in U$，由 [[#^prop-1-2|Prop 1.2]]（$C^1$ 蕴含局部 Lipschitz）与 [[#^th-1-3|Th 1.3]]（局部存在唯一性），在 $0$ 附近存在唯一解 $u$；再由 [[#^cor-1-5|Cor 1.5]]（解的正则性），$u$ 在 $0$ 附近为 $C^\infty$，因此各阶 Taylor 展开均有意义。
>
> **第 2 步（逐次求导代入 $t = 0$）**：记 $g(t) := t^2 + u(t)^2$，方程改写为 $u'(t)g(t) = t + 2$。
> - **一阶导数**：已知 $u(0) = 1$，故 $g(0) = 0^2 + u(0)^2 = 1$，直接代入方程得
>   $$u'(0) = \frac{0 + 2}{0^2 + u(0)^2} = \frac{2}{u(0)^2} = 2.$$
> - **二阶导数**：对 $u'g = t + 2$ 求导得 $u''g + u'g' = 1$，其中 $g'(t) = 2t + 2u(t)u'(t)$。代入 $t = 0$，得 $g'(0) = 0 + 2 \cdot 1 \cdot 2 = 4$，于是
>   $$u''(0) \cdot 1 + 2 \cdot 4 = 1 \implies u''(0) = -7.$$
>   （若直接用商的求导法则，$u''(t) = \dfrac{(t^2 + u(t)^2) - (t + 2)(2t + 2u(t)u'(t))}{\bigl(t^2 + u(t)^2\bigr)^2}$，代入 $t = 0$ 同样得 $1 - 2 \cdot 4 = -7$。）
> - **三阶导数**：对 $u''g + u'g' = 1$ 再求导，得 $u'''g + 2u''g' + u'g'' = 0$，其中 $g''(t) = 2 + 2u'(t)^2 + 2u(t)u''(t)$。代入 $t = 0$，有 $g''(0) = 2 + 2 \cdot 2^2 + 2 \cdot 1 \cdot (-7) = -4$，于是
>   $$u'''(0) \cdot 1 + 2(-7)(4) + 2(-4) = 0 \implies u'''(0) = 64.$$
>
> **第 3 步（写出 Taylor 展开）**：别忘除以阶乘 $2!$ 和 $3!$，得到
>
> $$
> u(t) = u(0) + u'(0)t + \frac{u''(0)}{2!}t^2 + \frac{u'''(0)}{3!}t^3 + o(t^3) = 1 + 2t - \frac{7}{2}t^2 + \frac{32}{3}t^3 + o(t^3).
> $$
>
> 截到二阶即为 $u(t) = 1 + 2t - \dfrac{7}{2}t^2 + o(t^2)$。

---

## 5. 放弱假设：Peano 定理与唯一性边界

回到 [[#^th-1-3|Th 1.3]] 的两个核心前提：$f$ 连续，以及 $f$ 关于 $x$ 局部 Lipschitz。前面 [[#^ex-1|练习 1]] 的右端有跳跃，向右就没有解。即使让右端完全不依赖 $x$、Lipschitz 估计自动成立，没有连续性照样会出事：取 $x' = \mathbf{1}_{\{0\}}(t),\ x(0) = 0$，解在 $t \ne 0$ 处导数都是 $0$，由连续性只能恒为零，却又要求 $x'(0) = 1$，所以无解。那如果保留连续性，只拆掉局部 Lipschitz 条件，会发生什么？答案是「存在性还在，唯一性不再有保证」。

> [!info] 📐 Peano 定理（*Théorème de Peano*）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 仅需**连续**。则对任意 $(t_0, x_0) \in U$，存在 $\delta > 0$，使得 Cauchy 问题
>
> $$
> \begin{cases}
> x'(t) = f(t, x(t)), \\
> x(t_0) = x_0
> \end{cases}
> $$
>
> 在 $[t_0 - \delta, t_0 + \delta]$ 上至少存在一个解。

^th-peano

[[#^th-peano|Peano 定理]] 的证明要用到函数空间紧性（Arzelà–Ascoli 定理），这里不展开。它的定位很清晰：仅靠连续性就足以保住局部存在性，局部 Lipschitz 条件负责保证唯一性。去掉它之后，解为什么会从同一点分叉，回到开头提到的第二个方程就能看清。

> [!danger] ✗ 反例：仅连续但不局部 Lipschitz 时，解可以分叉成无穷多条
> 想让解在原点 $x = 0$ 处失去唯一性，最直接的思路是让方程在 $x = 0$ 处有零解，同时在 $x = 0$ 附近的变化率剧烈到让粒子既可以一直停在 $0$，也可以从 $0$ 出发以有限时间爬离 $0$。取幂次小于 $1$ 的连续函数 $f(x) = \sqrt{\lvert x\rvert}$，考察
>
> $$
> \begin{cases}
> x'(t) = \sqrt{\lvert x(t)\rvert}, \\
> x(0) = 0,
> \end{cases}
> \qquad x \in \mathbb{R}.
> $$
>
> $f(x) = \sqrt{\lvert x\rvert}$ 在 $\mathbb{R}$ 上连续，但当 $x \neq 0$ 时 $\dfrac{\lvert f(x) - f(0)\rvert}{\lvert x - 0\rvert} = \dfrac{1}{\sqrt{\lvert x\rvert}} \xrightarrow{x \to 0} +\infty$，所以 $f$ 在 $0$ 附近不满足局部 Lipschitz 条件。
>
> ![[edo2026-peano-nonuniqueness.svg|760]]
>
> 这个初值问题在 $\mathbb{R}$ 上有无穷多条解。除了恒零解 $x_1(t) \equiv 0$ 之外，函数
>
> $$
> x_2(t) = \frac{t\lvert t\rvert}{4}
> $$
>
> 也是解：当 $t > 0$ 时 $x_2(t) = t^2 / 4$，导数 $t / 2 = \sqrt{\lvert x_2(t)\rvert}$；当 $t < 0$ 时 $x_2(t) = -t^2 / 4$，导数 $-t / 2 = \lvert t\rvert / 2 = \sqrt{\lvert x_2(t)\rvert}$；在 $t = 0$ 处差商 $\lvert t\rvert / 4 \to 0$，故 $x_2'(0) = 0 = \sqrt{\lvert 0\rvert}$。
>
> 更进一步，对任意停留时长 $a \ge 0$，把零解和向右平移的半支抛物线拼在一起：
>
> $$
> x^a(t) = \begin{cases}
> 0, & t \le a, \\
> x_2(t - a) = \dfrac{(t - a)^2}{4}, & t > a.
> \end{cases}
> $$
>
> 因为在拼接点 $t = a$ 处左右导数都等于 $0 = \sqrt{\lvert 0\rvert}$，每条 $x^a$ 都是整条实轴上的 $C^1$ 解（对称地，还可以对任意 $b \le 0 \le a$ 在 $[b, a]$ 上停在 $0$，在 $t < b$ 时向下走 $-(t - b)^2 / 4$）。特别地，无论把 $\delta > 0$ 取多小，只要取 $0 \le a < \delta$，这些 $x^a$ 在 $[-\delta, \delta]$ 上就已经互不相同，因此在 $t = 0$ 的任意小邻域上都有无穷多条解。

^ce-sqrt

现在可以把 [[#^th-1-3|Th 1.3]] 的各条前提放在一张表里，逐条看清每一条的用处和缺掉后的后果。

> [!note] 📘 Th 1.3 的前提各管什么
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | 正规形式 $x' = f(t, x)$ | [[#^prop-1-1\|Prop 1.1]] 改写成积分算子 $T$ | 哪怕隐式方程 $C^\infty$ 也可能无解 | $xx' + t = 0,\ x(0) = 0$ |
> | $f$ 在开集 $U$ 上连续 | [[#^prop-1-1\|Prop 1.1]] 积分方程等价；第 1 步在 $K$ 上取有界常数 $M$；第 2 步保证 $Tu$ 连续 | 在初值邻域上可能无解 | $x' = \mathbf{1}_{\{0\}}(t),\ x(0) = 0$（右端与 $x$ 无关，只缺连续性） |
> | $f$ 对 $x$ 局部 Lipschitz | 第 3 步把 $T$ 压成 $\frac{1}{2}$-压缩，得到唯一不动点 | 解仍存在，但可能分叉出无穷多条 | [[#^ce-sqrt\|Peano 反例]]（$x' = \sqrt{\lvert x\rvert}$） |

反例说明少了局部 Lipschitz 条件可能出现多解，但这不代表失去它就一定不唯一：局部 Lipschitz 只是唯一性的**充分条件**。看一道紧贴着 $x' = \sqrt{\lvert x\rvert}$ 的方程，就能把不同初值的分界和「穿过坏点仍唯一」同时看清。

> [!example] 📝 练习 3（$x' = \sqrt[3]{x}$ 的存在性与唯一性讨论）
> 讨论下面 Cauchy 问题对所有初值 $x_0 \in \mathbb{R}$ 的存在性与唯一性：
>
> $$
> \begin{cases}
> x'(t) = \sqrt[3]{x(t)}, \\
> x(0) = x_0.
> \end{cases}
> $$

^ex-3

> [!success]- 提示与答案
> **答案速览**：对任意初值 $x_0 \in \mathbb{R}$，解都在整条实轴 $\mathbb{R}$ 上存在；当 $x_0 \neq 0$ 时解在 $\mathbb{R}$ 上唯一，当 $x_0 = 0$ 时则有无穷多条解。画面上，$(x^2)' = 2\lvert x\rvert^{4/3} \ge 0$ 说明 $\lvert x(t)\rvert$ 随时间单调不减：从非零初值 $x_0$ 往左回推，一旦落到 $0$ 就只能一直留在 $0$，整条轨线唯一确定；从 $x_0 = 0$ 出发则可以在 $0$ 处停留任意久 $a \ge 0$ 再向正或负方向离开，于是分叉出无穷多条解。
>
> **第 1 步（常规判别与单调性）**：右端 $f(x) = x^{1/3}$ 在 $\mathbb{R}$ 上连续，由 [[#^th-peano|Peano 定理]]（连续保证存在）对任意 $x_0 \in \mathbb{R}$ 均有局部解（下面会直接写出定义在全实轴 $\mathbb{R}$ 上的解）。
> - 在 $\mathbb{R} \setminus \{0\}$ 上，$f'(x) = \frac{1}{3}\lvert x\rvert^{-2/3}$ 连续，故 $f \in C^1(\mathbb{R} \setminus \{0\})$。由 [[#^prop-1-2|Prop 1.2]] 与 [[#^th-1-3|Th 1.3]]，当 $x_0 \neq 0$ 时解局部存在且唯一。
> - 在 $x = 0$ 附近，$\dfrac{\lvert f(x) - f(0)\rvert}{\lvert x\rvert} = \lvert x\rvert^{-2/3} \to +\infty$，不满足局部 Lipschitz 条件，不能直接套用 [[#^th-1-3|Th 1.3]]。
>
> 接着看一个决定全局行为的事实：对任意区间 $I$ 上的任意解 $x : I \to \mathbb{R}$，
>
> $$
> \frac{d}{dt}\bigl(x(t)^2\bigr) = 2x(t)x'(t) = 2x(t)\sqrt[3]{x(t)} = 2\lvert x(t)\rvert^{4/3} \ge 0.
> $$
>
> 因此 $t \mapsto \lvert x(t)\rvert$ 单调不减：只要在某时刻 $x(t_1) = 0$，对所有更早的 $t \le t_1$ 必有 $x(t) = 0$；反之只要 $x(t_1) \neq 0$，对所有更晚的 $t \ge t_1$ 解都无法回到 $0$，且由连续性保持同号。
>
> **第 2 步（情形 $x_0 \neq 0$：在整个 $\mathbb{R}$ 上唯一）**：因 $f$ 是奇函数，若 $x$ 是解则 $-x$ 也是解，不妨先设 $x_0 > 0$。
>
> 设 $x : I \to \mathbb{R}$ 是含 $0$ 区间 $I$ 上的任意解，记 $c := \inf\{s \in I \cap (-\infty, 0] : x > 0 \text{ 于 } (s, 0]\}$。由单调性，$x$ 在 $(c, +\infty) \cap I$ 上恒为正；在正值区间上，
>
> $$
> \frac{d}{dt}\left(\frac{3}{2}x(t)^{2/3}\right) = x(t)^{-1/3}x'(t) = 1,
> $$
>
> 从 $0$ 积分到 $t$ 即得 $\frac{3}{2}x(t)^{2/3} = \frac{3}{2}x_0^{2/3} + t$，即 $x(t) = \bigl(x_0^{2/3} + \frac{2}{3}t\bigr)^{3/2}$。记该式归零的时刻为 $t^* := -\frac{3}{2}x_0^{2/3} < 0$；若 $c < 0$，因 $(c, 0]$ 上 $x(t) > 0$，令 $t \to c^+$ 得 $c \ge t^*$（若 $c = 0$，显然也有 $c = 0 > t^*$）。
> - 若 $c > \inf I$（故 $c \in I$），必有 $x(c) = 0$（否则 $x(c) > 0$，由连续性可往 $c$ 左侧再延展一小段仍保正，与 $c$ 是下确界矛盾）；令 $t \to c^+$ 得 $c = t^*$。再由 $\lvert x\rvert$ 单调不减，所有 $t \in I \cap (-\infty, t^*]$ 处必有 $x(t) = 0$。
> - 若 $c = \inf I$，由 $c \ge t^*$ 知对所有 $t \in I$ 都有 $t \ge c \ge t^*$；上述显式公式在 $(c, +\infty) \cap I$ 上成立（若左端点 $c \in I$，当 $c = 0$ 时由初值直接成立，当 $c < 0$ 时由连续性令 $t \to c^+$ 亦成立），因而在整个 $I$ 上成立。
>
> 反向验证易见：在 $t = t^*$ 处该分段函数左右导数皆为 $0 = \sqrt[3]{0}$。结合奇偶性，对任意 $x_0 \neq 0$，方程在 $\mathbb{R}$ 上存在**唯一**解（在任意含 $0$ 的非退化子区间上也唯一）：
>
> $$
> x(t) = \operatorname{sgn}(x_0)\left(\max\left\{\lvert x_0\rvert^{2/3} + \frac{2}{3}t,\ 0\right\}\right)^{3/2}, \qquad t \in \mathbb{R}.
> $$
>
> **第 3 步（情形 $x_0 = 0$：存在无穷多解）**：设 $x : \mathbb{R} \to \mathbb{R}$ 是满足 $x(0) = 0$ 的任意解。由 $\lvert x\rvert$ 单调不减，对所有 $t \le 0$ 必有 $x(t) = 0$。记 $a := \sup\{t \ge 0 : x \equiv 0 \text{ 于 } [0, t]\}$。
> - 若 $a = +\infty$，则 $x \equiv 0$。
> - 若 $a < +\infty$，则 $a \ge 0$，$x(a) = 0$，且对所有 $t > a$ 必有 $x(t) \neq 0$（否则单调性会迫使 $x$ 在 $[0, t]$ 上恒为零，与 $a$ 是上确界矛盾）。由连续性，$x$ 在 $(a, +\infty)$ 上保持恒正或恒负；结合奇偶性可知在 $(a, +\infty)$ 上恒有 $\bigl(\frac{3}{2}\lvert x(t)\rvert^{2/3}\bigr)' = 1$，在 $[a + \varepsilon, t]$ 上积分并令 $\varepsilon \to 0^+$（利用 $x(a) = 0$），得全部非零解族：
>
> $$
> x_{a, \pm}(t) = \begin{cases}
> 0, & t \le a, \\
> \pm\left(\dfrac{2}{3}(t - a)\right)^{3/2}, & t > a,
> \end{cases}
> \qquad (a \ge 0).
> $$
>
> 直接验证可知 $x \equiv 0$ 与所有 $x_{a, \pm}$ 在 $t = a$ 处左右导数均为 $0$，全部是 $\mathbb{R}$ 上的解（在 $0$ 的任意邻域上亦有无穷多解）。
>
> **小结**：对所有 $x_0 \in \mathbb{R}$ 解均全局存在；在 $\mathbb{R}$ 上（或 $0$ 的任意邻域上）解唯一，当且仅当 $x_0 \neq 0$。特别留意，$x_0 \neq 0$ 时全局解在 $t = t^*$ 处经过了非 Lipschitz 点 $x = 0$，却依然全局唯一：局部 Lipschitz 只是唯一性的充分条件。

---

## 6. Picard 逐次逼近：把不动点算出来

[[#^th-1-3|Th 1.3]] 不只说明解在 $[t_0 - \delta, t_0 + \delta]$ 上存在唯一，还直接给出了把解算出来的方法。回顾 [[#^th-picard|Picard 不动点定理]]（完备空间压缩映射有唯一不动点）：只要在空间 $X$ 里随便选一个起点 $y_0$，反复作用压缩映射 $y_n = T^n(y_0)$，就能沿着几何级数 $d(y_n, \bar y) \le k^n d(y_0, \bar y)$ 逼近唯一不动点 $\bar y$。

把这套迭代搬回安全盒子空间 $X = C\bigl([t_0 - \delta, t_0 + \delta], \overline B(x_0, \varepsilon)\bigr)$，最现成的起点就是常值函数 $u_0(t) \equiv x_0$。把积分算子 $T$ 反复套在它身上，就得到**逐次逼近法**（*itérations successives*），又称 **Picard 迭代**。

> [!info] 📐 Prop 1.6（Picard 逐次逼近）
> 在 [[#^th-1-3|Th 1.3]] 的条件下，取其证明中构造的安全盒子参数 $\delta > 0$ 与 $\varepsilon > 0$，在 $I_\delta = [t_0 - \delta, t_0 + \delta]$ 上递推定义函数列
>
> $$
> u_0(t) = x_0, \qquad u_{n+1}(t) = x_0 + \int_{t_0}^{t} f\bigl(s, u_n(s)\bigr)\,ds \qquad (n \ge 0).
> $$
>
> 则每一项 $u_n$ 均有定义且取值留在 $\overline B(x_0, \varepsilon)$ 内，并且序列 $(u_n)$ 在 $I_\delta$ 上一致收敛于 Cauchy 问题的唯一解 $u$，同时满足误差估计
>
> $$
> \lVert u_n - u\rVert_\infty \le 2^{-n}\lVert u_0 - u\rVert_\infty \le 2^{-n}\varepsilon.
> $$

^prop-1-6

**证明**：在 [[#^th-1-3|Th 1.3]] 的证明中已经确认，常值函数 $u_0 \equiv x_0$ 属于完备空间 $X = C(I_\delta, \overline B(x_0, \varepsilon))$，且积分算子 $T$ 满足 $T(X) \subset X$ 并在 $X$ 上是 $\frac{1}{2}$-压缩。由数学归纳法，每一项 $u_n = T^n(u_0)$ 均留在 $X$ 内，故 $(s, u_n(s)) \in K \subset U$，积分步步有定义。

设 $u \in X$ 为 $T$ 的唯一不动点（即 Cauchy 问题的唯一解）。因为 $u \in X$，初始误差满足 $\lVert u_0 - u\rVert_\infty = \sup_{t \in I_\delta} \lVert x_0 - u(t)\rVert \le \varepsilon$。直接套用 [[#^th-picard|Picard 不动点定理]] 中的几何收敛界（取 $k = \frac{1}{2}$），立得

$$
\lVert u_n - u\rVert_\infty \le 2^{-n}\lVert u_0 - u\rVert_\infty \le 2^{-n}\varepsilon \xrightarrow{n \to \infty} 0,
$$

这正是 $(u_n)$ 在 $I_\delta$ 上一致收敛到 $u$。$\blacksquare$

回到开头第一个方程 $x'(t) = x(t),\ x(0) = 1$，走一遍迭代就能看到曲线怎样一层层贴近真解。从 $u_0(t) = 1$ 出发，依次算得

$$
u_1(t) = 1 + \int_{0}^{t} 1\,ds = 1 + t, \qquad u_2(t) = 1 + \int_{0}^{t} (1 + s)\,ds = 1 + t + \frac{t^2}{2}, \qquad u_3(t) = 1 + t + \frac{t^2}{2} + \frac{t^3}{6},
$$

一般地 $u_n(t) = \sum_{j=0}^{n} \dfrac{t^j}{j!}$，正是 $e^t$ 的前 $n$ 阶部分和。[[#^prop-1-6|Prop 1.6]] 的选参给出 $\delta < 1/2$（本题 $L = 1$）；本题 $T$ 在整个 $C([-\delta, \delta], \mathbb{R})$ 上的压缩常数就是 $\delta$，所以单靠压缩映射最多保证 $\delta < 1$ 的 $[-\delta, \delta]$ 上一致收敛；但由部分和表达式（或归纳得 $\lvert u_{n+1}(t) - u_n(t)\rvert \le \lvert t\rvert^{n+1} / (n+1)!$）可知，它在任意有界区间 $[-R, R]$ 上都一致收敛到 $e^t$（下图画在 $[-1, 1]$ 上）。

![[edo2026-picard-iterations.svg|760]]

拖动区间半径 $R$ 和迭代次数 $n$，看 $[-R,R]$ 上的最大误差：$R$ 超过 $1$ 以后仍然能压到任意小，只是需要更大的 $n$。

```widget
src: Attachments/widgets/edo2026-picard-growth.html
static: Attachments/edo2026-picard-growth.svg
title: Picard 迭代：区间越宽，需要越多步
```

---

## 7. 本篇自测

先自己判断正误并想清反例或理由，再展开核对。

> [!example] ✍️ 自测 1（先判断，再展开答案）
> 考虑 Cauchy 问题 $x'(t) = \sqrt{\lvert t\rvert}\,x(t),\ x(0) = 1$。右端函数在 $t = 0$ 处对时间 $t$ 不可导（$f \notin C^1(\mathbb{R}^2)$），因此不能用 [[#^th-1-3|Th 1.3]] 判定它存在唯一局部解。这个说法对吗？

> [!success]- 答案
> **不对。** [[#^th-1-3|Th 1.3]] 只要求 $f$ 在开集 $U$ 上连续，且关于**第二变量 $x$** 局部 Lipschitz，并不要求 $f$ 对时间 $t$ 可导。
>
> 这里 $f(t, x) = \sqrt{\lvert t\rvert}\,x$ 在 $\mathbb{R}^2$ 上连续；对任意非空紧集 $K \subset \mathbb{R}^2$，令 $L(K) = 1 + \max_{(t, z) \in K} \sqrt{\lvert t\rvert} > 0$，就有
>
> $$
> \lvert f(t, x) - f(t, y)\rvert = \sqrt{\lvert t\rvert}\,\lvert x - y\rvert \le L(K)\lvert x - y\rvert \qquad \bigl((t, x), (t, y) \in K\bigr).
> $$
>
> （从 [[#^prop-1-2|Prop 1.2]] 的证明也能直接看出：只需 $f$ 与 $D_x f$ 在 $U$ 上连续即可，这里 $\partial_x f(t, x) = \sqrt{\lvert t\rvert}$ 在 $\mathbb{R}^2$ 上连续，满足要求。）因此 [[#^th-1-3|Th 1.3]] 适用，该初值问题存在唯一局部解；实际上 $u(t) = \exp\bigl(\frac{2}{3}\operatorname{sgn}(t)\lvert t\rvert^{3/2}\bigr)$ 是它在 $\mathbb{R}$ 上的唯一解，为 $C^1$ 函数（仅在 $t = 0$ 处不再 $C^2$）。对比 [[#^ce-sqrt|Peano 反例]]（$x' = \sqrt{\lvert x\rvert},\ x(0) = 0$）：当不可微的根号落在空间变量 $x$ 且初值位于 $x = 0$ 时，才破坏局部 Lipschitz 条件、使 [[#^th-1-3|Th 1.3]] 失效。

> [!example] ✍️ 自测 2（先判断，再展开答案）
> 在 [[#^th-1-3|Th 1.3]] 的证明中，一旦证完积分算子 $T$ 在完备空间 $X = C([t_0 - \delta, t_0 + \delta], \overline B(x_0, \varepsilon))$ 上有唯一不动点，就已经证完「Cauchy 问题在 $[t_0 - \delta, t_0 + \delta]$ 上解唯一」。这个说法对吗？

> [!success]- 答案
> **不对。** [[#^th-picard|Picard 不动点定理]] 只能保证在空间 $X$ 内部没有第二个不动点，也就是只能排除「始终留在 $\overline B(x_0, \varepsilon)$ 内的其他解」。
>
> 要得到对 $[t_0 - \delta, t_0 + \delta]$ 上**所有**解的唯一性，还差一步，本证明用第 4 步补上：借助 $\delta < \varepsilon / M$ 在 $t > t_0$ 与 $t < t_0$ 两侧分别反证，说明任何解都不可能在到达 $t_0 \pm \delta$ 之前离开 $\overline B(x_0, \varepsilon)$，因此所有解都必然落在 $X$ 内，这才完成了唯一性证明。

> [!example] ✍️ 自测 3（先判断，再展开答案）
> 若方程 $x' = f(t, x)$ 的右端 $f$ 在开集 $U$ 上连续，但在 $U$ 上不满足局部 Lipschitz 条件，那么初值在 $U$ 内的 Cauchy 问题要么无解，要么一定有不止一条解。这个说法对吗？

> [!success]- 答案
> **不对。** 这句话错在两处：一方面，由 [[#^th-peano|Peano 定理]]（连续即可保证存在），只要 $f$ 连续，局部解一定存在，不会无解；另一方面，局部 Lipschitz 只是唯一性的**充分条件**，失去它并不必然导致多解。
>
> **两个反例**：
> - 在 [[#^ex-3|练习 3]] 的 $x' = \sqrt[3]{x}$ 中，取 $U = \mathbb{R} \times \mathbb{R}$，$f$ 连续但在 $x = 0$ 处不局部 Lipschitz（因而在 $U$ 上不满足局部 Lipschitz 条件）。只要取初值 $x_0 \neq 0$，全局解在时刻 $t^* = -\frac{3}{2}\lvert x_0\rvert^{2/3}$ 经过了非 Lipschitz 点 $x = 0$，但整个 $\mathbb{R}$ 上的解依然唯一。
> - 即使**初值点本身**就落在非 Lipschitz 点上，解仍可能唯一。取 $f(x) = x\ln\lvert x\rvert$（$x \neq 0$），$f(0) = 0$，考察 $x' = f(x),\ x(0) = 0$。它在 $0$ 处连续，但 $\lvert f(x) - f(0)\rvert / \lvert x\rvert = \lvert\ln\lvert x\rvert\rvert \to +\infty$，不满足局部 Lipschitz 条件。然而在每个含 $0$ 的非退化区间上，它都只有一个解 $u \equiv 0$：反设存在不全为零的解 $u : I \to \mathbb{R}$，取某点 $t_1 \in I$ 使 $u(t_1) \neq 0$（由 $u(0) = 0$ 知 $t_1 \neq 0$）。若 $t_1 > 0$，取闭区间 $[0, t_1]$ 上零点集的最大值 $t_* := \max\{s \in [0, t_1] : u(s) = 0\} < t_1$，则 $u(t_*) = 0$ 且在 $(t_*, t_1]$ 上 $u(t) \neq 0$（若 $t_1 < 0$，对称地取 $[t_1, 0]$ 上零点集的最小值 $t_* > t_1$，在 $[t_1, t_*)$ 上 $u(t) \neq 0$）。由奇偶性与连续性，不妨设该非零区间上 $u(t) > 0$，记 $v(t) = \ln u(t)$，有
>   $$\frac{d}{dt}\bigl(e^{-t}v(t)\bigr) = e^{-t}\left(\frac{u'(t)}{u(t)} - \ln u(t)\right) = 0 \implies \ln u(t) = Ce^t.$$
>   令 $t \to t_*$，左边 $\ln u(t) \to -\infty$，右边却趋于有限数 $Ce^{t_*}$，矛盾。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
