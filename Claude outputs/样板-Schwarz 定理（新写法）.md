# Schwarz 定理

这是新写法的样板，原来的写法见 [[11-02-高阶Frechet微分与多元Taylor公式#1.2 Th 11.3.10 Schwarz 定理（P9）|11-02 §1.2]]。

对多元实值函数 $f$ 连续求两次偏导，先对 $x_i$ 再对 $x_j$ 记作 $\partial_j(\partial_i f)$，反过来记作 $\partial_i(\partial_j f)$。这两种顺序不一定给出同一个数，平时算起来总觉得相等，靠的是连续性。

设 $i \ne j$，取非零小步长 $s,t$，在点 $a$ 附近沿第 $i,j$ 个标准基向量 $e_i,e_j$ 展开一个小矩形。把四个顶点上的交错和除以 $st$，记作

$$
Q(s,t) = \frac{f(a+se_i+te_j) - f(a+se_i) - f(a+te_j) + f(a)}{st}.
$$

把分子按 $e_i$ 方向配对成 $\big(f(a+se_i+te_j)-f(a+te_j)\big) - \big(f(a+se_i)-f(a)\big)$，先令 $s \to 0$ 再令 $t \to 0$，得到 $\partial_j(\partial_i f)(a)$。改按 $e_j$ 方向配对，先令 $t \to 0$ 再令 $s \to 0$，得到 $\partial_i(\partial_j f)(a)$。两种求导顺序来自同一个矩形差商 $Q(s,t)$，差别只在取极限的先后。

如果其中一个混合偏导在 $a$ 附近存在并在 $a$ 处连续，只要 $s,t$ 同时足够小，$Q(s,t)$ 就会整体贴近它在 $a$ 处的值。这时反过来取极限，结果也只能等于同一个数。

> [!info] Schwarz 定理
> 设 $G \subset \mathbb{R}^m$ 为开集，$f : G \to \mathbb{R}$，$a \in G$，$i, j \in \{1, \dots, m\}$。假设：
> 1. 在 $a$ 的某个邻域 $V \subset G$ 内，$\partial_i f$ 与 $\partial_j f$ 处处存在；
> 2. 在 $V$ 内，$\partial_j(\partial_i f)$ 处处存在；
> 3. $\partial_j(\partial_i f)$ 在 $a$ 处连续。
>
> 则 $\partial_i(\partial_j f)(a)$ 存在，且
>
> $$
> \partial_i(\partial_j f)(a) = \partial_j(\partial_i f)(a).
> $$

定理只对 $\partial_j(\partial_i f)$ 这一种顺序提了要求，另一种顺序的存在性和连续性都没给，没法直接从它出发去算。线索是 $Q(s,t)$ 同时连着两种顺序，所以借道 $Q(s,t)$，用两次一元中值定理把它转成 $\partial_j(\partial_i f)$ 在靠近 $a$ 某点的值。

**证明路线**：$i = j$ 平凡；对 $i \ne j$，分三步完成：两次一元中值定理改写 $Q(s,t)$ → 用连续性得到对 $s,t$ 一致的误差界 → 在不等式里先令 $t \to 0$、再令 $s \to 0$。

> [!note]- 证明
> 当 $i = j$ 时，结论就是条件 2 在点 $a$ 处的情形，无需额外证明。下面设 $i \ne j$，记 $L := \partial_j(\partial_i f)(a)$。
>
> 由于 $V$ 是 $a$ 的邻域，存在 $r > 0$，使闭正方形 $S_r := \{a + \sigma e_i + \tau e_j : \lvert\sigma\rvert \le r,\ \lvert\tau\rvert \le r\} \subset V$。对所有 $0 < \lvert s\rvert, \lvert t\rvert \le r$，前面的矩形差商 $Q(s,t)$ 都有定义。
>
> **第 1 步（两次中值定理）**：固定 $0 < \lvert s\rvert, \lvert t\rvert \le r$，对介于 $0$ 与 $s$ 之间的 $\sigma$ 定义 $\chi(\sigma) := f(a + \sigma e_i + t e_j) - f(a + \sigma e_i)$。这些点都在 $S_r \subset V$ 内，由条件 1，$\chi$ 在该闭区间上处处可导（因而连续），且 $\chi'(\sigma) = \partial_i f(a + \sigma e_i + t e_j) - \partial_i f(a + \sigma e_i)$。
>
> 由一元中值定理，存在 $\theta \in \,]0, 1[$（不论 $s$ 正负，$\theta s$ 都严格介于 $0$ 与 $s$ 之间），使 $\chi(s) - \chi(0) = s\,\chi'(\theta s)$，即
>
> $$
> Q(s,t) = \frac{\chi(s) - \chi(0)}{st} = \frac{\partial_i f(a + \theta s e_i + t e_j) - \partial_i f(a + \theta s e_i)}{t}.
> $$
>
> 这里如果反过来先沿 $e_j$ 方向作差，第一次中值定理会得到 $\partial_j f$ 沿 $e_i$ 方向的差商，下一步就需要对 $\partial_j f$ 求 $\partial_i$。但前提没假设 $\partial_i(\partial_j f)$ 存在，论证就会卡住。
>
> 接着固定这个 $\theta$，对介于 $0$ 与 $t$ 之间的 $\tau$ 定义 $\psi(\tau) := \partial_i f(a + \theta s e_i + \tau e_j)$。因 $\lvert\theta s\rvert < \lvert s\rvert \le r$、$\lvert\tau\rvert \le \lvert t\rvert \le r$，点仍在 $S_r \subset V$ 内；由条件 2，$\psi$ 在该闭区间上处处可导，且 $\psi'(\tau) = \partial_j(\partial_i f)(a + \theta s e_i + \tau e_j)$。
>
> 再用一次一元中值定理，存在 $\eta \in \,]0, 1[$，使
>
> $$
> Q(s,t) = \frac{\psi(t) - \psi(0)}{t} = \partial_j(\partial_i f)(a + \theta s e_i + \eta t e_j).
> $$
>
> **第 2 步（一致估计）**：由条件 3，$\partial_j(\partial_i f)$ 在 $a$ 处连续。任给 $\varepsilon > 0$，存在 $\delta \in \,]0, r]$，使只要 $\lvert\sigma\rvert < \delta$ 且 $\lvert\tau\rvert < \delta$，就有
>
> $$
> \lvert\partial_j(\partial_i f)(a + \sigma e_i + \tau e_j) - L\rvert < \varepsilon.
> $$
>
> 注意 $\theta, \eta$ 都随 $s,t$ 变化，这里如果把它们当成常数，就说不清中值点为什么逼近 $a$。其实只需用到 $0 < \theta, \eta < 1$：只要 $0 < \lvert s\rvert, \lvert t\rvert < \delta$，就有 $\lvert\theta s\rvert, \lvert\eta t\rvert < \delta$，中值点一定落在 $\lvert\sigma\rvert < \delta,\ \lvert\tau\rvert < \delta$ 的小正方形内，于是
>
> $$
> \lvert Q(s,t) - L\rvert < \varepsilon \qquad (0 < \lvert s\rvert, \lvert t\rvert < \delta).
> $$
>
> **第 3 步（先令 $t \to 0$，再令 $s \to 0$）**：目标是凑出 $\partial_j f$ 沿 $e_i$ 方向的差商，所以先固定一个满足 $0 < \lvert s\rvert < \delta$ 的 $s$，令 $t \to 0$（先令 $s \to 0$ 只会回到已知的 $\partial_j(\partial_i f)(a)$）。由条件 1，$\partial_j f$ 在 $a + se_i$ 和 $a$ 处都存在，因此
>
> $$
> \lim_{t \to 0} Q(s,t) = \frac{1}{s}\left(\lim_{t \to 0}\frac{f(a+se_i+te_j) - f(a+se_i)}{t} - \lim_{t \to 0}\frac{f(a+te_j) - f(a)}{t}\right) = \frac{\partial_j f(a+se_i) - \partial_j f(a)}{s}.
> $$
>
> 在第 2 步的不等式 $\lvert Q(s,t) - L\rvert < \varepsilon$ 中固定 $s$、令 $t \to 0$，取极限后不等号变为非严格，得到
>
> $$
> \left\lvert\frac{\partial_j f(a+se_i) - \partial_j f(a)}{s} - L\right\rvert \le \varepsilon \qquad (0 < \lvert s\rvert < \delta).
> $$
>
> 这里如果没有第 2 步对 $s,t$ 一致的估计，单凭 $Q(s,t)$ 对称就随手交换 $\lim_{s\to 0}$ 与 $\lim_{t\to 0}$，就会推出错误的等式（下面会看到去掉连续性后两个累次极限确实可以不等）。
>
> 因为 $\varepsilon > 0$ 是任意的，上式按极限定义正好说明 $\partial_i(\partial_j f)(a)$ 存在且等于 $L = \partial_j(\partial_i f)(a)$。$\blacksquare$

