---
categories:
  - "[[References]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 离散概率论]]"
topics:
  - "[[Formula Sheet]]"
status: done
aliases:
  - "离散概率论公式定理与解题套路速查表"
  - "REF-02"
  - "概率速查表"
chapter: "REF-02 - 离散概率论核心公式、六大分布、极限定理与期末 10 大解题套路"
created: 2026-11-23
updated: 2026-11-23
---

# ⚡ REF-02：离散概率论公式定理与解题套路速查表

> [!abstract]+ 速查手册定位
> 本表完整对接 `proba.pdf` 第 1–3 章（p.1–86），涵盖**六大常用离散分布参数总表、核心公理与数字特征公式、四类收敛层级与逼近阈值、以及期末高频 10 大证明与计算套路**，供第三轮考前刷题与模考检索使用。
>
> 关联笔记：[[00-MOC-课程学习总导航]] · [[PD-00-MOC-离散概率论导学与全局脉络|PD-00 导学]] · [[REF-01-中法数学核心术语与符号对照词典|REF-01 词典与勘误]]

---

## 一、六大常用离散分布参数对照总表（完全对齐 `proba.pdf` 记号）

> [!warning]+ 记号对齐提醒
> - **超几何分布 $\mathcal{H}(n, p, N)$**：讲义参数顺序为 `(抽样数 n, 胜率 p = N₁/N, 总球数 N)`（另有教材写 `(N, N₁, n)`，做题前务必看清参数含义）。
> - **几何分布 $\mathcal{G}(p)$**：讲义定义为**首次成功所需的试验次数**，取值在 $\mathbb{N}^* = \{1, 2, \dots\}$（非首次成功前的失败次数）。
> - **母函数**：$G_X(s) = \mathbb{E}(s^X)$；表格中 $q = 1 - p$，$N_1 = Np$。

| 分布名称与记号 | 取值范围 $X(\Omega)$ | 分布律 $\mathbb{P}(X = k)$ | 期望 $\mathbb{E}X$ | 方差 $\operatorname{Var}(X)$ | 概率母函数 $G_X(s)$ | 典型模型与可加性 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 离散均匀分布 $\mathcal{U}(\{1,\dots,n\})$ | $\{1, 2, \dots, n\}$ | $\frac{1}{n}$ | $\frac{n+1}{2}$ | $\frac{n^2 - 1}{12}$ | $\frac{s(1 - s^n)}{n(1 - s)}$ ($s \neq 1$) | 等可能掷骰子 / 随机抽号 |
| 伯努利分布 $\mathcal{B}(p)$ | $\{0, 1\}$ | $p^k (1-p)^{1-k}$ | $p$ | $pq$ | $q + ps$ | 单次成败试验（成功 $p$）；$X^2 = X$ |
| 二项分布 $B(n, p)$ | $\{0, 1, \dots, n\}$ | $\binom{n}{k} p^k (1-p)^{n-k}$ | $np$ | $npq$ | $(q + ps)^n$ | $n$ 次独立有放回抽样；$B(m,p) * B(n,p) = B(m+n,p)$ |
| 超几何分布 $\mathcal{H}(n, p, N)$ | $\{\max(0, n-N+N_1), \dots, \min(n, N_1)\}$ | $\frac{\binom{N_1}{k}\binom{N-N_1}{n-k}}{\binom{N}{n}}$ | $np$ | $npq \frac{N-n}{N-1}$ | 无初等闭式 | $n$ 次无放回 / 同时抽样；$N \to \infty$ 趋于 $B(n,p)$ |
| 几何分布 $\mathcal{G}(p)$ | $\mathbb{N}^* = \{1, 2, \dots\}$ | $p(1-p)^{k-1}$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ | $\frac{ps}{1 - qs}$ ($\lvert s \rvert < 1/q$) | 独立重复试验首次成功时刻；无记忆性 |
| 泊松分布 $\mathcal{P}(\lambda)$ ($\lambda > 0$) | $\mathbb{N} = \{0, 1, 2, \dots\}$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | $e^{\lambda(s-1)}$ | 稀有事件计数；$B(n,p_n)\to\mathcal{P}(\lambda)$；$\mathcal{P}(\lambda)*\mathcal{P}(\mu)=\mathcal{P}(\lambda+\mu)$ |

