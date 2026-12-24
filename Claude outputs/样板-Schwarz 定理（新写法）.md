# 1.2 Schwarz 定理

这是新写法的样板，原来的写法见 [[11-02-高阶Frechet微分与多元Taylor公式#1.2 Th 11.3.10 Schwarz 定理（P9）|11-02 §1.2]]。

> [!tip] 💡 直白讲：混合偏导什么时候与顺序无关
> 上一节的 Peano 函数（[[11-02-高阶Frechet微分与多元Taylor公式#^ex-1-1-2|例 1.1-2]]）在原点处，先对 $x$ 再对 $y$ 求偏导（记作 $\partial_y(\partial_x f)$）得 $-1$，先对 $y$ 再对 $x$ 求偏导（$\partial_x(\partial_y f)$）得 $+1$。同一个函数，换个求导顺序为什么就变了？
>
> 取非零小步长 $s,t$，在点 $a$ 附近沿第 $i,j$ 个标准基向量 $e_i,e_j$ 画一个小矩形，把四个顶点按 ＋、−、−、＋ 相加再除以 $st$，记作
>
> $$
> Q(s,t)=\frac{f(a+se_i+te_j)-f(a+se_i)-f(a+te_j)+f(a)}{st}.
> $$
>
> ![[analyse-schwarz-rectangle.svg|760]]
>
> Peano 函数在原点处的 $Q(s,t)$ 恰好是 $\dfrac{s^2-t^2}{s^2+t^2}$：先令 $s\to 0$ 得 $-1$，先令 $t\to 0$ 得 $+1$。如图，两种求导顺序来自同一个式子 $Q(s,t)$，差别只在取极限的先后。
>
> 那么什么时候换先后不影响结果？答案是**连续性**：在两个一阶偏导 $\partial_i f,\partial_j f$ 都在 $a$ 的邻域存在的前提下，只要其中一种顺序的混合偏导在邻域存在并在 $a$ 处连续，另一种顺序就自动存在且相等。

> [!info] 📐 Th 11.3.10（Schwarz）
> 设 $G\subset\mathbb{R}^m$ 为开集，$f:G\to\mathbb{R}$，$a\in G$，$i,j\in\{1,\dots,m\}$。假设在 $a$ 的某个邻域 $V\subset G$ 内：
> a) $\partial_if$、$\partial_jf$ 存在；
> b) $\partial_j(\partial_if)$ 存在；
> c) $\partial_j(\partial_if)$ 在 $a$ 处连续。
>
> 则 $\partial_i(\partial_jf)(a)$ 存在，且 $\partial_i(\partial_jf)(a)=\partial_j(\partial_if)(a)$。

^th-11-3-10

> [!question] 🧭 入手
> - **最自然的想法**：把两个混合偏导都看作上面 $Q(s,t)$ 的累次极限，再用连续性说明联合极限存在，从而两个累次极限相等。
> - **为什么会这么想**：$\partial_j(\partial_i f)$ 是「先沿 $e_i$ 做差商、再沿 $e_j$ 做差商」的极限，把两次差商写在一起就是 $Q(s,t)$，而 $Q$ 的写法关于 $(i,s)\leftrightarrow(j,t)$ 对称。手里唯一「存在且连续」的二阶信息是 $\partial_j(\partial_i f)$，所以要设法把 $Q(s,t)$ 改写成 $\partial_j(\partial_i f)$ 在靠近 $a$ 某点的值。这正是两次一元中值定理（[[11-01-多元函数的微分与基本性质#3.1 Th 11.3.1 标量中值定理 TAF（P6–P7）|第 1 篇 §3.1]] 的 TAF，*théorème des accroissements finis*）能做的事，与 [[11-01-多元函数的微分与基本性质#3.8 Th 11.3.7 偏导连续 ⇒ 可微（P8）|第 1 篇 §3.8]] 的「坐标阶梯 + 中值定理」是同一手法。
> - **为什么不选别的路**：直接算 $\partial_i(\partial_j f)(a)$ 需要知道 $\partial_j f$ 在 $a$ 附近沿 $e_i$ 的变化，而前提对 $\partial_i(\partial_j f)$ 什么都没给，只能借道 $Q(s,t)$ 绕回已知的 $\partial_j(\partial_i f)$。也不能先证 $f\in C^2$（二阶偏导全连续）再引用「$C^2$ 函数混合偏导相等」，那正是要证结论的特例，会循环论证。
>
> **证明骨架**：① 两次中值定理把 $Q(s,t)$ 化成 $\partial_j(\partial_i f)$ 在中值点的值 → ② 由 c) 给出对 $s,t$ 一致的误差界 → ③ 在不等式里先令 $t\to 0$ 再令 $s\to 0$。先自己试着写一遍，卡住再展开。

> [!note]- 折叠证明：Schwarz 定理（两次中值定理 + 一致估计）
> 当 $i = j$ 时，结论就是 b) 在点 $a$ 处的情形，无需额外证明。下面设 $i \ne j$，记 $L := \partial_j(\partial_i f)(a)$。
>
> 由于 $V$ 是 $a$ 的邻域，存在 $r > 0$，使闭正方形 $S_r := \{a + \sigma e_i + \tau e_j : \lvert\sigma\rvert \le r,\ \lvert\tau\rvert \le r\} \subset V$。对所有 $0 < \lvert s\rvert, \lvert t\rvert \le r$，前面的矩形差商 $Q(s,t)$ 都有定义。
>
> **第 1 步（两次中值定理）**：固定 $0 < \lvert s\rvert, \lvert t\rvert \le r$，对介于 $0$ 与 $s$ 之间的 $\sigma$ 定义 $\chi(\sigma) := f(a + \sigma e_i + t e_j) - f(a + \sigma e_i)$。这些点都在 $S_r \subset V$ 内，由 a)，$\chi$ 在该闭区间上处处可导（因而连续），且 $\chi'(\sigma) = \partial_i f(a + \sigma e_i + t e_j) - \partial_i f(a + \sigma e_i)$。
>
> 由一元中值定理，存在 $\theta \in \,]0, 1[$（不论 $s$ 正负，$\theta s$ 都严格介于 $0$ 与 $s$ 之间），使 $\chi(s) - \chi(0) = s\,\chi'(\theta s)$，即
>
> $$
> Q(s,t) = \frac{\chi(s) - \chi(0)}{st} = \frac{\partial_i f(a + \theta s e_i + t e_j) - \partial_i f(a + \theta s e_i)}{t}.
> $$
>
> ↳ *为什么*：先沿 $e_i$ 方向组合，右边变成 $\partial_i f$ 沿 $e_j$ 方向的差商，下一步正好用上 b)。
>
> 接着固定这个 $\theta$，对介于 $0$ 与 $t$ 之间的 $\tau$ 定义 $\psi(\tau) := \partial_i f(a + \theta s e_i + \tau e_j)$。因 $\lvert\theta s\rvert < \lvert s\rvert \le r$、$\lvert\tau\rvert \le \lvert t\rvert \le r$，点仍在 $S_r \subset V$ 内；由 b)，$\psi$ 在该闭区间上处处可导，且 $\psi'(\tau) = \partial_j(\partial_i f)(a + \theta s e_i + \tau e_j)$。
>
> 再用一次一元中值定理，存在 $\eta \in \,]0, 1[$，使
>
> $$
> Q(s,t) = \frac{\psi(t) - \psi(0)}{t} = \partial_j(\partial_i f)(a + \theta s e_i + \eta t e_j).
> $$
>
> **第 2 步（一致估计）**：由 c)，$\partial_j(\partial_i f)$ 在 $a$ 处连续。任给 $\varepsilon > 0$，存在 $\delta \in \,]0, r]$，使只要 $\lvert\sigma\rvert < \delta$ 且 $\lvert\tau\rvert < \delta$，就有
>
> $$
> \lvert\partial_j(\partial_i f)(a + \sigma e_i + \tau e_j) - L\rvert < \varepsilon.
> $$
>
> 当 $0 < \lvert s\rvert, \lvert t\rvert < \delta$ 时，由 $0 < \theta, \eta < 1$ 可知 $\lvert\theta s\rvert, \lvert\eta t\rvert < \delta$，中值点落在 $\lvert\sigma\rvert < \delta,\ \lvert\tau\rvert < \delta$ 的小正方形内，于是
>
> $$
> \lvert Q(s,t) - L\rvert < \varepsilon \qquad (0 < \lvert s\rvert, \lvert t\rvert < \delta).
> $$
>
> ↳ *为什么*：这个估计只用到 $0 < \theta, \eta < 1$，不依赖 $\theta, \eta$ 的具体值，对所有小 $s,t$ 同时成立。
>
> **第 3 步（先令 $t \to 0$，再令 $s \to 0$）**：目标是凑出 $\partial_j f$ 沿 $e_i$ 方向的差商，所以先固定一个满足 $0 < \lvert s\rvert < \delta$ 的 $s$，令 $t \to 0$（先令 $s \to 0$ 只会回到已知的 $\partial_j(\partial_i f)(a)$）。由 a)，$\partial_j f$ 在 $a + se_i$ 和 $a$ 处都存在，因此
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
> ↳ *为什么*：第 2 步给出的是对 $s,t$ 一致的界，先令 $t \to 0$ 时不等式能保留下来，从而完成极限顺序的交换。
>
> 因为 $\varepsilon > 0$ 是任意的，上式按极限定义正好说明 $\partial_i(\partial_j f)(a)$ 存在且等于 $L = \partial_j(\partial_i f)(a)$。$\blacksquare$

