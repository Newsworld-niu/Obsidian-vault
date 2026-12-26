---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[数学分析（多元）]]"
order: 1201
chapter: "Chapitre 12 (1/4)"
topics:
  - "[[Multivariable Calculus]]"
  - "[[Integral Calculus]]"
status: learning
created: 2026-12-13
updated: 2026-12-25
last_reviewed:
---

# 12-01 多元 Riemann 积分与 Lebesgue 可积判据

> [!info] 本篇定位
> - **系列导航**：[[11-05-局部逆映射定理与微分同胚|← 11-05：局部逆映射定理]] ｜ **12-01（本文）** ｜ [[12-02-可求积集与Jordan测度及积分性质|12-02：可求积集与 Jordan 测度 →]]
> - **课程页**：[[数学分析（多元）]]
> - **前置**：[[11-01-多元函数的微分与基本性质#1.2 Landau 记号、滤子基与算子范数|11-01 §1.2 滤子基]]、[[11-03-多元函数极值与曲面切平面|11-03]]（Weierstrass 最值定理）、[[11-04-隐函数定理-二元与多元及证明|11-04]]（实数完备性）、[[PD-03-可数集与无穷基数理论|PD-03]]（可数集）、[[PD-07-常用离散分布族与可和族级数理论|PD-07]]（非负级数重排）

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. $n$ 维闭区间上连续函数的图像为什么是零测集？ → [[#3.3 连续函数的图像是零测集]]
> 2. 写出 Riemann 可积的 Lebesgue 判据的全部前提和结论。 → [[#4.2 Lebesgue 可积判据]]
> 3. 点振幅 $\ge\eta$ 的点集 $D_\eta$ 为什么是紧集？ → [[#4.3 点振幅与层集紧性]]

---

从这一篇起进入多元积分学（涵盖重积分、可求积集、Fubini 定理与变量替换）。先看三个在平面闭正方形上立刻就能写出的有界函数：
- 正方形 $[-1,1]^2$ 内单位圆盘的指示函数：圆盘里取 $1$，圆盘外取 $0$。它的不连续点集是整条单位圆周，有不可数多个点。
- 正方形 $[0,1]^2$ 上的二维 Thomae（托马）函数 $f(x,y)=T(x)$：当 $x=p/q\in\,]0,1[$ 为既约分数时取 $1/q$（本文沿用前几篇的法式开区间记号 $]a,b[$，以免与二维点坐标 $(a,b)$ 混淆），约定 $T(0)=T(1)=1$，当 $x$ 无理时取 $0$。它在每一条横坐标为有理数的竖线上都不连续，间断点在正方形里处处稠密且不可数。
- 正方形 $[0,1]^2$ 上的二维 Dirichlet（狄利克雷）函数：两坐标都是有理数时取 $1$，其余取 $0$。它在每一点都不连续。

一元微积分里常用的「有界且只有有限个间断点就可积」，一到二维连单位圆盘都应付不了。要精确回答哪些有界函数在闭盒上 Riemann 可积，需要一把量度「不连续点有多小」的尺子——**Lebesgue 零测集**，以及用它刻画可积性的核心定理 **[[#^th-12-1-13|Th 12.1.13]]**。

---

## 1 闭盒、体积与分割

推广一元闭区间 $[a,b]$ 上的定积分，第一步是在 $\mathbb{R}^n$ 中选一块边平行于坐标轴的「标准砖块」作为积分区域。全文沿用 11-01 的记号约定：欧氏范数记作 $\lVert\cdot\rVert$，以 $x$ 为心、$r>0$ 为半径的开球记作 $B(x,r):=\{y\in\mathbb{R}^n:\lVert y-x\rVert<r\}$，实数绝对值与盒子体积记作 $\lvert\cdot\rvert$。

### 1.1 闭盒与体积

把每个坐标各自卡在闭区间 $[a_i,b_i]$ 里，就得到 $n$ 维闭盒，体积是各边长的乘积。定义允许 $a_i=b_i$：哪怕只有一条边长度为 $0$，盒子就压扁成低维薄片、线段或单点，它在 $\mathbb{R}^n$ 中的 $n$ 维体积立刻归零。

> [!note] 📘 Déf 12.1.1（闭 $n$ 维区间与体积，*intervalle de dimension $n$* / *pavé fermé*）
> 设 $a=(a_1,\dots,a_n),\ b=(b_1,\dots,b_n)\in\mathbb{R}^n$。若对一切 $i=1,\dots,n$ 均有 $a_i\le b_i$，记作 $a\le b$，并定义 **$n$ 维闭区间**（或**闭盒**）为
>
> $$
> I_{a,b}:=\{x\in\mathbb{R}^n:a\le x\le b\}=\prod_{i=1}^n[a_i,b_i].
> $$
>
> 定义 $I_{a,b}$ 的**体积**（*volume*，亦称 **Lebesgue 测度** *mesure de Lebesgue*，本篇现阶段仅定义在盒子上）为
>
> $$
> \mu(I_{a,b})=\lvert I_{a,b}\rvert:=\prod_{i=1}^n(b_i-a_i).
> $$

^def-12-1-1

当对所有 $i$ 都严格满足 $a_i<b_i$（记作 $a<b$）时，称 $I_{a,b}$ 为**非退化**闭盒，此时 $\lvert I_{a,b}\rvert>0$，并称其拓扑内部 $\mathring{I}_{a,b}:=\prod_{i=1}^n\,]a_i,b_i[$ 为**开盒**（或**开 $n$ 维区间**），体积同样记作 $\lvert\mathring{I}_{a,b}\rvert:=\lvert I_{a,b}\rvert$；只要有某一维 $a_i=b_i$，就称 $I_{a,b}$ 为**退化**闭盒，此时 $\lvert I_{a,b}\rvert=0$。例如二维里的线段 $[0,1]\times\{0\}$ 虽然含不可数个点，二维体积仍为 $(1-0)(0-0)=0$。

做分割和覆盖估计，依赖体积的四条基本账理：按比例缩放 $\lambda$ 倍时体积乘 $\lambda^n$；把盒子不重叠地切成几块时体积之和不变；用一堆可能重叠的盒子盖住大盒时总体积不会变小；更一般地，用有限个开或闭盒子盖住零散拼起来的内部不交闭盒族时，总体积同样不会变小。

注意相邻闭盒一定会共享边界墙面，不可能真的「交集为空」，所以可加性的准确条件应是**内部两两不相交**；要是把「内部不交」也去掉、允许正体积重叠，体积就会算重（例如 $[0,1]=[0,\frac34]\cup[\frac14,1]$，两段长度和为 $\frac32\ne 1$）。

> [!info] 📐 Lemme 12.1.1-bis（体积的齐次性、可加性与次可加性）
> 设 $I,I_1,\dots,I_m$ 为 $\mathbb{R}^n$ 中的闭盒。
> - **a) 齐次性**（*homogénéité*）：对任意 $\lambda\ge 0$，有 $\lvert\lambda I_{a,b}\rvert=\lvert I_{\lambda a,\lambda b}\rvert=\lambda^n\lvert I_{a,b}\rvert$。
> - **b) 可加性**（*additivité*）：若 $I=\bigcup_{i=1}^m I_i$，且各块内部两两不相交（$\operatorname{int}_{\mathbb{R}^n}(I_i)\cap\operatorname{int}_{\mathbb{R}^n}(I_j)=\varnothing,\ i\ne j$），则 $\lvert I\rvert=\sum_{i=1}^m\lvert I_i\rvert$。
> - **c) 次可加性**（*sous-additivité*）：若 $I\subset\bigcup_{i=1}^m I_i$（允许重叠），则 $\lvert I\rvert\le\sum_{i=1}^m\lvert I_i\rvert$。
> - **c′) 有限覆盖比较**：若 $\{I_i\}_{i=1}^m$ 是内部两两不相交的闭盒族，$\{J_j\}_{j\in F}$ 是有限个开或闭 $n$ 维区间族（允许重叠），且 $\bigcup_{i=1}^m I_i\subset\bigcup_{j\in F} J_j$，则
>
> $$
> \sum_{i=1}^m\lvert I_i\rvert\le\sum_{j\in F}\lvert J_j\rvert.
> $$

^lem-12-1-1-bis

这四条的证明思路很统一：齐次性分 $\lambda>0$ 与 $\lambda=0$ 提出公因子；后三条只要把所有盒子的边墙向空间延长，切出一张统一的公共网格，再按网格基本开胞腔做双重计数即可（边界墙面和退化盒不含任何开胞腔，自动不产生干扰）。

> [!note]- 折叠证明：Lemme 12.1.1-bis（齐次性与公共网格双重计数）
> **齐次性**：$\lambda>0$ 时，$y\in\lambda I_{a,b}\iff y/\lambda\in I_{a,b}\iff \lambda a_i\le y_i\le\lambda b_i\ (\forall i)\iff y\in I_{\lambda a,\lambda b}$；$\lambda=0$ 时因 $I_{a,b}$ 非空，有 $0\cdot I_{a,b}=\{0\}=I_{0,0}$，两边体积皆为 $0=0^n\lvert I_{a,b}\rvert$。对一切 $\lambda\ge 0$ 均有
>
> $$
> \lvert\lambda I_{a,b}\rvert=\prod_{i=1}^n(\lambda b_i-\lambda a_i)=\lambda^n\prod_{i=1}^n(b_i-a_i)=\lambda^n\lvert I_{a,b}\rvert.
> $$
>
> **有限覆盖比较（同时推出可加性与次可加性）**：设内部两两不交的闭盒族 $\{I_i\}_{i=1}^m$ 满足 $\bigcup_{i=1}^m I_i\subset\bigcup_{j\in F}J_j$，其中每个 $J_j$ 为开或闭 $n$ 维区间。若某 $J_j$ 为开盒，将其替换为闭包 $\overline{J_j}$ 不改变体积且保持包含关系，故不妨设所有 $J_j$ 均为闭盒。对每个坐标方向 $r\in\{1,\dots,n\}$，收集所有 $I_i$ 与 $J_j$ 在第 $r$ 维的端点，去重升序排列为 $t_{r,0}<t_{r,1}<\cdots<t_{r,L_r}$（若某维只有一个点，所有盒子均退化，两边体积皆为 $0$）。定义两两不相交的网格开胞腔
>
> $$
> C_\alpha:=\prod_{r=1}^n\,]t_{r,\alpha_r-1},\,t_{r,\alpha_r}[\qquad\bigl(\alpha=(\alpha_1,\dots,\alpha_n),\;1\le\alpha_r\le L_r\bigr).
> $$
>
> 对任一参与构造的闭盒 $K=\prod_{r=1}^n[c_r,d_r]$（$c_r\le d_r$）：若 $K$ 退化，它不含任何 $C_\alpha$ 且 $\lvert K\rvert=0$；若 $K$ 非退化，设 $c_r=t_{r,p_r}<t_{r,q_r}=d_r$，因开胞腔内部不含网格节点，对任一 $C_\alpha$ 要么全维度满足 $p_r<\alpha_r\le q_r$（此时 $C_\alpha\subset\operatorname{int}K\subset K$），要么 $C_\alpha\cap K=\varnothing$。由乘法分配律得
>
> $$
> \lvert K\rvert=\prod_{r=1}^n\left(\sum_{\alpha_r=p_r+1}^{q_r}(t_{r,\alpha_r}-t_{r,\alpha_r-1})\right)=\sum_{C_\alpha\subset K}\lvert C_\alpha\rvert.\tag{*}
> $$
>
> 对每个开胞腔 $C_\alpha$，记 $N_{\text{左}}(\alpha)$ 为包含 $C_\alpha$ 的 $I_i$ 个数，$N_{\text{右}}(\alpha)$ 为包含 $C_\alpha$ 的 $J_j$ 个数。因 $\{I_i\}$ 内部两两不交，有 $N_{\text{左}}(\alpha)\in\{0,1\}$。若 $N_{\text{左}}(\alpha)=1$，任取 $x\in C_\alpha\subset\bigcup_{j\in F}J_j$，则 $x$ 落进某 $J_j$；因为 $x$ 的各坐标严格位于网格节点之间而 $J_j$ 的端点皆为网格节点，$J_j$ 必非退化且完整包含 $C_\alpha$，故 $N_{\text{右}}(\alpha)\ge 1$。因此恒有 $N_{\text{左}}(\alpha)\le N_{\text{右}}(\alpha)$。对 $(*)$ 求和并交换有限求和顺序：
>
> $$
> \sum_{i=1}^m\lvert I_i\rvert=\sum_\alpha N_{\text{左}}(\alpha)\lvert C_\alpha\rvert\le\sum_\alpha N_{\text{右}}(\alpha)\lvert C_\alpha\rvert=\sum_{j\in F}\lvert J_j\rvert.
> $$
>
> 左端取单个闭盒 $I$ 即得次可加性；在可加性条件 $I=\bigcup_{i=1}^m I_i$ 下，把有限覆盖比较的右端取作单盒 $\{I\}$ 得 $\sum_{i=1}^m\lvert I_i\rvert\le\lvert I\rvert$，与次可加性 $\lvert I\rvert\le\sum_{i=1}^m\lvert I_i\rvert$ 联立即得等号。$\blacksquare$

### 1.2 分割、标记与步长基

要在闭盒 $I$ 上算积分，需先把它切成有限块内部不交的小闭盒，再在每块里选一个取样点，并用所有小块里最大的欧氏直径来衡量切得够不够细。

> [!note] 📘 Déf 12.1.2（分割、标记与步长，*partition* / *marquage* / *pas*）
> 设 $I=I_{a,b}\subset\mathbb{R}^n$ 为闭盒。
> 1. **网格分割与一般分割**：若对每个坐标 $i=1,\dots,n$，$P_i$ 是 $[a_i,b_i]$ 的一维分割（此处将一维分割视为分点切出的有限闭子区间族），则乘积族 $P:=\prod_{i=1}^n P_i=\bigl\{\prod_{i=1}^n J_i:J_i\in P_i\bigr\}=:\{I_1,\dots,I_k\}$ 构成 $I_{a,b}$ 的一个**网格分割**。更一般地，若有限闭盒族 $P=\{I_1,\dots,I_k\}$ 满足 $\bigcup_{i=1}^k I_i=I$ 且各块内部两两不相交，称 $P$ 为 $I$ 的一个**分割**。
> 2. **标记与带点分割**：在每个子块 $I_i$ 中任选一点 $\xi_i\in I_i$，称有序族 $\xi=(\xi_1,\dots,\xi_k)$ 为 $P$ 的一个**标记**（允许相邻块在公共边界取同一点而不去重），偶对 $(P,\xi)$ 称为 $I$ 的**带点分割**（*partition pointée*）。
> 3. **步长（细度）**：定义分割 $P$ 的**步长**为最大欧氏直径
>
> $$
> \lambda(P):=\max_{1\le i\le k}\operatorname{diam}(I_i),\qquad \operatorname{diam}(I_i):=\sup_{x,y\in I_i}\lVert x-y\rVert.
> $$

^def-12-1-2

对闭盒 $\prod_{r=1}^n[c_r,d_r]$，欧氏直径就是体对角线长 $\sqrt{\sum_{r=1}^n(d_r-c_r)^2}$；例如 $[0,1]^n$ 的每边 $N$ 等分均匀网格步长为 $\frac{\sqrt n}{N}$。

注意「子块个数 $k\to\infty$」绝不代表「步长 $\lambda(P)\to 0$」。在 $[0,1]^2$ 上保留右半块 $[\frac12,1]\times[0,1]$ 不动，只把左半块均匀切成 $m\times m$ 块，总块数 $m^2+1\to\infty$，但右半块直径始终是 $\frac{\sqrt 5}{2}$，步长降不下来。

按一般分割的定义，分割 $P$ 里允许混进体积为 $0$ 的退化子块（比如往 $[0,1]$ 的分割里塞一个单点块 $\{\frac12\}$）。在非退化闭盒上做加细归组或切面切割时，随时可以把这些退化子块安全扔掉而不改变任何积分和：

> [!info] 📐 引理（非退化闭盒上的退化子块消去）
> 设 $I\subset\mathbb{R}^n$ 为非退化闭盒（$\lvert I\rvert>0$），$P=\{I_1,\dots,I_k\}$ 为 $I$ 的分割，记 $P^+:=\{I_i\in P:\lvert I_i\rvert>0\}$。则：
> 1. $P^+$ 仍是 $I$ 的分割（$\bigcup_{K\in P^+}K=I$）且 $\lambda(P^+)\le\lambda(P)$；
> 2. 任意退化块体积为 $0$，因此在下文一切按子块体积 $\lvert I_i\rvert$ 加权的积分和中贡献恒为 $0$；
> 3. 若分割 $P'$ **加细** $P$（即 $P'$ 的每块都含于 $P$ 的某块之中），则每个 $K'\in(P')^+$ 落入唯一的 $K\in P^+$，且每个 $K\in P^+$ 恰好是含于其内的全部 $K'\in(P')^+$ 的内部不交并。

^lem-drop-deg

> [!note]- 折叠证明：退化子块消去引理
> 1. 记 $U:=I\setminus\bigcup_{K\in P^+}K$，它是 $I$ 的相对开集。若 $U\ne\varnothing$，取 $x\in U$ 及足够小的 $r>0$ 使 $B(x,r)\cap I\subset U$。因 $I$ 非退化，$B(x,r)\cap I$ 内必含一个非退化闭盒 $B_0$（$\lvert B_0\rvert>0$）。又 $B_0\subset U\subset\bigcup_{\lvert I_i\rvert=0}I_i$，由 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]]（体积次可加性）得 $0<\lvert B_0\rvert\le 0$，矛盾。故 $U=\varnothing$，删块显然不增最大直径。
> 2. 退化子块体积均为 $0$，在各类按子块体积加权的求和中贡献皆为 $0$。
> 3. 对任一 $K'\in(P')^+$，它含于某块 $K\in P$；因 $\operatorname{int}K'\ne\varnothing$ 且 $\operatorname{int}K'\subset\operatorname{int}K$，必有 $K\in P^+$，由 $P^+$ 内部两两不交知该父块唯一。固定 $K\in P^+$，任取 $x\in\operatorname{int}K$，由第 1 条存在 $K'\in(P')^+$ 含 $x$，设其唯一父块为 $L\in P^+$。若 $L\ne K$，因 $x\in K'\subset L=\overline{\operatorname{int}L}$（非退化闭盒等于其开内部的闭包），而 $\operatorname{int}K$ 是 $x$ 的开邻域，故必有 $\operatorname{int}L\cap\operatorname{int}K\ne\varnothing$，与 $P^+$ 内部两两不交矛盾。因此 $L=K$，从而 $\operatorname{int}K\subset\bigcup_{K'\in(P')^+,\,K'\subset K}K'\subset K$；中间是有限个闭盒之并故为闭集，两边取闭包并由 $\overline{\operatorname{int}K}=K$ 即得 $K$ 等于所属子块之并。$\blacksquare$