### 附：常用高斯分布 $\mathcal{N}(m, \sigma^2)$ 标准化与高频分位数（`proba.pdf` §3.4–3.5）

- 标准化关系：$X \sim \mathcal{N}(m, \sigma^2) \iff \frac{X - m}{\sigma} \sim \mathcal{N}(0, 1)$；分布函数对称性：$\Phi(-x) = 1 - \Phi(x)$。
- 常用双侧置信分位数（$\mathbb{P}(\lvert G \rvert \le y) = 2\Phi(y) - 1 = \beta$）：

| 置信水平 $\beta$ | $80\%$ ($0.80$) | $90\%$ ($0.90$) | $95\%$ ($0.95$) | $99\%$ ($0.99$) |
| :--- | :--- | :--- | :--- | :--- |
| 单侧累计概率 $\Phi(y) = \frac{1+\beta}{2}$ | $0.900$ | $0.950$ | $0.975$ | $0.995$ |
| 临界分位数 $y = y(\beta)$ | $1.28$ | $1.645$（讲义 Ex. 3.5.3 取 $1.64$） | $1.96$ | $2.576$ |

---

## 二、核心公理、运算律与数字特征公式速览

### 2.1 组合计数与事件运算（[[PD-01-集合运算与组合计数基础|PD-01]]、[[PD-04-离散与一般概率空间公理化|PD-04]]、[[PD-05-条件概率与全概率贝叶斯及独立性|PD-05]]）

| 主题 | 核心公式 | 使用前提 / 易错细节 |
| :--- | :--- | :--- |
| 排列与组合 | $A_n^k = \frac{n!}{(n-k)!}$，$C_n^k = \binom{n}{k} = \frac{A_n^k}{k!}$ | 约定 $k < 0$ 或 $k > n$ 时 $A_n^k = C_n^k = 0$ |
| Pascal 与范德蒙德恒等式 | $\binom{n+1}{k} = \binom{n}{k-1}+\binom{n}{k}$，$\binom{n+m}{k} = \sum_{i=0}^k \binom{n}{i}\binom{m}{k-i}$ | 超几何分布求和归一 $\sum_{k=0}^n p_k = 1$ 的代数本质 |
| 庞加莱容斥公式 | $\mathbb{P}\left(\bigcup_{i=1}^n A_i\right) = \sum_{k=1}^n (-1)^{k-1} \sum_{1\le i_1 < \cdots < i_k \le n} \mathbb{P}(A_{i_1}\cap\cdots\cap A_{i_k})$ | 见勘误 `#07`（外层求和指标是 $k$ 非 $i$） |
| 概率序列连续性 | $A_n \uparrow A \Rightarrow \mathbb{P}(A_n) \uparrow \mathbb{P}(A)$；$A_n \downarrow A \Rightarrow \mathbb{P}(A_n) \downarrow \mathbb{P}(A)$ | 用于证明 $F(-\infty)=0, F(+\infty)=1, F(x+)=F(x)$ |
| 链式法则（乘法公式） | $\mathbb{P}(A_1\cap\cdots\cap A_n) = \mathbb{P}(A_1)\mathbb{P}(A_2 \mid A_1)\cdots\mathbb{P}(A_n \mid A_1\cap\cdots\cap A_{n-1})$ | 需保证条件事件 $\mathbb{P}(A_1\cap\cdots\cap A_{n-1}) > 0$ |
| 全概率与 Bayes 公式 | $\mathbb{P}(A) = \sum_i \mathbb{P}(A \mid C_i)\mathbb{P}(C_i)$，$\mathbb{P}(C_j \mid A) = \frac{\mathbb{P}(A \mid C_j)\mathbb{P}(C_j)}{\mathbb{P}(A)}$ | $(C_i)$ 为 $\Omega$ 有限或可数划分 |
| 独立性充要刻画 | $A_1,\dots,A_n$ 独立 $\iff$ 对**所有**非空子集 $1\le i_1<\cdots<i_k\le n$ 乘积成立 | 两两独立 $\not\Rightarrow$ 相互独立；三者交积成立也不够 |