> [!note] 📘 三个条件各管什么
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | a) $\partial_i f,\partial_j f$ 存在 | 第 1 步用 $\partial_i f$（已包含在 b) 里）；第 3 步用 $\partial_j f$ | 另一种顺序写都写不出来 | [[#^ce-3\|反例 3]]（$\lvert y\rvert$） |
> | b) $\partial_j(\partial_i f)$ 存在 | 第 1 步第二次中值定理 | 等式右边没有东西可取值 | — |
> | c) $\partial_j(\partial_i f)$ 在 $a$ 连续 | 第 2 步一致估计 | 两种坏法：另一种顺序**不存在**，或**存在但不相等** | [[#^ce-1\|反例 1]]（$y\sqrt{x^2+y^2}$）、[[#^ce-2\|反例 2]]（Peano） |

> [!tip] 证明里三个容易走错的地方（为什么一定要这样写？）
> 证完回头看，证明里有三个细节一旦写松，推理就会断掉：
> - **中值定理的方向不能反**：如果先沿 $e_j$ 方向作差，第一次中值定理会得到 $\partial_j f$ 沿 $e_i$ 方向的差商，下一步就需要 $\partial_i(\partial_j f)$ 在邻域存在，但前提根本没给这个，连它在 $a$ 这一点存在都还是要证的。[[#^ce-1|反例 1]] 说明，就算 a) 和 b) 处处成立，反序混合偏导在原点照样可以不存在；必须先沿 $e_i$ 方向组合，再用上已知的 $\partial_j(\partial_i f)$。
> - **两个极限不能随手交换**：开头 Peano 函数的 $Q(s,t)=\frac{s^2-t^2}{s^2+t^2}$ 已经说明，写法对称不代表可以交换累次极限（见 [[#^ce-2|反例 2]]）。第 3 步能换顺序，全靠第 2 步给出了对所有小 $s,t$ 同时成立的一致估计 $\lvert Q(s,t) - L\rvert < \varepsilon$。
> - **$\theta,\eta$ 随 $s,t$ 变，不是常数**：不能把第 1 步的中值点 $a+\theta s e_i+\eta t e_j$ 当成固定点去取极限。还是拿 [[#^ce-2|反例 2]] 的 Peano 函数看：它满足 a) 和 b)，却有 $Q(s,s)=0$、$Q(s,2s)=-\frac35$，步长再小，中值点处的值也不会稳定到同一个数；必须只用 $0<\theta,\eta<1$ 把中值点框进边长 $2\delta$ 的小正方形，再靠连续性 c) 才能一致压住它。

下面三个反例按坏法排列：前两个坏在 c)（分别是「不存在」与「不相等」），第三个坏在 a)。

> [!danger] ✗ 反例 1：没有 c)，另一种顺序可能不存在
> **想法**：只满足 a) 和 b)、去掉连续性 c) 时，反序混合偏导连「存在」都保证不了。构造一个让 $\partial_y g$ 在 $x$ 轴上变成 $\lvert x\rvert$ 的函数，就能在原点制造尖角。
>
> **演算**：取 $g(x,y) = y\sqrt{x^2+y^2}$。在原点外，$\partial_x g(x,y) = \dfrac{xy}{\sqrt{x^2+y^2}}$，$\partial_y g(x,y) = \dfrac{x^2+2y^2}{\sqrt{x^2+y^2}}$。在原点，由 $g(x,0)=0$ 与 $g(0,y)=y\lvert y\rvert$ 按定义算出 $\partial_x g(0,0) = 0$、$\partial_y g(0,0) = 0$，所以 a) 处处成立，且对一切 $x$ 都有 $\partial_y g(x,0) = \lvert x\rvert$。
>
> 再算 $\partial_y(\partial_x g)$：原点外为
>
> $$
> \partial_y(\partial_x g)(x,y) = \frac{x^3}{(x^2+y^2)^{3/2}},
> $$
>
> 原点处因 $\partial_x g(0,y) \equiv 0$ 得 $\partial_y(\partial_x g)(0,0) = 0$，所以 b) 处处成立。但沿 $x$ 轴（$y=0$）在 $x>0$ 时该式恒为 $1$、$x<0$ 时恒为 $-1$，在原点不连续，c) 失效。另一顺序 $\partial_x(\partial_y g)(0,0)$ 是 $\lvert x\rvert$ 在 $x=0$ 处的导数，不存在。
>
> **看点**：没有 c) 时，就算两个一阶偏导和一个混合偏导处处存在，另一个混合偏导在原点也可以根本不存在。

