---
categories:
  - "[[Problems]]"
areas:
  - "[[Math]]"
course:
  - "[[Harvard Stat 110]]"
source: "Stat 110 Strategic Practice 11 & Ultimate Homework（Fall 2011）"
topics:
  - "[[Law of Large Numbers]]"
  - "[[Central Limit Theorem]]"
  - "[[Multivariate Normal]]"
  - "[[Beta-Gamma]]"
  - "[[Chi-Square Distribution]]"
  - "[[Student-t Distribution]]"
  - "[[Poisson Process]]"
status: review
created: 2026-12-14
updated: 2026-12-14
error_types:
  - 建模不会
  - 想不到 story
  - 判断证明出错
mastery: 2
last_reviewed:
---

# Stat 110 极限定理、多元正态与卡方 t 分布｜错题反思

> [!example] ✍️ 闭卷重做
> - **图 1 · SP11 §1 第 2 题 (a)**：解释为什么当 $n$ 是较大的正整数时，$\operatorname{Pois}(n)$ 分布近似正态，并给出该近似正态分布的参数 → [[#1｜图 1 · SP11 §1 第 2 题 (a)：Pois(n) 近似正态]]
> - **图 2、图 3 · SP11 §1 第 4 题**：设 $X_1,X_2,\dots$ 是均值 $2$ 的 i.i.d. 正随机变量，$Y_1,Y_2,\dots$ 是均值 $3$ 的 i.i.d. 正随机变量。证明 $\dfrac{X_1+X_2+\cdots+X_n}{Y_1+Y_2+\cdots+Y_n}\to\dfrac23$ 以概率 $1$ 成立，并说明 $X_i$ 与 $Y_j$ 是否需要相互独立 → [[#2｜图 2、图 3 · SP11 §1 第 4 题：样本和之比以概率 1 收敛到 2/3]]
> - **图 4 · SP11 §2 第 4 题**：设 $X_1,\dots,X_n$ i.i.d. $\mathcal N(\mu,\sigma^2)$（$n\ge2$），$\bar X_n$ 为样本均值，$S_n^2=\frac{1}{n-1}\sum_{j=1}^n(X_j-\bar X_n)^2$ 为样本方差。证明 $\bar X_n$ 与 $S_n^2$ 独立 → [[#3｜图 4 · SP11 §2 第 4 题：正态样本中样本均值与样本方差独立|核对图 4]]
> - **图 5 · HW11 第 1 题 (a)**：一只高波动股票每天以各 $1/2$ 的概率上涨 $70\%$ 或下跌 $50\%$（各天相互独立），初始价格 $X_0=100$，$X_n$ 为第 $n$ 天后的价格。解释为什么 $n$ 很大时 $\log X_n$ 近似正态，并给出参数 → [[#4｜图 5 · HW11 第 1 题 (a)：波动股票的对数价格近似正态]]
> - **图 6 · HW11 第 2 题 (a)**：设 $V_n\sim\chi^2_n$（$n\in\{1,2,3,\dots\}$）。求数列 $a_n$ 与 $b_n$，使 $a_n(V_n-b_n)$ 依分布收敛到 $\mathcal N(0,1)$ → [[#5｜图 6 · HW11 第 2 题 (a)：卡方分布的标准化极限]]
> - **图 6 · HW11 第 2 题 (b)**：设 $T_n\sim t_n$（$n\in\{1,2,3,\dots\}$）。不用微积分，证明 $T_n^2/(n+T_n^2)$ 服从 Beta 分布并写出参数 → [[#6｜图 6 · HW11 第 2 题 (b)：从 t 分布到 Beta 分布]]
> 
> 先别往下看，自己做一遍；做完更新 `last_reviewed`，做错就把 `mastery` 调低。

> [!tldr]- 📌 速览
> - 本组题的第一主线是**先做“表示”**：看到大 $n$ 近似正态、连乘、$\chi^2_n$、$t_n$，先把它写成（或同分布于）固定分布的 i.i.d. 积木的和、积或比，再套定理。
> - 第二主线是**把收敛方式落到定义上**：几乎必然收敛说的是概率为 $1$ 的样本点集合上每条路径都是普通收敛数列，所以两个概率 $1$ 事件取交不需要独立；依分布收敛只看 CDF 形状，不能拆开逐点算。
> - 第三主线是**逐条核对前提与补齐分布故事**：直接套经典 i.i.d. CLT 的充分条件是积木具有固定共同分布、独立且 $0<\sigma^2<\infty$（逐行 i.i.d. 本身不足）；MVN 证独立要把统计量分别写成同一联合正态向量两个线性块的函数，证明跨块协方差为零以推出整块独立；银行邮局要独立且同速率；Gamma 与 Beta 缺用例和 story，需和前篇连起来复习。
> 
> | 节 | 错误 / 疑问 | 看到什么信号 | 对策 |
> |---|---|---|---|
> | 1 | 不知道 $n\to\infty$ 正态近似怎么下手；询问能否按可加性拆成 $n$ 个 $\operatorname{Pois}(1)$ | 参数含 $n$、问 $n$ 大时近似正态 | 先问同分布于哪 $n$ 个**固定共同分布**、独立且 $0<\sigma^2<\infty$ 的积木之和，标准化趋于 $\mathcal N(0,1)$，未标准化和近似 $\mathcal N(n\mu,n\sigma^2)$ |
> | 2 | 想到了上下同除 $n$，但没想到图 3 答案的解释，询问这种解释是否真的对（推测对概率 $1$ 事件取交不需独立拿不准） | with probability 1 + 样本均值之比或连续函数 | 列内 i.i.d. 与可积用 SLLN，满概率交集靠并集上界（无需任何独立性），固定 $\omega$ 按普通数列套商法则（查分母极限 $\ne0$） |
> | 3 | （自述做出，觉得有启发） | 正态样本下证两统计量独立 | 把统计量分别写成同一联合正态向量两个线性块的函数，证跨块协方差为 $0$，推出整块独立再取函数 |
> | 4 | 卡在为什么是 $\log X_n$ 趋于正态，不知道怎么用 CLT | 百分比涨跌、复利、连乘、几何平均 | 先写 $X_n=X_0\prod Y_j$，取 $\log$ 把连乘翻成和，再对和用 CLT；别拿正态近似反算 $E(X_n)$ |
> | 5 | （未单独报错，推测与图 1 同卡点） | $\chi^2_n$ 求 $a_n,b_n$ 使标准化趋于 $\mathcal N(0,1)$ | 先写同分布表示 $V_n\stackrel{d}{=}\sum_{j=1}^n Z_j^2$，$E(Z^2)=1$、$\operatorname{Var}(Z^2)=2$，得 $b_n=n$、$a_n=1/\sqrt{2n}$ |
> | 6 | 对 Gamma、Beta 不熟，不知道使用例子和怎么讲 story（跨篇老问题） | 出现 $t_n$、$\chi^2_n$、without calculus 或 $\frac{A}{A+B}$ | 先写同分布表示 $T_n\stackrel{d}{=}Z_0/\sqrt{W/n}$（$Z_0\perp W\sim\chi^2_n$）与 $\chi^2_n=\operatorname{Gamma}(n/2,1/2)$，核对独立且同速率后套银行邮局 |
> | 专题 | 图 2 疑问的延伸（推测）：如何判断两个随机极限的合并操作是否合法 | 两个随机序列做四则运算取极限 | 先判收敛模式：a.s. 可交集后固定 $\omega$，依分布不能直接拆开相加除，需 Slutsky 或连续映射 |

> [!info] 本篇定位
> - **课程页**：[[Harvard Stat 110]]
> - **配套讲义**：
>   - [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]（本篇主讲义：三种收敛模式、LLN、CLT、$\chi^2_n$、$t_n$、正态样本下 $\bar X$ 与 $S^2$ 独立）
>   - [[Stat110-02-Ch7-联合分布与多元正态]]（MVN 线性组合定义、分块独立与对称翻转反例）
>   - [[Stat110-03-Ch8-变量替换卷积与次序统计量]]（Beta、Gamma、银行邮局定理、均匀次序统计量）
>   - [[Stat110-04-Ch9-条件期望与Adam-Eve法则]]（Adam 定律与对称性）
>   - [[Stat110-01-Ch6-指数分布矩体系与矩母函数]]（正态高阶矩、MGF 与独立可加性）
> - **辅助讲义**：[[PD-11-依概率收敛与强大数定律]]、[[PD-12-中心极限定理与置信区间假设检验]]
> - **导航与延伸**：[[Stat110-00-后半段学习导航与官方资源指南]]、[[Stat 110 跨章概率建模盲题实战集]]（盲题 02 与图 5 属同类结构，参数不同）、[[A New Interpretation of Information Rate (Kelly 1956)]]（图 5 延伸的仓位增长率原论文）
> - **上次反思**：
>   - [[Stat 110 条件方差、不等式与估计量错题反思]]（紧邻上一套 SP10 & HW10；该篇图 2 原话提到 LLN 与 CLT “只描述了肯定会趋近, 却没有速度”，推测与本篇对收敛定义把握不牢同源）
>   - [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思]]（图 6 的直接前篇，已有身份证表与银行邮局定理；该篇 `last_reviewed` 留空，尚未记录闭卷复习）
>   - [[Stat 110 指示变量、协方差与概率方法错题反思]]、[[Stat 110 多元分布与联合 PDF 错题反思]]

六张原图全部是英文印刷体的官方题目与官方解答截图，没有你自己的手写过程，也没有其他 AI 的参考答案。下文里图 3–6 中的解答统称为“官方解答”，核对放在 `[!verify] 🔍 官方解答核对` 中，不归到你名下。

你的做法、思路与疑问全部来自下方“自我反思（原话）”。原话没说到的细节统一标“推测”。

出处与文件结构：六张图均出自 Stat 110 Fall 2011 同一份官方 PDF（24 页）：Strategic Practice 11（下称 SP11）题目 p1–4 → SP11 解答 p5–14 → Ultimate Homework（下称 HW11）题目 p15–17 → HW11 解答 p18–24。图 2 与图 4 题号同为 `4.`，是因为 SP11 每个小节各自从 1 编号，两题均属 SP11 而非 HW11。

| 图 | 出处 | 题目页 | 解答页 |
|---|---|---|---|
| 图 1 | SP11 §1（Law of Large Numbers, Central Limit Theorem）第 2 题 (a) | p1 | p5 |
| 图 2、图 3 | SP11 §1 第 4 题（图 2 题目，图 3 官方解答） | p1 | p7 |
| 图 4 | SP11 §2（Multivariate Normal）第 4 题 | p2 | p9 |
| 图 5 | HW11 第 1 题 (a) | p15 | p18 |
| 图 6 | HW11 第 2 题 (a)(b) | p15 | p19–20（该解答自己的页码 2–3） |

关于截断：图 1 只有题目（顶部残留 SP11 §1 第 1 题末尾）；图 3 官方解答底部末行截断；图 4 官方解答在 Adam's Law 一步后截断；图 5 官方解答截到均值行；图 6 包含第 2 题 (a)(b) 完整题目与解答。截图里被截断之后的步骤均由编者按数学推导补全，并在正文逐处注明。

正文把 6 个题目单元编为第 1–6 节，练手题编号的第一位就是节号（如 `4.2` 属于第 4 节图 5）。第 6 节之后安排三个专题：大 $n$ 正态近似通用章法、概率 $1$ 证明专题、以及你要求的“Practice 11 考点与思想总览”；末尾是四节跨题总结与折叠待确认清单。

全文统一约定：$\mathcal N(\mu,\sigma^2)$ 第二参数是方差；$\log$ 为自然对数；$\operatorname{Gamma}(a,\lambda)$ 第二参数是速率 $\lambda$；$\operatorname{Geom}(p)$ 与 $\operatorname{NBin}(r,p)$ 按 Stat 110 约定数失败次数。

> [!verify]- 🔍 验算记录（全文）
> 全文数学推导与全部练手题答案均经 Python（`fractions` 精确有理数运算、矩与有限求和 + NumPy 模拟；各处模拟均采用独立初始化的 `np.random.default_rng(110)`，可单独复现）独立核验：
> 
> - **图 1**：`Fraction` 卷积核对 $n=1,2,10,100$ 时 $n$ 个 $\operatorname{Pois}(1)$ 之和 PMF 系数与 $\operatorname{Pois}(n)$ 完全一致；标准化 CDF 与 $\Phi$ 在 $\{-2,-1,0,1,2\}$ 五点最大绝对差（$n=100,400,1600$）依次为 $0.026562$、$0.013294$、$0.006649$。
> - **图 2–3**：四点概率空间穷举 $2145$ 组满概率事件对，交集全为满概率；跨列强相关算例（$X\in\{1,3\}$ 等概率、$Y=X+1$）枚举至 $n=1000$ 精确核对均方误差 $\le 1/(36n)$，百万项模拟比值 $0.666701$。
> - **图 4**：`Fraction` 验证 $n=2$ 至 $12$ 的投影矩阵正交性与正交对比组；穷举 $n=2$ 至 $8$ 共 $508$ 个二元样本验证交换性条件均值；$n=2$ 公平 Bernoulli 反例精确验证 $\operatorname{Cov}(\bar X,S^2)=0$ 但 $P(\bar X=0,S^2=0)=\frac14\ne\frac18$。
> - **图 5**：穷举 $n=1$ 至 $12$ 共 $8190$ 条乘积路径精确核对 $\log X_n$ 均值与方差（误差 $<10^{-13}$），$m=\frac12\log 0.85\approx -0.08126$，$v=\frac14(\log 3.4)^2\approx 0.37441$；二项五点最大 CDF 差（$n=100,400,1600$）为 $0.039795$、$0.019935$、$0.009972$。
> - **图 6 2(a)**：递推核对 $\chi^2_n$ 至 8 阶累积量；偶数自由度五点最大 CDF 差（$n=100,400,1600$）为 $0.018808$、$0.009403$、$0.004702$。
> - **图 6 2(b)**：$1000$ 组有理数核对独立代表下的代数恒等式；$n=1,2,3,5,10,30$ 对比球面方向法与 $\operatorname{Beta}(1/2,n/2)$ 前 12 阶矩全等；$30$ 万份模拟四阶矩误差均 $<0.0006$；反例 $T_2^2/(1+T_2^2)$ 精确均值为 $2-\frac\pi2\approx 0.4292$（模拟 $0.4297$），区别于正确值 $\frac13$。
> - 练手题与专题判断题的数值核对附在各自答案内。

---

## 自我反思（原话）

> [!quote]- 原话（点开查看）
> ```
> Stat 110 practice 11
> 图一:我对于这种当n趋向于无穷大的, 看他是不是正态分布都不知道怎么下手比较好, 中心极限定理说的是要有n个iid, 那我可不可以根据Pois的可加性把它拆成n个?
> 图二:我想到上下同时除以n, 把他们两个同时变成样本平均值, 可我没想到图三答案那样的解释, 这种解释真的是对的吗?
> 图四:这道题我做出来了, 但觉得很有启发性, 所以放进来了
> 图五:我当时卡在不知道为什么是logXn才能够在n趋向于无穷时趋向于正态分布, 想要用中心极限定理, 却不知道怎么用
> 图六:我对Gamma, Beta这种分布并不是很熟, 甚至不清楚一个使用他们的例子, 也不知道怎么story来讲
> 这次题目来源我也告诉你了, 你看要不要除了我的错误点之外, 再把它考的主要内容和思想写出来供我复习
> ```

---

## 图 1

![[stat110-sp11-limit-mvn-chisq-page-01.png]]

### 1｜图 1 · SP11 §1 第 2 题 (a)：Pois(n) 近似正态

> [!question] 题目
> **2. (a)** Explain why the $\operatorname{Pois}(n)$ distribution is approximately Normal if $n$ is a large positive integer (specifying what the parameters of the Normal are).
> 
> 仅题目（SP11 §1 第 2 题 (a)，官方 PDF p1；解答在 p5），无官方解答。截图顶部边缘残留 SP11 §1 第 1 题末尾文字（上半部裁切，对照官方 PDF p1 确认为 `"... the different forms of convergence; then briefly explain how the forms of convergence involved are different."`）。

#### 我犯的错

原话：“我对于这种当n趋向于无穷大的, 看他是不是正态分布都不知道怎么下手比较好, 中心极限定理说的是要有n个iid, 那我可不可以根据Pois的可加性把它拆成n个?”

> [!success] ✓ 你做对的
> **你的方向完全是对的。** 用 Poisson 可加性把 $\operatorname{Pois}(n)$ 拆成 $n$ 个 i.i.d. $\operatorname{Pois}(1)$ 之和，正是这道题的标准解法。原话里你是用疑问句把“按可加性拆成 $n$ 个”提出来的（原话未提是否继续计算参数，推测只是还没确认这一步合不合法）。

> [!wrong] 错在哪
> **推测真正卡住你的不是不会 CLT，而是两件没确认透的事：**
> 
> 1. **“同分布”就够用，不要求它“本来就是和”。** 推测你可能会顾虑 $\operatorname{Pois}(n)$ 表面上只是一个单独的随机变量，并不是真的拿 $n$ 个数加出来的，怕拆开不合法。但 CLT 是关于**分布（CDF 形状）**的结论：只要 $P_n\sim\operatorname{Pois}(n)$ 和 $U_1+\cdots+U_n$（其中 $U_i\stackrel{\text{i.i.d.}}{\sim}\operatorname{Pois}(1)$）同分布，两者的 CDF 就完全一样，标准化的极限分布当然也完全一样。
> 2. **只说“逐行拆成 $n$ 个 i.i.d.”本身并不足以直接套用本篇的经典 i.i.d. CLT。** 直接使用经典 i.i.d. CLT 的充分条件是：每块积木具有**固定共同分布**（不随 $n$ 变）、彼此独立，且 $0<\sigma^2<\infty$。（注意这只是经典 CLT 的充分条件——不能说分布随 $n$ 变就一定没有正态极限，例如每行 $n$ 个独立 $\mathcal N(0,1/n)$ 之和恒为 $\mathcal N(0,1)$；但没有固定共同分布时不能直接套经典 i.i.d. CLT，很容易踩进下面两个反例。）
> 
> **这个卡点的一般形式（推测）**：把 CLT 当成“题干先给我 $X_1,\dots,X_n$，我再求和”的被动定理；题目只给一个带参数 $n$ 的分布名时，就漏掉了主动做**“表示”**的第一步。

> [!danger] ✗ 例 1-1（反例：只满足“逐行 $n$ 个 i.i.d.”本身不足以套用经典 CLT）
> - **反例 A**：$\operatorname{Pois}(1)$ 对任意正整数 $n$ 都同分布于 $n$ 个 i.i.d. $\operatorname{Pois}(1/n)$ 之和。但每块方差是 $1/n$，总方差恒为 $n\cdot\frac1n=1$；和的分布永远只是 $\operatorname{Pois}(1)$（$P(X=0)=e^{-1}\approx0.368$），绝不是正态。
> - **反例 B**：固定 $\lambda>0$，对 $n\ge\lambda$，$\operatorname{Bin}(n,\lambda/n)$ 是 $n$ 个 i.i.d. $\operatorname{Bern}(\lambda/n)$ 之和。每块随 $n$ 变小，总方差 $\lambda(1-\lambda/n)\to\lambda$ 不增长；极限是 $\operatorname{Pois}(\lambda)$（泊松近似），不是正态。
> 
> 本题之所以能直接套用经典 i.i.d. CLT，是因为拆成的是 $n$ 个**固定共同分布**的独立 $\operatorname{Pois}(1)$，且单块方差满足 $0<\sigma^2=1<\infty$。

> [!signal] 看到这些信号就想到
> - 题干出现“参数含 $n$”“$n$ is large”“approximately Normal”“converges in distribution to $\mathcal N(0,1)$”：第一行先写“它同分布于哪 $n$ 个**固定分布**的 i.i.d. 之和？”。
> - 常见可加族直接反射：$\operatorname{Bin}$ 拆 $\operatorname{Bern}$，$\operatorname{Pois}(n)$ 拆 $\operatorname{Pois}(1)$，$\operatorname{Gamma}(n,\lambda)$ 拆 $\operatorname{Expo}(\lambda)$，$\chi^2_n$ 拆 $Z^2$，$\operatorname{NBin}(n,p)$ 拆 $\operatorname{Geom}(p)$。

#### 正确的思路和解法

**为什么会这么想。** 见到 $\operatorname{Pois}(n)$，先换上它的“泊松过程”身份证：$\operatorname{Pois}(n)$ 是速率 $1$ 的泊松过程在时间区间 $[0,n]$ 内的到达总数。

把 $[0,n]$ 切成 $n$ 段互不重叠的单位区间 $[0,1],(1,2],\dots,(n-1,n]$，每段里的到达数 $U_i$ 独立且都服从 $\operatorname{Pois}(1)$，总到达数自然就是 $U_1+\cdots+U_n$。这就是你提到的可加性背后的画面。

**方法一（CLT + 可加性表示，标准解法）。** 令 $U_1,\dots,U_n\stackrel{\text{i.i.d.}}{\sim}\operatorname{Pois}(1)$，并记 $P_n\sim\operatorname{Pois}(n)$。

由独立泊松分布的可加性（PGF 乘积为 $(e^{s-1})^n=e^{n(s-1)}$，或由上面的泊松过程切片 story），$P_n$ 与 $\sum_{i=1}^n U_i$ 同分布。每一块 $U_i$ 的分布固定不随 $n$ 变化，且均值和方差有限：

$$E(U_i)=1,\qquad \operatorname{Var}(U_i)=1.$$

由中心极限定理（讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]] §2.3），标准化后的随机变量依分布收敛到标准正态：

$$\frac{P_n-n}{\sqrt n}\xrightarrow{d}\mathcal N(0,1)\quad(n\to\infty).$$

因此当正整数 $n$ 很大时，$\operatorname{Pois}(n)$ 近似服从 $\mathcal N(n,n)$（均值为 $n$，方差为 $n$）。注意“近似正态”的严格意思正是上面的标准化依分布收敛，而不是 $P_n$ 本身收敛到某个固定分布。

**方法二（MGF 直接验证）。** 令 $W_n=\frac{P_n-n}{\sqrt n}$。由 $\operatorname{Pois}(n)$ 的 MGF $M_{P_n}(s)=\exp\big(n(e^s-1)\big)$，算对数 MGF：

$$\log M_{W_n}(t)=-t\sqrt n+n\left(e^{t/\sqrt n}-1\right)=n\left(\frac{t^2}{2n}+O(n^{-3/2})\right)=\frac{t^2}{2}+O(n^{-1/2})\to\frac{t^2}{2}.$$

极限 $e^{t^2/2}$ 正是 $\mathcal N(0,1)$ 的 MGF，由 MGF 连续性定理同样得出 $W_n\xrightarrow{d}\mathcal N(0,1)$。

**延伸：如果参数 $\lambda\to\infty$ 不是整数怎么办？** 注意不要把 $\operatorname{Pois}(\lambda)$ 拆成 $n$ 个 $\operatorname{Pois}(\lambda/n)$ 去套经典 i.i.d. CLT——那样每块分布随 $n$ 变化，与例 1-1 同病。稳妥的做法是拆成两个独立部分：

$$\operatorname{Pois}(\lambda)\stackrel{d}{=}\operatorname{Pois}(\lfloor\lambda\rfloor)+\operatorname{Pois}(\lambda-\lfloor\lambda\rfloor).$$

前一块按整数版 CLT 标准化后趋于 $\mathcal N(0,1)$；后一块均值和方差都小于 $1$，除以 $\sqrt\lambda$ 后依概率趋于 $0$，再用 Slutsky 定理即得同样结论。本题已限定 $n$ 为正整数，不需要这一步，了解即可。

关于这一整类“$n\to\infty$ 看是不是正态”的通用下手章法，我在文后单列了一节 [[#通用下手章法：见到 n → ∞ 近似正态怎么拆]]，和图 5、图 6 第 2(a) 题并在一起对照。

> [!verify]- 🔍 验算记录
> - `Fraction` 精确卷积验证：$n=1,2,10,100$ 时，$n$ 个独立 $\operatorname{Pois}(1)$ 之和去掉 $e^{-n}$ 后的 $0$–$8$ 次系数均为 $n^k/k!$，与 $\operatorname{Pois}(n)$ 逐项相等。
> - 标准化 CDF 与 $\Phi$ 在 $\{-2,-1,0,1,2\}$ 五点的最大绝对差（不作连续性修正）：$n=100$ 为 $0.026562$，$n=400$ 为 $0.013294$，$n=1600$ 为 $0.006649$（这三组中 $n$ 每增至 $4$ 倍，误差约减半）。
> - $t=0.5$ 时对数 MGF 依次为 $0.127110$、$0.126048$、$0.125522$，趋近 $t^2/2=0.125$。

#### 以后如何避免

1. 见到“$n$ 大时近似正态”，第一行强制写：“它同分布于哪 $n$ 个固定分布的 i.i.d. 之和？”
2. 写完拆法立刻检查两条前提：每块积木的分布**不随 $n$ 变**，且方差有限（$0<\sigma^2<\infty$）。
3. 算出单块均值 $\mu$、方差 $\sigma^2$，写出近似参数 $\mathcal N(n\mu,n\sigma^2)$，并补一句严谨表述 $\frac{S_n-n\mu}{\sigma\sqrt n}\xrightarrow{d}\mathcal N(0,1)$。

#### 练手题

**1.1**（基础迁移：Gamma 正态近似与对偶）客服热线的来电是速率 $\lambda=2$ 通/分钟的泊松过程，$T_n$ 为从开始到第 $n$ 通来电的等待时间（分钟）。
(a) 不写任何密度：$T_n$ 同分布于哪 $n$ 个固定分布的 i.i.d. 之和？据此说明 $n$ 大时 $T_n$ 近似哪个正态分布。
(b) 估计 $P(T_{100}>55)$。
(c) 把 (b) 的事件改写成“前 $55$ 分钟来电数”的泊松概率，用原题结论再估一次，核对两个答案是否吻合。

**1.2**（换一种问法：求标准化系数 $a_n,b_n$）某球员每次投篮命中率 $0.4$，各次独立。$X_n$ 为投进第 $n$ 个球之前累计的投失次数。
(a) 求 $a_n,b_n$ 使 $a_n(X_n-b_n)$ 依分布收敛到 $\mathcal N(0,1)$。
(b) 估计“投进第 $60$ 个球时总出手数不超过 $165$ 次”的概率。

**1.3**（排雷：分辨真假 CLT）指出下面两段推理各错在哪，再说明为什么“$\operatorname{Pois}(n)$ 拆成 $n$ 个 $\operatorname{Pois}(1)$”没有同样的问题。
① “$\operatorname{Pois}(1)$ 对任意 $n$ 都同分布于 $n$ 个 i.i.d. $\operatorname{Pois}(1/n)$ 之和，所以由 CLT，$\operatorname{Pois}(1)$ 近似正态。”
② “$\operatorname{Bin}(n,3/n)$ 是 $n$ 个 i.i.d. $\operatorname{Bern}(3/n)$ 之和，所以 $n$ 大时近似正态。”

> [!success]- 提示与答案
> **提示**：1.1 相邻来电间隔 i.i.d. $\operatorname{Expo}(2)$；(c) $T_{100}>55$ 等价于前 $55$ 分钟来电不足 $100$ 通。1.2 每进一球前的投失数是 $\operatorname{Geom}(0.4)$，均值 $q/p$、方差 $q/p^2$。1.3 分别看总方差随 $n$ 怎么变。
> 
> **1.1**
> - (a) $T_n$ 是 $n$ 段相邻来电间隔之和，每段 i.i.d. $\operatorname{Expo}(2)$（分布固定不随 $n$ 变），均值 $1/2$、方差 $1/4$。故 $T_n\sim\operatorname{Gamma}(n,2)$，由 CLT 得 $\dfrac{T_n-n/2}{\sqrt n/2}\xrightarrow{d}\mathcal N(0,1)$，即 $T_n\approx\mathcal N(n/2,n/4)$。
> - (b) $T_{100}\approx\mathcal N(50,25)$，标准差 $5$，故 $P(T_{100}>55)\approx 1-\Phi\big(\frac{55-50}{5}\big)=1-\Phi(1)\approx 0.1587$。
> - (c) 前 $55$ 分钟来电数 $N\sim\operatorname{Pois}(110)$，事件等价于 $N\le 99$（精确值 $0.1583$）。用 $\operatorname{Pois}(110)\approx\mathcal N(110,110)$，带连续性修正得 $\Phi\big((99.5-110)/\sqrt{110}\big)=\Phi(-1.001)\approx 0.158$，与 (b) 吻合（不修正为 $\Phi(-1.049)\approx 0.147$）。
> - *验算*：$1-\Phi(1)=0.158655$；精确泊松求和 $P(\operatorname{Pois}(110)\le 99)=0.158279$。
> 
> **1.2**
> - (a) $X_n\sim\operatorname{NBin}(n,0.4)$，同分布于 $n$ 个 i.i.d. $\operatorname{Geom}(0.4)$ 之和。每块均值 $0.6/0.4=1.5$、方差 $0.6/0.16=3.75$，故取 $b_n=1.5n$，$a_n=\dfrac{1}{\sqrt{3.75n}}$。
> - (b) $X_{60}$ 均值 $90$、方差 $225$、标准差 $15$。总出手 $\le 165$ 即失误数 $X_{60}\le 105$，概率 $\approx\Phi\big(\frac{105-90}{15}\big)=\Phi(1)\approx 0.841$；带连续性修正为 $\Phi(15.5/15)\approx 0.849$。
> - *验算*：精确值 $P(X_{60}\le 105)=P(\operatorname{Bin}(165,0.4)\ge 60)=0.84928$。
> 
> **1.3**
> - ① 错在每块 $\operatorname{Pois}(1/n)$ 随 $n$ 变，总方差恒为 $1$，和永远是 $\operatorname{Pois}(1)$（例如 $X-1$ 取不到小于 $-1$ 的值，而 $P(Z<-1)\approx 0.159$）。
> - ② 错在每块 $\operatorname{Bern}(3/n)$ 随 $n$ 变，总方差趋于 $3$ 不发散，极限是 $\operatorname{Pois}(3)$ 而非正态。
> - $\operatorname{Pois}(n)\stackrel{d}{=}\sum_{i=1}^n U_i$（$U_i\stackrel{\text{i.i.d.}}{\sim}\operatorname{Pois}(1)$）可直接套用经典 i.i.d. CLT，是因为满足**固定共同分布、独立、$0<\sigma^2<\infty$** 三条充分条件。记住：**逐行 i.i.d. 本身不足以直接套经典 CLT**（每块分布随 $n$ 变时未必一定无正态极限，如每行 $n$ 个独立 $\mathcal N(0,1/n)$ 之和恒为 $\mathcal N(0,1)$，但必须另作分析，不能直接搬经典 CLT）。

> [!remember] 一句话记住
> 直接套用经典 i.i.d. CLT 的充分条件是“同分布于 $n$ 个**固定共同分布**、独立且 $0<\sigma^2<\infty$ 的积木之和”——$\operatorname{Pois}(n)\stackrel{d}{=}\sum_{i=1}^n U_i$（$U_i\sim\operatorname{Pois}(1)$）完全满足，标准化后趋于 $\mathcal N(0,1)$，未标准化的和近似 $\mathcal N(n,n)$。

---

## 图 2 与图 3

![[stat110-sp11-limit-mvn-chisq-page-02.png]]

![[stat110-sp11-limit-mvn-chisq-page-03.png]]

### 2｜图 2、图 3 · SP11 §1 第 4 题：样本和之比以概率 1 收敛到 2/3

> [!question] 题目
> **4.** Let $X_1, X_2, \dots$ be i.i.d. positive random variables with mean $2$. Let $Y_1, Y_2, \dots$ be i.i.d. positive random variables with mean $3$. Show that
> 
> $$\frac{X_1 + X_2 + \cdots + X_n}{Y_1 + Y_2 + \cdots + Y_n} \to \frac{2}{3}$$
> 
> with probability $1$. Does it matter whether the $X_i$ are independent of the $Y_j$?
> 
> 图 2 为完整题目（SP11 §1 第 4 题，官方 PDF p1）；图 3 为官方解答（官方 PDF p7；顶部残留图 2 末行像素，底部末行下半部被裁切，对照官方 PDF p7 确认为 `"as n → ∞. It was not necessary to assume that the X_i are independent of the Y_j because of the pointwise with probability 1 convergence."`）。

#### 我犯的错

原话：“我想到上下同时除以n, 把他们两个同时变成样本平均值, 可我没想到图三答案那样的解释, 这种解释真的是对的吗?”

> [!success] ✓ 你做对的
> **上下同时除以 $n$、把分子分母都化成样本均值**，这一步是你想到的，和官方解答的变形完全一致。

> [!verify] 🔍 官方解答核对
> 图 3 官方解答中**可见部分的推理完全正确**。截图底部末行下半部被裁切（对照官方 PDF p7 确认为 `"as n → ∞. It was not necessary to assume that the X_i are independent of the Y_j because of the pointwise with probability 1 convergence."`）；下文对独立性问题的完整回答由编者按数学推导补全。

> [!wrong] 错在哪
> **先正面回答你的疑问：图 3 那种解释完全是对的，一点毛病都没有。**
> 
> 原话里你只说没想到图 3 答案的解释，并询问这种解释是不是真的对。可以对照 [[Stat 110 条件方差、不等式与估计量错题反思#2｜图 2 · SP10 §2 第 3 题：样本均值落在 μ ± 2σ 内|上次 SP10 图 2]]：那次你说 LLN/CLT “只描述了肯定会趋近, 却没有速度”，缺的是有限 $n$ 的速度与尾界；而这次**推测**缺的是“以概率 $1$ 趋近”的精确事件定义，也**推测**两次同源——记住了定理的口号，没落到它的精确陈述上：
> 
> - “$\bar X_n\to 2$ 以概率 $1$”的字面定义是：样本空间里那些让实数列 $\bar X_n(\omega)$ 收敛到 $2$ 的样本点构成一个事件 $A=\{\omega:\lim_{n\to\infty}\bar X_n(\omega)=2\}$，且 $P(A)=1$。
> - 推测你对这种解释拿不准，是因为平时把两条概率陈述拼在一起常要问“独不独立”（比如 $P(A\cap B)=P(A)P(B)$），而题干恰好没说 $X$ 和 $Y$ 独立。但这里根本用不到乘法公式，只用到**并集上界**！
> 
> **这个卡点的一般形式（推测）**：会做代数变形，但不清楚“为什么能对两个随机极限一起做四则运算”，于是写不出理由，也验不了别人的证明。

> [!danger] ✗ 例 2-1（反例：两处不能乱搬的边界）
> - **反例 A（依分布收敛不能这样拆开逐个 $\omega$ 算）**：设 $Z\sim\mathcal N(0,1)$，取 $X_n=Z$、$Y_n=-Z$。$X_n$ 和 $Y_n$ 各自都依分布收敛到 $\mathcal N(0,1)$，但 $X_n+Y_n\equiv 0$，绝不收敛到 $\mathcal N(0,2)$。原因：依分布收敛只管各自的 CDF 形状，不管联合关系，不能固定 $\omega$ 做四则运算。
> - **反例 B（不能把“和之比”误写成“单项比值的平均”）**：设 $X_i$ 等概率取 $1$ 或 $3$（均值 $2$），$Y_i=X_i+1$（均值 $3$）。原题比值几乎必然趋于 $\frac{E(X)}{E(Y)}=\frac23$；如果误算成 $E(X/Y)=\frac12(\frac12+\frac34)=\frac58\ne\frac23$，答案就错了。

> [!signal] 看到这些信号就想到
> - 出现“with probability 1 / almost surely”，且目标量能变形为若干样本均值的连续函数（和、差、积、商）：
>   1. 写出每个样本均值对应的概率 $1$ 事件 $A,B,\dots$（各用一次 SLLN）；
>   2. 用并集上界得交集概率仍为 $1$（**不需跨列独立**）；
>   3. 在交集里**固定一个 $\omega$**，当普通实数列套微积分极限法则（商法则必查分母极限 $\ne 0$）。

#### 正确的思路和解法

**为什么“$P(A)=1,P(B)=1\implies P(A\cap B)=1$”不需要独立？** 用德摩根律和并集上界（Boole 不等式）一行就能看清：

$$P\big((A\cap B)^c\big)=P(A^c\cup B^c)\le P(A^c)+P(B^c)=0+0=0.$$

因此 $P(A\cap B)=1-0=1$。你可以这样记直觉画面：如果两件事各自的“例外坏集合”面积都是 $0$，不管这两块坏集合有没有重叠，把它们并起来总面积最多也是 $0+0=0$。这里全程只用并集上界，根本不需要假设 $X$ 与 $Y$ 独立（事实上任意两个概率为 $1$ 的事件自动满足 $P(A\cap B)=1=P(A)P(B)$，即自动独立——但这正是并集上界推出的结论，注意“有没有重叠”和“独不独立”不是同一概念）。

**完整证明（含图 3 截断收尾的推导补全，不声称恢复截断原句）。**

1. **变形与有定义**：因为每个 $Y_j$ 是正随机变量（即便按几乎必然正理解，由可数并集上界，所有 $Y_j>0$ 的共同事件 $C=\bigcap_{j=1}^\infty\{Y_j>0\}$ 仍是满概率事件 $P(C)=1$），在共同满概率事件 $C$ 上对每个 $n$ 分母严格大于 $0$，比值有定义。上下同除以 $n$：
   $$\frac{X_1+\cdots+X_n}{Y_1+\cdots+Y_n}=\frac{\bar X_n}{\bar Y_n}.$$
2. **各自套用 SLLN（用到列内 i.i.d. 与可积）**：$X_1,X_2,\dots$ 是正的 i.i.d. 序列且 $E(\lvert X_1\rvert)=E(X_1)=2<\infty$，由强大数定律（讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布#3. 强大数定律（SLLN）与“打字机序列”本质反例|Ch 10 讲义 §2.2]]），事件 $A=\{\omega:\lim_{n\to\infty}\bar X_n(\omega)=2\}$ 满足 $P(A)=1$。同理对 $Y_1,Y_2,\dots$，事件 $B=\{\omega:\lim_{n\to\infty}\bar Y_n(\omega)=3\}$ 满足 $P(B)=1$。
3. **满概率事件取交（无需任何独立性假设）**：把 $A,B,C$ 并入取交，由并集上界得 $P(A\cap B\cap C)=1$。
4. **固定 $\omega$ 套普通数列极限（用到分母极限非零）**：任取一个 $\omega\in A\cap B\cap C$。一旦 $\omega$ 固定，随机性就彻底消失了——$\{\bar X_n(\omega)\}$ 和 $\{\bar Y_n(\omega)\}$ 只是微积分里两条普通的确定实数列，分别趋于 $2$ 和 $3$。因为分母极限 $3\ne 0$，由普通数列极限的商法则：
   $$\lim_{n\to\infty}\frac{\bar X_n(\omega)}{\bar Y_n(\omega)}=\frac{2}{3}.$$
   于是满概率事件 $A\cap B\cap C$ 包含在目标收敛事件中，故目标事件概率为 $1$。
5. **独立性回答（图中未显示，按推导补全）**：**不需要**假设 $X_i$ 与 $Y_j$ 独立。把上面三步的前提分开看就很清楚：① **列内 i.i.d. 与可积**只用于各自套用本题引用的 SLLN（仅依赖各自边缘分布）；② **满概率事件取交**只用到并集上界，无需任何独立性假设；③ **分母极限非零**只用于固定 $\omega$ 后的商法则。

**用一个极端例子和另一种写法交叉确认。** 设 $Y_j=1.5X_j$（完全正相关），两列各自都是 i.i.d.，均值分别是 $2$ 和 $3$；此时对每一个 $n$，比值恒等于 $\frac23$，结论显然成立。

也可以直接控误差：$\frac{\bar X_n}{\bar Y_n}-\frac23=\frac{3(\bar X_n-2)-2(\bar Y_n-3)}{3\bar Y_n}$。在 $A\cap B\cap C$ 上固定 $\omega$，当 $n$ 足够大时 $\bar Y_n(\omega)>\frac32$，分子趋于 $0$，所以比值趋于 $\frac23$。注意：**不要**擅自假设配对序列 $(X_1,Y_1),(X_2,Y_2),\dots$ 也是 i.i.d.——题目没给两列的联合结构（比如 $Y_1$ 完全可以依赖 $X_2$）。

**和其他收敛方式怎么区分？** 只有在**几乎必然收敛**下才能“取交集、固定 $\omega$ 套微积分”。如果题目只给**依分布收敛**，一般不能直接相加或相除；只有当其中一个依分布收敛、另一个依概率收敛到**常数**时，才用 Slutsky 定理（比如图 6 里 $t_n=Z/\sqrt{V_n/n}$ 趋于 $\mathcal N(0,1)$）；若已知联合收敛，则用连续映射定理。

这也呼应图 1 顶部残行里提到的“不同收敛方式的区别”。更系统的判定模板见文后 [[#专题：概率 1 的证明怎么写、怎么验]]。

> [!verify]- 🔍 验算记录
> - 四点概率空间（各点权重取 $0$–$3$，排除全零）穷举 $2145$ 组均为满概率的事件对，交集全部为满概率。
> - 跨列强相关算例：$X_i$ 等概率取 $1$ 或 $3$、$Y_i=X_i+1$，同日同时取最小值的概率为 $\frac12\ne\frac14$；精确枚举至 $n=1000$ 核对比值均方误差 $\le 1/(36n)$（$n=1000$ 时为 $0.0000123580$）；NumPy（独立种子 110）百万项比值 $0.666701$。
> - 若删掉**序列内部**独立（令所有 $X_i\equiv U\in\{1,3\}$、$Y_i\equiv 3$），商恒为 $1/3$ 或 $1$，不收敛到 $2/3$——这说明去掉列内独立后**不再保证**结论成立（但列内相关不等于必不收敛：例如取公平 $U\in\{1,3\}$，令 $X$ 奇数项为 $U$、偶数项为 $4-U$，$Y_j\equiv 3$，列内虽依赖却仍几乎必然收敛到 $2/3$）。

#### 以后如何避免

1. 见到 a.s. 收敛证明，把收敛写成明确的**事件** $A=\{\omega:\dots\}$，不要只写一句模糊的“趋近”。
2. 把三步前提严格分开核对：① **列内 i.i.d. 与可积**用于本题引用的 SLLN；② **满概率事件取交**只靠并集上界，无需任何独立性假设；③ **分母正且极限非 $0$** 用于商法则。
3. 固定 $\omega$ 用商法则前，必查两件事：在共同满概率事件上有限 $n$ 的分母是否不为 $0$（本题靠 positive 保证），以及分母极限是否不为 $0$（本题是 $3\ne 0$）。
4. 牢记“固定 $\omega$ 套数列法则”是 a.s. 收敛的专属待遇，切勿搬到依分布收敛上。

#### 练手题

**2.1**（基础迁移：分子平方由分母原变量决定）公交车相邻两班的间隔 $U_1,U_2,\dots$ i.i.d. $\operatorname{Expo}(1)$。令

$$R_n=\frac{U_1^2+\cdots+U_n^2}{U_1+\cdots+U_n}.$$

(a) 证明 $R_n$ 以概率 $1$ 收敛到某个常数 $c$，并求 $c$。
(b) 分子里的 $U_j^2$ 由分母里的 $U_j$ 直接决定（二者相关系数为 $2/\sqrt 5$，强依赖），这会不会让证明失效？
(c) 有同学说极限应是 $E(U_j^2/U_j)=E(U_j)=1$，错在哪？

**2.2**（换一个连续函数：样本方差的 a.s. 收敛）反复掷一颗公平骰子，得 $X_1,X_2,\dots$。证明样本方差 $S_n^2=\frac{1}{n-1}\sum_{i=1}^n(X_i-\bar X_n)^2$ 以概率 $1$ 收敛，并求极限。要求写明用了哪两个概率 $1$ 事件。

**2.3**（排雷判断：哪一步合法、哪一步不合法）判断对错并给出理由或反例。
(a) 若 $A_1,A_2,\dots$ 是可数多个概率为 $1$ 的事件，则它们的交概率为 $1$。
(b) 若 $X_n$ 依分布收敛到 $\mathcal N(0,1)$，$Y_n$ 也依分布收敛到 $\mathcal N(0,1)$，则 $X_n+Y_n$ 依分布收敛到 $\mathcal N(0,2)$。
(c) 把原题的 $Y_j$ 换成 i.i.d. $\mathcal N(0,1)$（均值 $0$），$X_i$ 不变。则“上下同除以 $n$，分子 $\to 2$、分母 $\to 0$，所以比值以概率 $1$ 趋于 $+\infty$”。
(d) 若 $\bar X_n\to 2$ a.s.、$\bar Y_n\to 3$ a.s.，则不论两列是否独立，$\bar X_n\bar Y_n\to 6$ a.s.。

> [!success]- 提示与答案
> **提示**：2.1 上下同除以 $n$，对 $U_j^2$ 和 $U_j$ 各用一次 SLLN，$E(U^2)=\operatorname{Var}(U)+(EU)^2$。2.2 改写为 $\frac1n\sum X_i^2-\bar X_n^2$ 再乘 $\frac{n}{n-1}$。2.3 (a) 可数并集上界；(b) 试 $Y_n=-X_n$；(c) 检查商法则前提与分母正负号。
> 
> **2.1**
> - (a) $U_j^2$ i.i.d. 且 $E(U_j^2)=1+1=2<\infty$；$U_j$ i.i.d. 且均值 $1$。令 $A=\{\frac1n\sum U_j^2\to 2\}$、$B=\{\frac1n\sum U_j\to 1\}$，由 SLLN 得 $P(A)=P(B)=1$。由并集上界 $P((A\cap B)^c)\le P(A^c)+P(B^c)=0$，故 $P(A\cap B)=1$。在 $A\cap B$ 中固定 $\omega$，分母极限 $1\ne 0$，由商法则 $R_n(\omega)\to 2$，所以 $c=2$。
> - (b) 不会。SLLN 只要求每个序列内部 i.i.d. 且均值有限；并集上界不要求 $A,B$ 独立。
> - (c) SLLN 是对分子、分母分别取平均，极限是 $E(U^2)/E(U)=2$，不是每项比值的平均 $E(U^2/U)=1$。（直觉上，$R_n$ 是按时间长度加权的平均间隔，正是“等车悖论”里随机时刻到站撞上的间隔均值 $2$。）
> - *验算*：独立种子 110，$10^6$ 项模拟 $R_n=1.9991$。
> 
> **2.2**
> - 令 $A=\{\frac1n\sum X_i^2\to E(X^2)=\frac{91}{6}\}$，$B=\{\bar X_n\to\frac72\}$。因 $X_i^2$ 与 $X_i$ 各自 i.i.d. 且均值有限，SLLN 给 $P(A)=P(B)=1$，并集上界得 $P(A\cap B)=1$。
> - 在 $A\cap B$ 上固定 $\omega$：$\frac1n\sum X_i^2(\omega)-\bar X_n(\omega)^2\to\frac{91}{6}-\frac{49}{4}=\frac{35}{12}$，再乘确定数列 $\frac{n}{n-1}\to 1$，得 $S_n^2(\omega)\to\frac{35}{12}\approx 2.917$。即 $S_n^2\to\sigma^2$ a.s.。
> - *验算*：独立种子 110，$10^6$ 次模拟 $S_n^2=2.9148$（理论 $2.9167$）。
> 
> **2.3**
> - (a) **对**。$P(\bigcup_{i=1}^\infty A_i^c)\le\sum_{i=1}^\infty P(A_i^c)=0$。（不可数个就不成立：如 $U\sim\operatorname{Unif}(0,1)$，$A_t=\{U\ne t\}$ 各自概率 $1$，对所有 $t\in(0,1)$ 取交为空集。）
> - (b) **错**。取 $X_n=Z$、$Y_n=-Z$，和恒为 $0$；取 $Y_n=X_n=Z$，和是 $\mathcal N(0,4)$。
> - (c) **错**。分母极限为 $0$，商法则不适用。对每个 $n$，连续分布 $\sum_{j=1}^n Y_j\sim\mathcal N(0,n)$ 取 $0$ 的概率为 $0$、取负值的概率为 $\frac12$（而分子恒正），因此对每个 $n$ 都有 $P(\text{比值}<0)=\frac12$——这已经足以直接反驳“以概率 $1$ 趋于 $+\infty$”（若以概率 $1$ 趋于 $+\infty$，比值为负的概率必趋于 $0$）。（延伸：在满概率交集上虽有绝对值 $\bar X_n/\lvert\bar Y_n\rvert\to\infty$ a.s.，但由对称随机游走常返性可知 $\sum Y_j$ 会反复变号，属超纲延伸，故比值既不趋于 $+\infty$ 也不趋于 $-\infty$。）*独立种子 110（$X_i\in\{1,3\}$ 等概率、$Y_j\sim\mathcal N(0,1)$）模拟一条路径在 $n=10^2,10^4,10^6$ 时比值为 $-19.4,-305.7,-2323.7$。*
> - (d) **对**。取两个概率 $1$ 事件的交，固定 $\omega$ 用普通数列乘积法则。

> [!remember] 一句话记住
> 两个概率 $1$ 事件的交仍是概率 $1$ 只靠并集上界，不需要独立；在交集里固定一个 $\omega$，随机变量序列立刻退化成微积分里的普通数列。

---

## 图 4

![[stat110-sp11-limit-mvn-chisq-page-04.png]]

### 3｜图 4 · SP11 §2 第 4 题：正态样本中样本均值与样本方差独立

> [!question] 题目
> **4.** Let $X_1, \dots, X_n$ be i.i.d. $\mathcal N(\mu, \sigma^2)$, with $n \ge 2$. Let $\bar X_n$ be the sample mean, and let $S_n^2 = \frac{1}{n-1}\sum_{j=1}^n (X_j - \bar X_n)^2$ (this is called the *sample variance*, and is an unbiased estimator for $\sigma^2$). Show that $\bar X_n$ and $S_n^2$ are independent by applying MVN ideas and results to the vector $(\bar X_n, X_1 - \bar X_n, \dots, X_n - \bar X_n)$.
> 
> 出自 SP11 §2（Multivariate Normal）第 4 题（题目页 p2，解答页 p9）；因 SP11 每个小节各自从 1 编号，题号与图 2（§1 第 4 题）同为 `4.`。截图中官方解答在 Adam's Law 等式处底部截断，后续收尾未拍入，正文由编者按推导补全。

#### 我犯的错

原话：“这道题我做出来了, 但觉得很有启发性, 所以放进来了”。**未出错，供参考**（具体用了哪条算协方差的路线原话未提，标 `[待确认]`）。

> [!success] ✓ 你做对的
> 这道题你做出来了，而且敏锐地看出它很有启发性。

> [!verify] 🔍 官方解答核对
> 截图可见部分的思路完全正确，但有两处印刷笔误和一处跳步，读的时候别被带偏：
> - 第一句向量 `(\bar X_n, X_1-\bar X_n, \dots, X_n-\bar X_n)` 漏印了开头的左括号 `(`；
> - Adam's Law 一行右侧印成了 $E(\bar X_n(E(X_j-\bar X_n)\mid\bar X_n))$，括号错位，正确写法是 $E\big[\bar X_n\,E(X_j-\bar X_n\mid\bar X_n)\big]$；
> - 首行 $\operatorname{Cov}(\bar X_n, X_j-\bar X_n)=E\big[\bar X_n(X_j-\bar X_n)\big]$ 成立，是因为 $E(X_j-\bar X_n)=\mu-\mu=0$，把减去的均值乘积项消掉了。
> - Adam's Law 之后的步骤在截图底部被截断，下文标明“按推导补全”。

> [!wrong] 错在哪
> 此题你自述做出，以下仅列出同类 MVN 独立性证明中的一般易错点（与下方反例对应，不代表你在本题犯过这些错）：
> 1. 漏掉先验证**联合正态**（只看边缘正态与协方差为 $0$ 推不出独立）；
> 2. 算出两两协方差为 $0$ 后只说“两两独立”，漏掉强调 $\bar X_n$ 与**整块**残差向量 $\mathbf R$ 独立，从而才能推出与函数 $S_n^2$ 独立。

> [!danger] ✗ 例 3-1（反例：抽掉“联合”或抽掉“正态”，独立性立刻崩掉）
> - **抽掉“联合正态”**：取 $X\sim\mathcal N(0,1)$，另取与 $X$ 独立、等概率取 $\pm 1$ 的符号变量 $S$，令 $Y=SX$。容易看出 $Y$ 也服从 $\mathcal N(0,1)$，$\operatorname{Cov}(X,Y)=E(S)E(X^2)=0$，但 $\lvert Y\rvert=\lvert X\rvert$ 显然不独立；同时 $X+Y$ 有 $\frac12$ 的概率恰为 $0$（非正态），所以 $(X,Y)$ 不是联合正态（详见 [[Stat110-02-Ch7-联合分布与多元正态]]）。
> - **抽掉“样本本身正态”**：取 $n=2$、$X_1,X_2\stackrel{\text{i.i.d.}}{\sim}\operatorname{Bern}(1/2)$。由 $0\leftrightarrow 1$ 对称性，容易算出 $\operatorname{Cov}(\bar X,S^2)=0$；但只要 $\bar X=0$，必然 $X_1=X_2=0$ 从而 $S^2=0$！精确算得 $P(\bar X=0,S^2=0)=\frac14$，而 $P(\bar X=0)P(S^2=0)=\frac14\cdot\frac12=\frac18\ne\frac14$，两者根本不独立。

> [!signal] 看到这些信号就想到
> - 题干给 i.i.d. 正态样本，要证明两个统计量（如 $\bar X$ 与 $S^2$、极差、两点之差）独立：把统计量分别写成**同一个**联合正态向量中两个线性块的函数（注意 $S^2$ 和极差本身通常不是正态、不能直接放入 MVN，要放入的是生成它们的线性块），证明跨块两两协方差为 $0$，推出整块独立，再由“独立向量的函数仍独立”收尾。

#### 正确的思路和解法

**完整解答（含截断后推导补全）。**

1. **为什么整个向量是 MVN？** 令 $\mathbf Y=(\bar X_n,\,X_1-\bar X_n,\dots,X_n-\bar X_n)$。它的任意线性组合 $c_0\bar X_n+\sum_{j=1}^n c_j(X_j-\bar X_n)$ 整理后仍是独立正态 $X_1,\dots,X_n$ 的线性组合，从而服从一元正态。按定义，$\mathbf Y$ 是多元正态向量。
   - **启发 1（为什么不用密度定义 MVN）**：注意残差之和恒为 $0$（$\sum_{j=1}^n(X_j-\bar X_n)\equiv 0$），所以 $\mathbf Y$ 落在 $n$ 维超平面上，协方差矩阵奇异、**不存在 $(n+1)$ 维联合密度**。Stat 110 用“任意线性组合是正态”定义 MVN，正是为了无缝兼容这种退化向量。
2. **证明 $\operatorname{Cov}(\bar X_n,X_j-\bar X_n)=0$（两条路对照）**：
   - **路线 A（官方解答：Adam's Law + 对称性，截断后按推导补全）**：因为 $E(X_j-\bar X_n)=0$，
     $$\operatorname{Cov}(\bar X_n,X_j-\bar X_n)=E\big[\bar X_n(X_j-\bar X_n)\big]=E\Big[E\big(\bar X_n(X_j-\bar X_n)\mid\bar X_n\big)\Big]=E\Big[\bar X_n\,E(X_j-\bar X_n\mid\bar X_n)\Big].$$
     *(以下图中未显示，按推导补全)*：由于 $X_1,\dots,X_n$ i.i.d.，给定 $\bar X_n$ 后它们完全对称，故 $E(X_1\mid\bar X_n)=\cdots=E(X_n\mid\bar X_n)$。把 $n$ 项加起来：
     $$\sum_{j=1}^n E(X_j\mid\bar X_n)=E\left(\sum_{j=1}^n X_j\,\Big|\,\bar X_n\right)=E(n\bar X_n\mid\bar X_n)=n\bar X_n,$$
     于是每个 $E(X_j\mid\bar X_n)=\bar X_n$，即 $E(X_j-\bar X_n\mid\bar X_n)=0$，代回得 $\operatorname{Cov}(\bar X_n,X_j-\bar X_n)=0$。
   - **路线 B（双线性直接展开，见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]] §2.4）**：
     $$\operatorname{Cov}(\bar X_n,X_j-\bar X_n)=\operatorname{Cov}(\bar X_n,X_j)-\operatorname{Var}(\bar X_n)=\frac1n\operatorname{Var}(X_j)-\frac{\sigma^2}{n}=\frac{\sigma^2}{n}-\frac{\sigma^2}{n}=0.$$
   - **两条路各自适合的场合**：系数明确、简单线性组合时，路线 B 两行出答案最稳；遇到可交换样本、不想展开，或者要迁移结论“$E(X_j\mid\bar X_n)=\bar X_n$”（这条对**任何**有限均值 i.i.d. 都成立，不限于正态，见 [[Stat110-04-Ch9-条件期望与Adam-Eve法则#2. 不跳步完整证明：条件期望的六大核心性质|Ch 9 讲义]]）时，路线 A 更有威力。
3. **整块独立与函数独立（图中未显示，按推导补全）**：
   - **启发 2（必须强调“整块独立”，不能只说两两独立）**：在联合正态向量 $\mathbf Y=(\bar X_n,\mathbf R)$ 中，$\bar X_n$ 与残差向量 $\mathbf R=(X_1-\bar X_n,\dots,X_n-\bar X_n)$ 的每一个分量都不相关，意味着跨块协方差矩阵为零（联合 MGF 分解成两块之积）。由 MVN 分块定理（见 [[Stat110-02-Ch7-联合分布与多元正态#2. MVN 三大核心性质与零跳步证明|Ch 7 讲义]]），$\bar X_n$ 与**整个残差向量 $\mathbf R$** 相互独立！仅凭“$\bar X_n$ 与每个 $X_j-\bar X_n$ 两两独立”一般推不出它与全体残差的函数独立。
   - **启发 3（独立向量的函数仍独立）**：$S_n^2=\frac{1}{n-1}\sum_{j=1}^n(X_j-\bar X_n)^2$ 只是 $\mathbf R$ 的确定性函数，因此 $\bar X_n$ 与 $S_n^2$ 相互独立。（若允许退化情形 $\sigma=0$，二者都是常数，显然独立。）

**启发 4（第三条路：正交变换几何视角，直接连上图 6）。** 当 $\sigma>0$（$n\ge 2$）时，把 $(X_1,\dots,X_n)$ 看作 $\mathbb R^n$ 里旋转对称的高斯云，取一个首行为 $\frac{1}{\sqrt n}\mathbf 1^\top$ 的正交矩阵作用于 $(X-\mu\mathbf 1)/\sigma$，得到 $n$ 个新的独立标准正态：第 $1$ 坐标决定 $\bar X_n$，后 $n-1$ 个坐标的平方和恰是 $\frac{(n-1)S_n^2}{\sigma^2}$！这不仅一口气证明了 $\bar X_n$ 与 $S_n^2$ 独立，还顺手证出了 $\frac{(n-1)S_n^2}{\sigma^2}\sim\chi^2_{n-1}$——正是图 6 中卡方与 $t$ 分布的统计源头。

> [!verify]- 🔍 验算记录
> - `Fraction` 对 $n=2$ 至 $12$ 验证均值向量 $u=\mathbf 1/n$ 与残差投影阵 $P=I-\mathbf 1u^\top$ 满足 $u^\top P=0$、$PP^\top=P$、$\operatorname{tr}(P)=n-1$，并用 Helmert 对比验证正交分解。
> - 穷举 $n=2$ 至 $8$ 全部 $508$ 个二元样本按均值分组，首残差组内和恒为 $0$，验证交换性步骤。
> - $n=2$ 公平 Bernoulli 四种结果精确枚举：$\operatorname{Cov}(\bar X,S^2)=0$，而 $P(\bar X=0,S^2=0)=\frac14\ne\frac18$。

#### 以后如何避免

1. 要证两个正态统计量独立，第一步先把它们写成**同一个** MVN 向量里两块的函数。
2. 证完跨块协方差为 $0$ 后，明确写出“因**联合**正态，故第一块与**整块**第二向量独立”，避免只停在两两独立。
3. 遇到非正态的 **i.i.d. 且有限二阶矩**样本，记住 $\operatorname{Cov}(\bar X,X_j-\bar X)=0$ 依然成立，但独立性第一步就断了（没有联合正态）；若二阶矩不存在（如 Cauchy 样本），连协方差本身都无定义。

#### 练手题

**3.1**（基础迁移：同一套路换统计量）$X_1,\dots,X_n$ i.i.d. $\mathcal N(\mu,\sigma^2)$，$n\ge 2$。
(a) 证明 $\bar X_n$ 与 $X_1-X_2$ 独立。
(b) 证明 $\bar X_n$ 与样本极差 $R=\max_i X_i-\min_i X_i$ 独立。
要求：不求任何统计量的分布。

**3.2**（主动设计不相关块：方差不等时）$X\sim\mathcal N(0,1)$ 与 $Y\sim\mathcal N(0,4)$ 独立。
(a) $X+Y$ 与 $X-Y$ 独立吗？
(b) 求常数 $c$ 使 $X+Y$ 与 $X-cY$ 独立。
(c) 你的论证里哪一步用到了“联合正态”？

**3.3**（排雷：去掉正态性，证明在哪一步断掉）掷两颗公平骰子得 $X_1,X_2$，$\bar X=(X_1+X_2)/2$，$S^2=(X_1-X_2)^2/2$（即 $n=2$ 的样本方差）。
(a) 求 $\operatorname{Cov}(\bar X,X_1-\bar X)$。
(b) 不展开计算，说明 $\operatorname{Cov}(\bar X,S^2)=0$。
(c) $\bar X$ 与 $S^2$ 独立吗？
(d) 对照原题的证明，指出它在哪一步对骰子不成立。

> [!success]- 提示与答案
> **提示**：3.1 (a) 看 $(\bar X_n,X_1-X_2)$ 的分布；(b) 把 $R$ 写成残差 $X_j-\bar X_n$ 的函数。3.2 算 $\operatorname{Cov}(X+Y,X-cY)$。3.3 (b) 把每个点数 $x$ 换成 $7-x$，看联合分布变不变；(c) 看 $\bar X=1$ 时 $S^2$ 能取什么值。
> 
> **3.1**
> - (a) $(\bar X_n,X_1-X_2)$ 的任意线性组合都是独立正态 $X_1,\dots,X_n$ 的线性组合，故为二元正态。$\operatorname{Cov}(\bar X_n,X_1-X_2)=\frac{\sigma^2}{n}-\frac{\sigma^2}{n}=0$，联合正态且不相关，故独立。
> - (b) 注意 $R=\max_j(X_j-\bar X_n)-\min_j(X_j-\bar X_n)$，它是整个残差向量 $\mathbf R$ 的函数。原题已证 $\bar X_n$ 与整块 $\mathbf R$ 独立，故与它的任何函数（包括 $R$、$S_n^2$、$X_1-X_2$）独立。（直觉：整体平移数据，$R$ 不变而 $\bar X$ 平移，位置与形状解耦——但这只是直觉，严格独立靠正态。）
> - *验算*：独立种子 110，$n=5$、$40$ 万次模拟，$\operatorname{corr}(\bar X,R)=-0.0001$，$\operatorname{corr}((\bar X-\mu)^2,R)=0.0002$。
> 
> **3.2**
> - (a) 不独立。$\operatorname{Cov}(X+Y,X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)=1-4=-3\ne 0$（相关系数 $-0.6$）。“和与差独立”只在方差相等时成立。
> - (b) 令 $\operatorname{Cov}(X+Y,X-cY)=1-4c=0$，得 $c=\frac14$。
> - (c) $(X+Y,X-cY)$ 的任意线性组合都是独立正态 $X,Y$ 的线性组合，因此是**联合二元正态**；只有确认了这一步，才能从“协方差为 $0$”推出“独立”。
> - *验算*：独立种子 110，$10^6$ 次模拟，$c=1/4$ 时协方差 $-0.0012$，平方间相关系数 $-0.0015$（对照 $c=1$ 时协方差 $-3.0038$、平方间相关系数 $0.3591$）。
> 
> **3.3**
> - (a) $\operatorname{Cov}(\bar X,X_1)-\operatorname{Var}(\bar X)=\frac{\sigma^2}{2}-\frac{\sigma^2}{2}=0$，这一步不需要正态。
> - (b) 把 $X_i$ 换成 $7-X_i$：联合分布不变，$\bar X$ 变为 $7-\bar X$，$S^2$ 不变。所以 $\operatorname{Cov}(\bar X,S^2)=\operatorname{Cov}(7-\bar X,S^2)=-\operatorname{Cov}(\bar X,S^2)$，只能是 $0$。
> - (c) 不独立。$P(S^2=0)=\frac16$，而 $P(S^2=0\mid\bar X=1)=1$（$\bar X=1$ 只能两颗都是 $1$）。
> - (d) 断在第一步：$(\bar X,X_1-\bar X,X_2-\bar X)$ **不是 MVN**。后面协方差为 $0$ 照样成立，但没有联合正态，就无法推到独立。
> - *验算*：`Fraction` 穷举 $36$ 种结果，$\operatorname{Cov}(\bar X,S^2)=0$，$E(S^2)=\frac{35}{12}$，$P(S^2=0)=\frac16$，$P(\bar X=1)=\frac1{36}$。

> [!remember] 一句话记住
> 证两个正态样本统计量独立，就把它们分别写成同一个联合正态向量两个线性块的函数，证明跨块协方差为 $0$ 以推出整块独立——“不相关 $\Rightarrow$ 独立”的通行证是**联合正态**。

---

## 图 5

![[stat110-sp11-limit-mvn-chisq-page-05.png]]

### 4｜图 5 · HW11 第 1 题 (a)：波动股票的对数价格近似正态

> [!question] 题目
> **1.** Each day, a very volatile stock rises $70\%$ or drops $50\%$ in price, with equal probabilities (with different days independent). Let $X_n$ be the stock price after $n$ days, starting from an initial value of $X_0 = 100$.
> 
> **(a)** Explain why $\log X_n$ is approximately Normal for $n$ large, and state its parameters.
> 
> 截图顶部有极少量不可辨认残像素；官方解答里三行公式下标印为 $Z_n$（上文定义为 $Z_j$、下文用 $Z_1$，因同分布无碍），并在 $E(\log(X_n))$ 公式末尾逗号处截断，方差参数行未拍入。

#### 我犯的错

原话：“我当时卡在不知道为什么是logXn才能够在n趋向于无穷时趋向于正态分布, 想要用中心极限定理, 却不知道怎么用”。

> [!verify] 🔍 官方解答核对
> 截图可见部分完全正确。三行公式里的 $Z_n$ 按上下文应为 $Z_j$（同分布不影响结果）。$E(Z_1)=\log(0.85)/2\approx -0.08126$，$\operatorname{Var}(Z_1)=(\log 3.4/2)^2\approx 0.37441$，与官方解答的近似值 $-0.081$、$0.374$ 一致；截断的 $\operatorname{Var}(\log X_n)$ 在下文按推导补全。

> [!wrong] 错在哪
> **推测和图 1 踩的是同一个卡点：动笔前没有先写出 $X_n$ 的积木表达式。**
> 
> - “涨 $70\%$、跌 $50\%$”听着像加减，实际是每天**乘以** $1.7$ 或 $0.5$，所以 $X_n=100\cdot Y_1 Y_2\cdots Y_n$ 是**独立连乘积**。
> - **直接套用本篇经典 i.i.d. CLT 的充分条件，是把对象写成固定共同分布、独立且 $0<\sigma^2<\infty$ 的随机变量之和（逐行 i.i.d. 本身不足，也不能直接套在连乘积上）。** 只要把乘积写出来，下一步几乎是反射动作：取 $\log$ 把连乘变成加法 $\log X_n=\log 100+\sum_{j=1}^n\log Y_j$，立刻满足经典 CLT 的全部充分条件。
> - 推测读题时没有把题干里的“$\log X_n$”反过来读成路标——**题目让你证 $\log X_n$ 近似正态，本身就在提示你 $X_n$ 是乘积！**
> - **为什么不是 $X_n$ 本身近似正态？** 注意单靠“正值且右偏”并不足以否定渐近正态（例如 $\operatorname{Pois}(n)$ 和 $\chi^2_n$ 同样非负右偏，标准化后仍趋于正态）。真正让 $X_n$ 无法趋于正态的，是乘积让变异系数指数级膨胀：单日 $E(Y)=1.1$、$E(Y^2)=\frac{1.7^2+0.5^2}{2}=1.57$，由 $X_n>0$ 知标准化后的 $X_n$ 恒大于下界 $-\frac{E(X_n)}{\sqrt{\operatorname{Var}(X_n)}}=-\big[(1.57/1.21)^n-1\big]^{-1/2}\to 0$，因此对任意负数 $x<0$，足够大 $n$ 后它落在 $(-\infty,x]$ 的概率恒为 $0$，不可能趋于标准正态。

> [!danger] ✗ 例 4-1（两个高频误区：期望次序反了 + 用正态近似反推 $E(X_n)$）
> - **误区 1（算成 $\log E(Y)$）**：$E(Y)=\frac{1.7+0.5}{2}=1.1$，$\log E(Y)=\log 1.1\approx +0.0953$ 是**正的**；而真实 $E(\log Y)=\frac12\log(1.7\times 0.5)=\frac12\log 0.85\approx -0.0813$ 是**负的**！$\log$ 是严格凹函数，Jensen 保证 $E(\log Y)<\log E(Y)$，连符号都相反。
> - **误区 2（拿 $\log X_n$ 的正态近似反套对数正态均值公式）**：精确算术期望是 $E(X_n)=100\cdot 1.1^n$。若硬套 $e^{\mu_n+\sigma_n^2/2}$，算出来是 $100\cdot e^{(-0.08126+0.18720)n}\approx 100\cdot 1.1118^n$，与精确底数 $1.1$ 越差越远。原因：$\log X_n$ 的正态近似可用来估计固定分位水平在标准化对数尺度上的分位数，指数还原后一般没有相对误差保证，更不能直接用来算期望。

> [!signal] 看到这些信号就想到
> - 百分比涨跌、复利、每期乘以随机因子、连乘、几何平均、题目直接问 $\log X_n$：
>   1. 写出连乘表示 $X_n=X_0\prod_{j=1}^n Y_j$；
>   2. 取 $\log$ 变成独立之和 $\log X_0+\sum_{j=1}^n\log Y_j$；
>   3. 对和套 LLN（看长期走向）或 CLT（看分布参数）；CLT 可用来估计固定分位水平在标准化对数尺度上的分位数，指数还原后一般没有相对误差保证，更不能直接用来算期望。

#### 正确的思路和解法

**完整解答（含截断后方差行的推导补全）。**

1. **写出乘积与对数和**：设第 $j$ 天的乘数为 $Y_j$，各天独立且等概率取 $1.7$ 或 $0.5$。则 $X_n=100\prod_{j=1}^n Y_j$。两边取自然对数：
   $$\log X_n=\log 100+\sum_{j=1}^n Z_j,\qquad Z_j=\log Y_j.$$
2. **算单块积木的均值与方差**：$Z_1,\dots,Z_n$ i.i.d.，等概率取 $\log 1.7$ 与 $\log 0.5$。记住一个好用的小捷径：两点等概率取 $a,b$ 时，均值为 $\frac{a+b}{2}$，方差为 $\left(\frac{a-b}{2}\right)^2$。于是：
   $$m=E(Z_1)=\frac{\log 1.7+\log 0.5}{2}=\frac{\log 0.85}{2}\approx -0.0813,$$
   $$v=\operatorname{Var}(Z_1)=\left(\frac{\log 1.7-\log 0.5}{2}\right)^2=\left(\frac{\log 3.4}{2}\right)^2\approx 0.3744.$$
3. **套用 CLT 写参数**：由 CLT，标准化后的和趋于标准正态；常数 $\log 100$ 只平移均值，不改变方差：
   $$\frac{\log X_n-(\log 100+nm)}{\sqrt{nv}}\xrightarrow{d}\mathcal N(0,1).$$
   *(以下方差行图中未显示，按推导补全)*：故 $n$ 很大时 $\log X_n$ 近似服从正态分布，均值与方差分别为：
   $$E(\log X_n)=\log 100+\frac{\log 0.85}{2}n\approx 4.605-0.0813n,$$
   $$\operatorname{Var}(\log X_n)=\frac{(\log 3.4)^2}{4}n\approx 0.3744n.$$

**另一种等价写法（二项计数）。** 记 $n$ 天里上涨的天数为 $K\sim\operatorname{Bin}(n,1/2)$，则 $X_n=100\cdot 1.7^K 0.5^{n-K}$，取对数得 $\log X_n=\log 100+n\log 0.5+K\log 3.4$。它是二项变量 $K$ 的线性函数，标准化后恰好是 $\frac{2K-n}{\sqrt n}$，直接归约到二项分布的 CLT。

**延伸（非原图内容，面向 QR 直觉）：算术期望上天，典型路径归零。**

- **Story 直觉**：“一涨一跌”合起来乘的是 $1.7\times 0.5=0.85<1$——每凑齐一涨一跌，本金就蒸发 $15\%$！
- **算术期望**：因为各天独立，$E(X_n)=100\cdot(E Y_1)^n=100\cdot 1.1^n\to\infty$，指数级暴涨。
- **典型路径与长期命运**：由 SLLN，$\frac1n\log X_n\to m\approx -0.0813<0$ a.s.，于是 $\log X_n\to-\infty$ a.s.，从而 $X_n\to 0$ a.s.！并且本题由二项分布 $K\sim\operatorname{Bin}(n,1/2)$ 的对称性，$100\exp(nm)=100\cdot 0.85^{n/2}$（指数保留精确 $m=\frac12\log 0.85$）恰好是 $X_n$ 的一个中位数，随 $n$ 指数衰减趋于 $0$。

这就是量化研究里高频考到的**波动率拖累（Volatility Drag）**与**几何平均 vs 算术平均**：极小概率的超级右尾路径把期望拉到了天上，但几乎每一条真实账户路径都会亏光。想看“究竟是哪些右尾路径撑起指数级算术期望”以及四级尾界对比，见同类结构题（参数不同）[[Stat 110 跨章概率建模盲题实战集#盲题 02｜高波动账户的两百期破产悖论|盲题 02]]；对应的最优仓位理论原论文见 [[A New Interpretation of Information Rate (Kelly 1956)]]。

> [!verify]- 🔍 验算记录
> - 有理数穷举 $n=1$ 至 $12$ 全部 $8190$ 条乘积路径：终价频数与二项计数完全一致，$\log X_n$ 均值与方差绝对误差均 $<10^{-13}$。
> - 二项 CDF 五点最大绝对差（$n=100,400,1600$）依次为 $0.039795$、$0.019935$、$0.009972$。
> - $n=1$ 时误用 $\log E(Y)$ 立即符号反号；$n=2$ 时误把方差写成 $n^2v$ 会算成 $1.4976$（实为 $0.7488$）。

#### 以后如何避免

1. 看到“每天涨 $a\%$、跌 $b\%$”，第一行先写成连乘 $X_n=X_0\prod Y_j$，绝不凭语感当成加减。
2. 见到连乘想用 LLN 或 CLT，立刻取 $\log$ 翻成和，并且把题干里出现的 $\log X_n$ 反向当成“乘积信号”。
3. 算单期对数收益时，如果是**等概率两点**涨跌，可先心算“一涨一跌的乘积”和 $1$ 比大小（注意该比较仅适用于等概率两点：若上涨率高达 $95\%$，同样一涨一跌乘积 $0.85$ 却有正对数漂移 $0.95\log 1.7+0.05\log 0.5\approx +0.469>0$）；一般情形按概率加权算 $E(\log Y)$，立刻分清它与 $\log E(Y)$。
4. $\log X_n$ 的正态近似可用来估计固定分位水平在标准化对数尺度上的分位数，指数还原后一般没有相对误差保证，更不能直接用来算期望 $E(X_n)$。

#### 练手题

**4.1**（基础迁移：几何平均，取 $\log$ 后用 LLN 与 CLT）$U_1,U_2,\dots$ i.i.d. $\operatorname{Unif}(0,1)$，几何平均 $G_n=(U_1U_2\cdots U_n)^{1/n}$。
(a) $G_n$ 以概率 $1$ 收敛到什么？
(b) 算术平均 $\bar U_n$ 的极限是 $1/2$。不计算，说明为什么 (a) 的极限更小。
(c) 估计 $P(G_{100}>0.4)$。
要求：不做积分。

**4.2**（story / QR 直觉：同一只股票，只放一部分仓位）还是原题那只股票（每天 $+70\%$ 或 $-50\%$，各 $1/2$，各天独立）。你每天开盘把当前总资金的比例 $f$ 放进股票，其余拿现金（无利息），每天收盘后重新调回比例 $f$。$W_0=1$，$W_n$ 为 $n$ 天后的总资金。
(a) 把 $W_n$ 写成 i.i.d. 因子的连乘，写出单日因子的两个取值。
(b) 取 $f=1/2$：先用“一涨一跌”的 story 判断长期走向，再给出 $\log W_n$ 的近似分布，以及 $W_n$ 以概率 $1$ 的走向，与 $f=1$（原题）对比。
(c) 不求导，求使长期增长率 $E(\log\text{单日因子})$ 最大的 $f$。

**4.3**（排雷：零漂移，以及 $\log$ 尺度近似不能搬到期望）另一只股票每天 $+25\%$ 或 $-20\%$，各 $1/2$，各天独立，$X_0$ 为初始价。
(a) 一涨一跌之后价格变成多少？能否据此用 LLN 断定 $X_n\to 0$ 或 $X_n\to\infty$？
(b) 给出 $\log X_n$ 的近似分布，并估计 $P(X_{400}>2X_0)$。
(c) 求 $E(X_n)$。再用“$\log X_n$ 近似正态”套对数正态均值公式 $e^{\mu+\sigma^2/2}$ 算一次，比较两者，说明差别说明了什么。

> [!success]- 提示与答案
> **提示**：4.1 对 $t\ge 0$，$P(-\log U>t)=P(U<e^{-t})=e^{-t}$（$t<0$ 时该概率为 $1$），故 $-\log U\sim\operatorname{Expo}(1)$。4.2 (b) 看一涨一跌乘积与 $1$ 比大小；(c) 最大化 $\frac12\log[(1+0.7f)(1-0.5f)]$ 等价于最大化括号里的二次函数。4.3 $\log 1.25=-\log 0.8$，用上涨天数 $K\sim\operatorname{Bin}(n,1/2)$ 写 $\log X_n$。
> 
> **4.1**
> - (a) $\log G_n=\frac1n\sum_{j=1}^n\log U_j$。因 $-\log U_j$ i.i.d. $\operatorname{Expo}(1)$（均值 $1$），由 SLLN 得 $\log G_n\to -1$ a.s.。固定 $\omega$，由 $e^x$ 连续得 $G_n\to e^{-1}\approx 0.368$ a.s.。
> - (b) 乘积对小因子极敏感（一个接近 $0$ 的数能把整个乘积拉垮，只把算术平均拉低一点），即 $E(\log U)<\log E(U)$，几何平均严格小于算术平均。
> - (c) $\log G_{100}\approx\mathcal N(-1,\,1/100)$（每块 $\operatorname{Expo}(1)$ 方差为 $1$），标准差 $0.1$。故 $P(\log G_{100}>\log 0.4\approx -0.9163)\approx 1-\Phi(0.837)\approx 0.201$。（注意 $-\sum\log U_j\sim\operatorname{Gamma}(n,1)$，它其实又是 Gamma 的正态近似！）
> - *验算*：独立种子 110，$10^6$ 项模拟 $G_n=0.3681$（理论 $0.3679$）；(c) 精确值 $P(\operatorname{Gamma}(100,1)<91.63)=0.2038$。
> 
> **4.2**
> - (a) $W_n=M_1M_2\cdots M_n$，单日因子 $M_j$ 等概率取 $1+0.7f$ 或 $1-0.5f$。
> - (b) $f=1/2$ 时因子为 $1.35$ 或 $0.75$，一涨一跌 $=1.35\times 0.75=1.0125>1$，长期向上漂！精确参数 $m=\frac12\log 1.0125\approx 0.00621$，$v=(\frac12\log 1.8)^2\approx 0.0864$，故 $\log W_n\approx\mathcal N(0.00621n,\,0.0864n)$。由 SLLN，$\frac1n\log W_n\to m>0$，从而 $W_n\to\infty$ a.s.——与满仓 $f=1$ 归零完全相反！
> - (c) $(1+0.7f)(1-0.5f)=1+0.2f-0.35f^2$，抛物线顶点在 $f^*=\frac{0.2}{0.7}=\frac27\approx 0.286$（凯利仓位）。此时一涨一跌 $=\frac{36}{35}\approx 1.0286$，$m=\frac12\log\frac{36}{35}\approx 0.0141$。当 $0<f<\frac47$ 时长期增长率为正；$250$ 天后的中位数在 $f=1,\frac12,\frac27$ 时依次约为 $1.5\times 10^{-9}$、$4.72$、$33.8$。
> - *验算*：三档 $(m,v)$ 为 $(-0.081259,0.374407)$、$(0.006211,0.086373)$、$(0.014085,0.028303)$。
> 
> **4.3**
> - (a) $1.25\times 0.8=1$，故 $E(\log Y)=0$。LLN 只给 $\frac1n\log X_n\to 0$，**不能**断定 $X_n\to 0$ 或 $\infty$。事实上 $\log X_n=\log X_0+(2K-n)\log 1.25$ 是零漂移对称随机游走，波动幅度为 $\sqrt n$ 量级，反复在 $X_0$ 上下穿行、不收敛（对称随机游走性质，超纲延伸），中位数保持在 $X_0$ 附近。
> - (b) 单日方差 $v=(\log 1.25)^2\approx 0.0498$，故 $\log X_n\approx\mathcal N(\log X_0,\,0.0498n)$。$n=400$ 时标准差 $\approx 4.463$，$P(X_{400}>2X_0)\approx 1-\Phi(\log 2/4.463)=1-\Phi(0.155)\approx 0.438$。
> - (c) 精确期望 $E(X_n)=X_0\cdot 1.025^n$；套对数正态公式给 $X_0 e^{nv/2}\approx X_0\cdot 1.02521^n$。$n=400$ 时分别为 $19478X_0$ 与 $21133X_0$，已差约 $8.5\%$ 且随 $n$ 继续扩大。这说明 CLT 在 $\log$ 尺度上的近似管不到极端右尾，不能用来算原尺度的矩。
> - *验算*：(b) 精确事件为 $K\ge 202$，$P(\operatorname{Bin}(400,1/2)\ge 202)=0.4404$，带连续性修正的正态近似同样是 $0.4404$。

> [!remember] 一句话记住
> CLT 只管和、不管积：看到百分比复利或连乘，先写 $X_n=X_0\prod Y_j$ 再取 $\log$ 变和；长期命运看 $E(\log Y)$（一涨一跌乘积与 $1$ 比较仅适用于等概率两点），不是 $E(Y)$。

---

## 图 6

![[stat110-sp11-limit-mvn-chisq-page-06.png]]

### 5｜图 6 · HW11 第 2 题 (a)：卡方分布的标准化极限

> [!question] 题目
> **2.** Let $V_n \sim \chi_n^2$ and $T_n \sim t_n$ for $n \in \{1, 2, 3, \dots\}$.
> 
> **(a)** Find numbers $a_n$ and $b_n$ such that $a_n(V_n - b_n)$ converges in distribution to $\mathcal N(0, 1)$.
> 
> 图 6 跨越 HW11 解答的第 2–3 页（整份 PDF 的第 19–20 页），包含 2(a) 与 2(b) 完整题目及官方解答。

#### 我犯的错

原话只提了对 Gamma、Beta 不熟，没有单独说 2(a) 的做题情况；**未出错，供参考**（仅指未报告错误，是否独立做出及掌握情况待确认，标 `[待确认]`）。结合图 1 你说过面对 $n\to\infty$ 看是否近似正态不知道怎么下手，推测 2(a) 容易卡在同一处——下面按同卡点拆解，供参考。

> [!verify] 🔍 官方解答核对
> 图 6 中 2(a) 的官方解答**完全正确**：按卡方定义把 $V_n$ 写成 $n$ 个独立标准正态平方之和 $Z_1^2+\cdots+Z_n^2$，算得每块均值 $1$、方差 $2$，由 CLT 标准化立得 $a_n=\frac{1}{\sqrt{2n}}$、$b_n=n$。

> [!wrong] 错在哪
> **这题和图 1 的 $\operatorname{Pois}(n)$ 本质上是同一道题，只换了一件外壳。**
> 
> 如果脑子里只把 $\chi^2_n$ 当成一个陌生的名字或一长串 Gamma 密度，见到 $a_n(V_n-b_n)\to\mathcal N(0,1)$ 就会发懵；一旦顺手写出它的同分布构造表示 $V_n\stackrel{d}{=}Z_1^2+\cdots+Z_n^2$，它瞬间变成 $n$ 块固定 i.i.d. 积木 $Z_j^2$ 之和，套 CLT 就是两行字的事。

> [!danger] ✗ 例 5-1（反例：漏掉标准差里的 $\sqrt 2$，或者混掉 LLN 与 CLT 的尺度）
> - **漏掉 $\sqrt 2$**：知道 $E(Z^2)=1$，却顺手以为 $\operatorname{Var}(Z^2)=1$，写成了 $a_n=1/\sqrt n$。结果 $(V_n-n)/\sqrt n$ 收敛到 $\mathcal N(0,2)$，而不是题目要的 $\mathcal N(0,1)$！（因为 $E(Z^4)=3$，所以 $\operatorname{Var}(Z^2)=3-1^2=2$。）
> - **混掉尺度**：除以 $n$ 是 LLN 尺度（$V_n/n\to 1$ 常数）；除以 $\sqrt n$ 才是 CLT 尺度（留住随机波动，趋于正态分布）。

> [!signal] 看到这些信号就想到
> - 见到 $\chi^2_n$ 并求 $a_n,b_n$ 使 $a_n(V_n-b_n)\xrightarrow{d}\mathcal N(0,1)$：第一行写同分布构造表示 $V_n\stackrel{d}{=}\sum_{j=1}^n Z_j^2$ → 单块均值 $1$、方差 $2$ → 直接读出标准化系数 $b_n=n$、$a_n=\frac{1}{\sqrt{2n}}$。

#### 正确的思路和解法

**方法一（构造定义 + CLT，官方解法）。** 按 $\chi^2_n$ 的定义，可以取与 $V_n$ 同分布的表示

$$V_n\stackrel{d}{=}Z_1^2+Z_2^2+\cdots+Z_n^2,\qquad Z_1,\dots,Z_n\stackrel{\text{i.i.d.}}{\sim}\mathcal N(0,1).$$

每块积木 $Z_j^2$ 的分布固定不随 $n$ 变。由标准正态的二阶与四阶矩 $E(Z_1^2)=1$、$E(Z_1^4)=3$（从 MGF $e^{t^2/2}=1+\frac{t^2}{2}+\frac{t^4}{8}+\cdots$ 的 $t^4/4!$ 系数立得 $3$，见 [[Stat110-01-Ch6-指数分布矩体系与矩母函数]]），算得单块方差：

$$\operatorname{Var}(Z_1^2)=E(Z_1^4)-\big(E(Z_1^2)\big)^2=3-1^2=2.$$

因此总均值 $E(V_n)=n$、总方差 $\operatorname{Var}(V_n)=2n$。由 CLT：

$$\frac{V_n-n}{\sqrt{2n}}\xrightarrow{d}\mathcal N(0,1).$$

所以可取 $a_n=\dfrac{1}{\sqrt{2n}}$，$b_n=n$。（由标准正态关于 $0$ 对称，取 $a_n=-\frac{1}{\sqrt{2n}}$ 同样成立。）

**方法二（用 $\chi^2_n=\operatorname{Gamma}(n/2,1/2)$ 的 MGF 交叉验证）。** $V_n$ 的 MGF 是 $(1-2s)^{-n/2}$（$s<1/2$）。令 $W_n=(V_n-n)/\sqrt{2n}$，取对数 MGF 并展开 $\log(1-u)=-u-\frac{u^2}{2}+O(u^3)$：

$$\log M_{W_n}(t)=-t\sqrt{\frac n2}-\frac n2\log\left(1-t\sqrt{\frac 2n}\right)=-t\sqrt{\frac n2}-\frac n2\left(-t\sqrt{\frac 2n}-\frac{t^2}{n}+O(n^{-3/2})\right)=\frac{t^2}{2}+O(n^{-1/2})\to\frac{t^2}{2}.$$

与方法一完全一致。回头对照 [[#1｜图 1 · SP11 §1 第 2 题 (a)：Pois(n) 近似正态|图 1 的 Pois(n)]]，你会发现两题的步骤一模一样：先写成 $n$ 块固定积木之和，再算单块均值与方差，最后标准化。

> [!verify]- 🔍 验算记录
> - Python 递推核对 $\chi^2_n$ 至 8 阶累积量 $\kappa_k=n\cdot 2^{k-1}(k-1)!$ 完全吻合；标准正态偶阶矩 $E(Z^2)=1,E(Z^4)=3$。
> - 偶数自由度由 Poisson–Gamma 对偶 $F_n(x)=1-P(\operatorname{Pois}(x/2)\le n/2-1)$ 精确计算五点最大绝对差（$n=100,400,1600$）：$0.018808$、$0.009403$、$0.004702$。错除以 $\sqrt n$ 时最大差达 $0.0881$，立即被检出。

#### 以后如何避免

1. 见到 $\chi^2_n$，脑子里同步弹出两张身份证：$\sum_{j=1}^n Z_j^2$（用来套 CLT、算矩）和 $\operatorname{Gamma}(n/2,1/2)$（用来做可加性与银行邮局）。
2. 记住关键数字：$E(Z^2)=1$、$\operatorname{Var}(Z^2)=2$，从而 $E(\chi^2_n)=n$、$\operatorname{Var}(\chi^2_n)=2n$。
3. **在已证明适用 CLT 的前提下**，见到“求 $a_n,b_n$ 使 $a_n(X_n-b_n)\to\mathcal N(0,1)$”，直接翻译成“给 $X_n$ 做标准化：$b_n=$ 均值，$a_n=1/$ 标准差”（注意单做标准化不能保证极限是正态，必须先由拆积木验证 CLT 适用）。

#### 练手题

**5.1**（story：认出 $\chi^2_2$，再换积木重做原题）飞镖落点的两个坐标 $Z_1,Z_2$ i.i.d. $\mathcal N(0,1)$，$D$ 为落点到靶心的距离。
(a) 不做积分，用 Gamma 的身份证说出 $D^2$ 是哪个熟悉的分布。
(b) 求 $P(D>2)$。
(c) 用 (a) 给偶数 $n=2m$ 的 $\chi^2_n$ 换一种积木，重新推出原题的 $a_n,b_n$，核对与官方解答一致。

**5.2**（真实用例：样本方差的近似分布）$X_1,\dots,X_n$ i.i.d. $\mathcal N(\mu,\sigma^2)$（$n\ge 2$，$\sigma>0$）。已知 $(n-1)S_n^2/\sigma^2\sim\chi^2_{n-1}$（见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]] §2.4）。
(a) $n$ 大时 $S_n^2$ 近似哪个正态分布？
(b) 若 $\sigma^2=4$、$n=51$，估计 $P(S_n^2>5)$。

**5.3**（排雷：LLN 尺度 vs CLT 尺度）设 $Z_0,Z_1,Z_2,\dots$ i.i.d. $\mathcal N(0,1)$，$V_n=Z_1^2+\cdots+Z_n^2$。
(a) 下面五个量各自收敛到什么、是哪种收敛（或不收敛）？
$\dfrac{V_n}{n}$；$\dfrac{V_n-n}{n}$；$\dfrac{V_n-n}{\sqrt n}$；$\dfrac{V_n-n}{\sqrt{2n}}$；$V_n-n$。
(b) 令 $T_n=Z_0/\sqrt{V_n/n}$（所以 $T_n\sim t_n$）。用 (a) 说明 $t_n$ 分布在 $n\to\infty$ 时趋于什么。

> [!success]- 提示与答案
> **提示**：5.1 $\operatorname{Gamma}(1,\lambda)=\operatorname{Expo}(\lambda)$。5.2 写成 $S_n^2=\frac{\sigma^2}{n-1}V_{n-1}$。5.3 (b) 在 $\{V_n/n\to 1\}$ 这个概率 $1$ 事件里固定 $\omega$。
> 
> **5.1**
> - (a) $D^2=Z_1^2+Z_2^2\sim\chi^2_2=\operatorname{Gamma}(1,1/2)=\operatorname{Expo}(1/2)$（均值 $2$）。
> - (b) $P(D>2)=P(D^2>4)=e^{-4/2}=e^{-2}\approx 0.135$。
> - (c) $V_{2m}$ 同分布于 $m$ 个 i.i.d. $\operatorname{Expo}(1/2)$ 之和，每块均值 $2$、方差 $4$，总均值 $2m=n$、总方差 $4m=2n$，同样得 $b_n=n$、$a_n=1/\sqrt{2n}$。这也是一座直觉桥：两份 $\operatorname{Gamma}(1/2,1/2)$ 拼在一起恰好等于一次速率 $1/2$ 的指数等待！
> - *验算*：$e^{-2}=0.135335$。
> 
> **5.2**
> - (a) 先由精确卡方分布 $V_{n-1}=\frac{(n-1)S_n^2}{\sigma^2}\sim\chi^2_{n-1}$ 的精确矩 $E(V_{n-1})=n-1$、$\operatorname{Var}(V_{n-1})=2(n-1)$ 线性缩放，得精确均值 $E(S_n^2)=\sigma^2$ 与精确方差 $\operatorname{Var}(S_n^2)=\frac{2\sigma^4}{n-1}$；再由 2(a) 的 CLT 得 $\sqrt{\frac{n-1}{2}}\cdot\frac{S_n^2-\sigma^2}{\sigma^2}=\frac{V_{n-1}-(n-1)}{\sqrt{2(n-1)}}\xrightarrow{d}\mathcal N(0,1)$，即 $n$ 大时 $S_n^2\approx\mathcal N\big(\sigma^2,\frac{2\sigma^4}{n-1}\big)$。
> - (b) $S_{51}^2\approx\mathcal N(4,\,0.64)$，标准差 $0.8$，$P(S_{51}^2>5)\approx 1-\Phi(1.25)\approx 0.106$。
> - *验算*：精确值 $P(\chi^2_{50}>62.5)=0.1104$（$\chi^2$ 右偏，正态近似略低估右尾）。
> 
> **5.3**
> - (a) 依次为：$\to 1$ a.s.（SLLN）；$\to 0$ a.s.；依分布 $\to\mathcal N(0,2)$；依分布 $\to\mathcal N(0,1)$；最后一项 $V_n-n$ **不收敛到任何有限随机变量**——注意不能仅以“方差 $2n\to\infty$”为理由（反例：$U\sim\operatorname{Unif}(0,1)$，$H_n=n\cdot\mathbf 1\{U<1/n\}$ 几乎必然趋于 $0$，方差却为 $n-1\to\infty$）。严格论证：若 $V_n-n$ 有有限依分布极限，则除以 $\sqrt{2n}$ 后由 Slutsky 定理必依分布趋于 $0$，与 CLT 得到 $(V_n-n)/\sqrt{2n}\xrightarrow{d}\mathcal N(0,1)$ 矛盾；故 $V_n-n$ 无有限依分布极限，更不能依概率或几乎必然收敛到有限随机变量。
> - (b) 在 $\{V_n/n\to 1\}$（概率 $1$）上固定 $\omega$，得 $T_n(\omega)=Z_0(\omega)/\sqrt{V_n(\omega)/n}\to Z_0(\omega)$。故 $T_n\to Z_0$ a.s.，从而 $t_n$ 依分布趋于 $\mathcal N(0,1)$。（注：若题干只给各 $n$ 的边缘分布 $V_n\sim\chi^2_n$ 而未耦合成同一列部分和，则说 $V_n/n\xrightarrow{P}1$ 再用 Slutsky。）
> - *验算*：独立种子 110，$n=2000$、$20$ 万次模拟，$(V_n-n)/\sqrt n$ 方差 $2.0000$，$V_n/n$ 标准差 $0.0316$（理论 $0.0316$）；对 $V_n-n$ 落在 $[-1,1]$ 的概率，对每个 $n\in\{100,400,1600\}$ 各自独立初始化 `default_rng(110)` 生成 $40$ 万次 $\chi^2_n$ 样本，命中率分别为 $0.0559$（$22372/400000$）、$0.0279$（$11179/400000$）、$0.0139$（$5553/400000$），质量持续外逃。

> [!remember] 一句话记住
> $\chi^2_n$ 拆开就是 $n$ 个独立 $Z_j^2$ 之和（每块均值 $1$、方差 $2$），所以标准化立刻给 $b_n=n$、$a_n=1/\sqrt{2n}$。

---

### 6｜图 6 · HW11 第 2 题 (b)：从 t 分布到 Beta 分布

> [!question] 题目
> **2. (b)** Show that $T_n^2 / (n + T_n^2)$ has a Beta distribution (without using calculus).
> 
> 题干前提与 2(a) 共用：$V_n\sim\chi^2_n$、$T_n\sim t_n$（$n\in\{1,2,3,\dots\}$）。图 6 含完整官方解答。

#### 我犯的错

原话：“我对Gamma, Beta这种分布并不是很熟, 甚至不清楚一个使用他们的例子, 也不知道怎么story来讲”。

> [!verify] 🔍 官方解答核对
> 图 6 中 2(b) 的官方解答**完全正确**。有一个细微但很重要的点：题干只给了 $T_n\sim t_n$ 的边缘分布，并不要求 $T_n$ 和 2(a) 里的 $V_n$ 有特定联合关系；官方解答中另取与 $V_n$ 独立的 $Z_0\sim\mathcal N(0,1)$ 来构造同分布代表 $T_n\stackrel{d}{=}Z_0/\sqrt{V_n/n}$，只看边缘分布时完全合法。

> [!wrong] 错在哪
> **这是一个跨篇重复的老卡点，不是新知识。** 在 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#先建立一个画面：每个分布都有几张“身份证”|前篇 Beta–Gamma 错题反思]] 里，Gamma、Beta 的身份证和银行邮局定理其实都已经写过，但那篇目前 `mastery: 2`、`last_reviewed` 留空（尚未记录闭卷复习）。
> 
> 推测你现在卡住，是因为脑子里对 Gamma、Beta 还没挂上直观锚点，缺了两样粘合剂：
> 1. **不知道现实里谁在用它们**（原话提到不清楚使用例子、也不知道怎么用 story 来讲，没有具体场景，名字和公式就挂不住）；
> 2. **（推测）见到 $t_n$、$\chi^2_n$ 时没有先写定义式的反射**——不把 $T_n$ 展开成同分布表示 $Z_0/\sqrt{W/n}$（$Z_0\perp W\sim\chi^2_n$），就根本看不到 $\frac{Z_0^2}{Z_0^2+W}$ 这个 $\frac{A}{A+B}$ 的银行邮局结构。

> [!danger] ✗ 例 6-1（反例：为什么原题分母里非得是 $n$，换成 $1$ 就不行？）
> 假如把原题的 $T_n^2/(n+T_n^2)$ 随手改成 $D=T_n^2/(1+T_n^2)$，取独立代表 $T_n\stackrel{d}{=}Z_0/\sqrt{W/n}$（$Z_0\sim\mathcal N(0,1)$ 与 $W\sim\chi^2_n$ 独立），代入得：
> 
> $$D=\frac{T_n^2}{1+T_n^2}\stackrel{d}{=}\frac{Z_0^2}{Z_0^2+W/n}.$$
> 
> 分子 $Z_0^2\sim\operatorname{Gamma}(\frac12,\frac12)$ 速率是 $\frac12$，而分母第二项 $W/n\sim\operatorname{Gamma}(\frac n2,\frac n2)$ 速率是 $\frac n2$。只要 $n\ge 2$，两块 Gamma **速率不同**，银行邮局定理无法直接套用（分母里的 $n$ 正是为了把两块调成同一速率 $\frac12$）。
> 
> 进一步，不用微积分也能严格证明 $n\ge 2$ 时 $D$ **根本不是任何 Beta 分布**（注意仅靠速率不同或均值与 $\operatorname{Beta}(\frac12,\frac n2)$ 不同，只能排除套定理或排除指定参数）：记 $U=\frac{T_n^2}{n+T_n^2}\sim\operatorname{Beta}(\frac12,\frac n2)$，直接代换得 $D=\frac{nU}{1+(n-1)U}$。由 $0<U<1$ a.s. 及 $n\ge 2$，有 $U\le D\le nU$ 与 $\frac{1-U}{n}\le 1-D\le 1-U$，故对任意 $r>0$，$E(D^{-r})$ 与 $E\big((1-D)^{-r}\big)$ 有限的阈值与 $U$ 完全相同。而由 Beta 函数定义，$B\sim\operatorname{Beta}(a,b)$ 满足 $E(B^{-r})<\infty\iff r<a$、$E\big((1-B)^{-r}\big)<\infty\iff r<b$；因此若 $D$ 服从 Beta，参数只能是 $(\frac12,\frac n2)$，但这与 $n\ge 2$ 时 $D>U$ a.s.（故 $E(D)>E(U)$）矛盾！
> 
> *额外积分核对（$n=2$）*：此时 $U\sim\operatorname{Beta}(\frac12,1)$，取 $R=\sqrt U\sim\operatorname{Unif}(0,1)$，则 $D\stackrel{d}{=}\frac{2R^2}{1+R^2}$，精确均值 $\int_0^1\frac{2r^2}{1+r^2}\,dr=2-\frac\pi2\approx 0.4292$，明显不同于 $\operatorname{Beta}(\frac12,1)$ 的均值 $\frac13$。

> [!signal] 看到这些信号就想到
> - 题干出现 $t_n$、$\chi^2_n$ 且写着 **without using calculus**：第一步绝不写密度，直接写同分布构造表示 $T_n\stackrel{d}{=}Z_0/\sqrt{W/n}$（$Z_0\sim\mathcal N(0,1)$ 与 $W\sim\chi^2_n$ 独立）和 $\chi^2_n=\operatorname{Gamma}(n/2,1/2)$。
> - 变形后出现 $\dfrac{A}{A+B}$，且 $A,B$ **独立**、都是**同速率** Gamma：立刻认出 $\operatorname{Beta}(a,b)$（分子的形状参数 $a$ 排第一）。

#### 正确的思路和解法

**先补齐你缺的“故事 + 真实使用例子”。** 完整公式身份证已写在 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#先建立一个画面：每个分布都有几张“身份证”|前篇身份证表]] 里，这里不重复长篇公式，专门补上**生成画面**和**现实里到底拿来干嘛**：

| 分布 | 生成机制（story） | 真实使用例子（干嘛用的） |
|---|---|---|
| $\operatorname{Gamma}(a,\lambda)$ | 速率 $\lambda$ 的泊松过程里，等第 $a$ 个事件到达的总时间 $=a$ 段独立 $\operatorname{Expo}(\lambda)$ 之和（$a$ 为正整数时） | ① 交易所/客服里等第 $a$ 笔成交或来电的总耗时；② 贝叶斯统计里给未知到达率 $\lambda$ 做共轭先验（如估计每小时客流率） |
| $\chi^2_n$ | $n$ 个独立标准正态的平方和 $\sum_{j=1}^n Z_j^2\sim\operatorname{Gamma}(n/2,1/2)$（简短推导见下方折叠框与 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]] §2.4） | ① 正态样本方差的标准化量 $(n-1)S_n^2/\sigma^2\sim\chi^2_{n-1}$（$n\ge 2,\sigma>0$，直连图 4）；② $n$ 维标准高斯点到原点距离的平方 |
| $\operatorname{Beta}(a,b)$ | ① **银行–邮局**：银行耗时 $X\sim\operatorname{Gamma}(a,\lambda)$、邮局耗时 $Y\sim\operatorname{Gamma}(b,\lambda)$ 独立同速率，则银行耗时占比 $\frac{X}{X+Y}\sim\operatorname{Beta}(a,b)$ 且与 $X+Y$ 独立；② 未知概率 $p$ 的共轭先验；③ $a,b$ 为正整数时，$a+b-1$ 个 i.i.d. $\operatorname{Unif}(0,1)$ 中第 $a$ 小的 | ① 量化/互联网 A/B 测试里给未知胜率或点击率 $p$ 建先验，每多一次成功 $a+1$、每多一次失败 $b+1$；② 排名分位数位置分布；③ 两个独立等待耗时里前者占总耗时的比例 |
| $t_n$ | 独立的标准正态 $Z_0$ 除以 $\sqrt{W/n}$（$W\sim\chi^2_n$） | 当 $X_1,\dots,X_n$ i.i.d. $\mathcal N(\mu,\sigma^2)$（$n\ge 2,\sigma>0$）且按真均值 $\mu$ 中心化时，用样本标准差 $S$ 替代未知 $\sigma$ 的单样本 $t$ 统计量 $\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}$ |

> [!note]- 🔍 深入：为什么 $Z^2\sim\operatorname{Gamma}(1/2,1/2)$？〔编者补充〕
> 2(b) 整个银行–邮局论证都依赖 $Z_0^2\sim\operatorname{Gamma}(1/2,1/2)$，两条两行推导可以随时自己还原：
> - **CDF 求导**：对 $w>0$，$P(Z^2\le w)=P(\lvert Z\rvert\le\sqrt w)=2\Phi(\sqrt w)-1$。对 $w$ 求导得密度 $f_{Z^2}(w)=2\phi(\sqrt w)\cdot\frac{1}{2\sqrt w}=\frac{1}{\sqrt{2\pi}}w^{-1/2}e^{-w/2}\propto w^{\frac12-1}e^{-\frac12 w}$，正是 $\operatorname{Gamma}(\frac12,\frac12)$ 的核。
> - **MGF 验证**：对 $t<\frac12$，$E(e^{tZ^2})=\int_{-\infty}^\infty\frac{1}{\sqrt{2\pi}}e^{-\frac12(1-2t)z^2}\,dz=(1-2t)^{-1/2}=(1-t/\lambda)^{-a}$，对应 $a=\lambda=\frac12$。于是 $n$ 个独立 $Z_j^2$ 相加，MGF 变成 $n$ 次方 $(1-2t)^{-n/2}$，即 $\chi^2_n\sim\operatorname{Gamma}(n/2,1/2)$（详见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]] §2.4）。

**关于半整数形状的一句重要提醒。** 本题里 $Z_0^2\sim\operatorname{Gamma}(1/2,1/2)$，形状参数是 $1/2$ 而不是整数，所以不能硬说“等第半次到达”——没有半个顾客。

但**银行–邮局定理对任意正实数 $a,b>0$ 都成立**（2D 雅可比证明见 [[Stat110-03-Ch8-变量替换卷积与次序统计量#2.5 Bank–Post Office Story 与 Beta–Gamma 独立性（Ch 8.5）|Ch 8 讲义 §2.5]]）。如果想要直觉桥，可以记住练手 5.1：两份 $\operatorname{Gamma}(1/2,1/2)$ 加起来就是 $\chi^2_2=\operatorname{Expo}(1/2)$，刚好拼成一次到达；写证明时直接引用任意正实数版本的银行–邮局定理就行。

**方法一（银行–邮局定理，官方解法，零微积分）。**

1. **写出定义表示**：另取相互独立的 $Z_0\sim\mathcal N(0,1)$ 与 $W\sim\chi^2_n$，则 $T_n\stackrel{d}{=}\dfrac{Z_0}{\sqrt{W/n}}$。
2. **代数化简**：代入目标式，分子分母同乘 $W/n$：
   $$\frac{T_n^2}{n+T_n^2}\stackrel{d}{=}\frac{Z_0^2/(W/n)}{n+Z_0^2/(W/n)}=\frac{Z_0^2}{W+Z_0^2}=\frac{Z_0^2}{Z_0^2+W}.$$
3. **逐条核对银行–邮局定理前提**：
   - 分子 $Z_0^2\sim\chi^2_1=\operatorname{Gamma}\left(\frac12,\frac12\right)$；
   - 分母另一块 $W\sim\chi^2_n=\operatorname{Gamma}\left(\frac n2,\frac12\right)$；
   - 两块**相互独立**（由 $t_n$ 构造定义保证）；
   - 两块**速率相同**（都是 $\lambda=\frac12$）。
4. **得出结论**：由银行–邮局定理，
   $$\frac{T_n^2}{n+T_n^2}\sim\operatorname{Beta}\left(\frac12,\frac n2\right).$$

**方法二（高维球面方向几何视角，独立交叉验证）。** 令 $G=(Z_0,Z_1,\dots,Z_n)$ 为 $(n+1)$ 维独立标准正态向量，则 $U=\frac{Z_0^2}{Z_0^2+Z_1^2+\cdots+Z_n^2}=D_0^2$ 正是单位球面均匀方向向量 $D=G/\lVert G\rVert$ 的第 $0$ 个坐标平方！由高斯球对称性，方向 $D$ 与半径 $\lVert G\rVert$ 独立，所以对任意正整数 $k\ge 1$，

$$E(U^k)=\frac{E(Z_0^{2k})}{E(\lVert G\rVert^{2k})}=\prod_{j=0}^{k-1}\frac{1+2j}{n+1+2j}.$$

这精确等于 $\operatorname{Beta}(1/2,n/2)$ 的 $k$ 阶矩；有界区间 $[0,1]$ 上各阶矩唯一决定分布，于是再次验证了结论。

**特例快速自检**：$n=1$ 时 $T_1$ 是 Cauchy 分布，取独立 $Z_0,Z_1\sim\mathcal N(0,1)$ 有 $T_1^2/(1+T_1^2)\stackrel{d}{=}Z_0^2/(Z_0^2+Z_1^2)=\cos^2\Theta\sim\operatorname{Beta}(1/2,1/2)$（反正弦分布，均值 $1/2$）；$n=2$ 时 $\operatorname{Beta}(1/2,1)$ 的均值为 $\frac{1/2}{1/2+1}=\frac13$。

> [!verify]- 🔍 验算记录
> - `Fraction` 在 $n=1$ 至 $10$、$1000$ 组有理数上精确核对：在独立代表 $T_n=Z_0/\sqrt{W/n}$ 上，代数恒等式 $\frac{T_n^2}{n+T_n^2}=\frac{Z_0^2}{Z_0^2+W}$ 恒成立。
> - $n=1,2,3,5,10,30$ 下，球面方向法与 $\operatorname{Beta}(1/2,n/2)$ 前 12 阶矩完全相等；各 $30$ 万次 NumPy 模拟（独立种子 110）前四阶矩最大绝对误差 $<0.0006$。
> - 独立种子 110，$n=5$ 模拟均值 $0.1670$（理论 $1/6\approx 0.1667$）、方差 $0.0349$（理论 $0.0347$）；$n=2$ 错分母反例 $T_2^2/(1+T_2^2)$ 精确均值 $2-\frac\pi2\approx 0.4292$（模拟 $0.4297$），与 $\operatorname{Beta}(1/2,1)$ 的均值 $\frac13$ 明显偏离。

#### 以后如何避免

1. **先把旧账补清**：本周把 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思]] 的闭卷重做完整刷一遍，不能让同一块内容继续悬在 `mastery: 2`。
2. 记住每个分布时，强迫自己用一句话连着说出“**生成机制 + 一个真实使用例子**”（比如 Beta：银行耗时占比 / 策略胜率 $p$ 的先验）。
3. 题目出现 $t_n,\chi^2_n$ 且要求不用微积分，第一行立刻写构造定义式，绝不去找密度积分。
4. 套银行–邮局定理前，固定打三个勾：**独立？同速率？分子形状参数排第一？**

#### 练手题

**6.1**（story 优先：银行与邮局，带排队）你先去银行办一件事，耗时 $X\sim\operatorname{Expo}(\lambda)$；再去邮局，连你在内要等完 $3$ 段独立的 $\operatorname{Expo}(\lambda)$ 服务，耗时 $Y\sim\operatorname{Gamma}(3,\lambda)$；$X$ 与 $Y$ 独立。记 $B=X/(X+Y)$ 为银行占总时间的比例。
(a) $B$ 服从什么分布？均值是多少？
(b) 求 $P(B>1/2)$。
(c) 事后得知今天总共花了 $2$ 小时，这会改变你对 $B$ 的判断吗？
要求：全程不做积分，(b) 用均匀次序统计量的身份证（$n$ 个 i.i.d. $\operatorname{Unif}(0,1)$ 中第 $j$ 小的服从 $\operatorname{Beta}(j,n-j+1)$）。

**6.2**（几何 story 自检半整数形状）$Z_1,\dots,Z_5$ i.i.d. $\mathcal N(0,1)$。
(a) $W=\dfrac{Z_1^2}{Z_1^2+Z_2^2}$ 服从什么分布？利用“点 $(Z_1,Z_2)$ 的方向角在 $[0,2\pi)$ 上均匀”求 $P(W\le\frac14)$。
(b) $Q=\dfrac{Z_1^2+Z_2^2}{Z_1^2+\cdots+Z_5^2}$ 服从什么分布？均值是多少？再用对称性不查公式验证均值。

**6.3**（排雷：拆掉前提，看定理还成不成立）下面三处都想套“$A/(A+B)\sim\operatorname{Beta}$”。各指出哪条前提坏了；能修的把它修好。
(i) $X\sim\operatorname{Expo}(1)$ 与 $Y\sim\operatorname{Expo}(2)$ 独立，“所以 $X/(X+Y)\sim\operatorname{Beta}(1,1)$，即均匀”。
(ii) $X\sim\operatorname{Gamma}(2,1)$，$Y=X$，“所以 $X/(X+Y)\sim\operatorname{Beta}(2,2)$”。
(iii) $T_n\sim t_n$，$n\ge 2$，“把原题分母里的 $n$ 换成 $1$，$T_n^2/(1+T_n^2)$ 也是 Beta”。

> [!success]- 提示与答案
> **提示**：6.1 对称性看 $4$ 段独立 $\operatorname{Expo}(\lambda)$；(b) $\operatorname{Beta}(1,3)$ 是 $3$ 个均匀数里的最小值。6.2 (a) $W=\cos^2\Theta$；(b) 拆成前两项平方和与后三项平方和。6.3 (i) 竞争指数 $P(X<Y)=\frac{\lambda_X}{\lambda_X+\lambda_Y}$ 及缩放规则 $cX\sim\operatorname{Gamma}(a,\lambda/c)$；(iii) 看 $V_n/n$ 的速率。
> 
> **6.1**
> - (a) $X\sim\operatorname{Gamma}(1,\lambda)$ 与 $Y\sim\operatorname{Gamma}(3,\lambda)$ 独立同速率，由银行邮局定理得 $B\sim\operatorname{Beta}(1,3)$，均值 $\frac{1}{1+3}=\frac14$。（对称性核对：总时间是 $4$ 段 i.i.d. $\operatorname{Expo}(\lambda)$，每段占比同分布且和为 $1$，故每段均值 $\frac14$。）
> - (b) $\operatorname{Beta}(1,3)$ 是 $3$ 个 i.i.d. $\operatorname{Unif}(0,1)$ 里的最小值，所以 $P(B>\frac12)=P(\text{三个都}>\frac12)=(\frac12)^3=\frac18$。
> - (c) 不会。银行邮局定理的另一半说份额 $B$ 与总时间 $X+Y$ 独立（结果也与 $\lambda$ 无关）。
> - *验算*：独立种子 110，$10^6$ 次模拟，$P(B>1/2)=0.1251$，$E(B)=0.2501$，$\operatorname{corr}(B,X+Y)=-0.0015$。
> 
> **6.2**
> - (a) $Z_1^2,Z_2^2$ i.i.d. $\operatorname{Gamma}(1/2,1/2)$，故 $W\sim\operatorname{Beta}(1/2,1/2)$（正是原题 $n=1$ 特例）。$W=\cos^2\Theta\le\frac14\iff\lvert\cos\Theta\rvert\le\frac12$，对应 $\Theta\in[\frac\pi3,\frac{2\pi}{3}]\cup[\frac{4\pi}{3},\frac{5\pi}{3}]$，占整圈 $2\pi$ 的 $\frac13$，故 $P(W\le\frac14)=\frac13$。
> - (b) 分子 $\sim\chi^2_2=\operatorname{Gamma}(1,1/2)$，分母余下三项之和 $\sim\chi^2_3=\operatorname{Gamma}(3/2,1/2)$，独立同速率，故 $Q\sim\operatorname{Beta}(1,3/2)$，均值 $\frac{1}{1+3/2}=\frac25$。对称性验证：五个份额 $Z_i^2/\sum Z_k^2$ 同分布且和为 $1$，各自均值 $\frac15$，两项相加为 $\frac25$。
> - *验算*：独立种子 110，$10^6$ 次模拟，$P(W\le 1/4)=0.3333$，$E(Q)=0.4001$，$\operatorname{Var}(Q)=0.0685$（理论 $0.0686$）。
> 
> **6.3**
> - (i) **速率不同**。$P\big(\frac{X}{X+Y}\le\frac12\big)=P(X\le Y)=\frac{1}{1+2}=\frac13\ne\frac12$，不是均匀。修法：由缩放规则 $2Y\sim\operatorname{Expo}(1)$，与 $X$ 同速率，故 $\frac{X}{X+2Y}\sim\operatorname{Beta}(1,1)=\operatorname{Unif}(0,1)$。
> - (ii) **不独立**。比值恒为常数 $\frac12$，不是 Beta。
> - (iii) **速率不同，且 $n\ge 2$ 时不是任何 Beta 分布**（见例 6-1）。取独立代表 $T_n\stackrel{d}{=}Z_0/\sqrt{W/n}$（$Z_0\sim\mathcal N(0,1)$ 与 $W\sim\chi^2_n$ 独立），得 $D=\frac{T_n^2}{1+T_n^2}\stackrel{d}{=}\frac{Z_0^2}{Z_0^2+W/n}$，两块速率分别为 $\frac12$ 与 $\frac n2$，无法直接套银行邮局定理。记 $U=\frac{T_n^2}{n+T_n^2}\sim\operatorname{Beta}(\frac12,\frac n2)$，则 $D=\frac{nU}{1+(n-1)U}$；两端负矩阈值把可能的 Beta 参数锁定在 $(\frac12,\frac n2)$，但 $n\ge 2$ 时 $D>U$ a.s.，直接矛盾（若只排除 $\operatorname{Beta}(\frac12,\frac n2)$，有 $D>U$ a.s. 即可）。修法就是把分母里的 $1$ 改回原题的 $n$。
> - *验算*：独立种子 110，$10^6$ 次模拟：(i) 均值 $0.6139$（理论 $2-2\log 2\approx 0.6137$），修好后 $P(\le 0.3)=0.2999$；(iii) $n=2$ 时错写法在 $0.25,0.5,0.75$ 处经验 CDF 为 $0.378,0.578,0.774$（匹配 $\sqrt{w/(2-w)}$），正确写法为 $0.500,0.707,0.866$（匹配 $\sqrt w$）。

> [!remember] 一句话记住
> 见到 $t_n$、$\chi^2_n$ 且要求不用微积分，先写同分布表示 $T_n\stackrel{d}{=}Z_0/\sqrt{W/n}$（$Z_0\perp W\sim\chi^2_n$）；凑出 $\frac{A}{A+B}$ 后核对两块 Gamma 独立且同速率，直接套银行–邮局得 $\operatorname{Beta}(1/2,n/2)$。

---

## 通用下手章法：见到 n → ∞ 近似正态怎么拆

针对你在图 1 里提到面对 $n\to\infty$ 看是否近似正态分布不知从何下手的困惑，下面是一套固定三步法。把图 1、图 5、图 6 第 2(a) 题和所有同类题收进同一个框架：

1. **第一步（做表示）**：问“这个随机变量能不能写成（或同分布于）$n$ 个**固定分布**的 i.i.d. 积木之和？”如果是连乘，先取 $\log$ 变和；如果是比值，先上下同除 $n$ 变样本均值。
2. **第二步（查前提）**：确认本篇经典 i.i.d. CLT 的三条充分条件——每块积木具有**固定共同分布**（不随 $n$ 变）、彼此**独立**、方差满足 **$0<\sigma^2<\infty$**（逐行 i.i.d. 本身不足以直接套经典 CLT）。
3. **第三步（在已证明适用 CLT 的前提下写参数）**：算单块均值 $\mu$ 与方差 $\sigma^2$，写出标准化收敛 $\frac{S_n-n\mu}{\sigma\sqrt n}\xrightarrow{d}\mathcal N(0,1)$（注意单做标准化本身不能保证极限正态，必须先过前两步）；若题目要 $a_n,b_n$，直接写 $b_n=n\mu$、$a_n=\frac{1}{\sigma\sqrt n}$；若问近似分布，写未标准化的和 $S_n\approx\mathcal N(n\mu,n\sigma^2)$。

**常见可加族与变形速查清单**（看到左边题型信号，立刻套中间模板）：

| 题型信号 | 一句话拆法模板（story） | 近似正态参数（均值，方差） | 本篇出处 |
|---|---|---|---|
| $\operatorname{Bin}(n,p)$（固定 $0<p<1$，记 $q=1-p$） | $n$ 次独立试验成功总数 $=n$ 个独立 $\operatorname{Bern}(p)$ 之和 | $\mathcal N(np,\,npq)$ | 练 1.3 对比 |
| $\operatorname{Pois}(n)$ | 速率 $1$ 泊松过程 $[0,n]$ 切成 $n$ 段 $=n$ 个独立 $\operatorname{Pois}(1)$ 之和 | $\mathcal N(n,\,n)$ | 图 1 |
| $\operatorname{Gamma}(n,\lambda)$（正整数 $n$） | 等第 $n$ 次到达的总耗时 $=n$ 个独立 $\operatorname{Expo}(\lambda)$ 之和 | $\mathcal N(n/\lambda,\,n/\lambda^2)$ | 练 1.1 |
| $\chi^2_n$ | 构造定义是 $n$ 个独立 $Z_j^2$ 之和，$\sum Z_j^2\sim\operatorname{Gamma}(n/2,1/2)$（仅限偶数 $n=2m$ 时可改写为 $m$ 个独立 $\operatorname{Expo}(1/2)$ 之和） | $\mathcal N(n,\,2n)$ | 图 6 2(a)、练 5.1 |
| $\operatorname{NBin}(n,p)$（固定 $0<p<1$，记 $q=1-p$） | 等第 $n$ 次成功前的总失败数 $=n$ 个独立 $\operatorname{Geom}(p)$ 之和 | $\mathcal N(nq/p,\,nq/p^2)$ | 练 1.2 |
| 独立连乘 $X_0\prod_{j=1}^n Y_j$（$X_0>0$，正 i.i.d. 因子且 $0<\operatorname{Var}(\log Y_1)<\infty$） | CLT 只管和不管积：先取 $\log$ 变成 $\log X_0+\sum_{j=1}^n\log Y_j$ | $\log X_n\approx\mathcal N(\log X_0+nm,\,nv)$ | 图 5、练 4.1–4.3 |
| 均值之比 $\sum X_i/\sum Y_j$（各列可积 i.i.d.，分母极限 $\mu_Y\ne 0$） | 上下同除 $n$ 变样本均值比；问极限常数先用 SLLN，不急着上 CLT | 常数极限 $\mu_X/\mu_Y$（a.s.） | 图 2–3 |

---

## 专题：概率 1 的证明怎么写、怎么验

一般判断题的通用工具顺序已经写在 [[Stat 110 条件方差、不等式与估计量错题反思#专题：判断题工具箱（以 SP10 不等式第 1 题为样例）|上一篇的判断题工具箱]] 和 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#专题：判断“是否一定成立”与证明题|前篇的证明题专题]] 里，这里不重建。

顺着图 2 原话“没想到图三答案那样的解释, 这种解释真的是对的吗?”的疑问延伸，本专题集中回答一个常见难点（推测也是读懂这类证明的关键）：两个随机极限合并在一起，怎么判断这一步合法不合法？

**三步写清一个几乎必然（a.s.）收敛证明：**

1. **列事件**：把每个样本均值的 SLLN 结论写成明确事件 $A_k=\{\omega:\lim_{n\to\infty}\bar X^{(k)}_n(\omega)=\mu_k\}$，核对每个序列**内部** i.i.d. 与 $E\lvert X^{(k)}_1\rvert<\infty$。
2. **并集上界取交**：因为 $P\big((\bigcap A_k)^c\big)=P(\bigcup A_k^c)\le\sum P(A_k^c)=0$，所以 $P(\bigcap A_k)=1$（有限个乃至可数个都成立，**无需跨列独立**）。
3. **固定 $\omega$ 套微积分**：任取 $\omega\in\bigcap A_k$，此时每个随机序列都变成确定实数列，直接套数列极限的和、差、积、商与连续函数法则（商法则须核对分母极限 $\ne 0$）。

**验证别人的极限证明时，按顺序问四句：**

- 这步用的是哪种收敛（a.s.、依概率、还是依分布）？如果只是依分布收敛，绝不能拆开逐 $\omega$ 相加或相除。
- 把三步前提分开查：套经典 SLLN 的各条序列各自满足**列内 i.i.d. 且一阶绝对矩有限**吗？满概率事件取交本身不需要任何独立性，但别把“跨列不需独立”误听成“去掉列内独立还能套 SLLN”（去掉列内独立后不再保证结论成立）。
- 做除法时，有限 $n$ 的分母会为 $0$ 吗？分母的极限会为 $0$ 吗？
- 极限的常数能不能直接说成有限 $n$ 的期望？（不能，收敛和取期望交换顺序需要额外条件。）

**3 道快速判断题**（先自己判对错并说理由，再展开核对）：

**J1.** 设 $X_i$ i.i.d. 正值均值 $2$，$Y_j$ i.i.d. 正值均值 $3$，且两列相互独立。有人说：“由图 2 结论 $\frac{X_1+\cdots+X_n}{Y_1+\cdots+Y_n}\to\frac23$ a.s.，所以对任意有限 $n$，该比值的期望都等于 $\frac23$。”对吗？

**J2.** 设 $X_n\xrightarrow{d}\mathcal N(0,1)$，$Y_n\xrightarrow{P}2$（不假设 $X_n$ 与 $Y_n$ 独立；约定在 $Y_n=0$ 时将商定义为 $0$，或假设对每个 $n$ 都有 $P(Y_n\ne 0)=1$）。能否推出 $X_n/Y_n\xrightarrow{d}\mathcal N(0,1/4)$？如果把条件改成 $Y_n\xrightarrow{d}\mathcal N(2,1)$（同样不假设独立，并在 $Y_n=0$ 时将商定义为 $0$），还能推出 $X_n/Y_n$ 的极限分布吗？

**J3.** 把图 2 的条件改弱：只要求 $X_1,X_2,\dots$ 同分布于均值 $2$ 的正随机变量（**去掉序列内部独立**），同时设 $Y_j\equiv 3$。比值 $\frac{X_1+\cdots+X_n}{Y_1+\cdots+Y_n}$ 还会以概率 $1$ 收敛到 $\frac23$ 吗？

> [!success]- 提示与答案
> **J1 错。** 几乎必然收敛的极限值与有限 $n$ 时的期望值**不一定相等**（例如 $Y_j\equiv 3$ 为常数时等号成立，但一般不成立）。反例：取 $X_i$ 等概率取 $1,3$（均值 $2$），$Y_j$ 等概率取 $2,4$（均值 $3$），两列独立。$n=1$ 时 $E(X_1/Y_1)=E(X_1)E(1/Y_1)=2\cdot\frac12(\frac12+\frac14)=\frac34\ne\frac23$；$n=2$ 时精确算得 $E\big(\frac{X_1+X_2}{Y_1+Y_2}\big)=\frac{17}{24}\approx 0.7083\ne\frac23$。（其实因为 $1/y$ 严格凸，只要分母 $Y_j$ 不是常数且与 $X_i$ 独立，严格 Jensen 保证有限 $n$ 时恒有 $E(\sum X_i/\sum Y_j)>\frac23$，这正好接上上一篇 SP10 图 1！）
> 
> **J2 第一问对，第二问错。**
> - 第一问：当其中一个极限是**非零常数**（$Y_n\xrightarrow{P}2$）时，Slutsky 定理成立，**不需要** $X_n,Y_n$ 独立，故 $X_n/Y_n\xrightarrow{d}\frac12\mathcal N(0,1)=\mathcal N(0,1/4)$。（注意 $Y_n\xrightarrow{P}2$ 仍允许有限 $n$ 时 $P(Y_n=0)>0$，例如 $Y_n$ 以概率 $1/n$ 取 $0$、其余取 $2$ 仍依概率趋于 $2$；按题设约定 $Y_n=0$ 时商取 $0$ 或假设 $P(Y_n\ne 0)=1$，因 $P(Y_n=0)\to 0$，不影响极限分布。）
> - 第二问：两者都只是各自依分布收敛到非退化随机变量，不知道联合分布，无法确定 $X_n/Y_n$ 的极限分布。具体取 $Z\sim\mathcal N(0,1)$：相关构造 $X_n=Z,Y_n=2+Z$ 给出 $P(X_n/Y_n<0)=P(-2<Z<0)=\frac12-\Phi(-2)\approx 0.477$；独立构造 $X_n=Z,Y_n=2+Z'$（$Z'\sim\mathcal N(0,1)$ 独立于 $Z$）给出 $P(X_n/Y_n<0)=\frac12$；若奇偶 $n$ 交替使用这两种构造，商序列甚至没有极限分布。
> 
> **J3 错（不再保证收敛到 $\frac23$）。** 图 2 不需要的是**跨序列独立**（满概率交集无需任何独立性），但套用本题引用的 SLLN 需要各列内部独立且可积。反例：令所有 $X_i$ 都等于同一个随机变量 $U$（等概率取 $1$ 或 $3$），$Y_j\equiv 3$，则比值对所有 $n$ 恒为 $U/3$，以各 $1/2$ 概率永远等于 $1/3$ 或 $1$，不收敛到 $2/3$。（注意 J3 只说明去掉列内独立后不再保证结论，不是只要列内依赖就必不收敛：例如取公平 $U\in\{1,3\}$，令 $X$ 奇数项为 $U$、偶数项为 $4-U$，$Y_j\equiv 3$，虽依赖仍收敛到 $\frac23$。）

---

## 本次 Practice 11 考点与思想总览

按你的要求，把这套练习考的核心内容和思想收成五块，复习时可以一屏过一遍。

**1. LLN vs CLT 与三种收敛方式对照**（讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布#1. 随机变量序列的三种基本收敛模式|Ch 10 讲义 §2.2]]、[[PD-11-依概率收敛与强大数定律]]、[[PD-12-中心极限定理与置信区间假设检验]]）：

| 定理 / 概念 | 说的是什么 | 收敛方式 | 缩放尺度 | 什么时候用 | 能否直接逐 $\omega$ 做四则运算 |
|---|---|---|---|---|---|
| 弱大数定律（WLLN） | 对每个固定 $\varepsilon>0$，$\bar X_n$ 偏离 $\mu$ 超出 $\varepsilon$ 的概率趋于 $0$ | 依概率（$\xrightarrow{P}$） | 除以 $n$ | 证一致性、或配 Chebyshev 给有限 $n$ 尾界 | 不能直接逐 $\omega$，但连续函数可用连续映射 |
| 强大数定律（SLLN） | 概率为 $1$ 的样本轨迹上，$\bar X_n(\omega)\to\mu$ | 几乎必然（$\xrightarrow{\text{a.s.}}$） | 除以 $n$ | 证极限常数、比值极限、长期对数增长率 | **能**：取概率 $1$ 交集后固定 $\omega$ 套数列法则 |
| 中心极限定理（CLT） | 标准化后的部分和依分布趋于 $\mathcal N(0,1)$ | 依分布（$\xrightarrow{d}$） | $(S_n-n\mu)/(\sigma\sqrt n)$ | 求大 $n$ 近似分布、近似概率与分位数 | **不能**拆开直接加减乘除（极限为常数时用 Slutsky） |

强弱关系：$\text{a.s.}\implies\text{依概率}\implies\text{依分布}$（极限为常数时，依分布与依概率等价）。

**2. “$n\to\infty$ 求近似分布”三步思想。** 题目很少白送现成的 $X_1+\cdots+X_n$；核心思想是**拆积木**：把带参数 $n$ 的分布改写成 $n$ 块固定分布的 i.i.d. 之和（$\operatorname{Pois}(n)$、$\chi^2_n$、$\operatorname{Gamma}(n,\lambda)$、$\operatorname{NBin}(n,p)$），算单块均值与方差，最后标准化。

**3. 两类高频非线性套路。**

- **乘积变和**：复利、百分比涨跌、几何平均 $\to$ 先取 $\log$ 变成和 $\to$ 用 LLN 看长期走向、用 CLT 看对数分布；牢记算术期望 $E(\prod Y_j)$ 与典型路径 $e^{nE(\log Y_j)}$ 会严重背离。
- **比值与连续函数**：上下同除以 $n$ 凑出样本均值 $\to$ 对分子分母各自用 SLLN $\to$ 并集上界取交集 $\to$ 固定 $\omega$ 套普通数列法则。

**4. 多元正态（MVN）的核心思想。** 用“任意线性组合都是一元正态”定义 MVN，天然支持像 $(\bar X_n,X_1-\bar X_n,\dots,X_n-\bar X_n)$ 这种协方差阵奇异的退化向量；核心利器是**同一 MVN 向量里，跨块协方差为 $0$ 等价于整块独立**，进而推出独立向量的函数（如 $\bar X_n$ 与 $S_n^2$）也独立。

**5. 本篇核心分布血缘关系图**（记住这些箭头，就能不用微积分在分布之间自由跳转）：

```mermaid
flowchart LR
  Z["标准正态 Z ~ N(0,1)"] -->|"平方 Z²"| Chi1["χ²₁ = Gamma(1/2, 1/2)"]
  Chi1 -->|"n 个独立相加"| Chin["χ²ₙ = Gamma(n/2, 1/2)"]
  Expo["Expo(λ) = Gamma(1, λ)"] -->|"正整数 a 个独立相加"| Gam["X ~ Gamma(a, λ)"]
  Expo -->|"λ = 1/2"| Expo2["Expo(1/2)"] -->|"特例 n = 2（即 χ²₂）"| Chin
  Chin -->|"n → ∞ 标准化 (CLT)"| N01["N(0, 1)"]
  Z -->|"Z₀ / √(Vₙ/n), 独立"| Tn["Student tₙ"]
  Chin -->|"独立放入分母"| Tn
  Tn -->|"独立代表下 Tₙ² / (n + Tₙ²) = Z₀² / (Z₀² + Vₙ)"| Beta1["Beta(1/2, n/2)"]
  Gam -->|"独立 Y ~ Gamma(b, λ)，取 X / (X + Y)"| Beta2["Beta(a, b)"]
```

---

## 错误模式总表

先看原话里已经做到的三处：图 2 想到了上下同除以 $n$，图 4 自述做了出来，图 1 也已经摸到了“按可加性拆成 $n$ 个”的正确方向。结合原话，推测这次卡住的主要是**开头的建模第一步**和**“这一步为什么合法”的底气**，归纳成四条模式：

| # | 错误模式 | 出现在 | 误解 / 缺口本质 | 矫正动作与自检 |
|---|---|---|---|---|
| A | 不先做“表示”（**本篇主线**） | 图 1、图 5；图 6 2(a)(b)（推测） | 推测把 $\operatorname{Pois}(n)$、$X_n$、$\chi^2_n$、$t_n$ 当成现成黑盒，未先写成固定 i.i.d. 积木的和 / 积 / 比 | 动笔第一行强制写“它同分布于哪几个积木的组合？” |
| B | 收敛方式停在口号（与 SP10 图 2 同源，推测） | 图 2–3、图 1、图 5 延伸；[[Stat 110 条件方差、不等式与估计量错题反思#2｜图 2 · SP10 §2 第 3 题：样本均值落在 μ ± 2σ 内\|上次 SP10 图 2]] | 推测把 a.s. 收敛停留在口号印象，没落到事件 $A=\{\omega:\dots\}$ 与固定 $\omega$ 的普通数列，导致没想到图 3 的并集上界解释也不确定其是否成立 | 证 a.s. 必写事件 $A,B$ 再交集固定 $\omega$；区分 a.s. 与依分布的适用界限 |
| C | 定理前提没当清单核对 | 图 1、图 2–3、图 6（推测） | 推测未把每个定理依赖的精确条件逐条勾选（积木固定、三步各自前提、同速率；图 4 你自述做出，其联合正态前提一并收入核对清单） | 套定理前按“前提清单”逐条指着题干打钩，少一条立刻找反例 |
| D | 分布缺 story 与真实用例（**跨篇第二次**） | 图 6；[[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#先建立一个画面：每个分布都有几张“身份证”\|前篇 Beta–Gamma]] | 自述对 Gamma、Beta 不熟且缺使用例子与 story，推测因缺少生成画面和现实场景而难以认出 $\frac{A}{A+B}$ | 每个分布强绑“1 个生成机制 + 1 个真实用例”，先补刷前篇闭卷重做 |

---

## 可复用方法清单

下表同时作为本篇的 **story 清单**，每条配“题型信号 + 一句话模板”。

| story / 方法 | 题型信号 | 一句话模板 | 本篇出处 |
|---|---|---|---|
| 可加族拆 $n$ 块固定 i.i.d. + CLT | 参数含 $n$、问大 $n$ 近似正态或求 $a_n,b_n$ | “确认同分布于 $n$ 个固定共同分布、独立且 $0<\sigma^2<\infty$ 的积木之和（$\operatorname{Pois}(1)$、$\operatorname{Expo}(\lambda)$、$Z^2$、$\operatorname{Geom}(p)$），标准化后趋于 $\mathcal N(0,1)$，未标准化的和近似 $\mathcal N(n\mu,n\sigma^2)$” | 图 1、图 6 2(a)；练 1.1、1.2、5.1 |
| 连乘取 $\log$ + “一涨一跌”故事 | 百分比涨跌、复利、几何平均、问 $\log X_n$ | “先写 $X_n=X_0\prod Y_j$，取 $\log$ 变独立和；长期走向看 $E(\log Y)$（一涨一跌比较仅适用于等概率两点），对数分布看 CLT，不直接反算 $E(X_n)$” | 图 5；练 4.1–4.3 |
| 概率 $1$ 事件交集 + 固定 $\omega$ | with probability 1 + 样本均值比值 / 连续函数 | “各列分别用 SLLN 得概率 $1$ 事件 $A,B$，并集上界给 $P(A\cap B)=1$（无需任何独立性），固定 $\omega$ 套数列商法则（查分母极限 $\ne 0$）” | 图 2–3；练 2.1–2.3、专题 |
| MVN 分块不相关 $\Rightarrow$ 整块独立 | 正态样本证两个统计量独立 | “把统计量分别写成同一个联合正态向量两个线性块的函数，证跨块协方差为 $0$，推出整块独立再取函数” | 图 4；练 3.1–3.3 |
| 银行–邮局定理（Beta–Gamma） | $t_n,\chi^2_n$、without calculus、出现 $\frac{A}{A+B}$ | “先写定义式化出 $\frac{A}{A+B}$，确认 $A\sim\operatorname{Gamma}(a,\lambda)$、$B\sim\operatorname{Gamma}(b,\lambda)$ 独立且同速率，立得 $\operatorname{Beta}(a,b)$ 且与 $A+B$ 独立” | 图 6 2(b)；练 6.1–6.3 |
| $\chi^2_2=\operatorname{Expo}(1/2)$ 与球面方向对称 | 半整数形状直觉、二维或高维正态平方比 | “两份 $Z^2$ 凑成一次 $\operatorname{Expo}(1/2)$；高维标准高斯方向与半径独立，坐标平方占比即 Beta” | 图 6；练 5.1、6.2 |

---

## 下次动笔前先写的三行

> [!tip] 💡 动笔前先写三行：是什么积木、哪种收敛、前提齐不齐
> **为什么这次会卡住（推测）。** 从原话看，主要卡点往往不在背不出定理，而是跳过“给目标对象做表示”和“核对定理前提”，面对带参数 $n$ 或分布名的题不知如何破局。下次读完题，先在草稿纸最上面写完这三行再往下推：
> 
> 1. **它同分布于哪些 i.i.d. 积木的和、积或比？** 可加族先拆和，连乘先取 $\log$，$t_n$、$\chi^2_n$ 先写定义式，$A/(A+B)$ 先看是不是两个同速率 Gamma。
> 2. **题目问的是哪一层结论 / 哪种收敛？** 有限 $n$ 保证用不等式，极限常数用 SLLN，大 $n$ 形状用 CLT，精确分布找 story 或 MVN。
> 3. **我要套的定理有哪几条前提，题干各在哪里给了？** 直接套经典 i.i.d. CLT 的充分条件是固定共同分布、独立、$0<\sigma^2<\infty$（逐行 i.i.d. 本身不足）；图 2 三步前提分开核对——列内 i.i.d. 与可积用于 SLLN，满概率交集无需任何独立性，分母极限非 $0$ 用于商法则；MVN 要把统计量写成同一联合正态向量两个线性块的函数并证跨块协方差为零；银行邮局要独立且同速率。
> 
> **顺手反向读题**：题干里特意给出的“$\log X_n$”“without calculus”“vector $(\bar X_n,X_1-\bar X_n,\dots)$”，都是出题人放在路口的路标，先顺着路标走。

---

## 练习建议

你的长期目标是量化研究（QR）。这组题几乎每道都在量化面试和研究里直接出场：对数收益的波动拖累与凯利仓位（图 5）、大样本估计量一致性与抽样分布（图 2、图 4、图 6）、正态近似与误差尺度（图 1、图 6）。

**1. 复习节奏（每次 20–30 分钟）。** 以今天为第 1 天：

| 时间 | 内容 | 时长 |
|---|---|---|
| 第 1 天 | 合上笔记做开头的“闭卷重做”六题，只写“动笔前三行 + 核心推导”，核对每条前提 | 25 分钟 |
| 第 2 天 | **补刷旧账**：闭卷重做 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思]] 开头十题，重点练图 1–3 与图 9 的 story | 30 分钟 |
| 第 4 天 | 做本篇练手 1.3、2.3、3.3、4.2、6.1、6.3（专攻排雷和 story），不看提示先写完 | 30 分钟 |
| 第 7 天 | 做专题判断题 J1–J3；合书口述 Gamma、Beta、$\chi^2$、$t$ 各自“1 个故事 + 1 个真实用例” | 20 分钟 |
| 之后每周一次 | 从 Stat 110 习题里抽 2 道极限/分布题，动笔前强制写三行再解 | 25 分钟 |

**2. QR 实战小实验（图 5 股票题延伸）。** 亲手跑一遍 1000–5000 条几何随机游走路径（$n=250$ 个交易日），对比满仓 $f=1$、半仓 $f=1/2$ 和凯利仓位 $f=2/7$ 的算术均值与中位数：

```python
import math
import numpy as np

rng = np.random.default_rng(110)
n_days, n_paths = 250, 5000
for f in [1.0, 0.5, 2 / 7]:
    up = rng.random((n_paths, n_days)) < 0.5
    mult = np.where(up, 1 + 0.7 * f, 1 - 0.5 * f)
    W = np.prod(mult, axis=1)
    theory_mean = (1 + 0.1 * f) ** n_days
    theory_med = math.exp(n_days * 0.5 * math.log((1 + 0.7 * f) * (1 - 0.5 * f)))
    print(f"f={f:.3f} | 模拟均值={W.mean():.3g} (理论 {theory_mean:.3g}) | 模拟中位数={np.median(W):.3g} (理论 {theory_med:.3g})")
```

跑完重点看 $f=1$ 这一行：理论算术均值高达 $1.1^{250}\approx 2.23\times 10^{10}$，但 $5000$ 条真实模拟路径的平均资金在 $10^3$ 量级（种子 110 实测约 $921$，多批重跑约半数低于 $10^3$），而中位数精准跌到 $1.5\times 10^{-9}$——因为撑起理论均值的极端右尾路径在几千次模拟里极难抽到；把仓位降到 $f^*=2/7$ 后，中位数立刻反升到 $33.8$ 倍。

**3. 检验进步的标准。** 两周后闭卷重做本篇六题：每题第一行都能直接写出“积木表示”或“定义式”，图 2 能一口气讲透并集上界与固定 $\omega$，图 6 能用 30 秒脱口说出 Gamma、Beta、$\chi^2$、$t$ 各自的一个 story 和一个真实用例。做到后，把 frontmatter 里的 `mastery` 调到 `3`。

> [!note]- 待确认
> - **原稿与归属**：6 张原图全部为英文印刷体官方题目与官方解答截图，不含学习者手写解答或 AI 参考答案。图 4 具体完成方式（如是否独立完成、实际采用 Adam + 对称性还是双线性展开）以及图 6 第 2 题 (a) 的完成情况，原话未提，需你确认。
> - **题目出处说明**：依据 Stat 110 Fall 2011 官方 PDF（互联网档案馆存档版，共 24 页，按 Strategic Practice 11 题目 p1–4 → SP11 解答 p5–14 → Ultimate Homework 题目 p15–17 → 解答 p18–24 编排），图 1 为 SP11 §1 第 2 题 (a)，图 2–3 为 SP11 §1 第 4 题，图 4 为 SP11 §2 第 4 题，图 5 为 HW11 第 1 题 (a)，图 6 为 HW11 第 2 题 (a)(b)（页码详见导读表）。
> - **截图截断说明**：图 1 顶部残行（SP11 §1 第 1 题末尾）与图 3 底部残行均已据上述官方 PDF（互联网档案馆存档版）p1、p7 核对确认；图 3、图 4、图 5 截图里被截断之后的步骤由编者按数学推导补全，并在正文逐处标注。
> - **附件归档**：6 张题目原图已从源目录原始 PNG 复制为 `Attachments/stat110-sp11-limit-mvn-chisq-page-01.png` … `-06.png` 并嵌入正文。
> - **新起 topics**：frontmatter 中的 `[[Chi-Square Distribution]]` 与 `[[Student-t Distribution]]` 为本篇新起的英文 topic，vault 此前尚无同名或同义写法。
> - **小标题说明**：第 1–6 节内部的四个 `####` 小标题按模板固定写法保留（各节同名）；外部引用请链到各节的 `###` 标题。
