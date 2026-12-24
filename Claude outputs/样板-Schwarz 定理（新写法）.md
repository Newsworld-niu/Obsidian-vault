# 1.2 Schwarz 定理

这是新写法的样板，原来的写法见 [[11-02-高阶Frechet微分与多元Taylor公式#1.2 Th 11.3.10 Schwarz 定理（P9）|11-02 §1.2]]。

上一节的 Peano 函数（[[11-02-高阶Frechet微分与多元Taylor公式#^ex-1-1-2|例 1.1-2]]）在原点处，先对 $x$ 再对 $y$ 求偏导（$\partial_y(\partial_x f)$）得 $-1$，换个顺序先对 $y$ 再对 $x$（$\partial_x(\partial_y f)$）却得 $+1$。换个顺序为什么就变了号？把两次偏导拆回差商，就能看明白。

> [!tip] 💡 直白讲：同一个小矩形，两种取极限顺序
> 在点 $a$ 附近取两个非零小步长 $s,t$，沿第 $i,j$ 个标准基向量 $e_i,e_j$ 画一个小矩形。把四个顶点上的函数值按 ＋、−、−、＋ 组合起来，再除以 $st$，记作
>
> $$
> Q(s,t)=\frac{f(a+se_i+te_j)-f(a+se_i)-f(a+te_j)+f(a)}{st}.
> $$
>
> ![[analyse-schwarz-rectangle.svg|760]]
>
> 看上面的图，这个式子有两种配对方式。按横边配对，上边两角之差和下边两角之差各自除以 $s$，先令 $s\to 0$ 得到 $\partial_i f(a+te_j)-\partial_i f(a)$；再除以 $t$ 令 $t\to 0$，就是 $\partial_j(\partial_i f)(a)$。按竖边配对反过来，先令 $t\to 0$ 再令 $s\to 0$，得到的就是 $\partial_i(\partial_j f)(a)$。
>
> 拿开头的 Peano 函数试一下：它在两条坐标轴上都为 $0$，代入原点处的 $Q(s,t)$，化简完只剩 $\dfrac{s^2-t^2}{s^2+t^2}$。先让 $s\to 0$，剩下的 $-\dfrac{t^2}{t^2}$ 恒为 $-1$；先让 $t\to 0$，剩下的 $\dfrac{s^2}{s^2}$ 恒为 $+1$。两种顺序从同一个 $Q(s,t)$ 出发，差别全在取极限的先后。

那什么时候先缩哪条边都无所谓？答案在连续性：两个一阶偏导在 $a$ 附近都存在时，如果其中一个混合偏导在 $a$ 处连续，它在 $a$ 附近的值都接近它在 $a$ 处的值，两种顺序就只能得到同一个数。Schwarz 定理把这件事写成了精确条件，而且给得很省，只对其中一种顺序的混合偏导提了要求。

> [!info] 📐 Th 11.3.10（Schwarz）
> 设 $G\subset\mathbb{R}^m$ 为开集，$f:G\to\mathbb{R}$，$a\in G$，$i,j\in\{1,\dots,m\}$。假设在 $a$ 的某个邻域 $V\subset G$ 内：
> a) $\partial_if$、$\partial_jf$ 存在；
> b) $\partial_j(\partial_if)$ 存在；
> c) $\partial_j(\partial_if)$ 在 $a$ 处连续。
>
> 则 $\partial_i(\partial_jf)(a)$ 存在，且 $\partial_i(\partial_jf)(a)=\partial_j(\partial_if)(a)$。

^th-11-3-10

定理没有假设 $\partial_i(\partial_j f)(a)$ 存在，它的存在本身就是结论的一部分。这是怎么来的？

> [!question] 🧭 入手
> - **最自然的想法**：两个混合偏导都是 $Q(s,t)$ 的**累次极限**（先后让 $s,t$ 各自趋于 $0$）。若能借连续性证明 $Q(s,t)$ 的**联合极限**存在（只要 $s,t$ 都足够小，$Q(s,t)$ 就一起靠近同一个数），再由 $\partial_j f$ 存在算出先令 $t\to 0$ 的极限，那么另一种顺序的极限也存在，而且是同一个数。
> - **为什么会这么想**：$\partial_j(\partial_i f)$ 是先沿 $e_i$、再沿 $e_j$ 做差商的极限，合写成一个分式就是对称的 $Q(s,t)$。手里唯一连续的二阶信息是 $\partial_j(\partial_i f)$，想把差商化成导数在中间某点的值，用的正是两次一元中值定理（[[11-01-多元函数的微分与基本性质#3.1 Th 11.3.1 标量中值定理 TAF（P6–P7）|第 1 篇 §3.1]] 的 TAF，*théorème des accroissements finis*），和 [[11-01-多元函数的微分与基本性质#3.8 Th 11.3.7 偏导连续 ⇒ 可微（P8）|第 1 篇 §3.8]] 是同一种手法。
> - **为什么不选别的路**：要是从定义硬算 $\partial_i(\partial_j f)(a)$，就需要知道 $\partial_j f$ 沿 $e_i$ 方向怎么变化。可前提没给 $\partial_i(\partial_j f)$ 的任何信息，正面走不通，只能借道对称的 $Q(s,t)$ 绕回已知的 $\partial_j(\partial_i f)$。另外，也不能先证 $f$ 是 $C^2$ 函数（二阶偏导全连续）再套用 $C^2$ 情形，因为满足定理条件的 $f$ 可能根本不是 $C^2$：例如 $f(x,y)=x\lvert x\rvert$ 满足定理在原点的全部条件，但 $\partial_x(\partial_x f)(0,0)$ 不存在。

理顺了方向，把证明落到纸面上就分三步。第一步，用两次一元中值定理，把 $Q(s,t)$ 化成 $\partial_j(\partial_i f)$ 在小矩形内某点的值。第二步，借 $\partial_j(\partial_i f)$ 在 $a$ 处的连续性，给出一个对所有小步长 $s,t$ 同时成立的误差界（也就是**一致估计**）。第三步，在不等式里先令 $t\to 0$ 得到 $\partial_j f$ 沿 $e_i$ 方向的差商，再令 $s\to 0$。先按这三步自己试着写一遍，卡住了再展开证明。

> [!note]- 折叠证明：Schwarz 定理（两次中值定理 + 一致估计）
> 当 $i = j$ 时，$\partial_i(\partial_i f)(a)$ 的存在性已经由前提保证，等式也自动成立。下面只需考虑 $i \ne j$，记 $L := \partial_j(\partial_i f)(a)$。
>
> 因为 $V$ 是 $a$ 的邻域，可以取一个足够小的 $r > 0$，使闭正方形
>
> $$
> S_r := \{a + \sigma e_i + \tau e_j : \lvert\sigma\rvert \le r,\ \lvert\tau\rvert \le r\}
> $$
>
> 完全落在 $V$ 里面。这样对所有满足 $0 < \lvert s\rvert, \lvert t\rvert \le r$ 的步长，小矩形的四个顶点都在 $V$ 内，$Q(s,t)$ 都有定义。
>
> **第 1 步（两次中值定理）**：固定一组满足 $0 < \lvert s\rvert, \lvert t\rvert \le r$ 的 $s,t$。让 $\sigma$ 从 $0$ 走到 $s$，记下上边与下边对应两点的函数值之差：对介于 $0$ 与 $s$ 之间的 $\sigma$，定义
>
> $$
> \chi(\sigma) := f(a + \sigma e_i + t e_j) - f(a + \sigma e_i).
> $$
>
> 这些点都落在 $S_r \subset V$ 内。由于 $\partial_i f$ 在 $V$ 内处处存在，$\chi$ 在以 $0$ 和 $s$ 为端点的闭区间上处处可导（因而连续），导数为 $\chi'(\sigma) = \partial_i f(a + \sigma e_i + t e_j) - \partial_i f(a + \sigma e_i)$。
>
> 注意 $Q(s,t)$ 的分子就是 $\chi(s) - \chi(0)$。对 $\chi$ 用一元中值定理，存在 $\theta \in \,]0, 1[$（不论 $s$ 正负，$\theta s$ 都严格介于 $0$ 与 $s$ 之间），使 $\chi(s) - \chi(0) = s\,\chi'(\theta s)$，代入 $Q(s,t)$ 得
>
> $$
> Q(s,t) = \frac{\chi(s) - \chi(0)}{st} = \frac{\partial_i f(a + \theta s e_i + t e_j) - \partial_i f(a + \theta s e_i)}{t}.
> $$
>
> 之所以先把变量设在 $e_i$ 方向上，是因为这样化出来的右边成了 $\partial_i f$ 沿 $e_j$ 方向的差商，下一步就能接上已知的 $\partial_j(\partial_i f)$。
>
> 接着固定这个 $\theta$，对介于 $0$ 与 $t$ 之间的 $\tau$，定义
>
> $$
> \psi(\tau) := \partial_i f(a + \theta s e_i + \tau e_j).
> $$
>
> 因为 $\lvert\theta s\rvert < \lvert s\rvert \le r$ 且 $\lvert\tau\rvert \le \lvert t\rvert \le r$，这些点依然留在 $S_r \subset V$ 内。由 $\partial_j(\partial_i f)$ 在 $V$ 内处处存在，$\psi$ 在以 $0$ 和 $t$ 为端点的闭区间上处处可导（因而连续），导数为 $\psi'(\tau) = \partial_j(\partial_i f)(a + \theta s e_i + \tau e_j)$。
>
> 再对 $\psi$ 用一次一元中值定理，存在 $\eta \in \,]0, 1[$，使 $\psi(t) - \psi(0) = t\,\psi'(\eta t)$，从而
>
> $$
> Q(s,t) = \frac{\psi(t) - \psi(0)}{t} = \partial_j(\partial_i f)(a + \theta s e_i + \eta t e_j).
> $$
>
> **第 2 步（一致估计）**：现在用 $\partial_j(\partial_i f)$ 在 $a$ 处的连续性。任给 $\varepsilon > 0$，存在 $\delta \in \,]0, r]$，使只要 $\lvert\sigma\rvert < \delta$ 且 $\lvert\tau\rvert < \delta$，就有
>
> $$
> \lvert\partial_j(\partial_i f)(a + \sigma e_i + \tau e_j) - L\rvert < \varepsilon.
> $$
>
> 当 $0 < \lvert s\rvert, \lvert t\rvert < \delta$ 时，虽然 $\theta$ 和 $\eta$ 会随着 $s,t$ 变化，但它们始终满足 $0 < \theta, \eta < 1$，因此 $\lvert\theta s\rvert < \delta$、$\lvert\eta t\rvert < \delta$。中值点 $a + \theta s e_i + \eta t e_j$ 一定落在上面的小正方形内，于是
>
> $$
> \lvert Q(s,t) - L\rvert < \varepsilon \qquad (0 < \lvert s\rvert, \lvert t\rvert < \delta).
> $$
>
> **第 3 步（先令 $t \to 0$，再令 $s \to 0$）**：我们的目标是凑出 $\partial_j f$ 沿 $e_i$ 方向的差商，因此先固定一个满足 $0 < \lvert s\rvert < \delta$ 的 $s$，令 $t \to 0$（如果先令 $s \to 0$，只会绕回已知的 $\partial_j(\partial_i f)(a)$）。因为 $\partial_j f$ 在 $V$ 内处处存在，特别在 $a + se_i$ 和 $a$ 这两点存在，按定义拆开可得
>
> $$
> \lim_{t \to 0} Q(s,t) = \frac{1}{s}\left(\lim_{t \to 0}\frac{f(a+se_i+te_j) - f(a+se_i)}{t} - \lim_{t \to 0}\frac{f(a+te_j) - f(a)}{t}\right) = \frac{\partial_j f(a+se_i) - \partial_j f(a)}{s}.
> $$
>
> 回到第 2 步的不等式 $\lvert Q(s,t) - L\rvert < \varepsilon$。保持 $s$ 不动，令 $t \to 0$，取极限后严格不等号变成非严格不等号：
>
> $$
> \left\lvert\frac{\partial_j f(a+se_i) - \partial_j f(a)}{s} - L\right\rvert \le \varepsilon \qquad (0 < \lvert s\rvert < \delta).
> $$
>
> 因为 $\varepsilon > 0$ 是任意选取的，按极限定义，上式说明 $\lim_{s\to 0}\dfrac{\partial_j f(a+se_i)-\partial_j f(a)}{s} = L$，即 $\partial_i(\partial_j f)(a)$ 存在且等于 $L = \partial_j(\partial_i f)(a)$。$L$ 就是「先 $s$ 后 $t$」的结果，现在「先 $t$ 后 $s$」也得到了它，两个极限的顺序就这样换了过来。$\blacksquare$

> [!tip] 证明里三个容易走错的地方
> - **中值定理的方向不能反**：要是第一次中值定理先对 $e_j$ 方向求导，下一步就需要 $\partial_i(\partial_j f)$ 在邻域存在，可连它在 $a$ 处是否存在都还没证（少了连续性，它确实可能不存在，见后面的 [[#^ce-1|反例 1]]）。必须先对 $e_i$ 方向求导，才能接上已知的 $\partial_j(\partial_i f)$。
> - **两个极限不能随手交换**：式子关于 $s,t$ 对称，不代表先令 $s\to 0$ 和先令 $t\to 0$ 结果一样，开头的 Peano 函数已经说明了这一点。第 3 步能把顺序换过来，靠的是第 2 步给出的一致估计把所有小步长统一压住了。
> - **$\theta,\eta$ 随 $s,t$ 变，不能当常数**：固定 $s$、令 $t\to 0$ 时，不能把第 1 步的 $\theta$ 当成常数，直接把 $Q(s,t)=\partial_j(\partial_i f)(a+\theta s e_i+\eta t e_j)$ 的极限写成 $\partial_j(\partial_i f)(a+\theta s e_i)$。这里错在两处：$\theta$ 会跟着 $t$ 变；而且那一点的连续性前提也没给。所以才必须绕道第 2 步的不等式。

第 2 步离不开 $\partial_j(\partial_i f)$ 在 $a$ 处的连续性。去掉连续性，结论是真的保不住，还是换套证法就能绕过去？反例说明绕不过去，而且少了它能坏成两种样子：另一种顺序可能干脆不存在，也可能存在但算出来不一样。

> [!danger] ✗ 反例 1：混合偏导不连续时，另一种顺序可能不存在
> 想让「先 $y$ 后 $x$」在原点坏掉，最直接的办法是让 $\partial_y g$ 在 $x$ 轴上等于 $\lvert x\rvert$。它在 $0$ 处有个尖角，再对 $x$ 求导就不行了。
>
> $y\lvert x\rvert$ 能做到这一点，可惜它在 $y$ 轴上（除原点外）连 $\partial_x$ 都没有。把尖角磨圆一点，换成 $g(x,y)=y\sqrt{x^2+y^2}$：原点外它处处光滑；在 $x$ 轴上因为 $g(x,0)=0$，按差商直接得到 $\partial_y g(x,0)=\lvert x\rvert$（同时 $\partial_x g(0,0)=0$）。
>
> 现在看两种顺序。原点外 $\partial_x g(x,y)=\frac{xy}{\sqrt{x^2+y^2}}$，它在 $y$ 轴上恒为 $0$，所以先 $x$ 后 $y$ 在原点处得 $\partial_y(\partial_x g)(0,0)=0$，没问题。先 $y$ 后 $x$：要求 $\lvert x\rvert$ 在 $0$ 处的导数，不存在。
>
> 坏在哪？在 $x$ 轴上（$x\ne 0$）把 $\partial_x g$ 对 $y$ 求导，得到 $\frac{x}{\lvert x\rvert}$，右半边是 $1$，左半边是 $-1$，到原点接不上。定理要的连续性，它没有。

^ce-1

> [!danger] ✗ 反例 2：混合偏导不连续时，两种顺序可能不相等（Peano 函数）
> 回看定义在 $\mathbb{R}^2$ 上的 Peano（皮亚诺）函数：
>
> $$
> f(x,y) = \begin{cases} xy\,\dfrac{x^2 - y^2}{x^2 + y^2}, & (x,y) \ne (0,0), \\ 0, & (x,y) = (0,0). \end{cases}
> $$
>
> 在 [[11-02-高阶Frechet微分与多元Taylor公式#^ex-1-1-2|例 1.1-2]] 里已经算过它在坐标轴上的一阶偏导：$\partial_x f(0,y)=-y$、$\partial_y f(x,0)=x$。由此得到原点处 $\partial_y(\partial_x f)(0,0)=-1$、$\partial_x(\partial_y f)(0,0)=+1$，两个混合偏导都存在，但差了一个负号。
>
> 坏在哪一条前提？在原点外，$f$ 是分母不为 $0$ 的有理函数，一阶偏导和 $\partial_y(\partial_x f)$ 都处处存在。加上原点处也存在，存在性方面没有毛病。沿着 $y$ 轴，从 $\partial_x f(0,y)=-y$ 对 $y$ 求导，得到 $\partial_y(\partial_x f)$ 恒为 $-1$。沿着 $x$ 轴（除原点外），$f$ 在每一点的小邻域里都光滑，用刚证的 Schwarz 定理和 $\partial_y f(x,0)=x$，立刻得到 $\partial_y(\partial_x f)(x,0)=\partial_x(\partial_y f)(x,0)=1$。
>
> 沿着两条轴逼近原点，一个趋于 $1$，一个趋于 $-1$。$\partial_y(\partial_x f)$ 在原点接不上，坏掉的还是连续性。

^ce-2

下面可以动手试一下：拖动小矩形的右上角或调节 $h, k$，也可以点预设按钮，看 Peano 函数的矩形差商 $R(h,k)$ 怎样只随矩形胖瘦在 $-1$ 和 $+1$ 之间摆动，再切到光滑函数对照它为什么会统一收拢到同一个数。

```widget
src: Attachments/widgets/analyse-schwarz-rapport.html
static: Attachments/analyse-schwarz-rapport.svg
title: 两种混合偏导为什么会不相等
```

连续性省不掉。至于两个一阶偏导的存在性：$\partial_i f$ 的存在已经包含在 $\partial_j(\partial_i f)$ 存在里了，那 $\partial_j f$ 的存在能不能也从混合偏导那里白得？

> [!danger] ✗ 反例 3：没有「$\partial_j f$ 存在」，另一种顺序写不出来
> 想试着拆掉这条前提，只需造一个和 $x$ 毫无关系、但在 $y=0$ 处有尖角的函数。取 $f(x,y) = \lvert y\rvert$，在原点处令 $(x_i, x_j) = (x, y)$。
>
> 因为 $f$ 根本不含 $x$，$\partial_x f$ 在 $\mathbb{R}^2$ 上恒为 $0$，再对 $y$ 求导得到的 $\partial_y(\partial_x f)$ 也恒为 $0$，在原点当然连续。可换个顺序来看：$\partial_y f$ 在整条 $x$ 轴上都不存在，连 $\partial_x(\partial_y f)(0,0)$ 的式子都列不出来。

^ce-3

> [!note] 📘 三个条件各管什么
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | $\partial_i f,\partial_j f$ 在 $V$ 内存在 | 第 1 步用 $\partial_i f$（已隐含在 $\partial_j(\partial_i f)$ 存在里）；第 3 步用 $\partial_j f$ 算内层极限 | 另一种顺序写不出来 | [[#^ce-3\|反例 3]]（$\lvert y\rvert$） |
> | $\partial_j(\partial_i f)$ 在 $V$ 内存在 | 第 1 步第二次中值定理 | 没法把 $Q(s,t)$ 化成混合偏导的值 | 在 $a$ 处连续本来就要求它在 $a$ 附近有定义，单独去掉这一条没有意义 |
> | $\partial_j(\partial_i f)$ 在 $a$ 处连续 | 第 2 步一致估计 | 两种坏法：另一种顺序**不存在**，或**存在但不相等** | [[#^ce-1\|反例 1]]（$y\sqrt{x^2+y^2}$）、[[#^ce-2\|反例 2]]（Peano） |

平时做题时，除了算二阶偏导放心换顺序，Schwarz 定理还常拿来做否定检验：要判断两个给定函数能不能成为同一个 $f$ 的一阶偏导，如果其中一个混合偏导在该点连续，两边的值却不一样，那么这样的 $f$ 不存在。

> [!example] 📝 例题（判断一个向量场是不是梯度）
> 是否存在定义在 $(0,0)$ 某邻域 $V$ 上的函数 $f$，使 $\partial_x f = y$、$\partial_y f = -x$ 在 $V$ 内处处成立？

> [!success]- 提示与答案
> 题目已经把两个一阶偏导直接给了出来，顺着它们就能读出混合偏导。先假设 $f$ 存在，再用 [[#^th-11-3-10|Th 11.3.10]] 看两边是否冲突。
>
> 假设这样的函数 $f$ 存在，在 Th 11.3.10 中取 $(x_i, x_j) = (x, y)$，逐条核对前提：
> - $\partial_x f = y$、$\partial_y f = -x$ 在 $V$ 内处处存在；
> - $\partial_y(\partial_x f) = \partial_y(y) = 1$ 在 $V$ 内处处存在；
> - 常数函数 $1$ 在 $(0,0)$ 处连续。
>
> 这里不需要事先验证 $f$ 是 $C^2$（二阶偏导全连续），因为定理只对其中一种求导顺序提了要求，核对 $\partial_y(\partial_x f)$ 这一边就够了。
>
> 于是定理保证 $\partial_x(\partial_y f)(0,0)$ 存在且等于 $1$。可另一边直接从 $\partial_y f = -x$ 算出来，得到 $\partial_x(\partial_y f)(0,0) = -1 \ne 1$，前后矛盾。因此这样的函数 $f$ 不存在。

> [!summary] 🔁 总结
> - **核心手法**：把两种顺序放进同一个矩形差商 $Q(s,t)$，用两次一元中值定理化成已知混合偏导的值，再用一致估计交换两个极限的顺序。
> - **什么时候想到它**：以后遇到需要交换两个极限或两次求导顺序的问题，先找一个对两种顺序都对称的共同表达式，再设法对两个参数给出一致的误差界。
> - **后面在哪再用**：后面证高阶导数的对称性（[[11-02-高阶Frechet微分与多元Taylor公式#3.1 Th 11.3.14 高阶导数的对称性（P12）|11-02 §3.1]] 的 [[11-02-高阶Frechet微分与多元Taylor公式#^th-11-3-14|Th 11.3.14]]）时，会再用一次这个小矩形。

> [!example] ✍️ 自测（先判断，再展开答案）
> 把「$\partial_j(\partial_i f)$ 在 $a$ 处连续」换成「$\partial_j(\partial_i f)$ 在 $a$ 附近有界」，定理还成立吗？

> [!success]- 答案
> **不成立。** 用 [[#^ce-2|反例 2]] 的 Peano 函数就能验证：它的两个一阶偏导和 $\partial_y(\partial_x f)$ 在 $\mathbb{R}^2$ 上处处存在，原点处 $\partial_y(\partial_x f)(0,0) = -1$，原点外直接求导可得
>
> $$
> \partial_y(\partial_x f)(x,y) = \frac{(x^2-y^2)(x^4+10x^2y^2+y^4)}{(x^2+y^2)^3}.
> $$
>
> 记 $r^2 = x^2 + y^2$，把分子拆成两块来估。第一块满足 $\lvert x^2 - y^2\rvert \le x^2 + y^2 = r^2$。第二块写成 $(x^2+y^2)^2 + 8x^2y^2$，因为 $4x^2y^2 \le (x^2+y^2)^2 = r^4$，所以 $8x^2y^2 \le 2r^4$，合起来有 $x^4 + 10x^2y^2 + y^4 \le 3r^4$。于是原点外处处满足
>
> $$
> \lvert\partial_y(\partial_x f)(x,y)\rvert \le \frac{r^2\cdot 3r^4}{r^6} = 3.
> $$
>
> 算上原点处的 $-1$，整个 $\mathbb{R}^2$ 上都有 $\lvert\partial_y(\partial_x f)\rvert \le 3$，确实有界。可两种顺序在原点依然一个是 $-1$、一个是 $+1$。
>
> 问题出在证明的第 2 步：有界只能管住函数值不跑到无穷大，管不住它从不同方向靠近 $a$ 时来回摆动。证明需要把 $\lvert\partial_j(\partial_i f) - L\rvert$ 压到任意小的 $\varepsilon$，这件事只能靠连续性做到。