^ce-1

> [!danger] ✗ 反例 2：没有 c)，两种顺序可能不相等（Peano 函数）
> **想法**：同样去掉 c)，另一种坏法是两个混合偏导都存在但值不同。开头已经算过它的 $Q(s,t)$，这里只核对究竟是哪一条前提坏了。
>
> **演算**：在 $\mathbb{R}^2$ 上定义 Peano（皮亚诺）函数
>
> $$
> f(x,y) = \begin{cases} xy\,\dfrac{x^2 - y^2}{x^2 + y^2}, & (x,y) \ne (0,0), \\ 0, & (x,y) = (0,0). \end{cases}
> $$
>
> 因为 $f$ 在两条坐标轴上为 $0$，原点处的 $Q(s,t)$ 就是「直白讲」里的 $\frac{s^2-t^2}{s^2+t^2}$，两个混合偏导在原点分别是 $-1$ 与 $+1$（偏导逐项计算见 [[11-02-高阶Frechet微分与多元Taylor公式#^ex-1-1-2|原讲义例 1.1-2]]）。a) 和 b) 在 $\mathbb{R}^2$ 上处处成立，但原点外
>
> $$
> \partial_y(\partial_x f)(x,y) = \frac{(x^2-y^2)(x^4+10x^2y^2+y^4)}{(x^2+y^2)^3}
> $$
>
> 沿 $x$ 轴恒为 $1$、沿 $y$ 轴恒为 $-1$，在原点不连续，坏掉的正是 c)。
>
> **看点**：没有连续性 c) 给出一致估计，就算两个混合偏导都存在，结果依然可以相差一个负号。