把「步长趋于 $0$」写成严格极限，还有一个小坎：同一个步长下对应着无穷多种分割和标记，Riemann 和不是步长的单值函数。借 [[11-01-多元函数的微分与基本性质#1.2 Landau 记号、滤子基与算子范数|11-01 §1.2]] 的滤子基，把所有步长 $<\delta$ 的带点分割打包成集合 $B_\delta$，就能严格定义沿步长趋于 $0$ 的极限。

> [!info] 📐 Prop 12.1.3（步长基，*base*）
> 设 $I=I_{a,b}\subset\mathbb{R}^n$ 为闭盒，记 $\mathcal{P}$ 为 $I$ 的全体带点分割 $(P,\xi)$ 之集。对每个 $\delta>0$，令
>
> $$
> B_\delta:=\{(P,\xi)\in\mathcal{P}:\lambda(P)<\delta\}.
> $$
>
> 则集合族 $\mathcal{B}:=\{B_\delta:\delta>0\}$ 是 $\mathcal{P}$ 上的一个滤子基。

^prop-12-1-3

**证明.** 按滤子基定义核对两条即可。非空性：对给定 $\delta>0$，取正整数 $m>\lVert b-a\rVert/\delta$，将 $I_{a,b}$ 的每条边 $m$ 等分得均匀网格 $P_m$，每块直径为 $\lVert b-a\rVert/m<\delta$（$a=b$ 时直径为 $0<\delta$），任选标记 $\xi$ 即得 $(P_m,\xi)\in B_\delta$。交封闭性：对任意 $\delta_1,\delta_2>0$，令 $\delta_3:=\min(\delta_1,\delta_2)>0$，则 $B_{\delta_1}\cap B_{\delta_2}=B_{\delta_3}\in\mathcal{B}$。$\blacksquare$

---

## 2 Riemann 和、可积性与有界性

有了带点分割与步长基，就可以把一元定积分的「采样高度乘底面积再求和」搬到任意维数 $\mathbb{R}^n$。

### 2.1 Riemann 和与可积性

> [!note] 📘 Déf 12.1.4（Riemann 和与 Riemann 可积，*somme de Riemann* / *Riemann-intégrable*）
> 设 $I=I_{a,b}\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$，$(P,\xi)$ 为 $I$ 的带点分割（$P=\{I_1,\dots,I_k\}$、$\xi=(\xi_1,\dots,\xi_k)$）。定义对应的 **Riemann 和**为
>
> $$
> \sigma(f;P,\xi):=\sum_{i=1}^k f(\xi_i)\cdot\lvert I_i\rvert.
> $$
>
> 若沿步长基 $\mathcal{B}$ 的极限 $\lim_{\lambda(P)\to 0}\sigma(f;P,\xi)$ 存在（为有限实数 $L$），即
>
> $$
> \forall\varepsilon>0,\quad \exists\delta>0,\quad \forall(P,\xi)\in\mathcal{P},\qquad \lambda(P)<\delta\implies \lvert\sigma(f;P,\xi)-L\rvert<\varepsilon,
> $$
>
> 则称 $f$ 在 $I$ 上 **Riemann 可积**，记 $L$ 为 $f$ 在 $I$ 上的**积分**（*intégrale*）：
>
> $$
> \int_I f(x)\,dx=\int_I f(x_1,\dots,x_n)\,dx_1\cdots dx_n=\int\cdots\int_I f(x_1,\dots,x_n)\,dx_1\cdots dx_n:=\lim_{\lambda(P)\to 0}\sigma(f;P,\xi).
> $$
>
> 记 $I$ 上全体实值 Riemann 可积函数之集为 $R(I)$。

^def-12-1-4

留意量词顺序：$\delta$ 必须在 $(P,\xi)$ 之前选定，只依赖 $\varepsilon$，不能随分割形状或标记挑法变动。

先用定义看一正一反两个最基础的例子：
- **常函数与线性性**：若 $f\equiv c$，对任意带点分割 $(P,\xi)$，由 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]]（内部不交体积可加性）得 $\sigma(c;P,\xi)=c\sum_{i=1}^k\lvert I_i\rvert=c\lvert I\rvert$，恒等于常数，故 $c\in R(I)$ 且 $\int_I c\,dx=c\lvert I\rvert$。同理，由 $\sigma(\alpha f+\beta g;P,\xi)=\alpha\sigma(f;P,\xi)+\beta\sigma(g;P,\xi)$ 与极限线性性，若 $f,g\in R(I)$，则任意线性组合 $\alpha f+\beta g\in R(I)$，且 $\int_I(\alpha f+\beta g)=\alpha\int_I f+\beta\int_I g$。
- **开篇的二维 Dirichlet 函数不可积**：在 $I=[0,1]^2$ 上取 $f=\mathbf{1}_{\mathbb{Q}^2\cap I}$。对任意分割 $P=\{I_1,\dots,I_k\}$，每个非退化小块里既能挑两坐标全有理的标记 $\xi'_i$（值为 $1$），也能挑含无理坐标的标记 $\xi''_i$（值为 $0$）；退化块体积为 $0$ 不贡献。于是 $\sigma(f;P,\xi')=1$ 而 $\sigma(f;P,\xi'')=0$，无论步长 $\delta$ 多小，两组和总差 $1$，不可能靠近同一个 $L$，故 $f\notin R(I)$。

### 2.2 可积必有界

在非退化闭盒上，函数要能 Riemann 可积，第一道硬门槛是**有界**。直观上，如果函数无界，随便挑一个步长够细的正体积网格，总有一小块上函数值的绝对值可以任意大；固定其余块的标记、只动这一块的标记，就会把整张 Riemann 和顶穿任何有限极限的邻域。

但这一招依赖小块体积严格大于 $0$，因此定理必须显式要求闭盒非退化。

> [!info] 📐 Prop 12.1.5（可积必有界）
> 设 $I=I_{a,b}\subset\mathbb{R}^n$ 为**非退化**闭盒（即 $a<b$，等价于 $\lvert I\rvert>0$）。若 $f\in R(I)$，则 $f$ 在 $I$ 上有界。
>
> *退化情形补充*：当 $\lvert I\rvert=0$ 时，对任意实值函数 $f:I\to\mathbb{R}$（无论是否有界），一切 Riemann 和恒为 $0$，按定义形式上恒有 $f\in R(I)$ 且 $\int_I f=0$。

^prop-12-1-5

证明的关键一步很直接：在 [[#^def-12-1-4|Déf 12.1.4]] 中取 $\varepsilon=1$ 拿到 $\delta>0$，固定一个步长 $<\delta$ 且每块体积都严格为正的均匀网格 $P$ 与基准标记 $\xi^0$；对 $I$ 中任意点 $x$，把它替换进所在块的标记里，其余 $k-1$ 项在两次求和相减时精确抵消，立得 $\lvert f(x)-f(\xi^0_{i_0})\rvert\cdot\lvert I_{i_0}\rvert<2$，除以正体积 $\lvert I_{i_0}\rvert$ 便给出全局上界。

> [!note]- 折叠证明：Prop 12.1.5（固定正体积细网格 + 单块替换消项）
> 设 $f\in R(I)$，$L:=\int_I f(x)\,dx$。取 $\varepsilon=1$，存在 $\delta>0$ 使一切步长 $\lambda(P)<\delta$ 的带点分割满足 $\lvert\sigma(f;P,\xi)-L\rvert<1$。
>
> 取正整数 $m>\lVert b-a\rVert/\delta$，将 $I=I_{a,b}$ 每边 $m$ 等分得均匀网格 $P=\{I_1,\dots,I_k\}$（$k=m^n$）。则 $\lambda(P)=\lVert b-a\rVert/m<\delta$，且因 $a<b$，每块体积 $\lvert I_i\rvert=\lvert I\rvert/m^n>0$。
>
> 为 $P$ 固定一组基准标记 $\xi^0=(\xi_1^0,\dots,\xi_k^0)$。任取 $x\in I$，必存在 $i_0$ 使 $x\in I_{i_0}$。造新标记 $\xi'$：仅把第 $i_0$ 块标记改为 $x$，其余与 $\xi^0$ 相同。因为 $(P,\xi^0),(P,\xi')$ 步长均小于 $\delta$，有
>
> $$
> \lvert f(x)-f(\xi_{i_0}^0)\rvert\cdot\lvert I_{i_0}\rvert=\lvert\sigma(f;P,\xi')-\sigma(f;P,\xi^0)\rvert\le\lvert\sigma(f;P,\xi')-L\rvert+\lvert\sigma(f;P,\xi^0)-L\rvert<2.
> $$
>
> 除以正数 $\lvert I_{i_0}\rvert$ 并用三角不等式得
>
> $$
> \lvert f(x)\rvert\le\lvert f(\xi_{i_0}^0)\rvert+\frac{2}{\lvert I_{i_0}\rvert}\le\max_{1\le i\le k}\left(\lvert f(\xi_i^0)\rvert+\frac{2}{\lvert I_i\rvert}\right)=:M.
> $$
>
> 右端只依赖固定的 $P$ 和 $\xi^0$，不依赖 $x$，故 $f$ 在 $I$ 上有界。$\blacksquare$

> [!danger] ✗ 反例：去掉非退化前提，无界函数的所有 Riemann 和也可以恒为 0
> 在 $\mathbb{R}^2$ 中取退化闭盒 $I=[0,1]\times\{0\}$，定义 $f(t,0)=1/t$（$0<t\le 1$）、$f(0,0)=0$。显然 $f$ 无界，但 $I$ 的任何子块都是线段 $[c_i,d_i]\times\{0\}$，二维体积恒为 $0$，于是所有 Riemann 和恒等于 $0$，形式上满足 $f\in R(I)$。

实用上，[[#^prop-12-1-5|Prop 12.1.5]] 的逆否命题是判可积的第一道安检：在非退化闭盒 $[0,1]^2$ 上，像 $\frac{1}{x+y}$ 或 $\ln(x^2+y^2)$（原点补 $0$）这样的函数虽然只在原点有奇点，但沿 $(\frac1m,0)$ 无界，直接判为不属于 $R([0,1]^2)$。

---

## 3 Lebesgue 零测集

通过了有界性安检，有界函数仍可能像 Dirichlet 函数那样不可积，也可能像单位圆盘指示函数那样虽然有不可数个间断点却依然可积。区分两者的尺子，就是看一个点集能否被总体积任意小的至多可数个盒子盖住。

### 3.1 Lebesgue 零测集

> [!note] 📘 Déf 12.1.6（Lebesgue 零测集，*ensemble de mesure de Lebesgue nulle*）
> 称子集 $E\subset\mathbb{R}^n$ 为 **Lebesgue 零测集**（简记为 $\operatorname{Leb}(E)=0$），如果对任意 $\varepsilon>0$，存在有限或可数（至多可数）个闭盒 $\{I_i\}$，使得
>
> $$
> E\subset\bigcup_i I_i\qquad\text{且}\qquad\sum_i\lvert I_i\rvert<\varepsilon.
> $$

^def-12-1-6

这里 $\operatorname{Leb}(E)=0$ 只是满足上述覆盖条件的简写，本篇尚未建立一般可测集的 Lebesgue 测度论。

千万不要把「零测」误解成「点很少、很稀疏」。因为定义允许动用**可数无穷多块**盒子，按等比级数分配预算就能盖住在 $[0,1]$ 中处处稠密的有理数集。

> [!example] 🧪 例题：有限集与 $\mathbb{Q}\cap[0,1]$ 都是 Lebesgue 零测集
> 1. **有限集** $E=\{x_1,\dots,x_m\}\subset\mathbb{R}^n$：用退化闭盒 $I_j=[x_j,x_j]$ 各自覆盖，体积全为 $0$，总体积 $0<\varepsilon$，故零测。
> 2. **有理数集 $\mathbb{Q}\cap[0,1]\subset\mathbb{R}$**：由 [[PD-03-可数集与无穷基数理论|PD-03]]（可数集），将 $\mathbb{Q}\cap[0,1]$ 排成一列 $\{q_1,q_2,\dots\}$。给定 $\varepsilon>0$，对每个 $j\ge 1$ 取闭区间 $I_j=\bigl[q_j-\frac{\varepsilon}{2^{j+2}},\,q_j+\frac{\varepsilon}{2^{j+2}}\bigr]$，长度为 $\frac{\varepsilon}{2^{j+1}}$。于是 $\mathbb{Q}\cap[0,1]\subset\bigcup_{j=1}^\infty I_j$，且总长度
>
> $$
> \sum_{j=1}^\infty\lvert I_j\rvert=\sum_{j=1}^\infty\frac{\varepsilon}{2^{j+1}}=\frac{\varepsilon}{2}<\varepsilon.
> $$
>
> 故 $\operatorname{Leb}(\mathbb{Q}\cap[0,1])=0$。

^ex-3-1-1

零测集甚至不必可数。以一维的 Cantor 三分集 $K=\bigcap_{m=0}^\infty K_m$ 为例：每次把留下的闭区间挖去中间开三分之一，第 $m$ 层 $K_m$ 由 $2^m$ 个长为 $3^{-m}$ 的闭区间组成，总长 $(\frac23)^m\to 0$，所以 $K$ 是零测集，但由三进制展开（[[PD-03-可数集与无穷基数理论|PD-03]]）知 $K$ 与 $[0,1]$ 等势，不可数。在 $\mathbb{R}^2$ 里，一条线段 $[0,1]\times\{0\}$ 同样不可数却显然零测。

紧接着我们会把零测集覆盖里的闭盒换成开盒，先回顾一下 [[#1.1 闭盒与体积|§1.1]] 引入的开 $n$ 维区间记号，特别强调严格的 $a<b$ 前提：

> [!note] 📘 Rq 12.1.8（开 $n$ 维区间，*intervalle ouvert de dimension $n$*）
> 当 $a<b$（即对一切 $1\le i\le n$ 有 $a_i<b_i$）时，定义**开 $n$ 维区间**（**开盒**）为
>
> $$
> \mathring{I}:=\{x\in\mathbb{R}^n:a<x<b\}=\prod_{i=1}^n\,]a_i,b_i[,
> $$
>
> 它是闭盒 $I_{a,b}$ 在 $\mathbb{R}^n$ 中的拓扑内部，其体积定义为 $\lvert\mathring{I}\rvert:=\prod_{i=1}^n(b_i-a_i)=\lvert I_{a,b}\rvert$。

^rq-12-1-8

若漏掉 $a<b$ 的严格不等号（例如二维退化线段 $a=(0,0),b=(1,0)$），条件 $0<x_2<0$ 永不成立，拓扑内部退化为空集。

### 3.2 零测集的五条基本性质

> [!info] 📐 Lemme 12.1.7（零测集的五条基本性质）
> - **a)** 任意单点集（*singleton*）$\{x\}\subset\mathbb{R}^n$ 是零测集。
> - **b)** 至多可数个零测集之并仍是零测集：若对一切 $i\ge 1$ 有 $\operatorname{Leb}(E_i)=0$，则 $\operatorname{Leb}\bigl(\bigcup_{i=1}^\infty E_i\bigr)=0$。
> - **c)** 零测集的任意子集仍是零测集：$\operatorname{Leb}(E)=0\implies\forall F\subset E,\;\operatorname{Leb}(F)=0$。
> - **d)** 若 $a<b$（非退化闭盒），则 $I_{a,b}$ **不是**零测集。
> - **e)** 在 [[#^def-12-1-6|Déf 12.1.6]] 中，将闭盒替换为开盒得到等价定义。

^lem-12-1-7

这五条背后的直觉都很顺：单点体积为 $0$；可数个零测集按 $\varepsilon/2^{j+1}$ 分配预算拼起来总体积仍 $<\varepsilon$；盖住母集的盒子自然盖住子集；把每块闭盒略微往外扩一点变成开盒，总体积增量可以压到任意小；而借开盒等价性与闭盒的紧性抽出有限子覆盖，非退化闭盒若是零测就会与 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]] 的体积次可加性矛盾。

