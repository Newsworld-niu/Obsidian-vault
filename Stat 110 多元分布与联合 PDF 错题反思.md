---
categories:
  - "[[Problems]]"
areas:
  - "[[Math]]"
course:
  - "[[Harvard Stat 110]]"
source: Stat 110 Strategic Practice & HW 7
topics:
  - "[[Joint Distributions]]"
  - "[[Order Statistics]]"
  - "[[Exponential Distribution]]"
  - "[[Multinomial Distribution]]"
  - "[[Poisson Process]]"
status: review
created: 2026-11-29
updated: 2026-11-29
error_types:
  - 概念理解偏差
  - 做复杂了
  - 想不到 story
  - 建模不会
mastery: 4
last_reviewed: 2026-12-07
---

# Stat 110 多元分布与联合 PDF｜错题反思

> [!example] ✍️ 闭卷重做
> - **图 1 · 第 1 题**：在单位球 $B=\{(x,y,z):x^2+y^2+z^2\le 1\}$ 内均匀随机选一点 $(X,Y,Z)$。(a) 求 $X,Y,Z$ 的联合 PDF；(b) 求 $X,Y$ 的联合 PDF；(c) 写出 $X$ 的边缘 PDF 的积分表达式 → [[#1｜图 1 · 第 1 题：单位球内的均匀点]]
> - **图 1 · 第 2 题**：设 $X,Y$ i.i.d. $\operatorname{Unif}(0,1)$，求 $X$ 与 $Y$ 之间距离的期望和标准差 → [[#2｜图 1 · 第 2 题：两个均匀点之间的距离]]
> - **图 2 · 第 1 题**：(a) 在木棍上独立均匀地选两点折成三段，求三段能拼成三角形的概率；(b) 在圆桌边缘独立均匀地安放三条桌腿，求圆桌能立住的概率 → [[#3｜图 2 · 第 1 题：折棍成三角形与圆桌的三条腿]]
> - **图 3 · 第 2 题**：设 $(X,Y)$ 在顶点为 $(0,0),(0,1),(1,0)$ 的平面三角形内均匀随机取值，求 $X,Y$ 的联合 PDF、$X$ 的边缘 PDF 以及给定 $Y$ 时 $X$ 的条件 PDF → [[#4｜图 3 · 第 2 题：三角形上的均匀点]]
> - **图 4 · 第 3 题**：设 $X,Y$ i.i.d. $\operatorname{Expo}(\lambda)$，用两种独立方法求 $E\lvert X-Y\rvert$（(a) 积分计算法；(b) 不用微积分）→ [[#5｜图 4 · 第 3 题：两个独立指数变量之差的绝对值]]
> - **图 5 · 第 6 题**：邮件按速率 $\lambda$ 的泊松过程到达（长为 $t$ 的区间内到达数服从 $\operatorname{Pois}(\lambda t)$，不相交区间独立）。设 $X,Y,Z$ 分别为某天 9:00–12:00、12:00–18:00、18:00–24:00 收到的邮件数。(a) 求 $X,Y,Z$ 的联合 PMF；(b) 已知 $X+Y+Z=36$，求 $X,Y,Z$ 的条件联合 PMF；(c) 已知 $X+Y+Z=36$，求 $X+Y$ 的条件 PMF、条件期望与条件方差 → [[#6｜图 5 · 第 6 题：泊松过程中的邮件计数]]
> 
> 先别往下看，自己做一遍；做完更新 `last_reviewed`，做错就把 `mastery` 调低。

原题共五张图，下文“图 1”到“图 5”按顺序对应。从题号与内容看，题目出自 Harvard Stat 110（Fall 2011）Strategic Practice 7 和 Homework 7 的联合分布部分。出处是推断出来的，见文末“待确认”。

配套讲义：[[Stat110-02-Ch7-联合分布与多元正态]]（联合、边缘、条件分布，2D LOTUS，多项分布）、[[Stat110-03-Ch8-变量替换卷积与次序统计量]]（次序统计量）、[[Stat110-01-Ch6-指数分布矩体系与矩母函数]]（无记忆性）。上一次复盘 [[Stat 110 第 5 次练习复盘与错题]] 有一节讲 LOTUS，可以对照着看。图 3 用到的 Adam 定律见 [[Stat110-04-Ch9-条件期望与Adam-Eve法则]]。

正文把六道题按出现顺序编为第 1–6 节。练手题编号的第一位就是节号，例如练手 3.1 属于第 3 节（图 2 · 第 1 题）。

## 自我反思（原话）

```
1.图1, 在一开始做的时候不清楚怎么算marginal, 也没有搞清楚上下限
2.图一, 在计算X与Y的差时, 没想到LOTUS, 直接硬算, 但是硬算其实也有简单的看图像的方法, 我没想到, 且后续算期望时我又没有把|X-Y|当作一个随机变量来看, 而是两个, 又回去计算joint PDF了
3.图2, 我想到了按照截点来分, 却忽略了第一个截点比第二个大的情况, 导致结果小了1/2
其次, 第二问我没明白什么时候他才能够稳定站立
4.图三, 我对joint pdf和marginal容易产生幻觉, 误以为X的marginal就是对应线的长度, 对于给定Y的情况, 我又以为是y确定, 截出来的x的长度
5.图四, 我没能理解怎么用无记忆性去做这道题
6.图五, 我对组合理解不够深入, 这道题我做第二问的时候一直思考要不要乘上系数36!/(x!y!z!), 也就是排序问题
做第三问的时候我没能从表达式看出来他是多项分布, 是硬算的
```

## 先建立一个画面：联合 PDF 是一块蛋糕

本页大部分错误都能用同一个画面纠正。把二维联合 PDF 想成一块蛋糕：底面是支撑区域（密度大于 $0$ 的那片区域），每一点的高度是密度，蛋糕总体积为 $1$。

- **联合 PDF**：蛋糕本身。均匀分布就是平顶蛋糕，写成“常数 × 区域指示函数”，常数等于 $1/\text{区域面积}$。指示函数 $\mathbf 1\{\text{条件}\}$ 在条件成立时取 $1$，否则取 $0$。
- **边缘 PDF**：在 $X=x$ 处竖着切一刀，截面的**面积**就是 $f_X(x)=\int f_{X,Y}(x,y)\,dy$。平顶蛋糕时，它等于高度乘截线长度；高度不是常数时，只能老老实实积分。
- **条件 PDF**：同一个截面的**形状**，缩放到面积为 $1$，即 $f_{Y\mid X}(y\mid x)=f_{X,Y}(x,y)/f_X(x)$，只在 $f_X(x)>0$ 处有定义。平顶蛋糕时，它等于截线长度的倒数。
- **期望 $E[g(X,Y)]$**：可以用 2D LOTUS，即 $E[g(X,Y)]=\iint g(x,y)\,f_{X,Y}(x,y)\,dx\,dy$，在整块蛋糕上加权；也可以先求出 $g(X,Y)$ 自己的分布，再做一维积分。两条路选一条走。

---

## 图 1

![[stat110-joint-pdf-page-01.png]]

### 1｜图 1 · 第 1 题：单位球内的均匀点

> [!question] 题目
> **1.** A random point $(X,Y,Z)$ is chosen uniformly in the ball $B=\{(x,y,z):x^2+y^2+z^2\le 1\}$.
>
> (a) Find the joint PDF of $X,Y,Z$.
>
> (b) Find the joint PDF of $X,Y$.
>
> (c) Find an expression for the marginal PDF of $X$, as an integral.

题意：在单位球内均匀取一点。求三维联合 PDF，再求 $(X,Y)$ 的联合 PDF，最后把 $X$ 的边缘 PDF 写成积分。

#### 我犯的错

- (a) 未出错，供参考。
- (b)(c) 原话：“在一开始做的时候不清楚怎么算 marginal，也没有搞清楚上下限。”

**卡点一：不知道“边缘”要算什么。** 求边缘不是把球“投影”到平面上就结束。投影只说明哪些 $(x,y)$ 可能出现，没说明每处有多密。正确做法是把丢掉的变量**沿它的方向加总**：

$$f_{X,Y}(x,y)=\int_{-\infty}^{\infty}f_{X,Y,Z}(x,y,z)\,dz.$$

过球心的竖线在球内长 $2$，靠近球边的竖线只擦过一小段。所以 $(X,Y)$ 落在中心附近的机会更大。

**卡点二：上下限从哪里来。** 常见的错法是把被积函数写成常数 $\tfrac{3}{4\pi}$，再让 $z$ 从 $-1$ 积到 $1$，那是球外接立方体的范围。根源在于只把联合 PDF 记成常数，丢掉了它的另一半，即指示函数 $\mathbf 1\{x^2+y^2+z^2\le 1\}$（点在球内取 $1$，否则取 $0$）。保留指示函数时，在 $[-1,1]$ 上积分本身没错，指示函数会自动把范围截成球内那段弦；丢掉它才会出错。**上下限就藏在指示函数里。** 把 $x,y$ 当作已知常数，解 $z^2\le 1-x^2-y^2$，得到 $-\sqrt{1-x^2-y^2}\le z\le \sqrt{1-x^2-y^2}$。上下限里出现外层变量是正常的，非矩形区域都会这样。

**一眼看出写错。** 如果丢掉指示函数，让常数 $\tfrac{3}{4\pi}$ 在 $z\in[-1,1]$ 上积分，会得到常数 $f_{X,Y}=\tfrac{3}{2\pi}$。它在单位圆盘上的积分是 $\tfrac{3}{2\pi}\cdot\pi=\tfrac32\neq 1$，显然不对。

#### 正确的思路和解法

思路分两步。均匀分布等于常数乘以区域指示函数，常数取 $1/\text{体积}$。求边缘时把多余变量积掉，积分范围是：固定其他变量后，那条线段落在区域内的部分。

**(a)** 单位球体积为 $\tfrac43\pi$，所以

$$f_{X,Y,Z}(x,y,z)=\frac{3}{4\pi}\,\mathbf 1\{x^2+y^2+z^2\le 1\}.$$

**(b)** $(X,Y)$ 的联合 PDF 就是从 $(X,Y,Z)$ 积掉 $Z$ 得到的二维边缘分布。固定满足 $x^2+y^2\le 1$ 的 $(x,y)$，对 $z$ 积分：

$$f_{X,Y}(x,y)=\int_{-\sqrt{1-x^2-y^2}}^{\sqrt{1-x^2-y^2}}\frac{3}{4\pi}\,dz=\frac{3}{2\pi}\sqrt{1-x^2-y^2},\qquad x^2+y^2\le 1,$$

圆盘外为 $0$。几何上，它等于密度乘以竖线在球内的长度 $2\sqrt{1-x^2-y^2}$。

用极坐标自检（面积元是 $r\,dr\,d\theta$；令 $u=1-r^2$，得 $\int_0^1\sqrt{1-r^2}\,r\,dr=\tfrac12\int_0^1\sqrt u\,du=\tfrac13$）：

$$\int_0^{2\pi}\!\!\int_0^1\frac{3}{2\pi}\sqrt{1-r^2}\,r\,dr\,d\theta=3\int_0^1\sqrt{1-r^2}\,r\,dr=3\cdot\frac13=1.$$

注意，$(X,Y)$ **不是**圆盘上的均匀分布。圆心处密度为 $\tfrac{3}{2\pi}$，靠近圆周时趋于 $0$。

**(c)** 再积掉 $y$。固定 $-1\le x\le 1$，$y$ 的范围由 $y^2\le 1-x^2$ 给出：

$$f_X(x)=\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}\frac{3}{2\pi}\sqrt{1-x^2-y^2}\,dy,\qquad -1\le x\le 1,\quad\text{其余为 }0.$$

也可以从三维一步写出：$f_X(x)=\iint_{y^2+z^2\le 1-x^2}\frac{3}{4\pi}\,dy\,dz$。

题目只要求写成积分。继续算的话，令 $a^2=1-x^2$。$\int_{-a}^{a}\sqrt{a^2-y^2}\,dy$ 是半径为 $a$ 的半圆面积 $\pi a^2/2$，所以

$$f_X(x)=\frac{3}{2\pi}\cdot\frac{\pi(1-x^2)}{2}=\frac34\,(1-x^2),\qquad -1\le x\le 1,\quad\text{其余为 }0.$$

几何捷径：用垂直于 $x$ 轴的平面在 $X=x$ 处切开球，截面是半径 $\sqrt{1-x^2}$ 的圆盘，面积为 $\pi(1-x^2)$。边缘密度等于密度乘截面面积，即 $\tfrac{3}{4\pi}\cdot\pi(1-x^2)$。自检：$\int_{-1}^{1}\tfrac34(1-x^2)\,dx=\tfrac34\cdot\tfrac43=1$。

#### 以后如何避免

1. 写均匀分布的联合 PDF，一律写成“常数 × 指示函数”，不要只写常数。
2. 求边缘分三步：圈出要积掉的变量；把其余变量当常数；从指示函数里解出这个变量的区间，作为上下限。
3. 结果写明支撑集（密度大于 $0$ 的范围），并注明其余位置为 $0$。
4. 算完立刻再积一次，结果必须是 $1$。
5. 均匀分布可以走几何捷径：边缘密度 = 联合密度 × 截面大小（长度或面积）。

#### 练手题

1.1 设 $(X,Y)$ 在单位圆盘 $x^2+y^2\le 1$ 上均匀。求 $f_X(x)$ 和 $f_{Y\mid X}(y\mid x)$。

1.2 仍用本题的 $(X,Y,Z)$，令 $R=\sqrt{X^2+Y^2+Z^2}$ 为点到球心的距离。求 $R$ 的 CDF、PDF 和 $E[R]$。

1.3 设 $(X,Y)$ 在菱形 $\lvert x\rvert+\lvert y\rvert\le 1$ 上均匀。求 $f_X(x)$，并验证它的积分为 $1$。

> [!success]- 提示与答案
> **1.1** 圆盘面积为 $\pi$，密度为 $1/\pi$，$X=x$ 处竖切长度为 $2\sqrt{1-x^2}$。所以 $f_X(x)=\frac{2}{\pi}\sqrt{1-x^2}$，$-1\le x\le 1$，其余为 $0$。对 $-1<x<1$，条件 PDF 为 $f_{Y\mid X}(y\mid x)=\dfrac{1}{2\sqrt{1-x^2}}$，$\lvert y\rvert\le\sqrt{1-x^2}$，其余为 $0$，即 $Y\mid X=x\sim\operatorname{Unif}\!\left(-\sqrt{1-x^2},\sqrt{1-x^2}\right)$。
>
> **1.2** 对 $0\le r\le 1$，$P(R\le r)$ 等于半径 $r$ 的小球体积除以单位球体积，即 $r^3$；$r<0$ 时 CDF 为 $0$，$r>1$ 时为 $1$。所以 $f_R(r)=3r^2$（$0\le r\le 1$，其余为 $0$），$E[R]=\int_0^1 r\cdot 3r^2\,dr=\tfrac34$。要体会的是：把 $R$ 当成一个随机变量之后，求期望只需一维积分。
>
> **1.3** 菱形面积为 $2$，密度为 $1/2$，竖切长度为 $2(1-\lvert x\rvert)$。所以 $f_X(x)=1-\lvert x\rvert$，$-1\le x\le 1$，其余为 $0$。它的图像是一个三角形，面积为 $1$。

### 2｜图 1 · 第 2 题：两个均匀点之间的距离

> [!question] 题目
> **2.** Let $X$ and $Y$ be i.i.d. $\operatorname{Unif}(0,1)$. Find the expected value and the standard deviation of the distance between $X$ and $Y$.

题意：设 $D=\lvert X-Y\rvert$，求 $E[D]$ 和 $\operatorname{SD}(D)$。

#### 我犯的错

原话：“在计算 X 与 Y 的差时，没想到 LOTUS，直接硬算……后续算期望时我又没有把 |X-Y| 当作一个随机变量来看，而是两个，又回去计算 joint PDF 了。”

这段话里有三层问题，各对应一个误解。

1. **只要期望，却先去求分布。** 题目只要 $E[D]$ 和 $\operatorname{SD}(D)$。2D LOTUS 可以直接在 $(X,Y)$ 的联合分布上，对 $g(x,y)=\lvert x-y\rvert$ 加权积分，不必先知道 $D$ 的分布。先用卷积（把独立变量之和或差的密度积出来）求 $X-Y$ 的分布，再处理绝对值，做的是题目没要求的事。
2. **求分布时没想到画图。** $(X,Y)$ 在单位正方形上均匀，任何事件的概率等于事件区域的面积除以正方形面积。正方形面积为 $1$，所以可以直接读面积。$\{\lvert X-Y\rvert>d\}$ 是正方形两角的两个直角三角形，看图即可写出。
3. **最根本的一层：有了 $f_D$，又回到联合 PDF。** 期望只取决于分布。一旦得到 $f_D$，$D$ 就是普通的一维随机变量，$E[D]=\int d\,f_D(d)\,\mathrm{d}d$，此时可以忘掉 $X$ 和 $Y$。再回到 $f_{X,Y}$ 做二重积分，等于先求分布的路线刚走完，又换到 LOTUS 那条路从头走一遍，前面的工夫全白费。误解的来源是这样一个想法：“$D$ 由 $X,Y$ 两个变量决定，所以算它一定要用两个变量的分布。”两条路都对，只需走一条。

另外，求标准差时还有一个省力点没用上：$D^2=(X-Y)^2$，平方后绝对值就没了。

#### 正确的思路和解法

先选路线：

| 你要什么 | 走哪条路 | 需要的东西 |
|---|---|---|
| 只要 $E[g(X,Y)]$ | 2D LOTUS | 联合 PDF |
| 要 $g(X,Y)$ 的分布或某个概率 | 先求 CDF；联合均匀时直接算面积 | 联合 PDF 和区域图 |
| 已经有了 $f_D$ | 一维积分 $\int d\,f_D(d)\,\mathrm{d}d$ | 只用 $f_D$ |

**方法一：2D LOTUS 加线性性。** 由独立性，在单位正方形上 $f_{X,Y}(x,y)=f_X(x)f_Y(y)=1$，代入 LOTUS 公式：

$$E\lvert X-Y\rvert=\int_0^1\!\!\int_0^1\lvert x-y\rvert\,dy\,dx=2\int_0^1\!\!\int_0^x(x-y)\,dy\,dx=2\int_0^1\frac{x^2}{2}\,dx=\frac13.$$

第二个等号用了对称性：$x>y$ 和 $x<y$ 两个三角形的贡献相等。

求标准差时不必管绝对值，因为 $D^2=(X-Y)^2$。由独立性 $E[XY]=E[X]E[Y]$，又 $E[X^2]=\int_0^1x^2\,dx=\tfrac13$，所以

$$E[D^2]=E[X^2]-2E[X]E[Y]+E[Y^2]=\frac13-\frac12+\frac13=\frac16.$$

也可以这样看：$E[X-Y]=0$，所以 $E[(X-Y)^2]=\operatorname{Var}(X-Y)$。由独立性，$\operatorname{Var}(X-Y)=\operatorname{Var}(X)+(-1)^2\operatorname{Var}(Y)=\tfrac1{12}+\tfrac1{12}=\tfrac16$，其中 $\tfrac1{12}$ 是 $\operatorname{Unif}(0,1)$ 的方差。于是

$$\operatorname{Var}(D)=\frac16-\left(\frac13\right)^2=\frac1{18},\qquad \operatorname{SD}(D)=\frac{1}{\sqrt{18}}=\frac{\sqrt2}{6}\approx 0.236.$$

**方法二：看图求 $D$ 的分布，然后只把它当一维变量。**

![[stat110-abs-diff-square.svg]]

对 $0\le d\le 1$，事件 $\{D>d\}$ 是两个直角边为 $1-d$ 的等腰直角三角形：

$$P(D>d)=2\cdot\frac{(1-d)^2}{2}=(1-d)^2,\qquad F_D(d)=1-(1-d)^2,\qquad f_D(d)=2(1-d).$$

这个密度可以认出来：$\operatorname{Beta}(a,b)$ 的密度正比于 $d^{a-1}(1-d)^{b-1}$，取 $a=1,b=2$ 正是 $2(1-d)$，所以 $D\sim\operatorname{Beta}(1,2)$。之后只用 $f_D$：

$$E[D]=\int_0^1 d\cdot 2(1-d)\,\mathrm{d}d=\frac13,\qquad E[D^2]=\int_0^1 d^2\cdot 2(1-d)\,\mathrm{d}d=\frac16.$$

也可以用非负变量的尾概率公式 $E[D]=\int_0^\infty P(D>d)\,\mathrm{d}d$。这里 $d>1$ 时 $P(D>d)=0$，所以 $E[D]=\int_0^1(1-d)^2\,\mathrm{d}d=\tfrac13$。或者直接套 Beta 分布的公式：$\operatorname{Beta}(a,b)$ 的均值是 $\tfrac{a}{a+b}=\tfrac13$，方差是 $\tfrac{ab}{(a+b)^2(a+b+1)}=\tfrac{2}{9\cdot 4}=\tfrac1{18}$。

**方法三：用 $\lvert X-Y\rvert=\max-\min$ 交叉验证。**

对 $0\le t\le 1$，由独立性 $P(\max(X,Y)\le t)=P(X\le t)P(Y\le t)=t^2$，所以 $f_{\max}(t)=2t$，$E[\max]=\int_0^1 t\cdot 2t\,dt=\tfrac23$。又 $\min(X,Y)=1-\max(1-X,1-Y)$，而 $(1-X,1-Y)$ 与 $(X,Y)$ 同分布，所以 $E[\min]=1-E[\max]=\tfrac13$。于是 $E\lvert X-Y\rvert=\tfrac23-\tfrac13=\tfrac13$。

换个角度：$X,Y$ 把 $[0,1]$ 切成 $\min$、$\max-\min$、$1-\max$ 三段，每段平均长 $\tfrac13$。这正是图 2 折棍题的模型。

#### 以后如何避免

1. 动笔前先写一句“题目要的是______”，空里填分布、某个概率、期望或方差。如果只要期望或方差，先试 LOTUS 和线性性。
2. 同一个量在一道题里只走一条路。选了“先求分布”，后面就只用 $f_D$。
3. 联合均匀时先画区域：概率 = 事件面积 ÷ 区域总面积。单位正方形面积为 $1$，可以直接读面积。
4. 见到 $\lvert\cdot\rvert$、$\max$、$\min$，先用对称性把区域切成相同的两半。
5. 求方差前先看一眼：平方之后，绝对值是不是已经消失了？

#### 练手题

2.1 设 $X,Y$ i.i.d. $\operatorname{Unif}(0,1)$。用画图求 CDF 的方法求 $E[\max(X,Y)]$ 和 $E[\min(X,Y)]$，并验证 $E\lvert X-Y\rvert=E[\max]-E[\min]$。

2.2 同上，求 $P(\lvert X-Y\rvert<1/4)$。只许画图，不许积分。

2.3 同上，求 $E\big[\lvert X-Y\rvert^3\big]$。

> [!success]- 提示与答案
> **2.1** 对 $0\le t\le 1$，$P(\max\le t)=t^2$，所以 $f_{\max}(t)=2t$，$E[\max]=\tfrac23$。$P(\min>t)=(1-t)^2$，所以 $E[\min]=\int_0^1(1-t)^2\,dt=\tfrac13$。两者之差为 $\tfrac13$，与正文一致。
>
> **2.2** 补集是两个直角边为 $\tfrac34$ 的三角形，面积和为 $\left(\tfrac34\right)^2=\tfrac9{16}$。所以答案是 $1-\tfrac9{16}=\tfrac7{16}$。
>
> **2.3** 已知 $f_D(d)=2(1-d)$，直接做一维积分：$\int_0^1 d^3\cdot 2(1-d)\,\mathrm{d}d=2\left(\tfrac14-\tfrac15\right)=\tfrac1{10}$。不要再回到二重积分。

---

## 图 2

![[stat110-joint-pdf-page-02.png]]

### 3｜图 2 · 第 1 题：折棍成三角形与圆桌的三条腿

> [!question] 题目
> **1.** (a) A stick is broken into three pieces by picking two points independently and uniformly along the stick, and breaking the stick at those two points. What is the probability that the three pieces can be assembled into a triangle?
>
> Hint: a triangle can be formed from 3 line segments of lengths $a,b,c$ if and only if $a,b,c\in(0,1/2)$. The probability can be interpreted geometrically as proportional to an area in the plane, avoiding all calculus, but make sure for that approach that the distribution of the random point in the plane is Uniform over some region.
>
> (b) Three legs are positioned uniformly and independently on the perimeter of a round table. What is the probability that the table will stand?

题意：(a) 棍长记为 $1$。独立均匀地取两个点，从这两点折断，求三段能拼成三角形的概率。(b) 三条桌腿独立、均匀地装在圆桌边缘上，求桌子能站稳的概率。

#### 我犯的错

**(a)** 原话：“我想到了按照截点来分，却忽略了第一个截点比第二个大的情况，导致结果小了 1/2。”

- 设两个截点 $U,V$ i.i.d. $\operatorname{Unif}(0,1)$。写“三段是 $U$、$V-U$、$1-V$”时，已经默认 $U$ 在左、$V$ 在右，等于偷偷加了条件 $U<V$。在这一半正方形里算出满足条件的面积 $\tfrac18$ 后，又把它直接当成了概率。
- 误解的本质是混淆了**带标签的点**和**排好序的点**。$U,V$ 的标签是“第一次选的”和“第二次选的”，不是“左边的”和“右边的”。$U<V$ 只占样本空间的一半。另一半 $V<U$ 同样可能发生，里面也有 $\tfrac18$ 的面积满足条件。
- 有两种改法，说的是同一件事：
  - **保留标签。** 把 $V<U$ 那一半的 $\tfrac18$ 加回来，得到 $\tfrac18+\tfrac18=\tfrac14$。
  - **改用排序后的点。** 令 $L=\min(U,V)$，$H=\max(U,V)$。把正方形沿对角线 $u=v$ 对折，$(u,v)$ 和 $(v,u)$ 两个等可能的点落到同一个 $(l,h)$ 上，所以 $(L,H)$ 在三角形 $\{0<l<h<1\}$ 上均匀，密度是 $2$，不是 $1$。从面积看也一样：这个三角形面积只有 $\tfrac12$，均匀密度为 $1/\tfrac12=2$。面积 $\tfrac18$ 乘密度 $2$，得 $\tfrac14$。题目 Hint 里那句 “make sure … Uniform over some region” 提醒的就是这个密度。
- 结果恰好少了一个因子 $2=2!$，这是混淆有序和无序的典型症状。图 5(b) 的多项式系数是同一个坑的升级版。

**(b)** 原话：“第二问我没明白什么时候他才能够稳定站立。”

这一问难在把文字翻译成数学事件，计算反而简单。缺的是一条物理判据：**用几个点把刚体支撑在水平面上时，它站得稳，当且仅当重心的竖直投影落在支撑点围成的凸多边形（支撑多边形）内。** 判据还没写出来就开始算，不知道该求哪个事件的概率，自然无从下手。

#### 正确的思路和解法

##### (a) 折棍成三角形

先看三角形条件。三段满足 $a+b+c=1$，三角不等式 $a<b+c$ 等价于 $a<1-a$，即 $a<\tfrac12$。三条边都这样要求，就是 Hint 里的“三段都小于 $\tfrac12$”。

![[stat110-stick-break-regions.svg]]

**方法一：正方形加对称。** $(U,V)$ 在单位正方形上均匀，密度为 $1$。在 $U<V$ 的一半里，三段是 $U$、$V-U$、$1-V$，条件是 $U<\tfrac12$、$V-U<\tfrac12$、$V>\tfrac12$。这三个不等式围成顶点为 $(0,\tfrac12)$、$(\tfrac12,\tfrac12)$、$(\tfrac12,1)$ 的三角形，面积为 $\tfrac18$。$V<U$ 的一半同理，面积也是 $\tfrac18$。所以

$$P(\text{能成三角形})=\frac18+\frac18=\frac14.$$

**方法二：次序统计量（把样本从小到大排好后的值）。** $(L,H)$ 在 $\{0<l<h<1\}$ 上的密度为 $2$。条件是 $L<\tfrac12$、$H-L<\tfrac12$、$H>\tfrac12$，区域面积为 $\tfrac18$，所以概率为 $2\times\tfrac18=\tfrac14$。也可以用面积比来算：$\tfrac{1/8}{1/2}=\tfrac14$。

**方法三（可选的几何视角）：等边三角形，不用微积分。** 先看 $(a,b)=(L,\,H-L)$。这是 $(L,H)$ 的线性变换，雅可比行列式为 $1$，只做均匀的拉伸和倾斜，所以 $(a,b)$ 仍在一个三角形上均匀。再令 $c=1-a-b$，把 $(a,b)$ 平面上的三角形搬到平面 $a+b+c=1$ 上，各处面积只差同一个常数倍。因此三段长度 $(a,b,c)$ 在三角形 $\{a+b+c=1,\ a,b,c\ge 0\}$ 上均匀。

把这个三角形画成高为 $1$ 的等边三角形。由 Viviani 定理，三角形内任一点到三边的距离之和等于高 $1$，所以每个点恰好对应一种折法：三个距离就是三段长度。$a\ge\tfrac12$ 表示点离边 $a$ 至少半个高，也就是落在边 $a$ 对面那个顶点处的小三角形里。这个小三角形与原三角形相似，相似比为 $\tfrac12$，面积占 $\tfrac14$。三个角上各去掉一个这样的小三角形，剩下的就是连接三边中点的中位线三角形，占总面积的 $1-3\cdot\tfrac14=\tfrac14$。

##### (b) 圆桌的三条腿

**第一步：物理判据。** 建模假设是：桌面质量均匀，忽略桌腿质量，三条腿等长且竖直，地面水平。于是整张桌子的重心投影就是圆心 $O$，支撑多边形就是三条腿围成的三角形。

- $O$ 在三角形内：每条边的外侧都没有重心，桌子站得稳。
- $O$ 在三角形外：总有一条边（经过两条腿的直线）把 $O$ 和第三条腿分在两侧。重力对这条边产生力矩，而那一侧没有腿顶住，桌子会绕这条边翻倒。
- $O$ 恰好落在边上的概率为 $0$，不必考虑。

**第二步：翻译成可计算的事件。** 分三小步：

1. **$O$ 在内接三角形内，等价于三角形是锐角三角形。** 外接圆圆心在锐角三角形内部，在直角三角形斜边的中点上，在钝角三角形外部。
2. **锐角，等价于每段弧都小于半圈。** 圆周角定理：内接三角形的每个内角，等于它对边所对的那段弧（不含该顶点）的圆心角的一半。内角小于 $90^\circ$，当且仅当那段弧小于 $180^\circ$，即小于半圈。
3. **三段弧都小于半圈，等价于三条腿不在同一个半圆里。** 三条腿把圆周分成三段弧。若某段空弧至少有半圈，三条腿就挤在剩下不超过半圈的范围里；反过来，若三条腿都在某个半圆里，半圆以外的那段空弧就至少有半圈。

合起来：

$$O\text{ 在三角形内}\iff\text{三角形是锐角三角形}\iff\text{三段弧都小于半圈}\iff\text{三条腿不在同一个半圆里}.$$

![[stat110-table-legs-semicircle.svg]]

**第三步：计算。**

**方法一：化成折棍。** 圆有旋转对称性，可以把第一条腿放在位置 $0$。沿顺时针方向，把周长为 $1$ 的圆周从这里剪开拉直，得到一根长为 $1$ 的棍。另两条腿是棍上两个独立的均匀点，三段弧就是棍的三段。站得稳要求三段都小于 $\tfrac12$，这正是 (a) 的条件，所以

$$P(\text{站得稳})=\frac14.$$

**方法二：数“同一个半圆”。** 记 $A_i$ 为事件“从第 $i$ 条腿出发顺时针走半圈，另两条腿都在这半圈内”。另两条腿各自独立地以 $\tfrac12$ 的概率落在这半圈里，所以 $P(A_i)=(\tfrac12)^2=\tfrac14$。

三条腿在同一个半圆里，当且仅当某个 $A_i$ 发生。如果三条腿在某个半圆里，取其中沿顺时针方向排在最前面的那条腿 $i$，从它出发顺时针走半圈就能盖住另两条，即 $A_i$ 发生。反过来，$A_i$ 发生就说明三条腿在同一个半圆里。

再看这些事件为何几乎互斥。若 $A_1,A_2$ 同时发生，从腿 1 顺时针到腿 2 的弧不超过半圈，从腿 2 顺时针到腿 1 的弧也不超过半圈。两段合起来是整圈，所以都恰好等于半圈，这种情况的概率为 $0$。因此

$$P(\text{同一半圆})=3\cdot\frac14=\frac34,\qquad P(\text{站得稳})=1-\frac34=\frac14.$$

推广到 $n$ 条腿（$n\ge 3$）：此时 $P(A_i)=(\tfrac12)^{n-1}$，同样的计数给出站稳的概率 $1-\dfrac{n}{2^{n-1}}$。

#### 以后如何避免

1. 两个“独立均匀点”是带标签的。写“左截点、右截点”之前先问自己：是不是加了 $U<V$ 这个条件？如果加了，要么乘 $2$，要么改用次序统计量并取密度 $2$。
2. 用面积比算概率之前，先写出点所在的区域及其密度（等于 $1/\text{区域面积}$），确认分布确实是均匀的。
3. 用对称性检查有没有漏掉镜像情形。交换 $U,V$ 既不改变它们的联合分布，也不改变“能成三角形”这个事件。所以只在 $U<V$ 一侧积分，得到的是 $P(\text{成三角形},\,U<V)=\tfrac18$，还要加上镜像的 $V<U$ 一侧。
4. 文字或物理条件先写成数学事件，再动手计算。例如：站稳 → $O$ 在三角形内 → 三段弧都小于 $\tfrac12$。
5. 同一道题的两问，常常是同一个模型换了外观。把圆周剪开，就是一根棍。

#### 练手题

3.1 先在均匀随机点处把棍折成两段，再在均匀随机点处把**较长的那段**折一次。三段能拼成三角形的概率是多少？

3.2 四条腿独立均匀地装在圆桌边缘上（四条腿围成一个凸四边形）。圆心落在四边形内的概率是多少？

3.3 把棍在两个独立均匀点处折成三段，求最短段的期望长度。

> [!success]- 提示与答案
> **3.1** 答案是 $2\ln 2-1\approx 0.386$，不是 $\tfrac14$。这是一个“破坏条件”的变式：三段不再均匀落在等边三角形上，面积比不能用。设较长段 $\ell=\max(U,1-U)\sim\operatorname{Unif}(\tfrac12,1)$，短段 $1-\ell<\tfrac12$ 自动满足条件。再在 $V\ell$ 处折长段（$V\sim\operatorname{Unif}(0,1)$），需要 $V\ell<\tfrac12$ 且 $(1-V)\ell<\tfrac12$，即 $1-\tfrac1{2\ell}<V<\tfrac1{2\ell}$。给定 $\ell$ 时，条件概率是这个区间的长度 $\tfrac1\ell-1$。$\operatorname{Unif}(\tfrac12,1)$ 的密度为 $2$，所以答案是 $\int_{1/2}^{1}\left(\tfrac1\ell-1\right)\cdot 2\,d\ell=2\ln2-1$。
>
> **3.2** 圆心在凸包内，等价于四条腿不在同一个半圆里，概率为 $1-\tfrac{4}{2^3}=\tfrac12$。
>
> **3.3** 答案是 $\tfrac19$。在等边三角形图里，“三段都大于 $t$”是一个缩小的相似三角形。令 $a'=a-t$，$b'=b-t$，$c'=c-t$，则 $a',b',c'\ge 0$ 且 $a'+b'+c'=1-3t$：形状不变，尺寸缩成 $1-3t$ 倍（$0\le t\le\tfrac13$）。面积按相似比的平方缩小，所以 $P(\min>t)=(1-3t)^2$，$E[\min]=\int_0^{1/3}(1-3t)^2\,dt=\tfrac19$。

---

## 图 3

![[stat110-joint-pdf-page-03.png]]

### 4｜图 3 · 第 2 题：三角形上的均匀点

> [!question] 题目
> **2.** Let $(X,Y)$ be a uniformly random point in the triangle in the plane with vertices $(0,0),(0,1),(1,0)$. Find the joint PDF of $X$ and $Y$, the marginal PDF of $X$, and the conditional PDF of $X$ given $Y$.

题意：$(X,Y)$ 在顶点为 $(0,0)$、$(0,1)$、$(1,0)$ 的三角形内均匀分布。求联合 PDF、$X$ 的边缘 PDF，以及给定 $Y$ 时 $X$ 的条件 PDF。

#### 我犯的错

- 原话：“我对 joint pdf 和 marginal 容易产生幻觉，误以为 X 的 marginal 就是对应线的长度；对于给定 Y 的情况，我又以为是 y 确定，截出来的 x 的长度。”
- 联合 PDF：自述没说这一步算错，但“对 joint pdf … 容易产生幻觉”说明问题从联合 PDF 就开始了。联合 PDF 的高度 $2=1/\text{面积}$ 没有被当作它的一部分，到求边缘和条件时就被丢掉了。

**边缘：漏乘了密度的高度。** 在 $X=x$ 处竖切，线段长 $1-x$，但这只说明截面有多长，还要乘每一点的密度 $2$。“边缘等于截线长度”这条经验来自面积恰为 $1$ 的区域，比如单位正方形，那里密度正好是 $1$。把它搬到面积为 $\tfrac12$ 的三角形上就错了。验算一下就能发现：$\int_0^1(1-x)\,dx=\tfrac12\neq 1$。

**条件：错了两处。**

1. 条件 PDF 是 $x$ 的**函数**，描述在 $Y=y$ 这条横线上 $X$ 怎么分布。“长度 $1-y$”只是一个数，不是分布。
2. 长度应该放在**分母**。在长为 $L$ 的线段上均匀分布，密度是 $1/L$：线段越长，每一点越“薄”。所以 $f_{X\mid Y}(x\mid y)=\tfrac{1}{1-y}$，而不是 $1-y$。

**统一画面（见开头的蛋糕）。** 这里的联合 PDF 是底面为三角形、高为 $2$ 的平顶蛋糕。边缘等于截面面积，即高乘长；条件等于截面形状除以截面面积。本题的边缘是 $2(1-x)$，条件是 $\tfrac{2}{2(1-y)}$。

![[stat110-triangle-cake-slices.svg]]

#### 正确的思路和解法

**联合 PDF。** 三角形面积为 $\tfrac12$，所以

$$f_{X,Y}(x,y)=2\cdot\mathbf 1\{x\ge 0,\ y\ge 0,\ x+y\le 1\}.$$

**$X$ 的边缘 PDF。** 固定 $x\in[0,1]$，$y$ 的范围是 $0$ 到 $1-x$：

$$f_X(x)=\int_0^{1-x}2\,dy=2(1-x),\qquad 0\le x\le 1,\quad\text{其余为 }0.$$

自检：$\int_0^1 2(1-x)\,dx=1$。由对称性，$f_Y(y)=2(1-y)$，$0\le y\le 1$，其余为 $0$。

**给定 $Y$ 时 $X$ 的条件 PDF。** 对 $0\le y<1$（$y=1$ 时 $f_Y(1)=0$，条件密度没有定义），

$$f_{X\mid Y}(x\mid y)=\frac{f_{X,Y}(x,y)}{f_Y(y)}=\frac{2}{2(1-y)}=\frac{1}{1-y},\qquad 0\le x\le 1-y,\quad\text{其余为 }0.$$

即 $X\mid Y=y\sim\operatorname{Unif}(0,1-y)$。

**自检。** 条件 PDF 对 $x$ 积分为 $1$。再用 Adam 定律（重期望公式 $E[X]=E\big[E[X\mid Y]\big]$）验证。均匀分布的均值在区间中点，所以 $E[X\mid Y]=\tfrac{1-Y}{2}$，$E[X]=\tfrac{1-E[Y]}{2}$。由对称性 $E[Y]=E[X]$，解 $E[X]=\tfrac{1-E[X]}{2}$ 得 $E[X]=\tfrac13$，与直接积分 $\int_0^1 x\cdot 2(1-x)\,dx=\tfrac13$ 一致。

**附带结论。** $X$ 与 $Y$ 不独立。给定 $Y=y$ 后，$X$ 的取值范围随 $y$ 改变，因为支撑区域不是矩形。

#### 以后如何避免

1. 边缘等于 $\int f_{X,Y}\,dy$，不等于截线长度。均匀分布下，它是高度乘长度。
2. 条件等于联合除以边缘。答案要写成“关于 $x$ 的函数，加上 $x$ 的范围”，$y$ 只是参数。
3. 每写出一个 PDF 就积一次分，检查是否为 $1$。条件 PDF 要对 $x$ 积分。
4. 用量纲检查：一维密度的单位是“1/长度”，二维密度的单位是“1/长度²”。$f_X=2(1-x)$ 里的常数 $2=1/\text{面积}$ 带着“1/长度²”，乘上长度 $1-x$ 正好是“1/长度”。条件密度 $\tfrac{1}{1-y}$ 也是“1/长度”；$1-y$ 本身是长度，量纲不对。
5. 区域面积不是 $1$ 时，先写出高度 $c=1/\text{面积}$。

#### 练手题

4.1 仍用本题的分布。求 $E[X\mid Y=y]$，用 Adam 定律求 $E[X]$，再用 $f_X$ 直接验证。

4.2 设 $(X,Y)$ 在顶点为 $(0,0)$、$(2,0)$、$(0,1)$ 的三角形上均匀。求 $f_X$ 和 $f_{X\mid Y}$。这里区域面积恰为 $1$，“边缘等于截线长度”碰巧成立。那条件 PDF 呢？

4.3 联合 PDF 为 $f(x,y)=6x$，区域为 $x,y\ge 0$、$x+y\le 1$。求 $f_Y$ 和 $f_{X\mid Y}(x\mid y)$。

> [!success]- 提示与答案
> **4.1** $E[X\mid Y=y]=\tfrac{1-y}{2}$。由 Adam 定律，$E[X]=\tfrac{1-E[Y]}{2}$；再由对称性 $E[Y]=E[X]$，解得 $E[X]=\tfrac13$。直接算也得 $\int_0^1 x\cdot 2(1-x)\,dx=\tfrac13$。
>
> **4.2** 面积为 $1$，密度为 $1$，所以 $f_X(x)=1-\tfrac{x}{2}$，$0\le x\le 2$，其余为 $0$，在数值上确实等于截线长度。但条件 PDF 是：对 $0\le y<1$，$f_{X\mid Y}(x\mid y)=\tfrac{1}{2(1-y)}$，$0\le x\le 2(1-y)$，其余为 $0$。它仍然是长度的倒数，而不是长度。
>
> **4.3** 这里密度不是常数，“高乘长”不再适用，只能老老实实积分。$f_Y(y)=\int_0^{1-y}6x\,dx=3(1-y)^2$，$0\le y\le 1$，其余为 $0$。对 $0\le y<1$，$f_{X\mid Y}(x\mid y)=\tfrac{6x}{3(1-y)^2}=\tfrac{2x}{(1-y)^2}$，$0\le x\le 1-y$，其余为 $0$。

---

## 图 4

![[stat110-joint-pdf-page-04.png]]

### 5｜图 4 · 第 3 题：两个独立指数变量之差的绝对值

> [!question] 题目
> **3.** Let $X,Y$ be i.i.d. $\operatorname{Expo}(\lambda)$. Find $E\lvert X-Y\rvert$ in two ways: (a) using a 2-D LOTUS and (b) using the memoryless property without any calculus.

题意：$X,Y$ i.i.d. $\operatorname{Expo}(\lambda)$。分别用 2D LOTUS 和无记忆性（不用微积分）求 $E\lvert X-Y\rvert$。

#### 我犯的错

- (a) 未出错，供参考。
- (b) 原话：“我没能理解怎么用无记忆性去做这道题。”

1. **把无记忆性只当成单变量公式。** 只记住了 $P(X>s+t\mid X>s)=P(X>t)$，没把它当成“重启”工具。它真正好用的说法是：**第一个事件发生的那一刻，另一个还没响的指数时钟和新的一样。**
2. **没把 $\lvert X-Y\rvert$ 翻译成等待时间。** $\lvert X-Y\rvert=\max-\min$，意思是“第一个到达之后，还要再等多久第二个才到达”。这样一翻译，答案就是一段全新的 $\operatorname{Expo}(\lambda)$ 等待时间，均值为 $1/\lambda$。
3. **隐藏的难点。** 这里“重启”的时刻是随机的 $\min(X,Y)$，不是固定的 $s$。处理办法是先给定 $X=x$，把它变成固定的数，再用独立性。下面的解法会写出这一步。

#### 正确的思路和解法

**(a) 2D LOTUS。** 由对称性，只算 $y>x$ 那一半再乘 $2$：

$$E\lvert X-Y\rvert=2\int_0^\infty \lambda e^{-\lambda x}\left[\int_x^\infty (y-x)\,\lambda e^{-\lambda y}\,dy\right]dx.$$

内层令 $t=y-x$：

$$\int_0^\infty t\,\lambda e^{-\lambda(x+t)}\,dt=e^{-\lambda x}\int_0^\infty t\,\lambda e^{-\lambda t}\,dt=e^{-\lambda x}\cdot\frac1\lambda,$$

最后一个积分是 $\operatorname{Expo}(\lambda)$ 的均值 $\tfrac1\lambda$。

代回外层：

$$E\lvert X-Y\rvert=2\int_0^\infty \lambda e^{-\lambda x}\cdot\frac{e^{-\lambda x}}{\lambda}\,dx=2\int_0^\infty e^{-2\lambda x}\,dx=\frac1\lambda.$$

内层结果 $e^{-\lambda x}\cdot\tfrac1\lambda$ 等于 $P(Y>x)\cdot E[Y-x\mid Y>x]$。可见这一步积分已经用微积分的形式把无记忆性算了出来：不管 $x$ 是多少，剩余时间的均值都是 $1/\lambda$。

**(b) 无记忆性。** 把 $X,Y$ 想成同时点亮的两只灯泡的寿命，$\lvert X-Y\rvert$ 是两次熄灭之间的时间间隔。在 $\min(X,Y)$ 时刻，一只灯泡熄灭。另一只还亮着，由无记忆性，它的剩余寿命仍是 $\operatorname{Expo}(\lambda)$，与它已经亮了多久无关。所以

$$\lvert X-Y\rvert\sim\operatorname{Expo}(\lambda),\qquad E\lvert X-Y\rvert=\frac1\lambda.$$

为什么能在随机时刻 $\min(X,Y)$ 重启？以 $X<Y$ 为例。先给定 $X=x$，这是一个固定的数。由独立性，$Y$ 的分布不受影响；再由无记忆性，

$$P(Y-X>t\mid X=x,\ Y>X)=P(Y>x+t\mid Y>x)=e^{-\lambda t}.$$

结果里没有 $x$，所以无论第一只灯泡何时熄灭，剩余等待时间都是 $\operatorname{Expo}(\lambda)$。$X>Y$ 的情形对称。

**不靠无记忆性的交叉验证。** 先求最小值的分布：对 $t\ge 0$，由独立性 $P(\min(X,Y)>t)=P(X>t)P(Y>t)=e^{-2\lambda t}$，所以 $\min(X,Y)\sim\operatorname{Expo}(2\lambda)$，$E[\min]=\tfrac1{2\lambda}$。再用恒等式 $\max+\min=X+Y$，得到 $\lvert X-Y\rvert=\max-\min=X+Y-2\min(X,Y)$。由线性性，

$$E\lvert X-Y\rvert=\frac1\lambda+\frac1\lambda-2\cdot\frac1{2\lambda}=\frac1\lambda.$$

这一步只用了独立性和线性性，与上面的无记忆性论证互不依赖。

这个方法得到的比题目要求的更多：它给出了 $\lvert X-Y\rvert$ 的整个分布，所以还有 $\operatorname{Var}\lvert X-Y\rvert=\tfrac1{\lambda^2}$。

#### 以后如何避免

1. 看到指数分布，再看到“差”、“还要等多久”、“剩余时间”或“$\max/\min$”，先想无记忆性。
2. 把代数量翻译成故事里的时间：$\lvert X-Y\rvert=\max-\min$，即第一个之后还要等多久。
3. 用无记忆性时，写明在哪个时刻重启，以及为什么可以重启（独立性加无记忆性）。
4. 用 $\lvert X-Y\rvert=X+Y-2\min(X,Y)$ 这类恒等式做一次独立的交叉验证。

#### 练手题

5.1 设 $X\sim\operatorname{Expo}(\lambda_1)$，$Y\sim\operatorname{Expo}(\lambda_2)$，二者独立。用无记忆性求 $E\lvert X-Y\rvert$。

5.2 三只寿命 i.i.d. $\operatorname{Expo}(\lambda)$ 的灯泡同时点亮。求最后一只熄灭时刻的期望。

5.3 设 $X,Y$ i.i.d. $\operatorname{Expo}(\lambda)$。说明 $\min(X,Y)$ 与 $\lvert X-Y\rvert$ 独立，并求 $E\big[\min(X,Y)\cdot\lvert X-Y\rvert\big]$。

> [!success]- 提示与答案
> **5.1** 先看谁先响：$P(X<Y)=\int_0^\infty\lambda_1e^{-\lambda_1x}\,e^{-\lambda_2x}\,dx=\tfrac{\lambda_1}{\lambda_1+\lambda_2}$，速率大的时钟更可能先响。$X$ 先响后，$Y$ 的剩余时间为 $\operatorname{Expo}(\lambda_2)$；$Y$ 先响后，$X$ 的剩余时间为 $\operatorname{Expo}(\lambda_1)$。所以 $E\lvert X-Y\rvert=\tfrac{\lambda_1}{\lambda_1+\lambda_2}\cdot\tfrac1{\lambda_2}+\tfrac{\lambda_2}{\lambda_1+\lambda_2}\cdot\tfrac1{\lambda_1}=\tfrac{\lambda_1^2+\lambda_2^2}{\lambda_1\lambda_2(\lambda_1+\lambda_2)}$。取 $\lambda_1=\lambda_2$ 时，退化为 $\tfrac1\lambda$。
>
> **5.2** 分三段等待：第一只熄灭要等三个独立 $\operatorname{Expo}(\lambda)$ 的最小值，即 $\operatorname{Expo}(3\lambda)$（理由同正文求 $\min$ 的那一行）；由无记忆性，第二段等 $\operatorname{Expo}(2\lambda)$，第三段等 $\operatorname{Expo}(\lambda)$。期望为 $\tfrac1{3\lambda}+\tfrac1{2\lambda}+\tfrac1\lambda=\tfrac{11}{6\lambda}$。
>
> **5.3** 在 $\min$ 时刻，另一只的剩余时间是全新的 $\operatorname{Expo}(\lambda)$，不依赖 $\min$ 的取值，所以二者独立。期望为 $E[\min]\cdot E\lvert X-Y\rvert=\tfrac1{2\lambda}\cdot\tfrac1\lambda=\tfrac1{2\lambda^2}$。

---

## 图 5

![[stat110-joint-pdf-page-05.png]]

### 6｜图 5 · 第 6 题：泊松过程中的邮件计数

> [!question] 题目
> **6.** Emails arrive in an inbox according to a Poisson process with rate $\lambda$ (so the number of emails in a time interval of length $t$ is distributed as $\operatorname{Pois}(\lambda t)$, and the numbers of emails arriving in disjoint time intervals are independent). Let $X,Y,Z$ be the numbers of emails that arrive from 9 am to noon, noon to 6 pm, and 6 pm to midnight (respectively) on a certain day.
>
> (a) Find the joint PMF of $X,Y,Z$.
>
> (b) Find the conditional joint PMF of $X,Y,Z$ given that $X+Y+Z=36$.
>
> (c) Find the conditional PMF of $X+Y$ given that $X+Y+Z=36$, and find $E(X+Y\mid X+Y+Z=36)$ and $\operatorname{Var}(X+Y\mid X+Y+Z=36)$ (conditional expectation and conditional variance given an event are defined in the same way as expectation and variance, using the conditional distribution given the event in place of the unconditional distribution).

题意：邮件按速率 $\lambda$ 的泊松过程到达。$X,Y,Z$ 分别是 9 点到正午、正午到 18 点、18 点到午夜收到的邮件数，三段时长依次为 3、6、6 小时，共 15 小时。

#### 我犯的错

- (a) 未出错，供参考。
- (b) 原话：“我对组合理解不够深入，这道题我做第二问的时候一直思考要不要乘上系数 36!/(x!y!z!)，也就是排序问题。”
- (c) 原话：“做第三问的时候我没能从表达式看出来他是多项分布，是硬算的。”

**(b) 的误解：把系数当成需要“凭感觉决定”的一步。**

1. 按定义算 $P(A\mid B)=P(A\cap B)/P(B)$，系数会**自己出现**：分母 $P(X+Y+Z=36)$ 里有 $36!$，分子的三个泊松 PMF 各带一个 $x!$、$y!$、$z!$。根本不需要决定乘不乘。
2. 系数的组合含义如下。已知总共 36 封邮件，给它们随机编上号，编号与到达时刻无关。三段时长为 3、6、6 小时，分别占 15 小时的 $\tfrac15$、$\tfrac25$、$\tfrac25$，每封邮件独立地以这些概率落入三个时段（理由见下文的故事解释）。事件 $\{X=x,Y=y,Z=z\}$ 只记录每个时段的**数量**，不记录是**哪几封**。“哪几封”的分法共有 $\tfrac{36!}{x!\,y!\,z!}$ 种，每种的概率都是 $(\tfrac15)^x(\tfrac25)^y(\tfrac25)^z$。因此，只要问的是计数，就要乘这个系数。只有问“编号 1 到 7 的邮件在上午、其余在……”这种指定编号的具体分配时，才不乘。
3. 这和图 2(a) 是同一个坑：带标签的结果与只看数量的结果。
4. 自检方法：如果不乘系数，把所有 $(x,y,z)$ 的概率加起来不等于 $1$。也可以看小例子。总数为 $2$ 时，$P(X=1,Y=1\mid 2\text{ 封})=2\cdot\tfrac15\cdot\tfrac25=\tfrac4{25}$。因子 $2$ 来自“1 号在上午、2 号在下午”和反过来这两种分配。

**(c) 的误解：只记住了分布的名字，没记住它长什么样。** 多项分布的模板是

$$\frac{n!}{x_1!\cdots x_k!}\,p_1^{x_1}\cdots p_k^{x_k},\qquad \sum x_i=n,\quad \sum p_i=1.$$

没认出 (b) 的结果符合这个模板，就想不到“合并类别”这一性质，只能对 $x+y=k$ 逐项硬加。其实那个和就是一次二项式定理。更进一步，这一问甚至不需要 (b)：把 $X+Y$ 看作 9 小时内的计数，直接套“泊松给定总数服从二项分布”即可。

#### 正确的思路和解法

按惯例把 $\lambda$ 理解为每小时的到达速率。三段时长为 3、6、6，所以 $X\sim\operatorname{Pois}(3\lambda)$，$Y\sim\operatorname{Pois}(6\lambda)$，$Z\sim\operatorname{Pois}(6\lambda)$。三段时间不相交，所以三者独立。

**(a)** 联合 PMF 是三个泊松 PMF 的乘积。对非负整数 $x,y,z$，

$$P(X=x,Y=y,Z=z)=\frac{e^{-3\lambda}(3\lambda)^x}{x!}\cdot\frac{e^{-6\lambda}(6\lambda)^y}{y!}\cdot\frac{e^{-6\lambda}(6\lambda)^z}{z!}=\frac{e^{-15\lambda}\,\lambda^{x+y+z}\,3^x\,6^{y+z}}{x!\,y!\,z!}.$$

**(b)** 记 $T=X+Y+Z$。它是 9 点到午夜这 15 小时内的总数，所以 $T\sim\operatorname{Pois}(15\lambda)$；也可以说，独立泊松变量之和仍是泊松，参数相加。对满足 $x+y+z=36$ 的非负整数，事件 $\{X=x,Y=y,Z=z\}$ 已经蕴含 $T=36$，所以条件概率定义里的分子 $P(X=x,Y=y,Z=z,T=36)$ 就等于 $P(X=x,Y=y,Z=z)$；$x+y+z\neq 36$ 时条件概率为 $0$。于是

$$
\begin{aligned}
P(X=x,Y=y,Z=z\mid T=36)
&=\frac{P(X=x,Y=y,Z=z)}{P(T=36)}
=\frac{e^{-15\lambda}\lambda^{36}\,3^x6^y6^z/(x!\,y!\,z!)}{e^{-15\lambda}(15\lambda)^{36}/36!}\\[2pt]
&=\frac{36!}{x!\,y!\,z!}\left(\frac{3}{15}\right)^{x}\left(\frac{6}{15}\right)^{y}\left(\frac{6}{15}\right)^{z}
=\frac{36!}{x!\,y!\,z!}\left(\frac15\right)^{x}\left(\frac25\right)^{y}\left(\frac25\right)^{z}.
\end{aligned}
$$

推导中，$15^{36}=15^x\cdot15^y\cdot15^z$ 被拆给了三项，$\lambda$ 完全消掉。系数 $\tfrac{36!}{x!y!z!}$ 是从分母里自然出现的。所以

$$(X,Y,Z)\mid T=36\ \sim\ \operatorname{Mult}_3\!\left(36;\ \tfrac15,\tfrac25,\tfrac25\right).$$

故事解释：给定泊松过程在一段时间内到达了 $n$ 个，把这 $n$ 封邮件随机编号（编号与到达时刻无关）。按编号列出的到达时刻，相当于在这段时间上独立均匀撒的 $n$ 个点；按到达先后列出，则是这些点的次序统计量，彼此并不独立。所以每封带随机编号的邮件，独立地按时段长度的比例 $3:6:6$ 落入三个时段。

**(c)** 下面给出三种做法，答案相同。

**方法一：合并类别。** 把“上午”和“下午”并成一类，概率相加：$\tfrac15+\tfrac25=\tfrac35$。所以

$$X+Y\mid T=36\ \sim\ \operatorname{Bin}\!\left(36,\tfrac35\right).$$

**方法二：在泊松层面合并，可以跳过 (b)。** $W=X+Y\sim\operatorname{Pois}(9\lambda)$，与 $Z\sim\operatorname{Pois}(6\lambda)$ 独立。泊松变量在给定总数时服从二项分布，所以 $W\mid W+Z=36\sim\operatorname{Bin}\!\left(36,\tfrac{9\lambda}{15\lambda}\right)=\operatorname{Bin}\!\left(36,\tfrac35\right)$。

**方法三：硬算，也能看出二项分布。** 设 $k=x+y$，则 $z=36-k$。分子分母同乘 $k!$，得 $\dfrac{36!}{x!\,(k-x)!\,(36-k)!}=\dbinom{36}{k}\dbinom{k}{x}$：

$$
\begin{aligned}
P(X+Y=k\mid T=36)
&=\sum_{x=0}^{k}\frac{36!}{x!\,(k-x)!\,(36-k)!}\left(\frac15\right)^{x}\left(\frac25\right)^{k-x}\left(\frac25\right)^{36-k}\\
&=\binom{36}{k}\left(\frac25\right)^{36-k}\underbrace{\sum_{x=0}^{k}\binom{k}{x}\left(\frac15\right)^{x}\left(\frac25\right)^{k-x}}_{=\left(\frac15+\frac25\right)^{k}\ \text{（二项式定理）}}
=\binom{36}{k}\left(\frac35\right)^{k}\left(\frac25\right)^{36-k}.
\end{aligned}
$$

结论：

$$P(X+Y=k\mid T=36)=\binom{36}{k}\left(\frac35\right)^{k}\left(\frac25\right)^{36-k},\qquad k=0,1,\dots,36,$$

$$E(X+Y\mid T=36)=36\cdot\frac35=\frac{108}{5}=21.6,\qquad \operatorname{Var}(X+Y\mid T=36)=36\cdot\frac35\cdot\frac25=\frac{216}{25}=8.64.$$

直觉检查：15 小时里共到 36 封，前 9 小时按比例分到 $36\cdot\tfrac{9}{15}=21.6$ 封。

#### 以后如何避免

1. 条件概率先按定义写成“联合概率 ÷ 条件事件的概率”，让系数自己出现，不靠记“要不要乘”。
2. 区分计数和序列：问自己“这个事件包含多少个带编号的具体结果？”只要多于一个，就要把它们的概率都加上。各个具体分配的概率相同时，才能简化成“一种分配的概率 × 分配数”。
3. 化简后对照模板。形如 $\tfrac{n!}{\prod x_i!}\prod p_i^{x_i}$、满足 $\sum x_i=n$ 和 $\sum p_i=1$ 的是多项分布；只有两类时就是二项分布。
4. 看到“合并几类”或“某几类之和”，用合并性质，或者直接回到泊松层面合并。
5. 自检三项：以总数为条件时，$\lambda$ 应该消失；概率之和为 $1$；期望应等于按比例分配的结果。

#### 练手题

6.1 仍用本题。求 $P(X=0\mid T=36)$ 和 $\operatorname{Cov}(X,Y\mid T=36)$。

6.2 设 $X\sim\operatorname{Pois}(\lambda_1)$，$Y\sim\operatorname{Pois}(\lambda_2)$，二者独立。求给定 $X+Y=n$ 时 $X$ 的条件分布。按定义推导一遍，看组合系数怎样自己出现。

6.3 掷一枚公平骰子 12 次。求：(i) 每个点数恰好出现 2 次的概率；(ii) “1 或 2”合计恰好出现 4 次的概率。

> [!success]- 提示与答案
> **6.1** 由合并类别，$X\mid T=36\sim\operatorname{Bin}(36,\tfrac15)$，所以 $P(X=0\mid T=36)=\left(\tfrac45\right)^{36}\approx 3.2\times10^{-4}$。协方差可以从 (c) 的方差反推。以下都在 $T=36$ 的条件下：$\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$。由合并类别，$X\sim\operatorname{Bin}(36,\tfrac15)$，$Y\sim\operatorname{Bin}(36,\tfrac25)$，方差分别为 $\tfrac{144}{25}$ 和 $\tfrac{216}{25}$；而 (c) 给出 $\operatorname{Var}(X+Y)=\tfrac{216}{25}$。所以 $\operatorname{Cov}(X,Y\mid T=36)=\tfrac12\left(\tfrac{216}{25}-\tfrac{144}{25}-\tfrac{216}{25}\right)=-\tfrac{72}{25}$，与多项分布的公式 $-np_ip_j=-36\cdot\tfrac15\cdot\tfrac25$ 一致。
>
> **6.2** 计算 $\dfrac{P(X=k)P(Y=n-k)}{P(X+Y=n)}=\dfrac{e^{-\lambda_1}\lambda_1^k/k!\cdot e^{-\lambda_2}\lambda_2^{n-k}/(n-k)!}{e^{-(\lambda_1+\lambda_2)}(\lambda_1+\lambda_2)^n/n!}=\binom nk p^k(1-p)^{n-k}$，其中 $p=\tfrac{\lambda_1}{\lambda_1+\lambda_2}$。所以 $X\mid X+Y=n\sim\operatorname{Bin}(n,p)$。
>
> **6.3** (i) 问的是每个点数的计数，要乘多项式系数：$\dfrac{12!}{(2!)^6}\cdot\dfrac{1}{6^{12}}\approx 0.00344$。(ii) 把“1 或 2”合并为一类，概率为 $\tfrac13$，答案是 $\binom{12}{4}\left(\tfrac13\right)^4\left(\tfrac23\right)^8\approx 0.238$。

---

## 错误模式总表

| # | 错误模式 | 出现在 | 误解本质 | 矫正动作与自检 |
|---|---|---|---|---|
| 1 | 边缘积分的上下限写不出，或写成矩形范围 | 图 1 第 1 题 (b)(c)；图 3 | 忘了联合 PDF 带着指示函数。上下限是固定外层变量后，那条线落在区域内的部分 | 写出 $\mathbf 1\{\cdot\}$；固定外层变量，解出内层变量的范围；结果再积一次应为 $1$ |
| 2 | 把边缘或条件 PDF 当成截线长度 | 图 3（图 1 第 1 题同源） | 联合密度在截线上恒定时，边缘是高度乘长度，条件是长度的倒数；两者都被当成了长度本身 | 用蛋糕模型：边缘是截面面积，条件是截面形状归一化；密度不恒定时老老实实积分。一维密度的量纲是 1/长度 |
| 3 | 不把 $g(X,Y)$ 当作一个随机变量，两条路混着走 | 图 1 第 2 题 | 以为由两个变量决定的量，就必须回到联合 PDF 才能算 | 先写“题目要什么”。只要期望就用 LOTUS；已有 $f_D$ 就只做一维积分，二选一 |
| 4 | 混淆有序与无序、带标签与只计数 | 图 2(a)；图 5(b) | 写“左截点、右截点”时偷偷加了条件；只问计数时，忘了“哪几个”有多种分法 | 问自己：交换标签后答案变不变？这个事件包含几个带编号的结果？据此乘 $2!$ 或 $\tfrac{n!}{\prod x_i!}$ |
| 5 | 用面积比之前没确认分布均匀 | 图 2(a)；练手 3.1（延伸变式） | 次序统计量的密度是 $2$ 而不是 $1$；练手 3.1 的折法使三段长度在三角形上不再均匀 | 先写实际密度与支撑；确认均匀后，才用 $c=1/\text{面积}$ 和面积比 |
| 6 | 认不出分布模板，只能硬算 | 图 5(c)（多项、二项）；图 1 第 2 题（进阶：认出 $\operatorname{Beta}(1,2)$） | 只记住分布的名字，没记住 PDF 或 PMF 的形状 | 化简后对照模板；用合并类别；记住泊松给定总数服从二项 |
| 7 | 不会把文字条件翻译成事件，不会用“重启” | 图 2(b)；图 4(b) | 物理判据（重心在支撑多边形内）和无记忆性（在随机时刻重启）没有落实为数学事件 | 动笔前先写“事件 = ……”；遇到指数分布先问“在哪个时刻重启” |

## 下次动笔前先写的三行

1. **点在哪里，密度多少？** 写出密度和支撑，并画出区域；均匀分布写成“常数 × 指示函数”。
2. **题目要的是什么？** 是分布、某个概率，还是期望或方差？据此决定用 LOTUS 还是先求分布。
3. **结果带不带标签？** 交换标签后答案是否不变？这个事件包含几个带编号的具体结果？

> [!note]- 待确认
> - 题目出处：按题号与内容推断为 Stat 110（Fall 2011）Strategic Practice 7 和 Homework 7，原图上没有标出。
> - 图 5 中 $\lambda$ 的时间单位按“每小时”理解。(b)(c) 的答案与 $\lambda$ 无关，不受影响。
> - 图 2(b) 的建模假设：桌面质量均匀，忽略桌腿质量，因此整桌重心投影在圆心；三条腿等长且竖直；地面水平。
> - 自述第 2 条中“而是两个”理解为：把 $\lvert X-Y\rvert$ 看成由 $X,Y$ 两个变量拼成的量，于是回到联合 PDF 上求期望。“直接硬算”按最常见的路径理解，即先求 $X-Y$ 的分布。