### 2.2 随机变量、期望方差、分布函数与不等式（[[PD-08-数学期望与转移公式及矩与方差|PD-08]]–[[PD-10-分布函数与概率母函数精讲|PD-10]]）

- **期望定义与转移公式**：$\mathbb{E}f(X) = \sum_{x \in X(\Omega)} f(x)\mathbb{P}(X=x) = \sum_{\omega \in \Omega} f(X(\omega))\mathbb{P}(\{\omega\})$（条件：$f \ge 0$ 或级数绝对收敛，依据离散 Fubini 定理）。
- **Koenig-Huygens 方差与协方差公式**：
$$
\operatorname{Var}(X) = \mathbb{E}(X^2) - (\mathbb{E}X)^2, \qquad \operatorname{Cov}(X,Y) = \mathbb{E}(XY) - (\mathbb{E}X)(\mathbb{E}Y)
$$
$$
\operatorname{Var}\left(\sum_{i=1}^n X_i\right) = \sum_{i=1}^n \operatorname{Var}(X_i) + 2\sum_{1\le i < j \le n}\operatorname{Cov}(X_i, X_j)
$$
- **期望严格单调性与零方差**：若 $X \ge Y\text{ p.s.}$ 且 $\mathbb{E}X = \mathbb{E}Y \in \mathbb{R}$，则 $X = Y\text{ p.s.}$；$\operatorname{Var}(X)=0 \iff \exists c, \mathbb{P}(X=c)=1$。
- **三大核心不等式**：
  1. **Markov 不等式**（$X \ge 0, a > 0$）：$\mathbb{P}(X \ge a) \le \frac{\mathbb{E}X}{a}$。
  2. **Tchebichev 不等式**（$\mathbb{E}X^2 < \infty, \varepsilon > 0$）：$\mathbb{P}(\lvert X - \mathbb{E}X \rvert > \varepsilon) \le \frac{\operatorname{Var}(X)}{\varepsilon^2}$。
  3. **Cauchy-Schwarz 不等式**（$\mathbb{E}X^2, \mathbb{E}Y^2 < \infty$）：$\lvert \mathbb{E}(XY) \rvert \le \sqrt{\mathbb{E}X^2 \mathbb{E}Y^2}$，等号 $\iff$ p.s. 线性相关（进而 $\lvert \rho(X,Y) \rvert \le 1$）。
- **分布函数（`f.r.`）跳跃与区间概率**（详见 ![[pd-cdf-step-jump.svg]]）：
  - $\mathbb{P}(X < x) = F(x-)$，$\mathbb{P}(X = x) = F(x) - F(x-)$；
  - $\mathbb{P}(X \in ]a, b]) = F(b) - F(a)$，$\mathbb{P}(X \in ]a, b[) = F(b-) - F(a)$。
