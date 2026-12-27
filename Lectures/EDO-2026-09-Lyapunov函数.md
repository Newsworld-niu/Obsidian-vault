---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[常微分方程（Barilari 2026）]]"
order: 9
chapter: "Chapitre 4 (3/3)"
topics:
  - "[[ODE]]"
status: learning
created: 2026-12-25
updated: 2026-12-26
last_reviewed:
---

# EDO-2026-09 Lyapunov 函数

> [!info] 本篇定位
> - **系列导航**：[[EDO-2026-01-Cauchy问题与局部存在唯一性|第 1 篇：Cauchy 问题与局部存在唯一性]] ｜ [[EDO-2026-02-最大解与生命期|第 2 篇：最大解与生命期]] ｜ [[EDO-2026-03-对初值与参数的连续性|第 3 篇：对初值与参数的连续性]] ｜ [[EDO-2026-04-非自治线性方程与预解矩阵|第 4 篇：非自治线性方程与预解矩阵]] ｜ [[EDO-2026-05-矩阵指数及其计算|第 5 篇：矩阵指数及其计算]] ｜ [[EDO-2026-06-线性系统解的形式与渐近行为|第 6 篇：线性系统解的形式与渐近行为]] ｜ [[EDO-2026-07-流与线性化|第 7 篇：流与线性化]] ｜ [[EDO-2026-08-平衡点稳定性与线性化判别|← 第 8 篇：平衡点稳定性与线性化判别]] ｜ **第 9 篇（本文，完结）**
> - **课程页**：[[常微分方程（Barilari 2026）]]
> - **前置**：[[EDO-2026-02-最大解与生命期#^cor-1-12|第 2 篇 Cor 1.12]]（留在紧集推延拓）、[[EDO-2026-06-线性系统解的形式与渐近行为#^th-3-9|第 6 篇 Th 3.9]]（稳定子空间指数估计）、[[EDO-2026-07-流与线性化#^prop-compact-pos-inv|第 7 篇紧正不变集正向全局存在]]、[[EDO-2026-08-平衡点稳定性与线性化判别#^def-4-7|第 8 篇 Déf 4.7–4.8]]（稳定与渐近稳定）与 [[EDO-2026-08-平衡点稳定性与线性化判别#^lem-adapted-ip|适配内积引理]]

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 写出 Lyapunov 稳定定理（Th 4.11）的前提和结论。 → [[#2.1 Lyapunov 稳定与渐近稳定定理（Th 4.11）]]
> 2. 写出 LaSalle 不变原理（Th 4.12）的前提和结论。 → [[#3.1 LaSalle 不变原理与证明（Th 4.12）]]
> 3. 写出 Hurwitz 矩阵的等价刻画定理（Th 4.13）的三个条件。 → [[#5.1 Hurwitz 矩阵与线性 Lyapunov 方程（Th 4.13）]]

---

先看三个具体的二维自治系统，它们各自把 [[EDO-2026-08-平衡点稳定性与线性化判别|第 8 篇]] 线性化判别留下的空缺摆在面前：
- **无阻尼单摆**：$x' = y,\ y' = -\sin x$。原点处雅可比矩阵为 $\begin{pmatrix}0 & 1 \\ -1 & 0\end{pmatrix}$，特征值 $\pm i$ 实部全为零，线性化判不出它稳不稳定；可系统的机械能 $L(x, y) = \frac{1}{2}y^2 + 1 - \cos x$ 沿任何解都满足 $\frac{d}{dt}L = y(-\sin x) + (\sin x)y \equiv 0$。
- **三次阻尼旋转系统**：$x' = -y - x^3,\ y' = x - y^3$。原点处线性化特征值同样是 $\pm i$，但取到原点距离平方的一半 $L(x, y) = \frac{1}{2}(x^2 + y^2)$，立刻算出沿解有 $\frac{d}{dt}L = -x^4 - y^4 < 0$（$(x, y) \neq (0, 0)$），每一条非零解都在不断往里掉。
- **有阻尼单摆**：$x' = y,\ y' = -\sin x - y$。[[EDO-2026-08-平衡点稳定性与线性化判别#^ex-damped-pendulum|第 8 篇例题]] 用线性化已经知道 $(0, 0)$ 局部渐近稳定，但线性化没告诉我们吸引域有多大；拿上面的机械能一算，沿解导数 $\frac{d}{dt}L = -y^2 \le 0$，在整条横轴 $y = 0$ 上都是零，算不上除原点外处处严格为负。

这三个例子自然引出本篇要回答的三个问题：特征值实部为零时怎么判稳？不必解方程，能不能直接圈出吸引域的明确范围？能量导数只是 $\le 0$ 而不是严格 $< 0$ 时，怎么照样推出收敛？

答案都围绕同一种思想——构造一个广义的「能量高度」**Lyapunov 函数**，不需要显式求流，先凭它在平衡点附近的大小和沿解的单调性判断稳定性；要进一步说清解最后去哪里，再加上严格下降、紧性这类条件。

---

## 1. 从梯度场到 Lyapunov 函数

全篇沿用 [[EDO-2026-07-流与线性化|第 7 篇]] 与 [[EDO-2026-08-平衡点稳定性与线性化判别|第 8 篇]] 的记号：$\Omega \subset \mathbb{R}^n$ 是非空开集，$f \in C^1(\Omega, \mathbb{R}^n)$，考察自治微分方程

$$
x'(t) = f(x(t)).
$$

记 $f$ 的流为 $\phi_t(x) = \phi(t, x)$（见 [[EDO-2026-07-流与线性化#^def-4-1|第 7 篇 Déf 4.1]]），过初值 $x \in \Omega$ 的最大存在区间记为 $I_x = \,]t_-(x), t_+(x)[\,$。未加下标时，$\lVert \cdot\rVert$ 与 $\langle \cdot, \cdot \rangle$ 分别表示 $\mathbb{R}^n$ 上的标准欧氏范数与标准内积，对矩阵则表示对应的诱导算子范数。

### 1.1 梯度场的启示：沿解下降的能量高度

要想看清「不解方程也能跟踪能量」最原始的样子，先看一类几何最直白的向量场——**梯度场**（*champ de gradient*）。

设势能函数 $V : \Omega \to \mathbb{R}$ 是 $C^2$ 函数，其梯度 $\nabla V(x) = \bigl(\frac{\partial V}{\partial x_1}(x), \dots, \frac{\partial V}{\partial x_n}(x)\bigr)^T$ 是满足 $DV(x)\cdot v = \langle \nabla V(x), v\rangle$（$\forall\, v \in \mathbb{R}^n$）的唯一向量。考察负梯度方程

$$
x'(t) = f(x(t)) := -\nabla V(x(t)).
$$

因为 $V \in C^2(\Omega, \mathbb{R})$，所以 $f = -\nabla V \in C^1(\Omega, \mathbb{R}^n)$，局部存在唯一性成立。该方程的平衡点恰为 $V$ 的临界点，即满足 $\nabla V(x_0) = 0$ 的点。

沿任意解 $x(t)$ 对势能 $V(x(t))$ 求时间导数，由链式法则立得

$$
\frac{d}{dt}\bigl[V(x(t))\bigr] = DV(x(t))\cdot x'(t) = \langle \nabla V(x(t)),\ -\nabla V(x(t))\rangle = -\lVert\nabla V(x(t))\rVert^2 \le 0.
$$

只要 $x(t)$ 不是常值平衡解，由解的唯一性（[[EDO-2026-01-Cauchy问题与局部存在唯一性#^th-1-3|第 1 篇 Th 1.3]]），轨线不可能在任何时刻碰到临界点，从而 $-\lVert\nabla V(x(t))\rVert^2$ 处处严格小于 $0$，势能 $V(x(t))$ 沿这条解严格下降。几何上，解曲线就像滚下山坡的小球，每时每刻都在往势能更低的地方滑。

由此立刻产生一个想法：如果 $x_0$ 是山谷底部（$V$ 的严格局部极小点），把小球放在谷底附近，它势能越走越低，应该滚不出山谷；如果 $x_0$ 是山顶或鞍点，它多半会滚走。不过「多半」还不是严格定理——临界点不孤立时，山顶周围可能排满小平台把球挡住，完整的判别与反例留到 4.1 节用一般理论一次收齐。

### 1.2 Lyapunov 函数的定义与微分判别（Déf 4.10）

梯度场里的势能减掉谷底高度 $V(x) - V(x_0)$ 后，只用到两条与具体方程无关的性质：在平衡点处严格取最小值 $0$，且沿解单调不增。把这两条抽出来放到一般自治方程 $x' = f(x)$ 上，就得到 Lyapunov 函数的定义。

> [!note] 📘 Déf 4.10（Lyapunov 函数，*fonction de Lyapunov*）
> 设 $x_0 \in \Omega$ 是自治方程 $x' = f(x)$ 的平衡点，$U \subset \Omega$ 是 $x_0$ 的一个**开邻域**，$L : U \to \mathbb{R}$ 是连续函数。如果 $L$ 满足以下两条，则称 $L$ 是方程在 $x_0$ 处的**局部 Lyapunov 函数**：
> - **(a)（严格极小，又称在 $x_0$ 处正定）**：$L(x_0) = 0$，且对一切 $x \in U \setminus \{x_0\}$ 有 $L(x) > 0$；
> - **(b)（沿解不增）**：对任意 $x \in U$ 与任意区间 $[0, T] \subset I_x \cap [0, +\infty[$，只要对一切 $s \in [0, T]$ 都有 $\phi_s(x) \in U$，函数 $t \mapsto L(\phi_t(x))$ 在 $[0, T]$ 上单调不增。
>
> 如果进一步满足：
> - **(c)（沿解严格递减）**：对任意 $x \in U \setminus \{x_0\}$ 与上述任意 $[0, T]$，函数 $t \mapsto L(\phi_t(x))$ 在 $[0, T]$ 上严格递减，
>
> 则称 $L$ 是方程在 $x_0$ 处的**局部严格 Lyapunov 函数**（*fonction de Lyapunov locale stricte*）。
>
> 当开邻域 $U$ 取为整个状态空间 $\Omega$ 时，把上述名称中的「局部」替换为**全局**（*globale*）。

^def-4-10

留意单调性条件里为什么要显式加上「轨线仍留在 $U$ 内且 $t \ge 0$」这一时间限定：$L$ 只定义在 $U$ 上，解一旦走出 $U$，$L(\phi_t(x))$ 就失去意义；而且负时间方向上 $L$ 可能反而增大。

另外，[[#^def-4-10|Déf 4.10]] 只要求 $L$ 连续，并不要求可微。但实际做题时几乎总选 $C^1$ 函数，因为那样不用解出流 $\phi_t(x)$，直接算梯度 $\nabla L$ 与向量场 $f$ 的内积就能检验单调性。对 $L \in C^1(U, \mathbb{R})$，常把 $L$ 沿向量场 $f$ 的方向导数（即沿解对时间求导所得的状态函数）简记为

$$
\dot{L}(x) := DL(x)\cdot f(x) = \langle \nabla L(x), f(x)\rangle, \qquad x \in U.
$$

由此写出对应的两条微分条件：

$$
\text{(b)'}\quad \dot{L}(x) = \langle \nabla L(x), f(x)\rangle \le 0, \quad \forall\, x \in U; \qquad
\text{(c)'}\quad \dot{L}(x) = \langle \nabla L(x), f(x)\rangle < 0, \quad \forall\, x \in U \setminus \{x_0\}.
$$

这里有一处细微但重要的区别，不能把两条微分条件一概说成「比原定义更强」：
- **非严格情形：$\dot{L} \le 0$ 与「沿解不增」完全等价**。若在 $U$ 上处处有 $\langle \nabla L, f\rangle \le 0$，沿任意留在 $U$ 中的解段 $[0, T]$ 求导得 $\frac{d}{dt}L(\phi_t(x)) = \langle \nabla L(\phi_t(x)), f(\phi_t(x))\rangle \le 0$，立即推出 $L(\phi_t(x))$ 在 $[0, T]$ 上不增。反过来，若 $L$ 沿解不增，任取 $x \in U$，因为 $U$ 是开集且 $\phi_t(x)$ 连续，存在 $\eta > 0$ 使 $\phi_t(x) \in U$ 对所有 $t \in [0, \eta]$ 成立；函数 $t \mapsto L(\phi_t(x))$ 在 $[0, \eta]$ 上不增，在 $t = 0$ 取右导数即得 $\langle \nabla L(x), f(x)\rangle \le 0$。
- **严格情形：$\dot{L} < 0$（$x \neq x_0$）严格强于「沿解严格递减」**。只要在 $U \setminus \{x_0\}$ 上处处有 $\dot{L} < 0$，解段上 $L(\phi_t(x))$ 必然严格递减（注意由唯一性，非平衡解不会在有限时刻触及 $x_0$）。但反过来不成立：篇首的有阻尼单摆配机械能 $L = \frac{1}{2}y^2 + 1 - \cos x$ 在 $U = \,]-\pi, \pi[ \times \mathbb{R}$ 上满足 $\dot{L} = -y^2$，在整条横轴 $y = 0$ 上导数为 $0$（不满足处处严格负）；然而在 $0 < \lvert x\rvert < \pi$ 且 $y = 0$ 处有 $y' = -\sin x \neq 0$，非常值解只在孤立时刻穿过 $y = 0$，因此 $t \mapsto L(\phi_t(x))$ 在任何非退化时间区间上依然严格递减。

最后提醒一句：[[#^def-4-10|Déf 4.10]] 只提供了判稳的工具，**一时找不到 Lyapunov 函数并不说明平衡点不稳定**。

---

## 2. Lyapunov 稳定定理与吸引域估计

有了定义，接下来围绕三个核心问题展开：Lyapunov 函数为什么能分别推出稳定、局部渐近稳定和全局渐近稳定？推全局渐近稳定时为什么还少不了一条紧性条件？在局部情形下，又怎样用它圈出吸引域的显式范围？

### 2.1 Lyapunov 稳定与渐近稳定定理（Th 4.11）

先把几何画面看明白。对一个定义在平衡点 $x_0$ 开邻域 $U$ 上的连续 Lyapunov 函数 $L$，想象 $L$ 的图像像一只碗，碗底在 $x_0$，水平集就是碗壁上的一圈圈等高圈。

> [!tip] 💡 直白讲：碗的等高圈与球面上的防逃逸围墙
> 设 $L : U \to \mathbb{R}$ 连续、在 $x_0$ 处严格取极小 $0$ 且沿留在 $U$ 内的解不增。
>
> ![[edo2026-lyapunov-contours.svg|920]]
>
> 先看左格（热身系统 $x' = -y - x^3,\ y' = x - y^3$ 配 $L = \frac{1}{2}(x^2 + y^2)$，除原点外处处有 $\frac{d}{dt}L = -x^4 - y^4 < 0$）：
> - 想把轨线关在给定小球 $B(x_0, \varepsilon)$ 里（连同闭球 $\overline{B}(x_0, \varepsilon)$ 落在 $U$ 内），就在红色虚线球面 $S_\varepsilon$ 上找出 $L$ 的最小高度 $\alpha > 0$。把初值放进绿色虚线小球 $B(x_0, \delta)$（内部每点高度都严格低于 $\alpha$）后，沿解高度只能下降或不变，轨线永远爬不到高度 $\alpha$，也就永远碰不到红球面——这就是**稳定**。
> - 当 $L$ 还沿解严格下降时，从绿球出发的轨线每次穿过灰色等高圈都从外往里走，在有限球内停不下来，只能收向唯一的碗底 $x_0$——这就是**局部渐近稳定**。
>
> 再看右格（无阻尼单摆 $x' = y,\ y' = -\sin x$ 配能量 $L = \frac{1}{2}y^2 + 1 - \cos x$，处处 $\frac{d}{dt}L \equiv 0$）：高度只是不增而不下降时，防逃逸围墙依然有效（原点稳定），但轨线可以顺时针贴着一条闭合等高圈永远绕行，既不逃出去，也不靠近原点。

上面左格用的是圆对称的 $L = \frac{1}{2}(x^2 + y^2)$，球面 $S_\varepsilon$ 与等高圈 $L = \alpha$ 重合。对一般的 $L$，等高线不必是圆，$\{L < \alpha\}$ 在球外也可能还有别的部分；能用的只是球 $B(x_0, \varepsilon)$ 内满足 $L < \alpha$ 的点沿解跨不过高度 $\ge \alpha$ 的球面 $S_\varepsilon$。再往球心放一个更小的球 $B(x_0, \delta)$，就能保证出发点全满足 $L(x) < \alpha$。

把这条画面写成精确陈述，并补齐全局版必需的下水平集紧性条件，就得到本篇第一条核心定理。

> [!info] 📐 Th 4.11（Lyapunov 稳定定理，*Théorème de Lyapunov*）
> 设 $x_0 \in \Omega$ 是自治方程 $x' = f(x)$（$f \in C^1(\Omega, \mathbb{R}^n)$）的平衡点。假设方程在 $x_0$ 处存在局部 Lyapunov 函数 $L : U \to \mathbb{R}$。则 $x_0$ 是**稳定的**平衡点。
> - **（Loc）**：如果 $L$ 还是局部**严格** Lyapunov 函数，则 $x_0$ 是**局部渐近稳定的**。
> - **（Glob）**：如果 $L$ 是**全局严格** Lyapunov 函数（$U = \Omega$），并且对每个实数 $c > 0$，下水平集
>   $$
>   L_c := \{x \in \Omega : L(x) \le c\}
>   $$
>   都是 $\Omega$ 的**紧子集**，则 $x_0$ 是**全局渐近稳定的**。

^th-4-11

在进入证明前先看清全局版条件的两个细节：
- 当状态空间是整个欧氏空间 $\Omega = \mathbb{R}^n$ 时，因为 $L$ 连续，每个 $L_c$ 自动是 $\mathbb{R}^n$ 的闭子集；由 Heine–Borel 定理，「每个 $L_c$ 都紧」等价于「每个 $L_c$ 都有界」，也就等价于 $L$ **径向无界**，即 $\lim_{\lVert x\rVert \to +\infty} L(x) = +\infty$。而当 $\Omega \subsetneq \mathbb{R}^n$ 有边界时，仅靠无穷远处趋于无穷还不够，还必须防止 $L_c$ 碰到边界 $\partial\Omega$（也就是要求 $x$ 趋近 $\partial\Omega$ 时 $L(x)$ 也趋于 $+\infty$）。
- 「每个 $L_c$ 都是 $\Omega$ 的紧子集」是 [[#^th-4-11|Th 4.11]]（Glob）给出的**充分条件**，而非全局渐近稳定的必要条件：例如一维方程 $x' = -x$ 在 $\mathbb{R}$ 上原点显然全局渐近稳定，而全局严格 Lyapunov 函数 $L(x) = \frac{x^2}{1 + x^2}$ 在 $c \ge 1$ 时的下水平集是整条实轴（不紧）。不过如果把这条条件直接删掉，全局结论就会被后面的反例推翻。

> [!question] 🧭 入手
> - **最自然的想法**：不再跟踪高维解 $\phi_t(x)$ 的坐标和方向，而是盯住标量高度 $t \mapsto L(\phi_t(x))$ 的单调性。在半径 $\varepsilon'$ 的紧球面上取 $L$ 的正最小值 $\alpha$ 作为高度门槛，用「首次到达球面 $t_1$」的反证把从低处小球 $B(x_0, \delta)$ 出发的解关在球内（得出稳定与 $t_+(x) = +\infty$）；严格情形下，借助紧球里的聚点 $\bar{x}$ 与流的连续性推出 $L(\phi_s(\bar{x}))$ 恒为常数 $\ell$，从而逼出唯一聚点 $\bar{x} = x_0$。
> - **为什么会这么想**：一般非线性方程写不出通解，遇到最大实部为零的平衡点连线性化也判不出来，但把多维运动压成一个单调实函数后，只需比较实数大小。证明里先在紧球面 $S_{\varepsilon'}$ 上取最小高度 $\alpha$，是因为仅凭「$L(x)$ 很小」在一般开集里并不自动推出「$x$ 离 $x_0$ 很近」（远处 $L$ 也可能重新变小）；之所以不能从「$L(\phi_t(x))$ 严格递减」一步跳到 $\lim L = 0$，是因为严格递减的正函数完全可能收敛到某个正数 $\ell > 0$，证明里用聚点与流公式把 $\ell > 0$ 排除掉。
> - **为什么不选别的路**：不能像 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇 Th 4.7]] 那样靠 $Df(x_0)$ 的谱换内积，因为本定理连 $L$ 的可微性都不假设，特征值实部为零时照样生效；也不能先假定解在所有 $t \ge 0$ 上都留在 $U$ 里再直接套用单调性，因为单调性本身只在解尚未离开 $U$ 的时间段里有效，所以用「首次到达球面」反证，把「留在 $U$ 内」和「距离小于 $\varepsilon'$」同步证出来。

证明分四步，可以先顺着这四步自己推一遍：
1. 在 $U$ 内取紧球面 $S_{\varepsilon'}$ 上的正最小值 $\alpha$，由连续性挑出满足 $L < \alpha$ 的小球 $B(x_0, \delta)$。
2. 反证首次到达球面 $S_{\varepsilon'}$ 的时刻 $t_1$，再由紧集延拓得 $t_+(x) = +\infty$（稳定）。
3. 严格情形下记单调递减的极限 $\ell = \lim_{t \to +\infty} L(\phi_t(x))$ 并取聚点 $\bar{x}$，由流公式得 $L(\phi_s(\bar{x})) \equiv \ell$，逼出唯一聚点 $x_0$（局部渐近稳定）。
4. 全局情形下把闭球换成紧下水平集 $L_c$，照搬第 3 步（全局渐近稳定）。

**证明**：**第 1 步（选球面与高度门槛 $\alpha$）**：因为 $U \subset \Omega$ 是 $x_0$ 的开邻域，可取 $r_0 > 0$ 使闭球 $\overline{B}(x_0, r_0) \subset U$。任给 $\varepsilon > 0$，令 $\varepsilon' := \min\{\varepsilon, r_0\} > 0$，则闭球 $\overline{B}(x_0, \varepsilon') \subset U$，且球面

$$
S_{\varepsilon'} := \{y \in \mathbb{R}^n : \lVert y - x_0\rVert = \varepsilon'\}
$$

是含在 $U \setminus \{x_0\}$ 中的非空紧集。因为 $L$ 连续且在 $U \setminus \{x_0\}$ 上严格为正，$L$ 在 $S_{\varepsilon'}$ 上取到正最小值

$$
\alpha := \min_{y \in S_{\varepsilon'}} L(y) > 0.
$$

又因为 $L$ 在 $x_0$ 处连续且 $L(x_0) = 0$，存在 $\delta \in \,]0, \varepsilon'[\,$，使一切满足 $\lVert x - x_0\rVert < \delta$ 的点都有 $L(x) < \alpha$（同时 $B(x_0, \delta) \subset B(x_0, \varepsilon') \subset U \subset \Omega$）。

**第 2 步（稳定性与正向全局存在性）**：任取 $x \in B(x_0, \delta)$。我们断言：对一切 $t \in [0, t_+(x)[\,$ 都有 $\lVert \phi_t(x) - x_0\rVert < \varepsilon'$。

反证：假设集合 $\{t \in [0, t_+(x)[\, : \lVert \phi_t(x) - x_0\rVert \ge \varepsilon'\}$ 非空，记其下确界为 $t_1$。因为 $\lVert \phi_0(x) - x_0\rVert = \lVert x - x_0\rVert < \delta < \varepsilon'$ 且 $t \mapsto \lVert \phi_t(x) - x_0\rVert$ 连续，所以 $t_1 > 0$，$\lVert \phi_{t_1}(x) - x_0\rVert = \varepsilon'$（即 $\phi_{t_1}(x) \in S_{\varepsilon'}$），而且对一切 $s \in [0, t_1]$ 都有 $\phi_s(x) \in \overline{B}(x_0, \varepsilon') \subset U$。于是可以在 $[0, t_1]$ 上应用 $L$ 沿解不增的性质，得到

$$
\alpha \le L\bigl(\phi_{t_1}(x)\bigr) \le L(x) < \alpha,
$$

矛盾。因此对所有 $t \in [0, t_+(x)[\,$，轨线 $\phi_t(x)$ 都留在紧闭球 $\overline{B}(x_0, \varepsilon') \subset \Omega$ 内。由 [[EDO-2026-02-最大解与生命期#^cor-1-12|第 2 篇 Cor 1.12]]（留在紧集内的最大解必延长到时间上界），得 $t_+(x) = +\infty$，且对一切 $t \ge 0$ 都有 $\lVert \phi_t(x) - x_0\rVert < \varepsilon' \le \varepsilon$。对照 [[EDO-2026-08-平衡点稳定性与线性化判别#^def-4-7|第 8 篇 Déf 4.7]]，这就证明了 $x_0$ 是稳定平衡点。

（顺带记下第 2 步实际只用到了两个条件：$\lVert x - x_0\rVert < \varepsilon'$ 且 $L(x) < \alpha$。任何满足这两条的点 $y \in B(x_0, \varepsilon')$ 都有 $t_+(y) = +\infty$ 且 $\phi_s(y) \in B(x_0, \varepsilon') \subset U$ 对一切 $s \ge 0$ 成立。）

**第 3 步（局部渐近稳定）**：现在假设 $L$ 是局部严格 Lyapunov 函数。固定上面选好的 $\varepsilon' \in \,]0, r_0]$、$\alpha > 0$ 与 $\delta \in \,]0, \varepsilon'[\,$，任取 $x \in B(x_0, \delta)$。若 $x = x_0$，常值解显然趋于 $x_0$；下面设 $x \neq x_0$。由第 2 步，$t_+(x) = +\infty$，且对一切 $t \ge 0$ 有 $\phi_t(x) \in B(x_0, \varepsilon') \subset \overline{B}(x_0, \varepsilon') \subset U$。

因为 $t \mapsto L(\phi_t(x))$ 在 $[0, +\infty[$ 上严格递减且有下界 $0$，极限

$$
\ell := \lim_{t \to +\infty} L\bigl(\phi_t(x)\bigr) \ge 0
$$

存在，并且满足 $\ell \le L(x) < \alpha$。

考虑轨线 $\phi_t(x)$ 当 $t \to +\infty$ 时的任意一个聚点 $\bar{x}$——即存在一列时刻 $t_k \to +\infty$ 使 $\phi_{t_k}(x) \to \bar{x}$（因为 $\overline{B}(x_0, \varepsilon')$ 紧，这样的聚点至少存在一个）。由闭性知 $\bar{x} \in \overline{B}(x_0, \varepsilon') \subset U$，再由 $L$ 的连续性得

$$
L(\bar{x}) = \lim_{k \to \infty} L\bigl(\phi_{t_k}(x)\bigr) = \lim_{t \to +\infty} L\bigl(\phi_t(x)\bigr) = \ell < \alpha.
$$

因为球面 $S_{\varepsilon'}$ 上处处有 $L \ge \alpha$，所以 $\bar{x}$ 不可能落在 $S_{\varepsilon'}$ 上，只能满足 $\lVert \bar{x} - x_0\rVert < \varepsilon'$ 且 $L(\bar{x}) < \alpha$。套用第 2 步括号里的观察，立即知道 $t_+(\bar{x}) = +\infty$，且对一切 $s \ge 0$ 都有 $\phi_s(\bar{x}) \in B(x_0, \varepsilon') \subset U$。

现在固定任意 $s > 0$。因为 $s \in I_{\bar{x}}$，由 [[EDO-2026-07-流与线性化#^cor-4-4|第 7 篇 Cor 4.4]]（流定义域开性）与 [[EDO-2026-07-流与线性化#^cor-4-5|Cor 4.5]]（流映射连续可微），$\phi_s$ 在 $\bar{x}$ 的某个开邻域上连续。对充分大的 $k$，由 [[EDO-2026-07-流与线性化#^prop-4-2|第 7 篇 Prop 4.2]]（流公式）得 $\phi_{s + t_k}(x) = \phi_s(\phi_{t_k}(x))$，令 $k \to \infty$ 得 $\phi_{s + t_k}(x) \to \phi_s(\bar{x})$。再由 $L$ 在 $U$ 上连续，

$$
L\bigl(\phi_s(\bar{x})\bigr) = \lim_{k \to \infty} L\bigl(\phi_{s + t_k}(x)\bigr) = \lim_{t \to +\infty} L\bigl(\phi_t(x)\bigr) = \ell = L(\bar{x}), \qquad \forall\, s > 0.
$$

这说明函数 $s \mapsto L(\phi_s(\bar{x}))$ 在 $[0, +\infty[$ 上恒为常数 $\ell$，并不严格递减。按 $L$ 的严格性，必有 $\bar{x} = x_0$。

这就证明了 $\phi_t(x)$ 当 $t \to +\infty$ 时在紧集 $\overline{B}(x_0, \varepsilon')$ 中有且仅有唯一聚点 $x_0$，由此必有 $\lim_{t \to +\infty}\phi_t(x) = x_0$：若不收敛，则存在 $\eta > 0$ 与时刻列 $s_k \to +\infty$ 使 $\lVert \phi_{s_k}(x) - x_0\rVert \ge \eta$，由紧性抽出收敛子列将得到另一个距 $x_0$ 至少 $\eta$ 的聚点，矛盾。结合第 2 步的稳定性与 [[EDO-2026-08-平衡点稳定性与线性化判别#^def-4-8|第 8 篇 Déf 4.8]]，$x_0$ 局部渐近稳定。

**第 4 步（全局渐近稳定）**：最后假设 $U = \Omega$、$L$ 严格且对每个 $c > 0$，下水平集 $L_c = \{y \in \Omega : L(y) \le c\}$ 都是 $\Omega$ 的紧子集。稳定性已由第 2 步保证；任取 $x \in \Omega \setminus \{x_0\}$，令 $c := L(x) > 0$。因为 $U = \Omega$，$L$ 的单调不增性在整个 $[0, t_+(x)[\,$ 上都有效，故对一切 $t \in [0, t_+(x)[\,$ 有 $\phi_t(x) \in L_c$。

因为 $L_c$ 是 $\Omega$ 的紧子集，由 [[EDO-2026-02-最大解与生命期#^cor-1-12|第 2 篇 Cor 1.12]] 得 $t_+(x) = +\infty$。同样地，轨线当 $t \to +\infty$ 时的任意聚点 $\bar{x}$ 都落在紧集 $L_c$ 中，满足 $L(\bar{x}) = \ell \le c$，从而对一切 $s \in [0, t_+(\bar{x})[\,$ 有 $\phi_s(\bar{x}) \in L_c$，再次由 Cor 1.12 得 $t_+(\bar{x}) = +\infty$。重复第 3 步的流公式与连续性推导，立得 $L(\phi_s(\bar{x})) \equiv \ell$，故 $\bar{x} = x_0$。由 $L_c$ 的紧性与唯一聚点，得 $\lim_{t \to +\infty}\phi_t(x) = x_0$。因此 $x_0$ 全局渐近稳定。$\blacksquare$

> [!tip] 证明里两个容易走错的地方
> - **第 3 步忘了排除聚点 $\bar{x}$ 落在球面 $S_{\varepsilon'}$ 上**：只知道 $\bar{x} \in \overline{B}(x_0, \varepsilon')$ 还不足以保证 $\phi_s(\bar{x})$ 留在 $U$ 内，必须借 $L(\bar{x}) = \ell < \alpha$ 推出 $\bar{x} \in B(x_0, \varepsilon')$，才能套用第 2 步拿到 $t_+(\bar{x}) = +\infty$ 与流公式。
> - **以为证出 $L(\phi_t(x)) \to 0$ 就够了**：就算单调极限真的是 $0$，只要轨线没有被关在 $\Omega$ 的紧子集里，依然推不出 $\phi_t(x) \to x_0$（例如 $L(x) = \frac{x^2}{1 + x^4}$ 在无穷远处同样趋于 $0$）。

下面两只反例分别拆掉全局版里「每个 $L_c$ 都是 $\Omega$ 的紧子集」的两个侧面：第一个保留 $\lim_{\lVert x\rVert \to +\infty} L(x) = +\infty$ 但让 $\Omega$ 带洞，第二个把状态空间取成整个 $\mathbb{R}^2$ 但让高水平集无界开口。

> [!danger] ✗ 反例 1：区域有洞时，径向无界推不出全局渐近稳定
> 想保留「$\lVert x\rVert \to +\infty$ 时 $L(x) \to +\infty$」却破坏 $L_c$ 在 $\Omega$ 中的紧性，最简单的办法是在平面上挖掉一个点，挡住通往原点的去路。取开区域
>
> $$
> \Omega := \mathbb{R}^2 \setminus \{(1, 0)\}, \qquad x'(t) = -x(t), \qquad L(x) := \lVert x\rVert^2.
> $$
>
> 在 $\Omega$ 上，$0 = (0, 0)$ 是唯一平衡点；$L$ 满足 $L(0) = 0$、非零点 $L(x) > 0$，且沿解 $\langle \nabla L(x), -x\rangle = -2\lVert x\rVert^2 < 0$，因此 $L$ 是 $\Omega$ 上的全局严格 Lyapunov 函数，并且 $\lim_{\lVert x\rVert \to +\infty} L(x) = +\infty$。
>
> 可从初值 $x(0) = (2, 0) \in \Omega$ 出发的最大解为 $\phi_t(2, 0) = (2e^{-t}, 0)$：当 $t \to (\ln 2)^-$ 时，它撞向被挖掉的边界点 $(1, 0) \notin \Omega$，最大存在时刻只有 $t_+(2, 0) = \ln 2 < +\infty$，既不是正向全局存在，也谈不上收敛到原点。
>
> 这推翻了「只写 $\lim_{\lVert x\rVert \to +\infty} L(x) = +\infty$ 而不要求 $\Omega = \mathbb{R}^n$（或 $L_c$ 在 $\Omega$ 中紧）」的全局版断言：当 $c \ge 1$ 时，$L_c = \{\lVert x\rVert^2 \le c\} \setminus \{(1, 0)\}$ 缺了边界点 $(1, 0)$，不再是 $\Omega$ 的紧子集，证明第 4 步套不上 [[EDO-2026-02-最大解与生命期#^cor-1-12|第 2 篇 Cor 1.12]]。

^ce-hole-domain

那如果干脆取 $\Omega = \mathbb{R}^2$，再要求除原点外处处满足 $\langle \nabla L(x), f(x)\rangle < 0$（连强微分条件都成立），只去掉「$L_c$ 紧 / 径向无界」这一条，全局渐近稳定还保得住吗？答案依然是否定的——轨线可以一边让 $L$ 严格减小，一边沿着无界下水平集的开口逃向无穷，途中不断穿过更低的等高线。

> [!danger] ✗ 反例 2：全平面除原点外处处 $\langle \nabla L, f\rangle < 0$，水平集无界时轨线仍可逃向无穷
> 想在 $\Omega = \mathbb{R}^2$ 上构造一个全局严格 Lyapunov 函数却让远处的解逃向无穷，关键是让 $L$ 在 $x_1$ 方向上有上界——例如取
>
> $$
> L(x_1, x_2) := \frac{x_1^2}{1 + x_1^2} + x_2^2.
> $$
>
> 容易验证 $L(0, 0) = 0$，在 $\mathbb{R}^2 \setminus \{(0, 0)\}$ 上 $L > 0$。当 $c < 1$ 时，$L_c$ 是闭有界紧集；但当 $c \ge 1$ 时，对任意大的 $x_1$ 都有 $\frac{x_1^2}{1 + x_1^2} < 1$，水平集 $L = c$ 向左右无限敞开，渐近于水平直线 $x_2 = \pm\sqrt{c - 1}$，不再是紧集。
>
> 现在配一个向量场：除原点外 $\langle \nabla L, f\rangle$ 严格负，同时在 $x_1$ 很大、$x_2$ 接近 $1$ 的那条横带里保持 $x_1' \approx 2x_2 > 0$。因为 $\nabla L = \bigl(\frac{2x_1}{(1 + x_1^2)^2},\ 2x_2\bigr)^T$，令 $u := 1 + x_1^2$，在 $\mathbb{R}^2$ 上定义光滑系统
>
> $$
> \begin{cases}
> x_1' = -\dfrac{6x_1}{(1 + x_1^2)^2} + 2x_2, \\[10pt]
> x_2' = -\dfrac{2(x_1 + x_2)}{(1 + x_1^2)^2}.
> \end{cases}
> $$
>
> 先核对全局存在性与严格微分条件：因为 $0 < \frac{1}{u} \le 1$ 且 $\frac{\lvert x_1\rvert}{u^2} \le 1$，右端满足至多线性增长，由 [[EDO-2026-02-最大解与生命期#^th-1-13|第 2 篇 Th 1.13]] 所有解都全局存在（$I_x = \mathbb{R}$）。再算导数，交叉项 $\frac{4x_1 x_2}{u^2}$ 与 $-\frac{4x_1 x_2}{u^2}$ 彼此抵消：
>
> $$
> \langle \nabla L(x), f(x)\rangle = \frac{2x_1}{u^2}\!\left(-\frac{6x_1}{u^2} + 2x_2\right) + 2x_2\!\left(-\frac{2x_1 + 2x_2}{u^2}\right) = -\frac{12x_1^2}{u^4} - \frac{4x_2^2}{u^2} < 0, \qquad \forall\, x \neq 0.
> $$
>
> 因此 $L$ 在整个 $\mathbb{R}^2 \setminus \{0\}$ 上处处满足强严格微分条件 $\langle \nabla L, f\rangle < 0$。
>
> ![[edo2026-noncompact-sublevel-escape.svg|920]]
>
> 现在从初值 $(x_1(0), x_2(0)) = (10, 1)$ 出发。只要解在区间 $[0, T]$ 上始终满足 $x_1(t) \ge 10$ 与 $0.98 \le x_2(t) \le 1$，就有 $u = 1 + x_1^2 > x_1^2 \ge 100$，从而对一切 $t \in [0, T]$：
> - 因为 $s \mapsto \frac{s}{(1 + s^2)^2}$ 在 $s \ge 1$ 上递减，有 $x_1'(t) \ge 2 \times 0.98 - \dfrac{6 \times 10}{101^2} > 1.96 - 0.006 = 1.954 > 1.95$，积分得 $x_1(t) \ge 10 + 1.95 t$；
> - $x_2'(t) = -\dfrac{2(x_1 + x_2)}{u^2} < 0$（故 $x_2(t) \le x_2(0) = 1$ 自动保持），且因 $x_2 \le 1 \le 0.1 x_1$，有 $\lvert x_2'(t)\rvert \le \dfrac{2(x_1 + 0.1 x_1)}{x_1^4} = \dfrac{2.2}{x_1^3} \le \dfrac{2.2}{(10 + 1.95t)^3}$。
>
> 于是对任意这样的 $T$，积分立得
>
> $$
> 1 - x_2(T) = \int_0^T \lvert x_2'(t)\rvert\,dt \le \int_0^{+\infty} \frac{2.2}{(10 + 1.95t)^3}\,dt = \frac{2.2}{2 \times 1.95 \times 100} \approx 0.00564 < 0.02,
> $$
>
> 即 $x_2(T) > 0.994 > 0.98$。注意到初值处 $x_1'(0) = 2 - \frac{60}{101^2} > 0$、$x_2'(0) = -\frac{22}{101^2} < 0$，解在 $t = 0$ 右侧小区间内严格满足 $x_1 > 10$ 与 $0.98 < x_2 < 1$；若存在首次离开该区域的时刻 $T > 0$，上面的估计恰在 $T$ 处给出严格不等式 $x_1(T) \ge 10 + 1.95T > 10$ 与 $0.98 < x_2(T) < 1$，矛盾。因此 $x_1(t) \ge 10 + 1.95t$ 与 $x_2(t) > 0.98$ 对一切 $t \ge 0$ 永久成立，于是 $x_1(t) \to +\infty$（如上面那张图所示，数值算到 $t = 100$ 时解走到约 $(208.97, 0.9947)$，同时 $L$ 从 $1.9901$ 严格降到 $1.9894$）。
>
> 这个反例说明，即便在 $\Omega = \mathbb{R}^2$ 上除原点外处处满足强严格条件 $\langle \nabla L, f\rangle < 0$，一旦去掉「每个 $L_c$ 紧」，[[#^th-4-11|Th 4.11]]（Glob）依然不成立（后面 2.2 节与第 3 节讨论紧性边界时还会复用这个例子）。

^ce-noncompact-sublevel

把 [[#^th-4-11|Th 4.11]] 各条前提在证明中的分工收进下表。

> [!note] 📘 Th 4.11 各条件的作用与边界
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | $L(x_0) = 0$ 且 $x \neq x_0$ 时 $L(x) > 0$ | 第 1 步保证球面最小高度 $\alpha > 0$；第 3 步保证 $L(\phi_t(x))$ 有下界 $0$ | 球面上 $L$ 可取负值或 $0$，挡不住轨线逃出小球 | $x' = x,\ L(x) = -x^2$（$x \neq 0$ 时 $\dot{L} = -2x^2 < 0$，但 $0$ 不稳定） |
> | 沿留在 $U$ 内的解 $L(\phi_t(x))$ 不增 | 第 2 步由 $L(\phi_{t_1}(x)) \le L(x) < \alpha$ 得矛盾 | 高度可往外爬过 $\alpha$，连稳定性都保不住 | $x' = x,\ L(x) = x^2$（$x \neq 0$ 时 $\dot{L} = 2x^2 > 0$，$0$ 不稳定） |
> | 对每个 $x \in U$、$x \neq x_0$（所以 $U$ 内不能有别的平衡点），$L(\phi_t(x))$ 在解留在 $U$ 内时严格递减 | 第 3 步排除一切聚点 $\bar{x} \neq x_0$，别的平衡点也算在内 | 仍稳定，但可能贴着等高圈绕行而不收敛到 $x_0$ | 无阻尼单摆 $x' = y,\ y' = -\sin x$（见本节上面那张图右格） |
> | $U = \Omega$ 且每个 $L_c$ 是 $\Omega$ 的紧子集 | 第 4 步用紧性同时保证 $t_+ = +\infty$ 与存在唯一聚点 | 仅局部渐近稳定，远处解可能撞洞离开 $\Omega$ 或逃向无穷 | [[#^ce-hole-domain\|反例 1]]（挖洞平面）、[[#^ce-noncompact-sublevel\|反例 2]]（无界水平集） |

现在用篇首第二个系统做一道热身例题，体会 [[#^th-4-11|Th 4.11]] 在线性化失效时的直接威力。

> [!example] 📝 例题（热身：非双曲系统的全局渐近稳定性）
> 考察 $\mathbb{R}^2$ 上的自治系统
>
> $$
> \begin{cases}
> x' = -y - x^3, \\
> y' = x - y^3.
> \end{cases}
> $$
>
> 证明 $(0, 0)$ 是唯一平衡点，说明线性化为何在此失效，并证明 $(0, 0)$ 全局渐近稳定。

^ex-warmup-lyap

> [!success]- 提示与答案
> **答案速览**：原点是唯一平衡点，线性化特征值为 $\pm i$（实部全为零，线性化失效）；取 $L(x, y) = \frac{1}{2}(x^2 + y^2)$，算得除原点外 $\frac{d}{dt}L = -x^4 - y^4 < 0$ 且下水平集为闭圆盘（紧集），由 [[#^th-4-11|Th 4.11]]（Glob）直接得全局渐近稳定。
>
> **第 1 步（唯一平衡点与线性化）**：令 $-y - x^3 = 0$ 且 $x - y^3 = 0$。由第一式得 $y = -x^3$，代入第二式得 $x + x^9 = x(1 + x^8) = 0$。因 $1 + x^8 > 0$，必有 $x = 0$，从而 $y = 0$，故 $(0, 0)$ 是唯一平衡点。原点处雅可比矩阵为
>
> $$
> Df(0, 0) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix},
> $$
>
> 特征值为 $\pm i$，最大实部为零（从而非双曲），[[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇 Th 4.7]] 与 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-8|Th 4.8]] 均不适用。
>
> **第 2 步（构造全局严格 Lyapunov 函数）**：取 $L(x, y) := \frac{1}{2}(x^2 + y^2) \in C^\infty(\mathbb{R}^2)$，逐条核对 [[#^th-4-11|Th 4.11]]（Glob）的前提：
> - $L(0, 0) = 0$，且对一切 $(x, y) \neq (0, 0)$ 有 $L(x, y) > 0$；
> - 对一切 $(x, y) \neq (0, 0)$，
>   $$
>   \langle \nabla L(x, y), f(x, y)\rangle = x(-y - x^3) + y(x - y^3) = -x^4 - y^4 < 0,
>   $$
>   满足非原点处 $\langle \nabla L, f\rangle < 0$，故 $L$ 是 $\mathbb{R}^2$ 上的全局严格 Lyapunov 函数；
> - 对每个 $c > 0$，下水平集 $L_c = \{(x, y) \in \mathbb{R}^2 : x^2 + y^2 \le 2c\}$ 是闭圆盘，因而是 $\mathbb{R}^2$ 的紧子集（等价地 $\lim_{\lVert(x,y)\rVert \to +\infty} L(x, y) = +\infty$）。
>
> 于是 [[#^th-4-11|Th 4.11]]（Glob）直接给出 $(0, 0)$ 是全局渐近稳定的平衡点。

### 2.2 用紧正不变集估计吸引域

对于局部渐近稳定的平衡点 $x_0$，[[EDO-2026-08-平衡点稳定性与线性化判别#^def-4-8|第 8 篇 Déf 4.8]] 把它的**吸引域**（*bassin d'attraction*）定义为全体满足 $t_+(x) = +\infty$ 且 $\lim_{t \to +\infty}\phi_t(x) = x_0$ 的初值集合。

应用里常追问：吸引域到底有多大？如果手里已经有一个定义在开邻域 $U$ 上的严格 Lyapunov 函数 $L$，只要在 $U$ 里找出一块**紧的正不变集**（见 [[EDO-2026-07-流与线性化#^def-4-3|第 7 篇 Déf 4.3]]），整块区域就自动落在吸引域里。注意「紧」不能放宽成「闭」——[[#^ce-noncompact-sublevel|反例 2]] 里 $P = \mathbb{R}^2$ 是闭正不变集，但远处的解照样逃向无穷。

> [!info] 📐 命题（紧正不变集含于吸引域）
> 设 $L : U \to \mathbb{R}$ 是自治方程 $x' = f(x)$ 在平衡点 $x_0$ 处的局部严格 Lyapunov 函数。如果 $P \subset U$ 是关于流 $\phi$ 的**紧正不变集**，则 $P$ 含于 $x_0$ 的吸引域内（即对每个 $x \in P$ 都有 $t_+(x) = +\infty$ 且 $\lim_{t \to +\infty}\phi_t(x) = x_0$）。

^prop-basin-compact

**证明**：任取 $x \in P$。因为 $P \subset U \subset \Omega$ 是紧正不变集，由 [[EDO-2026-07-流与线性化#^prop-compact-pos-inv|第 7 篇紧正不变集正向全局存在性]] 得 $t_+(x) = +\infty$，且对一切 $t \ge 0$ 均有 $\phi_t(x) \in P \subset U$。于是 $t \mapsto L(\phi_t(x))$ 在 $[0, +\infty[$ 上递减且非负，极限 $\ell := \lim_{t \to +\infty} L(\phi_t(x))$ 存在。

轨线当 $t \to +\infty$ 时的任意聚点 $\bar{x}$ 都落在紧集 $P$ 内，从而同样满足 $t_+(\bar{x}) = +\infty$ 与 $\phi_s(\bar{x}) \in P \subset U$（$\forall\, s \ge 0$）。完全照搬 [[#^th-4-11|Th 4.11]] 第 3 步的流公式与连续性推导，立得 $L(\phi_s(\bar{x})) \equiv \ell$，由 $L$ 的严格性逼出唯一聚点 $\bar{x} = x_0$。最后由 $P$ 的紧性与唯一聚点即得 $\lim_{t \to +\infty}\phi_t(x) = x_0$。$\blacksquare$

实际估算吸引域时，最常用的紧正不变集就是从 $L$ 的下水平集里截出来的：先在 $U$ 中取一个闭球 $\overline{B}(x_0, r) \subset U$，记球面最小值 $\alpha_0 := \min_{\lVert y - x_0\rVert = r} L(y) > 0$，再对任意 $0 < \alpha < \alpha_0$ 令

$$
K_\alpha := \{y \in \overline{B}(x_0, r) : L(y) \le \alpha\}.
$$

这样截出来的 $K_\alpha$ 一定是紧集（紧闭球中的闭子集），而且由 [[#^th-4-11|Th 4.11]] 第 2 步相同的首次到达球面反证，从 $K_\alpha$ 出发的解永远碰不到球面 $\lVert y - x_0\rVert = r$，因而永远留在 $K_\alpha$ 内（正不变）。由 [[#^prop-basin-compact|上述命题]]，整个 $K_\alpha$ 都含在 $x_0$ 的吸引域内。这里必须先用闭球 $\overline{B}(x_0, r)$ 截一下，不能直接写 $\{x \in U : L(x) \le \alpha\}$：不限制在闭球内时，它可能在球外还有别的部分，也不一定紧。例如在 $\Omega = U = \mathbb{R} \setminus \{1\}$ 上（$1$ 是下面这个方程的另一个平衡点，所以先去掉）取 $L(x) = x^2 e^{-2x}$、$x' = -L'(x) = 2x(x-1)e^{-2x}$：$L$ 是 $0$ 处的严格 Lyapunov 函数，但 $x \to +\infty$ 时 $L(x) \to 0$，所以无论 $\alpha > 0$ 取多小，$\{L \le \alpha\}$ 都含有很大的 $x$；而从 $x > 1$ 出发的解一直向右走，不会回到 $0$。

> [!summary] 🔁 第 2 节总结
> - **核心手法**：拿 $L$ 的等高线当围墙，用紧球面极小值 $\alpha$ 与首次到达球面反证拿稳定性，再用紧集里的聚点与流公式拿渐近稳定；推全局时把闭球换成紧下水平集 $L_c$。
> - **什么时候想到它**：线性化失效（最大实部为零）时找 $L$ 判稳；或者已知局部渐近稳定、要显式估算吸引域时，在严格 Lyapunov 函数的定义域 $U$ 里取一个以 $x_0$ 为心的闭球，按 $L$ 在球面上的最小值选阈值 $\alpha$，截出紧正不变集 $K_\alpha$（用导数检验时，只要求除 $x_0$ 外 $\dot{L} < 0$）。
> - **后面在哪再用**：第 3 节把第 3 步的「聚点论证」独立成 LaSalle 不变原理，用来处理只拿到 $\dot{L} \le 0$ 的系统；第 6 节拿它给有阻尼单摆圈出一块含于吸引域的解析椭圆。

---

## 3. LaSalle 不变原理

回到篇首第三个系统——有阻尼单摆 $x' = y,\ y' = -\sin x - y$：机械能 $L(x, y) = \frac{1}{2}y^2 + 1 - \cos x$ 只满足 $\dot{L} = -y^2 \le 0$，在整条横轴 $y = 0$ 上为零。虽然 1.2 节已经借 $y' = -\sin x \neq 0$ 说明非常值解只在孤立时刻穿过横轴、[[#^th-4-11|Th 4.11]] 原则上仍可适用，但每道题都去专门讨论「轨线在 $\{\dot{L} = 0\}$ 上待了多久、经过时刻是否孤立」未免繁琐。

更进一步，如果解收敛到的是周期轨道（极限环），那么在任何包含这条轨道的区域上都不可能有严格 Lyapunov 函数：绕一圈回到原处，$L$ 的值不变，不可能沿解严格递减。

顺带一提，对局部渐近稳定的平衡点，难以显式写出满足 $\langle \nabla L, f\rangle < 0$ 的函数并不代表它不存在（按标准的 Lyapunov 逆定理，光滑的严格 Lyapunov 函数总是存在的），只是用现成的能量往往只能轻松拿到 $\dot{L} \le 0$。

有没有办法直接从 $\langle \nabla L, f\rangle \le 0$ 出发，省去讨论经过时长，而且连「正定性」都一并放掉？这就是 LaSalle 不变原理。

### 3.1 LaSalle 不变原理与证明（Th 4.12）

先把 [[#^th-4-11|Th 4.11]] 证明第 3 步里用过的那套聚点集合正式写出来：对留在紧集 $K \subset U$ 中的正半轨线 $\phi_t(x)$（$t \ge 0$），收集它当 $t \to +\infty$ 时的全体聚点，记为 **$\omega$-极限集**

$$
\omega(x) := \bigl\{y \in \Omega : \exists\, t_k \to +\infty,\ \phi_{t_k}(x) \to y\bigr\}.
$$

核心现象非常干净：轨线最终不断贴近 $\omega(x)$，而 $\omega(x)$ 本身关于流不变，且 $L$ 在整个 $\omega(x)$ 上恒为同一个极限常数 $\ell$；对时间求导，立刻读出 $\omega(x)$ 必须整块落在 $D_U := \{y \in U : DL(y)\cdot f(y) = 0\}$ 里面。因为 $\omega(x)$ 本身就是不变集，它必定含于 $D_U$ 中**最大的不变集** $M$（$D_U$ 中全体不变集的并依然是不变集，所以最大不变集总是存在）。

> [!info] 📐 Th 4.12（LaSalle 不变原理，*principe d'invariance de LaSalle*）
> 设 $U \subset \Omega$ 为开集，$L \in C^1(U, \mathbb{R})$（**不要求 $L$ 在任何点正定，也不要求非负**），且在 $U$ 上处处满足
>
> $$
> DL(y)\cdot f(y) = \langle \nabla L(y), f(y)\rangle \le 0, \qquad \forall\, y \in U.
> $$
>
> 记零导数集 $D_U := \{y \in U : DL(y)\cdot f(y) = 0\}$，并记 $M$ 为含于 $D_U$ 中的最大不变集（见 [[EDO-2026-07-流与线性化#^def-4-3|第 7 篇 Déf 4.3]]）。
> - **（Loc）**：若初值 $x \in U$ 的正半轨线 $\{\phi_t(x) : t \in [0, t_+(x)[\,\}$ 停留在 $U$ 的一个**紧**子集 $K$ 中，则 $t_+(x) = +\infty$，$\omega$-极限集 $\omega(x)$ 是含于 $M \cap K$ 的**非空**不变集（故 $M \neq \varnothing$），且 $\lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), \omega(x)) = 0$，从而
>   $$
>   \lim_{t \to +\infty}\operatorname{dist}\bigl(\phi_t(x), M\bigr) = 0, \qquad \text{其中}\ \operatorname{dist}(z, M) := \inf_{w \in M}\lVert z - w\rVert.
>   $$
> - **（Glob）**：若 $U = \Omega$，且对每个实数 $c \in \mathbb{R}$，下水平集 $L_c := \{y \in \Omega : L(y) \le c\}$ 都是 $\Omega$ 的**紧**子集，则对一切 $x \in \Omega$ 均有 $t_+(x) = +\infty$、$\varnothing \neq \omega(x) \subset M \cap L_{L(x)}$，且 $\lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), \omega(x)) = \lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), M) = 0$。

^th-4-12

实际使用 [[#^th-4-12|Th 4.12]] 找最大不变集 $M$ 时，做的就是解如下联立条件——寻找能在其整个最大存在区间 $I_x$ 上始终留在 $D_U$ 中的解：

$$
x'(t) = f(x(t)), \qquad DL(x(t))\cdot f(x(t)) = 0, \qquad x(t) \in U.
$$

特别留心第二条等式是方向导数 $DL(x)\cdot f(x) = 0$，**不是**梯度 $DL(x) = 0$（后者只是 $L$ 的临界点，通常比 $D_U$ 小得多；例如有阻尼单摆取 $U = \mathbb{R}^2$ 时，$D_U$ 是整条直线 $y = 0$，而 $DL = 0$ 只有孤立点 $(k\pi, 0)$）。

> [!question] 🧭 入手
> - **最自然的想法**：把 [[#^th-4-11|Th 4.11]] 渐近稳定证明里的「聚点论证」从平衡点中抽离出来——正半轨线停留在紧集 $K \subset U$ 里，所以 $\omega$-极限集 $\omega(x) \subset K$ 非空、紧、不变，而且 $\operatorname{dist}(\phi_t(x), \omega(x)) \to 0$；单调有下界的 $L(\phi_t(x))$ 收敛到常数 $\ell$，故 $L$ 在 $\omega(x)$ 上恒为 $\ell$，沿 $\omega(x)$ 中的解求导立得 $DL\cdot f = 0$，从而 $\omega(x) \subset M$。
> - **为什么会这么想**：当 $\dot{L}$ 只满足 $\le 0$ 时，轨线穿过 $D_U = \{\dot{L} = 0\}$ 的那一刻高度暂时不降，但如果非平衡轨线无法一直待在 $D_U$ 里，高度迟早还要继续掉；把轨线最终贴近的全部聚点收拢成不变集 $\omega(x)$，就把长时间行为变成了一个更好查的问题：哪些解在自己的**整个**最大存在区间里（正向、反向都算）都满足 $DL(x(t))\cdot f(x(t)) \equiv 0$。只查某一点附近，或只查正向的一段，都不够。
> - **为什么不选别的路**：对有阻尼单摆这类平衡点问题，诚然也可以验证「非常值解只在孤立时刻经过 $y = 0$」，从而直接满足 [[#^def-4-10|Déf 4.10]] 里的「沿解严格递减」并套用 [[#^th-4-11|Th 4.11]]；但那样每次都要单独说明解不会在一段时间里一直满足 $\dot{L} = 0$，也处理不了极限环这类非单点吸引子（沿周期轨道 $L$ 不可能严格递减，[[#^th-4-11|Th 4.11]] 的渐近稳定部分用不上）。LaSalle 原理把两件事一次打通，还省去了 $L$ 的正定性假设。

整个证明只有三步，先顺着这三步自己试着推，再展开折叠框核对细节：
1. 由紧集延拓得 $t_+(x) = +\infty$，并由 $K$ 的紧性证 $\omega(x) \subset K$ 非空且 $\operatorname{dist}(\phi_t(x), \omega(x)) \to 0$。
2. 对任意 $y \in \omega(x)$ 与 $s \in I_y$，用流公式与流的连续性证 $\phi_s(y) \in \omega(x)$（即 $\omega(x)$ 是不变集）。
3. 由 $L(\phi_t(x))$ 递减有下界得极限 $\ell$，推出 $L$ 在 $\omega(x)$ 上恒为 $\ell$，对时间求导即得 $\omega(x) \subset D_U$，从而 $\omega(x) \subset M$。

> [!note]- 折叠证明：LaSalle 不变原理（Th 4.12）
> 先证 **（Loc）**。设 $x \in U$ 的正半轨线停留在紧集 $K \subset U \subset \Omega$ 内。由 [[EDO-2026-02-最大解与生命期#^cor-1-12|第 2 篇 Cor 1.12]]（留在紧集推延拓到时间上界），立即得到 $t_+(x) = +\infty$，且对一切 $t \ge 0$ 有 $\phi_t(x) \in K$。
>
> **第 1 步（$\omega(x)$ 非空且轨线与它的距离趋于 $0$）**：因为序列 $(\phi_n(x))_{n \ge 1}$ 落在紧集 $K$ 内，必有收敛子列，其极限属于 $\omega(x) \cap K$，故 $\omega(x)$ 非空；且因 $K$ 闭，一切极限点都满足 $\omega(x) \subset K$。
>
> 接着证 $\lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), \omega(x)) = 0$。反证：若不趋于 $0$，则存在 $\eta > 0$ 与一列时刻 $s_k \to +\infty$ 使 $\operatorname{dist}(\phi_{s_k}(x), \omega(x)) \ge \eta$。因为 $\phi_{s_k}(x) \in K$ 且 $K$ 紧，可抽出收敛子列 $\phi_{s_{k_j}}(x) \to \bar{y} \in K$。按定义 $\bar{y} \in \omega(x)$，从而 $\operatorname{dist}(\phi_{s_{k_j}}(x), \omega(x)) \le \lVert \phi_{s_{k_j}}(x) - \bar{y}\rVert \to 0$，与 $\ge \eta$ 矛盾。
>
> **第 2 步（$\omega(x)$ 是不变集）**：任取 $y \in \omega(x)$ 与任意时刻 $s \in I_y$（无论 $s$ 正负）。由 $y \in \omega(x)$，存在时刻列 $t_k \to +\infty$ 使 $\phi_{t_k}(x) \to y$。因为 $s \in I_y$，由 [[EDO-2026-07-流与线性化#^cor-4-4|第 7 篇 Cor 4.4]]（$\Omega_s$ 是开集）与 [[EDO-2026-07-流与线性化#^cor-4-5|Cor 4.5]]（$\phi_s$ 在 $\Omega_s$ 上连续），对充分大的 $k$，同时有 $\phi_{t_k}(x) \in \Omega_s$ 与 $t_k + s \ge 0$。由 [[EDO-2026-07-流与线性化#^prop-4-2|第 7 篇 Prop 4.2]]（流公式），
>
> $$
> \phi_{t_k + s}(x) = \phi_s\bigl(\phi_{t_k}(x)\bigr) \xrightarrow[k \to \infty]{} \phi_s(y).
> $$
>
> 又因为 $t_k + s \to +\infty$，按定义立刻有 $\phi_s(y) \in \omega(x)$。这就证明了 $\omega(x)$ 是关于流 $\phi$ 的不变集（事实上 $\omega(x) = \bigcap_{T \ge 0}\overline{\{\phi_t(x) : t \ge T\}}$ 作为闭集之交也是闭集，从而是紧不变集，由 [[EDO-2026-07-流与线性化#^prop-compact-pos-inv|第 7 篇紧不变集性质]] 可知对一切 $y \in \omega(x)$ 都有 $I_y = \mathbb{R}$）。
>
> **第 3 步（$\omega(x) \subset D_U$，从而 $\omega(x) \subset M$）**：因为对所有 $t \ge 0$ 都有 $\phi_t(x) \in K \subset U$，按前提有 $\frac{d}{dt}L(\phi_t(x)) = DL(\phi_t(x))\cdot f(\phi_t(x)) \le 0$，故 $t \mapsto L(\phi_t(x))$ 在 $[0, +\infty[$ 上单调不增。又因 $L$ 在紧集 $K$ 上连续，函数 $L(\phi_t(x))$ 有下界，因此有限极限 $\ell := \lim_{t \to +\infty} L(\phi_t(x))$ 存在。
>
> 对任意 $y \in \omega(x)$，取 $t_k \to +\infty$ 使 $\phi_{t_k}(x) \to y$，由 $L$ 的连续性得 $L(y) = \lim_{k \to \infty} L(\phi_{t_k}(x)) = \ell$，即 $L$ 在整个 $\omega(x)$ 上恒为常数 $\ell$。再由第 2 步的不变性，对一切 $s \in I_y$ 都有 $\phi_s(y) \in \omega(x)$，因此函数 $s \mapsto L(\phi_s(y)) \equiv \ell$ 是常数；在 $s = 0$ 处求导得
>
> $$
> DL(y)\cdot f(y) = \frac{d}{ds}L\bigl(\phi_s(y)\bigr)\Big|_{s = 0} = 0,
> $$
>
> 即 $y \in D_U$。于是 $\omega(x)$ 是含于 $D_U$ 中的非空不变集，按 $M$ 的极大性必有 $\omega(x) \subset M$。最后由 $0 \le \operatorname{dist}(\phi_t(x), M) \le \operatorname{dist}(\phi_t(x), \omega(x)) \to 0$，即得 $\lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), M) = 0$。
>
> 再证 **（Glob）**：任取 $x \in \Omega$，令 $c := L(x)$。因为 $U = \Omega$ 且 $DL\cdot f \le 0$ 在 $\Omega$ 上处处成立，正半轨线始终满足 $L(\phi_t(x)) \le c$，即停留在下水平集 $L_c$ 内。由前提 $L_c$ 是 $\Omega$ 的紧子集，直接取 $K = L_c$ 套用（Loc），即得 $t_+(x) = +\infty$、$\varnothing \neq \omega(x) \subset M \cap L_c$ 以及 $\lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), \omega(x)) = \lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), M) = 0$。$\blacksquare$

把 [[#^th-4-12|Th 4.12]] 落回平衡点判稳，就得到做题最常套用的推论：

> [!info] 📐 推论（LaSalle 渐近稳定判别）
> 设 $U \subset \Omega$ 为平衡点 $x_0$ 的开邻域，$L \in C^1(U, \mathbb{R})$ 是 $x_0$ 处的局部 Lyapunov 函数（满足严格极小且 $DL\cdot f \le 0$ 于 $U$），$M$ 为 $D_U = \{y \in U : DL(y)\cdot f(y) = 0\}$ 中的最大不变集。
> 1. 如果 $M = \{x_0\}$，则 $x_0$ 是**局部渐近稳定的**。
> 2. 更一般地，如果 $K \subset U$ 是**紧的正不变集**且 $M \cap K \subset \{x_0\}$，则整个 $K$ 都含于 $x_0$ 的吸引域内。

^cor-lasalle-las

**证明**：第 1 条由 [[#^th-4-11|Th 4.11]] 先保证 $x_0$ 稳定——因而对充分小的闭球 $\overline{B}(x_0, \varepsilon') \subset U$，从足够小的邻域 $B(x_0, \delta)$ 出发的正半轨线都停留在紧集 $K = \overline{B}(x_0, \varepsilon') \subset U$ 内；再套 [[#^th-4-12|Th 4.12]]（Loc）得 $\lim_{t \to +\infty}\lVert \phi_t(x) - x_0\rVert = \lim_{t \to +\infty}\operatorname{dist}(\phi_t(x), \{x_0\}) = 0$。第 2 条中，对任意 $x \in K$，由正不变性与 $K$ 紧知正半轨线停留在 $K \subset U$ 中，由 [[#^th-4-12|Th 4.12]]（Loc）直接得 $\omega(x)$ 非空、$\omega(x) \subset M \cap K \subset \{x_0\}$ 且 $\operatorname{dist}(\phi_t(x), \omega(x)) \to 0$；故只能有 $\omega(x) = \{x_0\}$，从而 $\lVert \phi_t(x) - x_0\rVert = \operatorname{dist}(\phi_t(x), \omega(x)) \to 0$。$\blacksquare$

用 [[#^th-4-12|Th 4.12]] 时有两条硬边界必须记牢：
- **（Loc）里的「紧集 $K$」绝对不能省**：在 [[#^ce-noncompact-sublevel|反例 2]] 里，取 $U = \mathbb{R}^2$ 时 $D_U = \{0\}$、$M = \{0\}$，从 $(10, 1)$ 出发的整条正半轨线永远留在 $U$ 内，却因不落在任何紧集里而逃向无穷，不趋于 $M$。
- **「趋于 $M$」指的是距离 $\operatorname{dist}(\phi_t(x), M) \to 0$，不保证轨线收敛到 $M$ 中的某一个点**。下面这道经典极限环例子同时展示了这件事，以及 $L$ 根本不必在任何平衡点正定。

> [!example] 📝 例题（单位圆极限环：不要求正定，且距离趋于 $M$ 不等于收敛到单点）
> 考察 $\mathbb{R}^2$ 上的自治系统
>
> $$
> \begin{cases}
> x' = x(1 - x^2 - y^2) - y, \\
> y' = y(1 - x^2 - y^2) + x.
> \end{cases}
> $$
>
> 借助函数 $V(x, y) := \frac{1}{4}(1 - x^2 - y^2)^2$ 与 [[#^th-4-12|LaSalle 不变原理]]，分析一切非零初值解的渐近行为，并说明这些解是否收敛到平面上的某一点。

^ex-limit-cycle

> [!success]- 提示与答案
> **答案速览**：$V$ 在整个单位圆 $S^1$ 上为零（不是任何平衡点的正定 Lyapunov 函数），沿解满足 $\dot{V} = -(1 - r^2)^2 r^2 \le 0$ 且下水平集全紧。$D_{\mathbb{R}^2}$ 中最大不变集是 $M = \{(0, 0)\} \cup S^1$。任何非零初值的解都与原点保持正距离，因而距离单位圆趋于 $0$（$\operatorname{dist}(\phi_t(x_0, y_0), S^1) \to 0$），但极角以常角速度 $\theta' \equiv 1$ 持续旋转，解永远绕圈，不收敛到任何单点。
>
> **第 1 步（核对 LaSalle 全局条件与求 $M$）**：记 $r^2 := x^2 + y^2$。先算极径平方的导数：
>
> $$
> (r^2)' = 2(x x' + y y') = 2r^2(1 - r^2).
> $$
>
> 对光滑函数 $V(x, y) = \frac{1}{4}(1 - r^2)^2$ 沿解求导，得
>
> $$
> DV(x, y)\cdot f(x, y) = -\frac{1}{2}(1 - r^2)(r^2)' = -(1 - r^2)^2 r^2 \le 0, \qquad \forall\, (x, y) \in \mathbb{R}^2.
> $$
>
> 对任意 $c \in \mathbb{R}$，若 $c < 0$ 则下水平集 $V_c = \varnothing$（紧）；若 $c \ge 0$，由 $\frac{1}{4}(1 - r^2)^2 \le c$ 得 $r^2 \le 1 + 2\sqrt{c}$，故 $V_c$ 是 $\mathbb{R}^2$ 中的闭有界集，即紧集。于是 [[#^th-4-12|Th 4.12]]（Glob）适用，且零导数集为
>
> $$
> D_{\mathbb{R}^2} = \bigl\{(x, y) \in \mathbb{R}^2 : (1 - r^2)^2 r^2 = 0\bigr\} = \{(0, 0)\} \cup S^1,
> $$
>
> 其中 $S^1 = \{x^2 + y^2 = 1\}$ 是单位圆。验证不变性：$(0, 0)$ 是平衡点；从 $S^1$ 上任意点出发时 $r(0) = 1$，而 $r(t) \equiv 1$ 是 $(r^2)' = 2r^2(1 - r^2)$ 的常值解（具体给出 $x(t) = \cos(t + \theta_0),\ y(t) = \sin(t + \theta_0)$），故 $S^1$ 本身也是不变集。因此 $D_{\mathbb{R}^2}$ 中最大不变集就是 $M = \{(0, 0)\} \cup S^1$。
>
> **第 2 步（排除原点并说明永不收敛到单点）**：任取非零初值 $(x_0, y_0) \neq (0, 0)$，记 $r_0 := \sqrt{x_0^2 + y_0^2} > 0$。标量自治方程 $u' = 2u(1 - u)$ 有常值解 $u \equiv 0$ 与 $u \equiv 1$：
> - 若 $r_0 \ge 1$，由一维解的唯一性，$r(t)^2$ 不会下穿 $1$，故对一切 $t \ge 0$ 有 $r(t) \ge 1$；
> - 若 $0 < r_0 < 1$，由唯一性，$r(t)^2$ 始终留在 $]0, 1[$ 内，此时 $(r^2)' = 2r^2(1 - r^2) > 0$，故 $r(t)$ 严格递增，对一切 $t \ge 0$ 有 $r(t) \ge r_0$。
>
> 综合得对一切 $t \ge 0$ 均有 $r(t) \ge \min\{r_0, 1\} > 0$，因此原点 $(0, 0)$ 不属于 $\omega(x_0, y_0)$。结合 $\omega(x_0, y_0) \subset M = \{(0, 0)\} \cup S^1$，立得 $\omega(x_0, y_0) \subset S^1$，从而 $0 \le \operatorname{dist}(\phi_t(x_0, y_0), S^1) \le \operatorname{dist}(\phi_t(x_0, y_0), \omega(x_0, y_0)) \to 0$（等价于 $r(t) \to 1$）。
>
> 然而考察极角变化率：
>
> $$
> \theta'(t) = \frac{x y' - y x'}{r^2} = \frac{x\bigl(y(1 - r^2) + x\bigr) - y\bigl(x(1 - r^2) - y\bigr)}{r^2} = \frac{x^2 + y^2}{r^2} \equiv 1.
> $$
>
> 极角按 $\theta(t) = \theta_0 + t$ 持续匀速逆时针旋转，轨线贴着单位圆绕行不止，绝不会收敛到 $S^1$ 上的任何单个点。

> [!summary] 🔁 第 3 节总结
> - **核心手法**：拿 $\omega$-极限集收集长时间聚点，借助紧性得不变性与 $L \equiv \ell$，再求导把聚点压进 $D_U = \{DL\cdot f = 0\}$ 的最大不变集 $M$。
> - **什么时候想到它**：算出的 $\langle \nabla L, f\rangle$ 只是 $\le 0$（在一片曲线或超曲面上为零），或者系统收敛到周期轨道这类非单点集合时，直接联立 $x' = f(x)$ 与 $DL(x)\cdot f(x) = 0$ 找最大不变集 $M$。
> - **后面在哪再用**：紧接着 4.1 节用它几行证明梯度场孤立非极小临界点的不稳定性，6.1 节用它给有阻尼单摆圈出一块面积为 $16$、含于吸引域的区域。

---

## 4. 物理系统中的应用：梯度场与保守力

现在把前两节的工具放回两类经典的物理模型：只有势能下降的梯度场，以及动能加势能守恒的保守力场。在这两类系统里，势能和总机械能几乎现成就是 Lyapunov 函数，但边界前提同样藏着容易忽略的陷阱。

### 4.1 梯度场平衡点的完整判别

回到 1.1 节的梯度系统 $x'(t) = -\nabla V(x(t))$（$V \in C^2(\Omega, \mathbb{R})$），平衡点即临界点 $\nabla V(x_0) = 0$。有了 [[#^th-4-11|Th 4.11]] 与 [[#^th-4-12|Th 4.12]]，可以把三类情形一次讲清，并且看清「孤立临界点」这个容易漏掉的前提究竟起什么作用。

> [!info] 📐 命题（梯度场平衡点的稳定性判别）
> 设 $\Omega \subset \mathbb{R}^n$ 为开集，$V \in C^2(\Omega, \mathbb{R})$，$x_0 \in \Omega$ 是梯度系统 $x'(t) = -\nabla V(x(t))$ 的平衡点（即 $\nabla V(x_0) = 0$）。
> 1. 如果 $x_0$ 是 $V$ 的**严格局部极小点**，则 $x_0$ 是**稳定的**平衡点。
> 2. 如果 $x_0$ 既是 $V$ 的**严格局部极小点**又是**孤立临界点**，则 $x_0$ 是**局部渐近稳定的**。
> 3. 如果 $x_0$ 是 $V$ 的**孤立临界点**且**不是局部极小点**（例如局部极大点或鞍点），则 $x_0$ 是**不稳定的**。

^prop-gradient-stab

**证明**：
- **第 1 条**：因为 $x_0$ 是 $V$ 的严格局部极小点，存在 $x_0$ 的开邻域 $U \subset \Omega$ 使对一切 $x \in U \setminus \{x_0\}$ 都有 $V(x) > V(x_0)$。定义
  $$L(x) := V(x) - V(x_0), \qquad x \in U$$
  （注意这里必须减去常数 $V(x_0)$，才能满足 $L(x_0) = 0$）。显然 $L(x_0) = 0$、$U \setminus \{x_0\}$ 上 $L(x) > 0$，且在 $U$ 上处处有 $\langle \nabla L(x), -\nabla V(x)\rangle = -\lVert \nabla V(x)\rVert^2 \le 0$。故 $L$ 是 $x_0$ 处的局部 Lyapunov 函数，由 [[#^th-4-11|Th 4.11]] 得 $x_0$ 稳定。
- **第 2 条**：若 $x_0$ 还是孤立临界点，把上述开邻域 $U$ 缩小到除 $x_0$ 外不再含任何临界点，则在 $U \setminus \{x_0\}$ 上处处有 $\langle \nabla L(x), -\nabla V(x)\rangle = -\lVert \nabla V(x)\rVert^2 < 0$。故 $L$ 是局部严格 Lyapunov 函数，由 [[#^th-4-11|Th 4.11]]（Loc）得 $x_0$ 局部渐近稳定。
- **第 3 条**：因为 $x_0$ 是孤立临界点，取 $r_0 > 0$ 使开球 $U := B(x_0, r_0) \subset \Omega$ 中除 $x_0$ 外没有其他临界点，记紧闭球 $B := \overline{B}(x_0, r_0/2) \subset U$。反设 $x_0$ 稳定，则存在 $\delta > 0$ 使从 $B(x_0, \delta)$ 出发的解对所有 $t \ge 0$ 都停留在紧集 $B$ 中。因为 $x_0$ 不是 $V$ 的局部极小点，可取 $x \in B(x_0, \delta)$ 满足 $V(x) < V(x_0)$。对 $V \in C^1(U, \mathbb{R})$ 套用 [[#^th-4-12|Th 4.12]]（LaSalle 不变原理，Loc）：$U$ 上有 $DV\cdot(-\nabla V) = -\lVert\nabla V\rVert^2 \le 0$，零导数集 $D_U = \{y \in U : \nabla V(y) = 0\} = \{x_0\}$，故最大不变集 $M = \{x_0\}$，推出 $\lim_{t \to +\infty}\phi_t(x) = x_0$。然而 $V(\phi_t(x))$ 沿解单调不增，对一切 $t \ge 0$ 都有 $V(\phi_t(x)) \le V(x) < V(x_0)$；令 $t \to +\infty$ 由连续性得 $V(x_0) \le V(x) < V(x_0)$，矛盾。因此 $x_0$ 不稳定。$\blacksquare$

顺带说明两点：
- 一旦 $x_0$ 是孤立临界点，「局部极小点」自动就是「严格局部极小点」——若开邻域内另有 $x_1 \neq x_0$ 满足 $V(x_1) = V(x_0)$ 同取极小，则 $x_1$ 也是内点极小点、必有 $\nabla V(x_1) = 0$，与临界点孤立矛盾；因此上面第 2、3 条已穷尽一切孤立临界点。
- 当 Hessian 矩阵 $\operatorname{Hess} V(x_0)$ 可逆时，由逆函数定理应用在 $\nabla V$ 上可知 $x_0$ 自动是孤立临界点；此时雅可比矩阵 $Df(x_0) = -\operatorname{Hess} V(x_0)$ 实对称且无零特征值，平衡点也是双曲的，直接套 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇 Th 4.7]] 与 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-8|Th 4.8]] 同样立刻得出结论。

对于一般的 $C^2$ 势能 $V$，上面第 2 条与第 3 条里的「孤立临界点」能不能省掉？比如是不是只要 $x_0$ 不是局部极小点就一定不稳定？一维里就有 $C^2$ 的反例把这件事一次推翻。

> [!danger] ✗ 反例 3：非孤立临界点时，严格极大点可以稳定，严格极小点可以不渐近稳定
> 想让 $0$ 是势能 $V$ 的严格极大点却被挡成稳定平衡点，最直接的想法是在 $0$ 两侧放一列趋于 $0$ 的平衡点把解夹住，同时让导数 $V' = -f$ 在 $0$ 左侧 $\ge 0$、右侧 $\le 0$（只在这些平衡点处为零）并且 $V$ 在 $0$ 处仍是 $C^2$ 函数。在一维实轴 $\mathbb{R}$ 上定义
>
> $$
> f(x) := \begin{cases} x^3\sin^2\!\left(\dfrac{1}{x}\right), & x \neq 0, \\[8pt] 0, & x = 0, \end{cases}
> \qquad V(x) := -\int_0^x f(s)\,ds.
> $$
>
> 先核对正则性：在 $0$ 处差商 $\frac{f(x) - f(0)}{x} = x^2\sin^2(1/x) \to 0$，故 $f'(0) = 0$；当 $x \neq 0$ 时求导得
>
> $$
> f'(x) = 3x^2\sin^2\!\left(\frac{1}{x}\right) - x\sin\!\left(\frac{2}{x}\right) \xrightarrow[x \to 0]{} 0 = f'(0),
> $$
>
> 因此 $f \in C^1(\mathbb{R})$、$V \in C^2(\mathbb{R})$，对应梯度方程就是 $x' = -V'(x) = f(x)$。
>
> 再看 $V$ 在 $0$ 处的极值性质：当 $s > 0$ 时 $f(s) \ge 0$ 且不在任何非退化区间上恒为零，故对一切 $x > 0$ 有 $V(x) = -\int_0^x f(s)\,ds < 0 = V(0)$；当 $s < 0$ 时 $f(s) \le 0$ 且同样不在区间上恒为零，故对一切 $x < 0$ 有 $V(x) = \int_x^0 f(s)\,ds < 0 = V(0)$。因此 $0$ 是 $V$ 的**严格全局极大点**（绝不是局部极小点）。
>
> 然而对每个正整数 $k \ge 1$，点 $x_k^\pm := \pm\frac{1}{k\pi}$ 都满足 $f(x_k^\pm) = 0$，都是平衡点且趋于 $0$。任给 $\varepsilon > 0$，取正整数 $k$ 使 $\delta := \frac{1}{k\pi} < \varepsilon$。对任意初值 $x(0) \in \,]-\delta, \delta[\,$，由局部解的唯一性（[[EDO-2026-01-Cauchy问题与局部存在唯一性#^th-1-3|第 1 篇 Th 1.3]]），解不能穿过常值平衡解 $\pm\delta$，因此对一切 $t \in [0, t_+(x(0))[\,$ 始终留在紧区间 $[-\delta, \delta]$ 内，由 [[EDO-2026-02-最大解与生命期#^cor-1-12|第 2 篇 Cor 1.12]] 得 $t_+(x(0)) = +\infty$ 且 $\lvert x(t)\rvert < \delta < \varepsilon$。于是 $0$ 是**稳定**平衡点——这推翻了去掉「孤立临界点」后 [[#^prop-gradient-stab|4.1 节命题]] 第 3 条的断言。
>
> 把方程反号，考察 $x' = -f(x) = -x^3\sin^2(1/x)$，对应势能为 $\widetilde{V}(x) = -V(x) \in C^2(\mathbb{R})$：此时 $0$ 是 $\widetilde{V}$ 的**严格全局极小点**，由同一夹逼论证 $0$ 依然稳定，但任意小邻域内都有非零平衡点 $\pm\frac{1}{k\pi}$（它们的常值解永远停在原地不趋于 $0$），故 $0$ **不是**局部渐近稳定的——这同时推翻了去掉「孤立临界点」后第 2 条的断言。

^ce-grad-nonisolated

### 4.2 保守力场、Lagrange 稳定定理与非双曲性

下面换到牛顿力学里的保守系统：质量 $m > 0$ 的质点在开集 $\Omega \subset \mathbb{R}^n$ 中受保守力 $-\nabla V(x)$（势能 $V \in C^2(\Omega, \mathbb{R})$）驱动，服从二阶方程

$$
m x''(t) = -\nabla V(x(t)).
$$

引入速度 $v := x'$，按 [[EDO-2026-02-最大解与生命期#1. 高阶方程化为一阶方程组|第 2 篇第 1 节]] 化成相空间 $\Omega \times \mathbb{R}^n \subset \mathbb{R}^{2n}$ 上的一阶 $C^1$ 自治系统：

$$
\begin{pmatrix} x \\ v \end{pmatrix}' = f(x, v) := \begin{pmatrix} v \\ -\dfrac{1}{m}\nabla V(x) \end{pmatrix}.
$$

它的平衡点是速度为零且处在势能临界点的状态 $(x_0, 0)$（$\nabla V(x_0) = 0$）。没有摩擦耗散时，系统的总机械能 $E(x, v) := \frac{1}{2}m\lVert v\rVert^2 + V(x)$ 守恒。如果 $x_0$ 还是 $V$ 的严格局部极小点，$E - V(x_0)$ 就是 $(x_0, 0)$ 处现成的（非严格）Lyapunov 函数。

> [!info] 📐 命题（Lagrange 稳定定理，*Théorème de Lagrange*）
> 设 $m > 0$，$V \in C^2(\Omega, \mathbb{R})$。如果 $x_0 \in \Omega$ 是势能 $V$ 的**严格局部极小点**，则 $(x_0, 0)$ 是保守系统 $(x, v)' = \bigl(v, -\frac{1}{m}\nabla V(x)\bigr)$ 的**稳定**平衡点，但**不是**局部渐近稳定的平衡点。

^prop-lagrange-stab

**证明**：取 $x_0$ 的开邻域 $U_0 \subset \Omega$ 使对一切 $x \in U_0 \setminus \{x_0\}$ 有 $V(x) > V(x_0)$，在 $(x_0, 0)$ 的开邻域 $U := U_0 \times \mathbb{R}^n$ 上定义

$$
L(x, v) := E(x, v) - V(x_0) = \frac{1}{2}m\lVert v\rVert^2 + V(x) - V(x_0).
$$

因为 $m > 0$，两项都非负且同时为零当且仅当 $x = x_0$ 与 $v = 0$，故 $L(x_0, 0) = 0$ 且在 $U \setminus \{(x_0, 0)\}$ 上 $L(x, v) > 0$。计算梯度 $\nabla L(x, v) = (\nabla V(x),\ m v)$，沿向量场作内积得

$$
\langle \nabla L(x, v), f(x, v)\rangle = \langle \nabla V(x), v\rangle + \left\langle m v,\ -\frac{1}{m}\nabla V(x)\right\rangle \equiv 0.
$$

这正是能量守恒（$L$ 是 $U$ 上的首次积分，见 [[EDO-2026-07-流与线性化#^def-4-4|第 7 篇 Déf 4.4]]），满足 $\langle \nabla L, f\rangle \le 0$。于是 $L$ 是 $(x_0, 0)$ 处的局部 Lyapunov 函数，由 [[#^th-4-11|Th 4.11]] 得 $(x_0, 0)$ 稳定。

最后说明它不可能是局部渐近稳定的：由稳定性，对足够接近 $(x_0, 0)$ 的非平衡初值 $(x, v) \in U \setminus \{(x_0, 0)\}$，解对所有 $t \ge 0$ 留在 $U$ 内，因而沿解能量恒为正常数 $L(\phi_t(x, v)) \equiv L(x, v) > 0$。若 $\phi_t(x, v) \to (x_0, 0)$，由 $L$ 连续会推出 $0 = L(x_0, 0) = L(x, v) > 0$，矛盾。故 $(x_0, 0)$ 不是局部渐近稳定的。$\blacksquare$

为什么这条物理里最经典的稳定定理不能直接靠 [[EDO-2026-08-平衡点稳定性与线性化判别|第 8 篇]] 的线性化定理推出，而要搬出能量与 Lyapunov 函数？下面的教材练习算完雅可比矩阵的特征值，就立刻水落石出。

> [!example] 📝 练习 1（保守系统极小值平衡点的非双曲性）
> 设 $m > 0$，$V \in C^2(\Omega, \mathbb{R})$，$x_0 \in \Omega$ 是 $V$ 的局部极小点。证明 $(x_0, 0)$ 不是保守系统 $(x, v)' = \bigl(v, -\frac{1}{m}\nabla V(x)\bigr)$ 的双曲平衡点（见 [[EDO-2026-08-平衡点稳定性与线性化判别#^def-4-9|第 8 篇 Déf 4.9]]）。

^ex-conservative-nonhyp

> [!success]- 提示与答案
> **答案速览**：记 $H := \operatorname{Hess} V(x_0)$，因为 $x_0$ 是 $V$ 的局部极小点，$H$ 实对称且半正定。系统在 $(x_0, 0)$ 处的雅可比矩阵 $J = \begin{pmatrix}0 & I_n \\ -\frac{1}{m}H & 0\end{pmatrix}$ 的全部特征值形如 $\mu = \pm i\sqrt{\eta / m}$（$\eta \ge 0$ 为 $H$ 的特征值），实部全为零，故 $(x_0, 0)$ 不是双曲平衡点，线性化无法判别其稳定性。
>
> **完整推导**：记 $f(x, v) = \bigl(v,\ -\frac{1}{m}\nabla V(x)\bigr)$，因为 $V \in C^2$，在 $(x_0, 0)$ 处求雅可比矩阵得分块形式
>
> $$
> J := Df(x_0, 0) = \begin{pmatrix} 0 & I_n \\ -\dfrac{1}{m}H & 0 \end{pmatrix}, \qquad H := \operatorname{Hess} V(x_0) \in M_n(\mathbb{R}).
> $$
>
> 因为 $V \in C^2$，$H$ 是实对称矩阵；又因 $x_0$ 是 $V$ 的局部极小点，由二阶必要条件知 $H$ 半正定（$H \ge 0$），故 $H$ 的所有特征值 $\eta$ 都是非负实数（$\eta \ge 0$）。
>
> 设 $\mu \in \mathbb{C}$ 是 $J$ 的任意一个复特征值，$\binom{p}{q} \in \mathbb{C}^{2n} \setminus \{0\}$（$p, q \in \mathbb{C}^n$）为对应特征向量。展开 $J\binom{p}{q} = \mu\binom{p}{q}$ 得
>
> $$
> q = \mu p, \qquad -\frac{1}{m}Hp = \mu q = \mu^2 p.
> $$
>
> 若 $p = 0$，则由第一式得 $q = 0$，与特征向量非零矛盾，故 $p \neq 0$。于是第二式表明 $p$ 是 $H$ 的特征向量，对应的特征值为 $\eta := -m\mu^2$。因为 $H$ 实对称半正定且 $m > 0$，必有 $\eta \ge 0$，从而 $\mu^2 = -\frac{\eta}{m} \le 0$，解得
>
> $$
> \mu = \pm i\sqrt{\frac{\eta}{m}} \in i\mathbb{R}.
> $$
>
> 因此 $J$ 的**所有**复特征值实部均为 $0$，$(x_0, 0)$ 不是双曲平衡点（[[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇 Th 4.7]] 与 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-8|Th 4.8]] 均无法给出结论）。

---

## 5. 线性 Lyapunov 方程与重证线性化判别定理

物理系统有现成的能量可拿，但一般非线性方程未必看得出物理背景。如果平衡点处的线性化矩阵 $A = Df(x_0)$ 已经是 Hurwitz 矩阵（全部特征值实部严格为负），有没有一套完全机械的办法，直接造出一个二次型严格 Lyapunov 函数 $L(x) = x^T P x$？这一节先把线性情形的充要定理证完，再用它反过来给 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇 Th 4.7]] 一个极短的新证明。

### 5.1 Hurwitz 矩阵与线性 Lyapunov 方程（Th 4.13）

考察常系数线性方程 $x'(t) = Ax(t)$（$A \in M_n(\mathbb{R})$）。下面约定：对实对称矩阵 $S = S^T \in M_n(\mathbb{R})$，记 $S > 0$ 表示 $S$ **正定**（对一切 $x \in \mathbb{R}^n \setminus \{0\}$ 有 $x^T S x > 0$），记 $S < 0$ 表示 $S$ **负定**（即 $-S > 0$）。

试取对称正定矩阵 $P = P^T > 0$，定义二次型 $L(x) := x^T P x$。它显然满足 $L(0) = 0$、非零点 $L(x) > 0$ 以及径向无界。沿方程 $x' = Ax$ 求导，仔细展开转置：

$$
\dot{L}(x) = (Ax)^T P x + x^T P(Ax) = x^T A^T P x + x^T P A x = 2x^T P A x = x^T(A^T P + PA)x.
$$

这里留意中间这一步的矩阵顺序：因为 $x^T A^T P x$ 是实数，等于自身的转置 $x^T P^T A x = x^T P A x$，所以合并后是 $2x^T P A x$（$P$ 在 $A$ 左边），不能反写成 $2x^T A P x$——当 $A$ 不对称且与 $P$ 不交换时，$x^T A P x = x^T P A^T x$ 一般不等于 $x^T P A x$。

由此看到，$L(x) = x^T P x$ 满足非原点处 $\dot{L}(x) < 0$，等价于对称矩阵 $A^T P + PA$ 负定，即 $A^T P + PA < 0$。下面的核心定理把这件事和矩阵的 Hurwitz 性质完全等价起来。

> [!info] 📐 Th 4.13（Hurwitz 矩阵与线性 Lyapunov 方程，*équation de Lyapunov*）
> 设 $A \in M_n(\mathbb{R})$。以下三条命题等价：
> - **(i)** $A$ 是 **Hurwitz 矩阵**（即 $A$ 的全部复特征值实部严格为负）；
> - **(ii)** 存在实对称正定矩阵 $P = P^T > 0$，满足 $A^T P + PA < 0$；
> - **(iii)** 对任意实对称正定矩阵 $Q = Q^T > 0$，存在唯一的实对称正定矩阵 $P = P^T > 0$，满足**线性 Lyapunov 方程**
>   $$
>   A^T P + PA = -Q.
>   $$
>   （而且该解在整个矩阵空间 $M_n(\mathbb{R})$ 中唯一，不必事先假设解对称或正定。）

^th-4-13

> [!question] 🧭 入手
> - **最自然的想法**：把三条命题连成一条三步循环来证——由 Lyapunov 方程可解推负定矩阵不等式（直接取 $Q = I_n$）；由 $A^T P + PA < 0$ 推 $A$ 为 Hurwitz 矩阵（取复特征向量 $v$，用共轭转置 $v^* = \bar{v}^T$ 从两边夹乘 $A^T P + PA$，直接读出 $2(\operatorname{Re}\lambda)\,v^* P v = v^*(A^T P + PA)v < 0$）；由 $A$ 为 Hurwitz 矩阵构造反常积分 $P = \int_0^{+\infty} e^{sA^T} Q e^{sA}\,ds$，对被积函数求导再积分，一步同时拿下方程和唯一性。
> - **为什么会这么想**：先假定 $A^T P + PA = -Q$ 已经成立，那么沿线性解 $e^{sA}x$ 求导就有 $\frac{d}{ds}\bigl((e^{sA}x)^T P (e^{sA}x)\bigr) = -(e^{sA}x)^T Q (e^{sA}x)$；只要 $A$ 是 Hurwitz 矩阵，解在无穷远处归零，从 $0$ 积到 $+\infty$ 立刻反推出 $x^T P x = \int_0^{+\infty} (e^{sA}x)^T Q (e^{sA}x)\,ds$。这个积分公式并非凭空猜出，而是由微积分基本定理反推出来的唯一候选。
> - **为什么不选别的路**：也可以把 $A^T P + PA = -Q$ 看成 $n(n + 1)/2$ 元线性方程组，但这很难一眼看出解的正定性；也可以在「负定不等式推 Hurwitz」时通过衰减不等式 $\dot{L} \le -\beta L$ 绕回 [[EDO-2026-08-平衡点稳定性与线性化判别#^prop-4-6|第 8 篇 Prop 4.6]]、或在「Hurwitz 推方程可解」时构造截断积分 $P(t)$ 满足的矩阵微分方程 $\dot{P} = A^T P + PA + Q$ 再取极限——这两条路都走得通（保留在紧跟其后的两道练习里），但复特征向量与直接求导积分把主线证明压得最短。

下面直接展开三步短证明。

**证明**：
- **（iii）$\implies$（ii）**：在（iii）中取 $Q := I_n > 0$，所得 $P = P^T > 0$ 满足 $A^T P + PA = -I_n < 0$。
- **（ii）$\implies$（i）**：设 $P = P^T > 0$ 且 $A^T P + PA < 0$，定义实对称正定矩阵 $Q := -(A^T P + PA) > 0$。任取 $A$ 的一个复特征值 $\lambda \in \mathbb{C}$ 与对应的非零复特征向量 $v = a + ib \in \mathbb{C}^n$（$a, b \in \mathbb{R}^n$ 不同时为零），记共轭转置 $v^* := \bar{v}^T = a^T - ib^T$。因为 $P$ 实对称，有 $b^T P a = a^T P b$，展开得
  $$
  v^* P v = (a^T - ib^T)P(a + ib) = a^T P a + b^T P b + i(a^T P b - b^T P a) = a^T P a + b^T P b > 0;
  $$
  同理 $v^* Q v = a^T Q a + b^T Q b > 0$。现在从两边计算 $v^*(A^T P + PA)v$（因 $A$ 为实矩阵，有 $(Av)^* = v^* \bar{A}^T = v^* A^T$）：
  $$
  -v^* Q v = v^*(A^T P + PA)v = (Av)^* P v + v^* P(Av) = (\bar{\lambda} + \lambda)\,v^* P v = 2(\operatorname{Re}\lambda)\,v^* P v.
  $$
  两边除以 $2 v^* P v > 0$，得 $\operatorname{Re}\lambda = -\dfrac{v^* Q v}{2 v^* P v} < 0$。因此 $A$ 是 Hurwitz 矩阵。
- **（i）$\implies$（iii）**：设 $A$ 是 Hurwitz 矩阵（即 $E^s = \mathbb{R}^n$），任给 $Q = Q^T > 0$。
  - *积分收敛*：由 [[EDO-2026-06-线性系统解的形式与渐近行为#^th-3-9|第 6 篇 Th 3.9]]（稳定子空间的指数上界），存在常数 $C > 0$ 与 $\alpha > 0$，使对一切 $s \ge 0$ 有 $\lVert e^{sA}\rVert \le C e^{-\alpha s}$。因欧氏算子范数满足 $\lVert B^T\rVert = \lVert B\rVert$，且 $(e^{sA})^T = e^{sA^T}$，同样有 $\lVert e^{sA^T}\rVert \le C e^{-\alpha s}$。于是
    $$
    \bigl\lVert e^{sA^T} Q e^{sA}\bigr\rVert \le C^2\lVert Q\rVert e^{-2\alpha s}, \qquad \forall\, s \ge 0,
    $$
    从而反常矩阵积分
    $$
    P := \int_0^{+\infty} e^{sA^T} Q e^{sA}\,ds
    $$
    在 $M_n(\mathbb{R})$ 中绝对收敛。
  - *对称与正定*：因为 $(e^{sA^T} Q e^{sA})^T = e^{sA^T} Q^T e^{sA} = e^{sA^T} Q e^{sA}$，积分后仍有 $P^T = P$。对任意非零向量 $x \in \mathbb{R}^n \setminus \{0\}$，连续函数 $s \mapsto (e^{sA}x)^T Q (e^{sA}x)$ 在 $[0, +\infty[$ 上非负，且在 $s = 0$ 处等于 $x^T Q x > 0$，故 $x^T P x = \int_0^{+\infty}(e^{sA}x)^T Q (e^{sA}x)\,ds > 0$。因此 $P = P^T > 0$。
  - *满足 Lyapunov 方程*：由 [[EDO-2026-05-矩阵指数及其计算#^prop-3-1|第 5 篇 Prop 3.1]]（矩阵指数逐项求导与可交换性），对一切 $s \ge 0$ 有
    $$
    \frac{d}{ds}\bigl(e^{sA^T} Q e^{sA}\bigr) = A^T e^{sA^T} Q e^{sA} + e^{sA^T} Q e^{sA} A.
    $$
    两边从 $0$ 积到任意 $T > 0$，并把常矩阵 $A^T, A$ 提到积分号外：
    $$
    e^{TA^T} Q e^{TA} - Q = A^T\!\left(\int_0^T e^{sA^T} Q e^{sA}\,ds\right) + \left(\int_0^T e^{sA^T} Q e^{sA}\,ds\right)A.
    $$
    令 $T \to +\infty$：左边 $e^{TA^T} Q e^{TA} \to 0$，故左边趋于 $-Q$；右边趋于 $A^T P + PA$。即得 $A^T P + PA = -Q$。
  - *唯一性（对任意矩阵解均成立）*：设任意矩阵 $M \in M_n(\mathbb{R})$（无需假设对称或正定）满足 $A^T M + MA = -Q$。两边左乘 $e^{sA^T}$、右乘 $e^{sA}$，再利用求导法则得
    $$
    \frac{d}{ds}\bigl(e^{sA^T} M e^{sA}\bigr) = e^{sA^T}(A^T M + MA)e^{sA} = -e^{sA^T} Q e^{sA}.
    $$
    两边从 $0$ 积到 $T > 0$ 得 $e^{TA^T} M e^{TA} - M = -\int_0^T e^{sA^T} Q e^{sA}\,ds$。令 $T \to +\infty$，因 $\lVert e^{TA^T} M e^{TA}\rVert \le C^2\lVert M\rVert e^{-2\alpha T} \to 0$，立得 $-M = -P$，即 $M = P$。$\blacksquare$

把这里的积分矩阵 $P$ 和 [[EDO-2026-08-平衡点稳定性与线性化判别#^lem-adapted-ip|第 8 篇适配内积引理]] 放在一起对照，就能看清两篇的内在衔接：只要实数 $\beta$ 大于 $A$ 的全部特征值实部（即 $A - \beta I$ 是 Hurwitz 矩阵），反常积分 $P_\beta = \int_0^{+\infty} e^{t(A - \beta I)^T} e^{t(A - \beta I)}\,dt$ 就收敛，并满足 $(A - \beta I)^T P_\beta + P_\beta(A - \beta I) = -I_n$，展开即 $A^T P_\beta + P_\beta A = -(I_n - 2\beta P_\beta)$。这是同一种积分构造，但参数不同：
- 当 $A$ 是 Hurwitz 矩阵且取 $\beta = 0$ 时，$P_0$ 就是本定理中取 $Q = I_n$ 的解 $A^T P_0 + P_0 A = -I_n$；
- 当 $A$ 是 Hurwitz 矩阵、像第 8 篇证明 Th 4.7 那样取满足 $\max\operatorname{Re}\lambda < -\alpha < 0$ 的 $\beta = -\alpha < 0$ 时，积分依然收敛，$P_{-\alpha}$ 对应右端为 $Q = I_n + 2\alpha P_{-\alpha} > 0$ 的 Lyapunov 方程；当 $\alpha > 0$ 时两个方程的右端 $-I_n$ 与 $-(I_n + 2\alpha P_{-\alpha})$ 不同，因此 $P_{-\alpha}$ 与 $P_0$ 一定不是同一个矩阵。

下面两道练习补全另一条常见证法里的两个关键追问：用衰减微分不等式证（ii）$\Rightarrow$（i），以及用矩阵微分方程的极限平衡点证（i）$\Rightarrow$（iii）。

> [!example] 📝 练习 2（用微分不等式从 $A^T P + PA < 0$ 推出 $A$ 为 Hurwitz 矩阵）
> 设 $P = P^T > 0$ 且 $Q := -(A^T P + PA) > 0$。记 $\lambda_m(Q) > 0$ 为 $Q$ 的最小特征值、$\lambda_M(P) > 0$ 为 $P$ 的最大特征值，令 $\beta := \frac{\lambda_m(Q)}{\lambda_M(P)} > 0$。沿线性系统 $x'(t) = Ax(t)$ 的任意解定义 $L(x) := x^T P x$，已知
>
> $$
> \dot{L}(x) = -x^T Q x \le -\lambda_m(Q)\lVert x\rVert^2 \le -\beta L(x).
> $$
>
> 证明对一切 $t \ge 0$ 有 $L(x(t)) \le e^{-\beta t} L(x(0))$，并由此推出 $A$ 是 Hurwitz 矩阵。

^ex-lyap-decay

> [!success]- 提示与答案
> **答案速览**：对微分不等式 $\dot{L} + \beta L \le 0$ 乘积分因子 $e^{\beta t}$ 求导即得 $L(x(t)) \le e^{-\beta t} L(x(0))$；再用 $\lambda_m(P)\lVert x\rVert^2 \le L(x)$ 推出每条解都趋于 $0$（$E^s = \mathbb{R}^n$），由 [[EDO-2026-08-平衡点稳定性与线性化判别#^prop-4-6|第 8 篇 Prop 4.6]] 得 $A$ 为 Hurwitz 矩阵。
>
> **完整推导**：记 $u(t) := L(x(t))$。对 $t \ge 0$ 乘上积分因子 $e^{\beta t} > 0$ 并求导：
>
> $$
> \frac{d}{dt}\bigl(e^{\beta t} u(t)\bigr) = e^{\beta t}\bigl(u'(t) + \beta u(t)\bigr) \le 0.
> $$
>
> 因此 $t \mapsto e^{\beta t} u(t)$ 在 $[0, +\infty[$ 上单调不增，对一切 $t \ge 0$ 有 $e^{\beta t} u(t) \le u(0)$，即 $L(x(t)) \le e^{-\beta t} L(x(0))$（注意 [[EDO-2026-02-最大解与生命期#^lem-1-14|第 2 篇 Gronwall 引理]] 要求常数 $c \ge 0$，这里是 $-\beta < 0$，不能直接套用，所以改乘积分因子）。
>
> 又因为 $P = P^T > 0$，其最小特征值 $\lambda_m(P) > 0$ 满足 $\lambda_m(P)\lVert x\rVert^2 \le x^T P x = L(x)$。于是对一切初值 $x(0) \in \mathbb{R}^n$ 和一切 $t \ge 0$，均有
>
> $$
> \lVert x(t)\rVert^2 \le \frac{L(x(t))}{\lambda_m(P)} \le \frac{L(x(0))}{\lambda_m(P)}e^{-\beta t} \xrightarrow[t \to +\infty]{} 0.
> $$
>
> 这说明每个初值 $x(0) \in \mathbb{R}^n$ 都属于稳定子空间 $E^s$（见 [[EDO-2026-06-线性系统解的形式与渐近行为#^th-3-9|第 6 篇 Th 3.9]]），即 $E^s = \mathbb{R}^n$；对照 [[EDO-2026-08-平衡点稳定性与线性化判别#^prop-4-6|第 8 篇 Prop 4.6]]，$A$ 的所有特征值实部严格为负，故 $A$ 是 Hurwitz 矩阵。

> [!example] 📝 练习 3（为什么自治方程解的极限必定是平衡点）
> 在 [[#^th-4-13|Th 4.13]] 的另一种证法中，记截断积分 $P(t) := \int_0^t e^{sA^T} Q e^{sA}\,ds$（$t \ge 0$）。先验证 $P(t)$ 满足矩阵自治方程 $\dot{P}(t) = A^T P(t) + P(t)A + Q$，再证明：当 $t \to +\infty$ 时若 $P(t) \to P$，则极限 $P$ 必然是该方程的平衡点，从而满足 $A^T P + PA = -Q$。

^ex-lyap-ode-eq

> [!success]- 提示与答案
> **答案速览**：先由微积分基本定理验证 $A^T P(t) + P(t)A = e^{tA^T} Q e^{tA} - Q = \dot{P}(t) - Q$；再证一条通用引理——对连续映射 $F : \Omega \to \mathbb{R}^d$，自治方程 $z' = F(z)$ 的解若在 $t \to +\infty$ 时收敛到 $p \in \Omega$，则必有 $F(p) = 0$（否则某分量导数最终保号且远离零，解会跑到无穷），套用到 $F(X) = A^T X + XA + Q$ 即得结论。
>
> **第 1 步（验证矩阵微分方程）**：由 $\frac{d}{ds}(e^{sA^T} Q e^{sA}) = A^T e^{sA^T} Q e^{sA} + e^{sA^T} Q e^{sA} A$，两边从 $0$ 积到 $t$，同时注意到 $\dot{P}(t) = e^{tA^T} Q e^{tA}$，立得
>
> $$
> A^T P(t) + P(t)A = \int_0^t \frac{d}{ds}\bigl(e^{sA^T} Q e^{sA}\bigr)\,ds = e^{tA^T} Q e^{tA} - Q = \dot{P}(t) - Q,
> $$
>
> 即 $\dot{P}(t) = A^T P(t) + P(t)A + Q$。
>
> **第 2 步（一般引理与结论）**：先证一般结论——设 $\Omega \subset \mathbb{R}^d$ 是开集，$F : \Omega \to \mathbb{R}^d$ 连续，$z : [0, +\infty[ \to \Omega$ 满足 $z'(t) = F(z(t))$，若 $\lim_{t \to +\infty} z(t) = p \in \Omega$，则 $F(p) = 0$。
>
> 反证：若 $F(p) \neq 0$，则存在某个分量 $i \in \{1, \dots, d\}$ 使 $c := F_i(p) \neq 0$。因为 $F$ 连续且 $z(t) \to p$，有 $z_i'(t) = F_i(z(t)) \to c$；于是存在 $T > 0$，使对一切 $t \ge T$ 都有 $z_i'(t)$ 与 $c$ 同号且 $\lvert z_i'(t)\rvert \ge \frac{\lvert c\rvert}{2}$。对任意 $t \ge T$ 积分得
>
> $$
> \lvert z_i(t) - z_i(T)\rvert = \left\lvert\int_T^t z_i'(s)\,ds\right\rvert \ge \frac{\lvert c\rvert}{2}(t - T) \xrightarrow[t \to +\infty]{} +\infty,
> $$
>
> 与 $z_i(t) \to p_i$（有界收敛）矛盾，故 $F(p) = 0$。
>
> 将该引理用于空间 $M_n(\mathbb{R}) \cong \mathbb{R}^{n^2}$ 上的连续映射 $F(X) := A^T X + XA + Q$ 及解 $P(t) \to P$，立得 $A^T P + PA + Q = 0$（在本题中也可以更直接地看出：$\dot{P}(t) = e^{tA^T} Q e^{tA} \to 0$，直接对微分方程两边令 $t \to +\infty$ 即得 $0 = A^T P + PA + Q$）。

### 5.2 用二次型 Lyapunov 函数重证 Th 4.7

[[#^th-4-13|Th 4.13]] 一到手，我们就能用最朴素的二次型 $L(x) = x^T P x$ 直接重证 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇 Th 4.7]]（雅可比矩阵为 Hurwitz 矩阵时，非线性平衡点局部渐近稳定）。先把线性化系统自身的验证写成一道小练习。

> [!example] 📝 练习 4（验证二次型是 Hurwitz 线性系统的全局严格 Lyapunov 函数）
> 设 $A := Df(0) \in M_n(\mathbb{R})$ 是 Hurwitz 矩阵，$P = P^T > 0$ 是线性 Lyapunov 方程 $A^T P + PA = -I_n$ 的唯一正定解（由 [[#^th-4-13|Th 4.13]] 给出）。验证 $L(x) := x^T P x$ 是常系数线性系统 $y'(t) = A y(t)$ 在原点处的全局严格 Lyapunov 函数，且满足 [[#^th-4-11|Th 4.11]]（Glob）的下水平集紧性条件。

^ex-lin-lyap-verify

> [!success]- 提示与答案
> **答案速览**：$P$ 正定保证 $L(0) = 0$、非零点 $L(x) > 0$ 且下水平集为闭有界椭球；求梯度 $\nabla L(x) = 2Px$ 并代入方程立得 $\langle \nabla L(x), Ax\rangle = -\lVert x\rVert^2 < 0$（$x \neq 0$），满足全部条件。
>
> **完整验证**：
> - **严格极小**：$L(0) = 0^T P 0 = 0$；因 $P = P^T > 0$，对一切 $x \neq 0$ 有 $L(x) = x^T P x > 0$。
> - **沿解严格递减**：因 $P$ 对称，对任意 $x, h \in \mathbb{R}^n$ 有 $DL(x)\cdot h = h^T P x + x^T P h = 2x^T P h = \langle 2Px, h\rangle$，故 $\nabla L(x) = 2Px$。代入 $y' = Ay$ 得
>   $$
>   \langle \nabla L(x), Ax\rangle = 2x^T P A x = x^T(A^T P + PA)x = -x^T I_n x = -\lVert x\rVert^2 < 0, \qquad \forall\, x \neq 0.
>   $$
> - **下水平集紧性**：记 $P$ 的最小特征值为 $\lambda_m(P) > 0$，则 $L(x) \ge \lambda_m(P)\lVert x\rVert^2 \to +\infty$（$\lVert x\rVert \to +\infty$），故每个 $L_c = \{x \in \mathbb{R}^n : x^T P x \le c\}$ 闭且有界，因而是 $\mathbb{R}^n$ 的紧子集。

现在把同一个 $L(x) = x^T P x$ 放回非线性方程 $x'(t) = f(x(t))$（$f \in C^1(\Omega, \mathbb{R}^n)$），几行就完成 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇 Th 4.7]] 的新证明。

**Th 4.7 的 Lyapunov 新证明**：作平移 $y = x - x_0$，不妨设平衡点 $x_0 = 0$，记 $A := Df(0)$。因 $A$ 是 Hurwitz 矩阵，由 [[#^th-4-13|Th 4.13]] 存在唯一 $P = P^T > 0$ 满足 $A^T P + PA = -I_n$。令 $L(x) := x^T P x$，则 $\nabla L(x) = 2Px$。

由 $f$ 在 $0$ 处可微且 $f(0) = 0$，写 $f(x) = Ax + r(x)$，其中当 $x \to 0$ 时 $\lVert r(x)\rVert = o(\lVert x\rVert)$。沿非线性向量场算内积，由 [[#^ex-lin-lyap-verify|练习 4]] 线性部分直接给出 $-\lVert x\rVert^2$：

$$
\langle \nabla L(x), f(x)\rangle = \langle 2Px, Ax\rangle + \langle 2Px, r(x)\rangle = -\lVert x\rVert^2 + 2\langle Px, r(x)\rangle.
$$

由 Cauchy–Schwarz 不等式，

$$
\bigl\lvert 2\langle Px, r(x)\rangle\bigr\rvert \le 2\lVert P\rVert\lVert x\rVert\lVert r(x)\rVert = o\bigl(\lVert x\rVert^2\bigr) \qquad (x \to 0).
$$

因为 $\Omega$ 是开集，可选取充分小的 $r_0 > 0$ 使开球 $U := B(0, r_0) \subset \Omega$ 且对一切 $x \in U$ 均有 $\lvert 2\langle Px, r(x)\rangle\rvert \le \frac{1}{2}\lVert x\rVert^2$。于是对一切 $x \in U \setminus \{0\}$，

$$
\langle \nabla L(x), f(x)\rangle \le -\lVert x\rVert^2 + \frac{1}{2}\lVert x\rVert^2 = -\frac{1}{2}\lVert x\rVert^2 < 0.
$$

因此 $L$ 在 $U$ 上是原点的局部严格 Lyapunov 函数，由 [[#^th-4-11|Th 4.11]]（Loc）立即得出 $0$ 局部渐近稳定。$\blacksquare$

比起 [[EDO-2026-08-平衡点稳定性与线性化判别#^th-4-7|第 8 篇]] 用适配范数加最大留球时刻 $t^*$ 的直接证明，这里之所以只剩几行，是因为「留球论证」「范数等价」和「紧集延拓」全被封装进了 [[#^th-4-11|Th 4.11]] 这台通用机器里；更实用的是，把上面 $\langle \nabla L, f\rangle < 0$ 的半径 $r_0$ 显式算出来，还能直接套 [[#^prop-basin-compact|2.2 节紧正不变集命题]] 圈出一块含于吸引域的解析椭圆。

---

## 6. 综合算例与全课串联

现在把全篇所有方法汇总到同一道贯穿模型——单摆——上，接续 [[EDO-2026-08-平衡点稳定性与线性化判别#^ex-damped-pendulum|第 8 篇有阻尼单摆例题]]，从头算完三步，把无阻尼情形、能量加 LaSalle 法与二次型 $x^T P x$ 法摆在同一张图上正面比较；最后用一小段把整门课九篇讲义的逻辑主线串起来。

### 6.1 完整算例：单摆的三步分析（能量、LaSalle 与二次型吸引域估计对比）

> [!example] 📝 例题（单摆的三步 Lyapunov 分析与吸引域估计对比）
> 接续 [[EDO-2026-08-平衡点稳定性与线性化判别#^ex-damped-pendulum|第 8 篇例题]]，考察摆角 $x$ 与角速度 $y$ 满足的单摆系统：
> 1. **无阻尼单摆** $x' = y,\ y' = -\sin x$：证明原点 $(0, 0)$ 稳定，但不是局部渐近稳定的；
> 2. **有阻尼单摆（能量 + LaSalle）** $x' = y,\ y' = -\sin x - y$：用总机械能和 [[#^th-4-12|LaSalle 不变原理]] 证明 $(0, 0)$ 局部渐近稳定，并给出一块显式的吸引域子集及其面积；
> 3. **有阻尼单摆（二次型 $x^T P x$）**：解线性化处的 Lyapunov 方程 $A^T P + PA = -I_2$，用 $L_2(x, y) = \binom{x}{y}^T P \binom{x}{y}$ 另给一块含于吸引域的椭圆区域并算其面积，再比较两种估计的优劣与真实吸引域的关系。

^ex-pendulum-three-steps

> [!success]- 提示与答案
> **答案速览**：无阻尼单摆用能量 $L = \frac{1}{2}y^2 + 1 - \cos x$ 得 $\dot{L} \equiv 0$，原点稳定但不渐近稳定；有阻尼单摆用同一能量配 LaSalle 得吸引域子集 $\{\lvert x\rvert < \pi,\ L < 2\}$（面积 $16$）；用二次型 $L_2 = \frac{3}{2}x^2 + xy + y^2$ 算得在圆盘 $r^2 < 6/\sqrt{5}$ 内除原点外处处 $\dot{L}_2 < 0$，给出一块含于吸引域的椭圆 $\{L_2 \le 1.85\}$（面积约 $5.20$，完全落在眼形区内部）。能量法圈出的面积是二次型椭圆的三倍多，但 $x^T P x$ 不依赖认出物理能量；两块都只是真实吸引域的真子集。
>
> **第 1 步（无阻尼单摆：稳定但不渐近稳定）**：系统 $x' = y,\ y' = -\sin x$ 在 $(0, 0)$ 处雅可比矩阵为 $\begin{pmatrix}0 & 1 \\ -1 & 0\end{pmatrix}$（特征值 $\pm i$，线性化失效）。取开带状邻域 $U := \,]-\pi, \pi[ \times \mathbb{R}$ 与总机械能（已减掉平衡点势能）
>
> $$
> L(x, y) := \frac{1}{2}y^2 + 1 - \cos x.
> $$
>
> 在 $U$ 上，因为 $\lvert x\rvert < \pi$，有 $1 - \cos x \ge 0$ 且等号仅在 $x = 0$ 处成立，故 $L(0, 0) = 0$，且在 $U \setminus \{(0, 0)\}$ 上 $L(x, y) > 0$。沿解求导得
>
> $$
> \langle \nabla L(x, y), f(x, y)\rangle = (\sin x)y + y(-\sin x) \equiv 0.
> $$
>
> 由 [[#^th-4-11|Th 4.11]]（或直接套 [[#^prop-lagrange-stab|4.2 节 Lagrange 定理]]，$m = 1,\ V(x) = -\cos x$），$(0, 0)$ 是**稳定**平衡点；又因为能量沿留在 $U$ 内的非平衡解保持正常数，它**不是**局部渐近稳定的。
>
> **第 2 步（有阻尼单摆：能量 + LaSalle 圈出面积 $16$ 的眼形区域）**：系统变为 $x' = y,\ y' = -\sin x - y$。在同一个开邻域 $U = \,]-\pi, \pi[ \times \mathbb{R}$ 上用同一个能量 $L(x, y) = \frac{1}{2}y^2 + 1 - \cos x$，算得
>
> $$
> \langle \nabla L(x, y), f(x, y)\rangle = (\sin x)y + y(-\sin x - y) = -y^2 \le 0.
> $$
>
> 零导数集为 $D_U = \{(x, y) \in U : y = 0\}$。若整条解 $(x(t), y(t))$ 始终留在 $D_U$ 内，则 $y(t) \equiv 0$，求导代入第二方程得 $0 = y'(t) = -\sin x(t)$；由于 $\lvert x(t)\rvert < \pi$，只能有 $x(t) \equiv 0$。因此 $D_U$ 中最大不变集为 $M = \{(0, 0)\}$，由 [[#^cor-lasalle-las|LaSalle 推论]] 第 1 条立刻知道 $(0, 0)$ 局部渐近稳定。
>
> 进一步估吸引域：对任意 $c \in \,]0, 2[\,$，定义闭区域
>
> $$
> K_c := \bigl\{(x, y) \in [-\pi, \pi] \times \mathbb{R} : L(x, y) \le c\bigr\}.
> $$
>
> 核对 $K_c$ 是 $U$ 中的紧正不变集：
> - *紧且与边界 $\lvert x\rvert = \pi$ 保持正距离*：对任何 $(x, y) \in K_c$，有 $1 - \cos x \le c < 2 \implies \cos x \ge 1 - c > -1 \implies \lvert x\rvert \le \arccos(1 - c) < \pi$，同时 $\frac{1}{2}y^2 \le c \implies \lvert y\rvert \le \sqrt{2c}$。故 $K_c$ 是闭有界紧集且严格落在开集 $U$ 内部。
> - *正不变*：注意 $\dot{L} = -y^2 \le 0$ 事实上在整个 $\mathbb{R}^2$ 上成立。对从 $K_c$ 出发的任意解，在 $[0, t_+[\,$ 上始终有 $1 - \cos x(t) \le L(x(t), y(t)) \le L(x(0), y(0)) \le c < 2$，因此 $x(t)$ 绝不可能取到使 $1 - \cos x = 2$ 的边界值 $\pm\pi$；结合初始条件 $\lvert x(0)\rvert < \pi$ 与连续性，始终有 $\lvert x(t)\rvert \le \arccos(1 - c) < \pi$ 且 $L(x(t), y(t)) \le c$，即解一直留在 $K_c$ 内。
>
> 由 [[#^cor-lasalle-las|LaSalle 推论]] 第 2 条，每个 $K_c$（$0 < c < 2$）都含于 $(0, 0)$ 的吸引域内。对所有 $c \in \,]0, 2[\,$ 取并集，得眼形开区域
>
> $$
> \mathcal{B}_{\text{energy}} := \left\{(x, y) \in \mathbb{R}^2 : \lvert x\rvert < \pi,\ \frac{1}{2}y^2 + 1 - \cos x < 2\right\}
> $$
>
> 整个含于 $(0, 0)$ 的吸引域内。其上下边界满足 $y^2 = 2(1 + \cos x) = 4\cos^2(x/2)$，即 $y = \pm 2\cos(x/2)$（$\lvert x\rvert \le \pi$），精确面积为
>
> $$
> \operatorname{Area}(\mathcal{B}_{\text{energy}}) = \int_{-\pi}^{\pi} 4\cos\!\left(\frac{x}{2}\right)dx = 8\sin\!\left(\frac{x}{2}\right)\Bigg|_{-\pi}^{\pi} = 16.
> $$
>
> **第 3 步（有阻尼单摆：二次型 $x^T P x$ 圈出面积约 $5.20$ 的椭圆）**：在 $(0, 0)$ 处线性化矩阵为 $A = \begin{pmatrix}0 & 1 \\ -1 & -1\end{pmatrix}$（特征值 $\frac{-1 \pm i\sqrt{3}}{2}$，Hurwitz 矩阵）。设对称矩阵 $P = \begin{pmatrix}p & q \\ q & s\end{pmatrix}$，代入 $A^T P + PA = -I_2$：
>
> $$
> \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} p & q \\ q & s \end{pmatrix} + \begin{pmatrix} p & q \\ q & s \end{pmatrix}\begin{pmatrix} 0 & 1 \\ -1 & -1 \end{pmatrix} = \begin{pmatrix} -2q & p - q - s \\ p - q - s & 2(q - s) \end{pmatrix} = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}.
> $$
>
> 逐项解得 $q = \frac{1}{2}$、$s = 1$、$p = \frac{3}{2}$，即
>
> $$
> P = \begin{pmatrix} 3/2 & 1/2 \\ 1/2 & 1 \end{pmatrix}, \qquad \det P = \frac{5}{4}, \qquad \lambda_{\min}(P) = \frac{5 - \sqrt{5}}{4} \approx 0.6910,\quad \lambda_{\max}(P) = \frac{5 + \sqrt{5}}{4} \approx 1.8090.
> $$
>
> 定义二次型 $L_2(x, y) := \binom{x}{y}^T P \binom{x}{y} = \frac{3}{2}x^2 + xy + y^2$，沿有阻尼单摆求导（把 $-\sin x$ 改写成 $-x + (x - \sin x)$ 拆出线性主项）：
>
> $$
> \dot{L}_2(x, y) = (3x + y)y + (x + 2y)(-\sin x - y) = -(x^2 + y^2) + (x + 2y)(x - \sin x).
> $$
>
> 记 $r := \sqrt{x^2 + y^2}$。利用 Taylor 余项估计 $\lvert x - \sin x\rvert \le \frac{\lvert x\rvert^3}{6} \le \frac{r^3}{6}$（对一切 $x \in \mathbb{R}$ 成立）和 Cauchy–Schwarz 不等式 $\lvert x + 2y\rvert \le \sqrt{1^2 + 2^2}\sqrt{x^2 + y^2} = \sqrt{5}\,r$，得
>
> $$
> \dot{L}_2(x, y) \le -r^2 + \frac{\sqrt{5}}{6}r^4 = -r^2\!\left(1 - \frac{\sqrt{5}}{6}r^2\right).
> $$
>
> 因此在开圆盘 $U_2 := \bigl\{(x, y) : r^2 < \frac{6}{\sqrt{5}}\bigr\}$（半径约 $1.638$）上，除原点外处处有 $\dot{L}_2 < 0$。因为 $L_2(x, y) \ge \lambda_{\min}(P) r^2$，只要取
>
> $$
> 0 < c < \lambda_{\min}(P)\cdot\frac{6}{\sqrt{5}} = \frac{5 - \sqrt{5}}{4}\cdot\frac{6}{\sqrt{5}} = \frac{3(\sqrt{5} - 1)}{2} \approx 1.8541,
> $$
>
> 任取半径 $r_0 > 0$ 使 $\frac{c}{\lambda_{\min}(P)} < r_0^2 < \frac{6}{\sqrt{5}}$，则闭圆盘 $\overline{B}(0, r_0) \subset U_2$，其圆周上 $\min_{r = r_0} L_2 = \lambda_{\min}(P) r_0^2 > c$，而紧椭圆 $E_c := \{(x, y) : L_2(x, y) \le c\}$ 上处处满足 $r^2 \le \frac{c}{\lambda_{\min}(P)} < r_0^2$。因此 $E_c = \{(x, y) \in \overline{B}(0, r_0) : L_2(x, y) \le c\}$ 正是 2.2 节的 $K_\alpha$（取 $\alpha = c$、$r = r_0$），由 [[#^prop-basin-compact|2.2 节命题]] 直接含于吸引域内。
>
> 取 $c = 1.85$，利用正定二次型椭圆面积公式 $\operatorname{Area}(\{v^T P v \le c\}) = \frac{\pi c}{\sqrt{\det P}}$（换到 $P$ 的特征正交基下两半轴长为 $\sqrt{c/\lambda_1}$ 与 $\sqrt{c/\lambda_2}$），算得
>
> $$
> \operatorname{Area}(E_{1.85}) = \frac{\pi \times 1.85}{\sqrt{5/4}} = \frac{2\pi \times 1.85}{\sqrt{5}} \approx 5.20.
> $$
>
> （此外在椭圆 $E_{1.85}$ 上，由 $r^2 \le \frac{1.85}{\lambda_{\min}(P)} \approx 2.68$ 知 $\lvert x\rvert \le r < 1.64 < \pi$，再结合不等式 $1 - \cos x \le \frac{1}{2}x^2$ 立得机械能 $L(x, y) \le \frac{1}{2}(x^2 + y^2) = \frac{1}{2}r^2 \le \frac{1.85}{2\lambda_{\min}(P)} \approx 1.34 < 2$，所以 $E_{1.85}$ 完全包在 $\mathcal{B}_{\text{energy}}$ 里面。）

把上面算出的两块解析区域和数值积分得到的真实相图叠在一张图上，差异一目了然：

![[edo2026-pendulum-lyapunov-basin.svg|920]]

对比两种方法，各有千秋，也各有边界：
- **大小对比**：能量加 LaSalle 圈出的绿色眼形区域面积为 $16$，二次型椭圆面积约 $5.20$，前者是后者的三倍多，因为机械能贴合单摆的全局非线性结构（一直贴到鞍点 $(\pm\pi, 0)$），而二次型的矩阵 $P$ 只由原点处的线性化决定，椭圆的大小又是用非线性余项的粗略上界定出来的，所以估得保守。
- **适用面对比**：物理能量往往需要靠直觉或建模认出来，很多非力学系统根本没有现成能量；而解 $A^T P + PA = -I$ 造 $x^T P x$ 是一套完全机械的流程，对**任意**具有 Hurwitz 线性化的系统都能立刻套用。
- **与真实吸引域的差距**：两块解析区域都只是真实吸引域的真子集，真实边界由倒立鞍点 $(\pm\pi, 0)$ 的稳定分界线（$t \to +\infty$ 时趋向 $(\pm\pi, 0)$ 的轨线，图中红色虚线）围成。眼形区边界点 $(0, 2)$ 满足 $L = 2$ 且 $\dot{L} = -4 < 0$，解立刻进入 $\mathcal{B}_{\text{energy}}$ 并趋于原点，可见 $\mathcal{B}_{\text{energy}}$ 确为真子集；更远处的 $(0, 2.5)$（$L = 3.125$）按四阶 Runge–Kutta 数值积分到 $t = 50$ 时已有 $\lVert(x(50), y(50))\rVert < 10^{-10}$，图中橙色轨线同样盘旋收向 $(0, 0)$。

拖动能量 $c$，看区域 $K_c$：$c<2$ 时它是封闭的，里面的解都收回原点；$c>2$ 时两端开了口，沿上边界把起点移到足够靠近 $x=\pi$ 处，解会翻过去，$K_c$ 就不能再用来估计吸引域。

```widget
src: Attachments/widgets/edo2026-pendulum-energy-level.html
static: Attachments/edo2026-pendulum-energy-level.svg
title: 能量圈到多大，还能当吸引域的估计
```

### 6.2 全课串联：九篇讲义的逻辑主线

到此，整门常微分方程课程的九篇讲义全部收尾。回头看，九篇沿着一条连贯的提问主线层层推进：
- **解在不在、能活多久、初值动一点解怎么变（第 1–3 篇）**：[[EDO-2026-01-Cauchy问题与局部存在唯一性|第 1 篇]] 用局部 Lipschitz 与压缩映射给出局部存在唯一性（Cauchy–Lipschitz 定理）；[[EDO-2026-02-最大解与生命期|第 2 篇]] 把解粘成最大解，用「离开一切紧集」刻画有限时间爆破并用 Gronwall 引理与先验估计建立全局存在；[[EDO-2026-03-对初值与参数的连续性|第 3 篇]] 证明解在紧时间区间上连续依赖于初值、右端与参数。
- **把线性方程系统算清（第 4–6 篇）**：[[EDO-2026-04-非自治线性方程与预解矩阵|第 4 篇]] 建立一般非自治线性系统的解空间结构、预解矩阵、Liouville 体积公式与 Duhamel 常数变易公式；[[EDO-2026-05-矩阵指数及其计算|第 5 篇]] 在常系数情形把预解矩阵收束为矩阵指数 $e^{tA}$，借助复实 Jordan 分解完成显式计算；[[EDO-2026-06-线性系统解的形式与渐近行为|第 6 篇]] 按特征值实部负、正、零拆出 $E^s \oplus E^u \oplus E^c$，给出全部长时间指数与多项式估计。
- **非线性自治系统的流、线性化与 Lyapunov 方法（第 7–9 篇）**：[[EDO-2026-07-流与线性化|第 7 篇]] 把 $e^{tA}$ 推广为非线性流 $\phi_t$，研究轨道、不变集与首次积分，并用沿轨线的线性化方程刻画流对初值的微分 $D\phi_t$；[[EDO-2026-08-平衡点稳定性与线性化判别|第 8 篇]] 将线性化聚焦到平衡点，借助适配内积与不稳定锥证明线性化的稳定与不稳定判别定理，并引用 Hartman–Grobman 定理说明双曲平衡点附近的局部拓扑等价；本篇（第 9 篇）则在线性化遇到最大实部为零而失效、或需要估算全局稳定与吸引域大小时，用 Lyapunov 函数、LaSalle 不变原理与线性 Lyapunov 方程补上最后一块拼图。

---

## 7. 本篇自测

先独立判断下面三道题的正误并想清理由或反例，再展开答案核对。

> [!example] ✍️ 自测 1（全平面除平衡点外处处 $\langle \nabla L, f\rangle < 0$ 能否推出全局渐近稳定）
> 判断正误：设 $f \in C^1(\mathbb{R}^n, \mathbb{R}^n)$ 在平衡点 $x_0$ 处存在 $L \in C^1(\mathbb{R}^n, \mathbb{R})$，满足 $L(x_0) = 0$、一切 $x \neq x_0$ 处 $L(x) > 0$ 且 $\langle \nabla L(x), f(x)\rangle < 0$，则 $x_0$ 一定是全局渐近稳定的。

> [!success]- 答案
> **答案速览**：**错误。** 缺少「每个下水平集 $L_c = \{L \le c\}$ 紧」（在 $\mathbb{R}^n$ 上等价于 $\lim_{\lVert x\rVert \to +\infty} L(x) = +\infty$）这一条件，题设只能推出局部渐近稳定。
>
> **理由与反例**：直接见 [[#^ce-noncompact-sublevel|2.1 节反例 2]]——在 $\mathbb{R}^2$ 上取 $x_1' = -\frac{6x_1}{(1+x_1^2)^2} + 2x_2,\ x_2' = -\frac{2(x_1+x_2)}{(1+x_1^2)^2}$ 与 $L(x_1, x_2) = \frac{x_1^2}{1+x_1^2} + x_2^2$。它在整个 $\mathbb{R}^2 \setminus \{0\}$ 上处处满足 $\langle \nabla L, f\rangle < 0$，但当 $c \ge 1$ 时下水平集无界开口，从 $(10, 1)$ 出发的解满足 $x_1(t) \ge 10 + 1.95t \to +\infty$，并不收敛到原点。

> [!example] ✍️ 自测 2（梯度场非极小临界点是否一定不稳定）
> 判断正误：设 $V \in C^2(\mathbb{R}^n, \mathbb{R})$，$x_0$ 是梯度系统 $x' = -\nabla V(x)$ 的平衡点。只要 $x_0$ 不是 $V$ 的局部极小点，则 $x_0$ 一定是不稳定的平衡点。

> [!success]- 答案
> **答案速览**：**错误。** [[#^prop-gradient-stab|4.1 节命题]] 第 3 条要求额外前提「$x_0$ 是 $V$ 的**孤立临界点**」，去掉它结论不成立。
>
> **理由与反例**：见 [[#^ce-grad-nonisolated|4.1 节反例 3]]——在 $\mathbb{R}$ 上取 $f(x) = x^3\sin^2(1/x)$（$x \neq 0$）、$f(0) = 0$ 与 $V(x) = -\int_0^x f(s)\,ds \in C^2(\mathbb{R})$。此时 $0$ 甚至是 $V$ 的**严格全局极大点**，但两侧存在趋于 $0$ 的平衡点列 $\pm\frac{1}{k\pi}$；任给 $\varepsilon > 0$，取 $k$ 足够大使 $\delta = \frac{1}{k\pi} < \varepsilon$；由唯一性，从 $]-\delta, \delta[$ 出发的解越不过平衡点 $\pm\delta$，所以一直留在里面，因此 $0$ 反而是**稳定**平衡点。

> [!example] ✍️ 自测 3（LaSalle 不变原理是否保证轨线收敛到单个平衡点）
> 判断正误：在 [[#^th-4-12|LaSalle 不变原理]]（Loc）的条件下，若正半轨线停留在紧集 $K \subset U$ 中，则当 $t \to +\infty$ 时，该轨线必定收敛到 $D_U$ 中最大不变集 $M$ 里的某一个平衡点。

> [!success]- 答案
> **答案速览**：**错误。** LaSalle 不变原理只保证轨线与最大不变集 $M$ 的**距离**趋于 $0$（$\operatorname{dist}(\phi_t(x), M) \to 0$），既不保证 $M$ 里只有平衡点，也不保证轨线收敛到 $M$ 中的单个点。
>
> **理由与反例**：见 [[#^ex-limit-cycle|3.1 节极限环例题]]——$x' = x(1 - x^2 - y^2) - y,\ y' = y(1 - x^2 - y^2) + x$ 配 $V = \frac{1}{4}(1 - x^2 - y^2)^2$，有 $M = \{(0, 0)\} \cup S^1$。对任何非零初值，轨线都满足 $\operatorname{dist}(\phi_t(x_0, y_0), S^1) \to 0$，但极角满足 $\theta' \equiv 1$，轨线贴着单位圆不停绕行，永远不会收敛到任何单个点（更不是平衡点）。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