注意证明顺序上必须先证「闭盒与开盒等价」，再用它与紧性证「非退化闭盒非零测」，因为紧性只能从**开**覆盖里抽有限子覆盖（单点闭盒覆盖 $[0,1]=\bigcup_{x\in[0,1]}\{x\}$ 抽不出有限子覆盖）。非退化条件 $a<b$ 同样不能省，退化线段 $[0,1]\times\{0\}$ 自身体积为 $0$，就是零测集。

> [!note]- 折叠证明：Lemme 12.1.7（按 a → b → c → e → d 顺序，避免循环）
> - **单点集**：退化闭盒 $\{x\}=\prod_{r=1}^n[x_r,x_r]$ 体积为 $0<\varepsilon$，故零测。
> - **可数并**：固定 $\varepsilon>0$（有限并补空集即可并入可数情形）。对每个 $j\ge 1$，取至多可数闭盒族 $\{I_{j,k}\}_k$ 使 $E_j\subset\bigcup_k I_{j,k}$ 且 $\sum_k\lvert I_{j,k}\rvert<\frac{\varepsilon}{2^{j+1}}$。指标对 $(j,k)$ 至多可数（[[PD-03-可数集与无穷基数理论|PD-03]]），故总族 $\{I_{j,k}\}$ 至多可数且覆盖 $\bigcup_j E_j$。各项非负，由非负二重级数分批求和（[[PD-07-常用离散分布族与可和族级数理论|PD-07]]）得
>   $$\sum_{j,k}\lvert I_{j,k}\rvert=\sum_{j=1}^\infty\sum_k\lvert I_{j,k}\rvert\le\sum_{j=1}^\infty\frac{\varepsilon}{2^{j+1}}=\frac{\varepsilon}{2}<\varepsilon.$$
> - **子集**：盖住 $E$ 的闭盒族直接盖住 $F\subset E$，总体积不变。
> - **闭盒换开盒**：（闭 $\Rightarrow$ 开）给定 $\varepsilon>0$，先取至多可数闭盒 $\{I_j\}$ 使 $E\subset\bigcup_j I_j$ 且 $\sum_j\lvert I_j\rvert<\frac{\varepsilon}{2}$。记 $I_j=\prod_{r=1}^n[a_{j,r},b_{j,r}]$，函数 $\varphi_j(t):=\prod_{r=1}^n(b_{j,r}-a_{j,r}+2t)$ 在 $t=0$ 连续且 $\varphi_j(0)=\lvert I_j\rvert$，取 $t_j>0$ 使 $\varphi_j(t_j)<\lvert I_j\rvert+\frac{\varepsilon}{2^{j+2}}$，令开盒 $U_j:=\prod_{r=1}^n\,]a_{j,r}-t_j,b_{j,r}+t_j[$。则 $I_j\subset U_j$，且 $\sum_j\lvert U_j\rvert<\frac{\varepsilon}{2}+\sum_j\frac{\varepsilon}{2^{j+2}}\le\frac{3\varepsilon}{4}<\varepsilon$。（开 $\Rightarrow$ 闭）给每个开盒取闭包 $\overline{U_j}$，包含关系不变且体积相等。
> - **非退化闭盒非零测**：设 $a<b$，故 $\lvert I_{a,b}\rvert>0$。反设 $\operatorname{Leb}(I_{a,b})=0$，由刚证的开盒等价性，对 $\varepsilon_0=\lvert I_{a,b}\rvert$ 存在至多可数开盒 $\{U_j\}$ 使 $I_{a,b}\subset\bigcup_j U_j$ 且 $\sum_j\lvert U_j\rvert<\lvert I_{a,b}\rvert$。闭盒 $I_{a,b}$ 在 $\mathbb{R}^n$ 中有界且闭，故为紧集，可抽出有限子覆盖 $U_{j_1},\dots,U_{j_m}$。对其闭包用 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]]（体积次可加性）得
>   $$\lvert I_{a,b}\rvert\le\sum_{s=1}^m\lvert\overline{U_{j_s}}\rvert=\sum_{s=1}^m\lvert U_{j_s}\rvert\le\sum_j\lvert U_j\rvert<\lvert I_{a,b}\rvert,$$
>   矛盾。故 $I_{a,b}$ 非零测。$\blacksquare$

从「非退化闭盒非零测」与「子集性质」立刻得出一条高频推论：**任何零测集在 $\mathbb{R}^n$ 中的内部必为空**（若含内点，就包含一个非退化小闭盒，进而迫使该闭盒零测，矛盾）。例如平面上的有理网格线 $(\mathbb{Q}\times\mathbb{R})\cup(\mathbb{R}\times\mathbb{Q})$ 可拆成可数条单位线段（退化闭盒），由可数并性质知它零测，因此它的补集在 $\mathbb{R}^2$ 中处处稠密。

### 3.3 连续函数的图像是零测集

圆盘指示函数的间断点是圆周，抛物线区域指示函数的间断点是抛物线，它们都不是直线段，却都是连续函数的图像（或有限段图像之并）。下面这条命题给出了判断曲线和曲面零测的最顺手工具。

![[analyse-graph-zero-measure.svg|780]]

看上面那张图：把底闭盒 $I$ 切得足够细，在每小块 $I_i$ 上方立一个高度正好夹住最大值 $M_i$ 与最小值 $m_i$ 的红色小盒 $\tilde I_i=I_i\times[m_i,M_i]$。因为 $f$ 在紧闭盒 $I$ 上一致连续，只要底切得够细，所有红框的高度 $M_i-m_i$ 就会同时压到任意小的 $\alpha$ 以下，红框总体积便不超过 $\alpha\lvert I\rvert$。

> [!info] 📐 Prop 12.1.9（闭盒上连续函数的图像零测）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 连续。则 $f$ 的图像
>
> $$
> \Gamma(f):=\{(x,f(x)):x\in I\}\subset\mathbb{R}^{n+1}
> $$
>
> 在 $\mathbb{R}^{n+1}$ 中是 Lebesgue 零测集。

^prop-12-1-9

**证明.** 给定任意 $\varepsilon>0$，令 $\alpha:=\dfrac{\varepsilon}{1+\lvert I\rvert}>0$（分母加 $1$ 可同时涵盖 $\lvert I\rvert=0$ 的退化闭盒并自动给出严格小于 $\varepsilon$）。

因为闭盒 $I$ 在 $\mathbb{R}^n$ 中有界闭故紧，而 $f$ 在 $I$ 上连续，由 Heine 一致连续定理，存在 $\delta>0$，使对所有满足 $\lVert x-y\rVert<\delta$ 的 $x,y\in I$ 都有 $\lvert f(x)-f(y)\rvert<\alpha$。由 [[#^prop-12-1-3|Prop 12.1.3]]（步长基非空）取 $I$ 的一个分割 $P=\{I_1,\dots,I_k\}$ 使 $\lambda(P)<\delta$。

对每块非空紧闭盒 $I_i$，由 Weierstrass 最值定理（[[11-03-多元函数极值与曲面切平面|11-03]]）存在 $x_i,y_i\in I_i$ 使 $m_i:=\min_{I_i}f=f(x_i)$、$M_i:=\max_{I_i}f=f(y_i)$。因为 $\lVert x_i-y_i\rVert\le\operatorname{diam}(I_i)\le\lambda(P)<\delta$，由一致连续性有 $0\le M_i-m_i<\alpha$。

构造 $\mathbb{R}^{n+1}$ 中的有限个闭盒 $\tilde I_i:=I_i\times[m_i,M_i]$（$i=1,\dots,k$）。它们显然覆盖 $\Gamma(f)$，再由 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]]（内部不交体积可加性）得总体积

$$
\sum_{i=1}^k\lvert\tilde I_i\rvert=\sum_{i=1}^k\lvert I_i\rvert\cdot(M_i-m_i)\le\alpha\sum_{i=1}^k\lvert I_i\rvert=\frac{\lvert I\rvert}{1+\lvert I\rvert}\,\varepsilon<\varepsilon.
$$

