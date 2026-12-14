---
categories:
  - "[[Problems]]"
areas:
  - "[[Math]]"
course:
  - "[[Harvard Stat 110]]"
source: "Stat 110 Strategic Practice 10 & Penultimate Homework（Fall 2011）"
topics:
  - "[[Conditional Expectation]]"
  - "[[Adam-Eve Laws]]"
  - "[[Probability Inequalities]]"
  - "[[Law of Large Numbers]]"
  - "[[Central Limit Theorem]]"
  - "[[Mixture Distributions]]"
  - "[[Bayesian Estimation]]"
status: review
created: 2026-12-07
updated: 2026-12-07
error_types:
  - 概念理解偏差
  - 判断证明出错
  - 做复杂了
  - 想不到 story
mastery: 2
last_reviewed:
---

# Stat 110 条件方差、不等式与估计量｜错题反思

> [!example] ✍️ 闭卷重做
> - **图 1 · SP10 §2 第 1 题 (j)**：$X,Y$ 是独立同分布的正随机变量。在 $E(X/Y)$ 与 $\frac{EX}{EY}$ 之间填 $=$、$\le$、$\ge$ 或 ?（总相等填 $=$；左边总不超过右边填 $\le$，反之填 $\ge$；一般没有确定关系填 ?）→ [[#1｜图 1 · SP10 §2 第 1 题 (j)：E(X/Y) 与 EX/EY]]
> - **图 2 · SP10 §2 第 3 题**：$X_1,\dots,X_n$ 独立同分布，均值 $\mu$、方差 $\sigma^2$。给出一个具体的 $n$，保证样本均值落在真均值 $\mu$ 的 2 个标准差以内的概率至少为 $99\%$ → [[#2｜图 2 · SP10 §2 第 3 题：样本均值落在 μ ± 2σ 内]]
> - **图 3 · HW10 第 1 题**：Judit 一生参加 $N\sim\operatorname{Geom}(s)$ 场比赛（$P(N=k)=s(1-s)^k$，$k=0,1,2,\dots$），每场独立地以概率 $p$ 夺冠，$T$ 为她一生的夺冠次数。(a) 求 $T$ 的均值与方差；(b) 求 $T$ 的 MGF，并说出它的分布名和参数 → [[#3｜图 3 · HW10 第 1 题：Judit 的夺冠次数 T]]
> - **图 4 · HW10 第 3 题 (a)**：某股票低波动日的概率为 $p$、高波动日为 $q=1-p$，两种日子的涨跌幅分别服从 $\mathcal N(0,\sigma_1^2)$、$\mathcal N(0,\sigma_2^2)$，$\sigma_1<\sigma_2$。记 $X=I_1X_1+I_2X_2$，$I_1$ 是低波动日的指示变量，$I_2=1-I_1$，$X_j\sim\mathcal N(0,\sigma_j^2)$，$I_1,X_1,X_2$ 相互独立。用 Eve's law 与直接展开 $\operatorname{Cov}(I_1X_1+I_2X_2,\,I_1X_1+I_2X_2)$ 两种方法求 $\operatorname{Var}(X)$ → [[#4｜图 4 · HW10 第 3 题 (a)：正态混合的方差]]
> - **图 5 · HW10 第 4 题**：$X$ 与 $\theta$ 有联合分布，估计量 $\hat\theta$ 是 $X$ 的函数；$E(\hat\theta\mid\theta)=\theta$ 时称无偏，$E(\theta\mid X)=\hat\theta$ 时称 Bayes 估计。(a) $\hat\theta$ 无偏时，用 $\hat\theta$、$\theta$ 的边缘矩表示 $E(\hat\theta-\theta)^2$；(b) $\hat\theta$ 是 Bayes 估计时同问；(c) 证明两者不能同时成立，除非观测 $X$ 就能确切知道 $\theta$ → [[#5｜图 5 · HW10 第 4 题：无偏估计与 Bayes 估计]]
> - **图 6 · HW10 第 6 题**：民调中每一步从总体里等概率、有放回地抽一人，样本量为 $n$，$\hat p$、$p$ 分别是样本和总体中的支持比例。证明对任意 $c>0$，$P(\lvert\hat p-p\rvert>c)\le\frac{1}{4nc^2}$ → [[#6｜图 6 · HW10 第 6 题：民调支持比例的误差上界]]
> 
> 先别往下看，自己做一遍；做完更新 `last_reviewed`，做错就把 `mastery` 调低。

> [!tldr]- 📌 速览
> - 图 1、2、4 卡在同一步（图 6 做到了）：**把题里的组合量（商、样本均值、混合、比例）当成一个随机变量，或者在条件下把它当成常数**，然后再套工具。
> - 图 3、4、5 卡在“条件化时到底固定了谁”：随机个数的和要先对 $N$ 取条件，给定 $N$ 时 $T$ 是 $\operatorname{Bin}(N,p)$，对 $N$ 平均之后才是几何分布；以 $I_1$ 为条件后 $I_1$ 就是常数；无偏固定真值，Bayes 固定数据。
> - 图 1 是判断题：“一般 $E(X/Y)\ne EX/EY$”只排除了 $=$，排除不了 $\ge$。填 ? 之前，要拿出两个方向相反的反例。
> 
> | 节 | 错误 | 看到什么信号 | 对策 |
> |---|---|---|---|
> | 1 | 以为商的期望没法拆，填了 ? | 独立 / i.i.d.，式子能写成 $g(X)\,h(Y)$ | 先拆成独立因子之积，再对每个因子判凹凸用 Jensen |
> | 2 | 没把样本均值当随机变量，Chebyshev 套不上 | 要“具体的 $n$”“至少 $99\%$”，不给分布 | 写出 $E\bar X_n=\mu$、$\operatorname{Var}\bar X_n=\sigma^2/n$，对 $\bar X_n$ 用 Chebyshev |
> | 3 | 按定义硬算，做复杂了；把 $T\mid N$ 说成几何分布（实为 $\operatorname{Bin}(N,p)$） | 随机个数 $N$ 个独立项相加；问分布名 | 分两行写 $T\mid N\sim\operatorname{Bin}(N,p)$ 与 $T\sim\operatorname{Geom}(\theta)$；先对 $N$ 取条件（Adam、Eve、$E[M(t)^N]$），再找 W / L / R 的 story |
> | 4 | 以 $I_1$ 为条件后还在纠结两项独不独立 | $\operatorname{Var}(\cdot\mid Z)$；两个量通过同一个因子相关 | 把 $Z$ 当常数代进去；不相关只要 $\operatorname{Cov}=0$，不需要独立 |
> | 5 | （自述做下来）会算，但不懂两种条件化的方向 | $E(\cdot\mid\theta)$ 与 $E(\cdot\mid X)$ 同时出现 | 先问“固定谁、对谁平均”；用正态–正态例子定位 |
> | 6 | （做对）想到 $\hat p=X/n$ | 样本比例、民调误差 | 样本比例就是 Bernoulli 样本均值，和图 2 同一结构 |
> | 专题 | 判断题凭口号下结论 | “填 $=$、$\le$、$\ge$ 或 ?” | 按固定顺序试工具；填 ? 要两个方向的反例 |

> [!info] 本篇定位
> - **课程页**：[[Harvard Stat 110]]
> - **配套讲义**：
>   - [[Stat110-04-Ch9-条件期望与Adam-Eve法则]]（条件期望是随机变量、Eve's law、随机个数之和）
>   - [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]（Jensen、Markov、Chebyshev、弱大数定律、CLT）
>   - [[Stat110-02-Ch7-联合分布与多元正态]]（独立性判别、不相关与独立）
> - **辅助讲义**：[[PD-09-概率不等式与协方差相关系数]]、[[PD-11-依概率收敛与强大数定律]]
> - **课程导航**：[[Stat110-00-后半段学习导航与官方资源指南]]
> - **上次反思**：
>   - [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思]]（图 7 是商的期望判断题，图 11 是“把 $E(X\mid N)$ 里的 $N$ 当未知数”，都和本篇同一个卡点）
>   - [[Stat 110 指示变量、协方差与概率方法错题反思]]（指示变量拆分与协方差）
>   - [[Stat 110 第 5 次练习复盘与错题]]（无偏估计的构造）

六张图都是印刷体的题目截图，出自 Stat 110 Fall 2011 的 Strategic Practice 10（下称 SP10）和 Penultimate Homework（下称 HW10）。图 1、图 2 是 SP10 第 2 部分 Inequalities 的第 1 题 (j) 和第 3 题，图 3–6 依次是 HW10 第 1、3、4、6 题。图 2 和图 4 题号都是“3.”，但属于不同题组。

截图里没有你自己的解答。所以下文“你的做法”都从你的原话还原，原话没说到的细节标“推测”。

图 4、图 6 截图里带的解答是 Blitzstein 的**官方解答**，不是你写的，也不是 AI 写的；下文称“官方解答”，核对放在 `[!verify] 🔍 官方解答核对` 里。图 1 的题干前提、图 4 的 (b) 问、图 5 的 (a)(b)(c) 三问在截图里被截掉了，按原题 PDF（SP10 与 HW10 的题目和官方解答）补全，并在题目框里注明。

正文按图号编为第 1–6 节，练手题编号的第一位就是节号。第 6 节之后是“判断题工具箱”专题和“共同主线”，最后是四节跨题总结。

> [!verify]- 🔍 验算记录（全文）
> 全文的数值都用 Python（`fractions` 精确计算 + NumPy 模拟，种子 110，模拟次数见各处记录）核对过。模拟值只用来核对数量级，末位不当作精确相等：
> 
> - 图 1：$X,Y$ 独立同分布于 $\{1,2\}$ 时 $E(X/Y)=\frac98>1$；不独立的两个反例分别给出 $\frac58>\frac12$ 和 $\frac32<\frac53$。
> - 图 2：Chebyshev 给 $n=25$；CLT 近似给 $n\ge(2.5758/2)^2\approx1.66$，取 $n=2$；$\operatorname{Bern}(0.04)$、$n=2$ 时落在 $2\sigma$ 外的真实概率为 $0.0784$。
> - 图 3：$s=0.3$、$p=0.4$ 时，Adam/Eve 与 $\operatorname{Geom}(\theta)$ 的均值都是 $0.9333$、方差都是 $1.8044$，模拟 $0.9340$、$1.8057$；按定义求和的前四项与 $\theta(1-\theta)^k$ 在所列精度一致。
> - 图 4：$p=0.7$、$\sigma_1=1$、$\sigma_2=3$ 时 $\operatorname{Var}(X)=3.4$，模拟 $3.408$；$\operatorname{Cov}(I_1X_1,I_2X_2)$ 模拟值约 $-1\times10^{-6}$，两项同时非零的频率为 $0$；(b) 的超额峰度 $\frac{3\cdot0.21\cdot64}{3.4^2}\approx3.4879$。
> - 图 5：$\theta\sim\mathcal N(0,1)$、$X\mid\theta\sim\mathcal N(\theta,1)$ 时，$X$ 与 $X/2$ 的 MSE 理论为 $1$、$\frac12$，模拟 $0.99993$、$0.50043$。
> - 图 6：$\pm3\%$、$95\%$ 时 Chebyshev 给 $\frac{50000}{9}\approx5555.56\to5556$，CLT（取 $1.96$）给 $1067.11\to1068$；$n=20$、$p=\frac12$、$c=0.2$ 时精确概率 $\frac{5425}{131072}\approx0.0414\le\frac5{16}$。
> - 练手题的数值核对写在各自的答案里。

---

## 自我反思（原话）

> [!quote]- 原话（点开查看）
> ```
> 图一:没想到X, Y iid的话, E(X/Y)  = E(X)E(1/Y), 所以写的?
> 图二:看到sample mean就想到大数定理和中心极限定理, 但是这两个只描述了肯定会趋近, 却没有速度, 后来想到Cheby却没能把smaple mean当作随机变量看
> 图三:做复杂了, 没有想到T|N 几何分布的情况下拆成N份简单来算, 我是直接按照定义算得
> 图四:我在算Var(X|I1)的时候一直在考虑这时候I1X1和I2X2到底还独不独立, 因为我觉得知道前者的值是0的话, 后者就肯定是X2, 中间有相关性
> 图五:这道题我做下来没有大问题, 可是我却不太清楚他在讲什么, 感觉太抽象了, 我不是很能理解概念
> 图六:我想到了p hat当作 X / n, 觉得是一道好题所以放进来了
> ```

---

## 图 1

![[stat110-condvar-ineq-page-01.png]]

### 1｜图 1 · SP10 §2 第 1 题 (j)：E(X/Y) 与 EX/EY

> [!question] 题目
> **1.** Let $X$ and $Y$ be i.i.d. positive r.v.s, and let $c>0$. For each part below, fill in the appropriate equality or inequality symbol: write $=$ if the two sides are always equal, $\le$ if the lefthand side is less than or equal to the righthand side (but they are not necessarily equal), and similarly for $\ge$. If no relation holds in general, write ?.
> 
> **(j)** $E(X/Y)$ ___ $\frac{EX}{EY}$
> 
> 截图里完整可读的小问只有 (j)，上边缘有 (i) 的残迹。题干前提（$X,Y$ 独立同分布且为正，填 $=$、$\le$、$\ge$ 或 ?）据原题 PDF 补全；同组 (a)–(l) 见下文专题。

#### 我犯的错

原话：“没想到 X, Y iid 的话，$E(X/Y)=E(X)E(1/Y)$，所以写的 ?”。也就是你在空里填了 ?，正确答案是 $\ge$。

推测你当时的思路：记得“一般 $E(X/Y)\ne EX/EY$”，看到商就觉得期望拆不开，于是认定两边没有确定关系。

> [!wrong] 错在哪
> **误解的本质：把 $X/Y$ 看成一个拆不开的“商”，没看成两个独立因子的乘积 $X\cdot\frac1Y$。**
> 
> - $X$ 与 $Y$ 独立，所以 $X$ 与 $\frac1Y$ 也独立：独立随机变量的函数仍然独立，$g(X)$ 与 $h(Y)$ 独立。
> - 独立因子的乘积，期望可以拆：$E[g(X)h(Y)]=E\,g(X)\cdot E\,h(Y)$。于是 $E(X/Y)=EX\cdot E(1/Y)$。
> - 拆开之后只剩一个“函数的期望 vs 期望的函数”的比较：$E(1/Y)$ 对 $\frac1{EY}$。$\frac1y$ 在 $y>0$ 上凸，Jensen 给出 $E(1/Y)\ge\frac1{EY}$。
> 
> **这个错误的一般形式**：看到商、根号、对数这类“函数”，就以为期望没法拆，**没有先看它能不能写成独立因子的乘积**。
> 
> **判断上的第二个错**：“一般 $E(X/Y)\ne EX/EY$”只排除了 $=$，并没有排除 $\ge$。要填 ?，得拿出两个满足全部题设、方向相反的例子；i.i.d. 条件下这样的例子不存在。

> [!danger] ✗ 例 1-1（反例：去掉题设条件后才会真的变成 ?）
> 下面两个例子里 $X,Y$ 既不独立、也不同分布，所以它们不是原题的反例，只用来说明“?”是什么样子。设 $Y$ 等概率取 $1$ 或 $2$，$EY=\frac32$，$E(Y^2)=\frac52$。
> 
> - **$X=1/Y$**：$E(X/Y)=E(1/Y^2)=\frac12\left(1+\frac14\right)=\frac58$；$EX=\frac34$，$\frac{EX}{EY}=\frac12$。左边大。
> - **$X=Y^2$**：$E(X/Y)=EY=\frac32$；$\frac{EX}{EY}=\frac{5/2}{3/2}=\frac53$。左边小。
> 
> 两个方向都出现，所以“$X,Y$ 只是正的”时答案才是 ?。
> 
> 反过来，只去掉一个条件还不够：只要独立（不要求同分布），上面的拆分 + Jensen 照样成立；只要同分布（不要求独立），也能证出 $\ge$（专题练习 J1）。原题同时给了两个条件，答案更是 $\ge$。

> [!signal] 看到这些信号就想到
> - 题干有“independent / i.i.d.”，被期望的式子能写成 $g(X)\cdot h(Y)$：先拆成两个期望的乘积。
> - 要比较“函数的期望”和“期望的函数”：先判函数在取值范围上的凹凸，再用 Jensen。
> - 想填 ? 时：先写出两个满足**全部**题设、方向相反的例子；写不出来，就回去找证明。

#### 正确的思路和解法

**为什么会这么想。** 你记住的口号是对的，但它只是“两边不一定相等”。把它升级成“两边没有确定关系”，跳过了“题目为什么特意写 i.i.d.”这一问。这和 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#7｜图 7 · 某题 (b)：X、Y 独立同分布时 E(X/(X+Y)) 与 E(X)/E(X+Y)|上次图 7]] 是同一种错：同样是商的期望，同样凭印象下结论。

**完整解答。** 本节、练手 1.3 和专题里都设所写的期望有限，避免 $\frac{EX}{EY}$ 出现 $\frac\infty\infty$。$X,Y$ 独立，所以 $X$ 与 $\frac1Y$ 独立：

$$E\left(\frac XY\right)=E\left(X\cdot\frac1Y\right)=E(X)\,E\left(\frac1Y\right).$$

$g(y)=\frac1y$ 在 $y>0$ 上 $g''(y)=\frac2{y^3}>0$，是凸函数。Jensen 不等式给出 $E\left(\frac1Y\right)\ge\frac1{EY}$。又 $EX>0$，乘上去不改变方向：

$$E\left(\frac XY\right)=E(X)\,E\left(\frac1Y\right)\ge\frac{EX}{EY}.$$

所以填 $\ge$。$g$ 严格凸，等号只在 $Y$ 几乎处处为常数时成立；SP10 同节第 2 题 (a) 就是这个严格版本。

**另一种证法：对称性。** i.i.d. 时 $(X,Y)$ 可交换，即 $(X,Y)$ 与 $(Y,X)$ 同分布，所以 $E\frac XY=E\frac YX$。两者取平均，用 $\frac ab+\frac ba\ge2$（$a,b>0$，由 $(a-b)^2\ge0$），最后一步用同分布给出的 $EX=EY$：

$$E\left(\frac XY\right)=\frac12E\left(\frac XY+\frac YX\right)\ge1=\frac{EX}{EY}.$$

第二种证法只用到“可交换”（例如 i.i.d.），第一种只用到“独立”。注意边缘同分布推不出可交换：仅同分布只保证同一个函数的期望相同，如 $E\ln X=E\ln Y$（专题练习 J1 用的正是这一点）。原题两个条件都给了，任选一条路都能到 $\ge$。

**数值例子。** $X,Y$ 独立同分布、等概率取 $1$ 或 $2$：$E(X/Y)=\frac14\left(1+\frac12+2+1\right)=\frac98$，而 $\frac{EX}{EY}=1$。

> [!verify]- 🔍 验算记录
> - 精确枚举：$\{1,2\}$ 两点分布下 $E(X/Y)=\frac98$；例 1-1 的两个反例分别为 $\frac58$ 对 $\frac12$、$\frac32$ 对 $\frac53$。
> - 练手 1.2 模拟 $10^6$ 次：$E(X/Y)$ 模拟值 $0.50010$，理论 $\frac12$。

#### 以后如何避免

1. 判断题先把题干条件逐条列出（i.i.d.、为正、$c>0$），问每一条能换来什么工具：独立 → 乘积期望可拆；可交换（例如 i.i.d.）→ 交换 $X,Y$ 的对称；仅同分布 → 同一函数的期望相同；为正 → $\frac1y$、$\ln y$ 有定义、Markov 能用。
2. 看到商，先改写成乘积 $X\cdot\frac1Y$，再问两个因子是否独立。
3. 填 ? 之前，写出两个满足全部题设、方向相反的具体例子。只说明“不一定相等”，只能排除 $=$。

#### 练手题

1.1 $X,Y$ 独立同分布、为正且不是常数。在 $E(X/Y)\,E(Y/X)$ 与 $1$ 之间填 $=$、$\le$、$\ge$ 或 ?，并说明理由。

1.2 $X\sim\operatorname{Expo}(1)$ 与 $Y\sim\operatorname{Gamma}(3,1)$ 独立。不用二重积分，求 $E(X/Y)$，并和 $\frac{EX}{EY}$ 比较。

1.3 $X,Y$ 为正、相互独立但**不同分布**。$E(X/Y)$ 与 $\frac{EX}{EY}$ 的关系还成立吗？

> [!success]- 提示与答案
> **1.1** 填 $\ge$（这里其实严格 $>$）。i.i.d. 时 $E(X/Y)=E(Y/X)=EX\cdot E(1/X)$，由 Jensen 且 $X$ 不是常数，$E(1/X)>\frac1{EX}$，所以每一项都 $>1$，乘积 $>1$。（$\{1,2\}$ 两点分布下乘积为 $\left(\frac98\right)^2=\frac{81}{64}$。）SP10 同节第 2 题 (b) 证明了不要求 i.i.d. 的版本：两个正随机变量只要不互为常数倍，乘积就 $>1$。
> 
> **1.2** 独立拆分：$E(X/Y)=EX\cdot E(1/Y)=1\cdot E(1/Y)$。$\operatorname{Gamma}(a,1)$ 有 $E(1/Y)=\frac{\Gamma(a-1)}{\Gamma(a)}=\frac1{a-1}$（$a>1$），$a=3$ 时为 $\frac12$。所以 $E(X/Y)=\frac12>\frac13=\frac{EX}{EY}$。（模拟 $0.50010$。）
> 
> **1.3** 仍然 $\ge$。第一种证法只用到独立：$E(X/Y)=EX\cdot E(1/Y)\ge\frac{EX}{EY}$，与 $X$、$Y$ 是否同分布无关。

> [!remember] 一句话记住
> 独立时先把商拆成 $EX\cdot E(1/Y)$，再对 $\frac1y$ 用 Jensen，得 $\ge$；“一般不相等”只能排除 $=$，填 ? 需要两个方向相反的反例。

---

## 图 2

![[stat110-condvar-ineq-page-02.png]]

### 2｜图 2 · SP10 §2 第 3 题：样本均值落在 μ ± 2σ 内

> [!question] 题目
> **3.** For i.i.d. r.v.s $X_1,\dots,X_n$ with mean $\mu$ and variance $\sigma^2$, give a value of $n$ (as a specific number) that will ensure that there is at least a $99\%$ chance that the sample mean will be within $2$ standard deviations of the true mean $\mu$.

#### 我犯的错

原话：“看到 sample mean 就想到大数定理和中心极限定理，但是这两个只描述了肯定会趋近，却没有速度，后来想到 Cheby 却没能把 smaple mean 当作随机变量看”。这题没有做出来。

> [!success] ✓ 你做对的
> - **“LLN 和 CLT 只说趋近、不给速度”这个判断是对的。** 弱大数定律只说 $n\to\infty$ 时 $P(\lvert\bar X_n-\mu\rvert>\varepsilon)\to0$，不告诉你 $n=25$ 时有多大。CLT 给出了 $\sigma/\sqrt n$ 这个尺度，但它是近似，不是有限 $n$ 下的保证（误差有多大要另用 Berry–Esseen 定理去界）。
> - **想到 Chebyshev，方向也是对的。** 题目要的正是一个不依赖分布、对具体 $n$ 成立的界。

> [!wrong] 错在哪
> **误解的本质：把 Chebyshev 当成只能用在“一个 $X_i$”上的工具，没意识到 $\bar X_n$ 本身就是一个随机变量。**
> 
> - $\bar X_n=\frac{X_1+\dots+X_n}{n}$ 是 $X_1,\dots,X_n$ 的函数，所以它是随机变量，有自己的均值和方差：$E\bar X_n=\mu$，$\operatorname{Var}\bar X_n=\frac{\sigma^2}{n}$（独立时方差可加）。
> - Chebyshev 对**任何**方差有限的随机变量都成立，当然也对 $\bar X_n$ 成立。
> - 你心里的 $\bar X_n$ 是“数据算出来的那个平均数”，是一个结果，而不是一个有分布的对象。教材里 Chebyshev 的例子又大多是单个随机变量，这一步就卡住了。

> [!signal] 看到这些信号就想到
> - 题目要“具体的 $n$”“至少 $99\%$”“保证”，又不给分布：用不依赖分布的界，首选 Chebyshev。
> - 看到 sample mean、sample proportion、Monte Carlo 估计：第一句先写“它是随机变量，$E=$ ?，$\operatorname{Var}=$ ?”。

#### 正确的思路和解法

**把三件事连起来。** 你想到的 LLN、“速度”和 Chebyshev，其实是同一件事。弱大数定律的标准证明就是对 $\bar X_n$ 用一次 Chebyshev：

$$P(\lvert\bar X_n-\mu\rvert>\varepsilon)\le\frac{\operatorname{Var}\bar X_n}{\varepsilon^2}=\frac{\sigma^2}{n\varepsilon^2}\to0.$$

右边的 $\frac{\sigma^2}{n\varepsilon^2}$ 就是你要的“速度”：对每个固定的 $\varepsilon>0$，尾概率的上界是 $O(1/n)$，真实尾概率可能衰减得更快。讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布#2. 弱大数定律（WLLN）与 Chebyshev 一步完整证明|Ch 10 讲义 §2.2 第 2 点]]。

**完整解答。** 设 $\sigma>0$（$\sigma=0$ 时 $\bar X_n=\mu$ 几乎处处，任何 $n$ 都行）。要找 $n$ 使 $P(\lvert\bar X_n-\mu\rvert>2\sigma)\le0.01$。对随机变量 $\bar X_n$ 用 Chebyshev：

$$P(\lvert\bar X_n-\mu\rvert>2\sigma)\le\frac{\operatorname{Var}\bar X_n}{(2\sigma)^2}=\frac{\sigma^2/n}{4\sigma^2}=\frac1{4n}.$$

令 $\frac1{4n}\le0.01$，得 $n\ge25$。所以取 $n=25$（更大的 $n$ 也行）。

**容易读错的地方。** 题里的“2 个标准差”指单个 $X_i$ 的 $\sigma$，容许偏差是固定的 $2\sigma$。如果读成 $\bar X_n$ 的标准差 $\frac{\sigma}{\sqrt n}$，Chebyshev 给出的上界是 $\frac{\sigma^2/n}{4\sigma^2/n}=\frac14$，与 $n$ 无关，这个界给不出 $99\%$。正态样本的实际覆盖率对所有 $n$ 都是 $0.9545$，所以不存在统一保证的 $n$（练手 2.3）。

**和 CLT 近似对比。** 若按 CLT 把 $\bar X_n$ 当成 $\mathcal N\left(\mu,\frac{\sigma^2}n\right)$，要 $P(\lvert Z\rvert\le2\sqrt n)\ge0.99$，即 $2\sqrt n\ge2.5758$，$n\ge1.66$，取 $n=2$。两者差了约 12 倍。

差这么多不是 Chebyshev 太笨，而是两者回答的问题不同：CLT 的 $n=2$ 只是近似，对某些分布会失败。下面的例子说明它不是保证。

> [!danger] ✗ 例 2-1（反例：CLT 给出的 $n=2$ 不是保证）
> 取 $X_i\sim\operatorname{Bern}(0.04)$，$\mu=0.04$，$\sigma=\sqrt{0.04\cdot0.96}\approx0.196$，$2\sigma\approx0.392$。
> 
> $n=2$ 时 $\bar X_2\in\{0,\frac12,1\}$。只要至少一次成功，$\bar X_2\ge\frac12$，偏差 $\ge0.46>0.392$。所以
> 
> $$P(\lvert\bar X_2-\mu\rvert>2\sigma)=1-0.96^2=0.0784>0.01.$$
> 
> CLT 的近似在这个偏斜的分布上严重失准。换成 $n=25$，同一个概率约为 $1.1\times10^{-9}$，满足 Chebyshev 的保证。

> [!verify]- 🔍 验算记录
> - $z_{0.995}=2.5758$，$(2.5758/2)^2=1.6587$。
> - $\operatorname{Bern}(0.04)$：$n=2$ 时精确概率 $0.0784$；$n=25$ 时对二项分布逐项求和得 $1.11\times10^{-9}$。

#### 以后如何避免

1. 统计量（样本均值、样本比例、估计量）一出现，先在旁边写一行“$E=$ ___，$\operatorname{Var}=$ ___”。
2. 区分“近似”和“保证”：要“保证”“至少”“对所有分布”时用不等式；要“大约多少”时才用 CLT。
3. 读清“几个标准差”是谁的标准差：单个 $X$ 的 $\sigma$，还是 $\bar X_n$ 的 $\sigma/\sqrt n$。

#### 练手题

2.1 同样的设定，要保证 $\bar X_n$ 落在 $\mu\pm0.5\sigma$ 内的概率至少 $95\%$。用 Chebyshev 求 $n$，再和 CLT 近似比较。

2.2（Monte Carlo）$U_1,\dots,U_n$ 独立同分布于 $U$，用 $\hat I=\frac1n\sum g(U_i)$ 估计 $E\,g(U)$，已知 $0\le g\le1$。要保证 $P(\lvert\hat I-E\,g(U)\rvert>0.01)\le0.05$，$n$ 取多少够用？

2.3 若把题里的“2 个标准差”读成 $\bar X_n$ 的标准差 $\frac{\sigma}{\sqrt n}$，Chebyshev 能保证什么？数据是正态时，这个概率的真实值是多少？

> [!success]- 提示与答案
> **2.1** $P(\lvert\bar X_n-\mu\rvert>0.5\sigma)\le\frac{\sigma^2/n}{0.25\sigma^2}=\frac4n\le0.05$，得 $n\ge80$。CLT 近似：$0.5\sqrt n\ge1.96$，$n\ge15.37$，取 $16$。
> 
> **2.2** $\hat I$ 是随机变量，$E\hat I=E\,g(U)$，$\operatorname{Var}\hat I=\frac{\operatorname{Var}g(U)}{n}$。取值在 $[0,1]$ 的随机变量方差至多 $\frac14$（与图 6 的 $p(1-p)\le\frac14$ 同理）。Chebyshev：$\frac{1/4}{n\cdot0.01^2}\le0.05$，得 $n\ge50000$。这就是 Monte Carlo 误差 $O(1/\sqrt n)$ 的一个保证版，讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布#2.2 大数定律（Law of Large Numbers, LLN）|Ch 10 讲义 §2.2]] 第 4 点。
> 
> **2.3** 上界变成 $\frac{\sigma^2/n}{4\sigma^2/n}=\frac14$，只能保证概率至少 $75\%$，而且与 $n$ 无关，增加样本也没用。正态数据下 $\frac{\bar X_n-\mu}{\sigma/\sqrt n}\sim\mathcal N(0,1)$，真实概率恒为 $P(\lvert Z\rvert\le2)\approx0.9545$，永远到不了 $99\%$。

> [!remember] 一句话记住
> 样本均值本身是随机变量（$E=\mu$，$\operatorname{Var}=\sigma^2/n$），对它用 Chebyshev 就是弱大数定律的证明，也正好给出“速度”；要保证用 Chebyshev，CLT 只是近似。

---

## 图 3

![[stat110-condvar-ineq-page-03.png]]

### 3｜图 3 · HW10 第 1 题：Judit 的夺冠次数 T

> [!question] 题目
> **1.** Judit plays in a total of $N\sim\operatorname{Geom}(s)$ chess tournaments in her career. Suppose that in each tournament she has probability $p$ of winning the tournament, independently. Let $T$ be the number of tournaments she wins in her career.
> 
> (a) Find the mean and variance of $T$.
> 
> (b) Find the MGF of $T$. What is the name of this distribution (with its parameters)?

**约定。** 设 $0<s\le1$、$0\le p\le1$，下文记 $q=1-p$。Blitzstein 的 $\operatorname{Geom}(s)$ 从 $0$ 开始数：$P(N=k)=s(1-s)^k$，$k=0,1,2,\dots$，它数的是“第一次成功之前的失败次数”。所以 $EN=\frac{1-s}s$，$\operatorname{Var}N=\frac{1-s}{s^2}$。

$N$ 的概率母函数（PGF）是 $G_N(z)=E(z^N)=\frac{s}{1-(1-s)z}$（$\lvert(1-s)z\rvert<1$）。令 $z=e^t$ 得 MGF $M_N(t)=G_N(e^t)=\frac{s}{1-(1-s)e^t}$。有的教材的几何分布从 $1$ 开始数（First Success），均值是 $\frac1s$，两者别混。

#### 我犯的错

原话：“做复杂了，没有想到 T|N 几何分布的情况下拆成 N 份简单来算，我是直接按照定义算得”。你已确认，原话里的“T|N 几何分布”意思是“给定 $N$ 时，$T$ 服从几何分布”。这句话本身不成立：给定 $N=n$，$T=I_1+\dots+I_n$ 是 $n$ 个独立 $\operatorname{Bern}(p)$ 之和，所以 $T\mid N\sim\operatorname{Bin}(N,p)$。几何分布出现在两处：一是 $N$ 本身（$\operatorname{Geom}(s)$），二是对 $N$ 平均之后 $T$ 的边缘分布（$\operatorname{Geom}(\theta)$，见 (b)）。你说的“拆成 N 份”，拆出来的正是二项分布。推测是把这三个分布混在了一起：$N$ 的 $\operatorname{Geom}(s)$、$T\mid N$ 的 $\operatorname{Bin}(N,p)$、$T$ 的 $\operatorname{Geom}(\theta)$。

推测你的做法：先用全概率写出 $P(T=k)=\sum_{n\ge k}\binom nk p^kq^{n-k}\cdot s(1-s)^n$，求和得到分布或 MGF，再求均值和方差。

> [!success] ✓ 你做对的
> - 按定义从 $P(T=k)$ 出发，这条路是对的，而且能算到底（推测你已算出结果；下文“正确的思路和解法”把它完整写了一遍）。
> - 你自己点出了缺的那一步：“拆成 N 份简单来算”。这正是题解的做法，只是拆完得到的是二项分布，不是几何分布（见下）。

> [!wrong] 错在哪
> **一个概念混淆，再加上缺了两条更短的路。**
> 
> - **条件分布和边缘分布混了**：原话说给定 $N$ 时 $T$ 是几何分布，实际上 $T\mid N\sim\operatorname{Bin}(N,p)$。几何分布是边缘分布 $P(T=k)=\sum_n P(T=k\mid N=n)\,P(N=n)$，要对 $N$ 平均之后才出现。一个快速检查：给定 $N=n$ 时 $T$ 只能取 $0,\dots,n$，而几何分布在每个非负整数上都有正概率，所以 $T\mid N$ 不可能是几何分布。这和上次图 11 把被条件化的 $N$ 当未知数是同一类问题：给定之后是什么、平均之后又是什么，没有分开写。
> - **结构归约**：给定 $N=n$ 时，$T=I_1+\dots+I_n$ 是 $n$ 个独立 $\operatorname{Bern}(p)$ 之和，即 $T\mid N\sim\operatorname{Bin}(N,p)$。之后 Adam、Eve、MGF 都只要一行。
> - **story**：题目问“分布名”，最适合的是 W / L / R 竞争的 story，一句话就得到 $T\sim\operatorname{Geom}\left(\frac{s}{s+(1-s)p}\right)$。
> 
> 你的长期习惯是选“保证能走通”的定义 + 求和 / 积分 / 递推。它可靠，但长，而且看不出结构。和 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#11｜图 11 · 第 7 题：室友对与条件期望 E(X｜N)|上次图 11]] 一样，“对 $N$ 取条件”还没变成反射。

> [!signal] 看到这些信号就想到
> - “随机个数 $N$ 个独立项相加”：先对 $N$ 取条件。均值用 Adam，方差用 Eve，MGF 写成 $E[M(t)^N]$。
> - 刚写下“$T\mid N\sim$ ___”：检查取值范围。给定 $N=n$ 时 $T\le n$，条件分布必须落在 $0,\dots,n$ 上；“分布名”问的是不带 $N$ 的 $T$。
> - 题目要“分布名”：找 story。两种结果竞争、一直进行到某个“终止”事件，数终止之前某种结果的个数，就是几何分布。

#### 正确的思路和解法

**路线一：对 $N$ 取条件（题解）。** 给定 $N=n$，把 $T$ 拆成 $n$ 场是否夺冠的独立指示变量之和 $I_1+\dots+I_n$，这就是原话里的“拆成 N 份”。所以 $T\mid N\sim\operatorname{Bin}(N,p)$（是二项分布，不是原话里的几何分布；几何分布要到 (b) 对 $N$ 平均之后才出现），$E(T\mid N)=Np$，$\operatorname{Var}(T\mid N)=Npq$。

$$E(T)=E\big(E(T\mid N)\big)=p\,EN=\frac{p(1-s)}{s}.$$

$$
\begin{aligned}
\operatorname{Var}(T)&=E\big(\operatorname{Var}(T\mid N)\big)+\operatorname{Var}\big(E(T\mid N)\big)=pq\,EN+p^2\operatorname{Var}N\\
&=\frac{pq(1-s)}{s}+\frac{p^2(1-s)}{s^2}=\frac{p(1-s)\big(s+(1-s)p\big)}{s^2}.
\end{aligned}
$$

MGF 同样先对 $N$ 取条件。给定 $N$，$T$ 是 $N$ 个独立 $\operatorname{Bern}(p)$ 之和，独立和的 MGF 等于单个 Bernoulli MGF $pe^t+q$ 的 $N$ 次方：$E(e^{tT}\mid N)=(pe^t+q)^N$。因为 $pe^t+q>0$，把它当作 $z$ 代入 $N$ 的 PGF $G_N(z)$：

$$M_T(t)=E\big[(pe^t+q)^N\big]=\frac{s}{1-(1-s)(pe^t+q)}.$$

记 $h=(1-s)p$、$a=s+h$、$\theta=\frac sa$，则 $1-\theta=\frac{h}{a}$。分母 $1-(1-s)q-(1-s)pe^t=a-he^t$，上下同除以 $a$：

$$M_T(t)=\frac{\theta}{1-(1-\theta)e^t},\qquad t<-\ln(1-\theta)=\ln\frac{s+h}{h}\quad(h>0).$$

这正是 $\operatorname{Geom}(\theta)$ 的 MGF，所以 $T\sim\operatorname{Geom}\left(\frac{s}{s+(1-s)p}\right)$。$h=0$（即 $p=0$ 或 $s=1$）时 $\theta=1$，$T\equiv0$，$M_T(t)=1$ 对全部实数 $t$ 成立，不会出现 $\ln0$。用几何分布的公式回代：$ET=\frac{1-\theta}{\theta}=\frac{(1-s)p}{s}$，$\operatorname{Var}T=\frac{1-\theta}{\theta^2}$，和 (a) 一致。

**路线二：story（题解附的证明）。** 想象 Judit 在**每场比赛之前**先以概率 $s$ 决定退役（退役就不再参赛）。于是她的职业生涯是一串独立的结果，每一步是：

- R（退役），概率 $s$；
- W（参赛并夺冠），概率 $(1-s)p$；
- L（参赛未夺冠），概率 $(1-s)q$。

序列在第一个 R 处结束。R 之前的参赛场数是“第一次 R 之前的非 R 次数”，正好是 $\operatorname{Geom}(s)$，和题设的 $N$ 同分布；每场参赛独立地以 $p$ 夺冠，也和题设一致。

$T$ 是第一个 R 之前 W 的个数，L 对它没有影响，可以删掉。删掉 L 后剩下的序列仍然独立同分布，每一项是 R 的概率为 $\frac{s}{s+(1-s)p}=\theta$。“数第一个 R 之前的 W”就是从 $0$ 开始数的几何分布，所以 $T\sim\operatorname{Geom}(\theta)$。∎

**路线三：按定义求和（按原话“按照定义算”还原，展开细节为推测）。** 对 $k\ge0$，令 $n=k+m$：

$$
\begin{aligned}
P(T=k)&=\sum_{n\ge k}\binom nk p^kq^{n-k}\,s(1-s)^n=s\big(p(1-s)\big)^k\sum_{m\ge0}\binom{m+k}{k}\big(q(1-s)\big)^m\\
&=\frac{s\,\big(p(1-s)\big)^k}{\big(1-q(1-s)\big)^{k+1}}=\frac sa\left(\frac{p(1-s)}{a}\right)^k=\theta(1-\theta)^k.
\end{aligned}
$$

这里用到负二项级数 $\sum_{m\ge0}\binom{m+k}{k}x^m=\frac1{(1-x)^{k+1}}$（$\lvert x\rvert<1$；由 $\frac1{1-x}$ 求 $k$ 次导得到，也可由负二项 PMF 之和为 $1$ 得到），以及 $1-q(1-s)=s+p(1-s)=a$。

**三条路各自什么时候省事。**

- 按定义求和：这里能走通，是因为交换求和后正好是负二项级数。$N$ 换成别的分布（例如泊松，见练手 3.2）级数就不一定这么好求；只要 $P(T=0)$ 这样的单点值时，它反而最快（练手 3.3）。
- 对 $N$ 取条件：只要求均值、方差，不必先求分布，永远是首选。讲义见 [[Stat110-04-Ch9-条件期望与Adam-Eve法则#1. 严格设定与核心适用前提|Ch 9 讲义 §2.5 第 1 点]]。
- story：题目问分布名时最快，而且顺带解释了“为什么是几何分布”。

**和 SP10 §1 第 4 题（邮件）对照。** 邮件一封封到达，间隔独立同 $\operatorname{Expo}(\lambda)$（$\lambda>0$），每封独立地以概率 $p$（$0<p\le1$）不是垃圾邮件，且标签与到达间隔独立，求第一封非垃圾邮件的到达时刻 $X$。两题都是“随机个数的项求和”：本题是 $N$ 个 Bernoulli 之和，邮件题是 $N$ 个指数间隔之和（$N$ 是数到第一封非垃圾邮件为止的封数，含它本身）。做法也一样：先对 $N$ 取条件，MGF 写成 $E[M_1(t)^N]$，最后认出分布名（邮件题是 $\operatorname{Expo}(p\lambda)$，见练手 3.1）。

> [!verify]- 🔍 验算记录
> - $s=0.3$、$p=0.4$：$\theta=0.51724$；Adam/Eve 给 $ET=0.93333$、$\operatorname{Var}T=1.80444$，与 $\frac{1-\theta}\theta$、$\frac{1-\theta}{\theta^2}$ 一致；模拟 $10^6$ 次得 $0.93405$、$1.80569$，$P(T=0)$ 模拟 $0.51723$。
> - 按定义求和（截断到 $n<400$）的 $P(T=k)$，$k=0,1,2,3$ 分别为 $0.51724$、$0.24970$、$0.12055$、$0.05819$，与 $\theta(1-\theta)^k$ 在所列精度一致；解析上的相等来自路线三的无限级数。
> - $M_T(0.1)$：公式 $1.10884$，模拟 $1.10893$。

#### 以后如何避免

1. 动笔前问：这个量是不是“随机个数的项之和”？是就先写“给定 $N$，$T\mid N\sim$ ___”。
2. 条件分布和边缘分布各写一行：$T\mid N\sim\operatorname{Bin}(N,p)$ 里有 $N$，$T\sim\operatorname{Geom}(\theta)$ 里没有。写完用取值范围检查一下条件分布。
3. 只要均值和方差时，不先求分布。
4. 题目问分布名，先试 story：每一步有哪几种结果？在哪个结果处停止？要数的是什么？
5. 写出几何分布时，标明从 $0$ 还是从 $1$ 开始数。

#### 练手题

3.1（SP10 §1 第 4 题）邮件到达间隔独立同 $\operatorname{Expo}(\lambda)$（$\lambda>0$），每封独立地以概率 $p$（$0<p\le1$）是非垃圾邮件，标签与到达间隔独立。$X$ 为第一封非垃圾邮件到达的时刻。对 $N$ 取条件求 $E(X)$、$\operatorname{Var}(X)$，再用 story 说出 $X$ 的分布。

3.2 一天到店的顾客数 $N\sim\operatorname{Pois}(\lambda)$，每位顾客独立地以概率 $p$ 购买，$T$ 为购买人数。用 Adam、Eve 求 $E(T)$、$\operatorname{Var}(T)$，再用 MGF 求 $T$ 的分布。

3.3 回到图 3。只用按定义求和，求 $P(T=0)$，并和 $\theta$ 对照。

> [!success]- 提示与答案
> **3.1** $N\sim\operatorname{FS}(p)$（First Success，从 $1$ 开始数），$EN=\frac1p$，$\operatorname{Var}N=\frac{1-p}{p^2}$。给定 $N$，$X$ 是 $N$ 个独立 $\operatorname{Expo}(\lambda)$ 之和：$E(X\mid N)=\frac N\lambda$，$\operatorname{Var}(X\mid N)=\frac N{\lambda^2}$。所以 $E(X)=\frac1{p\lambda}$，$\operatorname{Var}(X)=\frac{EN}{\lambda^2}+\frac{\operatorname{Var}N}{\lambda^2}=\frac1{p\lambda^2}+\frac{1-p}{p^2\lambda^2}=\frac1{p^2\lambda^2}$。story：邮件是速率 $\lambda$ 的泊松过程，每封独立地以 $p$ 标为非垃圾，非垃圾邮件构成速率 $p\lambda$ 的泊松过程（稀疏化），所以 $X\sim\operatorname{Expo}(p\lambda)$，均值、方差与上面一致。（$\lambda=2$、$p=0.3$ 模拟 $2\times10^5$ 次：均值 $1.662$ 对 $1.667$，方差 $2.754$ 对 $2.778$。）
> 
> **3.2** $T\mid N\sim\operatorname{Bin}(N,p)$。$E(T)=p\lambda$；$\operatorname{Var}(T)=E(Npq)+\operatorname{Var}(Np)=\lambda pq+p^2\lambda=\lambda p$。MGF：$E[(pe^t+q)^N]=e^{\lambda(pe^t+q-1)}=e^{\lambda p(e^t-1)}$，是 $\operatorname{Pois}(\lambda p)$ 的 MGF，所以 $T\sim\operatorname{Pois}(\lambda p)$。（$\lambda=5$、$p=0.3$ 模拟：均值 $1.5000$、方差 $1.5024$。）
> 
> **3.3** $P(T=0)=\sum_{n\ge0}q^n\,s(1-s)^n=\frac{s}{1-q(1-s)}=\frac{s}{s+p(1-s)}=\theta$，正是 $\operatorname{Geom}(\theta)$ 在 $0$ 处的概率。只要单点值时，按定义算一行就完。

> [!remember] 一句话记住
> 随机个数的项相加，先对 $N$ 取条件（Adam、Eve、$E[M(t)^N]$）。给定 $N$ 是二项，对 $N$ 平均后才是几何。问分布名就找 W / L / R 的 story，删掉 L，数第一个 R 之前的 W，得几何分布。

---

## 图 4

![[stat110-condvar-ineq-page-04.png]]

### 4｜图 4 · HW10 第 3 题 (a)：正态混合的方差

> [!question] 题目
> **3.** A certain stock has low volatility on some days and high volatility on other days. Suppose that the probability of a low volatility day is $p$ and of a high volatility day is $q=1-p$, and that on low volatility days the percent change in the stock price is $\mathcal N(0,\sigma_1^2)$, while on high volatility days the percent change is $\mathcal N(0,\sigma_2^2)$, with $\sigma_1<\sigma_2$.
> 
> Let $X$ be the percent change of the stock on a certain day. The distribution is said to be a *mixture* of two Normal distributions, and a convenient way to represent $X$ is as $X=I_1X_1+I_2X_2$ where $I_1$ is the indicator r.v. of having a low volatility day, $I_2=1-I_1$, $X_j\sim\mathcal N(0,\sigma_j^2)$, and $I_1,X_1,X_2$ are independent.
> 
> (a) Find the variance of $X$ in two ways: using Eve's Law, and by calculating $\operatorname{Cov}(I_1X_1+I_2X_2,\,I_1X_1+I_2X_2)$ directly.
> 
> (b) The kurtosis of a r.v. $Y$ with mean $\mu$ and standard deviation $\sigma$ is defined by $\operatorname{Kurt}(Y)=\frac{E(Y-\mu)^4}{\sigma^4}-3$. This is a measure of how heavy-tailed the distribution of $Y$. Find the kurtosis of $X$ (in terms of $p,q,\sigma_1^2,\sigma_2^2$, fully simplified). The result will show that even though the kurtosis of any Normal distribution is $0$, the kurtosis of $X$ is positive and in fact can be very large depending on the parameter values.
> 
> 截图下半部分是官方解答，停在 “And $\operatorname{Cov}(I_1X_1,I_2X_2)=$”。(b) 问截图没有，据原题 PDF 补记；解答放在本节“正确的思路和解法”末尾（截图外，供参考）。

#### 我犯的错

原话：“我在算 Var(X|I1) 的时候一直在考虑这时候 I1X1 和 I2X2 到底还独不独立，因为我觉得知道前者的值是 0 的话，后者就肯定是 X2，中间有相关性”。卡在 Eve's law 那条路里 $\operatorname{Var}(X\mid I_1)$ 这一步：官方解答直接写出 $\operatorname{Var}(X\mid I_1)=I_1^2\sigma_1^2+(1-I_1)^2\sigma_2^2$，你不确定它为什么成立。

> [!wrong] 错在哪
> **你的直觉在“不加条件”时是对的，错在把它原样带进了“以 $I_1$ 为条件”的世界。** 分两层看。
> 
> **第一层，不加条件：两项不独立，但不相关**（设 $0<p<1$、$\sigma_1>0$；若 $p=1$，第二项恒为 $0$，两项其实独立）。
> 
> - 不独立：$I_1X_1\ne0$ 时 $I_1=1$，于是 $I_2X_2=0$。一项非零，另一项必为 $0$，这就是你说的“相关性”。
> - 不相关：$I_1I_2\equiv0$，所以 $E(I_1X_1\cdot I_2X_2)=0$；又 $E(I_1X_1)=E(I_1)E(X_1)=0$。于是 $\operatorname{Cov}(I_1X_1,I_2X_2)=0-0=0$。
> - 协方差那条路只用到 $\operatorname{Cov}=0$，**不需要独立**。
> 
> **第二层，以 $I_1$ 为条件：$I_1$、$I_2$ 都是已知常数。**
> 
> - $I_1=1$ 时 $X=X_1$；$I_1=0$ 时 $X=X_2$。根本不存在“两项一起变化”的问题。
> - 这一步真正需要的独立性是 **$X_1,X_2$ 与 $I_1$ 独立**（题设给了）：它保证知道 $I_1$ 后，$X_1$、$X_2$ 的分布不变。
> - 即使硬要问：给定 $I_1$ 后两项中总有一项是常数 $0$，常数和任何随机变量都独立，所以两项**条件独立**。它们的依赖完全来自共同的 $I_1$，取条件后就消失了。
> 
> **这个错误的一般形式**：两个量通过同一个因子相关时，以这个因子为条件后，它们常常条件独立（是否如此要由模型确认，共同因子本身不保证这一点）。算 $\operatorname{Var}(\cdot\mid Z)$ 时，第一步是把 $Z$ 当成常数代进去。

> [!danger] ✗ 例 4-1（反例：不相关但不独立，概率直接对不上）
> 取 $p=0.7$（$\sigma_1,\sigma_2>0$）。$P(I_1X_1\ne0)=p=0.7$，$P(I_2X_2\ne0)=q=0.3$。若两项独立，应有 $P(\text{两项都}\ne0)=0.7\times0.3=0.21$。实际上两项不可能同时非零，这个概率是 $0$。所以它们不独立，尽管 $\operatorname{Cov}=0$。
> 
> 另外，原话里“知道前者的值是 0，后者就肯定是 $X_2$”，其实是在**未给定 $I_1$** 时，借 $I_1X_1=0$ 反推出 $I_1=0$：因为 $P(X_1=0)=0$，给定事件 $\{I_1X_1=0\}$ 与给定事件 $\{I_1=0\}$ 只差一个零测集。
> 
> 但“给定随机变量 $I_1$”不止这一支，还包括 $I_1=1$。算 $\operatorname{Var}(X\mid I_1)$ 时 $I_1$ 早已给定：$I_1=0$ 时前者恒为 $0$、后者恒为 $X_2$；$I_1=1$ 时前者为 $X_1$、后者恒为 $0$。不再存在“靠一项去推另一项”这回事。

> [!signal] 看到这些信号就想到
> - 看到 $\operatorname{Var}(\cdot\mid Z)$、$E(\cdot\mid Z)$：第一行写“$Z=z$ 时，$X=$ ___”，把 $Z$ 当常数代入。
> - 两个量通过一个共同因子（指示变量、regime、未知参数）相关：以它为条件后检查是否条件独立。
> - 看到混合分布：用指示变量写出表示，再用 Eve's law。
> - 要用 $\operatorname{Var}(A+B)=\operatorname{Var}A+\operatorname{Var}B$：只需要 $\operatorname{Cov}(A,B)=0$，不需要独立。

#### 正确的思路和解法

**方法一：Eve's law。** 以 $I_1$ 为条件，分两种情况代入：

- $I_1=1$：$X=X_1$，而 $X_1$ 与 $I_1$ 独立，所以 $X\mid(I_1=1)\sim\mathcal N(0,\sigma_1^2)$；
- $I_1=0$：$X=X_2$，同理 $X\mid(I_1=0)\sim\mathcal N(0,\sigma_2^2)$。

所以 $E(X\mid I_1)=0$，$\operatorname{Var}(X\mid I_1)=I_1\sigma_1^2+(1-I_1)\sigma_2^2$。

官方解答的 $I_1^2\sigma_1^2+(1-I_1)^2\sigma_2^2$ 是另一种写法：给定 $I_1$ 后，把 $I_1$、$1-I_1$ 当成常数系数 $a,b$。$X_1,X_2$ 相互独立且与 $I_1$ 独立，套 $\operatorname{Var}(aX_1+bX_2)=a^2\sigma_1^2+b^2\sigma_2^2$ 就得到平方项；再由 $I_1^2=I_1$、$(1-I_1)^2=1-I_1$，与分情况的结果相同。

$$\operatorname{Var}(X)=E\big(\operatorname{Var}(X\mid I_1)\big)+\operatorname{Var}\big(E(X\mid I_1)\big)=p\sigma_1^2+q\sigma_2^2+\operatorname{Var}(0)=p\sigma_1^2+q\sigma_2^2.$$

直观上，这是“组内平均方差 + 组间均值方差”，本题两组均值都是 $0$，第二项为 $0$。讲义见 [[Stat110-04-Ch9-条件期望与Adam-Eve法则#4. 核心统计直觉：组内平均方差 + 组间均值方差|Ch 9 讲义 §2.4 第 4 点]]。

**方法二：展开协方差。** 记 $A=I_1X_1$，$B=I_2X_2$。

$$\operatorname{Var}(X)=\operatorname{Var}(A)+\operatorname{Var}(B)+2\operatorname{Cov}(A,B).$$

- $\operatorname{Var}(A)=E(I_1^2X_1^2)-(EA)^2=E(I_1)E(X_1^2)=p\sigma_1^2$，同理 $\operatorname{Var}(B)=q\sigma_2^2$；
- $\operatorname{Cov}(A,B)=E(I_1I_2X_1X_2)-E(A)E(B)=0$，因为 $I_1I_2\equiv0$。

所以 $\operatorname{Var}(X)=p\sigma_1^2+q\sigma_2^2$，与方法一一致。

**不相关与独立。** 这是讲“不相关 $\ne$ 独立”的好例子：协方差只看线性的平均关系，$E(AB)=E(A)E(B)$；独立要求所有事件的概率都能分解。讲义里的另一个经典反例（$Y=SX$，$S$ 为随机符号）见 [[Stat110-02-Ch7-联合分布与多元正态#1. 随机变量独立性的等价判别|Ch 7 讲义 §2.3 第 1 点]] 及同讲义 §2.7 第 3 点。

**容易犯的另一个错。** 混合分布的方差**不是**各成分方差的加权平均。本题恰好两组均值都是 $0$，组间那一项为 $0$，两者才碰巧相等；成分均值不同时就会出错（练手 4.1；SP10 §1 第 5 题的官方解答也专门提醒过）。

> [!verify] 🔍 官方解答核对
> - Eve's law 一行：$E(I_1^2\sigma_1^2+(1-I_1)^2\sigma_2^2)+\operatorname{Var}(0)=p\sigma_1^2+(1-p)\sigma_2^2$，正确，用到 $I_1^2=I_1$。
> - 协方差展开中 $\operatorname{Var}(I_1X_1)=p\operatorname{Var}(X_1)$ 正确；截图停在 $\operatorname{Cov}(I_1X_1,I_2X_2)=$，原题 PDF 的官方解答续为 $E(I_1I_2X_1X_2)-E(I_1X_1)E(I_2X_2)=0$，“since $I_1I_2$ always equals $0$”。
> - 官方解答没有讨论“两项是否独立”，因为两条路都不需要它：Eve 那条路只需要 $X_1,X_2$ 与 $I_1$ 独立，协方差那条路只需要 $\operatorname{Cov}=0$。

> [!verify]- 🔍 验算记录
> - $p=0.7$、$\sigma_1=1$、$\sigma_2=3$：$\operatorname{Var}(X)=0.7+0.3\times9=3.4$，模拟 $10^6$ 次 $3.408$。
> - $\operatorname{Cov}(A,B)$ 模拟值 $-1.0\times10^{-6}$；两项同时非零的频率 $0$，独立时应为 $0.21$。

**(b) 问：峰度（截图外，供参考）。** 记 $a=\sigma_1^2$、$b=\sigma_2^2$、$v=pa+qb>0$。$EX=0$，$\operatorname{Var}X=v$。四阶矩同样先对 $I_1$ 取条件，正态 $\mathcal N(0,\sigma^2)$ 的四阶矩是 $3\sigma^4$：

$$EX^4=p\,E(X_1^4)+q\,E(X_2^4)=3(pa^2+qb^2).$$

也可以直接展开：$(I_1X_1+I_2X_2)^4=I_1X_1^4+I_2X_2^4$，因为交叉项都含 $I_1I_2=0$，而指示变量的任何正整数次幂等于它自己。于是

$$\operatorname{Kurt}(X)=\frac{3(pa^2+qb^2)}{v^2}-3=\frac{3\big(pa^2+qb^2-(pa+qb)^2\big)}{v^2}=\frac{3pq(b-a)^2}{v^2}.$$

最后一步用了 $pa^2+qb^2-(pa+qb)^2=pq(a^2+b^2-2ab)$（$p+q=1$）。所以 $0<p<1$ 且 $\sigma_1\ne\sigma_2$ 时峰度严格为正，比正态更厚尾。

峰度可以很大：固定 $a>0$、$q>0$，令 $b/a\to\infty$，极限为 $\frac{3pqb^2}{q^2b^2}=\frac{3p}{q}$；高波动日越罕见（$q$ 越小），极限越大。量化里用“波动率混合”（regime-switching、随机波动率）解释收益率的厚尾，就是这个机制。

#### 以后如何避免

1. 算条件方差、条件期望时，先写“$Z=z$ 时 $X=$ ___”，再求它的方差或期望。
2. 想用“方差可加”时，只检查 $\operatorname{Cov}=0$，别去证独立。
3. 觉得两个量“有关系”时，问一句：这个关系是不是来自一个共同因子？对它取条件后还剩什么？

#### 练手题

4.1 $I\sim\operatorname{Bern}(\frac12)$，$Y_1\sim\mathcal N(0,1)$，$Y_2\sim\mathcal N(3,1)$，三者独立。$X=IY_1+(1-I)Y_2$。用 Eve's law 求 $\operatorname{Var}(X)$，并说明“各成分方差的加权平均”错在哪。

4.2 沿用图 4 的记号，设 $0<p<1$、$\sigma_1>0$。证明 $I_1$ 与 $I_1X_1$ **不独立**，但 $\operatorname{Cov}(I_1,I_1X_1)=0$。

4.3（共同因子）$p\sim\operatorname{Unif}(0,1)$，给定 $p$ 后两枚硬币 $X_1,X_2$ 独立同 $\operatorname{Bern}(p)$。求 $P(X_1=X_2=1)$ 和 $\operatorname{Cov}(X_1,X_2)$。$X_1,X_2$ 独立吗？给定 $p$ 后呢？

> [!success]- 提示与答案
> **4.1** $E(X\mid I)=3(1-I)$，$\operatorname{Var}(X\mid I)=1$。$\operatorname{Var}(X)=E(1)+\operatorname{Var}(3(1-I))=1+9\cdot\frac14=3.25$。加权平均只给出 $\frac12\cdot1+\frac12\cdot1=1$，漏掉了“组间均值方差” $\frac94$。（模拟 $3.2493$。）
> 
> **4.2** $P(I_1X_1>0\mid I_1=0)=0$，而 $P(I_1X_1>0)=\frac p2>0$（$0<p<1$），所以不独立。$\operatorname{Cov}(I_1,I_1X_1)=E(I_1^2X_1)-E(I_1)E(I_1X_1)=E(I_1)E(X_1)-p\cdot0=0$。
> 
> **4.3** 先对 $p$ 取条件：$P(X_1=X_2=1)=E(p^2)=\frac13$，而 $P(X_1=1)P(X_2=1)=\frac14$，所以不独立。$\operatorname{Cov}(X_1,X_2)=E(p^2)-\left(E p\right)^2=\operatorname{Var}(p)=\frac1{12}$。给定 $p$ 后两者独立：依赖完全来自共同的 $p$。（模拟 $0.33348$、$0.08329$。）

> [!remember] 一句话记住
> 以 $I_1$ 为条件时 $I_1$ 是常数，$X$ 就是 $X_1$ 或 $X_2$；不加条件时 $I_1X_1$、$I_2X_2$ 不独立但不相关，协方差那条路只需要 $\operatorname{Cov}=0$。

---

## 图 5

![[stat110-condvar-ineq-page-05.png]]

### 5｜图 5 · HW10 第 4 题：无偏估计与 Bayes 估计

> [!question] 题目
> **4.** We wish to estimate an unknown parameter $\theta$, based on a r.v. $X$ we will get to observe. As in the Bayesian perspective, assume that $X$ and $\theta$ have a joint distribution. Let $\hat\theta$ be the estimator (which is a function of $X$). Then $\hat\theta$ is said to be *unbiased* if $E(\hat\theta\mid\theta)=\theta$, and $\hat\theta$ is said to be the *Bayes procedure* if $E(\theta\mid X)=\hat\theta$.
> 
> (a) Let $\hat\theta$ be unbiased. Find $E(\hat\theta-\theta)^2$ (the average squared difference between the estimator and the true value of $\theta$), in terms of marginal moments of $\hat\theta$ and $\theta$.
> 
> (b) Repeat (a), except in this part suppose that $\hat\theta$ is the Bayes procedure rather than assuming that it is unbiased.
> 
> (c) Show that it is impossible for $\hat\theta$ to be both the Bayes procedure and unbiased, except in silly problems where we get to know $\theta$ perfectly by observing $X$.
> 
> 截图只有题干和两个定义；(a)(b)(c) 三问据原题 PDF 补全（原题各附一句做法指引，这里略去）。

#### 我犯的错

原话：“这道题我做下来没有大问题，可是我却不太清楚他在讲什么，感觉太抽象了，我不是很能理解概念”。你自述做下来没有大问题（截图未提供个人解答），要补的是概念。

> [!success] ✓ 你做对的
> - 你自述三问做下来“没有大问题”（截图里没有你的解答，具体写法推测是 (a) 对 $\theta$ 取条件、(b) 对 $X$ 取条件）。
> - 你能清楚地说出“会算但不懂在讲什么”，这正是下一步该补的地方。

> [!wrong] 错在哪
> **不是计算错，而是没分清两种条件化的方向。** 同一个 $(\theta,X)$ 的联合分布，可以沿两个方向“切片”求平均：
> 
> - **无偏** $E(\hat\theta\mid\theta)=\theta$：把真值 $\theta$ 固定住，对数据 $X$ 取平均。问的是“如果真值是 $\theta_0$，反复抽样时，估计值平均落在哪里”。
> - **Bayes** $E(\theta\mid X)=\hat\theta$：把数据 $X$ 固定住，对真值 $\theta$ 取平均。问的是“已经看到 $x_0$，真值平均是多少”。
> 
> 这两个条件期望分别对不同的信息取平均，一个估计量一般不能同时满足两条；它也可能两条都不满足。
> 
> 三问的结论（与原题官方解答一致）：(a) $E(\hat\theta-\theta)^2=E\hat\theta^2-E\theta^2$；(b) $E(\hat\theta-\theta)^2=E\theta^2-E\hat\theta^2$；(c) 两者同时成立时 MSE 等于互为相反数的两个量，只能为 $0$，于是 $\hat\theta=\theta$ 几乎处处。
> 
> 觉得抽象，还有一个原因：频率派课程里 $\theta$ 是常数，这里 $\theta$ 也是随机变量，“$E(\cdot\mid\theta)$”看起来很陌生。下面用一个具体例子定位。

> [!signal] 看到这些信号就想到
> - $E(\cdot\mid\theta)$ 和 $E(\cdot\mid X)$ 同时出现：先问“固定谁、对谁平均”。
> - 遇到抽象定义：马上找一个能全部算出来的例子（正态–正态、Beta–二项），把每个式子算成数。

#### 正确的思路和解法

**两种平均的方向。** 把 $(\theta,X)$ 画在平面上，横轴 $\theta$、纵轴 $X$：

| | 无偏 | Bayes |
|---|---|---|
| 定义 | $E(\hat\theta\mid\theta)=\theta$ | $E(\theta\mid X)=\hat\theta$ |
| 固定的是 | 真值 $\theta=\theta_0$ | 数据 $X=x_0$ |
| 对谁平均 | 数据 $X$（从而 $\hat\theta(X)$） | 真值 $\theta$ |
| 在平面上的切片 | 竖线 $\theta=\theta_0$ | 横线 $X=x_0$ |
| 回答的问题 | 真值为 $\theta_0$ 时，估计平均是多少 | 看到 $x_0$ 后，真值平均是多少 |
| MSE | $E\hat\theta^2-E\theta^2=\operatorname{Var}\hat\theta-\operatorname{Var}\theta$ | $E\theta^2-E\hat\theta^2=\operatorname{Var}\theta-\operatorname{Var}\hat\theta$ |

**(a)(b) 的推导。** 设 $\hat\theta=g(X)$，$\hat\theta$、$\theta$ 的二阶矩有限，记 $R=E(\hat\theta-\theta)^2$。展开：

$$R=E\hat\theta^2-2E(\hat\theta\theta)+E\theta^2.$$

差别全在交叉项 $E(\hat\theta\theta)$，取条件的方向不同，符号就翻转：

- **无偏**：对 $\theta$ 取条件，$E(\hat\theta\theta)=E\big[\theta\,E(\hat\theta\mid\theta)\big]=E\theta^2$，所以 $R=E\hat\theta^2-E\theta^2$。
- **Bayes**：对 $X$ 取条件，给定 $X$ 时 $\hat\theta$ 是常数，$E(\hat\theta\theta)=E\big[\hat\theta\,E(\theta\mid X)\big]=E\hat\theta^2$，所以 $R=E\theta^2-E\hat\theta^2$。

两种情况下都有 $E\hat\theta=E\theta$（Adam's law），所以矩差也等于方差差，就是表里 MSE 那一行。它给出一个好记的画面：

- **无偏估计比真值更分散**：$\operatorname{Var}\hat\theta=\operatorname{Var}\theta+R$。为了在每条竖线上平均“打中”，它要把噪声全部带上。
- **Bayes 估计比真值更集中**：$\operatorname{Var}\hat\theta=\operatorname{Var}\theta-R$，即 $\operatorname{Var}E(\theta\mid X)\le\operatorname{Var}\theta$，这一条普遍成立。在本篇的正态–正态和 Beta–二项例子里，它具体表现为逐点向先验均值收缩。

**(c) 的证明。** 两者同时成立时 $R=E\hat\theta^2-E\theta^2=-R$，所以 $R=0$。平方误差非负，$R=0$ 推出 $\hat\theta=\theta$ 几乎处处。反过来，若观测 $X$ 就能确切知道 $\theta$（$\theta$ 是 $X$ 的函数），取 $\hat\theta=\theta$，代回两个定义都成立。

**具体例子：正态–正态。** 设 $\theta\sim\mathcal N(0,1)$，$X\mid\theta\sim\mathcal N(\theta,1)$，即 $X=\theta+\varepsilon$，$\varepsilon\sim\mathcal N(0,1)$ 与 $\theta$ 独立。$(\theta,X)$ 是两个独立标准正态的线性组合，所以是二元正态。$EX^2=\operatorname{Var}\theta+\operatorname{Var}\varepsilon=2$，$\operatorname{Cov}(\theta,X)=\operatorname{Var}\theta=1$。

- **无偏估计 $\hat\theta=X$**：$E(X\mid\theta)=\theta$，无偏。由 (a)，MSE $=EX^2-E\theta^2=2-1=1$；直接算 $E(X-\theta)^2=E\varepsilon^2=1$，一致。
- **Bayes 估计**：二元正态的条件期望是线性的，$E(\theta\mid X)=\frac{\operatorname{Cov}(\theta,X)}{\operatorname{Var}X}X=\frac X2$。由 (b)，MSE $=E\theta^2-E\left(\frac X2\right)^2=1-\frac24=\frac12$，正好等于后验方差 $\operatorname{Var}(\theta\mid X)=\frac12$。（残差 $\theta-\frac X2=\frac{\theta-\varepsilon}2$ 与 $X$ 的协方差为 $0$，二元正态下即独立，其方差 $\frac14(1+1)=\frac12$ 就是后验方差。）

两个估计量各自只满足一个定义：

- $X/2$ 有偏：$E\left(\frac X2\,\middle|\,\theta\right)=\frac\theta2$，向先验均值 $0$ 收缩了一半。
- $X$ 不是 Bayes 估计：$E(\theta\mid X)=\frac X2\ne X$。
- 把公式用错方向会得到荒谬的结果：对 $X/2$ 套 (a) 得 $\frac12-1<0$，对 $X$ 套 (b) 得 $1-2<0$。MSE 不可能为负，这正是 (c) 的直觉。

**(c) 的直觉。** 无偏估计比 $\theta$ 更分散，Bayes 估计比 $\theta$ 更集中，一个估计量不可能两头都占，除非 $R=0$。这正是 (c)：只有完全观测、$\hat\theta=\theta$ 时才是例外。在正态–正态例里，这表现为 $X/2$ 的收缩带来了偏差。

**联系 QR。** $E(\theta\mid X)$ 是所有 $X$ 的函数中、按先验平均的均方误差最小的预测（[[Stat110-04-Ch9-条件期望与Adam-Eve法则#2. 不跳步完整证明：条件期望的六大核心性质|Ch 9 讲义 §2.3 第 2 点]]的性质 5）。量化里的收缩估计（ridge 回归、James–Stein、对 alpha 或 Sharpe 向 $0$ 收缩、Black–Litterman）都是以偏差换方差。

它们并不无条件地“MSE 更小”：要说清在什么模型下、和哪个估计量（如 OLS、样本均值）比、按什么平均风险比。例如 5.1 的正态–正态模型里，按先验平均的风险 Bayes 估计更小。

> [!verify]- 🔍 验算记录
> 模拟 $10^6$ 次：$X$ 的 MSE 为 $0.99993$，$X/2$ 的 MSE 为 $0.50043$；在 $\theta\approx1$ 附近，$X/2$ 的平均值为 $0.4998\approx\frac12$，验证了 $E(X/2\mid\theta)=\theta/2$。

#### 以后如何避免

1. 读到条件期望，先翻译成一句话：“固定 ___，对 ___ 求平均”。
2. 抽象结论配一个能全部算出来的例子，把每个式子都算成数。
3. 记住“无偏更分散、Bayes 更集中”，就能记住 (a)(b) 的符号。

#### 练手题

5.1 $\theta\sim\mathcal N(0,\tau^2)$，$X\mid\theta\sim\mathcal N(\theta,\sigma^2)$。求 Bayes 估计 $E(\theta\mid X)$ 和它的 MSE，并与无偏估计 $X$ 的 MSE 比较。

5.2 $\theta\sim\operatorname{Unif}(0,1)$，$X\mid\theta\sim\operatorname{Bin}(n,\theta)$。分别求无偏估计 $X/n$ 和 Bayes 估计 $E(\theta\mid X)=\frac{X+1}{n+2}$ 的 MSE（可以对 $n=10$ 给出精确数）。

5.3 接 5.2。$\frac{X+1}{n+2}$ 是无偏的吗？它向哪里收缩？

> [!success]- 提示与答案
> **5.1** $(\theta,X)$ 二元正态，$E(\theta\mid X)=bX$，$b=\frac{\tau^2}{\tau^2+\sigma^2}$。由 (b)，MSE $=E\theta^2-b^2EX^2=\tau^2-\frac{\tau^4}{\tau^2+\sigma^2}=\frac{\tau^2\sigma^2}{\tau^2+\sigma^2}$。无偏估计 $X$ 的 MSE 由 (a) 为 $(\tau^2+\sigma^2)-\tau^2=\sigma^2$，在 $\tau>0$、$\sigma>0$ 时严格更大（$\sigma=0$ 时两者都为 $0$）。先验越窄（$\tau$ 越小），收缩越强，$b$ 越接近 $0$。（$\tau=2$、$\sigma=1$：$b=0.8$，MSE $0.8$ 对 $1$，模拟 $0.7991$、$1.0004$。）
> 
> **5.2** 无偏：$E\left[\left(\frac Xn-\theta\right)^2\,\middle|\,\theta\right]=\frac{\theta(1-\theta)}n$，再对 $\theta$ 平均得 $\frac{1}{6n}$。Bayes：由 (b)，MSE $=E\theta^2-E\hat\theta^2$，均匀先验下 $X$ 在 $\{0,\dots,n\}$ 上均匀（Beta–二项边缘分布，即 Bayes' billiards，每点概率 $\frac1{n+1}$），算得 $\frac{1}{6(n+2)}$。$n=10$ 时两者为 $\frac1{60}$ 和 $\frac1{72}$（`fractions` 精确枚举核对，且 $\frac1{60}$ 也与 (a) 的公式 $E(X/n)^2-E\theta^2$ 一致）。
> 
> **5.3** 不是。$E\left(\frac{X+1}{n+2}\,\middle|\,\theta\right)=\frac{n\theta+1}{n+2}$，向先验均值 $\frac12$ 收缩：$\theta<\frac12$ 时偏大，$\theta>\frac12$ 时偏小。

> [!remember] 一句话记住
> 无偏是固定真值、对数据平均（估计比真值更分散），Bayes 是固定数据、对真值平均（估计比真值更集中）；两者同时成立只能 MSE $=0$。

---

## 图 6

![[stat110-condvar-ineq-page-06.png]]

### 6｜图 6 · HW10 第 6 题：民调支持比例的误差上界

> [!question] 题目
> **6.** In a national survey, a random sample of people are chosen and asked whether they support a certain policy. Assume that everyone in the population is equally likely to be surveyed at each step, and that the sampling is with replacement (sampling without replacement is typically more realistic, but with replacement will be a good approximation if the sample size is small compared to the population size). Let $n$ be the sample size, and let $\hat p$ and $p$ be the proportion of people who support the policy in the sample and in the entire population, respectively. Show that for every $c>0$,
> 
> $$P(\lvert\hat p-p\rvert>c)\le\frac1{4nc^2}.$$
> 
> 截图下半部分是官方解答。

#### 我犯的错

原话：“我想到了 p hat 当作 X / n，觉得是一道好题所以放进来了”。这题**做对了**，作为好题收录。

> [!success] ✓ 你做对的
> - 想到把 $\hat p$ 写成 $X/n$、$X\sim\operatorname{Bin}(n,p)$，这正是关键一步：有了它，$\hat p$ 就是一个有均值、有方差的随机变量，Chebyshev 可以直接套。
> - 截图里带着官方解答，你是否在看解答之前就独立想到，无法从截图确认（推测是）。

> [!wrong] 错在哪
> 这题没有错。值得记的是它和图 2 的对照：**两题结构完全一样，你一题做出、一题没做出，差别只在“这个量有没有现成的名字”。**
> 
> - $\hat p$ 就是 Bernoulli 样本的样本均值：令 $Y_i$ 为第 $i$ 个受访者支持的指示变量，$Y_i$ 独立同 $\operatorname{Bern}(p)$，$\hat p=\bar Y_n$，$\mu=p$，$\sigma^2=p(1-p)$。
> - 图 6 给了“$X\sim\operatorname{Bin}$”这个现成的名字，你自然把 $\hat p$ 当成随机变量。图 2 的 $\bar X_n$ 没有分布名，你就没把它当成可以套 Chebyshev 的对象。
> - 这说明你会用 Chebyshev，缺的只是“把组合量当成一个随机变量”这一步（见下文“共同主线”）。

> [!signal] 看到这些信号就想到
> - 样本比例、民调误差、命中率估计：它是 Bernoulli 样本均值，$E=p$，$\operatorname{Var}=\frac{p(1-p)}n$。
> - 界里出现未知参数（这里是 $p$）：用最坏情况把它去掉，例如 $p(1-p)\le\frac14$。

#### 正确的思路和解法

**完整解答。** 有放回、等概率抽样，所以各次受访者是否支持独立同 $\operatorname{Bern}(p)$，支持人数 $X\sim\operatorname{Bin}(n,p)$，$\hat p=X/n$：

$$E\hat p=p,\qquad\operatorname{Var}\hat p=\frac{p(1-p)}{n}.$$

对随机变量 $\hat p$ 用 Chebyshev：

$$P(\lvert\hat p-p\rvert>c)\le\frac{\operatorname{Var}\hat p}{c^2}=\frac{p(1-p)}{nc^2}\le\frac1{4nc^2}.$$

**$p(1-p)\le\frac14$ 这一步。** $p(1-p)=\frac14-\left(p-\frac12\right)^2\le\frac14$，在 $p=\frac12$ 时取等号。界里本来含未知的 $p$，没法用来设计样本量。

换成最坏情况 $\frac14$ 后，界对所有 $p$ 都成立。这叫**最坏情况界**：牺牲一点精度，换来不依赖未知参数。

**和图 2 并排看。** 把图 2 的结论用到 Bernoulli 样本上：“落在 $p\pm2\sigma$ 内的概率至少 $99\%$”同样只要 $n=25$。图 6 的 $c$ 是一个固定的绝对误差，不随 $\sigma$ 变，所以要用 $p(1-p)\le\frac14$ 处理掉 $\sigma$。

> [!verify] 🔍 官方解答核对
> 官方解答写 $\hat p=X/n$、$X\sim\operatorname{Bin}(n,p)$，由 Chebyshev 得 $\frac{p(1-p)}{nc^2}\le\frac1{4nc^2}$，并说明 $p(1-p)$ 在 $p=\frac12$ 取最大。推导正确，每一步都成立。

> [!verify]- 🔍 验算记录
> - $n=20$、$p=\frac12$、$c=0.2$：事件为 $\lvert X-10\rvert>4$，精确概率 $\frac{5425}{131072}\approx0.0414$，界为 $\frac1{4\cdot20\cdot0.04}=\frac5{16}=0.3125$。界成立，但很松。
> - 练手 6.1：Chebyshev $\frac1{4n\cdot0.03^2}\le0.05\Rightarrow n\ge\frac{50000}9\approx5555.56$；CLT 取 $1.96$ 时 $n\ge\left(\frac{1.96}{2\cdot0.03}\right)^2=1067.11$（用精确分位数 $1.959964$ 为 $1067.07$），两者都向上取 $1068$。

#### 以后如何避免

1. 见到比例，就把它改写成指示变量的样本均值，和样本均值的题统一处理。
2. 界里有未知参数时，先找它的最坏情况。
3. 做完一道题，问一句“它和哪道没做出来的题是同一结构”，把成功的那一步迁移过去。

#### 练手题

6.1 民调要求误差 $\pm3\%$、置信度 $95\%$，即 $P(\lvert\hat p-p\rvert>0.03)\le0.05$。用 Chebyshev 求 $n$，再和 CLT 近似比较。

6.2 已知要估计的是一个罕见事件的比例，$p\le0.1$。要 $P(\lvert\hat p-p\rvert>0.01)\le0.05$，Chebyshev 给出的 $n$ 是多少？不用这个信息时呢？

6.3 用图 2 的语言重述图 6：$\mu$、$\sigma^2$ 各是什么？图 2 的“$n=25$”在民调里意味着什么？

> [!success]- 提示与答案
> **6.1** Chebyshev：$\frac1{4n(0.03)^2}\le0.05$，$n\ge\frac{50000}9\approx5555.56$，取 $5556$。CLT：$\hat p\approx\mathcal N\left(p,\frac{p(1-p)}n\right)$，最坏情况 $p=\frac12$ 时要 $0.03\cdot2\sqrt n\ge1.96$，$n\ge1067.11$，取 $1068$。实际民调常说的“约 1000 人、误差 $\pm3\%$”用的是 CLT 近似。
> 
> **6.2** $p\le0.1<\frac12$ 时 $p(1-p)$ 在 $p=0.1$ 取最大 $0.09$。$\frac{0.09}{n(0.01)^2}\le0.05$，$n\ge18000$。不用这个信息时最坏情况为 $\frac14$，$n\ge50000$。对未知参数知道得越多，最坏情况界越紧。
> 
> **6.3** $Y_i\sim\operatorname{Bern}(p)$，$\mu=p$，$\sigma^2=p(1-p)$，$\hat p=\bar Y_n$。图 2 说 $n=25$ 时 $\hat p$ 落在 $p\pm2\sqrt{p(1-p)}$ 内的概率至少 $99\%$。但 $p=\frac12$ 时 $2\sigma=1$，这个区间覆盖了整个 $[0,1]$，对民调毫无用处。所以民调要用固定的绝对误差 $c$。

> [!remember] 一句话记住
> 样本比例就是 Bernoulli 样本均值（$E=p$，$\operatorname{Var}=p(1-p)/n$），和图 2 同一结构；对它用 Chebyshev，再用 $p(1-p)\le\frac14$ 去掉未知参数。

---

## 专题：判断题工具箱（以 SP10 不等式第 1 题为样例）

判断题是你的长期弱项：上次的整体原话是“像图七这种证明或者自己判断的题，我也总是做错”，这次图 1 又是同一类。上次的专题 [[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#专题：判断“是否一定成立”与证明题|判断“是否一定成立”与证明题]] 讲了“先判真假、再找工具”的大流程，这里专门针对“填 $=$、$\le$、$\ge$ 或 ?”这种不等式判断题，补一套工具和使用顺序。

### 专题 1｜SP10 不等式第 1 题 (a)–(l) 全组

题设：$X,Y$ 独立同分布、为正，$c>0$，所涉期望都有限。在每组左右两边之间填 $=$、$\le$、$\ge$ 或 ?。先自己填一遍，再展开对照。

| 小问 | 左边 | 右边 |
|---|---|---|
| (a) | $E(\ln X)$ | $\ln(EX)$ |
| (b) | $E(X)$ | $\sqrt{E(X^2)}$ |
| (c) | $E(\sin^2X)+E(\cos^2X)$ | $1$ |
| (d) | $E(\lvert X\rvert)$ | $\sqrt{E(X^2)}$ |
| (e) | $P(X>c)$ | $\frac{E(X^3)}{c^3}$ |
| (f) | $P(X\le Y)$ | $P(X\ge Y)$ |
| (g) | $E(XY)$ | $\sqrt{E(X^2)E(Y^2)}$ |
| (h) | $P(X+Y>10)$ | $P(X>5\text{ 或 }Y>5)$ |
| (i) | $E(\min(X,Y))$ | $\min(EX,EY)$ |
| (j) | $E(X/Y)$ | $\frac{EX}{EY}$ |
| (k) | $E(X^2(X^2+1))$ | $E(X^2(Y^2+1))$ |
| (l) | $E\left(\frac{X^3}{X^3+Y^3}\right)$ | $E\left(\frac{Y^3}{X^3+Y^3}\right)$ |

> [!success]- 提示与答案
> 
> | 小问 | 填 | 用的工具 | 一句话理由 |
> |---|---|---|---|
> | (a) | $\le$ | Jensen | $\ln$ 凹 |
> | (b) | $\le$ | 恒等式 / Jensen | $E(X^2)-(EX)^2=\operatorname{Var}X\ge0$ |
> | (c) | $=$ | 恒等式 + 线性 | $\sin^2+\cos^2\equiv1$ |
> | (d) | $\le$ | 同 (b) | 把 $X$ 换成 $\lvert X\rvert$（这里 $\lvert X\rvert=X$） |
> | (e) | $\le$ | Markov | $X>c\iff X^3>c^3$，再对 $X^3$ 用 Markov |
> | (f) | $=$ | 对称性 | i.i.d. 时 $(X,Y)$ 与 $(Y,X)$ 同分布 |
> | (g) | $\le$ | Cauchy–Schwarz | 直接套 |
> | (h) | $\le$ | 逐点（事件包含） | $X+Y>10\Rightarrow X>5$ 或 $Y>5$ |
> | (i) | $\le$ | 逐点 + 取期望 | $\min(X,Y)\le X$、$\le Y$，各取期望 |
> | (j) | $\ge$ | 独立拆分 + Jensen | $E(X/Y)=EX\cdot E(1/Y)$，$\frac1y$ 凸 |
> | (k) | $\ge$ | 独立拆分 + Jensen | 展开后两边都有 $+EX^2$，消去后只需比 $EX^4\ge(EX^2)^2=EX^2\,EY^2=E(X^2Y^2)$ |
> | (l) | $=$ | 对称性 | 交换 $X,Y$，左右互换 |
> 
> 12 小问里没有一个是 ?。这组题的题设 i.i.d.、为正，就是为了让每个关系都确定。

> [!remember] 一句话记住
> 这组 12 小问用到的工具只有六种：恒等式、对称性、逐点不等式、独立拆分、Jensen、Markov / Cauchy–Schwarz；题设给足条件时，答案很少是 ?。

### 专题 2｜工具使用顺序

按下面的顺序试，前一步能定下来就不往后走：

```mermaid
flowchart TD
  S["拿到判断题：列出全部题设"] --> A{"恒等式或对称性<br/>能直接给出 = 吗？"}
  A -->|能| EQ["填 =（c、f、l）"]
  A -->|不能| B{"两边对应的随机量<br/>能逐点比较吗？"}
  B -->|能| PW["逐点不等式再取期望（h、i）"]
  B -->|不能| C{"有独立条件<br/>且能写成 g(X)h(Y)？"}
  C -->|能| SP["先拆成期望之积"]
  SP --> D
  C -->|不能| D{"是函数的期望<br/>对期望的函数？"}
  D -->|是| JE["先判凹凸，再用 Jensen（a、b、j、k）"]
  D -->|不是| E{"是尾概率对矩？"}
  E -->|是| MK["Markov / Chebyshev（e）"]
  E -->|不是| F{"是乘积的期望<br/>对二阶矩？"}
  F -->|是| CS["Cauchy–Schwarz（g）"]
  F -->|不是| G["造两个方向相反的例子，才填 ?"]
```

1. **恒等式 / 对称性**：两边是不是本来就相等？i.i.d. 时交换 $X,Y$ 后分布不变。
2. **逐点不等式再取期望**：能否对每个结果 $\omega$ 都比较两边？能就取期望（或比较事件包含）。
3. **独立拆分**：有独立条件，式子能写成 $g(X)h(Y)$，就先拆成 $E\,g(X)\cdot E\,h(Y)$。图 1 的错正好在这一步。
4. **Jensen**：比较 $E\,g(X)$ 与 $g(EX)$，**先判 $g$ 在取值范围上的凹凸**，凸 $\ge$，凹 $\le$。讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布#2.1 五大概率不等式专题|Ch 10 讲义 §2.1]]。
5. **Markov / Chebyshev**：一边是尾概率，另一边是矩。必要时先对事件做单调变换（如 (e) 先立方）。讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布#3. Markov 不等式（Markov's Inequality）|Markov]]、[[Stat110-05-Ch10-概率不等式极限定理与抽样分布#4. Chebyshev 不等式（Chebyshev's Inequality）|Chebyshev]]。
6. **Cauchy–Schwarz**：乘积的期望对二阶矩。讲义见 [[Stat110-05-Ch10-概率不等式极限定理与抽样分布#1. Cauchy–Schwarz 不等式|Cauchy–Schwarz]]。
7. **反例判 ?**：前面都定不下来，才构造两个满足**全部**题设、方向相反的例子。只有一个“不相等”的例子，只能排除 $=$。

> [!remember] 一句话记住
> 顺序是恒等 / 对称 → 逐点 → 独立拆分 → Jensen → Markov / Chebyshev → Cauchy–Schwarz → 两个方向相反的反例才填 ?。

### 专题 3｜拆解图 1：为什么会误判

| 步骤 | 图 1 中的具体内容 | 可复用的问法 |
|---|---|---|
| 1. 列题设 | i.i.d.（独立 + 可交换）、为正 | 每个条件能换来什么工具？ |
| 2. 恒等 / 对称 | 两边形式不同，不能直接定 $=$；但交换给出 $E(X/Y)=E(Y/X)$，再用 AM–GM 即可定向（另一条路） | 两边本来就相等吗？交换后能得到什么？ |
| 3. 独立拆分 | $E(X/Y)=EX\cdot E(1/Y)$ | 能写成独立因子之积吗？ |
| 4. Jensen | $\frac1y$ 凸，$E(1/Y)\ge\frac1{EY}$ | 函数在取值范围上凹还是凸？ |
| 5. 合起来 | $E(X/Y)\ge\frac{EX}{EY}$ | 乘上的常数是正是负，方向变不变？ |

**为什么会误判。** 你直接从口号“$E(X/Y)\ne EX/EY$”跳到了第 7 步“填 ?”，漏掉了第 3、4 步，也没问“题目为什么特意写 i.i.d.”。判断题里，**题目额外给的条件几乎都有用**；把它们逐条列出来，就不会跳步。

还有一个逻辑上的漏洞：“不一定相等”只排除了 $=$。$\ge$ 允许不相等，所以“不相等”的例子再多，也推不出 ?。

> [!remember] 一句话记住
> 误判来自“口号盖过题设”：列出全部条件，按顺序试工具；“不一定相等”只能排除 $=$。

### 专题 4｜判断练习

在左右两边之间填 $=$、$\le$、$\ge$ 或 ?，并给出理由。

J1. $X,Y$ 为**同分布**的正随机变量（不要求独立），$E\lvert\ln X\rvert<\infty$：$E(X/Y)$ ___ $1$。

J2. $X,Y$ 独立同分布、为正：$E\left(\sqrt{XY}\right)$ ___ $E(X)$。

J3. $X,Y$ 独立同分布、方差有限：$\operatorname{Var}(X+Y)$ ___ $4\operatorname{Var}(X)$。

> [!success]- 提示与答案
> **J1** 填 $\ge$。没有独立，拆不开；改写成指数再用 Jensen：$E(X/Y)=E\left(e^{\ln X-\ln Y}\right)\ge e^{E\ln X-E\ln Y}=e^0=1$，最后一步用到同分布。所以图 1 只保留“同分布”也是 $\ge$。（例：$Z\sim\mathcal N(0,1)$，$X=e^Z$、$Y=e^{-Z}$ 同分布但不独立，$E(X/Y)=E\,e^{2Z}=e^2\approx7.39$，模拟 $7.405$；$X$ 在 $\{1,2,3\}$ 上均匀，$(X,Y)$ 按 $(1,2),(2,3),(3,1)$ 循环配对时 $E(X/Y)=\frac{25}{18}$，反向配对时为 $\frac{23}{18}$：两者都 $\ge1$ 但不相等，说明边缘同分布不等于可交换。）
> 
> **J2** 填 $\le$。独立拆分：$E\sqrt{XY}=E\sqrt X\cdot E\sqrt Y=(E\sqrt X)^2$；Jensen（或 $\operatorname{Var}\sqrt X\ge0$）：$(E\sqrt X)^2\le E(X)$。
> 
> **J3** 填 $\le$。独立时 $\operatorname{Var}(X+Y)=2\operatorname{Var}(X)\le4\operatorname{Var}(X)$；等号只在 $\operatorname{Var}X=0$ 时成立。对照：$\operatorname{Var}(2X)=4\operatorname{Var}(X)$，“$X+Y$”与“$2X$”不是一回事。

> [!remember] 一句话记住
> 判断题先列条件、再按顺序试工具：可交换可以用对称，仅同分布可以用 $e^{\ln}$ + Jensen，独立可以拆乘积，它们都只是工具，不是口号。

---

## 共同主线：先把组合量当成一个随机变量

图 1、2、4、6 的关键一步都是同一个动作：**把题里的组合量当成一个随机变量（或者在条件下当成常数），再套工具。** 卡住的地方都不是工具本身，而是没意识到“它可以被当成一个对象”。

| 图 | 题里的组合量 | 应该当成 | 然后套的工具 | 当时的情况 |
|---|---|---|---|---|
| 1 | $X/Y$ | 两个独立随机变量 $X$ 与 $\frac1Y$ 的乘积 | 乘积期望可拆 + Jensen | 当成拆不开的商，填了 ? |
| 2 | $\bar X_n$ | 一个随机变量，$E=\mu$，$\operatorname{Var}=\sigma^2/n$ | Chebyshev | 没当成随机变量，没做出来 |
| 4 | 给定 $I_1$ 时的 $I_1X_1+I_2X_2$ | $I_1$ 是常数，$X$ 就是 $X_1$ 或 $X_2$ | 直接写条件方差 | 把不加条件时的依赖带了进来 |
| 6 | $\hat p$ | $X/n$，$X\sim\operatorname{Bin}(n,p)$ | Chebyshev | 有现成名字，做对了 |

图 3、5 是同一主线的另一面：**条件化时到底固定了谁。** 图 3 要固定 $N$（固定后 $T$ 是二项，不是几何），图 4 要固定 $I_1$，图 5 要分清固定 $\theta$ 还是固定 $X$。这和 Ch 9 讲义的 [[Stat110-04-Ch9-条件期望与Adam-Eve法则#1. 核心认知：数 vs 随机变量|“数 vs 随机变量”]] 是同一个核心认知：$E(Y\mid X)$ 是 $X$ 的函数，给定 $X$ 时它是数，不给定时它是随机变量。

**信号与第一句话。** 看到下面这些对象，第一句先写括号里的内容：

- 商、乘积、根号（“能写成独立因子之积吗？”）；
- 样本均值、样本比例、Monte Carlo 估计（“它是随机变量，$E=$ ___，$\operatorname{Var}=$ ___”）；
- 混合分布、随机个数的和、带参数的模型（“给定 ___ 后，它是 ___”）；
- $E(\cdot\mid\cdot)$、$\operatorname{Var}(\cdot\mid\cdot)$（“固定 ___，对 ___ 平均”）。

---

## 错误模式总表

| # | 错误模式 | 出现在 | 误解本质 | 矫正动作与自检 |
|---|---|---|---|---|
| A | 没把组合量当成随机变量，或没在条件下把它当常数（**本篇主线**） | 图 1、2、4（图 6 做对） | 商、样本均值、混合被看成“拆不开的结果” | 第一句写“它是随机变量，$E=$ ?，$\operatorname{Var}=$ ?”或“给定 ___ 后它是常数” |
| B | 条件化时不清楚固定了谁（**跨篇第二次**） | 图 3、4、5；[[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#11｜图 11 · 第 7 题：室友对与条件期望 E(X｜N)\|上次图 11]] | 没对 $N$ 取条件，并把 $T$ 的边缘分布（几何）当成给定 $N$ 时的条件分布（实为二项）；取条件后还带着无条件的依赖；分不清 $E(\cdot\mid\theta)$ 与 $E(\cdot\mid X)$ | 写“固定 ___，对 ___ 平均”；“$Z=z$ 时 $X=$ ___” |
| C | 口号盖过题设（**跨篇第二次**） | 图 1；图 2（“LLN、CLT 只讲极限”后不知道还能用什么）；图 4（“两者相关”）；[[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#7｜图 7 · 某题 (b)：X、Y 独立同分布时 E(X/(X+Y)) 与 E(X)/E(X+Y)\|上次图 7]] | 记住的结论比题目给的条件更响 | 判断前逐条列出题设，问每条能换来什么工具 |
| D | 默认硬算（**跨篇第二次**） | 图 3；[[Stat 110 Beta 与 Gamma 分布、次序统计量错题反思#下次动笔前先写的三行\|上次“动笔前三行”]] | 习惯选“保证能走通”的定义 + 求和 / 积分 / 递推 | 先问随机个数、隐藏 regime、story，再决定是否硬算 |
| E | 不相关与独立混淆 | 图 4 | 以为方差可加、协方差为零都需要独立 | 方差可加只要 $\operatorname{Cov}=0$；独立要所有事件可分解 |

---

## 可复用方法清单

下表也是本篇的 **story 清单**。每条写“题型信号 + 一句话模板”。

| story / 方法 | 题型信号 | 一句话模板 | 本篇出处 |
|---|---|---|---|
| 随机个数项求和 → 先对 $N$ 取条件 | “$N$ 个独立项相加”，$N$ 随机 | “各项 i.i.d. 且与 $N$ 独立、相应矩存在时：给定 $N$，$S\mid N\sim$ ___；$ES=E(N)\,EX_1$，$\operatorname{Var}S=E(N)\operatorname{Var}X_1+(EX_1)^2\operatorname{Var}N$，$M_S(t)=E[M_{X_1}(t)^N]$（只在右边期望有限的 $t$ 上用）” | 图 3；练手 3.1、3.2 |
| W / L / R 竞争 → Geometric | 一串独立试验，每步几种结果，到某个结果为止 | “删掉不影响计数的结果，剩下每步是‘终止’的概率为 $\theta$，终止前的个数 $\sim\operatorname{Geom}(\theta)$” | 图 3 |
| 泊松稀疏化 | 泊松过程中每个事件独立地打标签 | “标为 A 的事件构成速率 $p\lambda$ 的泊松过程” | 练手 3.1、3.2 |
| 混合分布 → 指示变量表示 + Eve | “有时……有时……”、regime、隐藏类别 | “$X=IX_1+(1-I)X_2$；$\operatorname{Var}X=$ 组内平均方差 $+$ 组间均值方差” | 图 4；练手 4.1 |
| 共同因子 → 条件独立 | 两个量通过同一个参数或 regime 相关 | “若模型给出 $U,V$ 在 $Z$ 下条件独立且二阶矩有限，则 $\operatorname{Cov}(U,V)=\operatorname{Cov}\big(E(U\mid Z),E(V\mid Z)\big)$；两个条件均值相同时（如练手 4.3 都是 $p$）才化为 $\operatorname{Var}E(U\mid Z)$” | 图 4；练手 4.3 |
| 样本均值 / 比例 → 它本身是随机变量，用 Chebyshev | 要具体的 $n$、“至少 x%”、不给分布 | “$X_i$ i.i.d.、方差有限时：$E\bar X_n=\mu$，$\operatorname{Var}\bar X_n=\sigma^2/n$，$P(\lvert\bar X_n-\mu\rvert>c)\le\frac{\sigma^2}{nc^2}$” | 图 2、6；练手 2.1、2.2、6.1 |
| 最坏情况界 | 界里有未知参数 | “取未知参数的最坏值：$p(1-p)\le\frac14$，$[0,1]$ 值随机变量方差 $\le\frac14$” | 图 6；练手 2.2、6.2 |
| 独立拆分 + Jensen | 判断题里独立变量的商、积、根号 | “先拆成 $E\,g(X)\cdot E\,h(Y)$，再对每个因子判凹凸” | 图 1；J2 |
| 两种条件化方向 | 估计量、预测、$E(\cdot\mid\theta)$ 与 $E(\cdot\mid X)$ | “无偏：固定真值、对数据平均；Bayes：固定数据、对真值平均，比真值更集中（正态–正态等例中表现为向先验均值收缩）” | 图 5；练手 5.1–5.3 |

---

## 下次动笔前先写的三行

> [!tip] 💡 动笔前先写三行：它是什么随机变量、固定了谁、有没有 story
> **为什么这次又“做复杂”或卡住。** 图 3 和上次 Beta–Gamma 的大部分题一样，你默认走“定义 + 求和”这条保证能走通的路。图 1、2、4 则是工具都会，却没意识到题里的组合量可以当成一个随机变量（或常数）来套工具。两类问题的共同原因，是**动笔前没有先给对象“定性”**。
> 
> 动笔前按顺序问下面五句，前三句写在草稿纸最上面：
> 
> 1. **它是什么随机变量？** 写出它的表示：指示变量之和、样本均值、独立因子之积、混合。并写“$E=$ ___，$\operatorname{Var}=$ ___”。
> 2. **有没有随机个数 $N$ 或隐藏的 regime？** 有就先取条件，并写“给定 ___ 后，它是 ___”。
> 3. **有没有 story？** 竞争的 W / L / R、泊松稀疏化、对称性。
> 4. **题目要分布名，还是要一个保证？** 要分布名就找 story 或 MGF，要“具体的 $n$ / 至少 x%”就用 Chebyshev 这类不依赖分布的界。
> 5. **前四句都不行，再按定义求和或积分。**

---

## 练习建议

你的目标是量化研究（QR）。这一组题几乎每道都直接对应 QR 的日常：混合分布对应波动率 regime，Chebyshev 和样本量对应回测显著性与 Monte Carlo 误差，Bayes 收缩对应 alpha 与协方差估计。下面的练习把“把组合量当随机变量”和“先取条件”练成反射。

**1. 节奏（每次 20–30 分钟）。** 以今天为第 1 天：

| 时间 | 内容 | 时长 |
|---|---|---|
| 第 1 天 | 合上笔记重做开头的“闭卷重做”六题，只写关键一步（每题 3 行以内） | 25 分钟 |
| 第 2 天 | 不看答案做专题 1 的 (a)–(l)，每题写出用的是工具顺序里的第几步 | 20 分钟 |
| 第 4 天 | 练手 3.1、4.3、5.1、6.2，先写“动笔前三行”再算 | 30 分钟 |
| 第 7 天 | 计时 15 分钟做判断练习 J1–J3，再用 5 行代码模拟验证 | 20 分钟 |
| 之后每周一次 | 从 SP10、SP9 和 HW 里抽 1 道新题，先写三行、再选路线 | 30 分钟 |

**2. 判断题的 5 行模拟模板。** 拿不准方向时，先模拟定方向，再回去找证明：

```python
import numpy as np
r = np.random.default_rng(0)
X, Y = r.gamma(2, 1, 10**6), r.gamma(2, 1, 10**6)   # 换成题设允许的分布
print((X / Y).mean(), X.mean() / Y.mean())          # 比较两边
```

模拟只用来定方向。要填 $\ge$ 得给证明，要填 ? 得给两个满足全部题设、方向相反的精确例子。

**3. QR 方向的延伸题。**

- **回测显著性**：设日收益 i.i.d.，均值 $\mu$、标准差 $\sigma>0$ 有限。用 Chebyshev 求要多少天，才能保证样本均值落在 $\mu\pm0.1\sigma$ 内的概率至少 $95\%$；再用 CLT 估一次，体会两者的差距（$2000$ 天是 Chebyshev 的充分值，约 $385$ 天是 CLT 近似）。若各天只是边缘相同、彼此完全相关，样本均值的方差不会随天数下降，两个数都不成立。
- **混合模型**：自己设一个两状态 regime（低波动 $\sigma_1=1\%$、高波动 $\sigma_2=3\%$、高波动日占 $10\%$），用 Eve's law 算日波动率，用 (b) 的峰度公式算厚尾程度，再模拟验证。
- **收缩估计**：用练手 5.1 的正态–正态模型，设 $\tau$ 为“alpha 的先验离散度”、$\sigma$ 为“估计噪声”，算一算噪声越大时 alpha 估计应该收缩多少。

**4. 检验进步的标准。** 两周后再做闭卷重做的六题：每题第一行都能写出“它是什么随机变量 / 固定了谁”，图 1 一分钟内给出 $\ge$ 和理由，图 3 三行写出均值和方差。做到了，把 `mastery` 调到 3。

> [!verify]- 🔍 验算记录
> 回测显著性题：Chebyshev $\frac{\sigma^2/n}{(0.1\sigma)^2}=\frac{100}n\le0.05\Rightarrow n\ge2000$；CLT $0.1\sqrt n\ge1.96\Rightarrow n\ge384.2$，取 $385$。

> [!note]- 待确认
> - 六张图只有题目（图 4、图 6 带官方解答），没有你自己的解答。各题“你的做法”都按原话还原：图 1 填 ? 依据原话“所以写的 ?”；图 3 按定义算出结果、图 5 具体写法、图 6 是否先于看解答想到 $\hat p=X/n$，都是推测。
> - 图 1 的题干前提、图 4 的 (b) 问、图 5 的 (a)(b)(c) 三问在截图中被截掉，均据原题 PDF（SP10 与 HW10 含官方解答）补全。图 5 原题每问附的一句做法指引没有放进题目框和闭卷重做。
> - 原话“T|N 几何分布”的意思已由你确认（2026-12-07 更正）：给定 $N$ 时 $T$ 服从几何分布。此前误读成“$N$ 服从几何分布”。图 3 的诊断已据此改为条件分布与边缘分布的混淆（实际 $T\mid N\sim\operatorname{Bin}(N,p)$）；原话逐字保留未改。
> - 图 4 你只问了 $\operatorname{Var}(X\mid I_1)$ 这一步；协方差那条路你是否也做完，原话没提。
> - 题目原图已复制为 `Attachments/stat110-condvar-ineq-page-01.png` … `-06.png`。
> - 第 1–6 节内部的四个 `####` 小标题按模板固定写法保留（各节同名）；需要定位时请链到各节的 `###` 标题。
> - topics 里的 `[[Mixture Distributions]]`、`[[Bayesian Estimation]]` 是新起的写法，vault 里还没有同名或同义的 topic。
