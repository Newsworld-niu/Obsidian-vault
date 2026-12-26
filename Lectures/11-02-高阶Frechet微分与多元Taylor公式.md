---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[数学分析（多元）]]"
order: 1102
chapter: "Chapitre 11 (2/5)"
topics:
  - "[[Multivariable Calculus]]"
  - "[[Differential Calculus]]"
status: learning
created: 2026-11-28
updated: 2026-12-25
last_reviewed:
---

# 11-02 高阶 Fréchet 微分与多元 Taylor 公式

> [!info] 本篇定位
> - **系列导航**：[[11-01-多元函数的微分与基本性质|← 11-01：微分与基本性质]] ｜ **11-02（本文）** ｜ [[11-03-多元函数极值与曲面切平面|11-03：极值与切平面 →]]
> - **课程页**：[[数学分析（多元）]]
> - **前置**：[[11-01-多元函数的微分与基本性质#3.1 标量中值定理（TAF）|11-01 §3.1 标量中值定理]]、[[11-01-多元函数的微分与基本性质#3.3 向量值中值不等式|§3.3 向量标量化]]、[[11-01-多元函数的微分与基本性质#3.4 偏导连续推可微|§3.4 偏导连续推可微]]、[[11-01-多元函数的微分与基本性质#3.5 C¹ 类函数与微分的连续性|§3.5]] 的 $C^1$ 刻画

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 写出 Schwarz 定理的前提和结论。 → [[#1.2 Schwarz 定理]]
> 2. 写出二阶 Fréchet 导数 $D^2f(a)$ 的严格定义。 → [[#2.2 二阶 Fréchet 导数与双线性映射]]
> 3. 多元 Taylor 公式的 Lagrange 余项和 Peano 余项差在哪？ → [[#4.2 Lagrange 余项与 Peano 余项]]

---

11-01 用切平面 $f(x)+Df(x)h$ 逼近多元函数，误差是 $o(\lVert h\rVert)$。可是站在碗底 $f(x,y)=x^2+y^2$ 的原点和马鞍 $g(x,y)=x^2-y^2$ 的原点，两者的切平面完全一样，一阶微分都是 $0$，一个朝四周往上翘，另一个却沿 $y$ 方向往下掉。一阶微分看不出曲面的弯曲。

要分辨弯曲，就需要高阶微分与多元 Taylor 公式。升到高维后，需要依次回答三件事：偏导数的求导顺序什么时候可以交换，对取值于线性映射空间的 $Df$ 再求导会得到什么对象，以及多元 Taylor 公式的几种余项各自适合什么场合。整篇反复用到同一种手法：沿直线 $t\mapsto x+th$ 把多元函数限制成一元函数。

---

## 1 高阶偏导数、Schwarz 定理与 Cᵏ 类

### 1.1 高阶偏导数与求导顺序

本节在坐标语言下讨论：设 $G\subset\mathbb{R}^m$ 为区域（非空连通开集，见 [[11-01-多元函数的微分与基本性质#3.2 区域连通性与零微分推常数|11-01 §3.2]]），$f:G\to\mathbb{R}$，第 $i$ 个标准基向量记作 $e_i$，一阶偏导数记作 $\partial_i f$（见 [[11-01-多元函数的微分与基本性质#1.5 偏导数与微分的坐标表达|11-01 §1.5]]）。

如果 $\partial_i f$ 在 $G$ 的每一点都存在，它本身就是定义在 $G$ 上的实值函数，可以继续对某个坐标 $x_j$ 求偏导。这里唯一需要提前讲清的是记号顺序：按函数复合的习惯，先对 $x_i$ 求导、再对 $x_j$ 求导，写作 $\partial_{ji}f$，**最右边的下标先求导**。

> [!note] 📘 Déf-Notation 11.3.9（高阶偏导数，*dérivée partielle d'ordre deux*）
> 设 $G\subset\mathbb{R}^m$ 为区域，$f:G\to\mathbb{R}$。若 $\dfrac{\partial f}{\partial x_i}$ 在 $G$ 的每一点都存在，且它关于 $x_j$ 的偏导数在点 $x$ 存在，则称之为 $f$ 在 $x$ 处关于 $x_j,x_i$ 的**二阶偏导数**，记作
>
> $$
> \frac{\partial}{\partial x_j}\!\left(\frac{\partial f}{\partial x_i}\right)\!(x),\qquad \partial_{ji}f(x),\qquad \frac{\partial^2 f}{\partial x_j\,\partial x_i}(x).
> $$
>
> 更一般地，若 $\partial_{i_k\cdots i_1}f$ 在 $G$ 上处处存在，并且它在 $x$ 处关于 $x_{i_{k+1}}$ 的偏导数存在，就递归定义 $(k+1)$ 阶偏导数为
>
> $$
> \partial_{i_{k+1}i_k\cdots i_1}f(x)=\partial_{i_{k+1}}\!\left(\partial_{i_k\cdots i_1}f\right)\!(x).
> $$
>
> 下标从右往左依次求导，$i_1$ 最先，$i_{k+1}$ 最后。$i=j$ 时记作 $\partial_{ii}f=\dfrac{\partial^2 f}{\partial x_i^2}$；二元函数也写作 $f_{xx}, f_{yx}$，其中 $f_{yx}=\partial_y(\partial_x f)$。

^def-11-3-9

注意定义里「在 $G$ 的每一点都存在」这一句。对 $f(x,y)=y\lvert x\rvert$，在 $y\ne 0$ 处 $\partial_x f(0,y)$ 不存在，$\partial_x f$ 在 $\mathbb{R}^2$ 上不是处处有定义的函数，所以谈不上对 $\partial_x f$ 求二阶偏导（尽管沿 $x$ 轴看 $f(x,0)\equiv 0$ 显得很光滑）。

先看一个后面会反复用到的简单多项式：$f(x,y)=x^2y$。它的一阶偏导 $\partial_x f=2xy$、$\partial_y f=x^2$ 在 $\mathbb{R}^2$ 上处处存在，于是四个二阶偏导为

$$
\partial_{xx}f=2y,\qquad \partial_{yx}f=\partial_y(2xy)=2x,\qquad \partial_{xy}f=\partial_x(x^2)=2x,\qquad \partial_{yy}f=0.
$$

继续求三阶偏导，只有含两个 $x$、一个 $y$ 的三个排列 $\partial_{xxy}f=\partial_{xyx}f=\partial_{yxx}f=2$ 非零，其余三阶偏导和所有四阶偏导都为 $0$。这里两个混合偏导 $\partial_{yx}f$ 和 $\partial_{xy}f$ 相等（原因见 [[#1.2 Schwarz 定理|§1.2]]），但顺序约定不能省略：换一个函数，两种顺序就会给出不同的数。

> [!danger] ✗ 例 1.1-2：求导顺序会改变结果（Peano 函数）
> 考虑定义在 $\mathbb{R}^2$ 上的 Peano（皮亚诺）函数
>
> $$
> f(x,y) = \begin{cases} xy\,\dfrac{x^2-y^2}{x^2+y^2}, & (x,y)\ne (0,0), \\ 0, & (x,y)=(0,0). \end{cases}
> $$
>
> 在两条坐标轴上 $f(x,0)=f(0,y)=0$。对任意 $y\ne 0$，直接按差商算原点外 $y$ 轴上的 $\partial_x f$：
>
> $$
> \partial_x f(0,y) = \lim_{x\to 0}\frac{f(x,y)-f(0,y)}{x} = \lim_{x\to 0}y\,\frac{x^2-y^2}{x^2+y^2} = -y,
> $$
>
> 而在原点处由 $f(x,0)=0$ 得 $\partial_x f(0,0)=0$，合起来 $\partial_x f(0,y)=-y$ 对一切 $y\in\mathbb{R}$ 成立。同理可得 $\partial_y f(x,0)=x$ 对一切 $x\in\mathbb{R}$ 成立。
>
> 再对这两个一元函数在 $0$ 处求导，立刻得到
>
> $$
> \partial_{yx}f(0,0)=\partial_y(\partial_x f)(0,0)=-1,\qquad \partial_{xy}f(0,0)=\partial_x(\partial_y f)(0,0)=+1.
> $$
>
> 先对 $x$ 再对 $y$ 得 $-1$，先对 $y$ 再对 $x$ 得 $+1$。部分英文教材把 $(f_x)_y$ 记作 $f_{xy}$，下标顺序与本课相反；数值事实不变，读公式前务必先看下标约定。

^ex-1-1-2

### 1.2 Schwarz 定理

上一节的 Peano 函数（[[#^ex-1-1-2|例 1.1-2]]）在原点处，先对 $x$ 再对 $y$ 求偏导（$\partial_y(\partial_x f)$）得 $-1$，换个顺序先对 $y$ 再对 $x$（$\partial_x(\partial_y f)$）却得 $+1$。换个顺序为什么就变了号？把两次偏导拆回差商，就能看明白。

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
> - **为什么会这么想**：$\partial_j(\partial_i f)$ 是先沿 $e_i$、再沿 $e_j$ 做差商的极限，合写成一个分式就是矩形差商 $Q(s,t)$。手里唯一连续的二阶信息是 $\partial_j(\partial_i f)$，想把差商化成导数在中间某点的值，用的正是两次一元中值定理（[[11-01-多元函数的微分与基本性质#3.1 标量中值定理（TAF）|11-01 §3.1]] 的 TAF，*théorème des accroissements finis*），和 [[11-01-多元函数的微分与基本性质#3.4 偏导连续推可微|11-01 §3.4]] 是同一种手法。
> - **为什么不选别的路**：要是从定义硬算 $\partial_i(\partial_j f)(a)$，就需要知道 $\partial_j f$ 沿 $e_i$ 方向怎么变化。可前提没给 $\partial_i(\partial_j f)$ 的任何信息，正面走不通，所以借道同一个 $Q(s,t)$，绕回已知的 $\partial_j(\partial_i f)$。另外，也不能先证 $f$ 是 $C^2$ 函数（二阶偏导全连续）再套用 $C^2$ 情形，因为满足定理条件的 $f$ 可能根本不是 $C^2$：例如 $f(x,y)=x\lvert x\rvert$ 满足定理在原点的全部条件，但 $\partial_x(\partial_x f)(0,0)$ 不存在。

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
> - **两个极限不能随手交换**：先沿 $e_i$ 还是先沿 $e_j$ 配对，得到的是同一个分式 $Q(s,t)$，但这不代表先令 $s\to 0$ 和先令 $t\to 0$ 结果一样，开头的 Peano 函数已经说明了这一点。第 3 步能把顺序换过来，靠的是第 2 步给出的一致估计把所有小步长统一压住了。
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
> 在 [[#^ex-1-1-2|例 1.1-2]] 里已经算过它在坐标轴上的一阶偏导：$\partial_x f(0,y)=-y$、$\partial_y f(x,0)=x$。由此得到原点处 $\partial_y(\partial_x f)(0,0)=-1$、$\partial_x(\partial_y f)(0,0)=+1$，两个混合偏导都存在，但差了一个负号。
>
> 坏在哪一条前提？在原点外，$f$ 是分母不为 $0$ 的有理函数，一阶偏导和 $\partial_y(\partial_x f)$ 都处处存在。加上原点处也存在，存在性方面没有毛病。沿着 $y$ 轴，从 $\partial_x f(0,y)=-y$ 对 $y$ 求导，得到 $\partial_y(\partial_x f)$ 恒为 $-1$。沿着 $x$ 轴（除原点外），$f$ 在每一点的小邻域里都光滑，用刚证的 Schwarz 定理和 $\partial_y f(x,0)=x$，立刻得到 $\partial_y(\partial_x f)(x,0)=\partial_x(\partial_y f)(x,0)=1$。
>
> 沿着两条轴逼近原点，一个趋于 $1$，一个趋于 $-1$。$\partial_y(\partial_x f)$ 在原点接不上，坏掉的还是连续性。

^ce-2

拖动矩形的右上角，看「四角差 ÷ 面积」这个值怎样随矩形的胖瘦变化，再切到光滑函数比一比。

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
> | $\partial_j(\partial_i f)$ 在 $V$ 内存在 | 第 1 步第二次中值定理 | 没法把 $Q(s,t)$ 化成混合偏导的值 | 单独列出来，是为了保证第二次中值定理在整段上可用；只说「在 $a$ 处连续」，管不到 $a$ 附近是不是每一点都有定义 |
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
> - **后面在哪再用**：后面证高阶导数的对称性（[[#3.1 高阶导数的对称性|§3.1]] 的 [[#^th-11-3-14|Th 11.3.14]]）时，会再用一次这个小矩形。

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

### 1.3 Cᵏ 类函数

每次都逐对核对 Schwarz 条件很繁琐，日常使用时常把「足够光滑」归为一个统一类别。11-01 的 $C^1$ 要求所有一阶偏导连续；升到 $k$ 阶，只需对所有 $k$ 阶偏导提同样要求。

> [!note] 📘 Déf 11.3.11（$C^{(k)}$ 类，*$k$ fois continûment différentiable*）
> 设 $G\subset\mathbb{R}^m$ 为区域，$f:G\to\mathbb{R}$，$k\ge 1$ 为正整数。若对所有 $i_1,\dots,i_k\in\{1,\dots,m\}$，偏导数 $\partial_{i_1\cdots i_k}f$（仍按最右下标先求导，即先对 $x_{i_k}$、最后对 $x_{i_1}$，方便后文与 $D^k f$ 的第 $1,\dots,k$ 个槽依次对应）在 $G$ 上存在且连续，则称 $f$ 在 $G$ 上 **$k$ 次连续可微**，记作 $f\in C^{(k)}(G,\mathbb{R})$ 或 $f\in C^{(k)}(G)$，下文统一简记为 $C^k(G)$（两者同义）。
>
> 约定 $C^0(G)$ 为 $G$ 上的连续函数全体，$C^\infty(G)=\bigcap_{k\ge 1}C^k(G)$。按 [[#^def-11-3-9|Déf-Notation 11.3.9]] 的递归定义，$k$ 阶偏导在 $G$ 上存在已经隐含所有低阶偏导在 $G$ 上处处存在。

^def-11-3-11

这个定义只检查最高阶（$k$ 阶）偏导是否连续，却自动附带两条实用的性质：更低阶的偏导全部自动连续，而且 $2$ 阶到 $k$ 阶的偏导值与求导顺序无关。

> [!info] 📐 命题 1.3（低阶自动连续与高阶顺序无关）
> 设 $f\in C^k(G)$（$k\ge 1$）。则：
> 1. 所有阶数 $\le k$ 的偏导数都在 $G$ 上连续，特别地当 $k\ge 2$ 时 $C^k(G)\subset C^{k-1}(G)$；
> 2. 当 $k\ge 2$ 时，对任意 $2\le p\le k$，$p$ 阶偏导 $\partial_{i_1\cdots i_p}f$ 的值与下标的排列顺序无关。

^prop-1-3

这两条都可以几步证完。第一条从顶层往下递推：任取一个 $p$ 阶偏导 $g$（$p$ 从 $k-1$ 降到 $0$），它的一阶偏导全是 $(p+1)$ 阶偏导，按归纳假设在开集 $G$ 上连续；由 [[11-01-多元函数的微分与基本性质#^th-11-3-7|11-01 Th 11.3.7]]（偏导在邻域存在且该点连续推可微）和 [[11-01-多元函数的微分与基本性质#^prop-11-1-8|Prop 11.1.8]]（可微推连续），$g$ 在 $G$ 上处处可微因而连续。

第二条靠「相邻对换生成全部排列」。要交换 $\partial_{i_1\cdots i_p}f$ 中第 $r$ 位和第 $r+1$ 位这两个相邻下标，先把内层已求好的部分记作 $g:=\partial_{i_{r+2}\cdots i_p}f$（$r=p-1$ 时 $g=f$）。此时 $g$ 的两个一阶偏导以及混合偏导 $\partial_{i_r}(\partial_{i_{r+1}}g)$ 都是阶数 $\le p\le k$ 的偏导，在 $G$ 上处处存在且连续；对 $g$ 用 [[#^th-11-3-10|Th 11.3.10]]（Schwarz 定理）得 $\partial_{i_r i_{r+1}}g = \partial_{i_{r+1}i_r}g$ 在 $G$ 上处处相等，再在外面依次作用 $\partial_{i_{r-1}},\dots,\partial_{i_1}$ 即可。把任意排列拆成有限次相邻对换，就得到顺序无关。

反过来看，$f\notin C^2$ 有两种不同情形：一种是某个二阶偏导不存在，例如 $f(x,y)=x\lvert x\rvert+y^2$（$\partial_x f=2\lvert x\rvert$、$\partial_y f=2y$ 都连续，故 $f\in C^1(\mathbb{R}^2)$，但 $\partial_{xx}f(0,y)$ 不存在）；另一种是全部二阶偏导都存在，但其中某个不连续，比如 [[#^ce-2|Peano 函数]]的混合偏导。

---

## 2 一般 Fréchet 微分与高阶导数

### 2.1 赋范空间上的 Fréchet 可微

上一节一直停留在坐标偏导数里，现在要给整个微分映射 $Df$ 再求一次导。$Df$ 把点 $x$ 映到一个线性映射 $Df(x)\in\mathcal{L}(\mathbb{R}^m,\mathbb{R}^n)$，取值空间变成了线性映射构成的空间。有限维时固然可以把 $Df$ 当作矩阵值函数逐个元素求导；为了统一处理（也包括无穷维），下面把 11-01 的微分定义推广到更一般的向量空间之间。

要写出「误差比增量 $\lVert h\rVert$ 小得多」，定义域 $E$ 只需要配一个**范数**（即满足三公理的「长度」函数 $\lVert\cdot\rVert:E\to[0,+\infty[$：仅零向量范数为 $0$ 的正定性、$\lVert\lambda x\rVert=\lvert\lambda\rvert\lVert x\rVert$ 的绝对齐次性，以及 $\lVert x+y\rVert\le\lVert x\rVert+\lVert y\rVert$ 的三角不等式），这样的空间称为**赋范向量空间**（*espace vectoriel normé*）。目标空间 $F$ 甚至暂时不需要范数，只要能谈极限且极限唯一就够了，这就是 **Hausdorff 拓扑向量空间**（*espace vectoriel topologique séparé*：加法和数乘连续，且任意两不同点有不相交的邻域）。

> [!note] 📘 Déf 11.3.12（Fréchet 可微，*différentiable au sens de Fréchet*）
> 设 $E$ 为实赋范向量空间，$F$ 为实 Hausdorff 拓扑向量空间，$U\subset E$ 为开集（或 $a$ 的邻域；取 $U=E$ 即全空间情形），$f:U\to F$，$a\in U$。若存在**连续线性映射** $L:E\to F$，使对满足 $a+h\in U$ 的小增量 $h$（$h\to 0$）有
>
> $$
> f(a+h)=f(a)+L(h)+o(\lVert h\rVert),
> $$
>
> 等价地
>
> $$
> \lim_{h\to 0}\frac{f(a+h)-f(a)-L(h)}{\lVert h\rVert}=0,
> $$
>
> 则称 $f$ 在 $a$ 处 **Fréchet（弗雷歇）可微**。上述极限的精确含义是：对 $0_F$ 的每个邻域 $W$，存在 $\delta>0$，使只要 $0<\lVert h\rVert<\delta$ 且 $a+h\in U$ 就有 $\dfrac{f(a+h)-f(a)-L(h)}{\lVert h\rVert}\in W$（只需把 $F$ 中向量除以正实数，不必给 $F$ 配范数）。
>
> 满足该条件的 $L$ 唯一，记作 $Df(a)$。为区分非线性依赖的基点 $a$ 与线性作用的方向 $h$，下文常把 $(Df(a))(h)$ 写作 $Df(a)[h]$（有时简记为 $Df(a)h$）。映射 $Df:x\mapsto Df(x)$ 定义在 $f$ 的所有可微点上，取值于连续线性映射空间 $\mathcal{L}(E,F)$；当 $f$ 在 $U$ 上处处可微时，记作 $Df:U\to\mathcal{L}(E,F)$。

^def-11-3-12

当 $E=\mathbb{R}^m$、$F=\mathbb{R}^n$ 时，有限维上的线性映射自动连续（见 [[11-01-多元函数的微分与基本性质#1.2 Landau 记号、滤子基与算子范数|11-01 §1.2]]），新定义完整退回 [[11-01-多元函数的微分与基本性质#^def-11-1-1|11-01 Déf 11.1.1]]。

> [!info] 📐 命题 2.1（Fréchet 导数唯一）
> 在 [[#^def-11-3-12|Déf 11.3.12]] 的设定下，满足定义的连续线性映射 $L$ 至多只有一个。

^prop-2-1

证明照搬 [[11-01-多元函数的微分与基本性质#^prop-11-1-3|11-01 Prop 11.1.3]] 的射线论证。设 $L_1,L_2$ 都满足定义，记余项 $r_k(h)=f(a+h)-f(a)-L_k(h)$。因为 $F$ 中减法连续，对满足 $a+h\in U$ 的非零 $h$ 有

$$
\frac{(L_1-L_2)(h)}{\lVert h\rVert}=\frac{r_2(h)}{\lVert h\rVert}-\frac{r_1(h)}{\lVert h\rVert}\xrightarrow[h\to 0]{} 0_F.
$$

任取 $v\ne 0$，令 $h=tv$（取充分小的 $t>0$ 使 $a+tv\in U$，再令 $t\to 0$），由线性性左端恒等于常向量 $\dfrac{(L_1-L_2)(v)}{\lVert v\rVert}$。同一个常向量既收敛于自身又收敛于 $0_F$；由于 $F$ 是 Hausdorff 空间，极限唯一，故 $(L_1-L_2)(v)=0_F$。$v=0$ 时自明，于是 $L_1=L_2$。

这条短证明同时说明了定义里两个条件的作用。去掉 Hausdorff 性（例如给 $F=\mathbb{R}$ 配只有 $\varnothing$ 和 $\mathbb{R}$ 两个开集的平凡拓扑），任何量都「趋于 $0$」，任何线性映射都满足定义，导数不再唯一。

在无穷维空间里，要求 $L$ **连续**也省不得。在只有有限个非零项的实数列空间 $c_{00}$（配 $\lVert x\rVert_\infty=\max_k\lvert x_k\rvert$）上，线性泛函 $f(x)=\sum_k x_k$ 满足 $f(a+h)-f(a)=f(h)$，却处处不连续（取前 $N$ 项为 $\frac{1}{N}$、其余为 $0$ 的向量，范数趋于 $0$ 而函数值恒为 $1$）。若不要求 $L$ 连续，取 $L=f$ 就会让不连续函数变成「可微」；保留连续性时，上面未用到连续性的射线论证仍迫使导数只能是 $f$ 自己，与 $f$ 不连续矛盾，故 $f$ 处处不 Fréchet 可微。

走出 $\mathbb{R}^m$ 之后，哪怕乘法不交换也能直接按定义求导。比如在配算子范数（满足 $\lVert XY\rVert\le\lVert X\rVert\lVert Y\rVert$）的 $n\times n$ 实矩阵空间 $M_n(\mathbb{R})$ 上取 $f(X)=X^2$，展开得

$$
(X+H)^2-X^2 = (XH+HX) + H^2.
$$

主部 $H\mapsto XH+HX$ 线性且连续（$\lVert XH+HX\rVert\le 2\lVert X\rVert\lVert H\rVert$），余项满足 $\lVert H^2\rVert\le\lVert H\rVert^2=o(\lVert H\rVert)$，由 [[#^prop-2-1|命题 2.1]] 立刻读出 $Df(X)[H]=XH+HX$（矩阵不交换，不能合并成 $2XH$）。

### 2.2 二阶 Fréchet 导数与双线性映射

现在可以把 [[#^def-11-3-12|Déf 11.3.12]] 套到 $Df$ 自己身上。要衡量 $Df(a+h)-Df(a)$ 这个线性映射的「大小」，这里给 $\mathcal{L}(E,F)$ 配算子范数，所以从现在起目标空间 $F$ 也带范数；同时，对 $Df$ 在 $a$ 求导，前提是 $Df$ 至少在 $a$ 的某个邻域内有定义。

> [!note] 📘 Déf 11.3.13（二阶 Fréchet 导数，*dérivée seconde de Fréchet*）
> 从这里起假设 $E,F$ 均为**实赋范空间**（不要求完备），$\mathcal{L}(E,F)$ 配算子范数 $\lVert L\rVert_{\mathrm{op}}:=\sup_{\lVert v\rVert\le 1}\lVert L(v)\rVert$。设 $f$ 在 $a$ 的某个邻域内处处 Fréchet 可微。若映射 $Df:x\mapsto Df(x)\in\mathcal{L}(E,F)$ 在 $a$ 处 Fréchet 可微，则称
>
> $$
> D^2f(a):=D(Df)(a)\in\mathcal{L}\bigl(E,\mathcal{L}(E,F)\bigr)
> $$
>
> 为 $f$ 在 $a$ 处的**二阶 Fréchet 导数**。等价地，它是唯一满足下式的 $T\in\mathcal{L}(E,\mathcal{L}(E,F))$：
>
> $$
> \lVert Df(a+h)-Df(a)-T[h]\rVert_{\mathrm{op}}=o(\lVert h\rVert).
> $$
>
> **注记**：① $Df:x\mapsto Df(x)$ 取值于 $\mathcal{L}(E,F)$；② 空间 $\mathcal{L}(E,\mathcal{L}(E,F))$ 自然等同于连续双线性映射空间 $\mathcal{L}(E,E;F)=\mathcal{L}^2(E,F)$（即对两个变量分别线性、且作为乘积空间 $E\times E\to F$ 上的映射联合连续的全体；由双线性性，这等价于存在常数 $C\ge 0$ 使 $\lVert B[u,v]\rVert\le C\lVert u\rVert\lVert v\rVert$，因而下文的算子上确界范数必有限）。
>
> **槽位约定**：$D^2f(a)[u,v]:=\bigl(D(Df)(a)[u]\bigr)[v]$。**第 1 个槽 $u$ 是外层对 $Df$ 求导的方向（挪动基点），第 2 个槽 $v$ 是内层 $Df$ 作用的方向。**

^def-11-3-13

![[analyse-d2f-slots.svg|780]]

看上面那张图，「先代入 $u$ 得到线性映射、再代入 $v$」与「同时代入两个方向 $(u,v)$ 的双线性映射」不只是一一对应，两者的算子范数也相等。

> [!info] 📐 命题 2.2（$\mathcal{L}(E,\mathcal{L}(E,F))$ 与 $\mathcal{L}^2(E,F)$ 等距同构）
> 给 $\mathcal{L}^2(E,F)$ 配双线性范数 $\lVert B\rVert:=\sup_{\lVert u\rVert,\lVert v\rVert\le 1}\lVert B[u,v]\rVert$。则映射 $\Psi:\mathcal{L}(E,\mathcal{L}(E,F))\to\mathcal{L}^2(E,F)$，$\Psi(T)[u,v]:=T[u][v]$ 是**等距同构**（保持范数的线性双射），即 $\lVert\Psi(T)\rVert=\lVert T\rVert_{\mathrm{op}}$。

^prop-2-2

验证只用两步。$T[u][v]$ 对 $u$ 线性（$T$ 线性）且对 $v$ 线性（$T[u]$ 线性）；把双上确界分步取，立刻得到范数相等：

$$
\lVert\Psi(T)\rVert=\sup_{\lVert u\rVert\le 1}\Bigl(\sup_{\lVert v\rVert\le 1}\lVert T[u][v]\rVert\Bigr)=\sup_{\lVert u\rVert\le 1}\lVert T[u]\rVert_{\mathrm{op}}=\lVert T\rVert_{\mathrm{op}}.
$$

反过来，任给连续双线性映射 $B\in\mathcal{L}^2(E,F)$，令 $T[u]:=B[u,\cdot\,]$，就有 $\lVert T[u]\rVert_{\mathrm{op}}\le\lVert B\rVert\lVert u\rVert$，所以 $T\in\mathcal{L}(E,\mathcal{L}(E,F))$ 且 $\Psi(T)=B$。范数相等保证单射，于是 $\Psi$ 是等距同构。

接回上一节的矩阵平方 $f(X)=X^2$：由 $Df(X)[K]=XK+KX$，算增量得 $Df(X+H)[K]-Df(X)[K]=HK+KH$，它对 $H$ 线性且余项恒为 $0$，于是 $D^2f(X)[H,K]=HK+KH$。尽管矩阵乘法不交换，结果却关于两个槽对称。

再看两个边界例，确认 [[#^def-11-3-13|Déf 11.3.13]] 的两道前提缺一不可。第一，如果 $f$ 只在单点 $a$ 可微（例如 $f(x)=x^2\mathbf{1}_{\mathbb{Q}}(x)$ 只在 $0$ 处可微，其余各点不连续），$Df$ 只在 $\{0\}$ 上有定义，对 $Df$ 求导无从谈起，所以必须在 $a$ 的邻域内处处可微。第二，即使 $Df$ 处处存在，它也可能在某点有尖角，比如 $f(x)=x\lvert x\rvert$ 的 $Df(x)[h]=2\lvert x\rvert h$ 在 $0$ 处不可微，于是 $D^2f(0)$ 不存在。

### 2.3 沿直线计算 D²f：以 x²y 为例

定义说的是「存在 $T$ 使余项为 $o(\lVert h\rVert)$」，怎么具体把 $D^2f(a)[u,v]$ 算出来？回到一阶微分的经验：对在 $a$ 附近可微的函数 $f:\mathbb{R}^2\to\mathbb{R}$，沿着直线 $a+tu$ 先对 $t$ 求导、再令 $t=0$ 就给出方向导数（见 [[11-01-多元函数的微分与基本性质#1.7 可微推连续与方向导数|11-01 §1.7]]）：

$$
Df(a)[u]=\frac{d}{dt}f(a_1+tu_1,a_2+tu_2)\Big|_{t=0}=\left(\frac{\partial f}{\partial x}(a_1+tu_1,a_2+tu_2)\,u_1+\frac{\partial f}{\partial y}(a_1+tu_1,a_2+tu_2)\,u_2\right)\!\Big|_{t=0}=\frac{\partial f}{\partial x}(a)u_1+\frac{\partial f}{\partial y}(a)u_2.
$$

（若只关心首尾相等，只需 $f$ 在单点 $a$ 可微。）把这件事对 $Df$ 再做一遍：固定第 2 个槽 $v$，把 $x\mapsto Df(x)[v]$ 看作基点 $x$ 的函数，沿 $u$ 方向对它求一次一元导数，就能读出 $D^2f(a)[u,v]$。

> [!info] 📐 命题 2.3（逐方向求二阶导数）
> 设 $E,F$ 为实赋范空间，$f$ 在 $a$ 的邻域内可微且 $D^2f(a)$ 存在。则对任意 $u,v\in E$，
>
> $$
> D^2f(a)[u,v]=\frac{d}{dt}\Bigl(Df(a+tu)[v]\Bigr)\Big|_{t=0}.
> $$

^prop-2-3

证明很短：引入「在 $v$ 处取值」的映射 $\mathrm{ev}_v:\mathcal{L}(E,F)\to F$，$\mathrm{ev}_v(L):=L[v]$。它线性且连续（$\lVert\mathrm{ev}_v(L)\rVert\le\lVert L\rVert_{\mathrm{op}}\lVert v\rVert$）。记 $R(z):=Df(a+z)-Df(a)-D^2f(a)[z]$，则 $\lVert R(z)\rVert_{\mathrm{op}}=o(\lVert z\rVert)$，于是对 $t\ne 0$ 有

$$
\frac{Df(a+tu)[v]-Df(a)[v]}{t}=\mathrm{ev}_v\!\left(\frac{Df(a+tu)-Df(a)}{t}\right)=\mathrm{ev}_v\!\left(D^2f(a)[u]+\frac{R(tu)}{t}\right)\xrightarrow[t\to 0]{} D^2f(a)[u,v].
$$

这里有一处常见误用：公式右边算得出来，不代表 $D^2f(a)$ 存在。反例是 $f(x,y)=\dfrac{x^2y^2}{x^2+y^2}$（$f(0,0)=0$）：由 $\lvert f(x,y)\rvert\le\frac{1}{4}(x^2+y^2)$ 知 $Df(0,0)=0$，原点外 $\partial_x f=\dfrac{2xy^4}{(x^2+y^2)^2}$、$\partial_y f=\dfrac{2x^4y}{(x^2+y^2)^2}$ 都是一次齐次函数，因而对一切 $t\in\mathbb{R}$ 有 $Df(tu)[v]=t\,Df(u)[v]$。

由此，公式右边对任意 $u,v$ 都存在且等于 $Df(u)[v]$；但它对 $u$ 不是线性的（例如 $Df(e_1+e_2)[e_1]=\partial_x f(1,1)=\frac{1}{2}$，而 $Df(e_1)[e_1]+Df(e_2)[e_1]=0$），所以 $D^2f(0,0)$ 不存在。用 [[#^prop-2-3|命题 2.3]] 之前，必须先确认 $D^2f(a)$ 存在。

> [!example] 🧪 例 2.3-1（计算 $f(x,y)=x^2y$ 的 $Df$ 与 $D^2f$）
> 先算一阶微分：对任意 $h=(h_1,h_2)^T\in\mathbb{R}^2$，
>
> $$
> Df(x,y)[h]=\frac{\partial f}{\partial x}(x,y)h_1+\frac{\partial f}{\partial y}(x,y)h_2=2xy\,h_1+x^2h_2.
> $$
>
> **确认 $D^2f$ 存在**：$Df(x,y)$ 对应行向量 $(2xy, x^2)$，且在 $\mathcal{L}(\mathbb{R}^2,\mathbb{R})$ 上算子范数等于行向量的欧氏范数，于是 $Df$ 等同于映射 $(x,y)\mapsto(2xy,x^2)$。两个分量的偏导都是连续多项式，由 [[11-01-多元函数的微分与基本性质#^th-11-3-7|11-01 Th 11.3.7]]（偏导连续推可微）和 [[11-01-多元函数的微分与基本性质#^prop-11-1-4|Prop 11.1.4]]（分量可微推整体可微），$Df$ 处处可微，$D^2f$ 处处存在。
>
> **沿直线计算**：固定 $u=(u_1,u_2)^T$、$v=(v_1,v_2)^T$，代入 [[#^prop-2-3|命题 2.3]]：
>
> $$
> Df(x+tu_1,y+tu_2)[v]=2(x+tu_1)(y+tu_2)v_1+(x+tu_1)^2v_2,
> $$
>
> 对 $t$ 求导得 $2u_1(y+tu_2)v_1+2(x+tu_1)u_2v_1+2(x+tu_1)u_1v_2$，再令 $t=0$，得到
>
> $$
> D^2f(x,y)[u,v]=2y\,u_1v_1+2x(u_1v_2+u_2v_1)=(2yu_1+2xu_2)v_1+2xu_1v_2.
> $$

^ex-2-3-1

### 2.4 用 dx、dy 展开与 Hessian 矩阵

除了沿直线求导，还有一种更直接的坐标写法。一阶时，[[11-01-多元函数的微分与基本性质#1.6 微分的三种写法与 Jacobian 矩阵|11-01 §1.6]] 把微分写成 $Df=f_x\,dx+f_y\,dy$，其中 $dx(h)=h_1$、$dy(h)=h_2$ 是取第 1、2 分量的常线性型（惯例上把不随基点 $a$ 变化的常值映射 $a\mapsto dx$、$a\mapsto dy$ 也仍记作 $dx,dy$）。

对 $f_x\,dx$ 再求一次导时，因为 $f_x$ 是实值函数、$dx$ 是常线性型，不能直接套用实值函数的乘积法则，但按定义一步就能推出：当 $f_x$ 在点 $a\in\mathbb{R}^2$ 可微时，

$$
(f_x\,dx)(a+u)-(f_x\,dx)(a)=\bigl(f_x(a+u)-f_x(a)\bigr)\,dx=\bigl(Df_x(a)[u]+o(\lVert u\rVert)\bigr)\,dx,
$$

而 $\lVert o(\lVert u\rVert)\,dx\rVert_{\mathrm{op}}=o(\lVert u\rVert)\lVert dx\rVert_{\mathrm{op}}=o(\lVert u\rVert)$。于是 $D(f_x\,dx)(a)[u][v]=Df_x(a)[u]\cdot dx(v)$：第 1 个槽交给系数的导数 $Df_x$，第 2 个槽交给 $dx$，同时常值映射的导数 $D(dx)=D(dy)=0$。把 $Df_x=f_{xx}\,dx+f_{yx}\,dy$ 和 $Df_y=f_{xy}\,dx+f_{yy}\,dy$ 代进去，就展开成四个基本双线性型的线性组合：

$$
\begin{aligned}
D(Df)&=D(f_x\,dx)+D(f_y\,dy)=D(f_x)\,dx+D(f_y)\,dy\\
&=(f_{xx}\,dx+f_{yx}\,dy)\,dx+(f_{xy}\,dx+f_{yy}\,dy)\,dy\\
&=f_{xx}\,dx\,dx+f_{yx}\,dy\,dx+f_{xy}\,dx\,dy+f_{yy}\,dy\,dy.
\end{aligned}
$$

这里的 $dx\,dy$ 是有序张量积（记作 $dx\otimes dy$），$dx$ 读第 1 个槽、$dy$ 读第 2 个槽：

$$
dx\,dy[u,v]=dx(u)\,dy(v)=u_1v_2,\qquad dy\,dx[u,v]=u_2v_1,\qquad dx\,dx[u,v]=u_1v_1,\qquad dy\,dy[u,v]=u_2v_2.
$$

所以 $dx\,dy\ne dy\,dx$：代入 $(e_1,e_2)$，前者得 $1$，后者得 $0$。

把双线性型 $D^2f(x,y)[u,v]$ 写成矩阵乘法 $u^T H_f(x,y)v=\sum_{i,j}u_i H_{ij}v_j$，矩阵第 $i$ 行第 $j$ 列的系数 $H_{ij}$ 就必须是 $u_i v_j$ 的系数，这个矩阵称为 **Hessian（黑塞）矩阵**（*matrice hessienne*）。

> [!info] 📐 命题 2.4（Hessian 矩阵与槽位对应）
> 设 $f:G\subset\mathbb{R}^m\to\mathbb{R}$（$G$ 开）在 $a$ 的邻域内可微，且 $D^2f(a)$ 存在。则所有二阶偏导 $\partial_i(\partial_j f)(a)$ 都存在，且 Hessian 矩阵元为 $H_{ij}(a):=D^2f(a)[e_i,e_j]=\partial_i(\partial_j f)(a)$，满足
>
> $$
> D^2f(a)[u,v]=\sum_{i,j=1}^m u_i v_j\,\partial_i(\partial_j f)(a)=u^T H_f(a)\,v.
> $$
>
> 二元情形下，
>
> $$
> H_f(x,y)=\begin{pmatrix}\partial_x\partial_x f & \partial_x\partial_y f \\ \partial_y\partial_x f & \partial_y\partial_y f\end{pmatrix}=\begin{pmatrix}f_{xx} & f_{xy} \\ f_{yx} & f_{yy}\end{pmatrix}.
> $$

^prop-2-4

证明只消一行：在 [[#^prop-2-3|命题 2.3]]（逐方向求二阶导数）中代入 $u=e_i$、$v=e_j$，结合 [[11-01-多元函数的微分与基本性质#^prop-11-1-6|11-01 Prop 11.1.6]]（$Df(x)[e_j]=\partial_j f(x)$），得

$$
D^2f(a)[e_i,e_j]=\frac{d}{dt}\partial_j f(a+te_i)\Big|_{t=0}=\partial_i(\partial_j f)(a),
$$

再按双线性展开即得 $u^T H_f(a)v$。行号 $i$ 对应第 1 个槽、也就是最后一次求导的下标。

对 $f(x,y)=x^2y$，四个偏导为 $f_{xx}=2y$、$f_{xy}=f_{yx}=2x$、$f_{yy}=0$，于是 $H_f(x,y)=\begin{pmatrix}2y & 2x\\ 2x & 0\end{pmatrix}$，算出的 $u^T H_f v=2yu_1v_1+2x(u_1v_2+u_2v_1)$ 与 [[#^ex-2-3-1|例 2.3-1]] 完全一致。顺便留意：如果把 $H_{12}$ 和 $H_{21}$ 对调写反，矩阵就多转置了一次，对 $x^2y$ 这种混合偏导相等的函数看不出差别，但换到一般非对称双线性型（如 $B=dx\,dy$，矩阵 $H=\begin{pmatrix}0&1\\0&0\end{pmatrix}$），$u^T H^T v$ 在 $(e_1,e_2)$ 上会错算成 $0$ 而非 $1$。

### 2.5 k 阶递归 Fréchet 导数

把「对导数映射再求导」重复下去，就得到任意阶 Fréchet 导数。每多求一次导，导数就多一个线性输入槽。

> [!note] 📘 Déf 11.3.13-bis（$k$ 阶递归 Fréchet 导数）
> 设 $E,F$ 为实赋范空间，$k\ge 2$。若 $D^{k-1}f$ 在 $a$ 的某个邻域内有定义且在 $a$ 处 Fréchet 可微，递归定义
>
> $$
> D^k f(a):=D\bigl(D^{k-1}f\bigr)(a),
> $$
>
> 并约定 $D^1 f=Df$，$D^0 f=f$。
>
> **注记**：$D^k f(a)\in\mathcal{L}\bigl(E,\mathcal{L}^{k-1}(E,F)\bigr)\cong\mathcal{L}^k(E,F)$，后者是连续 $k$ 线性映射 $E^k\to F$ 全体，配范数 $\lVert B\rVert:=\sup_{\lVert h_1\rVert,\dots,\lVert h_k\rVert\le 1}\lVert B[h_1,\dots,h_k]\rVert$。和 [[#^prop-2-2|命题 2.2]] 一样，把上确界先对后 $k-1$ 个槽取、再对第 1 个槽取，即知该识别仍是等距同构。槽位约定保持不变：
>
> $$
> D^k f(a)[h_1,h_2,\dots,h_k]:=\Bigl(D\bigl(D^{k-1}f\bigr)(a)[h_1]\Bigr)[h_2,\dots,h_k],
> $$
>
> 第 1 个槽 $h_1$ 是最后一次求导的方向。

^def-11-3-13-bis

同样，把「在 $(h_2,\dots,h_k)$ 处取值」的连续线性映射 $\mathrm{ev}(B):=B[h_2,\dots,h_k]$ 照搬进 [[#^prop-2-3|命题 2.3]] 的三行证明，就得到 $k$ 阶逐方向求导公式。

> [!info] 📐 命题 2.5（逐方向求 $k$ 阶导数）
> 设 $D^{k-1}f$ 在 $a$ 的邻域内存在且 $D^k f(a)$ 存在（$k\ge 2$）。则对任意 $u,h_2,\dots,h_k\in E$，
>
> $$
> D^k f(a)[u,h_2,\dots,h_k]=\frac{d}{dt}\Bigl(D^{k-1}f(a+tu)[h_2,\dots,h_k]\Bigr)\Big|_{t=0}.
> $$

^prop-2-5

拿 $f(x,y)=x^2y$ 继续往上求一阶：把 $D^2f(x,y)$ 与它在标准基上的 $4$ 个系数 $(2y,2x,2x,0)$ 对应起来（有限维空间上算子范数与欧氏范数等价），四个系数都是连续多项式，故 $D^2f$ 处处可微。沿 $u$ 对 $D^2f(x+tu_1,y+tu_2)[v,w]=2(y+tu_2)v_1w_1+2(x+tu_1)(v_1w_2+v_2w_1)$ 在 $t=0$ 求导，得

$$
D^3f(x,y)[u,v,w]=2(u_2v_1w_1+u_1v_1w_2+u_1v_2w_1).
$$

它与点 $(x,y)$ 无关，所以 $D^4f\equiv 0$。反过来，递归定义要求每一层都在邻域存在，任何一层断了更高阶就无从谈起：例如一元函数 $f(x)=\lvert x\rvert^3$ 有 $f''(x)=6\lvert x\rvert$，$D^2f$ 处处存在，但 $D^3f(0)$ 不存在；尽管在 $x\ne 0$ 处三阶导为 $\pm 6$、四阶导恒为 $0$，由于 $D^3f$ 在 $0$ 的任何邻域内都不完整，$D^4f(0)$ 也无从谈起。

---

## 3 高阶导数的对称性与 Cᵏ 刻画

### 3.1 高阶导数的对称性

前面算出的 $D^2f$（矩阵平方的 $HK+KH$、多项式 $x^2y$ 的二阶与三阶导数）每次都关于输入槽对称。在 [[#1.2 Schwarz 定理|§1.2]] 中，混合偏导相等要靠连续性；换到递归定义的 Fréchet 高阶导数，结论更直接：只要 $D^k f(a)$ 存在，它就自动对全部 $k$ 个槽对称，**不需要任何连续性**。

> [!tip] 💡 直白讲：从坐标矩形换成任意平行四边形
> 记 $B:=D^2f(a)$。对任意两个方向 $u,v\in E$ 和很小的 $t>0$，把 Schwarz 定理里的坐标矩形换成由 $tu,tv$ 张成的平行四边形，同样写四个顶点的交错和：
>
> $$
> \Delta_t := f(a+tu+tv)-f(a+tu)-f(a+tv)+f(a).
> $$
>
> ![[analyse-d2f-parallelogram.svg|780]]
>
> 看上面那张图的左栏：先把上下两边对应点的竖直差合成一个一元函数 $\psi(s):=f(a+stu+tv)-f(a+stu)$，于是 $\Delta_t=\psi(1)-\psi(0)$。对这同一个函数沿 $tu$ 方向只用一次中值定理，就把 $\Delta_t$ 化成 $(Df(a+z_1)-Df(a+z_0))[tu]$；因为只取了一次中值，上下两点 $z_1=\theta_t tu+tv$ 与 $z_0=\theta_t tu$ 自动共用同一个参数 $\theta_t$，相减得 $z_1-z_0=tv$，直接消掉了未知的 $\theta_t$。再用 $D^2f(a)$ 的定义展开 $Df(a+z_1)-Df(a+z_0)$，主部就是 $B[tv,tu]=t^2 B[v,u]$。
>
> 看右栏：$\Delta_t$ 本身关于 $u,v$ 对称，把两个方向换个角色沿 $tv$ 做一次中值定理，同样得到 $\Delta_t=t^2 B[u,v]+o(t^2)$。同一个数除以 $t^2$ 取极限，只能迫使 $B[v,u]=B[u,v]$。

> [!info] 📐 Th 11.3.14（高阶导数的对称性，*Symétrie des dérivées supérieures*）
> 设 $E,F$ 为实赋范空间。若 $f$ 在 $a\in E$ 处存在递归意义下的 $k$ 阶 Fréchet 导数（$k\ge 2$），则对 $\{1,\dots,k\}$ 的任意置换 $\sigma\in S_k$ 及任意 $h_1,\dots,h_k\in E$，都有
>
> $$
> D^k f(a)[h_{\sigma(1)},\dots,h_{\sigma(k)}]=D^k f(a)[h_1,\dots,h_k].
> $$

^th-11-3-14

这个定理既不要求偏导连续，还允许目标空间 $F$ 是任意实赋范空间，而且阶数 $k$ 任意。怎么把上面的平行四边形想法一路推到一般 $F$ 和一般 $k$？

> [!question] 🧭 入手
> - **最自然的想法**：先借上面的平行四边形解决实值二阶情形；对一般赋范空间 $F$，用连续线性泛函 $\ell\in F^*$ 化成实值函数；更高阶则靠相邻对换生成全部置换。
> - **为什么会这么想**：$\Delta_t$ 关于 $u,v$ 天然对称，而 $D^2f(a)$ 的定义刻画的正是 $Df$ 在两处的差。中值定理一步把函数值的交错和变成 $Df$ 之差，刚好接上 $D^2f(a)$ 的展开。至于一般目标空间 $F$，向量值中值等式不成立，用 $\ell\in F^*$ 标量化正是 [[11-01-多元函数的微分与基本性质#3.3 向量值中值不等式|11-01 §3.3]] 用过的标准办法。
> - **为什么不选别的路**：不能直接对 $f$ 套用 Schwarz 定理。Schwarz 要求混合偏导在 $a$ 处连续，而 $D^2f(a)$ 存在时混合偏导完全可以在 $a$ 处剧烈振荡而不连续（下一节会举出具体函数）。

按下面三步先自己试着推一遍，再展开完整证明：
- 第 1 步（实值 $k=2$）：对差函数 $\psi(s)=f(a+stu+tv)-f(a+stu)$ 用一次一元中值定理，消去中值参数，并对两个余项各自估成 $o(t)$。
- 第 2 步（一般目标空间 $F$）：对任意连续线性泛函 $\ell\in F^*$ 验证 $D^2(\ell\circ f)(a)=\ell\circ B$，由 $F^*$ 分离点推出向量相等。
- 第 3 步（一般 $k\ge 3$）：对 $k$ 归纳，先用 [[#^prop-2-5|命题 2.5]] 保末 $k-1$ 个槽对称，再对 $D^{k-2}f$ 用二阶结论交换前两槽。

> [!note]- 折叠证明：Th 11.3.14（平行四边形 + 标量化 + 相邻对换归纳）
> **第 1 步（$k=2$，$F=\mathbb{R}$）**：记 $B:=D^2f(a)$。按 [[#^def-11-3-13|Déf 11.3.13]]，$Df$ 在某个球 $B(a,\rho)$ 内有定义，且
>
> $$
> Df(a+z)-Df(a)=B[z,\cdot\,]+R(z),\qquad \lVert R(z)\rVert_{\mathrm{op}}=o(\lVert z\rVert)\quad(z\to 0).
> $$
>
> 固定 $u,v\in E$，取 $t>0$ 足够小使下文涉及的点都落在 $B(a,\rho)$ 内。令
>
> $$
> \Delta_t:=f(a+tu+tv)-f(a+tu)-f(a+tv)+f(a),\qquad \psi(s):=f(a+stu+tv)-f(a+stu)\quad(s\in[0,1]),
> $$
>
> 则 $\Delta_t=\psi(1)-\psi(0)$。直接由 [[#^def-11-3-12|Déf 11.3.12]] 验证沿直线求导：对 $p\in B(a,\rho)$ 与 $w\in E$，有 $f(p+(s+\sigma)w)-f(p+sw)=Df(p+sw)[\sigma w]+o(\lvert\sigma\rvert)$（$\sigma\to 0$），故 $\dfrac{d}{ds}f(p+sw)=Df(p+sw)[w]$。两次套用此式得
>
> $$
> \psi'(s)=\bigl(Df(a+stu+tv)-Df(a+stu)\bigr)[tu]\qquad(s\in[0,1]).
> $$
>
> 对实值函数 $\psi$ 在 $[0,1]$ 上用一元中值定理，存在 $\theta_t\in\,]0,1[$ 使 $\Delta_t=\psi'(\theta_t)$。记 $z_1:=\theta_t tu+tv$、$z_0:=\theta_t tu$，注意 $z_1-z_0=tv$。代入 $Df$ 的展开式，利用 $B$ 对第一个槽的线性性得
>
> $$
> \begin{aligned}
> \Delta_t &= \bigl(Df(a+z_1)-Df(a+z_0)\bigr)[tu]\\
> &= \bigl(B[z_1,\cdot\,]-B[z_0,\cdot\,]+R(z_1)-R(z_0)\bigr)[tu]\\
> &= B[tv,tu]+t\bigl(R(z_1)-R(z_0)\bigr)[u]\\
> &= t^2 B[v,u]+t\bigl(R(z_1)-R(z_0)\bigr)[u].
> \end{aligned}
> $$
>
> 接着估计余项。因为 $0<\theta_t<1$，两点都满足 $\lVert z_i\rVert\le t(\lVert u\rVert+\lVert v\rVert)$（$i=0,1$）。任给 $\varepsilon>0$，存在 $\delta>0$ 使只要 $\lVert z\rVert<\delta$ 就有 $\lVert R(z)\rVert_{\mathrm{op}}\le\varepsilon\lVert z\rVert$。当 $t(\lVert u\rVert+\lVert v\rVert)<\delta$ 时，
>
> $$
> \bigl\lvert t\bigl(R(z_1)-R(z_0)\bigr)[u]\bigr\rvert \le t\lVert u\rVert\cdot\bigl(\lVert R(z_1)\rVert_{\mathrm{op}}+\lVert R(z_0)\rVert_{\mathrm{op}}\bigr) \le 2\lVert u\rVert(\lVert u\rVert+\lVert v\rVert)\,\varepsilon\,t^2.
> $$
>
> 这一估计不依赖 $\theta_t$ 的具体位置（同时涵盖 $v=0$），因此当 $t\downarrow 0$ 时 $\Delta_t=t^2 B[v,u]+o(t^2)$。
>
> 由于 $\Delta_t$ 关于 $u,v$ 对称，交换 $u,v$ 的角色对 $s\mapsto f(a+tu+stv)-f(a+stv)$ 重复完全相同的推导，得到 $\Delta_t=t^2 B[u,v]+o(t^2)$。两式相减、除以 $t^2$ 再令 $t\downarrow 0$，即得 $B[v,u]=B[u,v]$。
>
> **第 2 步（$k=2$，一般实赋范空间 $F$）**：任取连续线性泛函 $\ell\in F^*:=\mathcal{L}(F,\mathbb{R})$，令 $g:=\ell\circ f:E\to\mathbb{R}$。对 $a$ 邻域内的点 $x$，记 $f(x+h)-f(x)=Df(x)[h]+r(h)$（$\lVert r(h)\rVert=o(\lVert h\rVert)$）；由 $\ell$ 的连续线性性，$g(x+h)-g(x)=\ell(Df(x)[h])+\ell(r(h))$ 且 $\lvert\ell(r(h))\rvert\le\lVert\ell\rVert\lVert r(h)\rVert=o(\lVert h\rVert)$，故 $Dg(x)=\ell\circ Df(x)$。
>
> 再看 $Dg$ 在 $a$ 处的展开：
>
> $$
> \bigl\lVert Dg(a+z)-Dg(a)-\ell\circ B[z,\cdot\,]\bigr\rVert_{\mathrm{op}} = \lVert \ell\circ R(z)\rVert_{\mathrm{op}} \le \lVert\ell\rVert\,\lVert R(z)\rVert_{\mathrm{op}} = o(\lVert z\rVert),
> $$
>
> 所以 $D^2g(a)[u,v]=\ell(B[u,v])$。对实值函数 $g$ 用第 1 步，得 $\ell\bigl(B[v,u]-B[u,v]\bigr)=0$ 对一切 $\ell\in F^*$ 成立。由于 $F^*$ 分离点（$F=\mathbb{R}^n$ 时取坐标投影即可，一般实赋范空间由 Hahn–Banach 定理保证，见 [[11-01-多元函数的微分与基本性质#3.3 向量值中值不等式|11-01 §3.3]]），必有 $B[v,u]=B[u,v]$。
>
> **第 3 步（一般 $k\ge 3$，对 $k$ 归纳）**：设结论对 $k-1$ 阶（任意实赋范目标空间）成立。
> - **末 $k-1$ 个槽对称**：$D^{k-1}f$ 在 $a$ 的邻域 $U$ 内存在，由归纳假设每个 $D^{k-1}f(x)$（$x\in U$）都关于它的 $k-1$ 个槽对称。由 [[#^prop-2-5|命题 2.5]]（逐方向求 $k$ 阶导数），$D^k f(a)[h_1,h_2,\dots,h_k]=\frac{d}{dt}D^{k-1}f(a+th_1)[h_2,\dots,h_k]\big|_{t=0}$，右边在 $(h_2,\dots,h_k)$ 任意重排下不变。
> - **前两个槽可交换**：令 $g:=D^{k-2}f$，它取值于实赋范空间 $\mathcal{L}^{k-2}(E,F)$。此时 $Dg=D^{k-1}f$ 在 $a$ 的邻域存在，且 $D^2g(a)=D(Dg)(a)=D^k f(a)$ 存在。对 $g$ 用第 2 步得 $D^2g(a)[h_1,h_2]=D^2g(a)[h_2,h_1]$；两边再在 $(h_3,\dots,h_k)$ 处取值，就交换了前两个槽。
> - **生成全部置换**：对换 $(1\ 2)$ 加上 $\{2,\dots,k\}$ 上的全部置换，包含所有相邻对换 $(r\ r+1)$，从而生成整个对称群 $S_k$。$\blacksquare$

> [!tip] 证明里两个容易走错的地方
> - **不能对一般向量值函数直接套中值等式**：向量值映射 $t\mapsto(t^2,t^3)$ 早已说明一般不存在公共的中值点让 $\psi(1)-\psi(0)=\psi'(\theta)$ 成立。第 2 步用 $\ell\in F^*$ 标量化，让每个 $\ell$ 各自取中值点，再由「所有 $\ell$ 取值都相等的两个向量相等」推到一般 $F$。
> - **余项 $R$ 没有可加性**：把 $Df(a+z_1)-Df(a+z_0)$ 拆开时，$B[z_1,\cdot\,]-B[z_0,\cdot\,]=B[tv,\cdot\,]$ 靠的是 $B$ 线性；余项 $R(z_1)-R(z_0)$ 不能写成 $R(tv)$，必须分别用 $\lVert z_0\rVert,\lVert z_1\rVert\le t(\lVert u\rVert+\lVert v\rVert)$ 各自估成 $o(t)$（同时避免把随 $t$ 变化的 $\theta_t$ 当常数）。

除了说明「算出不对称的 $D^2f$ 一定算错了」，[[#^th-11-3-14|Th 11.3.14]] 的逆否命题也是判定「二阶 Fréchet 导数不存在」的常用手段。

> [!danger] ✗ 反例：四个二阶偏导全存在，但二阶 Fréchet 导数不存在
> 回看 [[#^ex-1-1-2|例 1.1-2]] 的 Peano 函数，它在原点处的四个二阶偏导都存在，但混合偏导不相等：$\partial_x\partial_y f(0,0)=1$，而 $\partial_y\partial_x f(0,0)=-1$。
>
> 假设 $D^2f(0,0)$ 存在。按 [[#^prop-2-4|命题 2.4]]（Hessian 矩阵与槽位对应），必定有 $D^2f(0,0)[e_1,e_2]=1$ 且 $D^2f(0,0)[e_2,e_1]=-1$，直接违背 [[#^th-11-3-14|Th 11.3.14]] 的对称性。因此 $D^2f(0,0)$ 不存在。

^ce-3-1

在计算里，对称性还能帮你少算近一半的分量：只知道对角方向上的几个二阶值，就能把整张 Hessian 矩阵还原出来。

> [!example] 📝 例题（用对称性从三个对角值还原 Hessian）
> 设 $f:\mathbb{R}^2\to\mathbb{R}$ 在 $a$ 处二阶 Fréchet 可微，已知 $D^2f(a)[e_1,e_1]=2$、$D^2f(a)[e_2,e_2]=4$、$D^2f(a)[e_1+e_2,e_1+e_2]=10$。求 $H_f(a)$。

> [!success]- 提示与答案
> 记 $B_{ij}:=D^2f(a)[e_i,e_j]$。只用双线性展开 $D^2f(a)[e_1+e_2,e_1+e_2]$，得
>
> $$
> 10 = B_{11}+B_{12}+B_{21}+B_{22} = 2+B_{12}+B_{21}+4 \implies B_{12}+B_{21}=4.
> $$
>
> 单靠双线性只能定出两者之和（对非对称的 $dx\,dy$ 无法分开）。因为题设 $f$ 在 $a$ 处二阶 Fréchet 可微，由 [[#^th-11-3-14|Th 11.3.14]]（高阶 Fréchet 导数对称）必有 $B_{12}=B_{21}$，于是 $B_{12}=B_{21}=2$。结合 [[#^prop-2-4|命题 2.4]]，得
>
> $$
> H_f(a)=\begin{pmatrix}2 & 2 \\ 2 & 4\end{pmatrix}.
> $$

> [!summary] 🔁 总结
> - **核心手法**：用关于两方向对称的平行四边形交错和 $\Delta_t$ 连接两种顺序，一次中值定理消掉中值参数，对余项作一致估计；一般目标空间用 $F^*$ 标量化，高阶用相邻对换归纳。
> - **什么时候想到它**：算出不对称的 $D^2f$ 或 Hessian（立刻断定算错或 $D^2f$ 不存在），或者想从对角值还原整个多线性型。
> - **后面在哪再用**：[[#4.3 古典 k 阶微分与极化恒等式|§4.3]] 极化恒等式依赖 $D^k f$ 对称；[[11-03-多元函数极值与曲面切平面|11-03]] 讨论 Hessian 特征值时默认 $H_f$ 是实对称矩阵，依据就在这里。

### 3.2 与 Schwarz 定理的强弱关系

手里现在有两条推出「混合偏导相等」的定理：[[#^th-11-3-10|Th 11.3.10]]（Schwarz 定理）和 [[#^th-11-3-14|Th 11.3.14]]（高阶 Fréchet 导数对称）。很容易产生一种误解，以为要求整张 $Df$ 可微的 Fréchet 版「条件比 Schwarz 更强」。分别检查两个定理未覆盖的情形，就会发现**两组假设互不蕴含**。

> [!info] 📐 命题 3.2（Schwarz 条件与 $D^2f(a)$ 存在互不蕴含）
> 在 $\mathbb{R}^2$ 原点处考察 $(i,j)=(x,y)$：
> 1. **满足 Schwarz 推不出 $D^2f(0,0)$ 存在**：取 $f(x,y)=\lvert x\rvert^{3/2}$，它满足 [[#^th-11-3-10|Th 11.3.10]] 的全部前提，但 $D^2f(0,0)$ 不存在。
> 2. **$D^2f(0,0)$ 存在推不出混合偏导连续**：取 $g(s)=s^4\sin\dfrac{1}{s}$（$s\ne 0$），$g(0)=0$，令 $f(x,y)=g(x+y)$。则 $D^2f(0,0)=0$ 存在，但 $\partial_y(\partial_x f)$ 在原点不连续。
> 3. **共同充分条件**：若 $f$ 在 $a$ 的某个邻域内属于 $C^2$，则两条定理的前提同时成立。

^prop-3-2

逐条核对原因。第一条针对 Schwarz 未约束的方向：Schwarz 对指定坐标 $(x,y)$ 只管混合偏导，不管纯二阶偏导 $\partial_{xx}f$。对 $f(x,y)=\lvert x\rvert^{3/2}$，$\partial_x f=\frac{3}{2}\operatorname{sgn}(x)\lvert x\rvert^{1/2}$ 与 $\partial_y f\equiv 0$ 处处存在，$\partial_y(\partial_x f)\equiv 0$ 处处连续，满足 Schwarz 全部条件；但沿 $x$ 轴的差商 $\frac{\partial_x f(t,0)}{t}=\frac{3}{2}\lvert t\rvert^{-1/2}\to+\infty$，$\partial_{xx}f(0,0)$ 不存在，按 [[#^prop-2-4|命题 2.4]]，$D^2f(0,0)$ 不存在。

第二条针对 Fréchet 版未约束的连续性：$D^2f(0,0)$ 存在只要求 $Df$ 在原点**这一点**可微，不管二阶偏导在原点附近怎么摆动。对 $g(s)=s^4\sin\frac{1}{s}$，$s\ne 0$ 时 $g'(s)=4s^3\sin\frac{1}{s}-s^2\cos\frac{1}{s}$，$g'(0)=0$，当 $\lvert s\rvert\le 1$ 时有 $\lvert g'(s)\rvert\le 5s^2$。因为 $Df(x,y)=g'(x+y)(1,1)$，直接按 [[#^def-11-3-13|Déf 11.3.13]] 估计（这里不能用「偏导连续推可微」，因为偏导在此处不连续）：

$$
\lVert Df(h)-Df(0)-0\rVert_{\mathrm{op}}=\sqrt{2}\,\lvert g'(h_1+h_2)\rvert\le 5\sqrt{2}(h_1+h_2)^2\le 10\sqrt{2}\lVert h\rVert_2^2=o(\lVert h\rVert_2),
$$

于是 $D^2f(0,0)=0$ 存在（进而由 [[#^prop-2-4|命题 2.4]] 知原点两个混合偏导都存在且等于 $0$）。但求导得 $g''(s)=12s^2\sin\frac{1}{s}-6s\cos\frac{1}{s}-\sin\frac{1}{s}$（$s\ne 0$），沿 $x+y=\frac{1}{2n\pi+\pi/2}\to 0$ 时 $\partial_y(\partial_x f)(x,y)=g''(x+y)\to -1\ne 0=g''(0)$，混合偏导在原点不连续，Schwarz 的连续性前提不成立。

第三条一目了然：$f\in C^2$ 时，一方面所有混合偏导连续，满足 Schwarz；另一方面 $Df$ 的分量 $\partial_1 f,\dots,\partial_m f$ 偏导连续，由 [[11-01-多元函数的微分与基本性质#^th-11-3-7|11-01 Th 11.3.7]] 和 [[11-01-多元函数的微分与基本性质#^prop-11-1-4|Prop 11.1.4]] 知 $Df$ 可微，$D^2f$ 存在。

| 比较维度 | 单侧 Schwarz（[[#^th-11-3-10\|Th 11.3.10]]） | 高阶导数对称性（[[#^th-11-3-14\|Th 11.3.14]]） |
|---|---|---|
| 核心前提 | 邻域内 $\partial_i f,\partial_j f,\partial_j(\partial_i f)$ 存在，且 $\partial_j(\partial_i f)$ 在 $a$ 连续 | $Df$ 在 $a$ 邻域存在，且 $Df$ 在 $a$ 点 Fréchet 可微 |
| 结论覆盖范围 | 只保证指定的这一对 $\partial_i(\partial_j f)(a)=\partial_j(\partial_i f)(a)$ | 全部 $m^2$ 个二阶偏导存在（[[#^prop-2-4\|命题 2.4]]），且整张 $H_f(a)$ 对称（[[#^th-11-3-14\|Th 11.3.14]]，并推广至一般 $E,F$ 与 $k$ 阶） |
| 反例（反方向不成立） | $\lvert x\rvert^{3/2}$ 满足本栏，但无 $D^2f(0,0)$ | $g(x+y)$ 满足本栏，但 $\partial_y(\partial_x f)$ 在原点不连续 |

### 3.3 Cᵏ 与 Dᵏf 连续的等价刻画

前面有了两套描述高阶光滑性的语言：[[#1.3 Cᵏ 类函数|§1.3]] 坐标语言下的 $C^k(G)$（所有 $k$ 阶偏导连续），以及 [[#2.5 k 阶递归 Fréchet 导数|§2.5]] 无坐标语言下的「$D^k f$ 递归存在且连续」。11-01 在 $k=1$ 时已经证明 $C^1\iff Df$ 连续，下面的定理把这种等价关系推广到任意阶 $k$。

> [!tip] 💡 直白讲：有限维里的多线性型就是一张系数表
> 在 $\mathbb{R}^m$ 上，把任意 $k$ 个向量按标准基展开，一个 $k$ 线性型 $T\in\mathcal{L}^k(\mathbb{R}^m,\mathbb{R})$ 就完全由它在标准基组上的 $m^k$ 个数 $c_{i_1\cdots i_k}:=T[e_{i_1},\dots,e_{i_k}]$ 决定。算子范数 $\lVert T\rVert$ 和最大系数 $\max\lvert c_{i_1\cdots i_k}\rvert$ 互相控制，相差至多一个常数倍 $m^k$。
>
> 对 $D^k f(x)$ 来说，这张 $m^k$ 格系数表里填的正是全部 $k$ 阶偏导数 $\partial_{i_1\cdots i_k}f(x)$。所以「算子 $x\mapsto D^k f(x)$ 随点连续」和「表格里每个偏导函数都连续」说的是同一件事。

> [!info] 📐 Th 11.3.15（$C^k$ 的 Fréchet 刻画）
> 设 $G\subset\mathbb{R}^m$ 为区域，$f:G\to\mathbb{R}$，$k\ge 1$。则
>
> $$
> f\in C^k(G,\mathbb{R}) \iff D^k f \text{ 在 } G \text{ 上递归存在，且 } x\mapsto D^k f(x)\in\mathcal{L}^k(\mathbb{R}^m,\mathbb{R}) \text{ 连续}.
> $$
>
> 此时对任意 $x\in G$ 与 $h_1,\dots,h_k\in\mathbb{R}^m$，有坐标展开式
>
> $$
> D^k f(x)[h_1,\dots,h_k]=\sum_{i_1,\dots,i_k=1}^m (h_1)_{i_1}\cdots (h_k)_{i_k}\,\partial_{i_1\cdots i_k}f(x).\tag{*}
> $$

^th-11-3-15

这个双向等价要把坐标和无坐标两头接通，入手怎么组织最省力？

> [!question] 🧭 入手
> - **最自然的想法**：在有限维里把 $k$ 线性型对应到 $m^k$ 个偏导系数后，两个方向都只需顺着阶数逐层推进。
> - **为什么会这么想**：$D^k f$ 和 $k$ 阶偏导都是逐阶递归定义的，每升一阶正好对应一次「偏导连续推可微」（从偏导往 $D^j f$ 推）或者一次「代入标准基求方向导数」（从 $D^j f$ 往偏导推）。
> - **为什么不选别的路**：如果跳过低阶归纳、想一步从 $k$ 阶偏导直接控制 $D^{k-1}f$ 的增量，还得另外说明低阶偏导怎样拼成 $D^{k-1}f$、它们为什么连续；借助 [[#^prop-1-3|命题 1.3]] 拿到所有低阶偏导连续后，每一层直接套 [[11-01-多元函数的微分与基本性质#^th-11-3-7|11-01 Th 11.3.7]] 就行，省事得多。

按下面三步先自己试着写一遍，再展开完整证明：
- 第 1 步（系数引理）：用标准基展开多线性型，证明算子范数与最大系数互相控制。
- 第 2 步（正向 $\Rightarrow$）：结合 [[#^prop-1-3|命题 1.3]] 的低阶偏导连续性，对 $j=1,\dots,k$ 归纳构造 $D^j f$ 并验证展开式 $(\ast)$。
- 第 3 步（反向 $\Leftarrow$）：对 $j=1,\dots,k$ 归纳，用 [[#^prop-2-5|命题 2.5]] 逐层读出全部 $j$ 阶偏导，再由引理推出 $k$ 阶偏导连续。

> [!note]- 折叠证明：Th 11.3.15（系数引理 + 双向归纳）
> **引理（有限维多线性型的系数等价）**：对任意 $T\in\mathcal{L}^k(\mathbb{R}^m,\mathbb{R})$，记 $c_{i_1\cdots i_k}:=T[e_{i_1},\dots,e_{i_k}]$。把每个 $h_r=\sum_{i=1}^m (h_r)_i e_i$ 代入并按多线性展开，得
>
> $$
> T[h_1,\dots,h_k]=\sum_{i_1,\dots,i_k=1}^m c_{i_1\cdots i_k}(h_1)_{i_1}\cdots (h_k)_{i_k}.
> $$
>
> 在欧氏范数下，一方面由 $\lVert e_i\rVert_2=1$ 得 $\lvert c_{i_1\cdots i_k}\rvert\le\lVert T\rVert$；另一方面由 $\lvert (h_r)_i\rvert\le\lVert h_r\rVert_2$ 得
>
> $$
> \lVert T\rVert \le m^k \max_{i_1,\dots,i_k}\lvert c_{i_1\cdots i_k}\rvert.
> $$
>
> 因此 $x\mapsto T(x)$ 在算子范数下连续，当且仅当它的全部 $m^k$ 个系数函数都连续；并且按相同估计，$T(x)$ 可微当且仅当由这 $m^k$ 个系数组成的 $\mathbb{R}^{m^k}$ 值映射可微。
>
> **（$\Rightarrow$）**：设 $f\in C^k(G,\mathbb{R})$。由 [[#^prop-1-3|命题 1.3]]（低阶偏导自动连续），所有阶数 $\le k$ 的偏导数都在 $G$ 上连续。对 $j=1,\dots,k$ 归纳证明：$D^j f$ 在 $G$ 上存在且满足 $(\ast)$（把 $k$ 换成 $j$）。
>
> $j=1$ 时，由 [[11-01-多元函数的微分与基本性质#^th-11-3-7|11-01 Th 11.3.7]]（偏导连续推可微）和 [[11-01-多元函数的微分与基本性质#^prop-11-1-6|Prop 11.1.6]]（微分的偏导坐标式），$Df$ 在 $G$ 上存在且 $Df(x)[h]=\sum_i h_i\partial_i f(x)$。
>
> 设结论对 $j-1$ 成立（$2\le j\le k$），则 $D^{j-1}f(x)$ 的系数是 $c_{i_2\cdots i_j}(x)=\partial_{i_2\cdots i_j}f(x)$。每个系数的一阶偏导 $\partial_{i_1}c_{i_2\cdots i_j}=\partial_{i_1i_2\cdots i_j}f$ 都是 $j\le k$ 阶偏导，因而在 $G$ 上连续。由 [[11-01-多元函数的微分与基本性质#^th-11-3-7|Th 11.3.7]] 与 [[11-01-多元函数的微分与基本性质#^prop-11-1-4|Prop 11.1.4]]（各分量可微推整体可微），系数向量在 $G$ 上处处可微，由引理知 $D^{j-1}f$ 处处可微，即 $D^j f$ 在 $G$ 上存在。再由 [[#^prop-2-5|命题 2.5]]（逐方向求 $k$ 阶导数），
>
> $$
> D^j f(x)[e_{i_1},\dots,e_{i_j}]=\frac{d}{dt}\partial_{i_2\cdots i_j}f(x+te_{i_1})\Big|_{t=0}=\partial_{i_1i_2\cdots i_j}f(x),
> $$
>
> 按引理展开即得 $j$ 阶的 $(\ast)$。取 $j=k$，$D^k f$ 的全部系数是连续的 $k$ 阶偏导，由引理知 $x\mapsto D^k f(x)$ 连续。
>
> **（$\Leftarrow$）**：设 $D^k f$ 在 $G$ 上递归存在且连续。对 $j=1,\dots,k$ 归纳证明：全部 $j$ 阶偏导在 $G$ 上处处存在，且 $\partial_{i_1\cdots i_j}f(x)=D^j f(x)[e_{i_1},\dots,e_{i_j}]$。
>
> $j=1$ 就是 [[11-01-多元函数的微分与基本性质#^prop-11-1-6|11-01 Prop 11.1.6]]。若结论对 $j-1$ 成立（$2\le j\le k$），则在 $G$ 上处处有 $\partial_{i_2\cdots i_j}f(x)=D^{j-1}f(x)[e_{i_2},\dots,e_{i_j}]$；沿 $e_{i_1}$ 求偏导，由 [[#^prop-2-5|命题 2.5]]，该偏导存在且等于 $D^j f(x)[e_{i_1},\dots,e_{i_j}]$。取 $j=k$，所有 $k$ 阶偏导不仅存在，还是连续映射 $x\mapsto D^k f(x)$ 的系数，由引理知全部连续，故 $f\in C^k(G,\mathbb{R})$，且 $(\ast)$ 成立。$\blacksquare$

> [!tip] 证明与使用里两个容易走错的地方
> - **正向归纳不能跳过低阶连续性**：$C^k$ 定义只提 $k$ 阶偏导连续，但构造 $D^j f$（$j<k$）时必须用到 $j$ 阶偏导连续；要先引 [[#^prop-1-3|命题 1.3]]，再逐层用 [[11-01-多元函数的微分与基本性质#^th-11-3-7|Th 11.3.7]]。
> - **展开式 $(\ast)$ 要对全部有序下标组求和**：比如三阶的 $x^2y$ 中，$(x,x,y)$、$(x,y,x)$、$(y,x,x)$ 三个排列各贡献一项，漏掉排列不仅破坏对称性，还会让对角值差掉一个组合因子。

等价式的两边都带着「连续」两个字。如果只要求 $D^k f$ 在 $G$ 上处处存在、去掉连续性，结论就不再成立。

> [!danger] ✗ 反例：$D^2f$ 处处存在但不连续，函数仍不是 $C^2$
> 借用 [[#^prop-3-2|命题 3.2]] 里的振荡函数 $g(s)=s^4\sin\frac{1}{s}$（$g(0)=0$），在 $\mathbb{R}^2$ 上令 $f(x,y)=g(x)$。
>
> 因为 $g''$ 在 $\mathbb{R}$ 上处处存在（$g''(0)=0$），$D^2f(x,y)[u,v]=g''(x)u_1v_1$ 在 $\mathbb{R}^2$ 上处处存在；但 $g''(x)$ 在 $x=0$ 附近靠 $-\sin\frac{1}{x}$ 来回振荡，所以 $x\mapsto D^2f$ 和 $\partial_{xx}f$ 都在 $y$ 轴上不连续，$f\notin C^2(\mathbb{R}^2)$。两边必须同时要求连续。

^ce-3-3

反过来，「$D^k f$ 存在且连续 $\Rightarrow f\in C^k$」这个方向在面对范数、内积等无坐标函数时格外顺手：不必对 $m$ 个变量逐个求偏导，直接展开就能同时拿到 $D^2f$ 和 $C^2$ 结论。

> [!example] 📝 例题（不算偏导判定 $C^2$：$f(x)=\lVert x\rVert_2^4$）
> 设 $f(x)=\lVert x\rVert_2^4$（$x\in\mathbb{R}^m$）。按定义直接求 $D^2f(x)$，再用 [[#^th-11-3-15|Th 11.3.15]] 说明 $f\in C^2(\mathbb{R}^m)$ 并读出全部 $\partial_i\partial_j f(x)$。

> [!success]- 提示与答案
> **答案速览**：$f\in C^2(\mathbb{R}^m)$，且 $\partial_i\partial_j f(x)=8x_ix_j+4\lVert x\rVert_2^2\delta_{ij}$。先展开 $\lVert x+h\rVert_2^4$ 读出 $Df(x)$，再对 $Df$ 做一次展开直接拿到连续的 $D^2f(x)$，最后用 [[#^th-11-3-15|Th 11.3.15]] 读出全部二阶偏导。
>
> 先把 $\lVert x+h\rVert_2^4=(\lVert x\rVert^2+2\langle x,h\rangle+\lVert h\rVert^2)^2$ 按 $h$ 的阶数展开，一次项为 $4\lVert x\rVert^2\langle x,h\rangle$，其余项是 $O(\lVert h\rVert^2)$，所以
>
> $$
> Df(x)[\,\cdot\,]=4\lVert x\rVert^2\langle x,\,\cdot\,\rangle.
> $$
>
> 接着对 $Df$ 按 [[#^def-11-3-13|Déf 11.3.13]] 展开增量 $Df(x+z)-Df(x)$：
>
> $$
> \begin{aligned}
> Df(x+z)-Df(x) &= 4\bigl(2\langle x,z\rangle+\lVert z\rVert^2\bigr)\langle x+z,\,\cdot\,\rangle + 4\lVert x\rVert^2\langle z,\,\cdot\,\rangle\\
> &= \underbrace{8\langle x,z\rangle\langle x,\,\cdot\,\rangle + 4\lVert x\rVert^2\langle z,\,\cdot\,\rangle}_{T[z]} + R(z),
> \end{aligned}
> $$
>
> 其中余项 $R(z)=8\langle x,z\rangle\langle z,\,\cdot\,\rangle+4\lVert z\rVert^2\langle x+z,\,\cdot\,\rangle$。因为线性泛函 $\langle w,\,\cdot\,\rangle$ 的算子范数等于 $\lVert w\rVert_2$，有
>
> $$
> \lVert R(z)\rVert_{\mathrm{op}} \le 8\lVert x\rVert\lVert z\rVert^2 + 4\lVert z\rVert^2(\lVert x\rVert+\lVert z\rVert) = o(\lVert z\rVert).
> $$
>
> 于是 $D^2f(x)$ 处处存在，且 $D^2f(x)[u,v]=8\langle x,u\rangle\langle x,v\rangle+4\lVert x\rVert^2\langle u,v\rangle$。代入标准基得系数 $D^2f(x)[e_i,e_j]=8x_ix_j+4\lVert x\rVert^2\delta_{ij}$（$\delta_{ij}$ 在 $i=j$ 时取 $1$，否则取 $0$），它们都是连续多项式，所以 $x\mapsto D^2f(x)$ 连续。由 [[#^th-11-3-15|Th 11.3.15]] 立刻得出 $f\in C^2(\mathbb{R}^m)$ 且 $\partial_i\partial_j f(x)=8x_ix_j+4\lVert x\rVert^2\delta_{ij}$。

> [!summary] 🔁 总结
> - **核心手法**：有限维里把 $k$ 线性型看成 $m^k$ 格系数表，算子范数与最大系数互相控制；双向归纳分别对接「偏导连续推可微」和「逐方向求导」。
> - **什么时候想到它**：想在坐标偏导和无坐标高阶微分之间切换，比如对内积或范数函数直接求 $D^2f$ 判 $C^2$，或者已知 $f\in C^n$ 需要放心写出 $D^j f$。
> - **后面在哪再用**：下一节的多元 Taylor 公式（[[#4.4 沿直线的变化率与三种 Taylor 展开|§4.4]]）靠它把 $C^n$ 函数的偏导展开改写成无坐标的 $D^j f[h,\dots,h]$ 形式。

---

## 4 多元 Taylor 公式与古典高阶微分

### 4.1 多元 Taylor 公式（积分余项）

有了高阶偏导数、对称性与 $C^k$ 刻画之后，现在回到开头的问题：怎么把多元增量 $f(x+h)-f(x)$ 按 $h$ 的次数逐阶展开？

先定义一个紧凑记号。对固定的方向 $h=(h_1,\dots,h_m)^T\in\mathbb{R}^m$，把「沿 $h$ 方向求导」写成常系数微分算子 $A_h:=\sum_{i=1}^m h_i\partial_i$。它的 $j$ 次幂理解为算子复合（注意 $\partial_i\partial_j=\partial_i\circ\partial_j=\partial_{ij}$）：

$$
A_h^j f(x)=\left(\sum_{i=1}^m h_i\partial_i\right)^j f(x)=\sum_{i_1,\dots,i_j=1}^m h_{i_1}\cdots h_{i_j}\,\partial_{i_1\cdots i_j}f(x),\qquad A_h^0 f=f.
$$

> [!tip] 💡 直白讲：沿直线化为一元剖面
> 从 $x$ 走到 $x+h$，最省事的路是走直线 $t\mapsto x+th$（$t\in[0,1]$）。把 $f$ 限制在这条线段上，多元函数就变成一元函数 $\varphi(t):=f(x+th)$。
>
> ![[analyse-taylor-segment.svg|780]]
>
> 看上面那张图的左栏：每对 $t$ 求一次导，由链式法则就相当于对 $f$ 作用一次方向算子 $A_h$，所以 $\varphi^{(k)}(t)=A_h^k f(x+th)$。接着套用一元带积分余项的 Taylor 公式，就能把 $\varphi(1)-\varphi(0)$ 逐阶展开，$f$ 有几阶连续偏导就展到几阶。
>
> 代价也在右栏：这条直线必须**整段留在定义域 $G$ 内**，否则中途穿出定义域，沿线积分连被积函数都没定义。

> [!info] 📐 Th 11.3.16（多元 Taylor 公式，*Formule de Taylor*，积分余项）
> 设 $G\subset\mathbb{R}^m$ 为区域，$n\ge 1$，$f\in C^n(G,\mathbb{R})$，$x\in G$，$h\in\mathbb{R}^m$，且线段 $[x,x+h]\subset G$。则
>
> $$
> f(x+h)=f(x)+\sum_{j=1}^{n-1}\frac{1}{j!}\left(\sum_{i=1}^m h_i\partial_i\right)^j f(x)+\underbrace{\frac{1}{(n-1)!}\int_0^1\left(\sum_{i=1}^m h_i\partial_i\right)^n f(x+th)\,(1-t)^{n-1}\,dt}_{=:\,r_{n-1}(x;h)}.
> $$
>
> （$n=1$ 时中间求和为空。）

^th-11-3-16

> [!question] 🧭 入手
> - **最自然的想法**：把多元增量限制到 $[0,1]$ 上的一元函数，用链式法则配平各阶导数，再靠分部积分逐阶展开。
> - **为什么会这么想**：结论里每一项都只沿 $h$ 这一个方向变化，一元化后多元微分的复杂结构全部退成反复用一次链式法则 $\frac{d}{dt}g(x+th)=(A_h g)(x+th)$。
> - **为什么不选别的路**：如果在高维空间直接对多线性张量做分部积分，不仅要定义张量值积分，记号也繁琐；沿直线把所有槽先用 $h$ 填满成实数，一元微积分就能直接处理。

按下面三步先自己推一遍，再展开核对细节：
- 第 1 步（开区间延拓）：由 $G$ 开且线段 $[x,x+h]$ 紧致，把 $\varphi(t)=f(x+th)$ 的定义域拓宽到开区间 $]-\delta,1+\delta[$。
- 第 2 步（逐阶求导）：对 $k\le n$ 归纳并用链式法则，证明 $\varphi^{(k)}(t)=A_h^k f(x+th)$ 且 $\varphi\in C^n$。
- 第 3 步（一元分部积分）：对一元函数 $\varphi\vert_{[0,1]}$ 归纳作分部积分，导出带积分余项的 Taylor 公式。

> [!note]- 折叠证明：Th 11.3.16（开区间延拓 + 逐阶求导 + 一元分部积分）
> **第 1 步（把线段拓宽到开区间）**：断言存在 $\delta>0$，使 $x+th\in G$ 对所有 $t\in\,]-\delta,1+\delta[$ 成立。反证：若不然，对每个正整数 $N$ 都存在 $t_N\in\,]-\frac{1}{N},1+\frac{1}{N}[$ 使 $x+t_N h\notin G$。数列 $(t_N)$ 有界，由 Bolzano–Weierstrass 定理（有界实数列必有收敛子列）取出子列 $t_{N_p}\to t^*\in[0,1]$。于是 $x+t_{N_p}h\to x+t^* h\in[x,x+h]\subset G$。因为 $G$ 开，存在开球 $B(x+t^* h,r)\subset G$，$p$ 足够大时 $x+t_{N_p}h$ 落入该球，与 $x+t_{N_p}h\notin G$ 矛盾。因此 $\varphi(t):=f(x+th)$ 在 $]-\delta,1+\delta[$ 上有定义。
>
> **第 2 步（归纳求导 $\varphi^{(k)}(t)=A_h^k f(x+th)$，$0\le k\le n$）**：$k=0$ 显然成立。假设对某个 $k\le n-1$ 成立，记 $g:=A_h^k f=\sum_{i_1,\dots,i_k}h_{i_1}\cdots h_{i_k}\partial_{i_1\cdots i_k}f$。$g$ 的所有一阶偏导都是 $k+1\le n$ 阶偏导的线性组合，由 [[#^prop-1-3|命题 1.3]]（低阶偏导连续）它们在 $G$ 上连续，于是由 [[11-01-多元函数的微分与基本性质#^th-11-3-7|11-01 Th 11.3.7]] 知 $g$ 在 $G$ 上处处可微。由链式法则（[[11-01-多元函数的微分与基本性质#2.2 链式法则|11-01 §2.2]]），
>
> $$
> \varphi^{(k+1)}(t)=\frac{d}{dt}g(x+th)=Dg(x+th)[h]=\sum_{i=1}^m h_i\,\partial_i g(x+th)=(A_h g)(x+th)=A_h^{k+1}f(x+th).
> $$
>
> 当 $k+1=n$ 时右端仍连续，所以 $\varphi\in C^n(]-\delta,1+\delta[)$。
>
> **第 3 步（一元积分余项 Taylor 公式）**：对任意 $\psi\in C^n([0,1])$，归纳证明
>
> $$
> \psi(1)=\sum_{j=0}^{n-1}\frac{\psi^{(j)}(0)}{j!}+\int_0^1\frac{(1-t)^{n-1}}{(n-1)!}\psi^{(n)}(t)\,dt.
> $$
>
> $n=1$ 时就是 Newton–Leibniz 公式 $\psi(1)-\psi(0)=\int_0^1\psi'(t)\,dt$。从 $n$ 推到 $n+1$（$\psi\in C^{n+1}([0,1])$）只需做一次分部积分：
>
> $$
> \int_0^1\frac{(1-t)^{n-1}}{(n-1)!}\psi^{(n)}(t)\,dt=\left[-\frac{(1-t)^n}{n!}\psi^{(n)}(t)\right]_0^1+\int_0^1\frac{(1-t)^n}{n!}\psi^{(n+1)}(t)\,dt=\frac{\psi^{(n)}(0)}{n!}+\int_0^1\frac{(1-t)^n}{n!}\psi^{(n+1)}(t)\,dt.
> $$
>
> 把 $\psi=\varphi\vert_{[0,1]}$ 与第 2 步的 $\varphi^{(k)}$ 代入，就得到定理公式。$\blacksquare$

> [!tip] 证明与使用里两个容易走错的地方
> - **算 $\varphi''=A_h^2 f$ 本身不需要对称性**：直接求导得到 $\varphi''(t)=\sum_i h_i\sum_j h_j\partial_{ji}f(x+th)$，因为是对全部有序对 $(i,j)$ 以对称权重 $h_i h_j$ 求和，把哑指标 $i,j$ 互换名字就已经等于 $A_h^2 f$。对称性只在之后把 $h_1h_2\partial_{12}f+h_2h_1\partial_{21}f$ 合并成 $2h_1h_2\partial_{12}f$ 时才用得上。
> - **别把最后一阶也拿去求导**：归纳只到 $k\le n-1$，得到连续的 $\varphi^{(n)}=A_h^n f(x+th)$ 就收手；$f\in C^n$ 并不保证 $A_h^n f$ 可微。

端点都在 $G$ 内并不等于整条线段留在 $G$ 内；在非凸区域里，线段一旦中途穿出定义域，公式就会失效。

> [!danger] ✗ 反例：端点都在 $G$ 内，但线段穿出洞口时公式失效
> 取挖掉原点的平面 $G=\mathbb{R}^2\setminus\{(0,0)\}$，函数 $f(x,y)=\dfrac{1}{x^2+y^2}\in C^\infty(G)$。取 $x_0=(-1,0)$、$h=(2,0)$，两个端点 $(-1,0)$ 与 $(1,0)$ 都在 $G$ 内，但连接它们的线段在 $t=\frac{1}{2}$ 处穿过洞口 $(0,0)$。
>
> 沿线 $\varphi(t)=f(x_0+th)=(1-2t)^{-2}$ 在 $t=\frac{1}{2}$ 处趋于 $+\infty$。看 $n=1$ 的积分余项：左端 $f(x_0+h)-f(x_0)=1-1=0$，右端被积函数 $\varphi'(t)=4(1-2t)^{-3}$ 在 $t=\frac{1}{2}$ 附近广义积分发散，积分余项失去意义。

^ce-4-1

反过来，当 $f$ 是多项式时，高阶偏导到一定阶数恒为 $0$，积分余项会精确截断。拿 $f(x,y)=x^2y$ 在 $x=(1,1)$ 处核对一下：

> [!example] 📝 例题（用 $x^2y$ 核对积分余项与精确展开）
> 对 $f(x,y)=x^2y$、$x=(1,1)$、$h=(0.1,0.2)$，分别用 [[#^th-11-3-16|Th 11.3.16]] 写出 $n=3$ 时的积分余项 $r_2(x;h)$ 以及 $n=4$ 时的精确展开。

> [!success]- 提示与答案
> **结论**：$r_2(x;h)=h_1^2h_2$（在 $h=(0.1,0.2)$ 处等于 $0.002$）；$n=4$ 时余项恒为 $0$，展开即原多项式本身。
>
> 在 $x=(1,1)$ 处由 [[#1.1 高阶偏导数与求导顺序|§1.1]] 的偏导值算出：
> - $A_h f(1,1)=2h_1+h_2$；
> - $A_h^2 f(1,1)=2h_1^2+2\cdot 2h_1h_2+0=2h_1^2+4h_1h_2$；
> - $A_h^3 f(x,y)\equiv 3\cdot 2\,h_1^2h_2=6h_1^2h_2$（三个排列 $(x,x,y),(x,y,x),(y,x,x)$ 各贡献 $2$）；
> - $A_h^4 f\equiv 0$。
>
> 取 $n=3$，因为 $A_h^3 f$ 是常数，积分余项可直接算出：
>
> $$
> r_2(x;h)=\frac{1}{2!}\int_0^1 6h_1^2h_2\,(1-t)^2\,dt = \frac{1}{2}\cdot\frac{1}{3}\cdot 6h_1^2h_2 = h_1^2h_2.
> $$
>
> 代入 $h=(0.1,0.2)$：$f(1.1,1.2)-f(1,1)=0.452$，线性项 $A_h f=0.4$，二阶项 $\frac{1}{2}A_h^2 f=0.05$，余项 $r_2=0.1^2\times 0.2=0.002$，相加 $0.4+0.05+0.002=0.452$ 精确吻合。
>
> 取 $n=4$，余项 $r_3\equiv 0$，于是得到精确多项式恒等式
>
> $$
> (1+h_1)^2(1+h_2)=1+(2h_1+h_2)+(h_1^2+2h_1h_2)+h_1^2h_2.
> $$

### 4.2 Lagrange 余项与 Peano 余项

积分余项虽然精确，但平时很少真的去算那个积分。把它按用途改写成两种形式：一种把积分写成线段上某一点的值，用于**定量给误差定界**；另一种把第 $n$ 阶项单独提出来、其余归入 $o(\lVert h\rVert^n)$，用于**定性看极限和局部凹凸**。

> [!info] 📐 Rq 11.3.17（Lagrange 余项与 Peano 余项）
> 在 [[#^th-11-3-16|Th 11.3.16]] 的条件下：
> 1. **Lagrange 余项**（*reste de Lagrange*）：记 $\varphi(t):=f(x+th)$，存在 $\theta\in\,]0,1[$（依赖于 $x,h$），使
>
> $$
> r_{n-1}(x;h)=\frac{1}{n!}\varphi^{(n)}(\theta)=\frac{1}{n!}\left(\sum_{i=1}^m h_i\partial_i\right)^n f(x+\theta h).
> $$
>
> 2. **Peano 余项**（*reste de Peano*）：固定 $x\in G$，当 $h\to 0$ 时，
>
> $$
> r_{n-1}(x;h)=\frac{1}{n!}\left(\sum_{i=1}^m h_i\partial_i\right)^n f(x)+o(\lVert h\rVert^n).
> $$
>
> 因为 $G$ 是开集，只要 $\lVert h\rVert$ 足够小，线段 $[x,x+h]$ 就自动留在 $G$ 内的某个小球里，所以 Peano 形式是局部结论，**不需要额外假设线段条件**。

^rq-11-3-17

> [!question] 🧭 入手
> - **最自然的想法**：积分余项乘上 $n!$，就是 $\varphi^{(n)}$ 关于概率权重 $n(1-t)^{n-1}$ 的加权平均，由此读出 Lagrange 形式；若改用 $n$ 阶偏导在 $x$ 处的连续性把被积误差一致化为 $o(1)$，就得到 Peano 形式。
> - **为什么会这么想**：权重满足 $\int_0^1 n(1-t)^{n-1}\,dt=1$，平均值夹在连续函数的最小值和最大值之间；而 Peano 形式直接从积分余项对整个 $t\in[0,1]$ 作一致估计，可以避开「$\theta$ 随 $h$ 变化」的隐忧。
> - **为什么不选别的路**：常见的积分中值定理只保证 $\theta$ 落在闭区间 $[0,1]$ 里，这里不够用；把「平均值严格介于最值之间」和「平均值等于最值」分开讨论，就能让 $\theta$ 取在开区间 $]0,1[$ 内。

按下面两步先自己试着推一遍，再展开证明：
- 第 1 步（Lagrange 余项）：将积分余项的 $n!$ 倍写成 $\varphi^{(n)}$ 的加权平均，分平均值是否落在最值处两种情形，证存在开区间内的 $\theta\in\,]0,1[$。
- 第 2 步（Peano 余项）：用 $n$ 阶偏导在 $x$ 周围小球内的最大偏差对整个 $t\in[0,1]$ 作一致估计，把余项与第 $n$ 阶项之差控制成 $o(\lVert h\rVert^n)$。

> [!note]- 折叠证明：Rq 11.3.17（加权积分中值 + 连续性模一致估计）
> **第 1 步（Lagrange 余项，且 $\theta\in\,]0,1[$）**：记权重 $w(t):=n(1-t)^{n-1}$，则 $w\ge 0$、在 $[0,1[$ 上严格为正，且 $\int_0^1 w(t)\,dt=1$。记 $c:=\int_0^1 w(t)\varphi^{(n)}(t)\,dt$，则 $r_{n-1}(x;h)=\dfrac{c}{n!}$。
>
> 连续函数 $\varphi^{(n)}$ 在 $[0,1]$ 上取到最小值 $m_0=\varphi^{(n)}(t_m)$ 与最大值 $M_0=\varphi^{(n)}(t_M)$，且 $m_0\le c\le M_0$。
> - 若 $m_0<c<M_0$：由介值定理，在 $t_m$ 与 $t_M$ 之间存在 $\theta$ 使 $\varphi^{(n)}(\theta)=c$；因为 $c\ne m_0,M_0$，必有 $\theta\ne t_m,t_M$，于是 $\theta$ 严格介于 $t_m$ 和 $t_M$ 之间，故 $\theta\in\,]0,1[$。
> - 若 $c=m_0$：则 $\int_0^1 w(t)\bigl(\varphi^{(n)}(t)-m_0\bigr)\,dt=0$。被积函数连续非负，而 $w(t)>0$ 于 $[0,1[$，故 $\varphi^{(n)}(t)\equiv m_0$ 于 $[0,1[$，此时任取 $\theta\in\,]0,1[$ 都有 $\varphi^{(n)}(\theta)=c$。$c=M_0$ 同理。
>
> 综上总存在 $\theta\in\,]0,1[$ 使 $r_{n-1}(x;h)=\dfrac{\varphi^{(n)}(\theta)}{n!}=\dfrac{1}{n!}A_h^n f(x+\theta h)$。
>
> **第 2 步（Peano 余项）**：因为 $G$ 开，取 $\rho>0$ 使闭球 $\bar{B}(x,\rho)\subset G$。对 $\lVert h\rVert_2<\rho$，整条线段 $[x,x+h]\subset G$，可用 [[#^th-11-3-16|Th 11.3.16]] 的积分余项。由 $\frac{1}{(n-1)!}\int_0^1(1-t)^{n-1}\,dt=\frac{1}{n!}$，把第 $n$ 阶项并进积分得
>
> $$
> r_{n-1}(x;h)-\frac{A_h^n f(x)}{n!}=\frac{1}{(n-1)!}\int_0^1(1-t)^{n-1}\bigl(A_h^n f(x+th)-A_h^n f(x)\bigr)\,dt.
> $$
>
> 定义 $n$ 阶偏导在 $x$ 处的最大偏差（称为连续性模）：
>
> $$
> \omega(s):=\max_{i_1,\dots,i_n}\sup_{\lVert y-x\rVert_2\le s}\bigl\lvert\partial_{i_1\cdots i_n}f(y)-\partial_{i_1\cdots i_n}f(x)\bigr\rvert\qquad(0\le s<\rho).
> $$
>
> 由所有 $n$ 阶偏导在 $x$ 处连续，有 $\omega(s)\to 0$（$s\to 0$）。对任意 $t\in[0,1]$，因为 $\lVert th\rVert_2\le\lVert h\rVert_2$，一致地有
>
> $$
> \bigl\lvert A_h^n f(x+th)-A_h^n f(x)\bigr\rvert \le \sum_{i_1,\dots,i_n}\lvert h_{i_1}\rvert\cdots\lvert h_{i_n}\rvert\,\omega(\lVert h\rVert_2) = \left(\sum_{i=1}^m\lvert h_i\rvert\right)^n\omega(\lVert h\rVert_2) \le m^{n/2}\lVert h\rVert_2^n\,\omega(\lVert h\rVert_2),
> $$
>
> 最后一步用了 Cauchy–Schwarz 不等式 $\sum_{i=1}^m\lvert h_i\rvert\le\sqrt{m}\lVert h\rVert_2$。代回积分立刻得到
>
> $$
> \left\lvert r_{n-1}(x;h)-\frac{A_h^n f(x)}{n!}\right\rvert \le \frac{m^{n/2}}{n!}\lVert h\rVert_2^n\,\omega(\lVert h\rVert_2) = o(\lVert h\rVert_2^n).\qquad\blacksquare
> $$

注意 Lagrange 余项虽然只在单个中间点 $x+\theta h$ 处取值，同样离不开「整条线段 $[x,x+h]\subset G$」：回到 [[#^ce-4-1|§4.1 的挖洞平面反例]]（$f(x,y)=\frac{1}{x^2+y^2}$，$x_0=(-1,0)$，$h=(2,0)$），取 $n=2$，即便避开洞口只看使 $x_0+\theta h\in G$ 的 $\theta\in\,]0,1[\,\setminus\{\frac{1}{2}\}$，左端 $f(x_0+h)-f(x_0)-Df(x_0)h=\varphi(1)-\varphi(0)-\varphi'(0)=1-1-4=-4<0$，而右端 $\frac{1}{2}A_h^2 f(x_0+\theta h)=\frac{1}{2}\varphi''(\theta)=\frac{12}{(1-2\theta)^4}>0$。左负右正，没有任何 $\theta$ 能让等式成立。

除了线段条件，还有两个边界要注意：光滑阶数不够时，Peano 展开可能不存在；向量值函数一般也没有 Lagrange 余项。

> [!danger] ✗ 反例 1：只有 $C^1$ 时，二阶 Peano 展开可能不存在
> 取 $f(x,y)=x\lvert x\rvert\in C^1(\mathbb{R}^2)$，它在原点有 $f(0,0)=0$、$Df(0,0)=0$。假设存在二次型 $Q(h)=ah_1^2+bh_1h_2+ch_2^2$ 使 $f(h)=Q(h)+o(\lVert h\rVert^2)$。
>
> 注意 $Q(-h)=Q(h)$ 是偶函数，而 $f(-h)=-f(h)$ 是奇函数。把 $h$ 与 $-h$ 两式相加得 $2Q(h)=o(\lVert h\rVert^2)$，沿射线 $th$ 除以 $t^2$ 令 $t\to 0$ 迫使 $Q\equiv 0$。于是 $h_1\lvert h_1\rvert=o(\lVert h\rVert^2)$，可沿 $h=(t,0)$ 比值恒为 $\operatorname{sgn}(t)$，矛盾。所以二阶 Peano 展开不存在。
>
> 注意 $C^2$ 只是充分条件：[[#^prop-3-2|命题 3.2]] 中的 $g(x+y)$ 不是 $C^2$，但 $\lvert f(h)\rvert\le(h_1+h_2)^4\le 4\lVert h\rVert_2^4=o(\lVert h\rVert_2^2)$（$D^2f(0)=0$ 存在），二阶 Peano 展开照样成立。

^ce-4-2-1

> [!danger] ✗ 反例 2：向量值函数不保证有 Lagrange 余项
> 取 $n=1$，Lagrange 余项就退化成中值等式。在 $[-1,1]$ 上取向量值曲线 $F(t)=(t^2,t^3)$，两端之差 $F(1)-F(-1)=(0,2)$。若存在 $\xi\in\,]-1,1[$ 使 $(0,2)=F'(\xi)\cdot 2=(4\xi,6\xi^2)$，第一分量迫使 $\xi=0$，第二分量却要求 $6\xi^2=2$，矛盾。
>
> 向量值函数可以逐分量套用实值公式（各分量的 $\theta$ 不一定相同），或者改用积分余项。

^ce-4-2-2

> [!note] 📘 三种余项各管什么
> | 余项形式 | 适用范围 | 特点与典型用途 |
> |---|---|---|
> | 积分余项（[[#^th-11-3-16\|Th 11.3.16]]） | $f\in C^n(G)$，须线段 $[x,x+h]\subset G$ | 精确恒等式；可推导出另外两种余项，也适用于向量值函数 |
> | Lagrange 余项（[[#^rq-11-3-17\|Rq 11.3.17]]） | 本篇只对实值 $f\in C^n(G)$ 保证，须线段 $[x,x+h]\subset G$ | 定量：把误差换成某点值，在凸集上取 $n$ 阶偏导上确界给严格数值误差界 |
> | Peano 余项（[[#^rq-11-3-17\|Rq 11.3.17]]） | $f\in C^n$ 于 $x$ 邻域（无需线段条件） | 定性：只关心 $h\to 0$ 的局部趋势，用于求多元极限、判定临界点极值 |

把 Peano 和 Lagrange 放在同一道例题里，最能体会它们各自的分工。

> [!example] 📝 例题（Peano 判极限 + Lagrange 定误差界）
> 1. 判断极限 $\displaystyle\lim_{(x,y)\to(0,0)}\frac{e^x\sin y-y-xy}{x^2+y^2}$ 是否存在（对比去掉分子中 $-xy$ 后的情形）。
> 2. 在正方形 $S=[-0.1,0.1]^2$ 上用线性函数 $1+x$ 近似 $g(x,y)=e^x\cos y$，用 Lagrange 余项给出严格的误差上界。

> [!success]- 提示与答案
> **答案速览**：第 1 问极限存在且为 $0$（去掉 $-xy$ 后沿不同路径极限不同，故不存在）；第 2 问误差上界为 $0.0111$。两问分别对应 Peano 局部定性与 Lagrange 整体定界，第 2 问用 Cauchy–Schwarz 合并三角项能把误差界收紧一半。
>
> **第 1 问（用 Peano 余项）**：$f(x,y)=e^x\sin y\in C^\infty(\mathbb{R}^2)$，在原点处 $f=0$、$f_x=0$、$f_y=1$、$f_{xx}=0$、$f_{xy}=f_{yx}=1$、$f_{yy}=0$。由 [[#^rq-11-3-17|Rq 11.3.17]]（Peano，$n=2$），
>
> $$
> e^x\sin y = y + \frac{1}{2}(0\cdot x^2+2\cdot 1\cdot xy+0\cdot y^2) + o(x^2+y^2) = y + xy + o(x^2+y^2).
> $$
>
> （注意 $A_h^2 f$ 含 $(x,y)$ 与 $(y,x)$ 两项，系数 $2$ 与外面的 $\frac{1}{2}$ 抵消。）于是
>
> $$
> \frac{e^x\sin y-y-xy}{x^2+y^2}=o(1)\xrightarrow[(x,y)\to(0,0)]{} 0,
> $$
>
> 极限存在且等于 $0$。如果去掉分子里的 $-xy$，商变成 $\dfrac{xy}{x^2+y^2}+o(1)$：沿 $y=x$ 趋于 $\frac{1}{2}$，沿 $y=0$ 恒为 $0$，极限不存在。
>
> **第 2 问（用 Lagrange 余项整体估计）**：对 $g(x,y)=e^x\cos y$，原点处 $g(0,0)=1$、$g_x(0,0)=1$、$g_y(0,0)=0$，线性近似确为 $1+h_1$。因为 $S$ 凸，对任意 $h=(h_1,h_2)\in S$ 都有 $[0,h]\subset S$，由 [[#^rq-11-3-17|Rq 11.3.17]]（Lagrange，$n=2$）存在 $\theta\in\,]0,1[$ 使
>
> $$
> g(h)-(1+h_1)=\frac{1}{2}A_h^2 g(\theta h).
> $$
>
> 计算二阶偏导 $g_{xx}=e^x\cos y$、$g_{xy}=g_{yx}=-e^x\sin y$、$g_{yy}=-e^x\cos y$，对任意 $p=(p_1,p_2)\in S$ 整理得
>
> $$
> A_h^2 g(p)=e^{p_1}\bigl(\cos p_2\,(h_1^2-h_2^2)-2\sin p_2\,h_1h_2\bigr).
> $$
>
> 若逐项取绝对值，会用 $(\lvert h_1\rvert+\lvert h_2\rvert)^2\le 0.04$ 丢掉 $\cos,\sin$ 之间的抵消（得到较松的上界 $0.02e^{0.1}\le 0.0222$）。把括号看成向量 $(\cos p_2,-\sin p_2)$ 与 $(h_1^2-h_2^2,2h_1h_2)$ 的内积，由 Cauchy–Schwarz 不等式与 $(h_1^2-h_2^2)^2+(2h_1h_2)^2=(h_1^2+h_2^2)^2$，直接把上界收紧一半：
>
> $$
> \lvert A_h^2 g(p)\rvert \le e^{p_1}\lVert h\rVert_2^2 \le 0.02\,e^{0.1}.
> $$
>
> 因此在 $S$ 上处处有 $\lvert g(h)-(1+h_1)\rvert\le 0.01\,e^{0.1}\le 0.0111$（$0.01\,e^{0.1}\approx 0.011052$，用作上界的小数一律向上取整）。

> [!summary] 🔁 总结
> - **核心手法**：沿直线 $\varphi(t)=f(x+th)$ 把多元增量一元化，每求一次 $t$ 导就是作用一次 $A_h$；再按需要从积分余项导出 Lagrange（加权积分中值）或 Peano（连续性模一致估计）。
> - **什么时候想到它**：需要给多元近似算严格数值误差界，用积分或 Lagrange 余项（先检查线段是否在凸域或定义域内）；求多元极限或分析临界点局部凹凸，用 Peano 余项。
> - **后面在哪再用**：[[11-03-多元函数极值与曲面切平面|11-03]] 的二阶判别法用到二阶 Peano 展开 $f(x+h)=f(x)+Df(x)h+\frac{1}{2}d^2f(x;h)+o(\lVert h\rVert^2)$。

### 4.3 古典 k 阶微分与极化恒等式

在 Taylor 公式里，每一阶出现的都是把同一个方向 $h$ 填进所有槽的表达式。把 $D^k f(x)$ 限制在「对角线」$h_1=\cdots=h_k=h$ 上，就得到一元 $f^{(k)}(x)h^k$ 的多元对应物。

> [!note] 📘 Rq ①（古典 $k$ 阶微分，*$k$-ième différentielle classique*）
> 函数 $f$ 在点 $x$ 处的**古典 $k$ 阶微分**定义为 $h$ 的 $k$ 次齐次多项式（满足 $d^k f(x;\lambda h)=\lambda^k d^k f(x;h)$）：
>
> $$
> d^k f(x;h):=D^k f(x)[\underbrace{h,\dots,h}_{k\text{ 个}}].
> $$

^rq-4-3-1

自然要问：把 $k$ 个独立的槽缩成同一个 $h$，信息丢了没有？如果 $k$ 线性型本身对称（而 [[#^th-11-3-14|Th 11.3.14]] 保证 $D^k f(x)$ 确实对称），信息一点没丢，可以通过**极化恒等式**从对角线完整还原整张多线性型。

> [!info] 📐 命题 4.3（极化恒等式，*identité de polarisation*）
> 设 $B$ 是实向量空间 $E$ 上的**对称** $k$ 线性映射（取值于实向量空间 $F$），令对角函数 $Q(h):=B[h,\dots,h]$。则：
> - 当 $k=2$ 时，$B[u,v]=\dfrac{1}{2}\bigl(Q(u+v)-Q(u)-Q(v)\bigr)$；
> - 对一般 $k\ge 1$，
>
> $$
> B[h_1,\dots,h_k]=\frac{1}{k!}\sum_{S\subseteq\{1,\dots,k\}}(-1)^{k-\lvert S\rvert}\,Q\!\left(\sum_{j\in S}h_j\right),
> $$
>
> 求和遍历 $\{1,\dots,k\}$ 的全部子集（$k\ge 1$ 时空集项 $Q(0)=0$）。特别地，对 $B=D^k f(x)$、$Q=d^k f(x;\cdot\,)$ 成立。

^prop-4-3

二阶公式一行就出来：把 $Q(u+v)=B[u+v,u+v]$ 按双线性展开成 $B[u,u]+B[u,v]+B[v,u]+B[v,v]$，再借对称性把中间两项合并成 $2B[u,v]$，移项除以 $2$ 即可。一般 $k$ 阶则是组合里的容斥原理：按子集交错求和，把缺少任何一个向量的重复项全部抵消，只留下每个向量恰出现一次的 $k!$ 个排列。

> [!note]- 折叠证明：一般 $k$ 阶极化恒等式（容斥原理）
> 按多线性展开每个子集对应的项：
>
> $$
> Q\!\left(\sum_{j\in S}h_j\right)=\sum_{(j_1,\dots,j_k)\in S^k}B[h_{j_1},\dots,h_{j_k}].
> $$
>
> 对每个有序指标组 $\mathbf{j}=(j_1,\dots,j_k)\in\{1,\dots,k\}^k$，记其中出现过的指标集合为 $T(\mathbf{j})$，则 $\mathbf{j}\in S^k\iff S\supseteq T(\mathbf{j})$。交换求和次序：
>
> $$
> \sum_{S\subseteq\{1,\dots,k\}}(-1)^{k-\lvert S\rvert}\,Q\!\left(\sum_{j\in S}h_j\right)=\sum_{\mathbf{j}}B[h_{j_1},\dots,h_{j_k}]\cdot c(\mathbf{j}),\qquad c(\mathbf{j}):=\sum_{S\supseteq T(\mathbf{j})}(-1)^{k-\lvert S\rvert}.
> $$
>
> 记 $T^c:=\{1,\dots,k\}\setminus T(\mathbf{j})$，把 $S$ 写成 $T(\mathbf{j})\cup R$（$R\subseteq T^c$），则 $k-\lvert S\rvert=\lvert T^c\rvert-\lvert R\rvert$，于是
>
> $$
> c(\mathbf{j})=\sum_{R\subseteq T^c}(-1)^{\lvert T^c\rvert-\lvert R\rvert}=\begin{cases}(-1)^0=1, & T^c=\varnothing\text{（仅 }R=\varnothing\text{ 一项）}, \\ (1-1)^{\lvert T^c\rvert}=0, & T^c\ne\varnothing\text{（二项式展开）}.\end{cases}
> $$
>
> 指标组 $\mathbf{j}$ 共有 $k$ 个位置，要让 $T(\mathbf{j})=\{1,\dots,k\}$，每个指标必须恰好出现一次，也就是说 $\mathbf{j}$ 恰好遍历全部置换 $\sigma\in S_k$。最后用 $B$ 的对称性把 $k!$ 项合并，得
>
> $$
> \sum_{S\subseteq\{1,\dots,k\}}(-1)^{k-\lvert S\rvert}\,Q\!\left(\sum_{j\in S}h_j\right)=\sum_{\sigma\in S_k}B[h_{\sigma(1)},\dots,h_{\sigma(k)}]=k!\,B[h_1,\dots,h_k].\qquad\blacksquare
> $$

使用一般公式时留意两点：第一，$k\ge 1$ 时空集项 $Q(0)=0$，删掉空集项不影响结果；第二，符号必须写 $(-1)^{k-\lvert S\rvert}$（保证全集 $S=\{1,\dots,k\}$ 前面为正号），要是误写成 $(-1)^{\lvert S\rvert}$，整体会多乘一个 $(-1)^k$，在奇数阶直接差一个负号。

上面证明在最后一步之前完全没用到对称性，所以对任意 $k$ 线性型，极化公式算出来的是它的**对称化** $\frac{1}{k!}\sum_{\sigma\in S_k}B[h_{\sigma(1)},\dots,h_{\sigma(k)}]$。没有对称性，对角线就还原不出原对象。

> [!danger] ✗ 反例：没有对称性，对角线看不见反对称部分
> 取二维行列式 $B[u,v]=u_1v_2-u_2v_1$（反对称）。对一切 $h\in\mathbb{R}^2$ 都有 $Q(h)=B[h,h]=0$，极化公式算出恒为 $0$，与 $B[e_1,e_2]=1$ 相去甚远。再看 [[#2.4 用 dx、dy 展开与 Hessian 矩阵|§2.4]] 的 $dx\,dy$：它的对角线是 $Q(h)=h_1h_2$，极化还原出来的是对称化后的 $\frac{1}{2}(u_1v_2+u_2v_1)$，而非 $dx\,dy$ 本身。

^ce-4-3

实操时，二阶极化最省力的做法是按单项式逐个替换：$h_i^2\mapsto u_iv_i$，$h_ih_j\mapsto\frac{1}{2}(u_iv_j+u_jv_i)$。拿 $f(x,y)=x^2y$ 核对一下：由 $d^2f(x,y;h)=2yh_1^2+4xh_1h_2$，交叉项系数 $4x$ 平分到两个混合槽，立刻还原出 $D^2f(x,y)[u,v]=2yu_1v_1+2x(u_1v_2+u_2v_1)$，与 [[#^ex-2-3-1|例 2.3-1]] 一致。

### 4.4 沿直线的变化率与三种 Taylor 展开

现在把整篇的三种语言接成一条线：沿直线的一元高阶导数 $\varphi^{(k)}(0)$、无坐标的 Fréchet 对角值 $D^k f(x)[h,\dots,h]=d^k f(x;h)$，以及坐标偏导算子 $A_h^k f(x)$，都是同一个数。

> [!info] 📐 Rq ②（沿直线的高阶变化率与三种等价 Taylor 展开）
> 设 $G\subset\mathbb{R}^m$ 为开集，$f\in C^n(G,\mathbb{R})$，$x\in G$，$h\in\mathbb{R}^m$，令 $\varphi(t):=f(x+th)$（$t$ 在 $0$ 附近）。则对一切 $0\le k\le n$，有
>
> $$
> \varphi^{(k)}(0)=D^k f(x)[\underbrace{h,\dots,h}_{k\text{ 个}}]=d^k f(x;h)=\left(\sum_{i=1}^m h_i\partial_i\right)^k f(x).
> $$
>
> 换言之，古典 $k$ 阶微分 $d^k f(x;h)$ 就是函数沿直线 $t\mapsto x+th$ 的 $k$ 阶变化率。于是当 $h\to 0$ 时，Peano 形式的 Taylor 公式有三种等价写法（约定 $0!=1$，$D^0 f(x)=d^0 f(x;h)=f(x)$，第三式 $j=0$ 的空求和同样约定为 $f(x)$）：
>
> $$
> \begin{aligned}
> f(x+h) &= \sum_{j=0}^n\frac{1}{j!}D^j f(x)[\underbrace{h,\dots,h}_{j\text{ 个}}]+o(\lVert h\rVert^n) = \sum_{j=0}^n\frac{1}{j!}d^j f(x;h)+o(\lVert h\rVert^n)\\
> &= \sum_{j=0}^n\frac{1}{j!}\left(\sum_{i_1,\dots,i_j=1}^m h_{i_1}\cdots h_{i_j}\,\partial_{i_1\cdots i_j}f(x)\right)+o(\lVert h\rVert^n).
> \end{aligned}
> $$

^rq-4-4-2

验证两头都能走通。按坐标走：由 [[#^th-11-3-15|Th 11.3.15]]（$C^k$ 与 $D^k f$ 连续等价及坐标式 $(\ast)$），$f\in C^n$ 保证对 $k\le n$ 都有 $D^k f$ 存在且在 $(\ast)$ 中令 $h_1=\cdots=h_k=h$ 立刻给出 $D^k f(x)[h,\dots,h]=A_h^k f(x)$，再结合 [[#4.1 多元 Taylor 公式（积分余项）|§4.1]] 的 $\varphi^{(k)}(0)=A_h^k f(x)$ 即得等式；把 [[#^th-11-3-16|Th 11.3.16]] 与 [[#^rq-11-3-17|Rq 11.3.17]] 中的 $A_h^j f(x)$ 逐项替换就得三种 Taylor 展开。

若要不依赖坐标来理解 $\varphi^{(k)}(t)=D^k f(x+th)[h,\dots,h]$，同样很直接：$k=1$ 由普通链式法则（[[11-01-多元函数的微分与基本性质#2.2 链式法则|11-01 §2.2]]）得 $\varphi'(t)=Df(x+th)[h]$；对 $1\le k<n$，因为 $D^k f$ 在 $G$ 存在且 $D^{k+1}f(x+th)$ 存在，在 [[#^prop-2-5|命题 2.5]]（逐方向求 $k$ 阶导数）中取 $u=h$ 及后 $k$ 个槽全为 $h$，直接给出 $\frac{d}{dt}D^k f(x+th)[h,\dots,h]=D^{k+1}f(x+th)[h,\dots,h]$，逐次求导即成。

不过要注意：[[#^rq-4-4-2|Rq ②]] 的前提是 $f\in C^n$（至少也需要 $D^k f(x)$ 存在）。只知道沿每条直线都有 $\varphi''(0)$，仍不足以写出二阶 Taylor 展开。

> [!danger] ✗ 反例：沿每条直线都有 $\varphi''(0)$，却没有二阶 Taylor 展开
> 再看 [[#^ex-1-1-2|例 1.1-2]] 的 Peano 函数 $P(x,y)=xy\dfrac{x^2-y^2}{x^2+y^2}$（$P(0,0)=0$）。它是二次齐次函数，沿任意直线 $h$ 都有 $\varphi_h(t)=P(th)=t^2 P(h)$，所以 $\varphi_h''(0)=2P(h)$ 对每个方向 $h$ 都存在。
>
> 但原点处不存在任何二次型 $Q(h)=ah_1^2+bh_1h_2+ch_2^2$ 使 $P(h)=Q(h)+o(\lVert h\rVert^2)$。假若存在，对固定 $h\ne 0$ 代入 $th$ 得 $t^2P(h)=t^2Q(h)+o(t^2)$，除以 $t^2$ 令 $t\to 0$ 迫使 $P(h)\equiv Q(h)$。由 $P(1,0)=P(0,1)=P(1,1)=0$ 立刻推得 $a=c=b=0$，即 $Q\equiv 0$，可 $P(2,1)=\frac{6}{5}\ne 0$，矛盾。

^ce-4-4

反过来，对光滑函数做实战计算时，[[#^rq-4-4-2|Rq ②]] 给了最快的一条路：先沿直线把 $\varphi(t)=f(x+th)$ 按一元级数乘开，读出 $t^j$ 系数乘以 $j!$ 就是 $d^j f(x;h)$；需要完整 $D^2f$ 或 $H_f$ 时再用极化还原；需要严格误差界时再套 Lagrange 余项。最后用一道综合题把全篇工具串起来走一遍。

> [!example] 📝 例题（全篇串联：$e^x\ln(1+y)$ 在原点的展开、极化与误差界）
> 设 $f(x,y)=e^x\ln(1+y)$，定义域 $G=\{(x,y)\in\mathbb{R}^2:y>-1\}$。
> 1. 说明 $f\in C^\infty(G)$，从而各阶 $D^k f$ 在 $G$ 上存在且连续；
> 2. 用一元化 $\varphi(t)=f(th)$ 求 $d^1f(0;h)$、$d^2f(0;h)$、$d^3f(0;h)$，再用极化恒等式写出 $D^2f(0)[u,v]$ 与 $H_f(0)$；
> 3. 在正方形 $S=[-0.1,0.1]^2$ 上用二阶 Taylor 多项式近似 $f$，用 Lagrange 余项给出严格的误差上界。

> [!success]- 提示与答案
> **答案速览**：$f\in C^\infty(G)$；$d^1f(0;h)=h_2$、$d^2f(0;h)=2h_1h_2-h_2^2$、$d^3f(0;h)=3h_1^2h_2-3h_1h_2^2+2h_2^3$，$H_f(0)=\begin{pmatrix}0&1\\1&-1\end{pmatrix}$；在 $S$ 上误差不超过 $1.821\times 10^{-3}$。先由各阶偏导连续得 $C^\infty$，再沿直线把一元级数乘开读出 $d^j f$ 并极化，最后对三阶偏导在 $S$ 上取上确界套 Lagrange 余项。
>
> **第 1 问（$C^\infty$ 与 $D^k f$ 存在连续）**：$f$ 的各阶偏导形如 $e^x\ln(1+y)$ 或 $\pm c\,e^x(1+y)^{-p}$（$c>0$，$p\ge 1$ 为整数），都在开区域 $G=\{y>-1\}$ 上连续，故 $f\in C^\infty(G)$。由 [[#^th-11-3-15|Th 11.3.15]]（$C^k$ 与 $D^k f$ 连续等价），对每个 $k\ge 1$，$D^k f$ 在 $G$ 上递归存在且连续。
>
> **第 2 问（一元化 + 极化）**：把 $\varphi(t)=e^{th_1}\ln(1+th_2)$ 的两个一元级数展开到 $t^3$ 相乘：
>
> $$
> \begin{aligned}
> \varphi(t)&=\left(1+th_1+\frac{t^2h_1^2}{2}+\frac{t^3h_1^3}{6}+\cdots\right)\left(th_2-\frac{t^2h_2^2}{2}+\frac{t^3h_2^3}{3}-\cdots\right)\\
> &=t\,h_2+t^2\!\left(h_1h_2-\frac{h_2^2}{2}\right)+t^3\!\left(\frac{h_1^2h_2}{2}-\frac{h_1h_2^2}{2}+\frac{h_2^3}{3}\right)+O(t^4).
> \end{aligned}
> $$
>
> 由 [[#^rq-4-4-2|Rq ②]]（$t^j$ 系数乘 $j!$ 即为 $d^j f(0;h)$），读出
>
> $$
> d^1f(0;h)=h_2,\qquad d^2f(0;h)=2h_1h_2-h_2^2,\qquad d^3f(0;h)=3h_1^2h_2-3h_1h_2^2+2h_2^3.
> $$
>
> 由 [[#^th-11-3-14|Th 11.3.14]]，$D^2f(0)$ 对称；按 [[#^prop-4-3|命题 4.3]] 逐项极化（$h_1h_2\mapsto\frac{1}{2}(u_1v_2+u_2v_1)$、$h_2^2\mapsto u_2v_2$），得
>
> $$
> D^2f(0)[u,v]=u_1v_2+u_2v_1-u_2v_2,\qquad H_f(0)=\begin{pmatrix}0 & 1 \\ 1 & -1\end{pmatrix}.
> $$
>
> **第 3 问（Lagrange 误差上界）**：二阶 Taylor 多项式为 $T_2(h)=h_2+h_1h_2-\frac{1}{2}h_2^2$。正方形 $S=[-0.1,0.1]^2$ 是凸集且 $S\subset G$，对任意 $h\in S$ 整条线段 $[0,h]\subset S$。由 [[#^rq-11-3-17|Rq 11.3.17]]（Lagrange，$n=3$）存在 $\theta\in\,]0,1[$ 使
>
> $$
> f(h)-T_2(h)=\frac{1}{6}d^3f(\theta h;h)=\frac{1}{6}\bigl(f_{xxx}h_1^3+3f_{xxy}h_1^2h_2+3f_{xyy}h_1h_2^2+f_{yyy}h_2^3\bigr)(\theta h).
> $$
>
> 注意合并同类项时 $h_1^2h_2$ 与 $h_1h_2^2$ 各有 $3$ 个排列（不能漏乘系数 $3$），且上确界必须取在整个 $S$ 上，不能只看原点的值。算出四个三阶偏导并在 $S$ 上用 $e^x\le e^{0.1}$、$\lvert\ln(1+y)\rvert\le-\ln 0.9$、$\frac{1}{1+y}\le\frac{1}{0.9}$ 定界：
>
> $$
> \begin{aligned}
> M_0&=\sup_S\lvert f_{xxx}\rvert=\sup_S\lvert e^x\ln(1+y)\rvert = -e^{0.1}\ln 0.9,\\
> M_1&=\sup_S\lvert f_{xxy}\rvert=\frac{e^{0.1}}{0.9},\qquad M_2=\sup_S\lvert f_{xyy}\rvert=\frac{e^{0.1}}{0.81},\qquad M_3=\sup_S\lvert f_{yyy}\rvert=\frac{2e^{0.1}}{0.729}.
> \end{aligned}
> $$
>
> 代入 $\lvert h_1\rvert,\lvert h_2\rvert\le 0.1$，由 $M_0+3M_1+3M_2+M_3=e^{0.1}\!\left(-\ln 0.9+\frac{3}{0.9}+\frac{3}{0.81}+\frac{2}{0.729}\right)\approx 10.925589\le 10.9256$，得
>
> $$
> \lvert f(h)-T_2(h)\rvert \le \frac{10^{-3}}{6}(M_0+3M_1+3M_2+M_3) \le \frac{10^{-3}}{6}\times 10.9256 \le 1.821\times 10^{-3}.
> $$

---

## 5 本篇脉络与自测

![[analyse-order2-hierarchy.svg|800]]

上面那张图汇总了本篇二阶微分的条件、结论与反例：实线箭头表示推出，红色虚线表示推不出并附对应反例；记住图里的核心结构，就能在边界例题里迅速定位该用哪条定理、缺了哪条前提。

本篇建立的三样工具将在 [[11-03-多元函数极值与曲面切平面|11-03：极值与切平面]] 立刻派上用场：Peano 二阶展开（[[#4.2 Lagrange 余项与 Peano 余项|§4.2]]）、Hessian 矩阵（[[#^prop-2-4|命题 2.4]]），以及 Schwarz 定理（[[#^th-11-3-10|Th 11.3.10]]），它在 $f$ 是 $C^2$ 函数（二阶偏导连续）时保证混合偏导可交换，从而使 Hessian 矩阵实对称。

设实值函数 $f$ 在临界点 $x$ 附近属于 $C^2$，则 $f(x+h)-f(x)=\frac{1}{2}d^2f(x;h)+o(\lVert h\rVert^2)$，极值类型先看对称矩阵 $H_f$：正定是严格极小，负定是严格极大，不定则不是极值（当 $H_f$ 只是半定时，二阶项还判不了，要直接分析增量，或在可行时看更高阶项）；这正好回答了开篇的碗底 $x^2+y^2$（$H_f$ 正定）与马鞍 $x^2-y^2$（$H_f$ 不定）为何一阶微分相同却凹凸不同。

> [!example] ✍️ 自测（判断题，先自己作答再展开答案）
> 1. 若 $f:\mathbb{R}^2\to\mathbb{R}$ 在原点处二阶 Fréchet 可微（$D^2f(0,0)$ 存在），则混合偏导 $\partial_y(\partial_x f)$ 在原点一定连续。
> 2. 设 $G\subset\mathbb{R}^2$ 为开集且 $f\in C^2(G)$；只要 $x,x+h\in G$，就一定存在 $\theta\in\,]0,1[$ 使 $f(x+h)=f(x)+Df(x)h+\frac{1}{2}d^2f(x+\theta h;h)$。
> 3. 设 $f\in C^1(\mathbb{R}^2)$，四个二阶偏导在原点都存在且 $\partial_x\partial_y f(0,0)=\partial_y\partial_x f(0,0)$，同时沿每条直线 $\varphi_h(t)=f(th)$ 在 $t=0$ 都有二阶导数 $\varphi_h''(0)$，则 $D^2f(0,0)$ 一定存在。

> [!success]- 答案
> 1. **错。** 反例见 [[#^prop-3-2|命题 3.2]]：$f(x,y)=g(x+y)$，其中 $g(s)=s^4\sin\frac{1}{s}$（$s\ne 0$），$g(0)=0$。直接按定义估计可得 $D^2f(0,0)=0$ 存在，但 $\partial_y(\partial_x f)(x,y)=g''(x+y)$ 含 $-\sin\frac{1}{x+y}$ 在原点振荡不连续。
> 2. **错。** 缺少线段 $[x,x+h]\subset G$ 的条件。反例见 [[#^ce-4-1|§4.1 反例]]与 [[#4.2 Lagrange 余项与 Peano 余项|§4.2]] 的讨论：$G=\mathbb{R}^2\setminus\{(0,0)\}$，$f(x,y)=\frac{1}{x^2+y^2}$，$x=(-1,0)$，$h=(2,0)$。沿线 $\varphi(t)=(1-2t)^{-2}$，左端 $f(x+h)-f(x)-Df(x)h=-4<0$，而对一切使 $x+\theta h\in G$ 的 $\theta\ne\frac{1}{2}$，右端 $\frac{1}{2}\varphi''(\theta)=\frac{12}{(1-2\theta)^4}>0$，左右异号，故不存在这样的 $\theta$。
> 3. **错。** 反例是 [[#2.3 沿直线计算 D²f：以 x²y 为例|§2.3]] 的 $f(x,y)=\dfrac{x^2y^2}{x^2+y^2}$（$f(0,0)=0$）：$f\in C^1(\mathbb{R}^2)$，原点处四个二阶偏导全为 $0$ 且相等，沿每条直线 $\varphi_h(t)=t^2 f(h)$ 都有 $\varphi_h''(0)=2f(h)$。若 $D^2f(0,0)$ 存在，则分量 $\partial_x f$ 必须在原点可微；又因 $\partial_x f(0,0)=0$ 且 $\partial_{xx}f(0,0)=\partial_{yx}f(0,0)=0$，它的线性主部只能为 $0$，从而应有 $\partial_x f(h)=o(\lVert h\rVert)$。但沿对角线 $\partial_x f(t,t)=\frac{t}{2}$ 不是 $o(\lvert t\rvert)$，矛盾，说明 $\partial_x f$ 在原点不可微，故 $D^2f(0,0)$ 不存在。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