由 [[#^def-12-1-6|Déf 12.1.6]] 知 $\Gamma(f)$ 在 $\mathbb{R}^{n+1}$ 中零测。$\blacksquare$

若函数定义在整个 $\mathbb{R}^n$ 上，把 $\mathbb{R}^n$ 按整格点铺成可数个单位闭盒即可直接推广：

> [!info] 📐 Cor 12.1.10（全空间连续函数的图像零测）
> 若 $f:\mathbb{R}^n\to\mathbb{R}$ 连续，则其图像 $\Gamma(f)$ 在 $\mathbb{R}^{n+1}$ 中是零测集。
>
> **直观注记（Rq. Intuition）**：几何上，$f$ 的图像是一张「$n$ 维曲面」，因此在 $n+1$ 维空间中体积为零。

^cor-12-1-10

**证明.** 记 $I_v:=[0,1]^n+v$（$v\in\mathbb{Z}^n$），则 $\mathbb{R}^n=\bigcup_{v\in\mathbb{Z}^n}I_v$，从而 $\Gamma(f)=\bigcup_{v\in\mathbb{Z}^n}\Gamma(f\vert_{I_v})$。每块上由 [[#^prop-12-1-9|Prop 12.1.9]] 知图像零测，又 $\mathbb{Z}^n$ 可数（[[PD-03-可数集与无穷基数理论|PD-03]]），由 [[#^lem-12-1-7|Lemme 12.1.7]]（可数并零测）即得 $\Gamma(f)$ 零测。$\blacksquare$

使用时记住两条边界：第一，[[#^prop-12-1-9|Prop 12.1.9]] 是单向蕴含——$[0,1]$ 上 Dirichlet 函数的图像含于两条水平线段 $([0,1]\times\{0\})\cup([0,1]\times\{1\})$，在 $\mathbb{R}^2$ 中零测，但函数处处不连续。第二，直观注记不能推广成「任意低维连续曲线在更高维里的像都零测」——Peano 空间填充曲线是连续满射 $\gamma:[0,1]\to[0,1]^2$，其像填满整张非零测正方形；Prop 12.1.9 靠的是每个 $x$ 对应唯一高度 $f(x)$ 的图像结构。

作为直接应用，马上可以证明单位圆周 $S^1=\{(x,y)\in\mathbb{R}^2:x^2+y^2=1\}$ 在 $\mathbb{R}^2$ 中零测：像 [[11-04-隐函数定理-二元与多元及证明|11-04]] 那样把 $S^1$ 拆成上半圆 $f_+(x)=\sqrt{1-x^2}$ 与下半圆 $f_-(x)=-\sqrt{1-x^2}$（$x\in[-1,1]$），两者在闭区间 $[-1,1]$ 上连续（端点不可导不影响连续性），由 [[#^prop-12-1-9|Prop 12.1.9]] 与 [[#^lem-12-1-7|Lemme 12.1.7]]（有限并零测）即得 $\operatorname{Leb}(S^1)=0$。

### 3.4 紧集零测的有限覆盖刻画

[[#^def-12-1-6|Déf 12.1.6]] 允许使用可数无穷个盒子；当被覆盖的集合本身是**紧集**时，有限个就够：先按 [[#^lem-12-1-7|Lemme 12.1.7]] 换成总体积仍小于预算的**开盒**覆盖，再由紧性抽出有限子覆盖。不能从原来的闭盒里直接删：$\{0\}\cup\{1/j:j\ge 1\}$ 用单点闭盒逐点覆盖，删掉任何一个都会漏点。

> [!info] 📐 Lemme 12.1.11（紧集零测的有限开覆盖刻画）
> 设 $K\subset\mathbb{R}^n$ 为紧集。则 $K$ 是 Lebesgue 零测集，当且仅当对任意 $\varepsilon>0$，存在**有限个**开盒 $I_1,\dots,I_k$，使得
>
> $$
> K\subset\bigcup_{i=1}^k I_i\qquad\text{且}\qquad\sum_{i=1}^k\lvert I_i\rvert<\varepsilon.
> $$

^lem-12-1-11

核心一步是「先换开盒，再抽有限」：若 $K$ 零测，先由 [[#^lem-12-1-7|Lemme 12.1.7]]（闭盒与开盒覆盖等价）拿到总体积 $<\varepsilon$ 的至多可数开盒覆盖，再用 $K$ 的紧性抽出有限个开盒，正项部分和自然不超过原级数总和；反向因为有限族就是至多可数族而显然成立。

> [!note]- 折叠证明：Lemme 12.1.11
> **「$\Leftarrow$」**：有限开盒族本身至多可数，把各开盒取闭包不改体积（或直接用 [[#^lem-12-1-7|Lemme 12.1.7]] 的开盒等价性），即满足 [[#^def-12-1-6|Déf 12.1.6]]。
>
> **「$\Rightarrow$」**：固定 $\varepsilon>0$。由 $K$ 零测及 [[#^lem-12-1-7|Lemme 12.1.7]]（开盒等价性），存在至多可数开盒族 $\{I_i\}$ 使 $K\subset\bigcup_i I_i$ 且 $\sum_i\lvert I_i\rvert<\varepsilon$。因为 $\{I_i\}$ 是紧集 $K$ 的开覆盖，存在有限个下标 $i_1,\dots,i_k$ 使 $K\subset\bigcup_{j=1}^k I_{i_j}$，且由体积非负有 $\sum_{j=1}^k\lvert I_{i_j}\rvert\le\sum_i\lvert I_i\rvert<\varepsilon$。$\blacksquare$

在 $\mathbb{R}^n$ 里，紧集就是有界闭集。拆掉「闭」或「有界」中的任意一半，有限小覆盖都可能立刻失效：

> [!danger] ✗ 反例：去掉「闭」或「有界」，零测集未必能用任意小的有限个开盒盖住
> 1. **有界但不闭（$E=\mathbb{Q}\cap[0,1]\subset\mathbb{R}$）**：由 [[#^ex-3-1-1|§3.1 例题]] 知 $E$ 是 Lebesgue 零测集。但若有限个开区间 $J_1,\dots,J_r$ 盖住 $E$，则它们的闭包之并 $\bigcup_{j=1}^r\overline{J_j}$ 是闭集且包含 $E$，因而必然包含闭包 $\overline{E}=[0,1]$。由 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]]（体积次可加性）得
>
> $$
> 1=\lvert[0,1]\rvert\le\sum_{j=1}^r\lvert\overline{J_j}\rvert=\sum_{j=1}^r\lvert J_j\rvert.
> $$
>
> 只要 $\varepsilon\le 1$，就不存在总长 $<\varepsilon$ 的有限开区间覆盖。
> 2. **闭但无界（$E=\mathbb{Z}\subset\mathbb{R}$）**：$\mathbb{Z}$ 可数故零测且为闭集，但任何有限个有界开区间之并仍然有界，根本盖不住 $\mathbb{Z}$。

^ex-3-6-2

顺带看一眼精确边界：对有界集 $E\subset\mathbb{R}^n$，存在任意小有限开盒覆盖的充要条件是**闭包 $\overline{E}$ 为 Lebesgue 零测集**（充分性对有界闭集即紧集 $\overline{E}$ 用 [[#^lem-12-1-11|Lemme 12.1.11]]；必要性同上例 1，对任意有限开盒覆盖取闭包即盖住 $\overline{E}$）。例如非闭集 $\{1/k:k\ge 1\}$ 闭包仅多添一个 $0$，仍紧且零测，所以它仍有任意小有限覆盖。

下篇 [[12-02-可求积集与Jordan测度及积分性质|12-02]] 会把这种「有限个盒子可压到总体积任意小」的性质正式称为 Jordan 零测；[[#^lem-12-1-11|Lemme 12.1.11]] 说明在紧集上两者重合，例如单位圆周 $S^1$ 既零测又有界闭（紧），立刻就能被总面积任意小的有限个开矩形盖住。

---

## 4 振幅和与 Lebesgue 可积判据

现在把零测集与 Riemann 积分接在一起。按 [[#^def-12-1-4|Déf 12.1.4]] 判可积有两个不方便的地方：要提前猜出积分值 $L$，还要照顾所有标记 $\xi$。先把这两个包袱甩掉。

### 4.1 振幅和判据

对有界函数 $f:I\to\mathbb{R}$ 与非空子集 $E\subset I$，定义 $f$ 在 $E$ 上的**块振幅**（*oscillation*）为

$$
\operatorname{osc}(f,E):=\sup_{x\in E}f(x)-\inf_{x\in E}f(x).
$$

对分割 $P=\{I_1,\dots,I_k\}$，把每块的块振幅乘以体积再相加，记作**振幅和** $\Omega(P):=\sum_{i=1}^k\operatorname{osc}(f,I_i)\,\lvert I_i\rvert$。它量的是在固定分割 $P$ 下，换遍所有标记 $\xi$ 时 Riemann 和最多能差出多少。

> [!info] 📐 Prop 12.1.12（振幅和判据）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 有界。则
>
> $$
> f\in R(I)\iff \forall\varepsilon>0,\quad \exists\delta>0,\quad \forall\text{ 分割 }P=\{I_1,\dots,I_k\},\quad \lambda(P)<\delta\implies \sum_{i=1}^k\operatorname{osc}(f,I_i)\,\lvert I_i\rvert<\varepsilon.
> $$

^prop-12-1-12

两个方向的主要一步都很清晰：
- **正向**：步长 $<\delta$ 时所有 Riemann 和都挤在 $L$ 的 $\varepsilon/3$-邻域内，固定 $P$ 后把两组标记分别推近每块的 $\sup$ 与 $\inf$，两和之差 $<2\varepsilon/3$ 从下方逼近 $\Omega(P)$。
- **反向**：手里没有候选极限 $L$，靠实数完备性（[[11-04-隐函数定理-二元与多元及证明|11-04]]）走 Cauchy 准则——任取两个细分割 $(P,\xi),(Q,\eta)$，做它们的公共网格细分 $R$ 当跳板，推出 $\lvert\sigma(P,\xi)-\sigma(Q,\eta)\rvert\le\Omega(P)+\Omega(Q)$，立刻得到极限存在。

> [!note]- 折叠证明：Prop 12.1.12（独立于 Darboux 理论的自足证明）
> 若 $\lvert I\rvert=0$，一切和皆为 $0$，平凡成立。下设 $\lvert I\rvert>0$，记 $\Omega(P):=\sum_{i=1}^k\operatorname{osc}(f,I_i)\lvert I_i\rvert$。
>
> **「$\Rightarrow$」**：设 $f\in R(I)$，$L:=\int_I f$。对给定 $\varepsilon>0$，取 $\delta>0$ 使一切 $\lambda(P)<\delta$ 的带点分割满足 $\lvert\sigma(f;P,\xi)-L\rvert<\frac{\varepsilon}{3}$。固定任一步长 $<\delta$ 的分割 $P=\{I_1,\dots,I_k\}$。对任意容差 $t>0$，在每块 $I_i$ 中取 $\xi'_i,\xi''_i\in I_i$ 使 $f(\xi'_i)>\sup_{I_i}f-t$ 且 $f(\xi''_i)<\inf_{I_i}f+t$。相减后乘 $\lvert I_i\rvert$ 求和得
>
> $$
> \Omega(P)-2t\lvert I\rvert\le\sigma(f;P,\xi')-\sigma(f;P,\xi'')\le\lvert\sigma(f;P,\xi')-L\rvert+\lvert\sigma(f;P,\xi'')-L\rvert<\frac{2\varepsilon}{3}.
> $$
>
> 令 $t\to 0^+$，得 $\Omega(P)\le\frac{2\varepsilon}{3}<\varepsilon$。
>
> **「$\Leftarrow$」**：先比较任意两个带点分割 $(P,\xi)$ 与 $(Q,\eta)$。由 [[#^lem-drop-deg|§1.2 退化子块消去引理]] 删去退化块得 $(P^+,\xi^+)$ 与 $(Q^+,\eta^+)$（$\sigma,\Omega$ 均不变），记 $P^+=\{I_1,\dots,I_k\}$。收集 $P^+,Q^+$ 全部块的坐标端点，各维去重升序排列构成非退化公共网格分割 $R$（每个网格块 $K\in R$ 的中心点必落入某块 $I_i\in P^+$，而 $K$ 各维开区间不含任何端点，故各维闭区间必整段落入 $I_i$ 对应边内，即 $K\subset I_i$；对 $Q^+$ 同理，故 $R$ 同时加细 $P^+$ 与 $Q^+$），任选标记 $\zeta$。由退化子块消去引理，每块 $I_i\in P^+$ 是其内 $R$ 子块 $R_{i,1},\dots,R_{i,s_i}$ 的内部不交并，且 $\lvert I_i\rvert=\sum_s\lvert R_{i,s}\rvert$。因 $\xi^+_i,\zeta_{i,s}\in I_i$，有 $\lvert f(\xi^+_i)-f(\zeta_{i,s})\rvert\le\operatorname{osc}(f,I_i)$，从而
>
> $$
> \lvert\sigma(f;P,\xi)-\sigma(f;R,\zeta)\rvert=\left\lvert\sum_{i=1}^k\sum_{s=1}^{s_i}\bigl(f(\xi^+_i)-f(\zeta_{i,s})\bigr)\lvert R_{i,s}\rvert\right\rvert\le\sum_{i=1}^k\operatorname{osc}(f,I_i)\lvert I_i\rvert=\Omega(P).
> $$
>
> 同理 $\lvert\sigma(f;Q,\eta)-\sigma(f;R,\zeta)\rvert\le\Omega(Q)$，由三角不等式得
>
> $$
> \lvert\sigma(f;P,\xi)-\sigma(f;Q,\eta)\rvert\le\Omega(P)+\Omega(Q).\tag{*}
> $$
>
> 对每个 $m\in\mathbb{N}^*$，由 [[#^prop-12-1-3|Prop 12.1.3]] 任取 $(P_m,\xi^{(m)})\in B_{1/m}$，记 $a_m:=\sigma(f;P_m,\xi^{(m)})$。给定 $\varepsilon>0$，由假设取 $\delta>0$ 使 $\lambda(P)<\delta\implies\Omega(P)<\frac{\varepsilon}{3}$。取整数 $M>1/\delta$，对所有 $p,q\ge M$ 由 $(*)$ 得 $\lvert a_p-a_q\rvert<\frac{2\varepsilon}{3}<\varepsilon$，故 $\{a_m\}$ 为 Cauchy 列，存在极限 $L:=\lim_{m\to\infty}a_m\in\mathbb{R}$。对任意满足 $\lambda(P)<\delta$ 的 $(P,\xi)$，对所有 $m\ge M$ 有 $\lvert\sigma(f;P,\xi)-a_m\rvert\le\Omega(P)+\Omega(P_m)<\frac{2\varepsilon}{3}$；令 $m\to\infty$ 得 $\lvert\sigma(f;P,\xi)-L\rvert\le\frac{2\varepsilon}{3}<\varepsilon$，故 $f\in R(I)$。$\blacksquare$

拿 [[#^prop-12-1-12|Prop 12.1.12]] 试两个例子就能立刻感到省力：对 $[0,1]$ 上的阶跃函数 $\mathbf{1}_{[1/2,1]}$，任何分割中跨过 $\frac12$ 的正振幅块至多只有 $1$ 块（长度 $\le\lambda(P)$），故 $\Omega(P)\le\lambda(P)\to 0$，无需猜极限即知可积；对闭盒上的连续函数，由一致连续性可将所有块振幅同时压到 $\frac{\varepsilon}{1+\lvert I\rvert}$ 以下，同样立刻可积。反过来，二维 Dirichlet 函数在每个非退化块上振幅恒为 $1$，$\Omega(P)\equiv 1$ 压不下去，立判不可积。

### 4.2 Lebesgue 可积判据

有了振幅和判据，就可以用零测集刻画哪些有界函数能把振幅和压向 $0$。

> [!tip] 💡 直白讲：坏块少而贵，好块多而便宜
> 在正方形 $[-1,1]^2$ 里放一个单位圆盘 $D$，考虑它的指示函数（盘内为 $1$，盘外为 $0$），再把正方形切成网格。
>
> ![[analyse-lebesgue-grid.svg|780]]
>
> 看上面那张图：跨过圆周的红色小格里函数同时取 $0$ 和 $1$，振幅大（等于 $1$），我们叫它**坏块**；完全落在圆盘内（蓝色）或圆盘外（浅灰）的格子函数常值，振幅小（这里是 $0$），我们叫它**好块**。
>
> 算总振幅和 $\Omega(P)$ 就是算两笔账：坏块单价高，但因为圆周零测，网格从 $8\times 8$ 加密到 $24\times 24$ 时，红格占的比例从 $28/64$ 缩成 $92/576$，总面积趋于 $0$；好块面积大，但单价极低。只要不连续点集是 Lebesgue 零测集，两笔账合起来就能一起压向 $0$。

> [!info] 📐 Th 12.1.13（Riemann 可积的 Lebesgue 判据，*critère de Lebesgue pour l'intégrabilité de Riemann*）
> 设 $I\subset\mathbb{R}^n$ 为**闭** $n$ 维区间，$f:I\to\mathbb{R}$ **有界**。记 $f$ 在 $I$ 上的不连续点集（连续性相对定义域 $I$ 而言）为
>
> $$
> D_f:=\{x\in I:f\text{ 在 }x\text{ 处不连续}\}.
> $$
>
> 则
>
> $$
> f\in R(I)\iff D_f\text{ 是 Lebesgue 零测集}.
> $$

^th-12-1-13

注意名称含义：这条定理判定的是 **Riemann 可积性**，只是以 Lebesgue 零测集作为工具，不要误读成「判定 Lebesgue 可积」。在进入双向证明前，先快速对照两个直接例子：
- $[0,1]^2$ 上的半平面阶跃函数 $\mathbf{1}_{\{x\ge 1/2\}}$ 有界，不连续点集是中线 $\{\frac12\}\times[0,1]$（二维退化闭盒，零测），故可积；
- 二维 Dirichlet 函数 $\mathbf{1}_{\mathbb{Q}^2\cap[0,1]^2}$ 的不连续点集是整个 $[0,1]^2$，由 [[#^lem-12-1-7|Lemme 12.1.7]]（非退化闭盒非零测）知它不零测，故不可积。

### 4.3 点振幅与层集紧性

要从「$f$ 有界且 $D_f$ 零测」推出 $\Omega(P)\to 0$，仅仅区分「连续 / 不连续」还不够——像一维 Thomae 函数 $T$，不连续点集 $\mathbb{Q}\cap[0,1]$ 稠密且不紧，没法用总长度很小的有限个区间盖住。我们需要把每一点的不连续程度量化成一个实数，按跳变高度把 $D_f$ 分层，先固定一个正的阈值，只管跳得比它高的点。

> [!note] 📘 定义（点振幅与层集 $D_\eta$）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 有界。对每个 $x\in I$，定义 $f$ 在 $x$ 处的**点振幅**（*oscillation de $f$ en $x$*）为
>
> $$
> \operatorname{osc}(f,x):=\lim_{\delta\to 0^+}\operatorname{osc}\bigl(f,B(x,\delta)\cap I\bigr)=\inf_{\delta>0}\left(\sup_{y\in B(x,\delta)\cap I}f(y)-\inf_{y\in B(x,\delta)\cap I}f(y)\right).
> $$
>
> 对每个 $\eta>0$，定义振幅不低于 $\eta$ 的**层集**
>
> $$
> D_\eta:=\{x\in I:\operatorname{osc}(f,x)\ge\eta\}.
> $$

^def-osc-pt

使用点振幅时务必盯紧两件事：
- **必须限制在 $B(x,\delta)\cap I$ 内，不能零延拓到 $I$ 外**：例如 $I=[0,1]$ 上常函数 $f\equiv 1$，在端点 $0$ 处相对 $I$ 连续，点振幅为 $0$；如果擅自在 $I$ 外补 $0$ 再算，就会把端点的点振幅错算成 $1$。
- **分清点振幅 $\operatorname{osc}(f,x)$ 与单点块振幅 $\operatorname{osc}(f,\{x\})$**：对任意函数和任意点，单点集合的块振幅 $\sup_{\{x\}}f-\inf_{\{x\}}f=f(x)-f(x)$ 恒等于 $0$；而点振幅量的是 $x$ 周围无限小邻域内的落差，例如阶跃函数 $\mathbf{1}_{[1/2,1]}$ 在 $x=\frac12$ 处有 $\operatorname{osc}(f,\{\frac12\})=0$，但点振幅 $\operatorname{osc}(f,\frac12)=1$。

点振幅满足三条基本性质，验证都很短：
1. **良定义**：随 $\delta$ 缩小，$B(x,\delta)\cap I$ 缩小，块振幅单调不增且有下界 $0$，因此 $\delta\to 0^+$ 时右极限存在且等于下确界 $\inf_{\delta>0}\operatorname{osc}(f,B(x,\delta)\cap I)\ge 0$。
2. **刻画连续性**：$f$ 在 $x\in I$ 处相对连续 $\iff \operatorname{osc}(f,x)=0$。正向由连续性对任意 $\varepsilon>0$ 取 $\delta>0$ 使 $B(x,\delta)\cap I$ 上 $\lvert f(y)-f(x)\rvert<\varepsilon/2$，得块振幅 $\le\varepsilon$，故点振幅为 $0$；反向对任意 $\varepsilon>0$ 取 $\delta>0$ 使块振幅 $<\varepsilon$，则球内任一点 $y$ 满足 $\lvert f(y)-f(x)\rvert<\varepsilon$。取否定即得 $D_f=\{x\in I:\operatorname{osc}(f,x)>0\}$。
3. **可数分层**：一个实数大于 $0$ 当且仅当它不小于某个 $1/m$（$m\in\mathbb{N}^*$），于是
   $$
   D_f=\bigcup_{m=1}^\infty D_{1/m}.
   $$

拿一维 Thomae 函数 $T$（$x=p/q\in\,]0,1[$ 既约时 $T(x)=1/q$，$T(0)=T(1)=1$，无理点为 $0$）试算一下。对任意 $\eta>0$，满足 $T(y)\ge\eta$ 的点至多只有有限个（既约分母 $\le 1/\eta$ 的有理数，端点 $0,1$ 按分母 $1$ 算），因此在任意 $x\in[0,1]$ 的充分小去心邻域内处处有 $0\le T(y)<\eta$，即 $\lim_{y\to x,\,y\ne x}T(y)=0$。结合无理点稠密，小邻域下确界恒为 $0$、上确界趋于 $T(x)$，于是

$$
\operatorname{osc}(T,x)=T(x),\qquad D_T=\mathbb{Q}\cap[0,1],\qquad D_\eta=\{x\in[0,1]:T(x)\ge\eta\}\text{（有限集）}.
$$

$D_T$ 稠密无限而且不闭，但只要卡上一道正门槛 $\eta>0$，层集 $D_\eta$ 就立刻封口成闭集；这在一般有界函数上同样成立：

> [!info] 📐 引理（层集 $D_\eta$ 的紧性与零测性，*assertion*）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 有界。则对任意 $\eta>0$，层集 $D_\eta=\{x\in I:\operatorname{osc}(f,x)\ge\eta\}$ 是 $\mathbb{R}^n$ 中的**紧集**；若进一步 $\operatorname{Leb}(D_f)=0$，则 $D_\eta$ 是**紧零测集**（*ensemble compact de mesure nulle*）。

^prop-d-eta

**证明.** 有界性：$D_\eta$ 含于有界闭盒 $I$，故有界。

闭性：任取点列 $(x_k)\subset D_\eta$ 且 $x_k\to x^*\in\mathbb{R}^n$。因 $I$ 闭，必有 $x^*\in I$。给定任意 $\rho>0$，取充分大的 $k$ 使 $\lVert x_k-x^*\rVert<\rho$，再取半径 $\rho_k:=\frac{1}{2}(\rho-\lVert x_k-x^*\rVert)\in\,]0,\rho[$，由三角不等式有 $B(x_k,\rho_k)\subset B(x^*,\rho)$。于是

$$
\eta\le\operatorname{osc}(f,x_k)\le\operatorname{osc}\bigl(f,B(x_k,\rho_k)\cap I\bigr)\le\operatorname{osc}\bigl(f,B(x^*,\rho)\cap I\bigr).
$$

左端 $\eta$ 不依赖 $\rho$，令 $\rho\to 0^+$ 得 $\operatorname{osc}(f,x^*)\ge\eta$，即 $x^*\in D_\eta$，故 $D_\eta$ 是闭集。

紧性与零测性：在有限维空间 $\mathbb{R}^n$ 中，$D_\eta$ 既有界又闭，由 Heine–Borel 定理即为紧集。若进一步 $\operatorname{Leb}(D_f)=0$，因 $\eta>0$ 有 $D_\eta\subset D_f$，由 [[#^lem-12-1-7|Lemme 12.1.7]]（零测集的子集零测）立得 $\operatorname{Leb}(D_\eta)=0$。$\blacksquare$

注意 $D_\eta$ 之所以封闭，关键靠非严格不等号 $\ge\eta$ 在取极限时保号；严格不等号 $>0$ 在取极限时可能退化成 $=0$，所以整个不连续点集 $D_f=\{x\in I:\operatorname{osc}(f,x)>0\}$ 一般不是闭集。

### 4.4 充分性：Lebesgue 数与好块坏块

先证 [[#^th-12-1-13|Th 12.1.13]] 的充分性：已知 $D_f$ 零测，怎样把任意细分割的振幅和压到 $\varepsilon$ 以下？

> [!question] 🧭 入手
> - **最自然的想法**：由 [[#^prop-12-1-12|Prop 12.1.12]]（振幅和判据），对给定 $\varepsilon>0$ 提前找一把统一的步长尺子 $\delta>0$，使一切步长 $<\delta$ 的分割满足 $\Omega(P)<\varepsilon$。把预算 $\varepsilon$ 对半分给两类块：坏块单价至多 $2M$，要求坏块总体积 $<\frac{\varepsilon}{4M}$；好块总体积至多 $\lvert I\rvert$，要求好块单价 $<\frac{\varepsilon}{2\lvert I\rvert}$。
> - **为什么会这么想**：退到振幅 $\ge\eta=\frac{\varepsilon}{4\lvert I\rvert}$ 的层集 $D_\eta$ 后，它既是零测集又是紧集（[[#^prop-d-eta|§4.3 层集紧性引理]]），调用 [[#^lem-12-1-11|Lemme 12.1.11]] 立刻拿到有限个总体积 $<\frac{\varepsilon}{4M}$ 的开盒 $J_1,\dots,J_r$ 把它圈住；其余点 $x\in I\setminus D_\eta$ 点振幅 $<\eta$，各自配一个小开球 $B(x,\delta_x)$ 把 $B(x,\delta_x)\cap I$ 上的振幅压到 $<\frac{\varepsilon}{2\lvert I\rvert}$。两批开集拼成紧闭盒 $I$ 的开覆盖，用下面的 Lebesgue 数引理就抽出对一切分割统一有效的 $\delta$。
> - **为什么不选别的路**：不能直接拿整个 $D_f$ 去找总体积 $<\frac{\varepsilon}{4M}$ 的有限开盒覆盖——$D_f$ 未必闭、未必紧，比如 [[#^ex-3-6-2|§3.4 反例]] 中的 $\mathbb{Q}\cap[0,1]$ 虽然零测，但任何有限个开区间盖住它后总长至少为 $1$，坏块粗上界 $2M\sum\lvert J_j\rvert\ge 2M$ 压不进 $\varepsilon/2$。也不能先拿到分割 $P$ 再逐块选半径 $\delta_x$，因为判据要求 $\delta$ 在分割出现之前统一选定。

证明第三步用到了紧集上的一件标准拓扑工具——**Lebesgue 数引理**，先把它用几行证好放在手边。

> [!info] 📐 引理（Lebesgue 数引理，*lemme du nombre de Lebesgue*）
> 设 $K\subset\mathbb{R}^n$ 为非空紧集，$\mathcal{U}$ 是 $K$ 的一个开覆盖（不必有限）。则存在常数 $\delta>0$（称为该覆盖的一个 **Lebesgue 数**），使 $K$ 中任何直径 $\operatorname{diam}(S)\le\delta$ 的子集 $S$ 都完全包含于 $\mathcal{U}$ 的某个成员内。

^lem-leb-num

**证明.** 对每个 $x\in K$，选包含 $x$ 的 $U_x\in\mathcal{U}$ 并取半径 $r_x>0$ 使 $B(x,2r_x)\cap K\subset U_x$。由紧性从开覆盖 $\{B(x,r_x):x\in K\}$ 中抽有限子覆盖 $B(x_1,r_1),\dots,B(x_m,r_m)$，令 $\delta:=\min(r_1,\dots,r_m)>0$。对任意非空 $S\subset K$ 且 $\operatorname{diam}(S)\le\delta$，任取 $y\in S$，必存在 $s$ 使 $\lVert y-x_s\rVert<r_s$；于是对任意 $z\in S$ 有 $\lVert z-x_s\rVert\le\lVert z-y\rVert+\lVert y-x_s\rVert<\delta+r_s\le 2r_s$，即 $S\subset B(x_s,2r_s)\cap K\subset U_{x_s}$。$\blacksquare$

正式写一般证明之前，先拿一维 Thomae 函数 $T$ 走一遍具体数字，感受为什么要退到 $D_\eta$：

> [!example] 🧪 热身：一维 Thomae 函数怎么把预算 $\varepsilon=1$ 算平
> 在 $I=[0,1]$ 上 $0\le T\le 1$，取预算 $\varepsilon=1$、全局界 $M=1$，阈值给到 $\eta=\frac{\varepsilon}{4\lvert I\rvert}=\frac14$。
> 1. $D_{1/4}=\{T\ge\frac14\}$ 恰好只有 $7$ 个点：$0,\frac14,\frac13,\frac12,\frac23,\frac34,1$。给每个点各盖一个长 $\frac{1}{30}$ 的开区间，这 $7$ 个开区间总长 $\frac{7}{30}<\frac{\varepsilon}{4M}=\frac14$。
> 2. 像 $\frac15,\frac27$ 这些跳变小于 $\frac14$ 的点留在 $I\setminus D_{1/4}$ 里，各自配一个小开球使其上振幅 $<\frac12$。
> 3. 这 $7$ 个开区间与所有好球合起来覆盖紧闭区间 $[0,1]$，由 [[#^lem-leb-num|Lebesgue 数引理]] 拿到统一尺度 $\delta>0$。只要 $\lambda(P)<\delta$，坏块账 $\le 2M\cdot\frac{7}{30}=\frac{7}{15}$，好块账 $\le\frac12\cdot 1=\frac12$，合计 $\Omega(P)\le\frac{7}{15}+\frac12=\frac{29}{30}<1$。

按下面四步先自己试着推一遍，再展开细节核对（退化情形 $\lvert I\rvert=0$ 平凡，先设 $\lvert I\rvert>0$ 并取 $M\ge 1$ 使 $\lvert f\rvert\le M$）：
- 第 1 步：取 $\eta=\frac{\varepsilon}{4\lvert I\rvert}$，用有限个开盒 $J_1,\dots,J_r$ 盖住紧零测集 $D_\eta$，使总体积 $<\frac{\varepsilon}{4M}$。
- 第 2 步：对每个 $x\in I\setminus D_\eta$ 取开球 $B(x,\delta_x)$，使其交 $I$ 上的块振幅 $<\frac{\varepsilon}{2\lvert I\rvert}$。
- 第 3 步：将 $\{J_j\}$ 与 $\{B(x,\delta_x)\}$ 拼成 $I$ 的开覆盖，用 [[#^lem-leb-num|Lebesgue 数引理]] 取出统一尺度 $\delta>0$。
- 第 4 步：对任意 $\lambda(P)<\delta$ 的分割分出坏块 $A=\{i:I_i\subset J\}$ 与好块 $B$，分别估计两笔账并相加得 $\Omega(P)<\varepsilon$。

> [!note]- 折叠证明：Th 12.1.13「⇐」（$D_f$ 零测 $\Rightarrow f\in R(I)$）
> 若闭盒退化（$\lvert I\rvert=0$），一切 Riemann 和恒为 $0$，$f\in R(I)$ 平凡成立。下设 $\lvert I\rvert>0$，由 $f$ 有界取常数 $M\ge 1$ 使对所有 $x\in I$ 有 $\lvert f(x)\rvert\le M$（取 $M\ge 1$ 避免 $f\equiv 0$ 时除零，且任意非空子集上块振幅均 $\le 2M$）。
>
> **第 1 步（圈住大跳变层 $D_\eta$）**：固定任意 $\varepsilon>0$，令 $\eta:=\dfrac{\varepsilon}{4\lvert I\rvert}>0$。由 [[#^prop-d-eta|§4.3 层集紧性引理]]，$D_\eta$ 是紧零测集。由 [[#^lem-12-1-11|Lemme 12.1.11]]，存在有限个开盒 $J_1,\dots,J_r$（若 $D_\eta=\varnothing$ 则取空族 $r=0$，空并 $J=\varnothing$、空和为 $0$），使
>
> $$
> D_\eta\subset\bigcup_{j=1}^r J_j=:J\qquad\text{且}\qquad\sum_{j=1}^r\lvert J_j\rvert<\frac{\varepsilon}{4M}.
> $$
>
> **第 2 步（给其余点配好球）**：对每个 $x\in I\setminus D_\eta$，有 $\operatorname{osc}(f,x)<\eta=\frac{\varepsilon}{4\lvert I\rvert}<\frac{\varepsilon}{2\lvert I\rvert}$。由点振幅的下确界定义，存在半径 $\delta_x>0$ 使
>
> $$
> \operatorname{osc}\bigl(f,B(x,\delta_x)\cap I\bigr)<\frac{\varepsilon}{2\lvert I\rvert}.
> $$
>
> **第 3 步（取统一尺子 $\delta$）**：开集族
>
> $$
> \mathcal{U}:=\{J_1,\dots,J_r\}\cup\bigl\{B(x,\delta_x):x\in I\setminus D_\eta\bigr\}
> $$
>
> 覆盖紧集 $I$。由 [[#^lem-leb-num|Lebesgue 数引理]]，存在 $\delta>0$，使 $I$ 中任何直径 $\le\delta$ 的子集都完全含于 $\mathcal{U}$ 的某一个成员内。
>
> **第 4 步（分块算账收尾）**：任取满足 $\lambda(P)<\delta$ 的分割 $P=\{I_1,\dots,I_k\}$，将块指标分为坏块与好块两组：
>
> $$
> A:=\{1\le i\le k:I_i\subset J\},\qquad B:=\{1,\dots,k\}\setminus A.
> $$
>
> - 对坏块 $i\in A$，直接用全局界 $\operatorname{osc}(f,I_i)\le 2M$；
> - 对好块 $i\in B$，因 $\operatorname{diam}(I_i)\le\lambda(P)<\delta$，由 Lebesgue 数知 $I_i$ 必含于 $\mathcal{U}$ 的某一个成员；又因 $I_i\not\subset J=\bigcup_{j=1}^r J_j$，它不可能含于任何 $J_j$，只能整块含于某个好球 $B(x,\delta_x)$，从而 $I_i\subset B(x,\delta_x)\cap I$，得 $\operatorname{osc}(f,I_i)<\dfrac{\varepsilon}{2\lvert I\rvert}$。
>
> 坏块族 $\{I_i:i\in A\}$ 内部两两不交且 $\bigcup_{i\in A}I_i\subset\bigcup_{j=1}^r J_j$，由 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]]（有限覆盖比较）得 $\sum_{i\in A}\lvert I_i\rvert\le\sum_{j=1}^r\lvert J_j\rvert$。合并两笔账：
>
> $$
> \begin{aligned}
> \sum_{i=1}^k\operatorname{osc}(f,I_i)\,\lvert I_i\rvert
> &=\sum_{i\in A}\operatorname{osc}(f,I_i)\,\lvert I_i\rvert+\sum_{i\in B}\operatorname{osc}(f,I_i)\,\lvert I_i\rvert\\
> &\le 2M\sum_{i\in A}\lvert I_i\rvert+\frac{\varepsilon}{2\lvert I\rvert}\sum_{i\in B}\lvert I_i\rvert\\
> &\le 2M\sum_{j=1}^r\lvert J_j\rvert+\frac{\varepsilon}{2\lvert I\rvert}\sum_{i=1}^k\lvert I_i\rvert\\
> &<2M\cdot\frac{\varepsilon}{4M}+\frac{\varepsilon}{2\lvert I\rvert}\cdot\lvert I\rvert=\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon.
> \end{aligned}
> $$
>
> 第 1 步保证 $\sum_{j=1}^r\lvert J_j\rvert<\frac{\varepsilon}{4M}$ 且 $2M>0$，严格不等号传递到末尾（即便 $B=\varnothing$ 亦成立）。由 [[#^prop-12-1-12|Prop 12.1.12]]（振幅和判据），得 $f\in R(I)$。$\blacksquare$

> [!tip] 证明里两个容易走错的地方
> - **好块 $i\in B$ 可以碰到坏区 $J$ 的边缘**：不要把 $A$ 错写成「与 $J$ 相交的块」。只要一块 $I_i$ 没有整块落进 $J$，它就不可能含于任何单个 $J_j$；由 Lebesgue 数排除全部 $J_j$ 后，它只能整块落进某个好球 $B(x,\delta_x)$，振幅照样受控。
> - **坏块之并未必是单个盒子，不能直接套单盒次可加性**：零散的坏块拼起来形状不规则，正因为前面在 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]] 提前准备了有限覆盖比较，才能一步写出 $\sum_{i\in A}\lvert I_i\rvert\le\sum_{j=1}^r\lvert J_j\rvert$。

> [!note]- 深入：紧性在充分性证明里到底发挥了什么作用
> 主线证明用了两次紧性：先借 $D_\eta$ 的紧性把可数覆盖压成有限开盒，再借闭盒 $I$ 的紧性拿 Lebesgue 数 $\delta$。把「可数压成有限」推迟到最后一步，也可以绕过 $D_\eta$ 的紧性：直接对 $D_f$ 用 [[#^lem-12-1-7|Lemme 12.1.7]] 的开盒等价性取至多可数开盒 $\{J_j\}$ 使 $D_f\subset J:=\bigcup_j J_j$ 且 $\sum_j\lvert J_j\rvert<\frac{\varepsilon}{4M}$，再为每个连续点 $x\in I\setminus D_f$ 配好球 $B(x,\delta_x)$（使其交 $I$ 上振幅 $<\frac{\varepsilon}{2\lvert I\rvert}$），由 $I$ 的紧性取该开覆盖的 Lebesgue 数 $\delta$。对任意 $\lambda(P)<\delta$ 的分割，坏块之并 $K_P:=\bigcup_{i\in A}I_i$ 是有限个闭盒之并故**自动紧**，此时再从 $\{J_j\}$ 抽出覆盖 $K_P$ 的有限子族 $F_P$，同样由有限覆盖比较得 $\sum_{i\in A}\lvert I_i\rvert\le\sum_{j\in F_P}\lvert J_j\rvert\le\sum_j\lvert J_j\rvert<\frac{\varepsilon}{4M}$。
>
> 可见：$D_\eta$ 的紧性属于先验拿有限覆盖的路线选择，而闭盒 $I$ 的紧性（给出先于分割的统一尺子 $\delta$）在两条路线里都省不掉；到了紧接的必要性方向，$D_f=\bigcup_m D_{1/m}$ 分层则会再次成为关键工具。

### 4.5 必要性：分层、拼缝与 1/(2N)

现在证反方向：$f\in R(I)\implies D_f$ 零测。

> [!tip] 💡 直白讲：坏点落在拼缝上，跳变最多对半分
> 反方向走逆否：假设 $D_f$ 不是零测集，要说明无论分割多细，总有一批块把振幅和顶在某个正数之上。
>
> ![[analyse-seam-split.svg|780]]
>
> 看上面那张图左栏：当一个跳变高度 $\ge\frac{1}{N}$ 的点 $x$ 落进某块内部时，这块本身的振幅至少是 $\frac{1}{N}$；要是 $x$ 恰好卡在几块格子的拼缝上，附近两点 $y,z$ 可能分属两块相邻格子，经 $x$ 折成两段，两块里至少有一块分到一半跳变，振幅 $\ge\frac{1}{2N}$。右栏给出紧界例子：把 $[-1,1]$ 在 $0$ 处分成 $I_1=[-1,0]$ 与 $I_2=[0,1]$，令 $f$ 在负半段取 $-1$、原点取 $0$、正半段取 $+1$，则原点处点振幅 $\operatorname{osc}(f,0)=2$，可左右两块振幅各只有 $1$，因子 $2$ 省不掉。

> [!question] 🧭 入手
> - **最自然的想法**：走逆否——假设 $D_f$ 非零测，证明存在与分割 $P$ 无关的正下界 $c>0$，使对任何分割 $P$ 都有 $\Omega(P)\ge c$，从而否定 [[#^prop-12-1-12|Prop 12.1.12]]（振幅和判据）。
> - **为什么会这么想**：由 $D_f=\bigcup_{m=1}^\infty D_{1/m}$ 和 [[#^lem-12-1-7|Lemme 12.1.7]]（可数并零测）的逆否，至少有一层 $D_{1/N}$ 非零测，一次性同时拿到统一的跳变高度 $1/N$ 与统一的正覆盖体积下界 $\varepsilon_0>0$。再把任意分割 $P$ 里碰到 $D_{1/N}$ 且振幅 $\ge\frac{1}{2N}$ 的块收集起来，借拼缝三角不等式证明它们覆盖整个 $D_{1/N}$，立刻顶出下界 $\frac{\varepsilon_0}{2N}$。
> - **为什么不选别的路**：整个 $D_f$ 上的点振幅只保证 $>0$、未必有统一的正下界，乘上体积下界 $\varepsilon_0$ 就凑不出正下界，所以本证明先分层，挑出一层非零测的 $D_{1/N}$。也不能要求含 $x$ 的某块振幅达到 $\frac{1}{N}$——拼缝可以把跳变平分给相邻两块，对每个点都成立的阈值只能退到 $\frac{1}{2N}$。

按下面四步先自己写一遍，再展开证明核对细节：
- 第 1 步：由 $D_f=\bigcup_{m=1}^\infty D_{1/m}$ 挑出非零测层 $D_{1/N}$，取覆盖 $D_{1/N}$ 的总体积正下界 $\varepsilon_0>0$。
- 第 2 步：对任意分割 $P=\{I_1,\dots,I_k\}$，收集满足 $I_i\cap D_{1/N}\ne\varnothing$ 且 $\operatorname{osc}(f,I_i)\ge\frac{1}{2N}$ 的块指标集 $A$。
- 第 3 步：对每个 $x\in D_{1/N}$，考察含 $x$ 的块编号集 $I_x$ 与小开球 $B(x,r)$，经 $x$ 用三角不等式推出 $\max_{i\in I_x}\operatorname{osc}(f,I_i)\ge\frac{1}{2N}$，从而 $\{I_i:i\in A\}$ 覆盖 $D_{1/N}$。
- 第 4 步：由体积下界得 $\sum_{i\in A}\lvert I_i\rvert\ge\varepsilon_0$，推出 $\Omega(P)\ge\frac{\varepsilon_0}{2N}>0$，否定振幅和判据。

> [!note]- 折叠证明：Th 12.1.13「⇒」（逆否：非零测 $D_f \Rightarrow f\notin R(I)$）
> 采用逆否论证：假设 $D_f$ 不是 Lebesgue 零测集，证明 $f\notin R(I)$。
>
> **第 1 步（分层与体积下界 $\varepsilon_0$）**：由 [[#4.3 点振幅与层集紧性|§4.3]]，$D_f=\bigcup_{m=1}^\infty D_{1/m}$。由 [[#^lem-12-1-7|Lemme 12.1.7]]（可数并零测）的逆否命题，存在正整数 $N\in\mathbb{N}^*$ 使 $D_{1/N}$ 不是零测集。按 [[#^def-12-1-6|Déf 12.1.6]] 的否定，存在只依赖 $I,f,N$（与下文分割 $P$ 无关）的常数 $\varepsilon_0>0$，使覆盖 $D_{1/N}$ 的任何至多可数闭盒族——特别地，任何有限闭盒族 $J_1,\dots,J_\ell$——均满足
>
> $$
> \sum_{j=1}^\ell\lvert J_j\rvert\ge\varepsilon_0.
> $$
>
> **第 2 步（坏块指标集 $A$）**：任取 $I$ 的一个分割 $P=\{I_1,\dots,I_k\}$，令
>
> $$
> A:=\left\{1\le i\le k:\ I_i\cap D_{1/N}\ne\varnothing\ \text{且}\ \operatorname{osc}(f,I_i)\ge\frac{1}{2N}\right\}.
> $$
>
> **第 3 步（证明 $D_{1/N}\subset\bigcup_{i\in A}I_i$）**：任取 $x\in D_{1/N}$，不区分内点或拼缝，统一定义包含 $x$ 的子块编号集合
>
> $$
> I_x:=\{1\le i\le k:x\in I_i\}
> $$
>
> （注意 **$I_x$ 是指标编号的集合，不是区间**；因 $P$ 覆盖 $I$，$I_x$ 有限非空）。记这些含 $x$ 块中的最大振幅为
>
> $$
> M_x:=\max_{i\in I_x}\operatorname{osc}(f,I_i).
> $$
>
> 记不含 $x$ 的其余子块之并为 $F:=\bigcup_{j\notin I_x}I_j$。若 $\{j:j\notin I_x\}\ne\varnothing$，有限闭并 $F$ 是不含 $x$ 的闭集，故距离 $r_0:=d(x,F)>0$；若所有子块都含 $x$（$\{j\notin I_x\}=\varnothing$），直接取 $r_0:=1>0$。
>
> 对任意 $0<r<r_0$，开球 $B(x,r)$ 与 $F$ 不相交，因此任意两点 $y,z\in B(x,r)\cap I$ 都落在 $\bigcup_{i\in I_x}I_i$ 内，即存在 $i_1,i_2\in I_x$ 使 $y\in I_{i_1},\ z\in I_{i_2}$。因为 $x$ 同时属于 $I_{i_1}$ 和 $I_{i_2}$，由三角不等式得
>
> $$
> \lvert f(y)-f(z)\rvert\le\lvert f(y)-f(x)\rvert+\lvert f(x)-f(z)\rvert\le\operatorname{osc}(f,I_{i_1})+\operatorname{osc}(f,I_{i_2})\le 2M_x.
> $$
>
> 利用恒等式 $\operatorname{osc}(f,E)=\sup_{y,z\in E}\lvert f(y)-f(z)\rvert$（任取两点之差不超过 $\sup_E f-\inf_E f$，反过来取 $f(y_k)\to\sup_E f$、$f(z_k)\to\inf_E f$，差值就趋于 $\sup_E f-\inf_E f$），对 $y,z\in B(x,r)\cap I$ 取上确界得 $\operatorname{osc}(f,B(x,r)\cap I)\le 2M_x$。令 $r\to 0^+$，有
>
> $$
> \frac{1}{N}\le\operatorname{osc}(f,x)\le 2M_x\implies M_x\ge\frac{1}{2N}.
> $$
>
> 因 $I_x$ 有限非空，存在 $i_0\in I_x$ 使 $\operatorname{osc}(f,I_{i_0})=M_x\ge\frac{1}{2N}$，故 $i_0\in A$ 且 $x\in I_{i_0}$。（注：当 $x$ 位于某块内部时，含 $x$ 的充分小的球交 $I$ 整个落在该块内，故无需经 $x$ 折半即可直接得到该块振幅 $\ge\operatorname{osc}(f,x)\ge\frac{1}{N}$；只有 $x$ 落在多块拼缝上时才用到因子 $2$。）
>
> **第 4 步（导矛盾收尾）**：由第 3 步，$\{I_i:i\in A\}$ 是 $D_{1/N}$ 的有限闭盒覆盖，故由第 1 步有 $\sum_{i\in A}\lvert I_i\rvert\ge\varepsilon_0$。于是对任意分割 $P$ 恒有
>
> $$
> \sum_{i=1}^k\operatorname{osc}(f,I_i)\,\lvert I_i\rvert\ge\sum_{i\in A}\operatorname{osc}(f,I_i)\,\lvert I_i\rvert\ge\frac{1}{2N}\sum_{i\in A}\lvert I_i\rvert\ge\frac{\varepsilon_0}{2N}>0.
> $$
>
> 该正下界与分割 $P$ 无关，取 $\varepsilon=\frac{\varepsilon_0}{2N}$ 时 [[#^prop-12-1-12|Prop 12.1.12]] 失败，故 $f\notin R(I)$。$\blacksquare$

> [!tip] 证明里两个容易走错的地方
> - **别把 $I_x$ 读成区间，也别把 $M_x$ 混成全局上界 $M$**：$I_x=\{1\le i\le k:x\in I_i\}$ 是一组块编号（指标集）；局部最大振幅记作 $M_x$，区别于充分性里的全局界 $\lvert f\rvert\le M$。
> - **别漏掉 $\#I_x=1$ 或 $F=\varnothing$ 的极端情形**：当 $x$ 只落在单个子块内时 $\#I_x=1$，上述论证逐字适用；当所有子块都含 $x$ 时 $F=\varnothing$，不能再写 $d(x,F)$，直接取 $r_0=1$ 即可。

至此，[[#^th-12-1-13|Th 12.1.13]] 的双向证明全部完成。下面两则反例分别检验定理的两项前提：

> [!danger] ✗ 反例 1：去掉「有界」，不连续点集零测也推不出可积
> 在闭区间 $I=[0,1]$ 上定义 $f(x)=1/x$（$x>0$）、$f(0)=0$。它只在 $x=0$ 处不连续，$D_f=\{0\}$ 显然是零测集；但 $f$ 无界，由 [[#^prop-12-1-5|Prop 12.1.5]] 知 $f\notin R([0,1])$。

^ce-leb-1

> [!danger] ✗ 反例 2：去掉「闭盒」，闭盒分割定义不适用且连续不再保证有界
> 把定义域换成半开区间 $]0,1]$：首先，有限个闭子区间之并仍是闭集，永远无法恰好拼成 $]0,1]$，连常函数 $1$ 都无法套用本文的闭盒分割定义；其次，失去了闭盒的紧性后，像 $g(x)=1/x$ 这样在 $]0,1]$ 上处处连续（$D_g=\varnothing$）的函数也会无界。

^ce-leb-2

> [!note] 📘 Th 12.1.13 各项条件的作用
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | $I$ 为闭盒 | 闭盒分割定义与紧性（Lebesgue 数引理、$D_\eta$ 有界闭 $\Rightarrow$ 紧） | 闭盒分割不适用，且失去紧性后连续不再推有界 | [[#^ce-leb-2\|反例 2]]（$]0,1]$ 上的常函数 $1$；另一例 $1/x$ 只说明失去紧性后连续未必有界） |
> | $f$ 在 $I$ 上有界 | 振幅和良定义、坏块振幅上界 $2M$ | $D_f$ 零测仍可能不可积 | [[#^ce-leb-1\|反例 1]]（$[0,1]$ 上 $1/x$） |
> | $\operatorname{Leb}(D_f)=0$ | 充分性提供有限小覆盖；必要性逆否顶出正下界 $\frac{\varepsilon_0}{2N}$ | 振幅和被正数顶住，函数不可积 | 二维 Dirichlet 函数 |

现在用刚证完的 [[#^th-12-1-13|Th 12.1.13]] 回头解决开篇抛出的两个问题：

> [!example] 📝 例题（二维延拓的 Thomae 函数可积）
> 在闭正方形 $I=[0,1]^2$ 上令 $f(x,y):=T(x)$（$T$ 为 [[#4.3 点振幅与层集紧性|§4.3]] 的 Thomae 函数，约定 $T(0)=T(1)=1$）。判断 $f$ 是否在 $I$ 上 Riemann 可积。

^ex-4-6-a

> [!success]- 提示与答案
> **答案速览**：$f\in R([0,1]^2)$。虽然 $f$ 的不连续点集在正方形里稠密且不可数，但它等于可数条竖直退化线段之并，因此二维 Lebesgue 测度为 $0$。
>
> $I=[0,1]^2$ 是闭盒，且 $0\le f\le 1$ 有界。检查每一点 $(x_0,y_0)\in I$ 的连续性：
> - 若 $x_0$ 无理，当 $(x,y)\to(x_0,y_0)$ 时有 $x\to x_0$，由 $T$ 在无理点连续得 $f(x,y)=T(x)\to 0=f(x_0,y_0)$，故连续；
> - 若 $x_0\in\mathbb{Q}\cap[0,1]$，则 $f(x_0,y_0)=T(x_0)>0$，沿无理横坐标数列 $x_m\to x_0$ 有 $f(x_m,y_0)=0\not\to T(x_0)$，故不连续。
>
> 因此不连续点集为
>
> $$
> D_f=(\mathbb{Q}\cap[0,1])\times[0,1]=\bigcup_{q\in\mathbb{Q}\cap[0,1]}\bigl(\{q\}\times[0,1]\bigr).
> $$
>
> 每条竖直线段 $\{q\}\times[0,1]$ 是二维退化闭盒（面积 $0$），因而零测；又 $\mathbb{Q}\cap[0,1]$ 可数，由 [[#^lem-12-1-7|Lemme 12.1.7]]（可数并零测）知 $\operatorname{Leb}(D_f)=0$。由 [[#^th-12-1-13|Th 12.1.13]] 立得 $f\in R([0,1]^2)$。至于它的积分值，在 [[#5.3 Darboux 可积判据|§5.3]] 用 Darboux 下和三行就能算出等于 $0$。

> [!example] 📝 例题（单位圆盘的指示函数可积）
> 设 $I=[-1,1]^2$，单位闭圆盘 $D:=\{(x,y)\in\mathbb{R}^2:x^2+y^2\le 1\}$。在 $I$ 上定义 $f(x,y)=1$（$(x,y)\in D$）、$f(x,y)=0$（$(x,y)\notin D$）。证明 $f\in R(I)$。

^ex-4-6-b

> [!success]- 提示与答案
> **答案速览**：$f\in R(I)$。函数只在单位圆周 $S^1$ 上发生 $0/1$ 跳变，而 $S^1$ 在 [[#3.3 连续函数的图像是零测集|§3.3]] 已拆成上下半圆两条连续图像证得零测。
>
> $I=[-1,1]^2$ 为闭盒，且 $0\le f\le 1$ 有界。在开区域 $\{x^2+y^2<1\}$ 内 $f\equiv 1$ 局部常值，在 $\{x^2+y^2>1\}\cap I$ 内 $f\equiv 0$ 局部常值，故这两部分点均相对 $I$ 连续。对圆周 $S^1$ 上任一点 $(x_0,y_0)$，有 $f(x_0,y_0)=1$；而在任意小邻域内都能找到 $I\setminus D$ 中的点使 $f=0$（非切点处沿径向往外挪一点；四个切点 $(\pm 1,0),(0,\pm 1)$ 处沿切线方向挪一点，如 $(1,t)$ 满足 $1+t^2>1$ 且在 $I$ 内），故 $f$ 在 $S^1$ 上处处不连续。
>
> 由此 $D_f=S^1$。由 [[#3.3 连续函数的图像是零测集|§3.3]] 知 $\operatorname{Leb}(S^1)=0$，再由 [[#^th-12-1-13|Th 12.1.13]] 得 $f\in R(I)$。

> [!summary] 🔁 总结（Th 12.1.13）
> - **核心手法**：充分性把大跳变层 $D_\eta$ 圈进有限小开盒、再用紧闭盒的 Lebesgue 数把振幅和劈成坏块账和好块账；必要性走逆否，分层拿统一跳变高度 $1/N$，跨拼缝折半为 $1/(2N)$ 后乘正体积下界顶住振幅和。
> - **什么时候想到它**：只要问闭盒上的函数「可不可积」，先查有界性，再定位不连续点集 $D_f$ 并判断它是否零测，不要直接去算 Riemann 和。
> - **后面在哪再用**：[[12-02-可求积集与Jordan测度及积分性质|12-02]] 用它证明：有界集 $E$ 的指示函数在外包闭盒上可积，当且仅当边界 $\partial E$ 零测；「可求积集」就按这个条件定义。本篇 [[#6 复合函数可积性与代数封闭性|§6]] 也用它三行证出连续复合保可积。

---

## 5 Darboux 上下和与上下积分

[[#^th-12-1-13|Th 12.1.13]] 解决了「能不能积」的问题，但真要算积分值或做积分不等式估计时，拖着无穷多种标记 $\xi$ 仍不顺手。Darboux 的做法是直接用每块上的上确界和下确界，从上下把所有 Riemann 和夹住。

### 5.1 Darboux 上下和与基本性质

> [!note] 📘 Déf 12.1.14（Darboux 上下和，*sommes supérieures et inférieures de Darboux*）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 有界，$P=\{I_1,\dots,I_k\}$ 为 $I$ 的分割。记 $m_i:=\inf_{I_i}f$、$M_i:=\sup_{I_i}f$，定义 $f$ 关于 $P$ 的 **Darboux 上和**与 **Darboux 下和**为
>
> $$
> S(f,P):=\sum_{i=1}^k M_i\,\lvert I_i\rvert,\qquad s(f,P):=\sum_{i=1}^k m_i\,\lvert I_i\rvert.
> $$

^def-12-1-14

上和减下和恰好等于 [[#4.1 振幅和判据|§4.1]] 的振幅和：

$$
S(f,P)-s(f,P)=\sum_{i=1}^k(M_i-m_i)\,\lvert I_i\rvert=\Omega(P).
$$

例如 $[0,1]^2$ 上 $f(x,y)=x$ 在 $N\times N$ 均匀网格下有 $s=\frac{N-1}{2N}$、$S=\frac{N+1}{2N}$，差为 $\frac1N\to 0$；而二维 Dirichlet 函数对任何分割恒有 $s=0$、$S=1$。

> [!info] 📐 Lemme 12.1.15（Darboux 和的三条基本性质）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 有界。
> - **a)** 对固定分割 $P$，当标记 $\xi$ 遍历 $P$ 的全部标记时，有
>
> $$
> s(f,P)=\inf_\xi \sigma(f;P,\xi),\qquad S(f,P)=\sup_\xi \sigma(f;P,\xi).
> $$
>
> - **b)** 若分割 $P'$ **加细**（*affiner*）分割 $P$（即 $P'$ 的每块都含于 $P$ 的某块之中，记作 $P<P'$，开口朝向更细者，允许 $P'=P$），则
>
> $$
> s(f,P)\le s(f,P')\le S(f,P')\le S(f,P).
> $$
>
> - **c)** 对 $I$ 的任意两个分割 $P,P'$，恒有 $s(f,P)\le S(f,P')$。

^lem-12-1-15

这三条都很直观：固定分割时，标记可任意贴近每块的 $\inf$ 和 $\sup$；加细后每块变窄，下确界只升不降、上确界只降不升；任意两个分割叠出公共加细 $R$ 当跳板，就能把 $s(f,P)$ 与 $S(f,P')$ 串成不等式链。

这里特别留心第一条里必须是 $\sup_\xi$ 而不能写成 $\max_\xi$：在 $I=[0,1]$ 上取单块分割 $P=\{[0,1]\}$ 与 $f(t)=t$（$0\le t<1$）、$f(1)=0$，则 $S(f,P)=1$，但对任何标记 $\xi\in[0,1]$ 均有 $\sigma(f;P,\xi)=f(\xi)<1$，最大值根本不存在。

> [!note]- 折叠证明：Lemme 12.1.15
> 若 $\lvert I\rvert=0$，一切和皆为 $0$，平凡成立。下设 $\lvert I\rvert>0$。
>
> **上下确界刻画**：对任意标记 $\xi$，由 $m_i\le f(\xi_i)\le M_i$ 乘 $\lvert I_i\rvert\ge 0$ 求和得 $s(f,P)\le\sigma(f;P,\xi)\le S(f,P)$。反之，对任意 $\varepsilon>0$，在每块 $I_i$ 取 $\xi'_i$ 使 $f(\xi'_i)>M_i-\frac{\varepsilon}{\lvert I\rvert}$，乘 $\lvert I_i\rvert$ 求和得 $\sigma(f;P,\xi')>S(f,P)-\varepsilon$，故 $\sup_\xi\sigma=S(f,P)$；下和同理。
>
> **加细单调性**：先由 [[#^lem-drop-deg|§1.2 退化子块消去引理]] 删去退化块得 $P^+=\{I_1,\dots,I_k\}$ 与 $(P')^+$（上下和不变），每块 $I_i\in P^+$ 恰是含于其内的 $(P')^+$ 子块 $I_{i,1},\dots,I_{i,q_i}$ 之内部不交并，且 $\lvert I_i\rvert=\sum_r\lvert I_{i,r}\rvert$。由 $I_{i,r}\subset I_i$ 有 $m_i\le\inf_{I_{i,r}}f\le\sup_{I_{i,r}}f\le M_i$，乘 $\lvert I_{i,r}\rvert$ 求和即得 $s(f,P)\le s(f,P')\le S(f,P')\le S(f,P)$。
>
> **任意两分割比较**：取 $P^+,(P')^+$，收集两者的全部坐标端点生成公共网格加细 $R$（同 [[#^prop-12-1-12|§4.1 Prop 12.1.12]] 证明，$P^+<R$ 且 $(P')^+<R$），由加细单调性即得 $s(f,P)=s(f,P^+)\le s(f,R)\le S(f,R)\le S(f,(P')^+)=S(f,P')$。$\blacksquare$

### 5.2 Darboux 定理

由 [[#^lem-12-1-15|Lemme 12.1.15]]，所有下和上有界、所有上和下有界，因此可以定义上下积分。进一步，哪怕分割方式不断变花样，只要步长 $\lambda(P)\to 0$，上下和就会自动收拢到上下积分。

> [!info] 📐 Th 12.1.16（Darboux 定理，*théorème de Darboux*）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 有界。定义 **Darboux 上积分**与 **Darboux 下积分**（*intégrale supérieure / inférieure*）为
>
> $$
> \overline{J}(f):=\inf_P S(f,P),\qquad \underline{J}(f):=\sup_P s(f,P),
> $$
>
> 它们均为有限实数且满足 $\underline{J}(f)\le\overline{J}(f)$。则沿步长基 $\mathcal{B}$ 恒有
>
> $$
> \lim_{\lambda(P)\to 0}s(f,P)=\underline{J}(f)\qquad\text{且}\qquad \lim_{\lambda(P)\to 0}S(f,P)=\overline{J}(f).
> $$

^th-12-1-16

注意这个极限不能靠「步长变小所以上下和单调逼近」来证——**步长严格递减并不保证上下和单调**。在 $[0,1]$ 上取 $f=\mathbf{1}_{[1/2,1]}$ 与 $m$ 等分 $P_m$：步长 $\frac1m$ 严格递减，二等分时 $s(f,P_2)=\frac12$，但三等分时中间块 $[\frac13,\frac23]$ 跨过 $\frac12$，下和反而跌到 $s(f,P_3)=\frac13<\frac12$，因为 $P_3$ 不是 $P_2$ 的加细。

既然步长变小不保证单调，上和为什么仍必趋于 $\overline{J}(f)$？关键在于：参考网格固定以后，被它的切割超平面穿过的小块，总体积随步长一起趋于 $0$。

![[analyse-darboux-slabs.svg|780]]

先按 $\overline{J}(f)$ 的下确界定义固定一个参考网格 $Q$ 使 $S(f,Q)<\overline{J}(f)+\frac{\varepsilon}{2}$，它在 $I$ 内部只有有限张切割超平面 $H_{j,u}$（上面那张图里的蓝色粗线）。再拿任意步长很小的分割 $P$ 与 $Q$ 做公共加细 $R$：没碰到蓝线的 $P$ 块在 $S(f,P)-S(f,R)$ 里原样抵消。

被蓝线穿过的 $P$ 块（橙色格子）直径不超过 $\lambda(P)$，整块必然落入围绕蓝线两侧各宽 $\lambda(P)$ 的有限张**薄板条** $T_{j,u}$（图里的淡黄区域）内。由 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]] 的有限覆盖比较，被切块总体积不超过 $K_Q\,\lambda(P)$，误差 $S(f,P)-S(f,R)\le 2MK_Q\,\lambda(P)\to 0$，于是 $S(f,P)$ 被压回 $S(f,Q)$ 附近。

> [!note]- 折叠证明：Th 12.1.16（薄板条论证）
> 若 $\lvert I\rvert=0$ 平凡。下设 $\lvert I\rvert>0$，取 $M\ge 1$ 使 $\lvert f\rvert\le M$，先证 $\lim_{\lambda(P)\to 0}S(f,P)=\overline{J}(f)$。
>
> **第 1 步（固定参考网格 $Q$）**：给定 $\varepsilon>0$，取分割 $P_0$ 使 $S(f,P_0)<\overline{J}(f)+\frac{\varepsilon}{2}$。先由 [[#^lem-drop-deg|§1.2 退化子块消去引理]] 取 $P_0^+$，再收集其全部坐标端点构成非退化网格分割 $Q$（$P_0^+<Q$），由 [[#^lem-12-1-15|Lemme 12.1.15]]（加细单调性）得 $S(f,Q)\le S(f,P_0)<\overline{J}(f)+\frac{\varepsilon}{2}$。设 $Q$ 在第 $j$ 维有 $N_j$ 张内部切割超平面 $H_{j,u}:=\{x_j=t_{j,u}\}$，定义只与 $Q$ 有关的几何常数
>
> $$
> K_Q:=2\sum_{j=1}^n N_j\prod_{r\ne j}(b_r-a_r)\ge 0\qquad(n=1\text{ 时空乘积为 }1).
> $$
>
> **第 2 步（薄板条控被切块体积）**：任取分割 $P$，消去退化块得非退化分割 $P^+=\{I_1,\dots,I_k\}$（满足 $S(f,P^+)=S(f,P)$ 且 $\lambda(P^+)\le\lambda(P)$）。用 $Q$ 的全部内部超平面 $H_{j,u}$ 逐块切分 $P^+$——即取全部正体积交块 $R:=\{I_i\cap Q_\beta:I_i\in P^+,\,Q_\beta\in Q,\,\lvert I_i\cap Q_\beta\rvert>0\}$（由 [[#^lem-drop-deg|§1.2 退化子块消去引理]] 知 $R$ 为分割，且 $P^+<R,\ Q<R$）。记 $C$ 为内部与至少一张 $H_{j,u}$ 相交的 $P^+$ 块指标集：
> - $i\notin C$ 的块内部不碰任何 $H_{j,u}$，故整块落入唯一网格块 $Q_{\beta_0}\in Q$ 内，在 $R$ 中原样保留，因而在 $S(f,P^+)-S(f,R)$ 中抵消；
> - 对 $i\in C$，设 $H_{j,u}$ 穿过 $I_i$，任取 $x\in I_i$ 与 $y\in I_i\cap H_{j,u}$，有 $\lvert x_j-t_{j,u}\rvert\le\lVert x-y\rVert\le\lambda(P^+)\le\lambda(P)$，故整块 $I_i$ 含于板条闭盒 $T_{j,u}:=\{x\in I:\lvert x_j-t_{j,u}\rvert\le\lambda(P)\}$ 内，且 $\lvert T_{j,u}\rvert\le 2\lambda(P)\prod_{r\ne j}(b_r-a_r)$。
>
> 所有被切块 $\{I_i:i\in C\}$ 内部两两不交且含于有限个板条 $T_{j,u}$ 之并，由 [[#^lem-12-1-1-bis|Lemme 12.1.1-bis]]（有限覆盖比较）得
>
> $$
> V:=\sum_{i\in C}\lvert I_i\rvert\le\sum_{j=1}^n\sum_{u=1}^{N_j}\lvert T_{j,u}\rvert\le K_Q\,\lambda(P).
> $$
>
> **第 3 步（夹逼收尾）**：每个被切块 $I_i$ 在 $R$ 中拆成子块 $R_{i,1},\dots,R_{i,s_i}$，每块上确界缩水不超过 $2M$，结合体积可加性得
>
> $$
> 0\le S(f,P)-S(f,R)=\sum_{i\in C}\sum_{s=1}^{s_i}\bigl(M_i-\sup_{R_{i,s}}f\bigr)\lvert R_{i,s}\rvert\le 2M\sum_{i\in C}\lvert I_i\rvert\le 2MK_Q\,\lambda(P).
> $$
>
> 取 $\delta:=\dfrac{\varepsilon}{4M(1+K_Q)}>0$。当 $\lambda(P)<\delta$ 时，$2MK_Q\lambda(P)<\frac{\varepsilon}{2}$，结合 $S(f,R)\le S(f,Q)$ 得
>
> $$
> \overline{J}(f)\le S(f,P)\le S(f,R)+2MK_Q\,\lambda(P)<S(f,Q)+\frac{\varepsilon}{2}<\overline{J}(f)+\varepsilon.
> $$
>
> 由此 $\lim_{\lambda(P)\to 0}S(f,P)=\overline{J}(f)$。对 $-f$ 应用同一结论，利用 $S(-f,P)=-s(f,P)$ 与 $\overline{J}(-f)=-\underline{J}(f)$，即得 $\lim_{\lambda(P)\to 0}s(f,P)=\underline{J}(f)$。$\blacksquare$

### 5.3 Darboux 可积判据

把恒等式 $\Omega(P)=S(f,P)-s(f,P)$ 与 [[#^prop-12-1-12|Prop 12.1.12]]、[[#^th-12-1-16|Th 12.1.16]] 接在一起，就得到本篇最后一条定理。

> [!info] 📐 Th 12.1.17（Darboux 可积判据）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f:I\to\mathbb{R}$ 有界。则
>
> $$
> f\in R(I)\iff \underline{J}(f)=\overline{J}(f).
> $$
>
> 当 $f\in R(I)$ 时，更有 $\displaystyle\int_I f(x)\,dx=\underline{J}(f)=\overline{J}(f)$。

^th-12-1-17

**证明.** 对任意分割 $P$ 有 $\Omega(P)=S(f,P)-s(f,P)$。由 [[#^th-12-1-16|Th 12.1.16]]，沿步长基 $\mathcal{B}$ 有 $\lim_{\lambda(P)\to 0}\Omega(P)=\overline{J}(f)-\underline{J}(f)$；结合 [[#^prop-12-1-12|Prop 12.1.12]]（振幅和判据）立得 $f\in R(I)\iff \overline{J}(f)=\underline{J}(f)$。当 $f\in R(I)$ 时记共同值为 $J$，由 [[#^lem-12-1-15|Lemme 12.1.15]] 对任意带点分割有 $s(f,P)\le\sigma(f;P,\xi)\le S(f,P)$，令 $\lambda(P)\to 0$ 由夹逼定理得 $\int_I f(x)\,dx=J=\underline{J}(f)=\overline{J}(f)$。$\blacksquare$

实用上，[[#^th-12-1-13|Th 12.1.13]] 与 [[#^th-12-1-17|Th 12.1.17]] 搭配起来非常省力：先用 Lebesgue 判据拿稳可积性，再只算下积分（或任挑一列步长趋于 $0$ 的特殊网格）就能直接读出积分值。下面补完开篇 Thomae 函数的最后一问：

> [!example] 📝 例题（不用 Fubini 算出 $\int_{[0,1]^2}T(x)\,dx\,dy$）
> 设 $I=[0,1]^2$，$f(x,y)=T(x)$（$T$ 为 Thomae 函数）。求 $\int_I f(x,y)\,dx\,dy$。

> [!success]- 提示与答案
> **答案速览**：积分值为 $0$。先用已证的 $f\in R(I)$，再看每块正体积小盒里都有无理横坐标点，立刻知道下和恒为 $0$，从而直接读出积分值。
>
> 由 [[#^ex-4-6-a|§4.5 例题]] 已证 $f\in R([0,1]^2)$。对 $[0,1]^2$ 的任意分割 $P=\{I_1,\dots,I_k\}$，每一非退化块 $I_i=[c_i,d_i]\times[u_i,v_i]$（$c_i<d_i$）内都存在无理点 $x_i^*\in[c_i,d_i]$，于是 $f(x_i^*,u_i)=0$；又 $f\ge 0$，故块下确界 $m_i=0$（退化块体积为 $0$）。因此对一切分割恒有 $s(f,P)=0$，即 $\underline{J}(f)=0$。由 [[#^th-12-1-17|Th 12.1.17]] 得 $\int_{[0,1]^2}T(x)\,dx\,dy=\underline{J}(f)=0$。

注意顺序不可颠倒：没有事先证明可积，单凭「下积分等于 $0$」绝不能断言积分为 $0$（Dirichlet 函数的下积分也是 $0$，但它不可积）。

在尚未学到 [[12-03-Fubini定理|Fubini 定理]] 时，对非零积分同样可用 Darboux 夹逼直接算值。例如 $[0,1]^2$ 上 $f=\mathbf{1}_{\{y\le x^2\}}$ 的间断集是抛物线（连续图像，零测故可积）：把 $x$ 轴 $N$ 等分（$N\ge 2$）切成 $N$ 条竖带 $[\frac{i-1}{N},\frac{i}{N}]\times[0,1]$，对第 $i$ 条竖带，当 $2\le i\le N$ 时按 $y=(\frac{i-1}{N})^2$ 横切（下方块恒取 $1$），当 $1\le i\le N-1$ 时再按微抬高线 $y=(\frac{i}{N})^2+\frac{1}{N^2}<1$ 横切（略微抬高以避开闭矩形角点 $(\frac{i}{N},(\frac{i}{N})^2)$ 处 $f=1$，使上方块恒取 $0$）。

在该分割 $P_N$ 下，立得 $\frac1N\sum_{i=1}^N(\frac{i-1}{N})^2\le s(f,P_N)\le S(f,P_N)\le\frac1N\sum_{i=1}^{N-1}\bigl[(\frac{i}{N})^2+\frac{1}{N^2}\bigr]+\frac1N$，令 $N\to\infty$ 两端同趋于 $\frac13$，由 [[#^th-12-1-17|Th 12.1.17]] 即得积分为 $\frac13$。

---

## 6 复合函数可积性与代数封闭性

手握 [[#^th-12-1-13|Th 12.1.13]] 后，以往在一元分析里要写满一页的「连续函数复合保持 Riemann 可积」，现在三行就能拿下，顺带把绝对值、平方与乘积封闭性一起收走。

> [!example] 📝 例题（复合与代数运算保持可积性）
> 设 $I\subset\mathbb{R}^n$ 为闭盒，$f\in R(I)$ 有界且值域满足 $f(I)\subset[m,M]$，函数 $g:[m,M]\to\mathbb{R}$ 连续。
> 1. 证明复合函数 $g\circ f\in R(I)$；
> 2. 推论：若 $f,f_1,f_2\in R(I)$，则 $\lvert f\rvert,\ f^2,\ f_1f_2\in R(I)$；
> 3. 举反例说明：第 1 问中「$g$ 在闭有界区间 $[m,M]$ 上连续」不能削弱为「$g$ 在值域 $f(I)$ 上连续」。

^ex-6-2

> [!success]- 提示与答案
> **答案速览**：第 1 问靠 Weierstrass 定理保 $g\circ f$ 有界，再由连续复合推出 $D_{g\circ f}\subset D_f$，零测集的子集仍零测即完事；第 2 问先取 $g(t)=\lvert t\rvert,t^2$，再用极化恒等式把平方推成乘积；第 3 问让 $f(I)=\,]0,1]$ 配 $g(t)=1/t$，使复合后失去有界性。
>
> 若 $\lvert I\rvert=0$，任意实值函数皆在 $R(I)$ 中，(1)(2) 平凡成立。下设 $I$ 非退化（由 [[#^prop-12-1-5|Prop 12.1.5]]，$R(I)$ 中函数自动有界）。
>
> **(1)** 因为 $g$ 在紧闭区间 $[m,M]$ 上连续，由 Weierstrass 定理（[[11-03-多元函数极值与曲面切平面|11-03]]）知 $g$ 有界，故 $g\circ f$ 在 $I$ 上有界。对任意 $x\in I\setminus D_f$，$f$ 在 $x$ 连续且 $g$ 在 $f(x)\in[m,M]$ 连续，故 $g\circ f$ 在 $x$ 连续，从而 $D_{g\circ f}\subset D_f$。由 $f\in R(I)$ 与 [[#^th-12-1-13|Th 12.1.13]] 知 $\operatorname{Leb}(D_f)=0$，由 [[#^lem-12-1-7|Lemme 12.1.7]]（子集零测）得 $\operatorname{Leb}(D_{g\circ f})=0$，再用 Th 12.1.13 立得 $g\circ f\in R(I)$。
>
> **(2)** 取包含 $f(I)$ 的 $[m,M]$，函数 $t\mapsto\lvert t\rvert$ 与 $t\mapsto t^2$ 在 $[m,M]$ 上连续，由 (1) 立得 $\lvert f\rvert,f^2\in R(I)$。对 $f_1,f_2\in R(I)$，由 [[#2.1 Riemann 和与可积性|§2.1]] 线性封闭性知 $f_1\pm f_2\in R(I)$，进而 $(f_1\pm f_2)^2\in R(I)$，代入极化恒等式
>
> $$
> f_1f_2=\frac14\Bigl[(f_1+f_2)^2-(f_1-f_2)^2\Bigr]
> $$
>
> 再用线性性立得 $f_1f_2\in R(I)$。
>
> **(3)** 取 $I=[0,1]$，$f(x)=x$（$0<x\le 1$）、$f(0)=1$，则 $f\in R(I)$ 且 $f(I)=\,]0,1]$。令 $g(t)=1/t$（$0<t\le 1$）、$g(0)=0$，它在值域 $f(I)=\,]0,1]$ 上处处连续，但 $(g\circ f)(x)=1/x$（$x>0$）、$(g\circ f)(0)=1$ 无界，由 [[#^prop-12-1-5|Prop 12.1.5]] 知 $g\circ f\notin R(I)$。

顺带补一句反方向边界：若只要求外层 $g$ Riemann 可积而不连续，复合 $g\circ f$ 仍未必可积——例如取 $f$ 为 $[0,1]$ 上的 Thomae 函数 $T$（$T\in R([0,1])$），取 $g=\mathbf{1}_{]0,1]}$（仅在 $0$ 处间断，故 $g\in R([0,1])$），但复合 $g\circ T$ 在有理点取 $1$、无理点取 $0$，正是不可积的 Dirichlet 函数。

---

## 7 本篇脉络与自测

对闭盒 $I\subset\mathbb{R}^n$ 上的有界函数 $f:I\to\mathbb{R}$，本篇建立了四种完全等价的可积刻画，各管一块：

| 刻画方式 | 核心条件 | 主要优势 | 什么时候想到它 |
|---|---|---|---|
| **Riemann 定义**（[[#^def-12-1-4\|Déf 12.1.4]]） | $\lim_{\lambda(P)\to 0}\sigma(f;P,\xi)$ 存在 | 直接定义积分值与线性性 | 已知可积后，挑一列特殊网格算极限 |
| **振幅和判据**（[[#^prop-12-1-12\|Prop 12.1.12]]） | $\lim_{\lambda(P)\to 0}\sum\operatorname{osc}(f,I_i)\lvert I_i\rvert=0$ | 不需猜极限 $L$，也不依赖标记 $\xi$ | 证明理论定理（如 Lebesgue、Darboux 判据） |
| **Lebesgue 判据**（[[#^th-12-1-13\|Th 12.1.13]]） | 不连续点集 $D_f$ 为 Lebesgue 零测集 | 判定速度最快，完全跳过分割 | 问「可不可积」（先查有界，再看 $D_f$） |
| **Darboux 判据**（[[#^th-12-1-17\|Th 12.1.17]]） | $\underline{J}(f)=\overline{J}(f)$ | 上下夹逼同时给可积性与积分值 | 已知可积后借下和/上和读值，或做不等式估计 |

复习时再核一眼四组最容易看串的记号：

| 易混记号 | 区分要点 |
|---|---|
| $\operatorname{osc}(f,I_i)$ 与 $\operatorname{osc}(f,x)$ | 前者是块内极差（单点集块振幅恒为 $0$）；后者是收缩球 $B(x,\delta)\cap I$ 的极限，间断点处 $>0$ |
| $I_x$ 与 $I_i$ | $I_x=\{1\le i\le k:x\in I_i\}$ 是编号集合，不是区间；$I_i$ 是分割闭子块 |
| $P<P'$ | 开口朝向更细的分割 $P'$（$P'$ 加细 $P$）；步长变小不代表加细 |
| $\lambda(P)$ 与 $\lambda I$ | 带括号分割 $P$ 的是最大块直径（步长）；乘在盒子前的是非负缩放倍数 |

目前所有积分还局限在横平竖直的闭盒 $I$ 上。要在圆盘、多边形或任意弯曲的有界区域 $E\subset\mathbb{R}^n$ 上定义积分，就需要把函数零延拓到外包闭盒——下一篇 [[12-02-可求积集与Jordan测度及积分性质|12-02：可求积集与 Jordan 测度]] 将以本篇的 [[#^th-12-1-13|Th 12.1.13]] 和 [[#^th-12-1-17|Th 12.1.17]] 为起点，引入可求积集、Jordan 测度与多元积分的完整性质。

> [!example] ✍️ 自测（判断题，先自己作答再展开答案）
> 1. 若 $f\in R(I)$，且有界函数 $g$ 只在一个 Lebesgue 零测集上与 $f$ 不同，则 $g\in R(I)$。
> 2. 若闭盒 $I$ 非退化且 $f\in R(I)$，则 $f$ 的连续点在 $I$ 中稠密。
> 3. 若分割序列的步长 $\lambda(P_m)$ 严格递减趋于 $0$，则对任意有界函数 $f$，Darboux 下和 $s(f,P_m)$ 单调不减。

> [!success]- 答案
> 1. **错。** 反例：取 $I=[0,1]^2$，$f\equiv 0\in R(I)$，$g=\mathbf{1}_{\mathbb{Q}^2\cap I}$。两者只在可数零测集 $\mathbb{Q}^2\cap I$ 上不同，但 $D_g=I$ 由 [[#^lem-12-1-7|Lemme 12.1.7]]（非退化闭盒非零测）知不零测，故 $g\notin R(I)$。Riemann 可积看的是不连续点集 $D_g$ 是否零测；若 $\{f\ne g\}$ 的**闭包**零测，则 $D_g\subset D_f\cup\overline{\{f\ne g\}}$，$g$ 必可积，但闭包不零测时没有保证，可能不可积（本例），也可能可积（例如 $[0,1]$ 上 $f\equiv 0$、$g$ 取一维 Thomae 函数 $T$）。
> 2. **对。** 由 $I$ 非退化与 [[#^prop-12-1-5|Prop 12.1.5]] 知 $f$ 有界，再由 [[#^th-12-1-13|Th 12.1.13]] 知 $\operatorname{Leb}(D_f)=0$。对任意 $x\in I$ 与 $r>0$，因 $I$ 非退化，$B(x,r)\cap I$ 内必含一个非退化小闭盒 $K$；由 [[#^lem-12-1-7|Lemme 12.1.7]]（非退化闭盒非零测与子集性质）知 $K\not\subset D_f$，故 $K$ 内必有 $f$ 的连续点。「非退化」不可省：退化线段 $[0,1]\times\{0\}$ 上的 Dirichlet 函数可积，却处处不连续。
> 3. **错。** 步长变小不代表后一个分割加细前一个分割。反例见 [[#5.2 Darboux 定理|§5.2]]：$[0,1]$ 上 $f=\mathbf{1}_{[1/2,1]}$ 取 $m$ 等分 $P_m$，步长 $1/m$ 严格递减，但二等分下和 $s(f,P_2)=\frac12$，三等分时中间块 $[\frac13,\frac23]$ 跨过 $\frac12$ 使下和跌至 $s(f,P_3)=\frac13<\frac12$。沿加细 $P<P'$ 时下和保证不减（[[#^lem-12-1-15|Lemme 12.1.15]]）；如果只是步长变小、并没有加细，单调性就没有保证，不过极限仍存在且等于 $\underline{J}(f)$（[[#^th-12-1-16|Th 12.1.16]]）。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
