---
categories:
  - "[[Problems]]"
areas:
  - "[[Math]]"
course:
  - "[[Harvard Stat 110]]"
source: "Stat 110 Strategic Practice & HW（Beta–Gamma、次序统计量、条件期望）"
topics:
  - "[[Beta-Gamma]]"
  - "[[Order Statistics]]"
  - "[[Exponential Distribution]]"
  - "[[Poisson Process]]"
  - "[[Conditional Expectation]]"
  - "[[Indicator Random Variables]]"
status: review
created: 2026-12-06
updated: 2026-12-07
error_types:
  - 想不到 story
  - 做复杂了
  - 判断证明出错
  - 概念理解偏差
mastery: 2
last_reviewed:
---

# Stat 110 Beta 与 Gamma 分布、次序统计量｜错题反思

> [!example] ✍️ 闭卷重做
> - **图 1 · 第 1 题**：设 $B\sim\operatorname{Beta}(a,b)$，用两种方法求 $1-B$ 的分布（(a) 计算法，(b) 构造性解释），并说明该结论与 Beta 作为二项分布共轭先验的关系 → [[#1｜图 1 · 第 1 题：Beta 变量的补 1 − B]]
> - **图 2 · 第 2 题**：设 $X\sim\operatorname{Gamma}(a,\lambda)$ 与 $Y\sim\operatorname{Gamma}(b,\lambda)$ 独立，其中 $a,b$ 为正整数。用三种方法证明 $X+Y\sim\operatorname{Gamma}(a+b,\lambda)$（对应原题 (a)(b)(c)）→ [[#图 2|图 2 · 第 2 题]]
> - **图 3 · 第 3 题**：Fred 等上班车 $X\sim\operatorname{Gamma}(a,\lambda)$ 分钟，再等下班车 $Y\sim\operatorname{Gamma}(b,\lambda)$ 分钟，$X,Y$ 独立。问比值 $X/Y$ 与总等待时间 $X+Y$ 是否独立？ → [[#3｜图 3 · 第 3 题：Fred 等车，比值与总时间是否独立]]
> - **图 4、图 5 · 第 2 题**：设 $X,Y$ 独立同分布于 $\operatorname{Expo}(\lambda)$，$M=\max(X,Y)$。用两种独立方法证明 $M$ 与 $X+\frac12 Y$ 同分布（对应原题 (a)(b)）→ [[#图 4|图 4 · 第 2 题 (a)]]、[[#图 5|图 5 · 第 2 题 (b)]]
> - **图 6 · 第 3 题**：设 $X_1,X_2,\dots,X_n$ i.i.d.，CDF 为 $F$、PDF 为 $f$。求次序统计量 $X_{(i)}$ 与 $X_{(j)}$（$1\le i<j\le n$）的联合 PDF → [[#图 6|图 6 · 第 3 题]]
> - **图 7 · 某题**：设 $X,Y$ 为独立正随机变量且期望有限。(a) 举一个 $E\left(\frac{X}{X+Y}\right)\ne\frac{E(X)}{E(X+Y)}$ 的例子并精确算出两边；(b) 若 $X,Y$ i.i.d.，上式是否一定成立？(c) 若 $X\sim\operatorname{Gamma}(a,\lambda)$、$Y\sim\operatorname{Gamma}(b,\lambda)$ 独立，不用微积分证明对任意实数 $c>0$ 有 $E\left(\frac{X^c}{(X+Y)^c}\right)=\frac{E(X^c)}{E((X+Y)^c)}$ → [[#7｜图 7 · 某题 (b)：X、Y 独立同分布时 E(X/(X+Y)) 与 E(X)/E(X+Y)]]
> - **图 8 · 某题**：独立 Bernoulli 试验，每次成功概率为 $p$，设 $X$ 为集齐 $r$ 次成功前发生的失败次数。(a) 求 $p\to 0$ 时 $\frac{p}{1-p}X$ 的极限分布（写出 PDF，若是已学分布则给出名称与参数）；(b) 从直觉上解释 (a) 的结论为何合理 → [[#图 8|图 8 · 某题]]
> - **图 9 · 第 5 题**：设 $X\sim\operatorname{Bin}(n,p)$、$B\sim\operatorname{Beta}(j,n-j+1)$（$n,j$ 为正整数且 $j\le n$）。不用微积分证明 $P(X\ge j)=P(B\le p)$ → [[#9｜图 9 · 第 5 题：二项尾概率等于 Beta 的 CDF]]
> - **图 10 · 第 6 题**：重复抛一枚正面概率为 $p\in(0,1)$ 的硬币。(a) 求首次看到 $HT$ 的期望抛掷次数；(b) 求首次看到 $HH$ 的期望抛掷次数；(c) 若 $p$ 未知且取先验 $\operatorname{Beta}(a,b)$（$a,b>2$），用 $a,b$ 写出 (a)(b) 的对应结果 → [[#10｜图 10 · 第 6 题 (a)：等到 HT 的期望抛掷次数]]
> - **图 11 · 第 7 题**：哈佛有 $n$ 对室友（共 $2n$ 名学生），每人独立以概率 $p$ 选修 Stat 110。设 $N$ 为选课总人数，$X$ 为两人都选课的室友对数，求 $E(X)$ 与 $E(X\mid N)$ → [[#11｜图 11 · 第 7 题：室友对与条件期望 E(X｜N)]]
> 
> 先别往下看，自己做一遍；做完更新 `last_reviewed`，做错就把 `mastery` 调低。

> [!tldr]- 📌 速览
> - 这组题大多能算出来，卡住的是“讲故事”和做复杂了：默认走“求密度 → 积分”路线，跳过了“它是谁的生成机制、能不能归约”这一步。
> - 每个分布至少要记两张“身份证”（公式 + 生成机制）；指数无记忆重启、多项计数、对称性都是跨篇重复卡点。
> - 动笔前先写三行：这是谁的时间、份额或计数？能否等同于已知量的函数或已知事件？有没有对称性、无记忆性或条件化可用？三行都写不出再去求分布、画区域、积分。
> 
> | 节 | 错误 | 看到什么信号 | 对策 |
> |---|---|---|---|
> | 1 | 只用共轭先验理解 $1-B$，没想到 story 证明 | Beta 变量的某个函数（$1-B$、$\frac{B}{1-B}$、乘积），且要求 story proof | 先写出构造型表示（银行邮局 $B=\frac{X}{X+Y}$ 或均匀次序统计量），区分“解释合理”与“证明” |
> | 2 | 把 Gamma 当密度公式，没想到泊松过程的 story 解释 | 同族变量独立相加（同速率 Gamma、同成功率二项/负二项、泊松） | 整数形状 Gamma 先想“泊松过程第 $a$ 次到达”，核对整数形状、同速率、独立后把两段接起来 |
> | 3 | 从头二维换元（对，但做复杂了），没先归约 | 问 $g(X,Y)$ 与 $h(X,Y)$ 是否独立，且能写成已知量的函数 | 先问是不是某对已知独立量（如 $W$ 与 $T$）的函数，用“独立变量的函数仍独立”一行归约 |
> | 4 | 只习惯条件概率写法、不熟二重积分，存在漏掉支撑约束的隐患 | 求 $P(g(X,Y)\le x)$ | 先在平面上画区域标顶点，再选外层变量（即条件化变量），检查条件概率为 $0$ 和恒为 $1$ 的范围 |
> | 5 | 把 $\max$ 当求 CDF 的函数，没想到无记忆性重启（跨篇第二次） | 独立指数加上 $\min$、$\max$ 或次序统计量 | 按“有人完成”的时刻切段重启；独立同率时每段速率 $=$ 剩余个数 $\times\lambda$，结合尺度性质 $cX\sim\operatorname{Expo}(\lambda/c)$ |
> | 6 | 没把 PDF 读成落进小格子的概率，没想到画图 + 多项计数（跨篇第二次） | “按排名定义的量”（第几小、最大、最小、两个次序统计量）的密度 | 画数轴分格子、标各格点数，系数用多项系数、概率是各格概率之积，补上 $a<b$ |
> | 7 | 凭“比值期望不等于期望比值”的口号判错，没试小例子、没用 i.i.d. | 问“是否一定成立”，且题目新增 i.i.d. 等对称条件 | 先查定义域与可积性，用手算最小例子定方向，再用交换对称性 + 互补和线性性证明 |
> | 8 | 把离散与连续分布孤立开，没想到直觉 story 解释 | 问为什么缩放后的离散分布趋于某个连续分布（intuitively） | 用“离散 ↔ 连续”对照表（几何↔指数、负二项↔Gamma、二项↔泊松）叫出 story，再用均值对齐定缩放 |
> | 9 | 比较两边积分（用了微积分，不合要求），忘了公式背后的事件等价 | 一边是离散计数尾概率、另一边是连续变量 CDF，且要求 without calculus | 在同一组变量上找事件等价：“计数 $\ge j$” $\iff$ “第 $j$ 小 $\le$ 阈值”（二项↔Beta、泊松↔Gamma） |
> | 10 | 用期望递推（对，但略复杂），没想到 HT 可直接拆段 | 重复试验等某个模式出现 | 先画状态图；固定阶段链、无回退边就写成首次成功等待之和，有回退边用一步分析递推 |
> | 11 | 把 $E(X\mid N)$ 里的 $N$ 当未知数（概念误用） | 求 $E(Y\mid Z)$，尤其是给定总数 $N$ | 第一行固定 $N=k$、重描述条件模型（参数消失、独立性改变），最后换回 $N$ 并用 Adam 定律回代检查 |
> | 专题 | 判断真假与证明题无从下手，一上来就硬算或凭口号 | “是否一定成立”或证明题 | 先查意义与手算小例子定方向（反例须满足全部假设），再按“对称 → 线性 → 归约 → 条件化 → 积分”顺序试工具 |

原题共十一张图，下文“图 1”到“图 11”按顺序对应。从内容看，图 1–3 出自 Strategic Practice 的 *Beta and Gamma Distributions* 一节（第 1 题、第 2 题 (c)、第 3 题），图 4–6 出自次序统计量一节（第 2 题 (a)、第 2 题 (b)、第 3 题），图 7–11 是习题解答的截图，其中图 7、图 8 只看得出是某题的 (b)，图 9–11 是第 5 题、第 6 题 (a) 和第 7 题。原图没有印出套次和节名，图 2 也没有题号，这些都按内容推断，见文末“待确认”。

十一张图都是印刷体的题目和参考解答，没有你自己的解题过程，所以下文“你的做法”都从你的原话还原，推断的地方标“推测”。图 2、7、8、10 的题干或其余小问没有截入，正文按 vault 里的 Blitzstein & Hwang 教材习题原文补全（图 2 为 Ch 8 习题 29，图 7 为 Ch 8 习题 34，图 8 为 Ch 8 习题 54，图 10 为 Ch 9 习题 11），并标 [待确认]。

配套讲义：[[Stat110-03-Ch8-变量替换卷积与次序统计量]]（Beta、Gamma、银行邮局故事、次序统计量，本篇的主讲义）、[[Stat110-01-Ch6-指数分布矩体系与矩母函数]]（无记忆性、MGF）、[[Stat110-04-Ch9-条件期望与Adam-Eve法则]]（一步分析、给定随机变量的条件期望）、[[Stat110-02-Ch7-联合分布与多元正态]]（非矩形区域的二重积分、多项分布）。之前的两篇复盘 [[Stat 110 多元分布与联合 PDF 错题反思]] 和 [[Stat 110 指示变量、协方差与概率方法错题反思]] 里有三处和本篇是同一个卡点（无记忆性、多项系数、证明题），正文到了那里会链回去。

正文把十一张图按顺序编为第 1–11 节，练手题编号的第一位就是节号，例如练手 4.2 属于第 4 节（图 4）。第 11 节之后是“判断真假与证明题”专题，最后是四节跨题总结。

## 自我反思（原话）

> [!quote]- 原话（点开查看）
> ```
> 图一：没有想到通过这种story的方法来解释1 - B, 我只能大概通过二项式分布的1-B来理解这件事, 因为Beta是Bin的共轭先验
> 图二：没想到这种story解释
> 图三：没有想到他这种解法, 我是通过W和X+Y独立一样的方法验证这道题的
> 图四：我感觉自己对这种X+Y/2 <= x的概率的多重积分写法不是很熟悉, 我每次用的都是条件概率再写,
> 图五：这种story讲法我根本想不到
> 图六：我没想到这种解法
> 图七：没想到这种解法, 我一开始认为这是错的
> 图八：这种story且intuitively的解法我也没想到
> 图九：我没想到这种看法, 我是将左边和右边分别看成次序统计量, 比照积分发现相等做的
> 图十：我没想到他这种理解, 是用期望的递推来算的
> 图十一：我大体上都想到了, 唯一没做好的地方是我把E(X|N)中的N当作未知数来做了
> 整体上看, 大多数题目我都能写, 但是关键问题是我总是把题目做复杂,
> 同时几乎每一道要求story和intuitively的题我都不会做
> 我以后想做QR, 所以我想培养自己的概率直觉, 我该怎么办
> 还欠缺的一点就是像图七这种证明或者自己判断的题, 我也总是做错, 也不知道怎么证, 感觉自己没抓到概率的基本方法, 很多时候是瞎猫碰见死耗子硬耗
> ```

## 先建立一个画面：每个分布都有几张“身份证”

这组题有一个共同点：你大多能算出来，卡住的是“讲故事”。讲故事并不神秘，它只做一件事：**把题目里的随机变量写成另一个你熟悉的随机机制的产物**，然后结论在那个机制里一眼可见。所以每个分布至少要记两张“身份证”，一张是公式，另一张（或几张）是它的生成机制：

| 分布                                         | 公式身份                                                                          | 生成机制（story）                                                                                                                                                                                    |
| ------------------------------------------ | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| $\operatorname{Expo}(\lambda)$，$\lambda>0$ | 密度 $\lambda e^{-\lambda x}$（$x>0$，其余为 $0$）                                    | 泊松过程的到达间隔；无记忆，随时可以“重启计时”                                                                                                                                                                       |
| $\operatorname{Gamma}(a,\lambda)$，$a$ 为正整数 | 密度 $\frac{\lambda^a}{\Gamma(a)}x^{a-1}e^{-\lambda x}$（$x>0$；一般 $a,\lambda>0$） | 泊松过程第 $a$ 次到达的时刻 $=a$ 个独立 $\operatorname{Expo}(\lambda)$ 之和                                                                                                                                    |
| $\operatorname{Beta}(a,b)$，$a,b>0$         | 密度 $\propto x^{a-1}(1-x)^{b-1}$（$0<x<1$）                                      | ① 二项分布 $p$ 的共轭先验；② 银行邮局：$\frac{X}{X+Y}$，$X\sim\operatorname{Gamma}(a,\lambda)$、$Y\sim\operatorname{Gamma}(b,\lambda)$ 独立、同速率；③ $a,b$ 为正整数时：$a+b-1$ 个独立 $\operatorname{Unif}(0,1)$ 点中第 $a$ 小的那个 |
| 次序统计量 $X_{(j)}$                            | 密度公式                                                                          | 数轴上排队：第 $j$ 小 $\le x$ 当且仅当至少 $j$ 个点 $\le x$                                                                                                                                                    |
| $\operatorname{NBin}(r,p)$，$r$ 为正整数        | PMF                                                                           | 伯努利试验中第 $r$ 次成功前的失败次数；连续版是 $\operatorname{Gamma}(r,\cdot)$                                                                                                                                     |

**银行邮局定理（完整陈述，全篇反复用到）。** 设 $X\sim\operatorname{Gamma}(a,\lambda)$、$Y\sim\operatorname{Gamma}(b,\lambda)$ 独立，$a,b>0$ 为任意实数，**速率相同**。则 $W=\frac X{X+Y}\sim\operatorname{Beta}(a,b)$，$T=X+Y\sim\operatorname{Gamma}(a+b,\lambda)$，并且 $W$ 与 $T$ 独立。讲义里常取 $\lambda=1$ 来证；一般的 $\lambda$ 只是把 $X$、$Y$ 同时乘以常数 $\frac1\lambda$，份额 $W$ 不变，总时间 $T$ 只被缩放，所以结论照样成立。

十一张图里，题解的“妙法”都是挑对一张身份证：

| 图 | 你走的路（据原话） | 题解用的身份证 |
|---|---|---|
| 图 1 | 共轭先验（对，但只是解释） | 银行邮局：$1-B=\frac{Y}{X+Y}$ |
| 图 2 | （(c) 想不到） | 泊松过程：先到 $a$ 次，再到 $b$ 次 |
| 图 3 | 二维换元（对） | $\frac XY$ 是 $W$ 的函数 |
| 图 4 | 条件概率（对） | 同一个二重积分，换个外层 |
| 图 5 | （想不到） | 无记忆性：在第一个人完成时重启 |
| 图 6 | （想不到） | 数轴上分五组，多项计数 |
| 图 7 | 以为不成立 | 交换对称性 + 线性性 |
| 图 8 | （想不到） | 几何↔指数，负二项↔Gamma |
| 图 9 | 比较两边的积分（对，但用了微积分） | “至少 $j$ 个成功”$\iff$“第 $j$ 小 $\le p$” |
| 图 10 | 期望递推（对） | 先等 H，再等 T |
| 图 11 | 把 $N$ 当未知数 | 给定 $N=k$，模型变成超几何 |

---

## 图 1

![[stat110-beta-gamma-page-01.png]]

### 1｜图 1 · 第 1 题：Beta 变量的补 1 − B

> [!question] 题目
> **1.** Let $B\sim\operatorname{Beta}(a,b)$. Find the distribution of $1-B$ in two ways: (a) using a change of variables and (b) using a story proof. Also explain why the result makes sense in terms of Beta being the conjugate prior for the Binomial.

题意：$B\sim\operatorname{Beta}(a,b)$，求 $1-B$ 的分布。(a) 用换元；(b) 用 story 证明；最后用“Beta 是二项分布的共轭先验”解释结果为什么合理（下文称“第三问”）。截图在 (b) 的解答后结束，第三问的参考解答没有截入。

#### 我犯的错

- (a) 原话没有提到，下面给出完整解答，未出错，供参考。
- (b) 原话：“没有想到通过这种 story 的方法来解释 1 − B”。
- 第三问：原话：“我只能大概通过二项式分布的 1−B 来理解这件事，因为 Beta 是 Bin 的共轭先验”。

**先说对的部分。** 你的这个理解正是第三问要的答案，不是“大概”，是对的：先验 $p\sim\operatorname{Beta}(a,b)$ 的密度 $\propto p^{a-1}(1-p)^{b-1}$，形状就像以均匀先验 $\operatorname{Beta}(1,1)$ 为起点、看过 $a-1$ 次成功和 $b-1$ 次失败之后的后验（“伪观测”；只有 $a-1$、$b-1$ 都是非负整数时才能真的读成观察次数）。教材和 Ch 8 讲义按均值 $\frac a{a+b}$ 的口径，简记为“$a$ 次先验成功、$b$ 次先验失败”。不论哪种记法，$1-p$ 是失败的概率，把“成功”“失败”两个标签互换，两类伪观测的个数也互换，所以 $1-p\sim\operatorname{Beta}(b,a)$。

**真正缺的是什么。** 第三问只要求“解释为什么合理”，而 (b) 要求“证明”。共轭先验这张身份证说的是“$p$ 怎样随数据更新”；要从它推出 $1-B$ 的分布，还得另外说明标签互换后先验变成什么，而这恰恰就是要证的结论。所以你从它出发只能“理解”，推不出结论。你手里的 Beta 只有“先验”这一张身份证，缺了“银行邮局”和“次序统计量”两张**构造型**身份证。构造型身份证的好处是：Beta 变量被写成别的随机变量的函数，$1-B$ 也就跟着写成了函数，分布自然就出来了。

**看到什么信号就该想到 story。** 题目问 Beta 变量的某个函数（$1-B$、$\frac B{1-B}$、两个 Beta 的乘积）服从什么分布，又说 “story proof”，就先写 $B=\frac X{X+Y}$。“$1-$份额”就是“另一方的份额”，两人互换角色。

#### 正确的思路和解法

**(a) 换元。** 令 $W=1-B$。$g(t)=1-t$ 在 $(0,1)$ 上严格单调，反函数为 $t=1-w$，$\left\lvert\frac{dt}{dw}\right\rvert=1$。所以对 $0<w<1$，

$$f_W(w)=f_B(1-w)\cdot1=\frac{\Gamma(a+b)}{\Gamma(a)\Gamma(b)}(1-w)^{a-1}w^{b-1},$$

区间外为 $0$。这正是 $\operatorname{Beta}(b,a)$ 的密度（两个指数的位置互换了）。

**(b) story 一：银行邮局。** 取独立的 $X\sim\operatorname{Gamma}(a,1)$、$Y\sim\operatorname{Gamma}(b,1)$。银行邮局定理（完整陈述见开头的身份证表下方；讲义见 [[Stat110-03-Ch8-变量替换卷积与次序统计量#2. Bank–Post Office Story 直觉（银行与邮局故事）|Ch 8 讲义 §2.5]]）说 $\frac X{X+Y}\sim\operatorname{Beta}(a,b)$，所以可以把 $B$ 表示成 $\frac X{X+Y}$。于是

$$1-B=\frac{Y}{X+Y}=\frac{Y}{Y+X}.$$

右边是“$Y$ 在银行、$X$ 在邮局”的同一个故事，形状参数分别是 $b$、$a$，再用一次定理，$1-B\sim\operatorname{Beta}(b,a)$。这里只用到“分布相同的表示可以互换”：$B$ 和 $\frac X{X+Y}$ 同分布，所以 $1-B$ 和 $1-\frac X{X+Y}$ 同分布。银行邮局定理对任意实数 $a,b>0$ 成立，这个证明不需要 $a,b$ 是整数。

**(b) story 二：次序统计量反射（$a,b$ 为正整数时）。** 取 $n=a+b-1$ 个独立的 $\operatorname{Unif}(0,1)$，则 $U_{(a)}\sim\operatorname{Beta}(a,b)$（讲义同上 §2.6 第 3 点）。令 $V_i=1-U_i$，它们仍然是独立均匀的。把数轴翻转，大小顺序完全反过来：原来在 $U_{(a)}$ 右边的 $n-a=b-1$ 个点翻到了左边，所以原来第 $a$ 小的点变成第 $n-a+1=b$ 小的点，即 $1-U_{(a)}=V_{(b)}\sim\operatorname{Beta}(b,\,n-b+1)=\operatorname{Beta}(b,a)$。

**第三问：共轭先验的解释（这就是你的答案，写完整）。** 先验 $p\sim\operatorname{Beta}(a,b)$，观察 $n$ 次独立试验中有 $k$ 次成功，后验是 $p\mid\text{数据}\sim\operatorname{Beta}(a+k,\,b+n-k)$。换个视角，把“失败”当成要估计的事件，它的概率是 $1-p$，观察到的“成功”（原来的失败）有 $n-k$ 次。如果 $1-p\sim\operatorname{Beta}(b,a)$，按同样的更新规则，后验应为 $\operatorname{Beta}(b+n-k,\,a+k)$；而由 (a)，$p$ 的后验 $\operatorname{Beta}(a+k,b+n-k)$ 推出 $1-p$ 的后验恰好是 $\operatorname{Beta}(b+n-k,a+k)$。两个视角的更新完全一致，说明结论 $1-B\sim\operatorname{Beta}(b,a)$ 与“标签可以互换”这一常识相容（讲义见 [[Stat110-03-Ch8-变量替换卷积与次序统计量#3. Beta–Binomial 共轭先验更新与“伪观测数”直觉|Ch 8 讲义 §2.3 第 3 点]]）。

**自检。** $E(B)=\frac a{a+b}$，所以 $E(1-B)=\frac b{a+b}$，正是 $\operatorname{Beta}(b,a)$ 的均值。$a=b$ 时 $B$ 与 $1-B$ 同分布，密度关于 $\frac12$ 对称，也对。

#### 以后如何避免

1. 每个分布至少能说出两种生成机制。Beta：先验、银行邮局、均匀次序统计量。
2. 题目写 “story proof” 时，第一步是写出一个表示（“$B=$ 某某的函数”），而不是写密度。
3. 区分“解释为什么合理”和“证明”：前者可以用语义（标签互换），后者要有一个能推出分布的表示或计算。

#### 练手题

1.1 设 $B_1\sim\operatorname{Beta}(a,b)$、$B_2\sim\operatorname{Beta}(a+b,c)$ 独立。不用积分，说明 $B_1B_2\sim\operatorname{Beta}(a,b+c)$。

1.2 设 $a=3$、$b=2$。用次序统计量的 story 说明 $1-B\sim\operatorname{Beta}(2,3)$：具体写出用几个均匀点、取第几小、翻转后变成第几小。

1.3 先验 $p\sim\operatorname{Beta}(2,3)$，10 次独立试验中 7 次成功。分别写出 $p$ 和 $1-p$ 的后验，并说明它们互相一致。

> [!success]- 提示与答案
> **1.1** 取独立的 $X\sim\operatorname{Gamma}(a,1)$、$Y\sim\operatorname{Gamma}(b,1)$、$Z\sim\operatorname{Gamma}(c,1)$。令 $B_1=\frac X{X+Y}$，$B_2=\frac{X+Y}{X+Y+Z}$。由银行邮局定理，$B_1$ 与 $X+Y$ 独立，而 $Z$ 与 $(X,Y)$ 独立，所以 $B_1$、$X+Y$、$Z$ 三者相互独立；$B_2$ 是 $(X+Y,Z)$ 的函数，所以与 $B_1$ 独立，且 $X+Y\sim\operatorname{Gamma}(a+b,1)$ 给出 $B_2\sim\operatorname{Beta}(a+b,c)$。这一对 $(B_1,B_2)$ 和题目的分布相同，而 $B_1B_2=\frac X{X+Y+Z}$，$Y+Z\sim\operatorname{Gamma}(b+c,1)$，所以 $B_1B_2\sim\operatorname{Beta}(a,b+c)$。（取 $a=2$、$b=1.5$、$c=3$ 模拟 100 万次，均值 $0.30783$，理论 $\frac2{6.5}=0.30769$。）
> 
> **1.2** 用 $a+b-1=4$ 个均匀点，$B$ 取第 3 小的 $U_{(3)}\sim\operatorname{Beta}(3,2)$。翻转 $V_i=1-U_i$ 后，原来第 3 小的点在 4 个点里变成第 $4-3+1=2$ 小，$1-U_{(3)}=V_{(2)}\sim\operatorname{Beta}(2,3)$。（模拟均值 $0.4006$，理论 $\frac25$。）
> 
> **1.3** $p\mid\text{数据}\sim\operatorname{Beta}(2+7,3+3)=\operatorname{Beta}(9,6)$。从失败的视角，$1-p$ 的先验是 $\operatorname{Beta}(3,2)$，“成功”（原来的失败）3 次、“失败”7 次，后验 $\operatorname{Beta}(3+3,2+7)=\operatorname{Beta}(6,9)$；而由 (a)，$\operatorname{Beta}(9,6)$ 的补正是 $\operatorname{Beta}(6,9)$，一致。

> [!remember] 一句话记住
> 看到 Beta 的 story proof，第一步先写出构造型表示（银行邮局 $B=\frac{X}{X+Y}$ 或均匀次序统计量）而不是写密度；共轭先验的标签互换用来解释合理，推分布要靠构造或换元。

---

## 图 2

![[stat110-beta-gamma-page-02.png]]

### 2｜图 2 · 第 2 题 (c)：用 story 证明 Gamma 相加

> [!question] 题目
> **2.** Let $X\sim\operatorname{Gamma}(a,\lambda)$ and $Y\sim\operatorname{Gamma}(b,\lambda)$ be independent, with $a$ and $b$ integers. Show that $X+Y\sim\operatorname{Gamma}(a+b,\lambda)$ in three ways: (a) with a convolution integral; (b) with MGFs; (c) with a story proof.
> 
> 截图只有 “(c) with a story proof.” 和它的解答，没有题号。题干与 (a)(b) 按教材 Ch 8 习题 29 原文补全，题号“第 2 题”据上下文推断 [待确认]。

题意：$X\sim\operatorname{Gamma}(a,\lambda)$、$Y\sim\operatorname{Gamma}(b,\lambda)$ 独立，$a,b$ 为整数。用卷积、MGF、story 三种方法证明 $X+Y\sim\operatorname{Gamma}(a+b,\lambda)$。

#### 我犯的错

- (c) 原话：“没想到这种 story 解释”。
- (a)(b) 原话没有提到，下面给出完整解答，未出错，供参考。

**误解本质：把 Gamma 当成一个密度公式，而不是“等第 $a$ 次到达的时间”。** 整数形状的 $\operatorname{Gamma}(a,\lambda)$ 就是泊松过程（速率 $\lambda$）中第 $a$ 次到达的时刻，也就是 $a$ 个独立 $\operatorname{Expo}(\lambda)$ 间隔之和。有了这个画面，“$X+Y$”就是“先等 $a$ 次，再接着等 $b$ 次”，一共等了 $a+b$ 次。

**story 的适用条件（这本身就是判断题常考点）。** 需要 $a,b$ 是正整数（才能说“第几次到达”），并且**速率相同**（才能接在同一个过程上）。速率不同时结论确实不成立：练手 2.2 中 $\operatorname{Expo}(1)+\operatorname{Expo}(2)$ 不是 Gamma。非整数的 $a,b$ 结论仍成立，但要用 (a)(b) 的计算或银行邮局定理（开头完整陈述中的 $T\sim\operatorname{Gamma}(a+b,\lambda)$）来证。

**信号。** 同族变量独立相加（同速率的 Gamma、同成功率的二项和负二项、任意参数的泊松），先想“把两段实验接起来”。

#### 正确的思路和解法

**(c) story。** 取一个速率为 $\lambda$ 的泊松过程。令 $X$ 为第 $a$ 次到达的时刻，$Y$ 为从那以后再等 $b$ 次到达所需的时间。到达间隔是独立的 $\operatorname{Expo}(\lambda)$，$X$ 由前 $a$ 个间隔决定，$Y$ 由接下来的 $b$ 个间隔决定，所以 $X\sim\operatorname{Gamma}(a,\lambda)$、$Y\sim\operatorname{Gamma}(b,\lambda)$ 且相互独立，和题设的联合分布相同。$X+Y$ 是第 $a+b$ 次到达的时刻，所以 $X+Y\sim\operatorname{Gamma}(a+b,\lambda)$。∎

**(a) 卷积（未出错，供参考）。** 对 $s>0$，

$$
\begin{aligned}
f_{X+Y}(s)&=\int_0^s\frac{\lambda^a}{\Gamma(a)}x^{a-1}e^{-\lambda x}\cdot\frac{\lambda^b}{\Gamma(b)}(s-x)^{b-1}e^{-\lambda(s-x)}\,dx\\
&=\frac{\lambda^{a+b}e^{-\lambda s}}{\Gamma(a)\Gamma(b)}\int_0^s x^{a-1}(s-x)^{b-1}\,dx
=\frac{\lambda^{a+b}e^{-\lambda s}}{\Gamma(a)\Gamma(b)}\,s^{a+b-1}B(a,b),
\end{aligned}
$$

其中最后一步令 $x=su$，$dx=s\,du$：$x^{a-1}(s-x)^{b-1}$ 给出 $s^{a+b-2}$，$dx$ 再给出一个 $s$，合计 $s^{a+b-1}$；剩下的 $\int_0^1u^{a-1}(1-u)^{b-1}du=B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$。代入得 $f_{X+Y}(s)=\frac{\lambda^{a+b}}{\Gamma(a+b)}s^{a+b-1}e^{-\lambda s}$，正是 $\operatorname{Gamma}(a+b,\lambda)$。注意 $e^{-\lambda x}e^{-\lambda(s-x)}=e^{-\lambda s}$ 能提出积分号，靠的就是**速率相同**。

**(b) MGF（未出错，供参考）。** $\operatorname{Gamma}(a,\lambda)$ 的 MGF 是 $\left(\frac{\lambda}{\lambda-t}\right)^a$，$t<\lambda$。独立和的 MGF 是乘积：

$$M_{X+Y}(t)=\left(\frac{\lambda}{\lambda-t}\right)^a\left(\frac{\lambda}{\lambda-t}\right)^b=\left(\frac{\lambda}{\lambda-t}\right)^{a+b},\qquad t<\lambda,$$

由 MGF 唯一性得结论（讲义见 [[Stat110-01-Ch6-指数分布矩体系与矩母函数]] §2.5）。(a)(b) 都没有用到 $a,b$ 是整数。

**三种方法各自适合的场合。** story 一行就完，但只覆盖整数形状；MGF 最省事且覆盖所有正实数形状；卷积最原始，这里用到了 Beta 函数与 Gamma 函数的关系 $B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$。反过来，若不预先知道这条恒等式，只要把卷积结果对 $s$ 积分、令总概率为 $1$，就能把它解出来。

#### 以后如何避免

1. 见到整数形状的 Gamma，脑中立刻出现“泊松过程第 $a$ 次到达”。
2. 用 story 之前先核对适用条件：整数形状、速率相同、独立。
3. 结论“同族相加仍同族”要对照参数：Gamma 要同速率，二项、负二项要同成功率；泊松例外，参数不同也可以相加，和的参数是参数之和。

#### 练手题

2.1 设 $X\sim\operatorname{Gamma}(3,\lambda)$。不用积分，求 $P(X>t)$。

2.2 设 $X\sim\operatorname{Expo}(1)$、$Y\sim\operatorname{Expo}(2)$ 独立。$X+Y$ 服从 Gamma 分布吗？求它的 CDF，并和第 4 节的 $M=\max$ 比较。

2.3 设 $X\sim\operatorname{NBin}(r,p)$、$Y\sim\operatorname{NBin}(s,p)$ 独立（都数“成功前的失败次数”）。用 story 求 $X+Y$ 的分布。

> [!success]- 提示与答案
> **2.1** $X>t$ 当且仅当到时刻 $t$ 为止到达不足 3 次，而 $[0,t]$ 内的到达数 $N_t\sim\operatorname{Pois}(\lambda t)$。所以对 $t\ge0$，$P(X>t)=P(N_t\le2)=e^{-\lambda t}\left(1+\lambda t+\frac{(\lambda t)^2}{2}\right)$；$t<0$ 时 $P(X>t)=1$。（$\lambda=1.3$、$t=2$ 时为 $0.51843$，模拟 $0.51848$。）
> 
> **2.2** 不是。两段等待的速率不同，接不到同一个泊松过程上。直接卷积：对 $s>0$，$f(s)=\int_0^s e^{-x}\cdot2e^{-2(s-x)}dx=2(e^{-s}-e^{-2s})$，CDF 为 $1-2e^{-s}+e^{-2s}=(1-e^{-s})^2$（$s\ge0$；$s<0$ 时为 $0$）。它不是 $c\,s^{k-1}e^{-\lambda s}$ 的形式，所以不是 Gamma；而它恰好等于两个独立 $\operatorname{Expo}(1)$ 的最大值的 CDF。这就是第 4、5 节的结论（取 $\lambda=1$）：$\max(X_1,X_2)\overset{d}{=}\operatorname{Expo}(2)+\operatorname{Expo}(1)$。（$s=1$ 处理论 $0.39958$，模拟 $0.40038$。）
> 
> **2.3** 同一串成功率为 $p$ 的独立试验，按“每次成功”切段：第 $k$ 段是第 $k-1$ 次与第 $k$ 次成功之间的失败数 $G_k$，$G_1,G_2,\dots$ 独立同 $\operatorname{Geom}(p)$。令 $X=G_1+\dots+G_r$（数到第 $r$ 次成功的失败数），$Y=G_{r+1}+\dots+G_{r+s}$（再接着数到第 $r+s$ 次成功新增的失败数）。两组 $G_k$ 互不重叠，所以 $X$、$Y$ 独立，分别为 $\operatorname{NBin}(r,p)$、$\operatorname{NBin}(s,p)$。$X+Y$ 是第 $r+s$ 次成功前的总失败数，所以 $X+Y\sim\operatorname{NBin}(r+s,p)$。（$r=2$、$s=3$、$p=0.3$：$P(X+Y=4)$ 理论 $0.04084$，模拟 $0.04063$。）

> [!remember] 一句话记住
> 见到整数形状的 Gamma 立刻想到“泊松过程第 $a$ 次到达”，把两段独立等待接起来就得 $X+Y\sim\operatorname{Gamma}(a+b,\lambda)$；用 story 前先核对整数形状、速率相同与独立（非整数形状用 MGF 或卷积）。

---

## 图 3

![[stat110-beta-gamma-page-03.png]]

### 3｜图 3 · 第 3 题：Fred 等车，比值与总时间是否独立

> [!question] 题目
> **3.** Fred waits $X\sim\operatorname{Gamma}(a,\lambda)$ minutes for the bus to work, and then waits $Y\sim\operatorname{Gamma}(b,\lambda)$ for the bus going home, with $X$ and $Y$ independent. Is the ratio $X/Y$ independent of the total wait time $X+Y$?

题意：上班等车 $X\sim\operatorname{Gamma}(a,\lambda)$，下班等车 $Y\sim\operatorname{Gamma}(b,\lambda)$，二者独立。问比值 $\frac XY$ 与总等待时间 $X+Y$ 是否独立。

#### 我犯的错

原话：“没有想到他这种解法，我是通过 W 和 X+Y 独立一样的方法验证这道题的。”

推测你的做法：仿照讲义证明“$W=\frac X{X+Y}$ 与 $X+Y$ 独立”的二维换元，对 $(R,T)=\left(\frac XY,X+Y\right)$ 求联合密度，看它能否分解成 $r$ 的函数乘 $t$ 的函数。

**这个做法是对的，而且是完整、严格的证明。** 下面把它写全。你没有做错，差别只在于题解少走了一大段路：它注意到 $\frac XY=\frac W{1-W}$ 是 $W$ 的函数，再用“独立变量的任意（可测）函数仍然独立”（不要求是一一函数），一行就把问题**归约**到了已经证过的定理上。你把它当成一道新题从头算，这就是你说的“做复杂”的一个典型。

**信号。** 所求的量能用一个“已知分布或已知独立性”的量表示（比值、份额、对数差等），就先归约，再考虑计算。

#### 正确的思路和解法

**题解：归约。** 由银行邮局定理（两者同速率 $\lambda$，见开头的完整陈述），$W=\frac X{X+Y}$ 与 $T=X+Y$ 独立。而

$$\frac XY=\frac{X/(X+Y)}{Y/(X+Y)}=\frac{W}{1-W},$$

是 $W$ 的函数，所以 $\frac XY$ 与 $X+Y$ 独立。答案：**独立**。

**你的方法：二维换元（写完整）。** 令 $r=\frac xy$、$t=x+y$，反变换为 $x=\frac{rt}{1+r}$、$y=\frac t{1+r}$，$r,t>0$。雅可比行列式

$$\frac{\partial(x,y)}{\partial(r,t)}=\det\begin{pmatrix}\frac{t}{(1+r)^2}&\frac r{1+r}\\-\frac t{(1+r)^2}&\frac1{1+r}\end{pmatrix}=\frac{t}{(1+r)^3}+\frac{rt}{(1+r)^3}=\frac t{(1+r)^2}.$$

由 $x^{a-1}y^{b-1}=\frac{r^{a-1}t^{a+b-2}}{(1+r)^{a+b-2}}$ 和 $x+y=t$，

$$f_{R,T}(r,t)=\underbrace{\frac{\Gamma(a+b)}{\Gamma(a)\Gamma(b)}\cdot\frac{r^{a-1}}{(1+r)^{a+b}}}_{\text{只含 }r}\cdot\underbrace{\frac{\lambda^{a+b}}{\Gamma(a+b)}t^{a+b-1}e^{-\lambda t}}_{\text{只含 }t},\qquad r,t>0.$$

支撑是笛卡尔积 $(0,\infty)\times(0,\infty)$，密度在全平面上（支撑外两边都是 $0$）分解成两个因子的乘积，所以 $R$ 与 $T$ 独立。顺带还得到了 $T\sim\operatorname{Gamma}(a+b,\lambda)$ 和 $R$ 的密度（称为 Beta prime 分布）。

**两种方法各自适合的场合。**

| | 归约到已知定理 | 二维换元 |
|---|---|---|
| 前提 | 手里有一个已证的独立性或分布结论 | 已知联合密度和支撑，换元可逆且能算雅可比 |
| 长度 | 一行 | 半页 |
| 额外收获 | 无 | 顺带求出 $R$ 的分布 |
| 失效时 | 定理不适用时无从下手 | 能直接看出失效：速率不同时指数部分是 $e^{-\lambda_1x-\lambda_2y}=e^{-t(\lambda_1r+\lambda_2)/(1+r)}$，$r$、$t$ 缠在一起，分解不了 |
| 适用场合 | 考试、面试、作为第一反应 | 证明定理本身（例如证明银行邮局定理），或需要显式密度时 |

所以你的方法不该丢，但它应当是第二步：先花 30 秒问“$\frac XY$ 是不是某个已知量的函数”，归约不了再换元。

#### 以后如何避免

1. 判断 $g(X,Y)$ 与 $h(X,Y)$ 是否独立之前，先问：$g$、$h$ 是不是某对已知独立的量的函数？
2. “独立变量的函数仍然独立”是归约的关键一步，要像线性性一样随手就用。
3. 换元的结果要看支撑是不是笛卡尔积（允许相差一个零测集）：判据是完整的联合密度（连同支撑外的 $0$）在全平面几乎处处能分解成两个单变量函数之积。公式部分能分解、但支撑不是笛卡尔积时（例如三角形 $0<r<t$），并不独立。

#### 练手题

3.1 设定同本题。下列哪些量与 $X+Y$ 独立？(i) $\frac YX$；(ii) $\left(\frac X{X+Y}\right)^2$；(iii) $\log X-\log Y$；(iv) $X-Y$。

3.2 设 $a=b=1$。用 $W$ 求 $P\left(\frac XY\le r\right)$。

3.3 设 $b>1$。求 $E\left(\frac XY\right)$，并与 $\frac{E(X)}{E(Y)}$ 比较。

> [!success]- 提示与答案
> **3.1** (i)(ii)(iii) 都是 $W$ 的函数：$\frac YX=\frac{1-W}W$，$\log X-\log Y=\log\frac W{1-W}$，所以都与 $X+Y$ 独立。(iv) 不独立：$X-Y=T(2W-1)$，给定 $T=t$ 时 $\lvert X-Y\rvert\le t$，总时间越短，差值被压得越小。（$a=b=2$ 时模拟 $\lvert X-Y\rvert$ 与 $X+Y$ 的相关系数约 $0.57$，$\frac YX$ 截断后与 $X+Y$ 的相关系数约 $0.002$。）
> 
> **3.2** $a=b=1$ 时 $W\sim\operatorname{Beta}(1,1)=\operatorname{Unif}(0,1)$。$\frac XY\le r\iff\frac W{1-W}\le r\iff W\le\frac r{1+r}$，所以 $P\left(\frac XY\le r\right)=\frac r{1+r}$，$r>0$；$r\le0$ 时为 $0$。（$r=2$ 时模拟 $0.6657$，理论 $\frac23$。）
> 
> **3.3** $X$、$Y$ 独立，$E\left(\frac XY\right)=E(X)E\left(\frac1Y\right)=\frac a\lambda\cdot\frac{\lambda}{b-1}=\frac a{b-1}$（$E(1/Y)=\int_0^\infty\frac1y\frac{\lambda^b}{\Gamma(b)}y^{b-1}e^{-\lambda y}dy=\frac{\lambda\Gamma(b-1)}{\Gamma(b)}$）。而 $\frac{E(X)}{E(Y)}=\frac ab$，二者不等。这就是“比值的期望一般不等于期望的比值”的标准例子，第 7 节会用到。（$a=2$、$b=3$ 时模拟 $0.9972$，理论 $1$。）

> [!remember] 一句话记住
> 判断 $g(X,Y)$ 与 $h(X,Y)$ 是否独立之前，先问它们是不是已知独立量（如银行邮局的 $W=\frac{X}{X+Y}$ 与 $X+Y$）的函数，用“独立变量的函数仍然独立”一行归约，归约不了再二维换元。

---

## 图 4

![[stat110-beta-gamma-page-04.png]]

### 4｜图 4 · 第 2 题 (a)：用微积分证明 max(X, Y) 与 X + Y/2 同分布

> [!question] 题目
> **2.** Let $X$ and $Y$ be independent $\operatorname{Expo}(\lambda)$ r.v.s and $M=\max(X,Y)$. Show that $M$ has the same distribution as $X+\frac12Y$, in two ways: (a) using calculus and (b) by remembering the memoryless property and other properties of the Exponential.

题意：$X,Y$ 独立同 $\operatorname{Expo}(\lambda)$，$M=\max(X,Y)$。证明 $M$ 与 $X+\frac12Y$ 同分布：(a) 用微积分；(b) 用无记忆性等指数分布的性质。本节讲 (a)，第 5 节讲 (b)。截图里 (a) 的二重积分只写出了积分区域，后续计算跨页没有截入，下面补完。

#### 我犯的错

原话：“我感觉自己对这种 X+Y/2 <= x 的概率的多重积分写法不是很熟悉，我每次用的都是条件概率再写。”

**先说清楚：你的条件概率写法是对的。** 它和题解的二重积分不是两种方法，而是**同一个积分的两种写法**：条件化就是“先把内层积分做完”的二重积分。“以哪个变量为条件”就是“哪个变量放在外层积分”。你觉得陌生的只是没把内层写出来的那一层外壳。

**条件化写法的隐患：漏掉支撑约束。** 以 $Y$ 为条件时，被积函数是 $F_X\!\left(x-\frac t2\right)$，而 $t>2x$ 时 $x-\frac t2<0$，$F_X=0$。很多人照写 $\int_0^\infty$，再把 $F_X(x-\frac t2)=1-e^{-\lambda(x-t/2)}$ 这个公式用到 $t>2x$ 上（那里它是负数），结果就错了。二重积分画出区域后，上限 $2x$ 是自动出现的。这和 [[Stat 110 多元分布与联合 PDF 错题反思#错误模式总表|联合 PDF 复盘的错误模式 #1]]（边缘积分的上下限）是同一个根源。

**信号。** 看到 $P(g(X,Y)\le x)$，先在平面上画出 $\{g\le x\}$，再决定积分次序，也就是决定以谁为条件。

#### 正确的思路和解法

**$M$ 的 CDF。** 对 $x\ge0$，$F_M(x)=P(X\le x,Y\le x)=(1-e^{-\lambda x})^2$；$x<0$ 时为 $0$。

**$X+\frac12Y$ 的 CDF：先画区域。** $(X,Y)$ 的取值记为 $(s,t)$。事件 $\left\{X+\frac12Y\le x\right\}$ 在第一象限里是一个三角形，顶点为 $(0,0)$、$(x,0)$、$(0,2x)$。

![[stat110-beta-gamma-half-sum-region.svg]]

**对照：二重积分写法与条件概率写法**

**写法一：二重积分，外层 $t$（题解的写法，补完）。** 固定 $t\in[0,2x]$，$s$ 从 $0$ 走到 $x-\frac t2$：

$$
\begin{aligned}
P\left(X+\tfrac12Y\le x\right)&=\int_0^{2x}\!\!\int_0^{x-t/2}\lambda^2e^{-\lambda s-\lambda t}\,ds\,dt
=\int_0^{2x}\lambda e^{-\lambda t}\left(1-e^{-\lambda(x-t/2)}\right)dt\\
&=\left(1-e^{-2\lambda x}\right)-e^{-\lambda x}\int_0^{2x}\lambda e^{-\lambda t/2}\,dt
=\left(1-e^{-2\lambda x}\right)-2e^{-\lambda x}\left(1-e^{-\lambda x}\right)\\
&=1-2e^{-\lambda x}+e^{-2\lambda x}=\left(1-e^{-\lambda x}\right)^2.
\end{aligned}
$$

**写法二：以 $Y$ 为条件（你的写法）。** 由全概率公式（连续版），

$$P\left(X+\tfrac12Y\le x\right)=\int_0^\infty f_Y(t)\,P\left(X\le x-\tfrac t2\right)dt=\int_0^{2x}\lambda e^{-\lambda t}\,F_X\!\left(x-\tfrac t2\right)dt.$$

对照写法一：$F_X\!\left(x-\frac t2\right)=\int_0^{x-t/2}\lambda e^{-\lambda s}ds$ 正是内层积分，第二行开始两种写法逐字相同。上限从 $\infty$ 变成 $2x$，就是上面说的支撑约束。

**写法三：以 $X$ 为条件（换积分次序）。** 固定 $s\in[0,x]$，需要 $t\le2(x-s)$：

$$P\left(X+\tfrac12Y\le x\right)=\int_0^xf_X(s)\,F_Y\big(2(x-s)\big)ds=\int_0^x\lambda e^{-\lambda s}\left(1-e^{-2\lambda(x-s)}\right)ds=\left(1-e^{-\lambda x}\right)-e^{-2\lambda x}\left(e^{\lambda x}-1\right)=\left(1-e^{-\lambda x}\right)^2.$$

它对应二重积分“外层 $s$、内层 $t$”，即图中右边的竖着切。

**写法四：卷积（求密度）。** 先用尺度性质：对 $y\ge0$，$P\left(\frac12Y>y\right)=P(Y>2y)=e^{-2\lambda y}$（$y<0$ 时为 $1$），所以 $\frac12Y\sim\operatorname{Expo}(2\lambda)$。于是对 $x>0$，

$$f_{X+Y/2}(x)=\int_0^x\lambda e^{-\lambda s}\cdot2\lambda e^{-2\lambda(x-s)}ds=2\lambda e^{-2\lambda x}\left(e^{\lambda x}-1\right)=2\lambda\left(e^{-\lambda x}-e^{-2\lambda x}\right),$$

而 $f_M(x)=\frac{d}{dx}(1-e^{-\lambda x})^2=2\lambda e^{-\lambda x}(1-e^{-\lambda x})$，相同。

**互相转换的规则。**

| 二重积分 | 条件概率 |
|---|---|
| 外层变量 | 被条件化的变量 |
| 内层积分 $\int_{\text{区域截线}}f_{X,Y}(s,t)\,ds$ | $f_Y(t)\,P(\cdot\mid Y=t)$；独立时就是 $f_Y(t)\,F_X(\cdot)$ |
| 外层积分的上下限 | 可以删掉条件概率为 $0$ 的取值；条件概率恒为 $1$ 的那一段**不能删**，要单独拆出来写成 $\int f_Y(t)\cdot1\,dt$（见练手 4.2 的 $1\le x\le\frac32$） |
| 交换积分次序 | 换一个变量做条件 |

一般的条件化写法是 $P\big(g(X,Y)\le x\big)=\int f_Y(t)\,P\big(g(X,t)\le x\mid Y=t\big)\,dt$：外层对边缘密度 $f_Y$ 乘条件概率积分。如果内层写的是联合密度，内层积分本身已经含有 $f_Y(t)$ 这个因子；只有 $X$、$Y$ 独立时，条件概率才能直接用边缘的 $F_X$。

**各自什么时候更省事。**

- **条件化更省事**：变量独立，且其中一个变量的 CDF 有闭式（这里 $F_X$、$F_Y$ 都有）。一步就把二重积分降成一重积分。
- **二重积分更省事**：联合密度不能分解（不独立）、区域复杂需要分段、需要换坐标（极坐标、换元），或者你拿不准上下限时。先画区域，上下限自然出来。
- **实用做法**：不管最后写成哪一种，**先画区域**。画好区域再写条件化，就不会漏上限。

**数值验证。** $\lambda=1$ 时，$x=0.5,1,2$ 处理论值 $0.15482$、$0.39958$、$0.74765$；模拟 100 万次，$M$ 的经验 CDF 为 $0.15530$、$0.39965$、$0.74698$，$X+\frac12Y$ 为 $0.15536$、$0.39944$、$0.74721$。

#### 以后如何避免

1. 写任何“$P(g(X,Y)\le x)$”之前，先画区域，标出顶点。
2. 用条件化写法时，写完检查：条件概率在哪些取值上等于 $0$？那些取值可以从外层积分删掉。在哪些取值上恒等于 $1$？那一段要保留，单独拆成一项。
3. 一种写法算完，用另一种积分次序（或卷积）再验一遍，这正是本题“同一个三角形两种切法”。

#### 练手题

4.1 设 $X,Y$ 独立同 $\operatorname{Expo}(1)$。分别用二重积分（先画区域）和条件概率两种写法求 $P(X<2Y)$，再用“两个指数赛跑”的 story 核对。

4.2 设 $X,Y$ 独立同 $\operatorname{Unif}(0,1)$。求 $X+\frac12Y$ 的 CDF（全部取值范围）。这题的区域会被正方形截断，用来练习分段的上下限。

> [!success]- 提示与答案
> **4.1** 区域 $\{0<s<2t\}$。外层 $t$：$\int_0^\infty e^{-t}\left(1-e^{-2t}\right)dt=1-\frac13=\frac23$；这也正是以 $Y$ 为条件的写法 $\int_0^\infty f_Y(t)F_X(2t)\,dt$。story：$2Y\sim\operatorname{Expo}(\frac12)$，两个独立指数赛跑，速率为 $1$ 的 $X$ 先到的概率是 $\frac{1}{1+1/2}=\frac23$。（模拟 $0.66644$。）
> 
> **4.2** 区域 $\{s+\frac t2\le x\}$ 与单位正方形的交集。
> - $0\le x\le\frac12$：三角形完全在正方形内，$\int_0^{2x}\left(x-\frac t2\right)dt=x^2$。
> - $\frac12\le x\le1$：$t$ 走满 $[0,1]$，且 $x-\frac t2\ge0$，$\int_0^1\left(x-\frac t2\right)dt=x-\frac14$。
> - $1\le x\le\frac32$：$t<2(x-1)$ 时 $x-\frac t2>1$，内层被截成 $1$：$\int_0^{2(x-1)}1\,dt+\int_{2(x-1)}^1\left(x-\frac t2\right)dt=-x^2+3x-\frac54$。
> - $x<0$ 时为 $0$，$x>\frac32$ 时为 $1$。分段点处连续：$x=\frac12$ 处都是 $\frac14$，$x=1$ 处都是 $\frac34$，$x=\frac32$ 处为 $1$。（$x=0.3,0.7,1.2$ 处理论 $0.09$、$0.45$、$0.91$，模拟 $0.0896$、$0.4508$、$0.9101$。）

> [!remember] 一句话记住
> 条件概率写法和二重积分是同一个积分（被条件化的变量就是外层积分变量），写 $P(g(X,Y)\le x)$ 之前先画区域标顶点，再检查条件概率为 $0$ 和恒为 $1$ 的范围以防漏掉支撑约束。

---

## 图 5

![[stat110-beta-gamma-page-05.png]]

### 5｜图 5 · 第 2 题 (b)：用无记忆性解释 max(X, Y)

> [!question] 题目
> （同第 4 节的第 2 题）(b) Show that $M$ has the same distribution as $X+\frac12Y$ by remembering the memoryless property and other properties of the Exponential.

#### 我犯的错

原话：“这种 story 讲法我根本想不到。”

**这是第二次在同一处卡住。** 上一篇 [[Stat 110 多元分布与联合 PDF 错题反思#5｜图 4 · 第 3 题：两个独立指数变量之差的绝对值|联合 PDF 复盘第 5 节]] 的原话是“我没能理解怎么用无记忆性去做这道题”，那篇的错误模式 #7 已经写过“遇到指数分布先问在哪个时刻重启”。这次同样的工具又没有被调出来，说明它还停留在“读懂了”，没有变成反射。下面把它拆成固定的三个动作。

**误解本质：把 max 当成一个要求 CDF 的函数，而不是一个过程的结束时刻。** 把 $X$、$Y$ 想成两个学生做作业的用时，$M$ 是“最后一个人交卷的时刻”。这个时刻可以按“有人交卷”的事件切成两段：第一个人交卷的时刻 $L=\min(X,Y)$，加上从那以后剩下那个人还要用的时间 $M-L$。每一段都是指数分布，而且两段独立。

**信号。** 独立指数加上 min、max 或次序统计量，就在每个“有人完成”的时刻切开；独立同率 $\operatorname{Expo}(\lambda)$ 时，每一段的速率是“还在做的人数 × $\lambda$”（速率不同时见练手 5.2）。

#### 正确的思路和解法

**三个动作。**

1. **第一段：比赛谁先完成。** 对 $t\ge0$，$P(L>t)=P(X>t)P(Y>t)=e^{-2\lambda t}$，所以 $L\sim\operatorname{Expo}(2\lambda)$。两个人都在做，完成事件的总速率是 $2\lambda$。
2. **重启：无记忆性。** 在时刻 $L$，有一个人刚交卷。另一个人已经做了 $L$ 这么久，但由无记忆性，他剩下的时间仍是 $\operatorname{Expo}(\lambda)$，而且这一点与 $L$ 的值、与先交卷的是谁都无关。所以 $M-L\sim\operatorname{Expo}(\lambda)$，且与 $L$ 独立。
3. **对上右边。** 由尺度性质（第 4 节写法四），$\frac12Y\sim\operatorname{Expo}(2\lambda)$；它与 $X\sim\operatorname{Expo}(\lambda)$ 独立。所以 $X+\frac12Y$ 也是“独立的 $\operatorname{Expo}(2\lambda)$ 加 $\operatorname{Expo}(\lambda)$”，与 $M=L+(M-L)$ 同分布。∎

**第 2 步为什么严格成立。** 对 $u,v>0$，$P(L>u,\,M-L>v)=P(X<Y,\ X>u,\ Y>X+v)+P(Y<X,\ Y>u,\ X>Y+v)$。第一项 $=\int_u^\infty\lambda e^{-\lambda s}e^{-\lambda(s+v)}ds=\frac12e^{-2\lambda u}e^{-\lambda v}$，第二项相同，合计 $e^{-2\lambda u}\cdot e^{-\lambda v}$，正好分解成 $P(L>u)P(M-L>v)$。

**题解说的 “3 students working on a pset”** 是讲义里同一个模型的 3 人版：三个人都交卷的时刻 $=\operatorname{Expo}(3\lambda)+\operatorname{Expo}(2\lambda)+\operatorname{Expo}(\lambda)$（独立），期望 $\frac1{3\lambda}+\frac1{2\lambda}+\frac1\lambda$。讲义 [[Stat110-01-Ch6-指数分布矩体系与矩母函数#4. 经典母题分步拆解|Ch 6 讲义 §2.1 的双柜台银行母题]] 用的也是这三个动作。

**推广（Rényi 表示）。** $n$ 个独立 $\operatorname{Expo}(\lambda)$ 的次序统计量中，相邻间隔 $X_{(k+1)}-X_{(k)}\sim\operatorname{Expo}\big((n-k)\lambda\big)$，$k=0,1,\dots,n-1$（约定 $X_{(0)}=0$），彼此独立。由尺度性质，$\operatorname{Expo}(j\lambda)$ 与 $\frac{Y}{j}$ 同分布（$Y\sim\operatorname{Expo}(\lambda)$）；令 $j=n-k$ 重新编号，$j$ 从 $n$ 走到 $1$，所以

$$\max_{i\le n}X_i\overset{d}{=}\sum_{j=1}^n\frac{Y_j}{j},\qquad E\Big(\max_{i\le n}X_i\Big)=\frac1\lambda\left(1+\frac12+\dots+\frac1n\right),$$

其中 $Y_j$ 独立同 $\operatorname{Expo}(\lambda)$。本题是 $n=2$ 的情形。

#### 以后如何避免

1. 指数分布 + min/max：先写“$=$ 第一段 $+$ 第二段 $+\dots$”，每段在一个完成事件处结束。
2. 独立同率时，每段的速率 = 还在进行的个数 × 单个速率；每段与之前独立（无记忆性）。
3. 记住尺度性质：$X\sim\operatorname{Expo}(\lambda)$、$c>0$ 时，$cX\sim\operatorname{Expo}(\lambda/c)$。

#### 练手题

5.1 设 $X_1,X_2,X_3$ 独立同 $\operatorname{Expo}(\lambda)$。用 story 证明 $\max(X_1,X_2,X_3)\overset{d}{=}X_1+\frac12X_2+\frac13X_3$，并求期望。

5.2 设 $X\sim\operatorname{Expo}(\lambda_1)$、$Y\sim\operatorname{Expo}(\lambda_2)$ 独立（速率不同）。用分段的 story 求 $E\big(\max(X,Y)\big)$，再用 $\max+\min=X+Y$ 核对。

5.3 设 $X_1,\dots,X_n$ 独立同 $\operatorname{Expo}(\lambda)$。求 $\operatorname{Var}\big(\max_iX_i\big)$。

> [!success]- 提示与答案
> **5.1** 三段：$\operatorname{Expo}(3\lambda)$、$\operatorname{Expo}(2\lambda)$、$\operatorname{Expo}(\lambda)$，独立；而 $\frac13X_3\sim\operatorname{Expo}(3\lambda)$，$\frac12X_2\sim\operatorname{Expo}(2\lambda)$，$X_1\sim\operatorname{Expo}(\lambda)$，独立。期望 $\frac1\lambda\left(1+\frac12+\frac13\right)=\frac{11}{6\lambda}$。（$\lambda=1$ 模拟 $1.8334$。）
> 
> **5.2** 第一段 $\min\sim\operatorname{Expo}(\lambda_1+\lambda_2)$，期望 $\frac1{\lambda_1+\lambda_2}$。$X$ 先完成的概率是 $\frac{\lambda_1}{\lambda_1+\lambda_2}$，此后由无记忆性还要等 $\operatorname{Expo}(\lambda_2)$；$Y$ 先完成则还要等 $\operatorname{Expo}(\lambda_1)$。所以
> $$E(\max)=\frac1{\lambda_1+\lambda_2}+\frac{\lambda_1}{\lambda_1+\lambda_2}\cdot\frac1{\lambda_2}+\frac{\lambda_2}{\lambda_1+\lambda_2}\cdot\frac1{\lambda_1}.$$
> 核对：$E(\max)=E(X)+E(Y)-E(\min)=\frac1{\lambda_1}+\frac1{\lambda_2}-\frac1{\lambda_1+\lambda_2}$，通分后相同。（$\lambda_1=1$、$\lambda_2=3$ 时为 $1.08333$，模拟 $1.08372$。）注意这时第二段的分布取决于谁先完成，所以 $\max$ 不再是两个独立指数之和。
> 
> **5.3** 各段独立，方差相加：$\operatorname{Var}(\max)=\sum_{k=1}^n\frac1{k^2\lambda^2}$。$n\to\infty$ 时趋于 $\frac{\pi^2}{6\lambda^2}$，而期望像 $\frac{\ln n}\lambda$ 一样增长。（$n=4$、$\lambda=1$ 时为 $1.42361$，模拟 $1.42486$。）

> [!remember] 一句话记住
> 独立同率 $\operatorname{Expo}(\lambda)$ 遇到 $\min/\max$ 或次序统计量，就在每个完成时刻切段重启：每段速率为“剩余个数 $\times\lambda$”且彼此独立，再配合尺度性质 $cX\sim\operatorname{Expo}(\lambda/c)$。

---

## 图 6

![[stat110-beta-gamma-page-06.png]]

### 6｜图 6 · 第 3 题：画图求两个次序统计量的联合 PDF

> [!question] 题目
> **3.** Let $X_1,X_2,\dots,X_n$ be i.i.d. r.v.s with CDF $F$ and PDF $f$. Find the joint PDF of the order statistics $X_{(i)}$ and $X_{(j)}$ for $1\le i<j\le n$, by drawing and thinking about a picture.

题意：$X_1,\dots,X_n$ 独立同分布，CDF 为 $F$、PDF 为 $f$。对 $1\le i<j\le n$，通过画图求 $(X_{(i)},X_{(j)})$ 的联合 PDF。原图画了一条数轴：$a$ 左边 $i-1$ 个点，$a$ 处 1 个，$a$ 与 $b$ 之间 $j-i-1$ 个，$b$ 处 1 个，$b$ 右边 $n-j$ 个。

#### 我犯的错

原话：“我没想到这种解法。”原话没有说你用了什么方法，下面不猜。

**误解本质：没有把 PDF 读成“落在一个小格子里的概率”。** 联合 PDF 的含义是

$$f_{X_{(i)},X_{(j)}}(a,b)\,da\,db\approx P\big(X_{(i)}\in[a,a+da],\ X_{(j)}\in[b,b+db]\big).$$

一旦这样读，问题就变成“$n$ 个点分进五个格子”的计数问题，也就是**多项分布**。设 $a<b$，$da$、$db$ 足够小使两格不重叠，五个格子 $(-\infty,a)$、$[a,a+da]$、$(a+da,b)$、$[b,b+db]$、$(b+db,\infty)$ 的概率依次是 $F(a)$、$F(a+da)-F(a)$、$F(b)-F(a+da)$、$F(b+db)-F(b)$、$1-F(b+db)$，各格的点数依次是 $i-1$、$1$、$j-i-1$、$1$、$n-j$。在 $F'(a)=f(a)$、$F'(b)=f(b)$ 的点处，第二、四格约为 $f(a)da$、$f(b)db$，第三、五格趋于 $F(b)-F(a)$、$1-F(b)$。

**这也是跨篇重复的卡点。** 上一篇 [[Stat 110 多元分布与联合 PDF 错题反思#6｜图 5 · 第 6 题：泊松过程中的邮件计数|联合 PDF 复盘第 6 节]] 的原话是“一直思考要不要乘上系数 36!/(x!y!z!)”。系数 $\frac{n!}{(i-1)!\,1!\,(j-i-1)!\,1!\,(n-j)!}$ 回答的是同一个问题：**哪几个点进哪个格子，有多少种分法**。讲义 [[Stat110-03-Ch8-变量替换卷积与次序统计量#2. 不跳步推导 $X_{(j)}$ 的 CDF 与 PDF|Ch 8 讲义 §2.6 的微元故事法]] 讲的是一维版本（三个格子），本题只是推广到五个格子。

**信号。** 凡是“按排名定义的量”（第几小、最大、最小、两个次序统计量）的密度，就画数轴、分格子、套多项分布。

#### 正确的思路和解法

**画图法四步。**

1. **画数轴，标出 $a<b$。** 要 $X_{(i)}$ 落在 $a$ 附近的小区间、$X_{(j)}$ 落在 $b$ 附近的小区间。
2. **分格子。** 恰好有一个点在 $a$ 处的小区间里，一个点在 $b$ 处的小区间里；比 $X_{(i)}$ 小的 $i-1$ 个点在 $a$ 左边；$X_{(i)}$ 与 $X_{(j)}$ 之间的 $j-i-1$ 个点在 $a$、$b$ 之间；比 $X_{(j)}$ 大的 $n-j$ 个点在 $b$ 右边。两个点挤进同一个小区间的概率是更高阶的小量（量级为 $(da)^2$ 或 $(db)^2$，除以 $da\,db$ 后趋于 $0$），可以忽略。
3. **多项计数。** 把 $n$ 个带编号的点分进五组，组大小为 $(i-1,1,j-i-1,1,n-j)$，分法有 $\frac{n!}{(i-1)!\,(j-i-1)!\,(n-j)!}$ 种（两个 $1!$ 省略）。每种分法的概率是各点落入所在格子的概率之积（独立）。
4. **除以 $da\,db$ 并取极限。** 在 $F'(a)=f(a)$、$F'(b)=f(b)$ 的点处（几乎处处如此），得到

$$f_{X_{(i)},X_{(j)}}(a,b)=\frac{n!}{(i-1)!\,(j-i-1)!\,(n-j)!}\,F(a)^{i-1}f(a)\,\big(F(b)-F(a)\big)^{j-i-1}f(b)\,\big(1-F(b)\big)^{n-j},\qquad a<b,$$

其余为 $0$。原图正文已经写了 “where $a<b$”，但公式以逗号结尾，逗号后面的内容没有截入；写答案时要把“$a<b$，其余为 $0$”放在公式旁边。$a>b$ 时不可能有 $X_{(i)}\approx a$、$X_{(j)}\approx b$，密度为 $0$；$a=b$ 时两个邻域重合，可以同时落进两个点，但对角线 $\{a=b\}$ 是零测集，密度在那里取 $0$ 不影响任何概率。

**另一种推法：从全部次序统计量的联合密度积分。** 全部 $n$ 个次序统计量在 $x_1<\dots<x_n$ 上的联合密度是 $n!\prod_kf(x_k)$（讲义 Ch 8 §2.6 第 3 点）。保留 $x_i=a$、$x_j=b$，把其余坐标积掉：$a$ 左边的 $i-1$ 个有序坐标积出 $\frac{F(a)^{i-1}}{(i-1)!}$（$k$ 个点在一段上排好序的“有序体积”是“该段概率的 $k$ 次方除以 $k!$”），中间一段积出 $\frac{(F(b)-F(a))^{j-i-1}}{(j-i-1)!}$，右边积出 $\frac{(1-F(b))^{n-j}}{(n-j)!}$。乘上 $n!f(a)f(b)$，与画图法完全一致。

**为什么不用 CDF 求导。** 二维的 $P(X_{(i)}\le a,\,X_{(j)}\le b)$ 要对“$a$ 左边有几个、$a$ 与 $b$ 之间有几个”做二重求和，再求混合偏导，大量项相消，最后剩下的正是画图法一步写出的那一项。一维时这条路还能走（讲义 §2.6 方法二的 telescoping），二维就太绕了。

**自检。**

- $n=2$、$i=1$、$j=2$：$f(a,b)=2f(a)f(b)$，$a<b$。两个点排好序，正好是“$n!\prod f$”。
- $i=1$、$j=n$、均匀分布：$f(a,b)=n(n-1)(b-a)^{n-2}$，$0<a<b<1$。在三角形上积分为 $1$。
- $n=5$、$i=2$、$j=4$、均匀分布：$P\big(U_{(2)}<\frac12,U_{(4)}<\frac12\big)=\iint_{0<u<v<1/2}120\,u(v-u)(1-v)\,du\,dv=\frac3{16}$；模拟 $0.18723$。

#### 以后如何避免

1. 求“按排名定义的量”的密度：先画数轴，标出每个格子里该有几个点。
2. 系数 = 多项系数（把带编号的点分进各组）；概率 = 各格概率的乘积。
3. 写完补上取值范围（$a<b$），并用 $n=2$ 或均匀分布的特例检查积分为 $1$。

#### 练手题

6.1 用画图法写出 $(X_{(1)},X_{(n)})$ 的联合 PDF。对 $\operatorname{Unif}(0,1)$，求极差 $R=U_{(n)}-U_{(1)}$ 的期望。

6.2 设 $U_1,\dots,U_5$ 独立同 $\operatorname{Unif}(0,1)$。不用积分，求 $P\big(U_{(2)}\le\frac12\le U_{(4)}\big)$。

> [!success]- 提示与答案
> **6.1** 两端各 1 个点，中间 $n-2$ 个：$f(a,b)=n(n-1)f(a)f(b)\big(F(b)-F(a)\big)^{n-2}$，$a<b$。均匀时用 Beta 的均值最快：$U_{(n)}\sim\operatorname{Beta}(n,1)$，$U_{(1)}\sim\operatorname{Beta}(1,n)$，$E(R)=\frac n{n+1}-\frac1{n+1}=\frac{n-1}{n+1}$。（$n=5$ 时为 $\frac23$，模拟 $0.66659$。）
> 
> **6.2** 令 $K$ 为落在 $[0,\frac12]$ 中的点数，$K\sim\operatorname{Bin}(5,\frac12)$。$U_{(2)}\le\frac12\iff K\ge2$；$U_{(4)}\ge\frac12\iff K\le3$（连续分布，等号概率为 $0$）。所以所求 $=P(2\le K\le3)=\frac{10+10}{32}=\frac58$。（模拟 $0.62491$。）这一步“次序统计量事件 $\iff$ 计数事件”正是第 9 节的方法。

> [!remember] 一句话记住
> 求次序统计量的（联合）PDF 就是把 PDF 读成落进小格子的概率：先画数轴分格子标点数，系数写多项系数、概率写各格概率之积，最后补上取值范围 $a<b$ 并用特例自检。

---

## 图 7

![[stat110-beta-gamma-page-07.png]]

### 7｜图 7 · 某题 (b)：X、Y 独立同分布时 E(X/(X+Y)) 与 E(X)/E(X+Y)

> [!question] 题目
> 〔题干与 (a)(c) 按教材 Ch 8 习题 34 原文补全 [待确认]〕Let $X$ and $Y$ be independent, positive r.v.s with finite expected values.
> 
> (a) Give an example where $E\left(\frac{X}{X+Y}\right)\ne\frac{E(X)}{E(X+Y)}$, computing both sides exactly.
> 
> **(b) If $X$ and $Y$ are i.i.d., then is it necessarily true that $E\left(\frac{X}{X+Y}\right)=\frac{E(X)}{E(X+Y)}$?**（截图只有这一问和它的解答）
> 
> (c) Now let $X\sim\operatorname{Gamma}(a,\lambda)$ and $Y\sim\operatorname{Gamma}(b,\lambda)$. Show without using calculus that $E\left(\frac{X^c}{(X+Y)^c}\right)=\frac{E(X^c)}{E((X+Y)^c)}$ for every real $c>0$.

#### 我犯的错

- (a)(c) 不在截图中，原话也没有提到，下面作为练手 7.1、7.2 供自测，答案里附完整解答（未出错，供参考）。
- (b) 原话：“没想到这种解法，我一开始认为这是错的。”整体反思里还有：“像图七这种证明或者自己判断的题，我也总是做错，也不知道怎么证。”

这里只写本题，判断题的一般方法见第 11 节之后的专题。误判有三层原因：

1. **把“不一定相等”读成了“一定不相等”。** “比值的期望不等于期望的比值”这句口号说的是**一般不成立**，例如练手 3.3 的 $E\left(\frac XY\right)=\frac a{b-1}\ne\frac ab$。它不是一条否定定理，特殊结构下等式完全可以成立。
2. **没有先手算一个小例子。** 判断“是否一定成立”，第一步应该花 30 秒试最小的例子：$X,Y$ 独立同分布，等概率取 $1$ 或 $2$。$\frac X{X+Y}$ 的四种取值是 $\frac12,\frac13,\frac23,\frac12$，均值 $\frac12$；右边 $\frac{1.5}{3}=\frac12$。相等。再试一个也相等，就该转去找证明，而不是凭印象下结论。
3. **没有用上“独立同分布”这个条件。** 题目在 (a) 已经说了一般不成立，(b) 特意加上“i.i.d.”，这个新增的条件就是钥匙。i.i.d. 最直接的推论是**交换对称性**：$(X,Y)$ 与 $(Y,X)$ 同分布。

#### 正确的思路和解法

**证明（题解的思路，补上严谨条件）。** 设 $X,Y$ 独立同分布，且为正（这样 $X+Y>0$，比值有定义），$E(X)<\infty$。

1. **交换对称性。** $(X,Y)\overset{d}{=}(Y,X)$，所以对任意使期望有定义的（可测）函数 $g$，$E\,g(X,Y)=E\,g(Y,X)$。取 $g(x,y)=\frac x{x+y}$，得 $E\left(\frac X{X+Y}\right)=E\left(\frac Y{X+Y}\right)$。
2. **线性性 + 互补和为常数。** $\frac X{X+Y}+\frac Y{X+Y}=1$，取期望，两项之和为 $1$。两项相等，所以各为 $\frac12$。
3. **另一边单独算。** $\frac{E(X)}{E(X+Y)}=\frac{E(X)}{2E(X)}=\frac12$（$E(X)>0$）。
4. **比较。** 两边都等于 $\frac12$，答案：**是，一定成立**（在上述条件下）。

$0<\frac X{X+Y}<1$ 有界，所以左边的期望一定存在，不需要额外假设。

**严谨性：条件去掉会怎样。**

- **不要求为正。** 若 $X,Y$ 独立同 $\operatorname{Bern}(\frac12)$，有 $\frac14$ 的概率 $X+Y=0$，比值无定义。若 $X,Y$ 独立同 $\mathcal N(0,1)$，$\frac X{X+Y}=\frac12+\frac{X-Y}{2(X+Y)}$；$(X-Y,X+Y)$ 联合正态且协方差为 $0$，所以二者是独立的 $\mathcal N(0,2)$，它们之比服从 Cauchy 分布，期望不存在；右边也是 $\frac00$。再如 $X$ 以概率 $\frac23$、$\frac13$ 取 $1$、$-2$，$Y$ 是它的独立副本：四种组合下 $\frac X{X+Y}$ 取 $\frac12,-1,2,\frac12$，概率 $\frac49,\frac29,\frac29,\frac19$，左边恰为 $\frac12$；但 $E(X)=0$，右边是 $\frac00$。
- **不要求期望有限。** $X,Y>0$ 独立同分布但 $E(X)=\infty$（例如标准 Cauchy 的绝对值）：左边的比值仍在 $(0,1)$ 内，由对称性仍等于 $\frac12$；右边是 $\frac\infty\infty$，无定义。
- 所以一般的 i.i.d. 情形，结论需要的是：$P(X+Y=0)=0$，$E\left\lvert\frac X{X+Y}\right\rvert<\infty$，$E\lvert X\rvert<\infty$ 且 $E(X)\ne0$。“为正且期望有限”是其中最简单的一组充分条件。
- **不要求同分布。** 取 $X\equiv1$，$Y$ 等概率取 $1$ 或 $2$（独立但不同分布）：左边 $=\frac12\left(\frac12+\frac13\right)=\frac5{12}$，右边 $=\frac1{1+1.5}=\frac25$，不相等。（连续的例子 $X\sim\operatorname{Expo}(1)$、$Y\equiv1$ 也不相等：左边约 $0.40365$，要用指数积分才能写出精确值，不必手算；右边 $\frac12$。）失去交换对称性后，等式就不再有保证；但也不是一定不成立，例如 $X$、$Y$ 是两个不同的正常数时等式照样成立。

**推广。** $X_1,\dots,X_n$ 独立同分布且为正时，同样的两步给出 $E\left(\frac{X_1}{X_1+\dots+X_n}\right)=\frac1n$。条件期望版本是讲义 [[Stat110-04-Ch9-条件期望与Adam-Eve法则#2. 不跳步完整证明：条件期望的六大核心性质|Ch 9 讲义 §2.3 性质 6]]：$E(X_1\mid S_n)=\frac{S_n}n$，证明也是“对称性给出各项相等 + 线性性给出总和”。

#### 以后如何避免

1. 判断题先试最小的例子（两点分布、常数、$n=2$），用结果决定是去证明还是去找反例。
2. 题目新增的条件（i.i.d.、对称、同速率）通常就是证明的钥匙，先问“这个条件能推出什么等式”。
3. 口号只说“一般不成立”，不要把它当定理用。
4. 写结论前检查定义域和可积性：分母会不会为 $0$？期望存不存在？

#### 练手题

7.1（原题 (a)）给出 $X,Y$ 独立、为正、期望有限，但 $E\left(\frac X{X+Y}\right)\ne\frac{E(X)}{E(X+Y)}$ 的例子，两边都精确算出。

7.2（原题 (c)）设 $X\sim\operatorname{Gamma}(a,\lambda)$、$Y\sim\operatorname{Gamma}(b,\lambda)$ 独立。不用微积分，证明对任意实数 $c>0$，$E\left(\frac{X^c}{(X+Y)^c}\right)=\frac{E(X^c)}{E((X+Y)^c)}$。

7.3 设 $X,Y$ 独立同分布且为正。证明 $E\left(\frac XY\right)\ge1$（允许为 $+\infty$）。

> [!success]- 提示与答案
> **7.1** 最简单的例子：$X\equiv1$，$Y$ 等概率取 $1$ 或 $3$。左边 $=\frac12\left(\frac12+\frac14\right)=\frac38$；右边 $=\frac1{1+2}=\frac13$。不相等。（正文“不要求同分布”一条的 $Y\in\{1,2\}$ 是同一个思路。）
> 
> **7.2** 令 $W=\frac X{X+Y}$、$T=X+Y$，由银行邮局定理（同速率 $\lambda$）二者独立。$X^c=W^cT^c$，所以 $E(X^c)=E(W^c)E(T^c)$，即 $E(W^c)=\frac{E(X^c)}{E(T^c)}$。这里 $E(T^c)<\infty$ 且为正。（$a=2$、$b=3$、$c=1.7$ 模拟：左边 $0.24189$，右边 $0.24178$。）
> 
> **7.3** 由交换对称性 $E\left(\frac XY\right)=E\left(\frac YX\right)$。又 $t+\frac1t\ge2$ 对 $t>0$ 成立，所以 $2E\left(\frac XY\right)=E\left(\frac XY+\frac YX\right)\ge2$。又是“对称性 + 一个逐点不等式”。（$\operatorname{Gamma}(3,1)$ 时精确值 $E(X)E(1/Y)=3\cdot\frac12=\frac32$，模拟 $1.4984$。）

> [!remember] 一句话记住
> 判断题不要凭“一般不成立”的口号下结论：先查定义域与可积性、试最小例子定方向，再利用 i.i.d. 给出的交换对称性与互补和线性性得出 $E\left(\frac{X}{X+Y}\right)=\frac12=\frac{E(X)}{E(X+Y)}$。

---

## 图 8

![[stat110-beta-gamma-page-08.png]]

### 8｜图 8 · 某题 (b)：为什么 Gamma 是负二项的连续版

> [!question] 题目
> 〔题干与 (a) 按教材 Ch 8 习题 54 原文补全 [待确认]〕Consider independent Bernoulli trials with probability $p$ of success for each. Let $X$ be the number of failures incurred before getting a total of $r$ successes.
> 
> (a) Determine what happens to the distribution of $\frac{p}{1-p}X$ as $p\to0$, using MGFs; what is the PDF of the limiting distribution, and its name and parameters if it is one we have studied?
> 
> **(b) Explain intuitively why the result of (a) makes sense.**（截图只有这一问和它的解答）

题解原文：Gamma 是负二项的连续版，正如指数是几何的连续版（见 HW 5 关于 *The Winds of Winter* 的题：若 $X\sim\operatorname{Expo}(1)$，则 $\left\lfloor\frac{X}{\log(1/(1-p))}\right\rfloor\sim\operatorname{Geom}(p)$；Stat 110 里的 $\log$ 都指自然对数 $\ln$）。下文记 $q=1-p$。从离散到连续，想象做非常非常多次试验，每次都非常快、成功概率非常低；为了平衡试验速度和成功概率，用缩放 $\frac pq$，使 $E\left(\frac pqX\right)=r$，与 $\operatorname{Gamma}(r,1)$ 的均值一致。注意题解里第一个 $X$ 指指数变量，最后一个 $X$ 指负二项变量，同一个字母指了两样东西，下文分开写。

#### 我犯的错

- (b) 原话：“这种 story 且 intuitively 的解法我也没想到。”
- (a) 不在截图中，下面给出 MGF 证明，未出错，供参考。

**误解本质：把各个分布当成彼此孤立的公式，没有建立“离散 ↔ 连续”对照表。**

| 问的问题 | 离散（伯努利试验） | 连续（泊松过程） |
|---|---|---|
| 等第 1 次成功 | $\operatorname{Geom}(p)$ | $\operatorname{Expo}(\lambda)$ |
| 等第 $r$ 次成功 | $\operatorname{NBin}(r,p)$ $=r$ 个独立几何之和 | $\operatorname{Gamma}(r,\lambda)$ $=r$ 个独立指数之和 |
| 固定时长内成功几次 | $\operatorname{Bin}(n,p)$ | $\operatorname{Pois}(\lambda t)$ |

三行背后是同一个极限：试验极多、每次极快、每次成功概率极小，伯努利过程就变成泊松过程。“intuitively”类的问题要的是：**叫出这个 story，再用一个定量锚点（均值）确定缩放**，不需要重推极限。

**信号。** 问“为什么某个缩放后的离散分布趋于某个连续分布”：找离散 story → 换成连续对应物 → 用均值对齐确定缩放因子。

#### 正确的思路和解法

**(b) 直觉解释，分三步。**

1. **一次成功：几何 → 指数。** 每次试验占用 $\delta$ 个时间单位，成功概率 $p$。从现在起等到第一次成功前的失败次数 $G\sim\operatorname{Geom}(p)$，$P(G\ge k)=q^k$（$k=0,1,2,\dots$）；对应时长 $\delta G$。取 $\delta$ 使单位时间的成功率为 $1$，即 $\frac p\delta\approx1$，则 $P(\delta G\ge t)\approx q^{t/p}=(1-p)^{t/p}\to e^{-t}$，极限是 $\operatorname{Expo}(1)$。反过来，题解引用的事实把这个对应做成了精确的：若 $E\sim\operatorname{Expo}(1)$，则 $P\left(\left\lfloor\frac E{\log(1/q)}\right\rfloor\ge k\right)=P\big(E\ge k\log(1/q)\big)=q^k$，所以对指数变量做取整就恰好得到几何变量。
2. **$r$ 次成功：负二项 → Gamma。** $\operatorname{NBin}(r,p)$ 是 $r$ 个独立几何之和，$\operatorname{Gamma}(r,1)$ 是 $r$ 个独立 $\operatorname{Expo}(1)$ 之和。每一段都按第 1 步趋于指数，和也就趋于 Gamma。
3. **缩放因子由均值确定。** $E(X)=\frac{rq}p$，要让缩放后的均值等于 $\operatorname{Gamma}(r,1)$ 的均值 $r$，缩放因子必须是 $\frac pq$。$p\to0$ 时 $\frac pq\approx p$，和第 1 步的 $\delta\approx p$ 一致。

注意：均值对齐只**确定**了缩放因子，并不能证明收敛；证明由 (a) 完成。

**(a) MGF 证明（未出错，供参考）。** $\operatorname{NBin}(r,p)$ 的 MGF 为 $\left(\frac p{1-qe^s}\right)^r$（$qe^s<1$）。取 $s=\frac{pt}q$：

$$M_{\frac pqX}(t)=\left(\frac p{1-qe^{pt/q}}\right)^r,\qquad t<-\frac qp\log q.$$

右端的门槛 $-\frac qp\log q$ 在 $p\to0$ 时趋于 $1$，所以对每个固定的 $t<1$，$p$ 足够小时 $t$ 必在定义域内。由 $\frac1q=\frac1{1-p}=1+O(p)$，指数里 $\frac{pt}q=pt+O(p^2)$，所以 $e^{pt/q}=1+\frac{pt}q+O(p^2)=1+pt+O(p^2)$。于是当 $p\to0$ 时，$qe^{pt/q}=(1-p)\left(1+pt+O(p^2)\right)=1-p+pt+O(p^2)$，所以 $1-qe^{pt/q}=p(1-t)+O(p^2)$，

$$M_{\frac pqX}(t)\to\left(\frac1{1-t}\right)^r,\qquad t<1,$$

正是 $\operatorname{Gamma}(r,1)$ 的 MGF。由 MGF 的连续性定理，$\frac pqX$ 依分布收敛到 $\operatorname{Gamma}(r,1)$，极限分布的 PDF 为 $f(x)=\frac1{(r-1)!}x^{r-1}e^{-x}$（$x>0$，其余为 $0$）。（$r=3$、$t=0.4$：$p=0.01$ 时 $4.6484$，$p=0.001$ 时 $4.6315$，极限 $4.6296$。）

**另一种严格写法（耦合）。** 取独立的 $E_1,\dots,E_r\sim\operatorname{Expo}(1)$，令 $G_k=\left\lfloor\frac{E_k}{\log(1/q)}\right\rfloor$，则 $G_k$ 独立同 $\operatorname{Geom}(p)$，$\sum_kG_k\sim\operatorname{NBin}(r,p)$。$p\to0$ 时 $\frac pq\cdot\frac1{\log(1/q)}\to1$，取整误差乘以 $\frac pq$ 后趋于 $0$，所以 $\frac pq\sum_kG_k\to\sum_kE_k\sim\operatorname{Gamma}(r,1)$（几乎必然）。这就是把第 1 步的直觉写成证明。

#### 以后如何避免

1. 背下“离散 ↔ 连续”对照表，三行一起记。
2. “Explain intuitively” 的答题模板：story 对应 + 一句极限画面 + 均值对齐定缩放。
3. 区分“确定缩放因子”和“证明收敛”：后者要 MGF、CDF 极限或耦合。

#### 练手题

8.1 设 $X\sim\operatorname{Geom}(p)$（失败次数）。用生存函数说明 $p\to0$ 时 $pX$ 趋于 $\operatorname{Expo}(1)$。

8.2 用同一幅“快速、稀少的试验”画面解释：$p\to0$ 时，$\operatorname{Bin}\left(\frac tp,p\right)$ 趋于 $\operatorname{Pois}(t)$（设 $\frac tp$ 为整数）。它对应对照表的哪一行？

> [!success]- 提示与答案
> **8.1** 对 $t\ge0$，$P(pX\ge t)=P\left(X\ge\left\lceil\frac tp\right\rceil\right)=q^{\lceil t/p\rceil}$（$t<0$ 时概率为 $1$）。$\left\lceil\frac tp\right\rceil\log q\approx\frac tp\cdot(-p)=-t$，所以极限为 $e^{-t}$，即 $\operatorname{Expo}(1)$ 的生存函数。（$p=0.001$、$t=1.5$ 时模拟 $0.22278$，$e^{-1.5}=0.22313$。）
> 
> **8.2** 时长 $t$ 内做了 $\frac tp$ 次试验（每次占 $p$ 个时间单位），每次成功概率 $p$，单位时间平均成功 $1$ 次。成功次数 $\operatorname{Bin}\left(\frac tp,p\right)$，均值 $t$；$p\to0$ 时由泊松近似趋于 $\operatorname{Pois}(t)$。对应对照表第三行：离散的“固定次数内成功几次”变成连续的“固定时长内到达几次”。（$p=0.001$、$t=2$：$P(N=1)$ 模拟 $0.27072$，$2e^{-2}=0.27067$。）

> [!remember] 一句话记住
> 牢记“离散 ↔ 连续”对照（几何↔指数、负二项↔Gamma、二项↔泊松），答直觉题用“story 对应 + 极限画面 + 均值对齐定缩放”，真正证明收敛则靠 MGF、CDF 极限或耦合。

---

## 图 9

![[stat110-beta-gamma-page-09.png]]

### 9｜图 9 · 第 5 题：二项尾概率等于 Beta 的 CDF

> [!question] 题目
> **5.** Let $X\sim\operatorname{Bin}(n,p)$ and $B\sim\operatorname{Beta}(j,n-j+1)$, where $n$ is a positive integer and $j$ is a positive integer with $j\le n$. Show using a story about order statistics (without using calculus) that
> $$P(X\ge j)=P(B\le p).$$
> This shows that the CDF of the continuous r.v. $B$ is closely related to the CDF of the discrete r.v. $X$, and is another connection between the Beta and Binomial.

截图里的解答写到 $P(X\ge j)=P(U_{(j)}\le p)$ 就结束了，缺最后一步 $U_{(j)}\sim\operatorname{Beta}(j,n-j+1)$，下面补上。另外，原解答用 $U_j$ 表示第 $j$ 次试验，和题目里的 $j$（第几小）撞了字母，下文改用 $U_k$。

#### 我犯的错

原话：“我没想到这种看法，我是将左边和右边分别看成次序统计量，比照积分发现相等做的。”

推测你的做法 [待确认]：右边 $P(B\le p)=\int_0^p$ Beta 密度；左边借“次序统计量的 CDF 是二项尾”这个公式，也写成某个次序统计量的 CDF；然后比较两个积分（或对 $p$ 求导后逐项相消），发现相等。

**数学上是对的，但不满足题目要求。** 题目明确要求 “without using calculus”，所以作为这道题的答案不算达标。

**更值得注意的是：你用到的那个公式，正是由本题的 story 推出来的。** 讲义 [[Stat110-03-Ch8-变量替换卷积与次序统计量#2. 不跳步推导 $X_{(j)}$ 的 CDF 与 PDF|Ch 8 讲义 §2.6 的“二项尾巴故事”]] 推导 $F_{X_{(j)}}(x)=P(\text{至少 }j\text{ 个点}\le x)$ 时用的就是本题的事件等价。你记住了公式，却没记住公式背后那句话：“**至少 $j$ 个点 $\le p$**”和“**第 $j$ 小的点 $\le p$**”是同一个事件。把这句话直接用在 $\operatorname{Unif}(0,1)$ 上、取 $x=p$，就是本题的全部证明。

**信号。** 等式一边是离散计数的尾概率，另一边是某个连续变量的 CDF，就找一个事件等价：“计数 $\ge j$”$\iff$“第 $j$ 个时刻 $\le$ 阈值”。

#### 正确的思路和解法

**story 证明（补完）。**

1. 取 $U_1,\dots,U_n$ 独立同 $\operatorname{Unif}(0,1)$。称第 $k$ 次试验“成功”当且仅当 $U_k\le p$，每次成功概率为 $p$，各次独立。令 $X$ 为成功次数，则 $X\sim\operatorname{Bin}(n,p)$。
2. **事件等价**：至少 $j$ 个 $U_k\le p$，当且仅当从小到大第 $j$ 个 $\le p$。即 $\{X\ge j\}=\{U_{(j)}\le p\}$，所以 $P(X\ge j)=P(U_{(j)}\le p)$。
3. **认出 Beta**：均匀分布的第 $j$ 个次序统计量 $U_{(j)}\sim\operatorname{Beta}(j,n-j+1)$（讲义 Ch 8 §2.6 第 3 点），所以 $P(U_{(j)}\le p)=P(B\le p)$。∎

第 2 步是同一组 $U_k$ 上的事件等式，不需要任何计算；第 3 步用的是已知的分布结论。整个证明没有积分。

**你的做法写完整（微积分版本，作为核对）。** 对 $p$ 求导：

$$\frac{d}{dp}\sum_{k=j}^n\binom nkp^k(1-p)^{n-k}=\frac{n!}{(j-1)!\,(n-j)!}p^{j-1}(1-p)^{n-j},$$

这一步是逐项求导后相邻项相消（讲义 §2.6 方法二的 telescoping）：第 $k$ 项求导得到 $k\binom nkp^{k-1}q^{n-k}-(n-k)\binom nkp^kq^{n-k-1}$，其中负的部分恰好与第 $k+1$ 项正的部分抵消；$k=n$ 时 $(1-p)^0=1$，没有负的部分。两两抵消后只剩 $k=j$ 的首项 $j\binom njp^{j-1}q^{n-j}$，右边正是 $\operatorname{Beta}(j,n-j+1)$ 的密度。两边在 $p=0$ 处都等于 $0$，导数相同，所以处处相等。

**两种方法各自适合的场合。** 微积分适合想不出 story 时用来核对，或需要显式密度、导数的时候。story 一行完成，而且可以平移：泊松过程中“$[0,t]$ 内到达至少 $n$ 次”$\iff$“第 $n$ 次到达时刻 $\le t$”，就是讲义 [[Stat110-03-Ch8-变量替换卷积与次序统计量#3. Poisson–Gamma 对偶关系（Poisson–Gamma Duality）|Ch 8 讲义 §2.4 的 Poisson–Gamma 对偶]]，也是第 2 节练手 2.1 用到的事实。

**数值核对。** $n=7$、$j=3$、$p=0.35$：二项尾精确值 $0.46771667578125\approx0.46772$；模拟 $P(B\le0.35)$ 为 $0.46835$。

#### 以后如何避免

1. 记公式时，同时记下它的事件等价那一句话。
2. 题目说 “without calculus” 或 “story”，就先找一个“同一组随机变量上的两个事件相等”。
3. “计数 $\ge j$”$\iff$“第 $j$ 个 $\le$ 阈值”是一个通用模板：二项 ↔ Beta，泊松 ↔ Gamma。

#### 练手题

9.1 $N_t$ 是速率 $\lambda$ 的泊松过程在 $[0,t]$ 内的到达数，$T_n$ 是第 $n$ 次到达时刻。不用积分，证明 $P(N_t\ge n)=P(T_n\le t)$，并由此写出 $\operatorname{Gamma}(n,\lambda)$ 的 CDF。

9.2 不用积分，求 $P(B\le\frac12)$：(i) $B\sim\operatorname{Beta}(3,3)$；(ii) $B\sim\operatorname{Beta}(2,4)$。

> [!success]- 提示与答案
> **9.1** 到时刻 $t$ 为止至少到达 $n$ 次，当且仅当第 $n$ 次到达发生在 $t$ 之前（含 $t$）。$N_t\sim\operatorname{Pois}(\lambda t)$、$T_n\sim\operatorname{Gamma}(n,\lambda)$，所以对 $t\ge0$，$F_{T_n}(t)=1-\sum_{k=0}^{n-1}e^{-\lambda t}\frac{(\lambda t)^k}{k!}$；$t<0$ 时为 $0$。（$\lambda=1.5$、$t=2$、$n=4$：$1-13e^{-3}=0.35277$，模拟 $0.3517$。）
> 
> **9.2** $\operatorname{Beta}(j,n-j+1)$ 对应 $n$ 个均匀点的第 $j$ 小。(i) $j=3$、$n=5$：$P\big(\operatorname{Bin}(5,\frac12)\ge3\big)=\frac{10+5+1}{32}=\frac12$（也可由对称性直接看出）。(ii) $j=2$、$n=5$：$P\big(\operatorname{Bin}(5,\frac12)\ge2\big)=1-\frac{1+5}{32}=\frac{13}{16}$。（模拟 $0.50012$、$0.81237$。）

> [!remember] 一句话记住
> 记公式的同时记下事件等价那一句话：“至少 $j$ 个点 $\le$ 阈值” $\iff$ “第 $j$ 小的点 $\le$ 阈值”，同一模板同时打通二项 ↔ Beta 与泊松 ↔ Gamma。

---

## 图 10

![[stat110-beta-gamma-page-10.png]]

### 10｜图 10 · 第 6 题 (a)：等到 HT 的期望抛掷次数

> [!question] 题目
> **6.** A coin with probability $p$ of Heads is flipped repeatedly. For Parts (a) and (b), suppose that $p$ is a known constant, with $0<p<1$.
> 
> (a) What is the expected number of flips until the pattern $HT$ is observed?
> 
> 〔以下按教材 Ch 9 习题 11 原文补全 [待确认]〕(b) What is the expected number of flips until the pattern $HH$ is observed?
> 
> (c) Now suppose that $p$ is unknown, and that we use a $\operatorname{Beta}(a,b)$ prior to reflect our uncertainty about $p$ (where $a$ and $b$ are known constants and are greater than 2). In terms of $a$ and $b$, find the corresponding answers to (a) and (b) in this setting.

补全的依据：(a) 与教材 Ch 9 习题 11 的 (a) 逐字相同，(b)(c) 照录教材；图 11 顶部残留的分母 $a-1$ 与 $(a-1)(a-2)$ 与下面 (c) 的 $E\left(\frac1p\right)$、$E\left(\frac1{p^2}\right)$ 吻合，但这块残影本身不足以唯一确定题干，只作旁证。

#### 我犯的错

- (a) 原话：“我没想到他这种理解，是用期望的递推来算的。”
- (b)(c) 不在截图中，下面给出完整解答，未出错，供参考。

**你的递推是对的，而且更通用。** 这里的“做复杂”程度很轻。题解的拆法只是利用了 HT 这个模式的一个特殊结构：**依次经过固定的阶段，每个阶段每次抛掷都以固定概率前进，否则原地不动，进度永不丢失**。已经抛出 H 之后，再抛 H 仍然停在“有 H”的状态。满足这个结构时，各阶段的等待是独立的首次成功等待，总时间就是它们之和。

**信号。** 先画状态图：是一条固定阶段链、没有回退边时，直接写成首次成功等待之和；有回退边（HH、HTH 这类）时，用一步分析列方程递推最直接（有时换一种切法也能拆段，见练手 10.2 的 HTT）。注意没有回退边但有分支的图（例如练手 10.1，第二阶段等什么取决于第一次的结果）也要先条件化再拆段。

#### 正确的思路和解法

```mermaid
flowchart LR
  subgraph HT["等 HT：没有回退"]
    A0((起点)) -->|H, p| AH((有 H))
    A0 -->|T, q| A0
    AH -->|H, p| AH
    AH -->|T, q| AD((完成))
  end
  subgraph HH["等 HH：有回退"]
    B0((起点)) -->|H, p| BH((有 H))
    B0 -->|T, q| B0
    BH -->|T, q| B0
    BH -->|H, p| BD((完成))
  end
```

**(a) 拆段 story（题解）。** 先等第一个 H，次数 $\sim$ 首次成功分布 $\operatorname{FS}(p)$，期望 $\frac1p$。（$\operatorname{FS}(p)$ 数的是含最后那次成功在内的抛掷次数，$\operatorname{FS}(p)=\operatorname{Geom}(p)+1$；别和第 8 节只数失败次数、均值 $\frac qp$ 的 $\operatorname{Geom}(p)$ 混淆。本节说的“等待”都指 $\operatorname{FS}$。）此后每次抛出 H 都不影响“前一枚是 H”，只需等第一个 T，期望 $\frac1q$。两段相加：

$$E(N_{HT})=\frac1p+\frac1q=\frac{1}{pq}.$$

（$p+q=1$，所以 $\frac1p+\frac1q=\frac{q+p}{pq}=\frac1{pq}$，与讲义 [[Stat110-04-Ch9-条件期望与Adam-Eve法则]] §2.2 情况 B 的结果一致。）

**(a) 递推（你的做法）。** 记 $m_0$ 为从起点出发的期望次数，$m_H$ 为“前一枚是 H”时的剩余期望次数：

$$m_H=1+p\,m_H\ \Rightarrow\ m_H=\frac1q;\qquad m_0=1+q\,m_0+p\,m_H\ \Rightarrow\ p\,m_0=1+\frac pq=\frac1q\ \Rightarrow\ m_0=\frac1{pq}.$$

注意 $m_H=\frac1q$ 就是第二段，$m_0-m_H=\frac1p$ 就是第一段：递推方程算的正是拆段的两段，只是没有说出来。（$p=0.3$ 时 $\frac1{pq}=4.7619$，模拟 $4.7702$。）

**(b) HH（未出错，供参考）。** 有 H 之后抛出 T 会退回起点，“先等 H、再等 H”的拆段不成立，用一步递推：

$$e_H=1+q\,e_0,\qquad e_0=1+q\,e_0+p\,e_H.$$

代入得 $e_0(1-q-pq)=1+p$，而 $1-q-pq=p-pq=p^2$，所以 $E(N_{HH})=\frac{1+p}{p^2}=\frac1p+\frac1{p^2}$。（$p=0.3$ 时 $14.444$，模拟 $14.446$。）

**(c) Beta 先验（未出错，供参考）。** 给定 $p$ 时，(a)(b) 的答案是 $p$ 的函数；$p$ 未知时用 Adam 定律对 $p$ 取平均：$E(N)=E\big(E(N\mid p)\big)$。对 $p\sim\operatorname{Beta}(a,b)$，用 Beta 归一化常数，

$$E\left(\frac1p\right)=\frac{B(a-1,b)}{B(a,b)}=\frac{a+b-1}{a-1},\qquad E\left(\frac1{p^2}\right)=\frac{B(a-2,b)}{B(a,b)}=\frac{(a+b-1)(a+b-2)}{(a-1)(a-2)},$$

其中用 $\Gamma(z+1)=z\Gamma(z)$ 约分：$\frac{B(a-1,b)}{B(a,b)}=\frac{\Gamma(a-1)}{\Gamma(a)}\cdot\frac{\Gamma(a+b)}{\Gamma(a+b-1)}=\frac{a+b-1}{a-1}$，第二式同理多约一次。同理 $E\left(\frac1q\right)=\frac{a+b-1}{b-1}$。所以

$$E(N_{HT})=\frac{a+b-1}{a-1}+\frac{a+b-1}{b-1},\qquad E(N_{HH})=\frac{a+b-1}{a-1}+\frac{(a+b-1)(a+b-2)}{(a-1)(a-2)}.$$

期望何时有限：$E\left(\frac1p\right)<\infty$ 当且仅当 $a>1$，$E\left(\frac1q\right)<\infty$ 当且仅当 $b>1$，$E\left(\frac1{p^2}\right)<\infty$ 当且仅当 $a>2$。所以 HT 的答案有限当且仅当 $a,b>1$，HH 的答案有限当且仅当 $a>2$（$b>0$ 任意）；两者都有限需要 $a>2$、$b>1$。题目写 $a,b>2$，是取了一个对称的充分条件。（$a=4$、$b=3$ 时分别为 $5$ 和 $7$，模拟 $4.999$、$7.044$。）

**两种方法各自适合的场合。** 拆段 story 直接适用于“固定阶段、每阶段固定前进概率、进度不丢失”的情形（HT、集齐几种不同结果；“H 和 T 都出现过”要先对第一次结果条件化），优点是一眼看出答案和方差。递推（一步分析、马尔可夫链）适用于一切模式，HH、HTH 用它最直接。所以你的方法是更该先掌握的那个，拆段是它的一个快捷特例。

#### 以后如何避免

1. 模式等待题先画状态图，看有没有回退边、有没有分支。
2. 固定阶段链、进度不丢失：直接写“首次成功等待 + 首次成功等待 + …”；有回退：可以列一步分析方程，也可以试试换一种切段方式。
3. 用递推解完，回头看各个 $m$ 的差是不是某段首次成功等待，这能帮你建立拆段的直觉。

#### 练手题

10.1 抛正面概率为 $p$ 的硬币，直到正反两面都出现过为止。用拆段 story 求期望次数。

10.2 公平硬币，分别求等到 HTH 和 HTT 的期望次数。哪个能像 HT 那样，拆成“依次等若干个单次指定结果、且永不丢失进度”？如果不能，有没有别的切法？

> [!success]- 提示与答案
> **10.1** 第一次抛出什么都行（1 次）；之后等“另一面”：若第一次是 H（概率 $p$），等 T 期望 $\frac1q$；若是 T，等 H 期望 $\frac1p$。所以 $E=1+\frac pq+\frac qp$。（$p=0.3$ 时 $3.7619$，模拟 $3.7606$。）
> 
> **10.2** 两个都不能像 HT 那样逐个结果拆段：HTT 在“HT”之后抛出 H 会退回“有 H”，HTH 在“HT”之后抛出 T 会退回起点，都有回退边。用一步递推：HTT：状态 $0,H,HT$，$m_{HT}=1+\frac12m_H$，$m_H=1+\frac12m_H+\frac12m_{HT}$，$m_0=1+\frac12m_0+\frac12m_H$，解得 $m_0=8$。HTH：状态 $0,H,HT$，$m_{HT}=1+\frac12m_0$（抛 T 退回起点），$m_H=1+\frac12m_H+\frac12m_{HT}$，$m_0=1+\frac12m_0+\frac12m_H$，解得 $m_0=10$。HTH 的“回退”退得更远（退回起点），所以更慢。HTT 还可以换一种切法：先等第一个 H（均值 $2$）；此后再抛出 H 只是停在“有 H”，进度从不低于这里，问题变成“等连续的 TT”，公平硬币均值 $6$；合计 $8$，与递推一致。HTH 找不到这样的切法，用递推最直接。（模拟 $7.977$、$10.043$。）

> [!remember] 一句话记住
> 模式等待题先画状态图：固定阶段链且没有回退边（如 HT）就直接写成首次成功等待之和，有回退边（如 HH、HTH）就用一步分析列递推方程或换一种切段方式。

---

## 图 11

![[stat110-beta-gamma-page-11.png]]

### 11｜图 11 · 第 7 题：室友对与条件期望 E(X｜N)

> [!question] 题目
> **7.** Consider a group of $n$ roommate pairs at Harvard (so there are $2n$ students). Each of these $2n$ students independently decides randomly whether to take Stat 110, with probability $p$ of “success” (where “success” is defined as taking Stat 110).
> 
> Let $N$ be the number of students among these $2n$ who take Stat 110, and let $X$ be the number of roommate pairs where both roommates in the pair take Stat 110. Find $E(X)$ and $E(X\mid N)$.

题意：$n$ 对室友共 $2n$ 人，每人独立地以概率 $p$ 选 Stat 110。$N$ 为选课人数，$X$ 为两人都选课的室友对数。求 $E(X)$ 和 $E(X\mid N)$。

#### 我犯的错

原话：“我大体上都想到了，唯一没做好的地方是我把 E(X|N) 中的 N 当作未知数来做了。”

$E(X)=np^2$ 你做对了。$E(X\mid N)$ 的错误属于**概念误用**，下面单独讲。

**概念误用：E(X｜N) 里的 N 是“已知的给定值”**

**正确的理解。** $E(X\mid N)$ 的意思是：**假装你已经知道了 $N$ 的值，比如 $N=k$**，在这个信息下对 $X$ 做最好的预测，得到一个依赖于 $k$ 的数 $g(k)$；最后把 $k$ 换回 $N$，$E(X\mid N)=g(N)$。所以计算时 $N$ 不是“未知数”，而是“已经揭晓的常数 $k$”；结果才是随机变量（讲义 [[Stat110-04-Ch9-条件期望与Adam-Eve法则#1. 核心认知：数 vs 随机变量|Ch 9 讲义 §2.3 第 1 点]]）。

**“已知 $N=k$”会改变模型，这是本题的关键。** 无条件时，每人独立地以 $p$ 选课。一旦知道恰好 $k$ 人选课：

- 选课的人是 $2n$ 人中**均匀随机的一个 $k$ 元子集**，$p$ 完全消失了（任何一个 $k$ 元子集的概率都是 $p^k q^{2n-k}$，彼此相同）；
- 各人之间**不再独立**：知道甲选了，乙选的概率就从 $\frac k{2n}$ 降到 $\frac{k-1}{2n-1}$（剩下的名额少了一个）。

把 $N$ 当成“未知数”而继续沿用“每人独立、概率 $p$”的原模型，就会出错。原话没有说具体算成了什么，下面几种都是这一错误的常见表现（推测）：

| 症状 | 算出来的东西 | 错在哪 |
|---|---|---|
| 结果里还有 $p$ | 例如 $np^2$ | 条件化后 $p$ 已经被 $N=k$ 吸收，不该出现 |
| 用 $\frac N{2n}$ 代替 $p$ 再按独立算 | $n\left(\frac N{2n}\right)^2=\frac{N^2}{4n}$ | 忽略了无放回带来的相关性；$n=5$、$N=3$ 时得 $0.45$，正确值 $\frac13$ |
| 又对 $N$ 求了一次平均 | 一个不含 $N$ 的常数 | 那是 $E(X)$，不是 $E(X\mid N)$ |

**这个错误的一般形式。** 求 $E(Y\mid Z)$ 时，(1) 没有先固定 $Z=z$；(2) 固定之后仍用**无条件分布**计算；(3) 结果里残留了已被条件吸收的参数。另外，结果完全不含 $Z$ 在本题里是一个可疑信号（但不是一般规则：常数也是 $Z$ 的函数，例如 $Y$ 与 $Z$ 独立时 $E(Y\mid Z)=E(Y)$）。自检三问：我是不是在条件分布下算的？结果是不是写成了 $Z$ 的函数、并且该依赖 $Z$ 的地方依赖了 $Z$？用 Adam 定律 $E\big(E(Y\mid Z)\big)=E(Y)$ 回代是否成立？

#### 正确的思路和解法

**$E(X)$。** 令 $I_k$ 表示第 $k$ 对室友都选课，$E(I_k)=p^2$。由对称性和线性性，$E(X)=np^2$。

**$E(X\mid N)$，三步。**

1. **固定 $N=m$。** 选课的人是 $2n$ 人中均匀随机的 $m$ 人。
2. **在条件分布下算。** 由线性性和对称性，$E(X\mid N=m)=n\,P(\text{第 1 对都选}\mid N=m)$。$m=0$ 时没有人选课，显然为 $0$。$m\ge1$ 时，第 1 对中的第一个人选课的概率是 $\frac m{2n}$；在此条件下另一个人选课的概率是 $\frac{m-1}{2n-1}$。所以
$$E(X\mid N=m)=n\cdot\frac m{2n}\cdot\frac{m-1}{2n-1}=\frac{m(m-1)}{2(2n-1)},$$
这个式子在 $m=0$ 时也给出 $0$，可以统一使用。
也可以从超几何的视角看：给定 $N=m$，把 $m$ 个选课者看作“白球”，第 1 对的 2 人相当于从 $2n$ 个球里无放回抽 2 个，两人都是白球的概率是 $\frac{\binom m2}{\binom{2n}2}=\frac{m(m-1)}{2n(2n-1)}$。反过来把第 1 对的 2 人当“白球”、无放回抽出 $m$ 个选课名额，则是 $\frac{\binom22\binom{2n-2}{m-2}}{\binom{2n}m}$，化简后相同（$m=0,1$ 时两式都是 $0$）。
3. **把 $m$ 换回 $N$。**
$$E(X\mid N)=\frac{N(N-1)}{2(2n-1)}.$$

**另一种数法（从选课者的角度）。** 给定 $N=m\ge1$，每个选课者的室友在其余 $2n-1$ 人中均匀分布，其中选课的有 $m-1$ 人，所以他的室友也选课的概率是 $\frac{m-1}{2n-1}$。对 $m$ 个选课者求和得 $\frac{m(m-1)}{2n-1}$，每对完整的室友被数了两次，除以 2，结果相同。

**自检。**

- 边界：$N=0$ 或 $1$ 时为 $0$；$N=2n$ 时为 $\frac{2n(2n-1)}{2(2n-1)}=n$，所有对都齐了。
- Adam 定律：$N\sim\operatorname{Bin}(2n,p)$，$E\big(N(N-1)\big)=2n(2n-1)p^2$，所以 $E\big(E(X\mid N)\big)=\frac{2n(2n-1)p^2}{2(2n-1)}=np^2=E(X)$。
- 模拟：$n=5$、$p=0.4$，$N=3,5,7$ 时条件均值的模拟值为 $0.3325$、$1.1100$、$2.3321$，理论 $\frac13$、$\frac{10}9$、$\frac73$。

**跨篇联系：对总数条件化后，参数消失。** 独立伯努利给定总数后，成功者变成均匀随机子集，之后的计数就是超几何结构；上面的配对概率 $\frac{m(m-1)}{2n(2n-1)}$ 和 [[Stat 110 指示变量、协方差与概率方法错题反思#图 1|指示变量复盘第 1 节]] 里超几何的 $E\binom X2$ 是同一种无放回配对计数。独立泊松给定总数后变成多项（两类时是二项），速率参数 $\lambda$ 消失，见 [[Stat 110 多元分布与联合 PDF 错题反思#6｜图 5 · 第 6 题：泊松过程中的邮件计数|联合 PDF 复盘第 6 节]]。两者都是“对总数条件化后，原来的速率或概率参数被吸收”。

#### 以后如何避免

1. 写 $E(Y\mid Z)$ 的第一行永远是“固定 $Z=z$”，最后一行是“把 $z$ 换回 $Z$”。
2. 固定 $Z=z$ 之后，先重新描述模型：哪些参数消失了？哪些独立性没了？
3. 写完做两项检查：结果是不是写成了 $Z$ 的函数（本题里不含 $N$ 就可疑）；Adam 定律回代是否等于 $E(Y)$。

#### 练手题

11.1 设 $X\sim\operatorname{Pois}(\lambda_1)$、$Y\sim\operatorname{Pois}(\lambda_2)$ 独立。求 $E(X\mid X+Y)$。

11.2 $n\ge2$ 次独立伯努利试验，成功概率 $p$，$N$ 为成功次数，$I_k=1\{\text{第 }k\text{ 次试验成功}\}$（注意不是“第 $k$ 次成功”）。求 $E(I_1\mid N)$ 和 $E(I_1I_2\mid N)$。

11.3 掷一枚公平骰子 $n$ 次，$N$ 为六点出现的次数，$Y$ 为一点出现的次数。求 $E(Y\mid N)$。

> [!success]- 提示与答案
> **11.1** 给定 $X+Y=t$，$X\sim\operatorname{Bin}\left(t,\frac{\lambda_1}{\lambda_1+\lambda_2}\right)$，所以 $E(X\mid X+Y)=\frac{\lambda_1}{\lambda_1+\lambda_2}(X+Y)$。常见错误是写成 $\lambda_1$。（$\lambda_1=2$、$\lambda_2=3$、$X+Y=6$ 时为 $2.4$，模拟 $2.3999$。）
> 
> **11.2** 给定 $N=m$，成功的位置是均匀随机的 $m$ 元子集：$E(I_1\mid N)=\frac Nn$，$E(I_1I_2\mid N)=\frac{N(N-1)}{n(n-1)}$。$p$ 不出现。（$n=6$：$N=2$ 时 $\frac13$，模拟 $0.3333$；$N=3$ 时 $\frac15$，模拟 $0.1994$。）
> 
> **11.3** 给定 $N=m$，其余 $n-m$ 次都不是六点，每次在 $1$–$5$ 点中均匀，所以 $Y\mid N=m\sim\operatorname{Bin}\left(n-m,\frac15\right)$，$E(Y\mid N)=\frac{n-N}5$。（$n=10$、$N=4$ 时为 $1.2$，模拟 $1.2073$。）

> [!remember] 一句话记住
> 算 $E(Y\mid Z)$ 时 $Z$ 不是未知数而是给定常数：第一行固定 $Z=z$ 并重描述条件模型（看哪些参数消失、哪些独立性改变），最后把 $z$ 换回 $Z$ 并用 Adam 定律回代检查。

---

## 专题：判断“是否一定成立”与证明题

这一节回应整体反思的最后一条：“像图七这种证明或者自己判断的题，我也总是做错，也不知道怎么证，感觉自己没抓到概率的基本方法。”这个问题不是第一次出现：上一篇 [[Stat 110 指示变量、协方差与概率方法错题反思#2｜图 2 · 第 1 题：k-complete 的二进制串集合|指示变量复盘第 2 节]] 的原话是“第一次接触存在性问题，不知道该怎么证”。下面把“判断—证明”拆成固定流程。

### (a) 拿到“是否一定成立”，先判断真假

**第 0 步：检查它有没有意义。** 分母会不会为 $0$？期望存不存在？“i.i.d.”“为正”“连续”这些条件各自防住了什么？很多“不一定成立”的答案就藏在这里（如第 7 节的正态反例）。

**第 1 步：手算一个最小例子（30 秒）。** 结果决定方向：如果这个例子满足命题的**全部**假设，又精确算出两边不等，它就是反例，可以结束；算出相等，就转去找证明，并再试一个不同类型的例子加强信心。

**第 2 步：想不出就模拟（5 行代码）。** 见“练习建议”一节的模板。模拟只用来定方向：模拟值不等可能只是抽样误差，要结束判断，还得给出一个满足原假设的解析或精确枚举反例。

**找反例的常用手段：**

| 手段 | 怎么做 | 什么时候用 |
|---|---|---|
| 退化情形 | 让某个变量取常数 | 结论涉及两个变量的关系时，常数最容易破坏对称或相关结构 |
| 两点分布 | 等概率取 $\{1,2\}$、$\{1,3\}$ 或 $\operatorname{Bern}(\frac12)$ | 期望、比值、条件期望类等式，四种组合手算即可 |
| 小样本 | $n=2$、$n=3$ 全部枚举 | 计数、排列、次序统计量 |
| 破坏条件 | 去掉“同分布”“同速率”“为正”“连续” | 检验每个条件是否被用到；这样造出的例子是“删掉条件后的命题”的反例，不是原命题的反例 |
| 重尾分布 | Cauchy、正态之比 | 怀疑期望不存在时 |
| 离散带平局 | $\operatorname{Bern}$、骰子 | 结论隐含“取值不相等”时，如 $P(X<Y)=\frac12$ |

**证明的常用工具：**

| 工具 | 一句话 | 典型信号 |
|---|---|---|
| 对称性（可交换性） | 交换标签，分布不变，所以 $E\,g(X,Y)=E\,g(Y,X)$（期望有定义时） | i.i.d.、“随机排列”、“任意一个” |
| 线性性 | 期望可以拆成项的和，不需要独立 | 要求的量能写成几项之和，或几项之和为常数 |
| 指示变量 | 计数 = 指示变量之和，$E(I)=P(A)$ | “有多少个”“至少一个” |
| 独立性 / 已知表示 | 写成已知独立的量的函数 | Gamma、Beta、Expo、泊松过程 |
| 条件化（Adam、全概率） | 先固定一个量，算完再平均 | 两阶段随机、参数未知、“给定总数” |
| 求分布或积分 | 最后的手段 | 以上都不奏效 |

> [!remember] 一句话记住
> 拿到“是否一定成立”，先检查有没有意义，再花 30 秒手算最小例子（或短模拟）定方向：找反例必须满足原命题全部假设，相等就转用对称、线性性、归约或条件化去证明。

### (b) 拆解图 7：可复用的四个步骤

| 步骤 | 图 7 中的具体内容 | 可复用的问法 |
|---|---|---|
| 1. 小例子定方向 | $\{1,2\}$ 两点分布：两边都是 $\frac12$ | 最简单的例子里两边相等吗？ |
| 2. 找对称 | i.i.d. ⇒ $E\frac X{X+Y}=E\frac Y{X+Y}$ | 交换哪两个东西，分布不变？ |
| 3. 找互补和 | $\frac X{X+Y}+\frac Y{X+Y}=1$ | 这些对称的项加起来是不是一个已知常数？ |
| 4. 线性性收尾，另一边单独算 | 各为 $\frac12$；右边 $\frac{E(X)}{2E(X)}=\frac12$ | 常数除以项数；另一边直接算后比较 |

为什么一开始会判成“错”：你脑中有一条正确的经验“一般不能把期望移进比值里”，即 $E\left(\frac XY\right)$ 一般不等于 $\frac{E(X)}{E(Y)}$（练手 3.3 就是例子）；也知道 Jensen 不等式：$g$ 凸时 $E\,g(X)\ge g(E(X))$，凹时反向，$g$ 严格凸（凹）且 $X$ 不是常数时严格不等（讲义 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]）。于是把“一般不成立”直接套成“这里也不成立”，跳过了第 1 步的小例子，也没有问“题目为什么特意加上 i.i.d.”。判断题里，**题目额外给的条件几乎总是用来让等式成立的**。

> [!remember] 一句话记住
> 拆解图 7 可复用四步“小例子定方向 → 找对称 → 找互补和 → 线性性收尾并与另一边比较”，别跳过小例子直接套口号——判断题里额外给的条件几乎总是让等式成立的钥匙。

### (c) 概率论“基本方法”工具箱与使用顺序

动笔前按这个顺序问，前面的问题能回答“是”，就不要往后走：

```mermaid
flowchart TD
  S["拿到题"] --> D{"有意义吗？<br/>分母为 0、期望存在"}
  D -->|否| ND["指出无定义或期望不存在，补上所需条件"]
  D -->|是| E{"要判断真假？"}
  E -->|是| X["小例子 / 退化情形 / 模拟"]
  X -->|不等| V["给出满足全部假设的解析或精确枚举反例"]
  V --> CE["写出反例，结束"]
  X -->|相等| P
  E -->|否| P{有对称性吗？}
  P -->|有| L[对称 + 线性性]
  P -->|没有| R{能写成已知量的函数或已知事件吗？}
  R -->|能| RE[归约：story、事件等价、独立函数]
  R -->|不能| C{有自然的条件化吗？}
  C -->|有| AD[固定一个量，Adam / 全概率 / 一步分析]
  C -->|没有| CAL[求分布、画区域、积分]
```

1. **意义检查**：定义域、可积性、条件各防住什么。
2. **小例子 / 模拟**：判断题的第一工具。
3. **对称性**：交换什么不变？（图 7、图 11 的 “by symmetry”、图 1 的角色互换）
4. **线性性与指示变量**：拆成和（图 11 的 $E(X)$）。
5. **归约**：写成已知量的函数，或找事件等价（图 1、2、3、5、9）。
6. **条件化**：固定一个量再平均（图 10 的 (c)、图 11）；一步分析（图 10）。
7. **最后才求分布或积分**（图 4、图 6 的计算路线）。

你说的“很多时候是瞎猫碰见死耗子硬耗”，是因为一上来就直接跳到第 7 步：它总能写下去，但写得长，也不知道往哪个方向化简。按顺序问一遍，大多数题在第 3–5 步就结束了。

> [!remember] 一句话记住
> 动笔按固定顺序试工具：意义检查 → 小例子/模拟 → 对称性 → 线性性与指示变量 → 归约 → 条件化 → 最后才求分布或积分，前面能走通就不往后跳。

### (d) 判断练习

判断以下命题是否一定成立，成立则证明，不成立则给出反例。

J1. $X_1,\dots,X_n$ 独立同分布且为正，则 $E\left(\frac{X_1}{X_1+\dots+X_n}\right)=\frac1n$。

J2. $X,Y$ 独立同分布，则 $P(X<Y)=\frac12$。

J3. $X,Y$ 独立同分布，则 $X+Y$ 与 $X-Y$ 独立。

> [!success]- 提示与答案
> **J1** 成立。对称性：$n$ 项 $E\left(\frac{X_i}{S}\right)$ 相等；线性性：它们之和为 $E(1)=1$；所以各为 $\frac1n$。比值在 $(0,1]$ 内（$n=1$ 时恒为 $1$），期望存在。（$n=4$、对数正态模拟 $0.25027$。）
> 
> **J2** 不一定。反例：$X,Y$ 独立同 $\operatorname{Bern}(\frac12)$，$P(X<Y)=P(X=0,Y=1)=\frac14$。对称性只给出 $P(X<Y)=P(Y<X)$，二者之和是 $1-P(X=Y)$，所以 $P(X<Y)=\frac{1-P(X=Y)}2$。若再加上“连续分布”，$P(X=Y)=0$，才有 $\frac12$。
> 
> **J3** 不一定。反例：$X,Y$ 独立同 $\operatorname{Expo}(1)$。由于 $X,Y>0$，$\lvert X-Y\rvert<X+Y$；给定 $X+Y<1$ 时必有 $\lvert X-Y\rvert<1$，而无条件时 $P(\lvert X-Y\rvert>1)=e^{-1}>0$（$\lvert X-Y\rvert\sim\operatorname{Expo}(1)$）。所以 $P(\lvert X-Y\rvert>1,\ X+Y<1)=0\ne P(\lvert X-Y\rvert>1)P(X+Y<1)$，不独立。对正态 $X,Y$ 结论成立（$X+Y$ 与 $X-Y$ 联合正态且协方差为 $0$），所以它“有时成立”，但不是“一定成立”。（模拟：无条件 $0.3679$，条件于 $X+Y<1$ 时为 $0$。）

> [!remember] 一句话记住
> 对称性加线性性可迅速证 J1，但若缺少“连续”或“正态”等附加条件，离散带平局（$\operatorname{Bern}(\frac12)$）或正支撑（$\operatorname{Expo}(1)$）就能构造出推翻“一定成立”的反例。

---

## 错误模式总表

| # | 错误模式 | 出现在 | 误解本质 | 矫正动作与自检 |
|---|---|---|---|---|
| 1 | 把分布当公式卡，而不是生成机制 | 图 1、2、5、6、8、9 | Beta 只记了先验，Gamma 只记了密度，max 只记了 CDF | 每个分布记两张以上身份证；动笔前问“它是什么东西的时间、份额或计数” |
| 2 | 不做归约，从头重算 | 图 3、9、10（图 4 有一点） | 没先问“所求量是不是已知量的函数 / 已知事件” | 先写一行“它 $=$ ___ 的函数”或“事件 A $\iff$ 事件 B” |
| 3 | 不会用事件等价（对偶） | 图 9；练手 2.1、6.2、9.1 | 记住了“次序统计量 CDF = 二项尾”的公式，忘了背后的那句话 | 计数 $\ge j$ $\iff$ 第 $j$ 个 $\le$ 阈值 |
| 4 | 指数分布想不到“重启”（**跨篇第二次**） | 图 5；联合 PDF 复盘第 5 节 | 把 max 当函数而不是过程的结束时刻 | 在每个完成时刻切段；独立同率时每段速率 $=$ 剩余个数 $\times\lambda$ |
| 5 | 多项计数不熟（**跨篇第二次**） | 图 6；联合 PDF 复盘第 6 节 | PDF 没读成“落进小格子的概率” | 画数轴分格子，系数是多项系数 |
| 6 | 对称性用得太少（**跨篇第三次**） | 图 7、图 11；[[Stat 110 第 5 次练习复盘与错题#三、对称性：交换什么，整个随机机制仍然相同？\|第 5 次复盘第三节]]；指示变量复盘错误模式 #7 | 没问“交换什么分布不变” | i.i.d. 一出现就写 $E\,g(X,Y)=E\,g(Y,X)$ |
| 7 | 条件化语义不清 | 图 11；图 4（没意识到条件化就是外层积分） | 把 $E(X\mid N)$ 里的 $N$ 当未知数；把条件概率和二重积分当成两种方法 | 固定 $N=k$ → 条件模型 → 换回 $N$ → Adam 回代 |
| 8 | 判断题凭口号 | 图 7 | 把“一般不成立”当成定理；不试小例子 | 小例子先行；问“题目为什么加这个条件”；反例必须满足原命题全部假设 |
| 9 | 条件化写法漏掉支撑约束 | 图 4（潜在）；联合 PDF 复盘错误模式 #1 | $F_X(\cdot)$ 在负数处为 $0$，被当成公式照用 | 先画区域，再写外层积分上下限 |

## 可复用方法清单

| story / 方法 | 题型信号 | 一句话模板 | 本篇出处 |
|---|---|---|---|
| 银行邮局 | Gamma 的比值、份额；Beta 的函数；“与总和是否独立” | “令 $B=\frac X{X+Y}$，$X,Y$ 独立、同速率的 Gamma；份额与总和独立，所以 ___ 是份额的函数” | 图 1、3；练手 1.1、7.2 |
| 泊松过程到达时间 | 整数形状 Gamma；同速率相加；“第 $n$ 次到达” | “$X$ 是第 $a$ 次到达，$Y$ 是再到 $b$ 次所需时间，$X+Y$ 是第 $a+b$ 次” | 图 2；练手 2.1 |
| 接着数（同族相加） | 独立的 $\operatorname{Bin}+\operatorname{Bin}$、$\operatorname{NBin}+\operatorname{NBin}$（同成功率）；$\operatorname{Pois}+\operatorname{Pois}$（参数可不同，和的参数相加） | “把两段实验接起来，总的就是一段更长的同类实验” | 练手 2.3 |
| 无记忆性分段 | 独立指数 + min/max/次序统计量 | “在每个完成时刻重启；独立同率 $\operatorname{Expo}(\lambda)$ 时每段 $\operatorname{Expo}(\text{剩余个数}\times\lambda)$，各段独立” | 图 5；练手 5.1–5.3 |
| 尺度变换 | 指数或 Gamma 乘正常数 | “$X\sim\operatorname{Expo}(\lambda)$、$c>0$ 时 $cX\sim\operatorname{Expo}(\lambda/c)$” | 图 4、5 |
| 先画区域再选外层 | $P(g(X,Y)\le x)$ | “画出 $\{g\le x\}$，外层变量 = 条件化的变量，上限来自区域边界” | 图 4；练手 4.1、4.2 |
| 次序统计量画数轴 | 次序统计量的（联合）密度 | “$n$ 个点分进若干格子，系数是多项系数，概率是各格概率之积” | 图 6；练手 6.1 |
| 计数 ↔ 次序统计量对偶 | 二项尾 vs Beta CDF；泊松计数 vs Gamma 到达 | “至少 $j$ 个 $\le p$ $\iff$ 第 $j$ 小 $\le p$” | 图 9；练手 6.2、9.1、9.2 |
| 对称 + 互补和 | i.i.d. 下比值、份额的期望；“是否一定相等” | “交换得各项相等，加起来是常数，所以每项 $=$ 常数 $\div$ 项数” | 图 7；J1；练手 7.3 |
| 离散 ↔ 连续对照 | “为什么缩放后的离散分布趋于连续分布” | “几何 → 指数，负二项 → Gamma，二项 → 泊松；缩放因子由均值对齐” | 图 8；练手 8.1、8.2 |
| 模式等待：看状态图 | 等某个模式出现 | “固定阶段、进度不丢失：首次成功等待之和；有回退边：一步分析列方程，或换一种切段” | 图 10；练手 10.1、10.2 |
| 对总数条件化，参数消失 | $E(\cdot\mid N)$，$N$ 是总数 | “给定 $N=k$，成功者是均匀随机的 $k$ 元子集（超几何）；泊松给定总数是二项” | 图 11；练手 11.1–11.3 |
| 先验平均（Adam） | 参数未知、有先验 | “先算给定参数的答案，再对先验取期望” | 图 10 (c) |

## 下次动笔前先写的三行

**为什么总是做复杂。** 回看十一张图，你做复杂的地方有一个共同点：**默认走“求密度 → 积分”这条保证能走通的路**，而跳过了“这个量是什么意思、能不能归约”这一步。图 3 从头换元，图 9 比较积分，图 4 的二重积分你觉得陌生（因为你习惯的路线把它藏起来了），图 6、图 5 想不到 story，都是这个原因。计算路线很可靠，所以你“大多数题都能写”；但它也最长，而且看不出结构，所以遇到“story”“intuitively”“判断是否成立”时就没有抓手。要改的不是计算能力，而是**动笔前多问三句话**。

1. **这是谁的时间、份额或计数？** 写出它的生成机制或一个表示，例如“$B=\frac X{X+Y}$”“$M=$ 最后一个人完成的时刻”“$X=$ 成功次数”。
2. **它能不能等同于一个已知量的函数，或一个已知事件？** 写出归约或等价，例如“$\frac XY=\frac W{1-W}$”“$X\ge j\iff U_{(j)}\le p$”。
3. **有没有对称性、无记忆性或条件化可用？** 写出“交换 ___ 不变”“在 ___ 时刻重启”“固定 $N=k$”。

三行都写不出来，再去求密度、画区域、积分。

## 练习建议

你的目标是量化研究（QR）。QR 面试和工作里的概率题，考的恰恰是你这次卡住的东西：几分钟内给出一个 story 或对称性论证，再用数值核对。下面是一份可以直接执行的方案。

**1. 每道题的固定流程（“先想 5 分钟，不许积分”）。**

- 前 5 分钟只允许写“三行”（上一节）和画图，不许写积分号。
- 5 分钟后，能用 story 就写 story 证明；写不出再走计算路线。
- 无论用哪种方法做出，都用另一种方法或模拟核对一次。用计算做出来的，回头再找一次 story，并把它记进自己的 story 清单。

**2. 养成“5 行模拟”的习惯。** 判断题的第一工具，也是面试里展示直觉最快的方式：

```python
import numpy as np
rng = np.random.default_rng(0)
X, Y = rng.exponential(1, (2, 10**6))
print((X / (X + Y)).mean(), X.mean() / (X + Y).mean())   # 图 7
print((np.maximum(X, Y) <= 1).mean(), (X + Y / 2 <= 1).mean())  # 图 4
```

每周至少用它核对 5 个自己的结论。目标是：看到一个“是否一定成立”，2 分钟内能写出模拟并得到方向。

**3. 每周节奏（建议）。**

| 时间 | 内容 | 量 |
|---|---|---|
| 每天 | 一道“story 题”：只写 story 证明，写完再用计算或模拟核对 | 20–30 分钟 |
| 每天 | 口述一个分布的两张身份证（轮换：Expo、Gamma、Beta、次序统计量、NBin、Pois、超几何） | 3 分钟 |
| 每周两次 | 判断题 3 道：先小例子定方向，再证明或举反例 | 30 分钟 |
| 每周一次 | 复盘本篇“可复用方法清单”，给每条补一个新例子；回看三篇错题反思的错误模式总表，找出这周又犯了哪条 | 30 分钟 |
| 每两周 | 计时混合练习：[[Stat 110 跨章概率建模盲题实战集#1.1 读题前 3 分钟：7 大核心武器路由决策树\|盲题实战集]] 里随机抽 3 道，每道限时 15 分钟 | 45 分钟 |

**4. 题源（按优先级）。**

- Blitzstein & Hwang 教材各章的 story 类习题和 Stat 110 Strategic Practice（题解里有 story 版本，做完对照）。
- Mosteller《Fifty Challenging Problems in Probability》：短题、重直觉，适合每天一道。
- Xinfeng Zhou《A Practical Guide to Quantitative Finance Interviews》概率一章：QR 面试的典型题型，对称性、条件化、期望递推都有大量练习。
- 本 vault 的 [[Stat 110 跨章概率建模盲题实战集]]。

**5. 检验进步的标准。** 一个月后，用本篇十一道题做一次闭卷重做：每道题限时 10 分钟，要求写出 story 或归约版本。能写出 8 道以上，说明“先问三行”已经变成习惯；写不出的那几道，对应的 story 回到清单里重点练。

> [!note]- 待确认
> - 题目出处：按内容推断为 Harvard Stat 110 的 Strategic Practice（Beta 与 Gamma、次序统计量两节）与习题解答（第 5、6、7 题等），原图没有标出套次和节名，图 2 没有题号（“第 2 题”据上下文推断）；截图均为印刷体题解，无法单凭截图确认是否为官方题解。
> - 图 2：题干和 (a)(b) 按 vault 内教材 PDF 的 Ch 8 习题 29 原文补全，截图只有 (c)。
> - 图 7：题干（“independent, positive r.v.s with finite expected values”）以及 (a)(c) 按教材 Ch 8 习题 34 原文补全，截图只有 (b)。截图所属的讲义版本若与教材措辞不同，以截图为准；若原题干不含“为正”“期望有限”，(b) 的“Yes”需要正文列出的那组附加条件。
> - 图 8：题干与 (a) 按教材 Ch 8 习题 54 原文补全，截图只有 (b)；(a) 的解答（MGF 证明、极限 PDF）是编者补写。
> - 图 9：原话“将左边和右边分别看成次序统计量，比照积分发现相等”的具体做法按“比较积分或求导相消”理解。
> - 图 10：(b)(c) 按教材 Ch 9 习题 11 原文补全，截图只有题干和 (a)；图 11 顶部残留的 $a-1$、$(a-1)(a-2)$ 分母只作旁证，不能单独确定题干。
> - 图 11：原图末尾关于 Daniel Bernoulli 的 *Historical note* 是背景花絮，正文未收录。
> - 图 11：原话“把 N 当作未知数来做”的具体算式未知，正文表中的三种症状是推测。
> - 图 6：原话没有说明原先用的方法，正文未作推断。
