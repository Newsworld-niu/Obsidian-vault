---
categories:
  - "[[Problems]]"
areas:
  - "[[Math]]"
course:
  - "[[Harvard Stat 110]]"
source: "Stat 110 Strategic Practice & HW（指示变量、概率方法、协方差）"
topics:
  - "[[Indicator Random Variables]]"
  - "[[Linearity of Expectation]]"
  - "[[Covariance]]"
  - "[[Hypergeometric Distribution]]"
  - "[[Probabilistic Method]]"
  - "[[Order Statistics]]"
status: review
created: 2026-12-01
updated: 2026-12-01
error_types:
  - 想不到 story
  - 概念理解偏差
  - 做复杂了
  - 判断证明出错
mastery: 2
last_reviewed:
---

# Stat 110 指示变量、协方差与概率方法｜错题反思

> [!example] ✍️ 闭卷重做
> - **图 1 · 第 7 题**：设 $X$ 服从参数为 $b,w,n$ 的超几何分布（记 $N=w+b$，$p=w/N$，$q=1-p$）。(a) 不做繁琐计算，直接求 $E\binom{X}{2}$；(b) 利用 (a) 推导出 $\operatorname{Var}(X)=\frac{N-n}{N-1}npq$ → [[#1｜图 1 · 第 7 题：超几何分布的 $E\binom X2$ 与方差]]
> - **图 2 · 第 1 题**：称长为 $n$ 的二进制串集合 $S$ 为 *$k$-complete*，若对任意 $1\le i_1<\dots<i_k\le n$ 及任意长为 $k$ 的二进制串 $b_1\dots b_k$，都存在 $s\in S$ 使其在这些位置上的取值恰好等于 $b_1\dots b_k$。证明：若 $\binom{n}{k}2^k(1-2^{-k})^m<1$，则存在大小至多为 $m$ 的 $k$-complete 集合 → [[#2｜图 2 · 第 1 题：k-complete 的二进制串集合]]
> - **图 3 · 第 3 题**：将圆周涂成红蓝两色，其中 $2/3$ 为红色、$1/3$ 为蓝色。证明：无论涂色方式多复杂，总存在一个圆内接正方形，其四个顶点中至少有三个落在红色上 → [[#3｜图 3 · 第 3 题：涂色圆周上的内接正方形]]
> - **图 4 · 第 4 题**：平面上指定 10 个点，现有 10 枚半径相同的圆形硬币。证明：总可以把这 10 枚硬币互不重叠地摆在平面上，盖住全部 10 个点 → [[#4｜图 4 · 第 4 题：十枚硬币盖住十个点（图 3 的补充习题）]]
> - **图 5 · 第 1 题**：在 110 人的群体中（假设无 2 月 29 日、其余 365 天等可能且各人生日独立），设 $X$ 为不同生日的天数，求 $X$ 的期望与方差 → [[#5｜图 5 · 第 1 题：110 人的不同生日数]]
> - **图 6–7 · 第 2 题**：科学家进行两次独立标准正态测量，求两者中较大值与较小值的相关系数 → [[#6｜图 6–7 · 第 2 题：两次正态测量中较大值与较小值的相关系数]]
> - **图 8–9 · 第 7 题**：$n$ 个节点的无向无自环随机网络中，三角形指大小为 3 的 clique。(a) 原图未给出；(b) 对 (a) 中的随机网络（每对节点独立等概率连边），求三角形个数的方差（用 $n$ 表示）→ [[#7｜图 8–9 · 第 7 题：随机网络中三角形个数的方差]]
> 
> 先别往下看，自己做一遍；做完更新 `last_reviewed`，做错就把 `mastery` 调低。

原题共九张图，下文“图 1”到“图 9”按顺序对应。图 7 是图 6 一种解法的片段，图 8 和图 9 是同一道题的题设和 (b) 问。从内容看，题目出自 Harvard Stat 110（Fall 2011）的 Strategic Practice 与 Homework，涉及指示变量（Ch 4）、概率方法（Ch 4.9）和协方差（Ch 7.3）。原图没有标出是第几套，见文末“待确认”。

配套讲义：[[Stat110-00-L1-L15-期中学习笔记]]（第 9、10 讲：基本桥梁与期望线性性）、[[Stat110-02-Ch7-联合分布与多元正态]]（2.4 节协方差与一般和方差；2.5 节指示变量方差，含超几何方差的课堂推导）、[[Stat110-03-Ch8-变量替换卷积与次序统计量]]（延伸专题 L22：概率方法；次序统计量）、[[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]（Markov 不等式）。上一次复盘 [[Stat 110 多元分布与联合 PDF 错题反思]] 讲过 LOTUS、$\lvert X-Y\rvert=\max-\min$ 和“同一个量只走一条路”，本篇有几处会链回去。

正文把七道题按出现顺序编为第 1–7 节。练手题编号的第一位就是节号，例如练手 3.1 属于第 3 节（图 3）。

## 自我反思（原话）

```
1.图一:对于第一问没有思考正确, 当时想的是把(X 2)拆开来看, 没想到对每一次选择求期望
2.图二:第一次接触存在性问题, 不知道该怎么证, 同时也没想到先对单个事件分析, 再整体求概率之和
3.图三:没想到期望, 还是在尝试用概率来解答
4.图四:作为图三的补充习题
5.图五:
第一:将365天拆成指示变量时的p当成了110/365
第二:求Var时认为指示变量独立, 忽略了Cov
6.图六:做复杂了, 忽视了ML=XY, EM+EL=E(X+Y)=E(X)+EY, 求VarM和VarL也搞复杂了, 图七是简单一点的做法
7.图八图九:拆成指示变量之后, 算错了需要Cov的指示变量的数量, 我算的是3/2(n 3), 因为我认为每个triangle可以延伸三个, 再去掉重复, 答案是(n 4)(4 2)
```

## 先建立一个画面：指示变量就是“逐项打勾”

七道题用的是同一套工具。要数一个量 $X$（白球个数、不同生日数、三角形个数、红角个数……）时，把它写成许多 $0/1$ 变量之和：

$$X=\sum_j I_j,\qquad I_j=\mathbf 1\{\text{第 }j\text{ 项被勾上}\}.$$

接下来只用这几句话：

1. **基本桥梁**：$E(I_j)=1\cdot P(\text{勾上})+0\cdot P(\text{没勾上})=P(\text{第 }j\text{ 项被勾上})$。它把期望和概率连在一起，所以叫“桥梁”。记 $p_j=P(I_j=1)$，则 $\operatorname{Var}(I_j)=p_j(1-p_j)$。
2. **期望线性性不需要独立**：$E(X)=\sum_j P(\text{第 }j\text{ 项被勾上})$。只要每一项各自的概率，不必管它们之间怎样相互影响。
3. **方差需要每一对**：
$$\operatorname{Var}(X)=\sum_j\operatorname{Var}(I_j)+\sum_{i\neq j}\operatorname{Cov}(I_i,I_j),\qquad \operatorname{Cov}(I_i,I_j)=P(I_i=I_j=1)-P(I_i=1)\,P(I_j=1).$$
乘积 $I_iI_j$ 只在两项都被勾上时等于 $1$，所以它也是指示变量，$E(I_iI_j)=P(I_i=I_j=1)$。第二个和是对**有序对**求的，等于 $2\sum_{i<j}$。算方差要回答两个问题：哪些对相关？相关的有多少对？
4. **概率方法**：$X$ 只取整数、$k$ 也是整数时，$E(X)>k$ 推出 $P(X\ge k+1)>0$。理由：若 $P(X\ge k+1)=0$，则 $X\le k$ 几乎必然成立，于是 $E(X)\le k$，矛盾。说白了，随机变量不可能处处小于自己的均值。而概率大于 $0$ 的事件不可能是空事件，所以至少有一个具体结果满足条件，也就是“某种好结构存在”。存在性就这样由“期望越过门槛”得到，不必真的造出来。
5. **并集界**：$P\big(\bigcup_iA_i\big)\le\sum_iP(A_i)$。把各事件的概率直接相加，重叠部分被多算了，所以总和只会偏大。它对任何事件都成立，不需要独立。
6. **Markov 不等式**：对非负随机变量 $Y$ 和 $a>0$，$P(Y\ge a)\le\frac{E(Y)}{a}$。理由：把 $Y$ 中小于 $a$ 的值压成 $0$、不小于 $a$ 的值压成 $a$，均值只会变小，而压完之后的均值正是 $a\,P(Y\ge a)$。

| 题 | 打勾的对象 | 要求的是 | 关键一步 |
|---|---|---|---|
| 图 1 | 抽取位置的**对** | $E\binom X2$，再求方差 | $\binom X2=\sum_{i<j}I_iI_j$ |
| 图 2 | （位置组，模式）这样的坏对 | 存在性 | 并集界，或 $E(\text{坏对数})<1$ |
| 图 3 | 正方形的 4 个角 | 存在性 | $E(\text{红角数})=8/3>2$ |
| 图 4 | 10 个点 | 存在性 | $E(\text{被盖住的点数})>9$ |
| 图 5 | 365 天 | 均值与方差 | 用补事件求 $P(\text{某天有人})$；天与天之间协方差 $<0$ |
| 图 6–7 | 不是指示变量，但同样拆成“和”与“积” | 相关系数 | $\{M,L\}=\{X,Y\}$，对称函数不变 |
| 图 8–9 | $\binom n3$ 个候选三角形 | 方差 | 只有共边的对相关，共 $6\binom n4$ 个无序对 |

---

## 图 1

![[stat110-indicator-cov-page-01.png]]

### 1｜图 1 · 第 7 题：超几何分布的 $E\binom X2$ 与方差

> [!question] 题目
> **7.** Let $X$ be Hypergeometric with parameters $b,w,n$.
>
> (a) Find $E\binom X2$ *by thinking*, without any complicated calculations.
>
> (b) Use (a) to get the variance of $X$, confirming the result from class that
> $$\operatorname{Var}(X)=\frac{N-n}{N-1}npq,$$
> where $N=w+b$, $p=w/N$, $q=1-p$.

题意：罐中有 $w$ 个白球、$b$ 个黑球，共 $N$ 个。无放回地随机抽 $n$ 个，$X$ 为抽到的白球数（由 $p=w/N$ 可知 $X$ 数的是白球）。(a) 不做复杂计算，求 $E\binom X2$。(b) 由 (a) 求 $\operatorname{Var}(X)$，验证课上的公式。下文含 $N-1$ 的分母，默认 $N\ge2$；$N=1$ 时 $X$ 是常数，方差为 $0$。

#### 我犯的错

- (a) 原话：“对于第一问没有思考正确，当时想的是把 (X 2) 拆开来看，没想到对每一次选择求期望。”
- (b) 没有报告错误。下面给出完整推导，供参考。

**误解本质：把 $\binom X2$ 当成代数式，而不是一个计数。** 拆开就是 $\binom X2=\frac{X(X-1)}{2}=\frac{X^2-X}{2}$，于是 $E\binom X2=\frac{E(X^2)-E(X)}{2}$。这一步本身没错，可它需要 $E(X^2)$，而 $E(X^2)$ 正是 (b) 要借助 (a) 求出的量。路线绕回了起点：求 (a) 需要 (b) 的结果，求 (b) 又需要 (a) 的结果。要打破循环，只能另外求出 $E(X^2)$。一种办法是拿超几何 PMF 硬算 $\sum_k k^2\binom wk\binom b{n-k}\big/\binom Nn$，这就是题目说的 “complicated calculations”。另一种办法是把 $X^2=\big(\sum_jI_j\big)^2$ 按抽取位置展开成平方项和交叉项，可交叉项 $I_iI_j$ 正是下面要讲的“数对”，又绕回了计数的思路。

题目里的 “by thinking” 是在提示 $\binom X2$ 有自己的故事。$X$ 是抽到的白球数，$\binom X2$ 就是**抽到的白球能组成多少对**。“多少对”是一个计数，计数可以拆成指示变量之和：对每一对抽取位置问一句“这两次是不是都抽到白球”，再用线性性。这正是你说的“对每一次选择求期望”。

为什么会想到拆开：平时化简表达式的习惯很强，看到 $\binom X2$ 就想写成多项式。对随机变量来说，**写成多项式会把问题推向高阶矩（如 $E(X^2)$），讲成故事则把问题推向指示变量和线性性**。后者只需要“两次同时为白球”的概率。

#### 正确的思路和解法

**(a) 方法一：按抽取位置配对。** 把 $n$ 次抽取编号为 $1,\dots,n$，令 $I_j$ 表示第 $j$ 次抽到白球，则 $X=\sum_j I_j$。抽到的白球两两配对，每一对恰好对应一组位置 $i<j$，满足 $I_i=I_j=1$。所以

$$\binom X2=\sum_{1\le i<j\le n}I_iI_j.$$

乘积 $I_iI_j$ 只在第 $i$、$j$ 次都抽到白球时等于 $1$，所以它也是指示变量；限定 $i<j$ 是为了每一对只数一次。检查：若恰有 $x$ 个 $I$ 等于 $1$，右边恰好数出 $\binom x2$ 对。由对称性，任意两次抽取同为白球的概率都和第 1、2 次相同：无放回地抽 $n$ 个，相当于把 $N$ 个球随机排成一列再取前 $n$ 个，任意两个位置上的球都是随机的一对。所以这个概率等于 $\frac wN\cdot\frac{w-1}{N-1}$。共有 $\binom n2$ 对位置，由线性性

$$E\binom X2=\binom n2\frac{w(w-1)}{N(N-1)}.$$

**(a) 方法二：按白球配对。** 换一种打勾的对象。罐里共有 $\binom w2$ 对白球，对每一对问“这两个白球是否都被抽中”。$\binom X2$ 正好等于被整对抽中的白球对数。两个指定的球都在样本中的概率是 $\binom{N-2}{n-2}\big/\binom Nn=\frac{n(n-1)}{N(N-1)}$（其余 $n-2$ 个从剩下的 $N-2$ 个里选）。所以

$$E\binom X2=\binom w2\frac{n(n-1)}{N(N-1)}.$$

两种方法都得到 $\frac{n(n-1)\,w(w-1)}{2N(N-1)}$，互相印证。方法二还说明结果关于 $w$ 和 $n$ 对称：把“是白球”和“被抽中”两个角色互换，答案不变。

**(b) 由 (a) 求方差。** 由 $\binom X2=\frac{X^2-X}{2}$ 得 $E(X^2)=2E\binom X2+E(X)$。又由线性性 $E(X)=np$（每次抽到白球的概率都是 $p$）。所以

$$\operatorname{Var}(X)=2E\binom X2+E(X)-\big(E(X)\big)^2=n(n-1)\frac{w(w-1)}{N(N-1)}+np-n^2p^2.$$

化简。把 $w=Np$ 代入，$\frac{w(w-1)}{N(N-1)}=p\cdot\frac{Np-1}{N-1}$，提出 $np$：

$$
\begin{aligned}
\operatorname{Var}(X)
&=np\left[\frac{(n-1)(Np-1)}{N-1}+1-np\right]
=np\cdot\frac{(n-1)(Np-1)+(N-1)(1-np)}{N-1}\\
&=np\cdot\frac{nNp-n-Np+1+N-1-nNp+np}{N-1}
=np\cdot\frac{N(1-p)-n(1-p)}{N-1}
=\frac{N-n}{N-1}\,npq.
\end{aligned}
$$

注意这里拆开 $\binom X2$ 是对的：(a) 已经求出 $E\binom X2$，拆开只是为了把它换算成 $E(X^2)$。

**课上结果的推导：指示变量加协方差。** 题目要求 “confirming the result from class”。课上是直接对 $X=\sum_j I_j$ 用一般和方差公式（讲义见 [[Stat110-02-Ch7-联合分布与多元正态]] 第 2.5 节第 4 点）：

1. 单项：$I_j\sim\operatorname{Bern}(p)$，$\operatorname{Var}(I_j)=pq$。
2. 任意一对 $i\neq j$：
$$\operatorname{Cov}(I_i,I_j)=\frac wN\cdot\frac{w-1}{N-1}-p^2=p\left(\frac{Np-1}{N-1}-p\right)=p\cdot\frac{Np-1-Np+p}{N-1}=-\frac{pq}{N-1}.$$
3. 代入公式。共有 $n$ 个方差项和 $n(n-1)$ 个有序协方差项：
$$\operatorname{Var}(X)=npq+n(n-1)\left(-\frac{pq}{N-1}\right)=npq\left(1-\frac{n-1}{N-1}\right)=\frac{N-n}{N-1}\,npq.$$

这两条路其实是同一个计算：$E\binom X2=\sum_{i<j}E(I_iI_j)$，而协方差就是 $E(I_iI_j)-p^2$。(a) 里数的“对”和协方差公式里的“对”是同一批对。

协方差为负的直觉：第 $i$ 次抽走一个白球后，罐里白球的比例从 $\frac wN$ 降到 $\frac{w-1}{N-1}$，第 $j$ 次抽到白球的机会就小了。（两种颜色都有，即 $0<p<1$ 时，协方差严格为负；罐里只有一种颜色时它等于 $0$。）

**自检。**

- $n=1$：因子 $\frac{N-1}{N-1}=1$，$\operatorname{Var}(X)=pq$，正是单个伯努利变量的方差。
- $n=N$：全部抽光，$X$ 恒等于 $w$，方差为 $0$；公式里 $N-n=0$，一致。
- $N\to\infty$，$p$ 与 $n$ 都固定：因子 $\frac{N-n}{N-1}\to1$，回到二项分布的 $npq$。总体极大而样本量不变时，有放回和无放回几乎没有区别。（只固定 $p$ 不够，例如 $n=N/2$ 时这个因子趋于 $\frac12$。一般地，因子趋于 $1$ 要求 $n/N\to0$。）
- 数值：一副 52 张牌发 13 张，$X$ 为 A 的张数（$w=4$，$b=48$，$n=13$）。直接按超几何 PMF 逐项累加，得 $E\binom X2=\frac{6}{17}$、$\operatorname{Var}(X)=\frac{12}{17}$，与上面两个公式算出的值一致（用公式计算的过程见练手 1.3）。

#### 以后如何避免

1. 看到 $\binom X2$、$X(X-1)$ 这类量，先问“它在数什么”，再决定要不要展开。$\binom X2$ 数无序对，$X(X-1)$ 数有序对。
2. 同一个计数可以选不同的打勾对象（位置对、白球对）。用概率最好算的那种求解，用另一种验算。
3. 如果推导绕回了题目要你求的量（求 (a) 需要 (b) 的结果），说明路线错了，换个角度，不要硬推。
4. 方差公式写完，代 $n=1$ 和 $n=N$ 两个极端检查。

#### 练手题

1.1 设 $X\sim\operatorname{Bin}(n,p)$。用“数对”的方法求 $E\binom X2$，再由它求 $\operatorname{Var}(X)$。

1.2（配对问题）$n\ge2$ 封信随机装进 $n$ 个写好地址的信封，$X$ 为装对的封数。求 $E\binom X2$ 和 $\operatorname{Var}(X)$。

1.3 从一副 52 张的牌中随机发 13 张，$X$ 为 A 的张数。求 $E\binom X2$ 与 $\operatorname{Var}(X)$，再用同样的思路求 $E\binom X3$。

> [!success]- 提示与答案
> **1.1** 第 $i$、$j$ 次试验都成功的概率是 $p^2$（独立），共 $\binom n2$ 对，所以 $E\binom X2=\binom n2p^2$。于是 $\operatorname{Var}(X)=n(n-1)p^2+np-n^2p^2=np(1-p)$。
>
> **1.2** 令 $I_j$ 表示第 $j$ 封装对，则 $\binom X2=\sum_{i<j}I_iI_j$，且 $P(I_i=I_j=1)=\frac1n\cdot\frac1{n-1}$。所以 $E\binom X2=\binom n2\frac{1}{n(n-1)}=\frac12$。又 $E(X)=1$，于是 $\operatorname{Var}(X)=2\cdot\frac12+1-1^2=1$，与 $n$ 无关（$n=2,3,5,6$ 已枚举验证）。
>
> **1.3** 这是 $w=4$、$b=48$、$n=13$ 的超几何分布。$E\binom X2=\binom{13}2\frac{4\cdot3}{52\cdot51}=\frac{6}{17}$；$\operatorname{Var}(X)=\frac{52-13}{51}\cdot13\cdot\frac1{13}\cdot\frac{12}{13}=\frac{12}{17}$，也可以由 $2\cdot\frac6{17}+1-1^2=\frac{12}{17}$ 得到。按位置三元组数：$E\binom X3=\binom{13}3\frac{4\cdot3\cdot2}{52\cdot51\cdot50}=\frac{22}{425}$。

---

## 图 2

![[stat110-indicator-cov-page-02.png]]

### 2｜图 2 · 第 1 题：k-complete 的二进制串集合

> [!question] 题目
> **1.** Let $S$ be a set of binary strings $a_1\dots a_n$ of length $n$ (where juxtaposition means concatenation). We call $S$ *$k$-complete* if for any indices $1\le i_1<\dots<i_k\le n$ and any binary string $b_1\dots b_k$ of length $k$, there is a string $s_1\dots s_n$ in $S$ such that $s_{i_1}s_{i_2}\dots s_{i_k}=b_1b_2\dots b_k$. For example, for $n=3$, the set $S=\{001,010,011,100,101,110\}$ is 2-complete since all 4 patterns of 0's and 1's of length 2 can be found in any 2 positions. Show that if $\binom nk2^k(1-2^{-k})^m<1$, then there exists a $k$-complete set of size at most $m$.

题意：$S$ 是一些长为 $n$ 的 0/1 串组成的集合。如果任取 $k$ 个位置、任给一个长为 $k$ 的 0/1 模式，$S$ 中总有某个串在这 $k$ 个位置上恰好是这个模式，就称 $S$ 为 $k$-complete。证明：若 $\binom nk2^k(1-2^{-k})^m<1$，则存在元素个数不超过 $m$ 的 $k$-complete 集合。

#### 我犯的错

原话：“第一次接触存在性问题，不知道该怎么证，同时也没想到先对单个事件分析，再整体求概率之和。”

这里有两层。

1. **以为“存在”就必须构造出来。** 直接构造 $k$-complete 集合很难，而且题目的条件是一个不等式，不像构造题。概率方法换了一种问法：随机造一个集合，只要证明它“失败的概率 $<1$”，“成功”的概率就 $>0$。空事件（不含任何结果）的概率是 $0$；反过来，概率大于 $0$ 的事件一定非空，所以至少有一种取法是成功的。
2. **没有把“失败”拆开。** “$S$ 不是 $k$-complete”是一个大事件，直接算它的概率很难。它等于许多小事件的并：某一组位置 $I=(i_1<\dots<i_k)$ 上的某个模式 $b$ 没有被任何串覆盖。每个小事件的概率都好算。并的概率不超过各概率之和，即 $P\big(\bigcup A\big)\le\sum P(A)$，这叫**并集界**：直接相加会把重叠部分多算，所以总和只大不小。它**不需要事件相互独立**。这些小事件未必独立（例如两个位置组有公共位置时，对应的坏事件互有影响），但这不影响上界。

**从条件倒读结构。** 题目给的不等式其实已经把证明写好了：$\binom nk$ 是位置组的个数，$2^k$ 是模式的个数，二者相乘是小坏事件的个数；$(1-2^{-k})^m$ 是一个小坏事件的概率。以后见到“若 [个数] × [概率] $<1$，则存在……”，就是并集界的信号。

#### 正确的思路和解法

**思路。** 要证明存在，就随机造一个对象，证明它成功的概率大于 $0$。最自然的随机方式是让每一位都是独立的公平 0/1 位：这样任意 $k$ 个位置上出现某个模式的概率都是 $2^{-k}$，与位置和模式无关，计算最简单。允许串重复，是为了让 $m$ 个串完全独立，代价只是集合可能比 $m$ 小，正好对应题目的“至多 $m$”。

**方法一：随机构造加并集界。**

1. **随机构造。** 独立地随机生成 $m$ 个串 $s^{(1)},\dots,s^{(m)}$，每个串的每一位都是独立的公平 0/1 位。$S$ 是这些串组成的集合。串可能重复，所以 $\lvert S\rvert\le m$，这就是题目说“至多 $m$”的原因。
2. **一个坏事件的概率。** 固定位置组 $I$ 和模式 $b$。一个随机串在这 $k$ 个位置上恰好是 $b$ 的概率是 $2^{-k}$（$k$ 个独立的公平位），不是 $b$ 的概率是 $1-2^{-k}$。$m$ 个串相互独立，所以
$$P(A_{I,b})=P(\text{没有一个串在 }I\text{ 上是 }b)=(1-2^{-k})^m.$$
3. **并集界。** $S$ 不是 $k$-complete，当且仅当某个 $A_{I,b}$ 发生：
$$P(S\text{ 不是 }k\text{-complete})=P\Big(\bigcup_{I,b}A_{I,b}\Big)\le\sum_{I,b}P(A_{I,b})=\binom nk2^k(1-2^{-k})^m<1.$$
4. **结论。** 所以 $P(S\text{ 是 }k\text{-complete})>0$。至少有一种取法使 $S$ 是 $k$-complete，它的元素个数不超过 $m$。∎

**方法二：期望写法（数坏对）。** 令 $Y$ 为没有被覆盖的 $(I,b)$ 的个数，即 $Y=\sum_{I,b}\mathbf 1_{A_{I,b}}$。由线性性
$$E(Y)=\binom nk2^k(1-2^{-k})^m<1.$$
$Y$ 取非负整数。如果总有 $Y\ge1$，就有 $E(Y)\ge1$，矛盾。所以 $P(Y=0)>0$，即存在 $k$-complete 的取法。

两种写法是同一件事：$P(Y\ge1)\le E(Y)$（Markov 不等式取 $a=1$，见开头第 6 条）就是并集界。

**这个界有多松。** 以题中的 $n=3$、$k=2$ 为例：条件是 $12\cdot(3/4)^m<1$，要 $m\ge9$。实际上 6 个串就够了（题目的例子），最少只要 4 个，例如 $\{000,011,101,110\}$（已枚举验证）。任何 2-complete 集合都至少要 $2^k=4$ 个串。可见概率方法只保证存在，给出的大小一般不是最优的。它的威力体现在 $n$ 很大的时候：由 $1-x\le e^{-x}$ 得 $(1-2^{-k})^m\le e^{-m2^{-k}}$，所以只要 $\binom nk2^ke^{-m2^{-k}}<1$，即两边取对数后 $m>2^k\big(\ln\binom nk+k\ln2\big)$，就满足条件。固定 $k$ 时，$\ln\binom nk\le k\ln n$，所以这个充分条件只要求 $m$ 随 $n$ 按对数增长，而全部串有 $2^n$ 个。（$k$ 随 $n$ 变大时就不是这样了，例如 $k=n$ 时必须包含全部 $2^n$ 个串。）

#### 以后如何避免

存在性证明的四步模板：

1. **随机构造**：选一种自然的随机方式造出对象（这里是 $m$ 个独立的随机串）。
2. **定义坏事件**：把“失败”写成许多小坏事件的并，每个小事件只涉及结构的一小部分。
3. **算一个**：只算一个小坏事件的概率。借助对称性，所有小事件的概率相同。
4. **并集界或期望**：个数 × 概率 $<1$，或 $E(\text{坏事件个数})<1$，推出成功的概率 $>0$。

检查清单：并集界不需要独立；“至多 $m$”通常来自有放回抽样可能重复；结论只说存在，不说怎样找到。

#### 练手题

2.1 取 $n=3$、$k=2$。(i) 题目的条件最少需要 $m$ 是多少？(ii) 找一个只含 4 个串的 2-complete 集合，并说明 4 不能再少。

2.2 取 $n=20$、$k=3$。求满足题目条件的最小 $m$，并与全部串的个数 $2^{20}$ 比较。

2.3（与第 7 节相连）在 $n$ 个节点的随机网络中，每对节点独立地以概率 $\frac12$ 连边。设 $2\le k\le n$。证明：若 $\binom nk2^{1-\binom k2}<1$，则存在 $n$ 个节点的网络，既没有大小为 $k$ 的 clique（$k$ 个点两两相连），也没有大小为 $k$ 的 anticlique（$k$ 个点两两不相连）。由此说明存在一个 6 个节点、既无 4-clique 也无 4-anticlique 的网络。

> [!success]- 提示与答案
> **2.1** (i) $12\cdot(3/4)^m<1\iff m>\ln12/\ln(4/3)\approx8.64$，所以 $m=9$。(ii) 取 $\{000,011,101,110\}$：位置 (1,2) 上依次是 00、01、10、11；位置 (1,3) 上是 00、01、11、10；位置 (2,3) 上是 00、11、01、10。四种模式都出现。任意两个位置上都要出现 4 种不同的模式，所以至少需要 4 个串。
>
> **2.2** $\binom{20}3\cdot8=9120$。要 $9120\cdot(7/8)^m<1$，即 $m>\ln9120/\ln(8/7)\approx68.3$，所以最小 $m=69$（$m=68$ 时左边约为 $1.04$，$m=69$ 时约为 $0.91$）。69 个串，而全部串有 $2^{20}=1048576$ 个。
>
> **2.3** 对每个 $k$ 点集，坏事件是“它是 clique 或 anticlique”，即其中 $\binom k2$ 条边全在或全不在。$k\ge2$ 时这两种情况互斥，概率为 $2\cdot2^{-\binom k2}=2^{1-\binom k2}$。共有 $\binom nk$ 个 $k$ 点集，由并集界，$P(\text{存在坏点集})\le\binom nk2^{1-\binom k2}<1$。取 $n=6$、$k=4$：$\binom64\cdot2^{1-6}=\frac{15}{32}<1$。这就是 Erdős 对 Ramsey 数下界的论证。Ramsey 数 $R(k,k)$ 是保证一定出现 $k$-clique 或 $k$-anticlique 的最小节点数，这里说明了 $R(4,4)>6$。

---

## 图 3

![[stat110-indicator-cov-page-03.png]]

### 3｜图 3 · 第 3 题：涂色圆周上的内接正方形

> [!question] 题目
> **3.** The circumference of a circle is colored with red and blue ink such that 2/3 of the circumference is red and 1/3 is blue. Prove that no matter how complicated the coloring scheme is, there is a way to inscribe a square in the circle such that at least three of the four corners of the square touch red ink.

题意：圆周的 $2/3$ 涂红、$1/3$ 涂蓝，涂法任意。证明可以内接一个正方形，使四个角中至少三个落在红色上。

#### 我犯的错

原话：“没想到期望，还是在尝试用概率来解答。”

**误解本质：想直接算 $P(\text{至少 3 个红角})$，可这个概率取决于你并不知道的涂法。** 题目强调 “no matter how complicated the coloring scheme is”，涂法可以是任意复杂的集合。随机转动正方形后，四个角始终相隔 $90^\circ$，一起转动，它们的颜色一般不独立。$P(R\ge3)$ 要用到四个角颜色的联合分布，而这个联合分布完全取决于涂法，无法一般地算出来。

期望绕开了这个困难。线性性只需要每个角**各自**的分布：不管涂法多复杂，圆周上一个均匀随机的点落在红色上的概率总是 $2/3$。不知道细节也能算，关键就在这里。

这里的转换是：要证明存在，只需说明某个结果满足条件。不必知道这样的结果有多少（概率是多少），只要知道“平均值越过了门槛”。

#### 正确的思路和解法

**思路。** 涂法我们管不了，能控制的只有正方形的位置。让正方形随机转一个角度，每个角就成了圆周上的均匀点，它落在红色上的概率只取决于红色占多少，与涂法的形状无关。然后数红角的平均个数。

![[stat110-square-in-colored-circle.svg]]

**期望论证。** 取 $\theta$ 在 $[0,2\pi)$ 上均匀分布，把正方形的四个角放在 $\theta$、$\theta+\frac\pi2$、$\theta+\pi$、$\theta+\frac{3\pi}2$ 处。

1. 每个角单独看都是圆周上的均匀点（均匀的角加上一个常数再模 $2\pi$，仍然均匀），所以它落在红色上的概率是红色所占比例 $\frac23$。
2. 令 $R=I_1+I_2+I_3+I_4$ 为红角个数，$I_j$ 表示第 $j$ 个角是红的。由线性性（不需要独立）
$$E(R)=4\cdot\frac23=\frac83>2.$$
3. $R$ 只取 $0,1,2,3,4$。如果对所有 $\theta$ 都有 $R\le2$，就有 $E(R)\le2$，矛盾。所以存在某个 $\theta$ 使 $R\ge3$。∎

严格地说，结论是 $P(R\ge3)>0$，所以使 $R\ge3$ 的 $\theta$ 组成一个长度为正的集合，当然不空。“红色占 $2/3$”指红色部分的弧长占全周的 $2/3$，题目默认这个长度有意义。

**再进一步：用 Markov 不等式得到定量结论。** Markov 不等式（见开头第 6 条）只给“取值偏大”的概率上界。直接对 $R$ 用，只能得到 $P(R\ge3)\le\frac{8/3}{3}=\frac89$，这是成功概率的上界，帮不上忙。所以改看失败的一方：设 $B=4-R$ 为蓝角个数，$E(B)=\frac43$，先给“蓝角太多”求上界，再取补集。由 Markov 不等式，
$$P(B\ge2)\le\frac{E(B)}{2}=\frac23,\qquad\text{所以}\qquad P(R\ge3)=P(B\le1)\ge\frac13.$$
也就是说，不论怎样涂，至少有 $1/3$ 的转角满足要求。这个下界可以取到，见练手 3.3。

**破坏条件：为什么“2/3”要紧。** 论证用到的是 $4r>2$，其中 $r$ 是红色所占比例，也就是 $r>\frac12$。$r=\frac12$ 时论证失效，结论也确实不成立：把圆周分成四段四分之一圆弧，每段都取左闭右开，依次涂红、蓝、红、蓝（上图右）。任何内接正方形中，$\theta$ 与 $\theta+\pi$ 两个角同色，$\theta+\frac\pi2$ 与 $\theta+\frac{3\pi}2$ 两个角同色，两组颜色相反，所以永远恰好 2 红 2 蓝。$E(R)=2$ 时，$R$ 完全可以处处等于 2。

“四个角都红”呢？期望论证给不出这个结论，因为 $E(R)=\frac83$ 不大于 $3$。但均值不够只说明这条论证不行，不能说明结论就是错的；要证明“不能保证”，得给出反例。反例：蓝色是一整段长为 $1/3$ 圆周的弧（上图左）。相邻两角相隔 $1/4$ 圆周，而 $1/3>1/4$，所以每个内接正方形都至少有一个角落在蓝弧上。

#### 以后如何避免

1. 看到“无论……多复杂，证明存在……”，先想：**引入怎样的随机性，能让每个对象的分布与这些复杂细节无关？**（这里是随机转角。）
2. 只要证明存在，就算期望，不算概率。概率需要联合分布，期望只需要每个对象各自的分布。
3. 整值随机变量与整数 $k$：$E(R)>k$ 推出 $P(R\ge k+1)>0$。注意必须是**严格**大于。期望不够大只说明这条论证失效，要说明结论确实不成立，还得给出反例。
4. 写完检查门槛：把题目的数字换成临界值（这里是红色占 $1/2$），论证应当恰好失效，最好还能找到反例。

#### 练手题

3.1 设红色占圆周的比例为 $r$。用本题的方法，$r$ 满足什么条件时能保证存在至少 3 个红角的内接正方形？满足什么条件时能保证存在 4 个角都红的？

3.2 把正方形换成内接正三角形，红色仍占 $2/3$。能保证三个顶点都是红色吗？能保证至少两个吗？

3.3 构造一种涂法（红 $2/3$、蓝 $1/3$），使满足“至少 3 个红角”的转角恰好占 $1/3$。这说明正文的 Markov 下界 $1/3$ 不能再改进。

> [!success]- 提示与答案
> **3.1** $E(R)=4r$。$4r>2$，即 $r>\frac12$ 时，保证至少 3 个红角；$4r>3$，即 $r>\frac34$ 时，保证 4 个全红。$r=\frac12$ 的反例见正文。$r=\frac34$ 时，若蓝色是一整段 $1/4$ 圆周（取左闭右开），它恰好包含每个内接正方形的一个角，4 个全红也做不到。
>
> **3.2** 三个顶点都红：$E(R)=3\cdot\frac23=2$，不大于 2，方法失效。反例：蓝色是一整段长 $1/3$ 的弧（左闭右开）。相邻顶点也相隔 $1/3$，所以每个内接正三角形恰好有一个顶点落在蓝弧上（已数值验证），永远恰好 2 红。至少两个红：$E(R)=2>1$，可以保证。
>
> **3.3** 以圆周长为单位，把蓝色分成两段：$[0,\frac16)$ 和 $[\frac14,\frac14+\frac16)$。正方形转 $\frac14$ 圈后与自己重合，所以只需看 $t\in[0,\frac14)$；转角 $t$ 决定四个角 $t$、$t+\frac14$、$t+\frac12$、$t+\frac34$。$t<\frac16$ 时前两个角都蓝，$R=2$；$\frac16\le t<\frac14$ 时四个角都红。所以 $P(R\ge3)=\big(\frac14-\frac16\big)\big/\frac14=\frac13$，恰好等于 Markov 下界（数值验证为 $0.333$）。

---

## 图 4

![[stat110-indicator-cov-page-04.png]]

### 4｜图 4 · 第 4 题：十枚硬币盖住十个点（图 3 的补充习题）

> [!question] 题目
> **4.** Ten points in the plane are designated. You have ten circular coins (of the same radius). Show that you can position the coins in the plane (without stacking them) so that all ten points are covered.
>
> Hint: consider a honeycomb tiling as in http://mathworld.wolfram.com/Honeycomb.html. You can use the fact from geometry that if a circle is inscribed in a hexagon then the ratio of the area of the circle to the area of the hexagon is $\frac{\pi}{2\sqrt3}>0.9$.

题意：平面上任意给定 10 个点，手上有 10 枚半径相同的硬币。证明可以把硬币平放（互不叠放），盖住全部 10 个点。提示中的 MathWorld 链接现已跳转到 https 版本：<https://mathworld.wolfram.com/Honeycomb.html>。

#### 我犯的错

这道题是图 3 的补充习题，你没有报告具体错误。下面给出完整解答（未出错，供参考），重点是它和图 3 的共同骨架。

#### 正确的思路和解法

![[stat110-honeycomb-coins.svg]]

**思路。** 10 个点是任意给的，没法针对它们设计摆法。和图 3 一样，先造出一族“天然不重叠”的摆法，再从中随机挑一个，算每个点被盖住的概率。

1. **不重叠的摆法族。** 用正六边形铺满平面（蜂窝），让六边形的内切圆半径等于硬币半径，每个六边形里放一枚内切的硬币。不同六边形的内部互不相交，所以硬币之间至多相切，不会叠放。
2. **随机平移。** 整个平面上没有均匀分布，但蜂窝是周期重复的，平移一个六边形的范围就够了：固定一个参考六边形，把整张网平移，使原来这一格的中心均匀地落在参考六边形内的某处。这样，任意一个固定的点 $x$ 在它所在六边形里的相对位置是均匀的。因此
$$P(x\text{ 被某枚硬币盖住})=\frac{\text{圆面积}}{\text{六边形面积}}=\frac{\pi r^2}{2\sqrt3\,r^2}=\frac{\pi}{2\sqrt3}\approx0.9069.$$
（内切圆半径为 $r$ 的正六边形边长为 $\frac{2r}{\sqrt3}$，面积为 $\frac{3\sqrt3}{2}\cdot\frac{4r^2}3=2\sqrt3\,r^2$。模拟 40 万个随机点，被盖住的比例为 $0.907$。）
3. **期望。** 令 $C$ 为被盖住的点数，$C=\sum_{j=1}^{10}I_j$。由线性性
$$E(C)=10\cdot\frac{\pi}{2\sqrt3}\approx9.07>9.$$
4. **整值论证。** $C$ 取整数且 $C\le10$。若 $C$ 总是 $\le9$，则 $E(C)\le9$，矛盾。所以存在某个平移使 $C=10$。
5. **只用十枚硬币。** 在这个平移下，每个点都落在某个六边形的内切圆里。给每个点任选一枚盖住它的硬币，只保留被选中的硬币，至多 10 枚。（不能写成“保留所有盖到点的硬币”：一个点若恰好落在两枚硬币的切点上，两枚都盖到它，总数可能超过 10。）其余硬币放到远处，不与其他硬币重叠即可。∎

**补集写法（并集界）。** 设 $A_j$ 为“第 $j$ 个点没被盖住”，$P(A_j)=1-\frac\pi{2\sqrt3}\approx0.0931$。
$$P\Big(\bigcup_jA_j\Big)\le10\left(1-\frac\pi{2\sqrt3}\right)\approx0.9310<1,$$
所以 $P(\text{全部盖住})\ge1-10\left(1-\frac\pi{2\sqrt3}\right)\approx0.0690>0$。这与第 2 节的写法完全相同。而且 “$E(C)>9$” 和 “$\sum_jP(A_j)<1$” 是同一个不等式，因为 $E(C)=10-\sum_jP(A_j)$。

**为什么恰好是十个。** 论证要求 $n\left(1-\frac\pi{2\sqrt3}\right)<1$，即 $n<\left(1-\frac\pi{2\sqrt3}\right)^{-1}\approx10.74$，所以这个方法最多处理 10 个点。11 个点时 $11\times0.0931\approx1.02>1$，论证失效。这不说明结论错了，只说明这个方法不够用。题目给出 $\frac\pi{2\sqrt3}>0.9$，正是为 10 个点准备的。

**和图 3 的对照。**

| 步骤 | 图 3：圆周与正方形 | 图 4：硬币与点 |
|---|---|---|
| 自动满足约束的结构族 | 内接正方形（四角自动相隔 $90^\circ$） | 蜂窝里的内切圆（自动不重叠） |
| 引入的随机性 | 随机转角 $\theta$ | 随机平移 |
| 单个对象的概率 | 每个角是均匀点，$P(\text{红})=\frac23$ | 每个点相对网均匀，$P(\text{被盖})=\frac\pi{2\sqrt3}$ |
| 期望 | $E(R)=\frac83>2$ | $E(C)\approx9.07>9$ |
| 结论 | 某个 $\theta$ 使 $R\ge3$ | 某个平移使 $C=10$ |
| 未知的复杂细节 | 涂法 | 10 个点的位置 |

两题的关键都在于：**随机性加在我们能控制的结构上（转角、平移），未知的复杂部分（涂法、点的位置）只通过一个长度或面积比例进入计算。**

#### 以后如何避免

1. 遇到“任意给定，证明能摆出来”，先找一族自动满足约束（不重叠、是正方形）的摆法，再在这一族里随机选。
2. 选定随机方式后，检查每个对象的分布是否均匀、是否与未知细节无关。
3. 写完算出论证的临界值（这里是 $n<10.74$），确认题目的数字在范围内。

#### 练手题

4.1 如果改用正方形网格（每个小正方形里放一枚内切硬币），同样的论证最多能保证盖住几个点？

4.2 本题的论证为什么对 11 个点失效？对 10 个点，给出“成功的平移所占比例”的一个下界。

4.3 在圆周上任意涂出总长为圆周 $1/10$ 的“坏弧”（可以分成很多段）。证明存在内接正九边形，所有顶点都不在坏弧上。换成正十边形还行吗？

> [!success]- 提示与答案
> **4.1** 内切圆面积 $\pi r^2$，正方形面积 $4r^2$，比值 $\frac\pi4\approx0.785$。要 $n\left(1-\frac\pi4\right)<1$，即 $n<\left(1-\frac\pi4\right)^{-1}\approx4.66$，最多 4 个点（5 个点时 $5\times0.215\approx1.07>1$）。
>
> **4.2** $11\left(1-\frac\pi{2\sqrt3}\right)\approx1.024>1$，并集界给不出正的概率。10 个点时，成功的平移至少占 $1-10\left(1-\frac\pi{2\sqrt3}\right)\approx0.069$。（对一组随机生成的 10 个点模拟，实际成功的比例约为 $0.41$，远高于这个下界。）
>
> **4.3** 随机转动正九边形，每个顶点落在坏弧上的概率是 $\frac1{10}$，坏顶点数的期望为 $0.9<1$，所以某个转角下坏顶点数为 $0$。换成正十边形，期望为 $1$，方法失效。反例：坏弧是一整段长 $1/10$ 的弧（左闭右开），它恰好包含每个内接正十边形的一个顶点。

---

## 图 5

![[stat110-indicator-cov-page-05.png]]

### 5｜图 5 · 第 1 题：110 人的不同生日数

> [!question] 题目
> **1.** Let $X$ be the number of distinct birthdays in a group of 110 people (i.e., the number of days in a year such that at least one person in the group has that birthday). Under the usual assumptions (no Feb 29, all the other 365 days of the year are equally likely, and the day when one person is born is independent of the days when the other people are born), find the mean and variance of $X$.

题意：110 人中出现过的不同生日共有几天，记为 $X$。365 天等可能，人与人的生日相互独立。求 $E(X)$ 和 $\operatorname{Var}(X)$。

#### 我犯的错

原话：“第一：将 365 天拆成指示变量时的 p 当成了 110/365；第二：求 Var 时认为指示变量独立，忽略了 Cov。”

**错误一：把“期望人数”当成“至少一人的概率”。** 令 $I_j$ 表示第 $j$ 天至少有一人过生日，$N_j$ 为这天过生日的人数。$\frac{110}{365}$ 是 $E(N_j)$，即这天生日人数的期望；而 $E(I_j)=P(N_j\ge1)$。二者的差别在于 $N_j$ 可以是 2、3……，$I_j$ 最多是 1。把 $N_j$ 写成 $\sum_{k=1}^{110}\mathbf 1\{\text{第 }k\text{ 人在这天生日}\}$，事件 $\{N_j\ge1\}$ 就是这 110 个事件的并，于是 $P(N_j\ge1)\le\sum_k\frac1{365}=E(N_j)$ 正是并集界，等号只在“不可能两人同一天”时成立。把 $p$ 写成 $\frac{110}{365}$，等于默认这 110 人的生日两两不同。

**一眼看出写错的检验。** 若 $p=\frac{110}{365}$，则 $E(X)=365\cdot\frac{110}{365}=110$。而 $X\le110$，期望又等于 110，意味着 $X$ 永远等于 110，也就是永远没有两人同天生日。可生日问题告诉我们，23 个人就有一半以上的机会出现同天生日，110 人几乎一定会有。

**错误二：把“人与人独立”误当成“天与天独立”。** 题设的独立是**人**的生日相互独立，而 $I_j$ 是按**天**定义的，它们并不独立。总共只有 110 个人，知道第 1 天有人过生日，就用掉了至少一个人，其余各天“分到人”的机会就略低一些。所以 $\operatorname{Cov}(I_i,I_j)<0$。

**极端检验。** 只有 1 个人时 $X$ 恒等于 1，方差应为 0。若把 365 个指示变量当作独立，会得到 $365\cdot\frac1{365}\cdot\frac{364}{365}\approx0.997\neq0$。缺的正是协方差项。

**这个错误有多大。** 每一对的协方差只有约 $-0.00045$，看起来可以忽略。可有序对共有 $365\times364=132860$ 个，加起来约为 $-60.3$。忽略协方差得到的方差约为 $70.3$，正确值约为 $10.0$，相差 7 倍。

#### 正确的思路和解法

**思路。** 按天打勾：$X=\sum_jI_j$。“某天有人过生日”是“至少一个”型的事件，直接算要分 1 人、2 人……许多情况；它的补事件“这天没人过生日”只要求 110 人都避开这天，概率直接相乘。所以先算“没人”的概率，再取补。

记 $a=\left(\frac{364}{365}\right)^{110}$（指定的一天没人过生日的概率），$b=\left(\frac{363}{365}\right)^{110}$（指定的两天都没人过生日的概率）。理由：每个人避开指定一天的概率是 $\frac{364}{365}$，避开指定两天的概率是 $\frac{363}{365}$，110 人相互独立，所以相乘。

**方法一：直接用“有人”的指示变量 $I_j$。** $X=\sum_{j=1}^{365}I_j$。

均值：$P(I_j=1)=1-a$，所以
$$E(X)=365(1-a)=365\left[1-\left(\frac{364}{365}\right)^{110}\right]\approx95.08.$$

方差：$\operatorname{Var}(I_j)=a(1-a)$。对 $i\ne j$，先取补集再用容斥原理，
$$P(I_i=1,I_j=1)=1-P(I_i=0\text{ 或 }I_j=0)=1-\big[P(I_i=0)+P(I_j=0)-P(I_i=0,I_j=0)\big]=1-2a+b,$$
$$\operatorname{Cov}(I_i,I_j)=(1-2a+b)-(1-a)^2=b-a^2.$$
所以
$$\operatorname{Var}(X)=365\,a(1-a)+365\cdot364\,(b-a^2)\approx10.02,\qquad\operatorname{SD}(X)\approx3.17.$$

$b-a^2<0$，因为 $\frac{363}{365}<\left(\frac{364}{365}\right)^2$（$363\cdot365=132495<364^2=132496$）。这正好印证了“协方差为负”的直觉。

**方法二：数没人过生日的天数（补指示变量）。** 令 $J_j=1-I_j$ 表示第 $j$ 天没人过生日，$Y=\sum_jJ_j=365-X$。$J_j$ 的概率更直接：$P(J_j=1)=a$，$P(J_i=J_j=1)=b$，不需要容斥。于是
$$E(Y)=365a,\qquad\operatorname{Var}(Y)=365a(1-a)+365\cdot364\,(b-a^2).$$
因为 $X=365-Y$，所以 $E(X)=365-365a$，$\operatorname{Var}(X)=\operatorname{Var}(Y)$，与方法一相同。这也说明 $\operatorname{Cov}(I_i,I_j)=\operatorname{Cov}(1-J_i,1-J_j)=\operatorname{Cov}(J_i,J_j)$：换成补指示变量，协方差不变。

方差也可以写成 $\operatorname{Var}(X)=365a+365\cdot364\,b-365^2a^2$，即 $E(Y)+E[Y(Y-1)]-\big(E(Y)\big)^2$。其中 $Y(Y-1)=\sum_{i\neq j}J_iJ_j$ 数的是“两天都没人过生日”的有序日期对，期望为 $365\cdot364\,b$。这和第 1 节借 $\binom X2$ 求方差是同一个套路。

**检验。**

- 1 个人：$a=\frac{364}{365}$，$b=\frac{363}{365}$，代入得 $\operatorname{Var}(X)=0$，正确。
- 2 个人：$X=2-\mathbf 1\{\text{两人同天}\}$，方差应为 $\frac1{365}\cdot\frac{364}{365}$，公式给出同样的值（已精确验证，见练手 5.3）。
- Monte Carlo 模拟 20 万次：$E(X)\approx95.09$，$\operatorname{Var}(X)\approx10.00$，与公式一致。

#### 以后如何避免

1. 写 $P(I_j=1)$ 之前，先说清 $I_j$ 是哪个事件。遇到“至少一个”，先想补事件“一个都没有”。
2. 区分“期望个数”和“至少一个的概率”。前者可以大于 1，后者不能；二者只在“不可能同时出现两个”时相等。
3. 求方差前问自己：题设的独立是针对什么对象的？我的指示变量又是按什么定义的？两者不是同一批对象时，不能默认指示变量独立，要先检验它们是否共享底层的随机来源，再决定是否需要协方差。
4. 用最小规模检验（1 个人、2 个人）。错误的独立公式往往在这里就露馅。
5. 不要因为单个协方差小就忽略它，要乘上对数再看。

#### 练手题

5.1 仍是 110 人。令 $Z$ 为生日相同的人对数（在 $\binom{110}2$ 对人中，生日相同的有几对）。求 $E(Z)$ 和 $\operatorname{Var}(Z)$。提示：两对人共用一个人时，相关吗？

5.2 把 $n$ 个球独立、均匀地放进 $k$ 个盒子，求空盒数的均值与方差。代 $n=1$ 检验。

5.3 只有 2 个人时，直接写出 $X$ 的分布，验证正文的方差公式。

> [!success]- 提示与答案
> **5.1** 对每对人 $\{i,j\}$，令 $J_{ij}$ 表示二人同天生日，$P(J_{ij}=1)=\frac1{365}$，所以 $E(Z)=\binom{110}2\frac1{365}\approx16.42$。不共用人的两对显然独立。共用一个人时，例如 $\{1,2\}$ 和 $\{1,3\}$，$P(J_{12}=J_{13}=1)=P(\text{三人同天})=\frac1{365^2}=P(J_{12}=1)\,P(J_{13}=1)$，协方差也是 $0$（两两独立）。于是 $\operatorname{Var}(Z)=\binom{110}2\cdot\frac1{365}\cdot\frac{364}{365}\approx16.38$（模拟 100 万次得 $16.40$）。注意 $J_{12},J_{13},J_{23}$ 三者并不相互独立：前两个发生，第三个必然发生。不过方差只用到两两的协方差，所以这里够用。和正文对比：按“天”打勾时协方差为负，按“人对”打勾时协方差为零。相关与否取决于怎样拆。
>
> **5.2** 记 $a=\left(1-\frac1k\right)^n$，$b=\left(1-\frac2k\right)^n$。空盒数的均值为 $ka$，方差为 $ka(1-a)+k(k-1)(b-a^2)$。$n=1$ 时 $a=\frac{k-1}k$，$b=\frac{k-2}k$，代入得方差为 $0$（恰好 $k-1$ 个空盒）。$n=4$、$k=3$ 时已枚举验证：均值 $\frac{16}{27}$，方差 $\frac{230}{729}$。
>
> **5.3** $P(X=2)=\frac{364}{365}$，$P(X=1)=\frac1{365}$，所以 $\operatorname{Var}(X)=\frac{364}{365}\cdot\frac1{365}=\frac{364}{133225}$。用公式：$a=\left(\frac{364}{365}\right)^2$，$b=\left(\frac{363}{365}\right)^2$，$365a(1-a)+365\cdot364\,(b-a^2)$ 化简后也是 $\frac{364}{133225}$。

---

## 图 6 与图 7

![[stat110-indicator-cov-page-06.png]]

![[stat110-indicator-cov-page-07.png]]

### 6｜图 6–7 · 第 2 题：两次正态测量中较大值与较小值的相关系数

> [!question] 题目
> **2.** A scientist makes two measurements, considered to be independent standard Normal r.v.s. Find the correlation between the larger and smaller of the values.
>
> Hint: note that $\max(x,y)+\min(x,y)=x+y$ and $\max(x,y)-\min(x,y)=\lvert x-y\rvert$.

图 7 是一种更简单做法的片段，从句子中间开始：

> [!quote] 图 7 转写
> …since $ML=XY$ has mean $E(XY)=E(X)E(Y)=0$. To obtain the correlation, we also need $\operatorname{Var}(M)$ and $\operatorname{Var}(L)$. By symmetry of the Normal, $(-X,-Y)$ has the same distribution as $(X,Y)$, so $\operatorname{Var}(M)=\operatorname{Var}(L)$; call this $v$. Then
> $$E(X-Y)^2=\operatorname{Var}(X-Y)=2,\ \text{and also}$$
> $$E(X-Y)^2=E(M-L)^2=EM^2+EL^2-2E(ML)=2v+\frac2\pi.$$

题意：$X,Y$ i.i.d. $\mathcal N(0,1)$，$M=\max(X,Y)$，$L=\min(X,Y)$，求 $\operatorname{Corr}(M,L)$。

#### 我犯的错

原话：“做复杂了，忽视了 ML=XY，EM+EL=E(X+Y)=E(X)+EY，求 VarM 和 VarL 也搞复杂了，图七是简单一点的做法。”

**误解本质：把 $M,L$ 当成两个要从头求分布的新变量。** 次序统计量（把样本从小到大排序后得到的变量，这里就是 $L$ 和 $M$）的标准流程是：先求 $M$ 的 PDF $f_M(m)=2\varphi(m)\Phi(m)$（$\varphi,\Phi$ 分别是标准正态的 PDF 和 CDF），对它积分得 $E(M)$ 和 $E(M^2)$，再用 $M,L$ 的联合 PDF（在 $l<m$ 上为 $2\varphi(l)\varphi(m)$）算 $E(ML)$。由边缘密度求矩要处理含 $\Phi$ 的积分，联合密度又要在非矩形区域上做二重积分，都很繁琐。

其实 $M,L$ 只是给 $X,Y$ **重新贴了标签**：每次实验中，$\{M,L\}$ 和 $\{X,Y\}$ 是同一对数，只不过 $M$ 总贴在较大的那个上。所以**任何关于两个变量对称的函数，用 $(M,L)$ 算和用 $(X,Y)$ 算结果相同**：
$$M+L=X+Y,\qquad ML=XY,\qquad M^2+L^2=X^2+Y^2.$$
右边都是独立正态变量的简单函数，期望一眼可得。只有在 $(M,L)$ 上不对称的组合，比如 $M-L$，不能直接把 $M,L$ 换成 $X,Y$。它等于 $\lvert X-Y\rvert$（这是 $X,Y$ 的对称函数，但不再是简单的多项式），要多算一步：一个正态变量绝对值的期望。

求方差时还漏了一个对称性：标准正态关于 $0$ 对称，$(-X,-Y)$ 与 $(X,Y)$ 同分布，因此 $L$ 与 $-M$ 同分布，$\operatorname{Var}(L)=\operatorname{Var}(M)$。两个未知的方差直接变成一个，不必分别计算。

这和上一篇 [[Stat 110 多元分布与联合 PDF 错题反思#2｜图 1 · 第 2 题：两个均匀点之间的距离|联合 PDF 复盘第 2 节]] 的教训一致：那里同样用到 $\lvert X-Y\rvert=\max-\min$；先问题目要什么，只要矩就不要先求分布。那里的捷径是 LOTUS，这里的捷径是对称恒等式。

#### 正确的思路和解法

先准备三样东西。

- **$E(M)$ 与 $E(L)$。** $E(M)+E(L)=E(X+Y)=0$，$E(M)-E(L)=E\lvert X-Y\rvert$。$X-Y$ 是独立正态变量的线性组合，仍是正态，均值为 $0$，方差为 $\operatorname{Var}(X)+\operatorname{Var}(-Y)=1+1=2$（方差相加，不是相减）。所以 $X-Y\sim\mathcal N(0,2)$，可以写成 $\sqrt2Z$，其中 $Z\sim\mathcal N(0,1)$。又 $E\lvert Z\rvert=2\int_0^\infty z\varphi(z)\,dz=\frac{2}{\sqrt{2\pi}}\Big[-e^{-z^2/2}\Big]_0^\infty=\frac{2}{\sqrt{2\pi}}=\sqrt{2/\pi}$，所以 $E\lvert X-Y\rvert=\sqrt2\cdot\sqrt{2/\pi}=\frac2{\sqrt\pi}$。解得
$$E(M)=\frac1{\sqrt\pi}\approx0.564,\qquad E(L)=-\frac1{\sqrt\pi}.$$
- **协方差。** $ML=XY$，$E(ML)=E(X)E(Y)=0$，所以
$$\operatorname{Cov}(M,L)=E(ML)-E(M)E(L)=0-\frac1{\sqrt\pi}\cdot\left(-\frac1{\sqrt\pi}\right)=\frac1\pi.$$
- **两个方差相等。** $L=\min(X,Y)=-\max(-X,-Y)$，而 $(-X,-Y)$ 与 $(X,Y)$ 同分布，所以 $L$ 与 $-M$ 同分布，$\operatorname{Var}(L)=\operatorname{Var}(M)$，记作 $v$。

只差 $v$。下面三种求法可以互相验证。

**方法一（图 7 的做法）：展开 $E\big[(M-L)^2\big]$。** 图 7 把 $E\big[(X-Y)^2\big]$ 简写成 $E(X-Y)^2$，意思是“平方的期望”，不是“期望的平方”，下面写全。一方面 $(M-L)^2=(X-Y)^2$，而 $E\big[(X-Y)^2\big]=\operatorname{Var}(X-Y)=2$（因为 $E(X-Y)=0$）。另一方面，由 $E(M^2)=\operatorname{Var}(M)+\big(E(M)\big)^2=v+\frac1\pi$，同理 $E(L^2)=v+\frac1\pi$，再加上 $E(ML)=0$，
$$E\big[(M-L)^2\big]=E(M^2)+E(L^2)-2E(ML)=2v+\frac2\pi.$$
所以 $2v+\frac2\pi=2$，$v=1-\frac1\pi$。

**方法二（提示的做法）：和与差的方差。** 由提示，
$$\operatorname{Var}(M+L)=\operatorname{Var}(X+Y)=2,\qquad\operatorname{Var}(M-L)=\operatorname{Var}\lvert X-Y\rvert=E\big[(X-Y)^2\big]-\big(E\lvert X-Y\rvert\big)^2=2-\frac4\pi.$$
把左边展开：
$$
\begin{aligned}
\operatorname{Var}(M)+\operatorname{Var}(L)+2\operatorname{Cov}(M,L)&=2,\\
\operatorname{Var}(M)+\operatorname{Var}(L)-2\operatorname{Cov}(M,L)&=2-\tfrac4\pi.
\end{aligned}
$$
两式相减，$4\operatorname{Cov}(M,L)=\frac4\pi$，得 $\operatorname{Cov}(M,L)=\frac1\pi$，这一步连 $ML=XY$ 都没用到。两式相加，$\operatorname{Var}(M)+\operatorname{Var}(L)=2-\frac2\pi$，再由两方差相等得 $v=1-\frac1\pi$。这里用的是极化恒等式 $\operatorname{Cov}(U,V)=\frac14\big[\operatorname{Var}(U+V)-\operatorname{Var}(U-V)\big]$。它是代数恒等式 $uv=\frac14\big[(u+v)^2-(u-v)^2\big]$ 的方差版：把 $\operatorname{Var}(U\pm V)=\operatorname{Var}(U)+\operatorname{Var}(V)\pm2\operatorname{Cov}(U,V)$ 两式相减，两个方差项正好消掉。

**方法三：平方和恒等式，最短。** $M^2+L^2=X^2+Y^2$，所以 $E(M^2)+E(L^2)=2$。又 $L$ 与 $-M$ 同分布，所以 $L^2$ 与 $M^2$ 同分布，$E(M^2)=1$。于是
$$v=\operatorname{Var}(M)=E(M^2)-\big(E(M)\big)^2=1-\frac1\pi.$$

**结论。**
$$\operatorname{Corr}(M,L)=\frac{\operatorname{Cov}(M,L)}{\sqrt{\operatorname{Var}(M)\operatorname{Var}(L)}}=\frac{1/\pi}{1-1/\pi}=\frac1{\pi-1}\approx0.467.$$

**对照：硬算的路线（你原来的方向）。** $P(M\le m)=\Phi(m)^2$，所以 $f_M(m)=2\varphi(m)\Phi(m)$，
$$E(M)=\int_{-\infty}^{\infty}2m\,\varphi(m)\Phi(m)\,dm.$$
因为 $\varphi'(m)=-m\varphi(m)$，分部积分得 $E(M)=2\int_{-\infty}^{\infty}\varphi(m)^2\,dm=2\cdot\frac1{2\sqrt\pi}=\frac1{\sqrt\pi}$（$\varphi(m)^2=\frac1{2\pi}e^{-m^2}$，而 $\int_{-\infty}^{\infty}e^{-m^2}\,dm=\sqrt\pi$，所以 $\int\varphi^2=\frac1{2\sqrt\pi}$）。$E(M^2)$ 还要再做一次类似的积分，结果是 $1$；$E(ML)$ 若坚持走这条路，要在 $l<m$ 上对联合密度 $2\varphi(l)\varphi(m)$ 做二重积分（而 $ML=XY$ 一步就给出 $0$）。结果都一样，但每一步都比恒等式难，也更容易出错。数值积分与 200 万次模拟都给出 $E(M)\approx0.564$、$E(M^2)\approx1.000$、$\operatorname{Corr}(M,L)\approx0.467$。

**直觉：为什么相关系数为正。** $M$ 和 $L$ 都含有“整体水平” $\frac{X+Y}{2}$。两次测量都偏高时，较大值和较小值一起偏高。

#### 以后如何避免

1. 遇到 $\max$、$\min$ 或排序后的变量，先列出对称恒等式：和、积、平方和都等于原变量的对应量。
2. 能用对称性（如 $(X,Y)\to(-X,-Y)$）说明两个量同分布时，先用它减少未知数。
3. 只要矩，先找恒等式和线性性，求 PDF 放到最后。
4. 用 $\operatorname{Cov}(U,V)=\frac14\big[\operatorname{Var}(U+V)-\operatorname{Var}(U-V)\big]$ 把协方差转成和与差的方差。提示给出 $M\pm L$ 时，这一招尤其好用。

#### 练手题

6.1 设 $X,Y$ i.i.d. $\operatorname{Unif}(0,1)$，求 $\operatorname{Corr}(\max,\min)$。

6.2 设 $X,Y$ i.i.d. $\operatorname{Expo}(1)$，求 $\operatorname{Corr}(\max,\min)$。用两种方法：对称恒等式（$ML=XY$、$M^2+L^2=X^2+Y^2$）；无记忆性。

6.3 仍用本题的 $X,Y\sim\mathcal N(0,1)$，求 $\operatorname{Cov}(M,X)$。

> [!success]- 提示与答案
> **6.1** $E(M)=\frac23$，$E(L)=\frac13$，$E(ML)=E(XY)=\frac14$，所以 $\operatorname{Cov}(M,L)=\frac14-\frac29=\frac1{36}$。由 $P(M\le t)=t^2$ 得 $f_M(t)=2t$，$E(M^2)=\int_0^1t^2\cdot2t\,dt=\frac12$，$\operatorname{Var}(M)=\frac12-\frac49=\frac1{18}$；由 $(1-X,1-Y)$ 的对称性，$\operatorname{Var}(L)=\frac1{18}$。相关系数 $=\frac{1/36}{1/18}=\frac12$（模拟得 $0.500$）。
>
> **6.2** 用对称恒等式：$E(ML)=E(XY)=1$；$L\sim\operatorname{Expo}(2)$，$E(L)=\frac12$，$E(L^2)=\frac12$；$E(M)=E(X+Y)-E(L)=\frac32$。所以 $\operatorname{Cov}(M,L)=1-\frac34=\frac14$。方差也用恒等式：$E(M^2)=E(X^2+Y^2)-E(L^2)=4-\frac12=\frac72$，$\operatorname{Var}(M)=\frac72-\frac94=\frac54$，$\operatorname{Var}(L)=\frac14$。用无记忆性：$M=L+D$，其中 $D\sim\operatorname{Expo}(1)$ 与 $L$ 独立，于是 $\operatorname{Cov}(M,L)=\operatorname{Var}(L)=\frac14$，$\operatorname{Var}(M)=\frac14+1=\frac54$。相关系数 $=\frac{1/4}{\sqrt{(5/4)(1/4)}}=\frac1{\sqrt5}\approx0.447$（模拟得 $0.447$）。无记忆性的用法见 [[Stat 110 多元分布与联合 PDF 错题反思#5｜图 4 · 第 3 题：两个独立指数变量之差的绝对值|联合 PDF 复盘第 5 节]]。
>
> **6.3** 由对称性 $\operatorname{Cov}(M,X)=\operatorname{Cov}(M,Y)$，所以 $\operatorname{Cov}(M,X)=\frac12\operatorname{Cov}(M,X+Y)=\frac12\operatorname{Cov}(M,M+L)=\frac12\big[\operatorname{Var}(M)+\operatorname{Cov}(M,L)\big]=\frac12\left[1-\frac1\pi+\frac1\pi\right]=\frac12$（模拟得 $0.500$）。

---

## 图 8 与图 9

![[stat110-indicator-cov-page-08.png]]

![[stat110-indicator-cov-page-09.png]]

### 7｜图 8–9 · 第 7 题：随机网络中三角形个数的方差

> [!question] 题目
> **7.** A *network* consists of $n$ *nodes*, each pair of which may or may not have an *edge* joining them. For example, a social network can be modeled as a group of $n$ nodes (representing people), where an edge between $i$ and $j$ means they know each other. Assume the network is undirected and does not have edges from a node to itself (for a social network, this says that if $i$ knows $j$, then $j$ knows $i$ and that, contrary to Socrates' advice, a person does not know himself or herself). A *clique* of size $k$ is a set of $k$ nodes where every node has an edge to every other node (i.e., within the clique, everyone knows everyone). An *anticlique* of size $k$ is a set of $k$ nodes where there are no edges between them (i.e., within the anticlique, no one knows anyone else). For example, the picture below shows a network with nodes labeled $1,2,\dots,7$, where $\{1,2,3,4\}$ is a clique of size 4, and $\{3,5,7\}$ is an anticlique of size 3.
>
> (a) 原图未给出 [待确认]
>
> (b) A *triangle* is a clique of size 3. For a random network as in (a), find the variance of the number of triangles (in terms of $n$).
>
> Hint: find the covariances of the indicator random variables for each possible clique. There are $\binom n3$ such indicator r.v.s, some pairs of which are independent and other pairs of which are dependent.

题意：$n$ 个节点组成无向网络，没有自环。clique 是两两相连的点集，anticlique 是两两不相连的点集，三角形是大小为 3 的 clique。(b) 对 (a) 中的随机网络，求三角形个数的方差。（图 8 所说的 7 节点示意图没有截入。）

**关于 (a)，[待确认]。** 原图没有 (a)，单凭截图无法确定它问了什么。能推断的有两点。第一，(b) 说 “a random network as in (a)”，提示又说只有部分指示变量对相关，你记下的相关对数 $\binom n4\binom42$ 也只在各边独立时成立，所以 (a) 的随机网络应当是**每对节点独立地以同一概率 $p$ 连边**。第二，答案只要求 “in terms of $n$”，说明 $p$ 是一个具体的数，这里推断为 $p=\frac12$。(a) 本身可能是求大小为 $k$ 的 clique 的期望个数。下面在“各边独立、连边概率为 $p$”的模型下推导，再代 $p=\frac12$。若原题只是 $p$ 取值不同，代入即可；若各边不独立，方差公式要重新推导。另外，图 8 专门定义了 anticlique，而 (b) 没有用到，所以 (a) 或后续小问很可能也涉及 anticlique，例如练手 2.3 那样的 Ramsey 型存在性证明。这一点也需要核对原题。

按这个推断，(a) 的解是：$k$ 个点构成 clique，需要它们之间的 $\binom k2$ 条边全部存在，概率为 $p^{\binom k2}$。共有 $\binom nk$ 个 $k$ 点集，由线性性
$$E(\text{大小为 }k\text{ 的 clique 个数})=\binom nk p^{\binom k2}\ \overset{p=1/2}{=}\ \binom nk2^{-\binom k2}.$$

#### 我犯的错

原话：“拆成指示变量之后，算错了需要 Cov 的指示变量的数量，我算的是 3/2(n 3)，因为我认为每个 triangle 可以延伸三个，再去掉重复，答案是 (n 4)(4 2)。”

你的计数框架是对的：先数每个三角形有几个相关的邻居，乘以三角形个数，再除以 2 去掉重复。错在“每个三角形有几个邻居”这一步。

**误解本质：脑中的画面是平面三角剖分，而不是完全图。** 在平面上画三角形网格时，内部的每条边两侧恰好各有一个三角形（图中中央三角形的三条边都是这样的内边），所以一个三角形隔着三条边各有一个邻居，共 3 个。但这里的“三角形”是 $n$ 个点中**任意三点**构成的候选三角形。固定一条边 $\{1,2\}$，第三个点可以是其余 $n-2$ 个点中的任意一个，所以包含这条边的候选三角形有 $n-2$ 个，除去自己还有 $n-3$ 个。三条边合计 $3(n-3)$ 个邻居，而不是 3 个。

![[stat110-triangles-sharing-edge.svg]]

**为什么小例子没能发现。** $n=4$ 时 $n-3=1$，你的 $\frac32\binom43=6$ 恰好等于正确的 $6\binom44=6$。到 $n=5$ 才看出差别：真实是 30 对，你的公式给出 15 对。$n=7$ 时你的公式给出 $\frac32\cdot35=52.5$，连整数都不是，这也是一个报警信号。

**用你的框架改正。** 每个三角形 $3(n-3)$ 个邻居，乘以 $\binom n3$ 再除以 2：
$$\frac12\binom n3\cdot3(n-3)=\frac{n(n-1)(n-2)(n-3)}{4}=6\binom n4,$$
与答案 $\binom n4\binom42$ 一致。

#### 正确的思路和解法

**第一步：拆成指示变量。** 对每个三点集 $T$，令 $I_T$ 表示 $T$ 是三角形（三条边都在）。三角形个数 $X=\sum_TI_T$，共 $\binom n3$ 项。$E(I_T)=p^3$，所以 $E(X)=\binom n3p^3$，且 $\operatorname{Var}(I_T)=p^3(1-p^3)$。

**第二步：按共享的顶点数给每一对 $(S,T)$（$S\ne T$）分类。** 两个指示变量是否相关，只看它们是否用到**同一条边**，因为各条边相互独立。一条边由两个顶点决定；又因为 $S\ne T$，两个三点集最多共享 2 个顶点。所以：

| 共享顶点数 | 共享边数 | 关系 | $\operatorname{Cov}(I_S,I_T)$ |
|---|---|---|---|
| 0 | 0 | 用到的边完全不同，独立 | $0$ |
| 1 | 0 | 只共享一个点，**边仍然各不相同**，独立 | $0$ |
| 2 | 1 | 共享一条边，两者共用到 5 条不同的边 | $p^5-p^6=p^5(1-p)$ |

共享一条边时，两个三角形共用到 $3+3-1=5$ 条边，都在的概率是 $p^5$；减去 $P(I_S=1)P(I_T=1)=p^6$，就是表中的协方差。

注意共享一个顶点的情形：直觉上它们好像有关系，但两个三角形的 6 条边互不相同，而边是相互独立的，所以 $I_S$ 与 $I_T$ 独立。

**第三步：数共享一条边的对。** 用两种独立的数法。

- **方法一（先选四个点）**：两个共享一条边的三角形一共用到 4 个点。先选这 4 个点，有 $\binom n4$ 种；再从这 4 个点中选出共享的那条边，有 $\binom42=6$ 种；剩下两个点各与这条边组成一个三角形，这一对就确定了。所以无序对共有 $6\binom n4$ 个。
- **方法二（数每个三角形的邻居）**：如上所述，每个三角形有 $3(n-3)$ 个共边邻居，无序对数为 $\frac12\binom n3\cdot3(n-3)=6\binom n4$。

两种数法一致；$n=4,5,6,7,10$ 时直接枚举也一致，例如 $n=5$ 时是 30 对。

**第四步：代入方差公式。** 有序对数是无序对数的两倍：
$$\operatorname{Var}(X)=\binom n3p^3(1-p^3)+2\cdot6\binom n4\cdot p^5(1-p)=\binom n3p^3(1-p^3)+12\binom n4p^5(1-p).$$
代入 $p=\frac12$：$p^3(1-p^3)=\frac18\cdot\frac78=\frac7{64}$，$12\cdot\frac1{32}\cdot\frac12=\frac3{16}$，所以
$$\operatorname{Var}(X)=\frac7{64}\binom n3+\frac3{16}\binom n4\qquad\left(p=\tfrac12\right).$$

**检验。**

- $n=3$：只有一个候选三角形，$\operatorname{Var}(X)=\frac7{64}$，且 $\binom34=0$，一致。
- 精确枚举：$p=\frac12$ 时 $n=4,5,6$、$p=0.3$ 时 $n=3,4,5$，枚举全部网络算出的方差都与公式完全一致。例如 $p=\frac12$、$n=5$ 时 $\operatorname{Var}(X)=\frac{65}{32}$；按 $\frac32\binom n3$ 计数会得到 $\frac{25}{16}$。
- $n=10$：公式给出 $52.5$，模拟 20 万次得 $52.52$；按 $\frac32\binom n3$ 计数会得到 $18.75$。

**协方差为正的直觉。** 这和第 5 节正好相反。已知 $S$ 是三角形，就知道共享的那条边存在，$T$ 只需要再有 2 条边，概率从 $p^3$ 升到 $p^2$。这里没有“总资源固定”带来的竞争，而是共享部件带来的相互帮助。

#### 以后如何避免

1. 数相关对时，先按“共享多少”分类（共享 0、1、2 个顶点），逐类判断是否相关，而不是凭一幅画面数邻居。
2. 判断相关，看底层的独立单元（这里是边）是否重叠，而不是看有没有公共顶点。
3. 数完用两种方法交叉验证：先选出全部用到的点再分配角色；或者每个对象的邻居数 × 对象数 ÷ 2。
4. 小例子至少要做到“一般规模”：$n=4$ 时 $n-3=1$，含 $(n-3)$ 的错误会被掩盖，要用 $n=5$ 检验。计数结果必须是整数。
5. 方差公式中的协方差和是对**有序对**求的，别忘了乘 2。

#### 练手题

7.1 固定 $p\in(0,1)$。$n\to\infty$ 时，方差公式的两项中哪一项占主导？由此说明 $\operatorname{SD}(X)/E(X)\to0$。如果按 $\frac32\binom n3$ 计数，协方差项会被低估多少倍？

7.2（$p=\frac12$）令 $Y$ 为大小为 4 的 clique 的个数。按两个 4 点集共享的顶点数 $s=0,1,2,3$ 分类，求 $\operatorname{Var}(Y)$。

7.3（$p=\frac12$）令 $W$ 为边数，$X$ 为三角形个数。求 $\operatorname{Cov}(X,W)$。

> [!success]- 提示与答案
> **7.1** 第一项 $\binom n3p^3(1-p^3)\approx\frac{n^3}{6}p^3(1-p^3)$ 是 $n^3$ 阶，第二项 $12\binom n4p^5(1-p)\approx\frac{n^4}{2}p^5(1-p)$ 是 $n^4$ 阶，第二项占主导。也就是说，**协方差项恰恰是方差的主体**。于是 $\operatorname{SD}(X)\approx n^2\sqrt{p^5(1-p)/2}$，而 $E(X)\approx\frac{n^3p^3}{6}$，二者之比约为 $\frac6n\sqrt{\frac{1-p}{2p}}\to0$：三角形个数集中在均值附近。按 $\frac32\binom n3$ 计数时，协方差项变成 $3\binom n3p^5(1-p)$，与正确值之比为 $\frac{3\binom n3}{12\binom n4}=\frac1{n-3}$，即低估为原来的 $\frac1{n-3}$（$n=10$ 时差 7 倍）。
>
> **7.2** 两个 4 点集共享 $s$ 个顶点时，共享 $\binom s2$ 条边。$s=0,1$ 时独立。$s=2$ 时共享 1 条边，$E(I_AI_B)=2^{-11}$，$\operatorname{Cov}=2^{-11}-2^{-12}=2^{-12}$。$s=3$ 时共享 3 条边，$E(I_AI_B)=2^{-9}$，$\operatorname{Cov}=2^{-9}-2^{-12}=7\cdot2^{-12}$。有序对数：$s=2$ 有 $\binom n4\binom42\binom{n-4}2$ 个，$s=3$ 有 $\binom n4\binom43(n-4)$ 个。又 $\operatorname{Var}(I_A)=2^{-6}(1-2^{-6})=63\cdot2^{-12}$。合计
> $$\operatorname{Var}(Y)=\frac{\binom n4}{4096}\left[63+6\binom{n-4}2+28(n-4)\right].$$
> $n=4,5,6$ 时分别为 $\frac{63}{4096}$、$\frac{455}{4096}$、$\frac{1875}{4096}$，与枚举一致。
>
> **7.3** $W=\sum_eJ_e$，$J_e$ 表示边 $e$ 存在。$\operatorname{Cov}(X,W)=\sum_T\sum_e\operatorname{Cov}(I_T,J_e)$。$e$ 不是 $T$ 的边时二者独立；$e$ 是 $T$ 的边时，$I_T=1$ 推出 $J_e=1$，$\operatorname{Cov}=p^3-p^3\cdot p=p^3(1-p)$。每个三角形有 3 条边，所以 $\operatorname{Cov}(X,W)=3\binom n3p^3(1-p)=\frac3{16}\binom n3$（$n=3,4,5$ 已枚举验证）。

---

## 错误模式总表

| # | 错误模式 | 出现在 | 误解本质 | 矫正动作与自检 |
|---|---|---|---|---|
| 1 | 把计数量当代数式展开 | 图 1 (a) | $\binom X2$ 是“对的个数”。展开成 $\frac{X^2-X}2$ 会把问题推向更高阶的矩，绕回 (b) | 先问“它在数什么”，写成 $\sum_{i<j}I_iI_j$ |
| 2 | 把期望个数当成“至少一个”的概率 | 图 5 第一处 | $E(N_j)=\frac{110}{365}$ 只是 $P(N_j\ge1)$ 的上界（并集界），等号要求不能重复 | 遇到“至少一个”先写补事件；检查 $E(X)$ 是否落在可能取值的内部 |
| 3 | 默认指示变量独立，丢掉协方差 | 图 5 第二处；图 1 的课堂推导；图 9 | 独立性属于某一层对象（人、边），按另一层（天、三角形）定义的指示变量一般相关 | 问“题设对什么独立，我的指示变量按什么定义”；用 1 个人或极小规模检验方差 |
| 4 | 数相关对时用了错误的画面 | 图 9 | 平面三角剖分中每条内边只有 1 个对面三角形，完全图中每条边属于 $n-2$ 个三角形 | 按共享顶点数分类；两种数法交叉；用 $n=5$ 而非 $n=4$ 检验，结果必须是整数 |
| 5 | 证明存在时不知道怎样引入随机性 | 图 2（以为必须显式构造）；图 3（想直接算精确概率）；图 4 同型 | 存在性只需要“成功概率 $>0$”。精确概率需要联合分布（依赖未知的涂法、相关的事件），期望和并集界只要单个对象的概率 | 随机构造 → 单个事件 → 线性性或并集界 → 整值论证 |
| 6 | 没把“失败”拆成小坏事件 | 图 2 | 大事件的概率难算，小事件的概率好算；并集界不要求独立 | 从条件不等式倒读：“个数 × 单个概率 < 1” |
| 7 | 把重贴标签的变量当成新变量 | 图 6 | $\{M,L\}=\{X,Y\}$，对称函数（和、积、平方和）不变 | 先列对称恒等式和对称性，求 PDF 放在最后 |

## 下次动笔前先写的三行

1. **我在数什么？逐项打勾的对象是什么？** 写出 $X=\sum_j I_j$，写清每个 $I_j$ 对应的事件；遇到“至少一个”先写补事件。
2. **题设的独立是针对什么的？** 我的指示变量中，哪些对共享底层的随机单元？按共享程度分类，数出每类的对数。
3. **题目要的是什么？** 要证存在，就算期望或用并集界，不算精确概率；要求矩，就找恒等式和线性性，不先求分布。

> [!note]- 待确认
> - 题目出处：按内容推断为 Harvard Stat 110（Fall 2011）的 Strategic Practice 与 Homework（指示变量、概率方法、协方差三部分），原图没有标出套次。
> - 图 8–9 第 7 题的 (a) 原图未给出。正文推断随机网络为“各边独立、连边概率为 $p$”，并取 $p=\frac12$；推断 (a) 是求 $k$-clique 的期望个数。同时给出了一般 $p$ 下的方差公式；若原题的边不独立，公式需要重推。图 8 定义了 anticlique 而 (b) 未用到，(a) 或后续小问可能涉及 anticlique。图 8 提到的 7 节点示意图没有截入。
> - 图 1 的参数写作 “$b,w,n$”，与教材 $\operatorname{HGeom}(w,b,n)$ 的顺序不同；由 $p=w/N$ 判断 $X$ 数的是白球。
> - 图 7 是解答的中段，前文（$E(M)$、$E(L)$ 和 $\operatorname{Cov}(M,L)=\frac1\pi$ 的推导）没有截入，正文按上下文补全。
> - 图 3 的“2/3 的圆周是红色”按弧长理解，题目默认红色部分的长度有意义。
> - 自述第 7 条的 “(n 4)(4 2)” 理解为 $\binom n4\binom42$，即共享一条边的无序三角形对数；“3/2(n 3)” 理解为 $\frac32\binom n3$。