## 条件能不能去掉

回头看证明，条件 3（连续性）用在第 2 步的一致估计，条件 1 中「$\partial_j f$ 存在」用在第 3 步拆出 $\partial_j f$ 的差商。这两条都不能省。

**去掉连续性**：在 $\mathbb{R}^2$ 上取 Peano 函数

$$
f(x,y) = \begin{cases} xy\,\dfrac{x^2 - y^2}{x^2 + y^2}, & (x,y) \ne (0,0), \\ 0, & (x,y) = (0,0). \end{cases}
$$

这个函数在 $\mathbb{R}^2$ 上处处存在 $\partial_x f$、$\partial_y f$ 和 $\partial_y(\partial_x f)$，条件 1 和条件 2 在原点都满足。但在原点外，$\partial_y(\partial_x f)$ 沿 $x$ 轴恒为 $1$、沿 $y$ 轴恒为 $-1$，在原点不连续，条件 3 失效。结果两个混合偏导在原点不相等：$\partial_y(\partial_x f)(0,0) = -1$，而 $\partial_x(\partial_y f)(0,0) = 1$（具体计算见 [[11-02-高阶Frechet微分与多元Taylor公式#^ex-1-1-2|原讲义的 Peano 反例]]）。

**去掉「$\partial_j f$ 存在」**：取 $f(x,y) = \lvert y\rvert$，在原点令 $(x_i, x_j) = (x, y)$。由于 $f$ 与 $x$ 无关，$\partial_x f \equiv 0$，于是 $\partial_y(\partial_x f) \equiv 0$ 在 $\mathbb{R}^2$ 上处处存在且连续，条件 2 和条件 3 都满足。但 $\partial_y f$ 在 $x$ 轴上处处不存在，第 3 步无法把 $\lim_{t \to 0} Q(s,t)$ 拆成两个 $\partial_y f$ 之差，反序混合偏导 $\partial_x(\partial_y f)(0,0)$ 也无从谈起。

## 怎么用

**挑好算的顺序**：求 $f(x,y) = x e^{xy}$ 的 $\partial_y(\partial_x f)$ 时，直接先算 $\partial_x f = (1+xy)e^{xy}$ 再对 $y$ 求导略繁。改先算 $\partial_y f = x^2 e^{xy}$，再对 $x$ 求导得 $\partial_x(\partial_y f) = (2x + x^2 y)e^{xy}$。它在 $\mathbb{R}^2$ 上处处连续，且 $\partial_x f, \partial_y f$ 处处存在，由 Schwarz 定理立即可知 $\partial_y(\partial_x f) = (2x + x^2 y)e^{xy}$。

**判断向量场是不是梯度**：是否存在定义在 $(0,0)$ 某邻域 $V$ 上的函数 $f$，使 $\partial_x f = y$、$\partial_y f = -x$ 在 $V$ 内处处成立？

> [!note]- 解答
> 假设这样的函数 $f$ 存在。
>
> 由题设，$\partial_x f = y$ 与 $\partial_y f = -x$ 在 $V$ 内处处存在，从而 $\partial_y(\partial_x f) = \partial_y(y) = 1$ 在 $V$ 内处处存在且在 $(0,0)$ 连续。这里不需要先验证 $f$ 是 $C^2$（二阶偏导全连续），因为 Schwarz 定理只要求其中一种求导顺序满足条件，核对这一边就够了。
>
> 由 Schwarz 定理，$\partial_x(\partial_y f)(0,0)$ 存在且等于 $1$。但直接从 $\partial_y f = -x$ 算出 $\partial_x(\partial_y f)(0,0) = -1$，矛盾。因此这样的函数 $f$ 不存在。

## 带走

- **只查一边**：在两个一阶偏导于邻域存在的前提下，只要一个混合偏导在邻域存在并在该点连续，另一个就自动存在且相等。
- **方法信号**：要交换两个极限或两次求导的顺序时，先找一个对两种顺序都对称的共同表达式，再设法对两个参数给出一致估计。
- **后面还会再见**：同一套「交错和 + 一致估计」的思路，后面证明高阶导数对称性（[[11-02-高阶Frechet微分与多元Taylor公式#^th-11-3-14|Th 11.3.14]]）时会再用一次，只是把坐标方向换成任意方向，把连续性换成一阶微分 $Df$ 在该点可微。

---

> [!note]- 原稿与校对
> 对应手写原稿 P9 的 [[11-02-高阶Frechet微分与多元Taylor公式#^th-11-3-10|Th 11.3.10]]（Schwarz）。原稿将证明留作练习（*Dém. exo*），这里补全了单侧版本的完整证明。