^ce-2

> [!danger] ✗ 反例 3：没有「$\partial_j f$ 存在」，另一种顺序写不出来
> **想法**：b) 已经要求 $\partial_j(\partial_i f)$ 存在，容易误以为 a) 里顺带要求 $\partial_j f$ 存在是多余的。找一个与 $x$ 无关、却在 $y=0$ 处有尖角的函数就能看清。
>
> **演算**：取 $f(x,y) = \lvert y\rvert$，在原点令 $(x_i, x_j) = (x, y)$。由于 $f$ 不依赖 $x$，$\partial_x f \equiv 0$，从而 $\partial_y(\partial_x f) \equiv 0$ 在 $\mathbb{R}^2$ 上处处存在且连续，b) 和 c) 都满足。但 $\partial_y f$ 在整条 $x$ 轴上都不存在，a) 缺了一半，反序混合偏导 $\partial_x(\partial_y f)(0,0)$ 也无从谈起。
>
> **看点**：b) 只管得到 $\partial_i f$，管不到 $\partial_j f$。

^ce-3

> [!example] 🧪 例（正例：用 Schwarz 省掉一次计算）
> **想法**：初等函数的混合偏导往往一个好算、一个难算。定理允许只算好算的那一边。
>
> **演算**：求 $f(x,y) = x\,e^{xy}$ 的 $\partial_y(\partial_x f)$。先对 $y$ 求导不用乘法法则，直接得 $\partial_y f = x^2 e^{xy}$，再对 $x$ 求导得 $\partial_x(\partial_y f) = 2x e^{xy} + x^2 y e^{xy}$，它在 $\mathbb{R}^2$ 上处处连续；又 $\partial_x f$、$\partial_y f$ 处处存在，在 [[#^th-11-3-10|Th 11.3.10]] 中取 $(x_i, x_j) = (y, x)$，无需再算另一边，直接得到 $\partial_y(\partial_x f) = 2x e^{xy} + x^2 y e^{xy}$。（直接算另一边核对：$\partial_x f = (1+xy)e^{xy}$，再对 $y$ 求导得 $xe^{xy} + (1+xy)xe^{xy} = 2xe^{xy} + x^2ye^{xy}$，一致。）
>
> **看点**：只要确认两个一阶偏导都存在，并且好算的那一侧混合偏导连续，就能直接省掉另一侧的二阶求导。

> [!example] 📝 例题（判断一个向量场是不是梯度）
> 是否存在定义在 $(0,0)$ 某邻域 $V$ 上的函数 $f$，使 $\partial_x f = y$、$\partial_y f = -x$ 在 $V$ 内处处成立？

> [!success]- 提示与答案
> **入手**：题目已经给出两个一阶偏导，可以直接从它们读出混合偏导。假设 $f$ 存在，用 [[#^th-11-3-10|Th 11.3.10]] 检验两个混合偏导是否冲突即可，比先积分再补证「偏导为零则与该变量无关」更直接。
>
> **解**：假设这样的函数 $f$ 存在，在 Th 11.3.10 中取 $(x_i, x_j) = (x, y)$ 核对三条前提：
> a) $\partial_x f = y$、$\partial_y f = -x$ 在 $V$ 内处处存在；
> b) $\partial_y(\partial_x f) = \partial_y(y) = 1$ 在 $V$ 内处处存在；
> c) 常数函数 $1$ 在 $(0,0)$ 连续。
>
> 这里不需要先验证 $f$ 是 $C^2$（二阶偏导全连续），因为定理只要求其中一种求导顺序满足条件，核对上面这一边就够了。
>
> 由定理可知 $\partial_x(\partial_y f)(0,0)$ 存在且等于 $1$。但直接从 $\partial_y f = -x$ 算出 $\partial_x(\partial_y f)(0,0) = -1 \ne 1$，矛盾，因此这样的函数 $f$ 不存在。

> [!summary] 🔁 总结
> - **方法**：矩形差商 + 两次一元中值定理 + 一致估计换极限顺序。
> - **看到什么信号想到它**：要交换两个极限或两次求导的顺序时，先找一个对两种顺序共同的表达式，再找对两个参数一致的估计。
> - **后面在哪再用**：[[11-02-高阶Frechet微分与多元Taylor公式#3.1 Th 11.3.14 高阶导数的对称性（P12）|11-02 §3.1]] 的 [[11-02-高阶Frechet微分与多元Taylor公式#^th-11-3-14|Th 11.3.14]]（高阶导数对称性）用的是同一个平行四边形交错和 $\Delta_t$，只是把坐标方向换成任意方向 $u,v$，把「偏导连续」换成「一阶微分 $Df$ 可微」；[[11-01-多元函数的微分与基本性质#3.8 Th 11.3.7 偏导连续 ⇒ 可微（P8）|第 1 篇 §3.8]] 的坐标阶梯是它的一阶版本。

> [!example] ✍️ 自测（先判断，再展开答案）
> 把条件 c) 换成「$\partial_j(\partial_i f)$ 在 $a$ 附近有界」，定理还成立吗？

> [!success]- 答案
> **不成立。** [[#^ce-2|反例 2]] 的 Peano 函数满足 a) 和 b)。在原点外记 $r^2 = x^2 + y^2$，则 $\lvert x^2 - y^2\rvert \le r^2$，且由 $4x^2y^2 \le (x^2+y^2)^2 = r^4$ 得 $x^4 + 10x^2y^2 + y^4 = (x^2+y^2)^2 + 8x^2y^2 \le 3r^4$，所以 $\lvert\partial_y(\partial_x f)(x,y)\rvert \le \dfrac{r^2\cdot 3r^4}{r^6} = 3$（原点处为 $-1$），绝对值不超过 $3$；但两种顺序在原点一个是 $-1$、一个是 $+1$。
>
> 有界只能管住大小，管不住从不同方向靠近 $a$ 时的值；证明第 2 步要的是把 $\lvert\partial_j(\partial_i f)-L\rvert$ 压到任意小的 $\varepsilon$，这只能靠连续性。

> [!note]- 原稿与校对
> 对应手写原稿 P9 的 [[11-02-高阶Frechet微分与多元Taylor公式#^th-11-3-10|Th 11.3.10]]（Schwarz）。原稿将证明留作练习（*Dém. exo*），这里补全了完整证明，并配套了示意图、反例与自测。