- **概率母函数（`f.g.`）**：
  - $\mathbb{P}(X = k) = \frac{G_X^{(k)}(0)}{k!}$；$X, Y$ 独立 $\Rightarrow G_{X+Y}(s) = G_X(s)G_Y(s)$。
  - **阶乘矩公式（Théorème 2.49）**：$G_X'(1-) = \mathbb{E}X$，$G_X''(1-) = \mathbb{E}[X(X-1)]$，从而 $\operatorname{Var}(X) = G_X''(1-) + G_X'(1-) - (G_X'(1-))^2$。

---

## 三、收敛层级、近似阈值与统计推断速查（[[PD-11-依概率收敛与强大数定律|PD-11]]–[[PD-12-中心极限定理与置信区间假设检验|PD-12]]）

![[pd-convergence-hierarchy.svg]]

### 3.1 讲义规定的三大正态/泊松逼近实战阈值（`proba.pdf` p.79）

| 源分布 / 场景 | 目标近似分布 | 讲义明确阈值条件 | 标准化与连续性修正提示 |
| :--- | :--- | :--- | :--- |
| 一般 i.i.d. 和 $S_n = \sum_{i=1}^n X_i$ | $\mathcal{N}(nm, n\sigma^2)$ | $n \ge 30$（且 $\mathbb{E}X_1^2 < \infty, \sigma^2 > 0$） | $Y_n = \frac{S_n - nm}{\sqrt{n}\sigma} \xrightarrow{\mathcal{L}} \mathcal{N}(0,1)$ |
| 二项分布 $B(n, p)$ | $\mathcal{N}(np, npq)$ | $np \ge 20$ 且 $n(1-p) \ge 20$ | 若 $n$ 中等偏小，整数 $a\le b$ 务必用 $\pm 0.5$ 修正 |
| 泊松分布 $\mathcal{P}(\lambda)$ | $\mathcal{N}(\lambda, \lambda)$ | $\lambda > 18$（$\lambda \le 18$ 优先查泊松表） | $\frac{S - \lambda}{\sqrt{\lambda}} \approx \mathcal{N}(0, 1)$；小 $\lambda$ 加 $\pm 0.5$ 显著提精度 |
| 二项分布 $B(n, p)$ | $\mathcal{P}(np)$ | $np < 20$ 且 $p \le 0.1$ | $p \le 0.1$ 保证 $np(1-p) \approx np$ 方差接近 |

![[pd-tcl-continuity-correction.svg]]

### 3.2 置信区间、区间预测与假设检验对照（`proba.pdf` §3.5）

| 任务类型 | 已知条件 / 目标 | 核心公式（置信度 $\beta$，双侧 $y > 0$ 满足 $\Phi(y) = \frac{1+\beta}{2}$） |
| :--- | :--- | :--- |
| 均值区间估计 | 未知 $\mathbb{E}X_1$，样本均值 $\bar{X}_n$ | $\mathbb{E}X_1 \in I_c := \left[\bar{X}_n - y\sqrt{\frac{\operatorname{Var}(X_1)}{n}}, \; \bar{X}_n + y\sqrt{\frac{\operatorname{Var}(X_1)}{n}}\right]$ |
| 样本均值预测 | 已知 $\mathbb{E}X_1$，预测 $\bar{X}_n$ | $\bar{X}_n \in \bar{I}_c := \left[\mathbb{E}X_1 - y\sqrt{\frac{\operatorname{Var}(X_1)}{n}}, \; \mathbb{E}X_1 + y\sqrt{\frac{\operatorname{Var}(X_1)}{n}}\right]$ |
| 频率保守估计 | $X_i \sim \mathcal{B}(p)$ 未知 $p$ | 利用 $pq = p(1-p) \le \frac{1}{4}$ 保守放大：$p \in \left[f_n - \frac{y}{2\sqrt{n}}, \; f_n + \frac{y}{2\sqrt{n}}\right]$（样本量 $n \ge \frac{y^2}{4\varepsilon^2}$） |
| 显著性检验 `(H0)` vs `(H1)` | 检验 $\mathbb{E}X_1 = m$（风险 $1-\beta$） | **拒绝 `(H0)` 准则**：$\left\lvert \frac{\bar{X}_n - m}{\sqrt{\operatorname{Var}(X_1)/n}} \right\rvert > y$ |

---

## 四、期末高频 10 大证明与计算解题套路

> [!question]- 套路 01：建模“同时抽取 vs 有序无放回”并验证兼容
> 1. 若事件不涉及抽取次序（Symétrique par permutation），推荐首选**无序组合样本空间** $\Omega = \{\omega \subset E : \operatorname{card}\omega = n\}$（古典概型分母 $\binom{N}{n}$）；
> 2. 若题目同时要求验证有序模型 $\Omega'$：分子用 $A_n^k \text{（位置或顺序分配）}$ 配合 $\binom{n}{k} A_{N_1}^k A_{N-N_1}^{n-k}$，最后利用 $A_m^r = \binom{m}{r} r!$ 约分必得同一结果（参见 [[PD-02-有限概率空间与古典概型|PD-02]] Loto 例题）。

> [!question]- 套路 02：用 Cantor 区间套或对比注入构造证明不可数 / 等势
> 1. **证明不可数**：反设集合可列 $\{a_0, a_1, \dots\}$，每步三分构造 $I_{n+1} \subset I_n$ 使 $a_n \notin I_{n+1}$（**注意下标对齐 $I_{n+1}$ 躲避 $a_n$**），由闭区间套得 $b \in \bigcap I_n$ 诱发矛盾；
> 2. **证明等势**：优先找“一面单射 + 一面满射”（Corollaire 1.11）或利用双射传递链 $]0,1[ \cong \mathbb{R}$（例如 $\tan(\pi(x - 1/2))$）再借助 Cantor-Schröder-Bernstein 闭合边界点（参见 [[PD-03-可数集与无穷基数理论|PD-03]]）。

> [!question]- 套路 03：用序列连续性与零概率并证明 $\mathbb{P}(A)=0$ 或 $\mathbb{P}(A)=1$
> 1. 遇到单调事件列或“至少/至多/严格不等式”极限，改写为 $\bigcup_{n=1}^\infty$ 或 $\bigcap_{n=1}^\infty$，套用 $\sigma$-可加性推出的序列连续性；
> 2. 要证 $Z = 0\text{ p.s.}$（当 $Z \ge 0$ 且 $\mathbb{E}Z=0$），写出 $\{Z > 0\} = \bigcup_{n=1}^\infty \{Z > 1/n\}$，由 Markov 不等式得每项概率为 $0$，可数并概率 $\le \sum 0 = 0$（参见 [[PD-09-概率不等式与协方差相关系数|PD-09]]）。

> [!question]- 套路 04：全概率与 Bayes 逆概率“三步标准答题格式”
> 1. **Step 1 命名与划分**：清晰定义结果事件 $A$ 与完备原因划分 $C_1, \dots, C_n$（互斥且并集为 $\Omega$）；
> 2. **Step 2 翻译数据**：写明已知先验 $\mathbb{P}(C_i)$ 与似然 $\mathbb{P}(A \mid C_i)$；
> 3. **Step 3 两步套公式**：先用全概率求分母 $\mathbb{P}(A)$，再代入 Bayes 求各后验 $\mathbb{P}(C_j \mid A)$ 并比较大小（参见 [[PD-05-条件概率与全概率贝叶斯及独立性|PD-05]]）。

> [!question]- 套路 05：随机变量函数 $(S, D)$ 的联合分布与独立性判定
> 1. 切忌盲目只算边际分布！先列出基础变量 $(X,Y)$ 所有取值组合的概率表，再映射出 $(S, D)$ 取值表；
> 2. 判断独立时，**优先找联合概率为 $0$ 但两侧边际均非 $0$ 的格子**（即 $0 = \mathbb{P}(S=s, D=d) \neq \mathbb{P}(S=s)\mathbb{P}(D=d)$），一击否决独立性（参见 [[PD-06-离散随机变量与联合边际分布及独立性|PD-06]]）。

> [!question]- 套路 06：高阶矩计算与示性函数分解技巧（$\mathbb{E}X^2, \operatorname{Var}, \operatorname{Cov}$）
> 1. 对于计数型离散变量（二项、超几何、部分几何/匹配问题），**拆成示性函数或 Bernoulli 之和** $S = \sum_{i=1}^n X_i$，求 $\mathbb{E}S$ 用线性性（无需独立！），求 $\operatorname{Var}(S)$ 用协方差展开 $\sum \operatorname{Var}(X_i) + 2\sum_{i<j}\operatorname{Cov}(X_i,X_j)$；
> 2. 直接对分布律求二阶矩 $\mathbb{E}X^2$ 时，恒等变形 $k^2 = k(k-1) + k$ 以消去 $k!(n-k)!$ 中的阶乘因子；对 Bernoulli 变量直接利用 $X_i^2 = X_i$（参见 [[PD-08-数学期望与转移公式及矩与方差|PD-08]]）。

> [!question]- 套路 07：概率母函数 `G_X(s)` 四连击（求分布律、期望方差、独立和再生性）
> 1. **求分布**：识别已知幂级数展开并比较 $s^k$ 系数；
> 2. **求期望方差**：求一二阶导令 $s \uparrow 1$ 得 $\mathbb{E}X = G'(1-)$ 与 $\operatorname{Var}(X) = G''(1-) + G'(1-) - (G'(1-))^2$；
> 3. **独立和分布**：计算 $G_{X+Y}(s) = G_X(s)G_Y(s)$，认出目标分布的唯一母函数形式（如 $(q+ps)^{m+n}$ 或 $e^{(\lambda+\mu)(s-1)}$），由母函数唯一性秒证再生性（参见 [[PD-10-分布函数与概率母函数精讲|PD-10]]）。

> [!question]- 套路 08：证明 $X_n \to X\text{ p.s.}$ 的 Borel-Cantelli 黄金模板
> 1. 先按题意固定任意 $\varepsilon > 0$，利用 Markov / Tchebichev / 高阶矩不等式把尾概率 $\mathbb{P}(\lvert X_n - X \rvert \ge \varepsilon)$ 放大为一个可求级数通项（常见如 $\frac{\mathbb{E}(S_n^4)}{n^4 \varepsilon^4} = O(n^{-2})$ 或 $e^{-c n}$）；
> 2. 验证级数 $\sum_{n=1}^\infty \mathbb{P}(\lvert X_n - X \rvert \ge \varepsilon) < \infty$；
> 3. 援引 **Théorème 3.9（Borel-Cantelli 判别法）** 直接得出 $X_n \xrightarrow{\text{p.s.}} X$（参见 [[PD-11-依概率收敛与强大数定律|PD-11]]）。

> [!question]- 套路 09：TCL 近似计算与 $\pm 0.5$ 连续性修正决策链
> 1. 核对独立同分布与阈值（$np \ge 20, n(1-p) \ge 20$ 或 $\lambda > 18$）；
> 2. 若题目要求整数值区间的概率（如 $\mathbb{P}(S \le 15)$ 或 $\mathbb{P}(S = k)$）且 $n$ 或 $\lambda$ 不算极大，先改写整数区间端点：$a \mapsto a - 0.5$，$b \mapsto b + 0.5$；
> 3. 标准化 $z = \frac{\text{端点} - \mathbb{E}S_n}{\sqrt{\operatorname{Var}(S_n)}}$，利用 $\Phi(-x) = 1 - \Phi(x)$ 查正态表作差（参见 [[PD-12-中心极限定理与置信区间假设检验|PD-12]]）。

> [!question]- 套路 10：反求样本量 $n$ 与假设检验标准结论模板
> 1. **反求样本量 $n$**：将 $\mathbb{P}(\lvert f_n - p \rvert \le \varepsilon_0) \ge \beta$ 转化为 $\varepsilon_0 \ge y(\beta)\sqrt{\frac{pq}{n}}$，再放缩 $pq \le \frac{1}{4}$（切勿漏掉这步无条件上界！）解出 $n \ge \lceil \frac{y(\beta)^2}{4\varepsilon_0^2} \rceil$；
> 2. **检验均值/频率**：写明 `(H0)` 与 `(H1)`，计算在 `(H0)` 下临界误差半径 $\varepsilon = y(\beta)\sqrt{\frac{\operatorname{Var}(X_1)}{n}}$，比较 $\lvert \bar{X}_n - m \rvert$ 与 $\varepsilon$（或标准化统计量与 $y(\beta)$），给出“拒绝/不拒绝 `(H0)`（风险 $1-\beta$）”的标准结论（参见 [[PD-12-中心极限定理与置信区间假设检验|PD-12]]）。
