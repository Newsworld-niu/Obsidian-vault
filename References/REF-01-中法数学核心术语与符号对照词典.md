---
categories:
  - "[[References]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 离散概率论]]"
  - "[[L2 常微分方程]]"
  - "[[数学分析（多元微分学）]]"
topics:
  - "[[Formula Sheet]]"
status: done
aliases:
  - "中法数学核心术语与符号对照词典"
  - "REF-01"
  - "讲义原文勘误总表"
chapter: "REF-01 - 中法数学核心术语、符号习惯对比与讲义勘误总表"
created: 2026-11-23
updated: 2026-12-13
---

# 📖 REF-01：中法数学核心术语与符号对照词典（附讲义 18 处勘误总表）

> [!abstract]+ 本参考手册用途
> 1. 完整收录 `proba.pdf`（离散概率论）、`edo.pdf`（常微分方程，含首页大纲第 2–4 章拓展核心词）与数学分析 Chapitre 11 多元微分学核心术语，共 **190+ 个高频中法双语数学术语**。
> 2. 梳理中法/英美教材在 **区间记号、小数点、自然数零点、单调性措辞、组合记号、随机变量参数化** 上的关键差异，避免做题和考试误读。
> 3. 完整整理并逐条纠偏两份课程 PDF 原稿中的 **18 处印刷/排版/数学笔误**。
>
> 返回导航：[[00-MOC-课程学习总导航]] · [[REF-02-离散概率论公式定理与解题套路速查表|REF-02 概率速查]] · [[REF-03-常微分方程公式定理与解题套路速查表|REF-03 EDO 速查]]

---

## 一、中法核心数学术语分类对照表（共 190+ 词条）

### 1.1 集合论、组合计数与无穷基数（`proba.pdf` §1.1, §1.3）

| 法语原词（含词性/说明） | 中文标准译名 | 常用记号 / 说明 | 关联笔记 |
| :--- | :--- | :--- | :--- |
| ensemble des parties de $\Omega$ | $\Omega$ 的幂集 | $\mathcal{P}(\Omega)$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| réunion (dénombrable) | （可数）并集 | $A \cup B, \bigcup_{n=0}^{\infty} A_n$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| intersection (dénombrable) | （可数）交集 | $A \cap B, \bigcap_{n=0}^{\infty} A_n$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| complémentaire de $A$ | $A$ 的补集 | $A^c = \Omega \setminus A$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| $A$ privé de $B$ | 差集（$A$ 减 $B$） | $A \setminus B$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| lois (symétriques) de Morgan | 德摩根律（对偶律） | $(A \cup B)^c = A^c \cap B^c$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| produit cartésien | 笛卡尔积 | $E_1 \times E_2$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| cardinal d'un ensemble | 集合的基数（元素个数） | $\operatorname{card} E$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| règle multiplicative / additive | 乘法原理 / 加法原理 | 分步乘法 / 分类加法 | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| arrangement (sans répétition) | （无重复）排列 | $A_n^k = n(n-1)\cdots(n-k+1)$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| $k$-uplet | $k$ 元有序组 | $(x_1, \dots, x_k)$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| combinaison | 组合 | $C_n^k = \binom{n}{k}$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| formule / triangle de Pascal | 帕斯卡公式 / 帕斯卡三角（杨辉三角） | $\binom{n+1}{k} = \binom{n}{k-1} + \binom{n}{k}$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| extension de la formule de Pascal | 范德蒙德卷积（帕斯卡扩展公式） | $\binom{n+m}{k} = \sum_{i=0}^k \binom{n}{i}\binom{m}{k-i}$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| formule du binôme de Newton | 牛顿二项式定理 | $(a+b)^n = \sum_{k=0}^n \binom{n}{k} a^k b^{n-k}$ | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| dénombrement | 计数 / 组合计数 | — | [[PD-01-集合运算与组合计数基础\|PD-01]] |
| ensemble dénombrable | 可数集（讲义指无穷可数） | 存在双射 $\mathbb{N} \to E$ | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| au plus dénombrable | 至多可数（有限或可数） | 存在满射 $\mathbb{N} \to E$ | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| injection / surjection / bijection | 单射 / 满射 / 双射 | — | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| équipotent (à) | 等势（存在双射） | $\operatorname{card} E = \operatorname{card} F$ | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| ordre en diagonale | 对角线枚举法 | 证明 $\mathbb{N}^2$ 与可数并可数 | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| théorème des intervalles emboîtés | 闭区间套定理 | $\bigcap_{n=0}^{\infty} I_n = \{b\}$ | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| développement dyadique standard | 标准二进制小数展开 | 不以连续无穷个 $1$ 结尾 | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| fonction indicatrice | 示性函数（指示函数） | $\mathbf{1}_A$ | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| puissance du continu | 连续统基数 | $2^{\aleph_0} = \operatorname{card} \mathbb{R}$ | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| hypothèse du continu | 连续统假设 | 不存在 $\aleph_0 < \aleph < 2^{\aleph_0}$ | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| indécidable (dans ZFC) | （在 ZFC 中）不可判定的 | Gödel (1938) & Cohen (1963) | [[PD-03-可数集与无穷基数理论\|PD-03]] |
| partie positive / partie négative | 正部 / 负部 | $x^+ = \max(x,0), x^- = \max(-x,0)$ | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |
| famille sommable | 可和族 | $\sum_{i \in I} \lvert a_i \rvert < \infty$ | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |

### 1.2 概率空间、条件概率与独立性（`proba.pdf` §1.2, §1.4–1.6）

| 法语原词 | 中文标准译名 | 常用记号 / 说明 | 关联笔记 |
| :--- | :--- | :--- | :--- |
| expérience aléatoire | 随机试验 | — | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| univers | 样本空间 | $\Omega$ | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| éventualité / issue | 样本点 / 可能结果 | $\omega \in \Omega$ | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| événement | 事件 | $A \subset \Omega$ 或 $A \in \mathcal{F}$ | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| événement élémentaire | 基本事件（单点集） | $\{\omega\}$ | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| événements disjoints / incompatibles | 互斥事件（不相交） | $A \cap B = \emptyset$ | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| équiprobable / probabilité uniforme | 等可能的 / 古典（均匀）概型 | $\mathbb{P}(A) = \operatorname{card} A / \operatorname{card} \Omega$ | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| tirage avec remise / sans remise | 有放回抽样 / 无放回抽样 | 对应二项 / 超几何模型 | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| tirage simultané / successif | 同时抽取 / 依次抽取 | 秩序不影响对称事件概率 | [[PD-02-有限概率空间与古典概型\|PD-02]] |
| tribu (ou $\sigma$-algèbre) | $\sigma$-代数（事件域） | $\mathcal{F} \subset \mathcal{P}(\Omega)$ | [[PD-04-离散与一般概率空间公理化\|PD-04]] |
| espace mesurable | 可测空间 | $(\Omega, \mathcal{F})$ | [[PD-04-离散与一般概率空间公理化\|PD-04]] |
| espace de probabilité (discret / général) | （离散/一般）概率空间 | $(\Omega, \mathbb{P})$ 或 $(\Omega, \mathcal{F}, \mathbb{P})$ | [[PD-04-离散与一般概率空间公理化\|PD-04]] |
| $\sigma$-additivité / sous-$\sigma$-additivité | $\sigma$-可加性 / 次 $\sigma$-可加性 | 可列不交并概率等于级数和 | [[PD-04-离散与一般概率空间公理化\|PD-04]] |
| formule de Poincaré | 庞加莱公式（容斥原理） | 并集概率交错和公式 | [[PD-04-离散与一般概率空间公理化\|PD-04]] |
| continuité séquentielle (monotone) | 概率的序列连续性（下/上连续） | $A_n \uparrow A \Rightarrow \mathbb{P}(A_n) \uparrow \mathbb{P}(A)$ | [[PD-04-离散与一般概率空间公理化\|PD-04]] |
| tribu borélienne | Borel $\sigma$-代数 | 由开区间生成的 $\sigma$-代数 | [[PD-10-分布函数与概率母函数精讲\|PD-10]] |
| mesure de Lebesgue | 勒贝格测度 | $\mathbb{P}(]a,b[) = b-a$ | [[PD-10-分布函数与概率母函数精讲\|PD-10]] |
| ensemble négligeable | 零测集（可忽略集） | $\mathbb{P}(N) = 0$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| probabilité conditionnelle | 条件概率 | $\mathbb{P}(B \mid A) = \mathbb{P}(A \cap B)/\mathbb{P}(A)$ | [[PD-05-条件概率与全概率贝叶斯及独立性\|PD-05]] |
| règle de chaîne / probabilités composées | 链式法则（乘法公式） | $\mathbb{P}(A_1 \cap \cdots \cap A_n)$ | [[PD-05-条件概率与全概率贝叶斯及独立性\|PD-05]] |
| système complet d'événements / partition | 完备事件组 / 样本空间划分 | $C_1, \dots, C_n$ 两两不交且并为 $\Omega$ | [[PD-05-条件概率与全概率贝叶斯及独立性\|PD-05]] |
| formule des probabilités totales | 全概率公式 | $\mathbb{P}(A) = \sum_i \mathbb{P}(A \mid C_i)\mathbb{P}(C_i)$ | [[PD-05-条件概率与全概率贝叶斯及独立性\|PD-05]] |
| formule de Bayes | 贝叶斯公式（逆概率公式） | 由果溯因求 $\mathbb{P}(C_j \mid A)$ | [[PD-05-条件概率与全概率贝叶斯及独立性\|PD-05]] |
| indépendance deux à deux | 两两独立 | $\mathbb{P}(A_i \cap A_j) = \mathbb{P}(A_i)\mathbb{P}(A_j)$ | [[PD-05-条件概率与全概率贝叶斯及独立性\|PD-05]] |
| indépendance mutuelle | 相互独立 | 任意子族乘积成立 | [[PD-05-条件概率与全概率贝叶斯及独立性\|PD-05]] |

### 1.3 随机变量、常用分布与数字特征（`proba.pdf` §2.1–2.12）

| 法语原词 | 中文标准译名 | 常用记号 / 说明 | 关联笔记 |
| :--- | :--- | :--- | :--- |
| variable aléatoire (réelle discrète) | （实值离散）随机变量 | 缩写 `v.a.r.` / `v.a.` | [[PD-06-离散随机变量与联合边际分布及独立性\|PD-06]] |
| vecteur aléatoire | 随机向量 | $X = (X_1, \dots, X_n)$ | [[PD-06-离散随机变量与联合边际分布及独立性\|PD-06]] |
| loi d'une variable aléatoire | 随机变量的分布（律） | $\mathbb{P}_X$ 或 $\{\mathbb{P}(X=x)\}$ | [[PD-06-离散随机变量与联合边际分布及独立性\|PD-06]] |
| loi conjointe / lois marginales | 联合分布 / 边际分布 | $(X_1, \dots, X_n)$ 与单分量 $X_i$ | [[PD-06-离散随机变量与联合边际分布及独立性\|PD-06]] |
| loi produit | 乘积分布 | 独立时的联合分布 | [[PD-06-离散随机变量与联合边际分布及独立性\|PD-06]] |
| loi uniforme discrète | 离散均匀分布 | $\mathcal{U}(\{1,\dots,n\})$ | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |
| loi de Bernoulli | 伯努利分布（0-1 分布） | $\mathcal{B}(p)$ | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |
| loi binomiale | 二项分布 | $B(n, p)$ | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |
| loi hypergéométrique (hyper-géométrique) | 超几何分布 | $\mathcal{H}(n, p, N)$，注意参数顺序 | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |
| loi géométrique | 几何分布 | $\mathcal{G}(p)$，取值为 $\mathbb{N}^*$ | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |
| loi de Poisson | 泊松分布 | $\mathcal{P}(\lambda)$ | [[PD-07-常用离散分布族与可和族级数理论\|PD-07]] |
| espérance mathématique (moyenne) | 数学期望（均值） | $\mathbb{E}(X)$ 或 $\mathbb{E}X$ | [[PD-08-数学期望与转移公式及矩与方差\|PD-08]] |
| variable intégrable | 可积随机变量 | $\mathbb{E}\lvert X \rvert < \infty$ | [[PD-08-数学期望与转移公式及矩与方差\|PD-08]] |
| formule de transfert | 转移公式（复合函数期望公式） | $\mathbb{E}f(X) = \sum f(x)\mathbb{P}(X=x)$ | [[PD-08-数学期望与转移公式及矩与方差\|PD-08]] |
| linéarité de l'espérance | 期望的线性性 | $\mathbb{E}(aX+bY) = a\mathbb{E}X + b\mathbb{E}Y$ | [[PD-08-数学期望与转移公式及矩与方差\|PD-08]] |
| moment d'ordre $p$ | $p$ 阶矩 | $\mathbb{E}(X^p)$（绝对矩 $\mathbb{E}\lvert X \rvert^p < \infty$） | [[PD-08-数学期望与转移公式及矩与方差\|PD-08]] |
| variance / écart-type | 方差 / 标准差 | $\operatorname{Var}(X) = \sigma^2(X), \sigma(X)$ | [[PD-08-数学期望与转移公式及矩与方差\|PD-08]] |
| formule de Koenig(-Huygens) | 柯尼希-惠更斯方差/协方差公式 | $\operatorname{Var}(X) = \mathbb{E}X^2 - (\mathbb{E}X)^2$ | [[PD-08-数学期望与转移公式及矩与方差\|PD-08]] |
| inégalité de Markov / Tchebichev | 马尔可夫不等式 / 切比雪夫不等式 | 尾概率上界估计 | [[PD-09-概率不等式与协方差相关系数\|PD-09]] |
| presque sûrement (`p.s.`) | 几乎必然（以概率 1） | $\mathbb{P}(\{\omega : p(\omega)\}) = 1$ | [[PD-09-概率不等式与协方差相关系数\|PD-09]] |
| covariance / bilinéarité | 协方差 / 双线性性 | $\operatorname{Cov}(X,Y)$ | [[PD-09-概率不等式与协方差相关系数\|PD-09]] |
| inégalité de Cauchy-Schwarz | 柯西-施瓦茨不等式 | $\lvert \mathbb{E}(XY) \rvert \le \sqrt{\mathbb{E}X^2 \mathbb{E}Y^2}$ | [[PD-09-概率不等式与协方差相关系数\|PD-09]] |
| coefficient de corrélation linéaire | 线性相关系数 | $\rho(X,Y) \in [-1, 1]$ | [[PD-09-概率不等式与协方差相关系数\|PD-09]] |
| variables décorrélées (non corrélées) | 不相关随机变量 | $\operatorname{Cov}(X,Y) = 0$（弱于独立） | [[PD-09-概率不等式与协方差相关系数\|PD-09]] |
| fonction de répartition (`f.r.`) | 分布函数（累积分布函数） | $F(x) = \mathbb{P}(X \le x)$ | [[PD-10-分布函数与概率母函数精讲\|PD-10]] |
| continue à droite / limite à gauche | 右连续 / 左极限 | $F(x+) = F(x), F(x-) = \mathbb{P}(X < x)$ | [[PD-10-分布函数与概率母函数精讲\|PD-10]] |
| série entière / rayon de convergence | 幂级数 / 收敛半径 | $\sum a_n x^n, R \in [0,\infty]$ | [[PD-10-分布函数与概率母函数精讲\|PD-10]] |
| fonction génératrice (`f.g.`) | 概率母函数（生成函数） | $G_X(s) = \mathbb{E}(s^X)$ | [[PD-10-分布函数与概率母函数精讲\|PD-10]] |
| dérivée à gauche | 左导数 | $G_g^{(k)}(1) = G^{(k)}(1-)$ | [[PD-10-分布函数与概率母函数精讲\|PD-10]] |

### 1.4 极限定理与统计推断（`proba.pdf` §3.1–3.5）

| 法语原词 | 中文标准译名 | 常用记号 / 说明 | 关联笔记 |
| :--- | :--- | :--- | :--- |
| indépendantes et identiquement distribuées (`i.i.d.`) | 独立同分布 | $\mathbb{E}X_i, \operatorname{Var}(X_i)$ 相同 | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| moyenne empirique / fréquence empirique | 样本均值 / 样本频率（经验均值/频率） | $\bar{X}_n = S_n/n, f_n$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| convergence en probabilité | 依概率收敛 | $X_n \xrightarrow{\mathbb{P}} X$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| convergence presque sûre (`p.s.`) | 几乎必然收敛 | $X_n \xrightarrow{\text{p.s.}} X$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| convergence en loi | 依分布收敛（依律收敛） | $X_n \xrightarrow{\mathcal{L}} X$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| convergence en moyenne quadratique ($L^2$) | 均方收敛 | $\mathbb{E}\lvert X_n - X \rvert^2 \to 0$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| loi faible / forte des grands nombres (`LFGN` / `LSGN`) | 弱大数定律 / 强大数定律 | $\bar{X}_n \to \mathbb{E}X_1$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| limite supérieure / inférieure d'événements | 事件列的上极限 / 下极限 | $\limsup A_n, \liminf A_n$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| lemme de Borel-Cantelli | 博雷尔-坎泰利引理 | $\sum \mathbb{P}(A_n) < \infty \Rightarrow \mathbb{P}(\limsup A_n)=0$ | [[PD-11-依概率收敛与强大数定律\|PD-11]] |
| variable aléatoire à densité | 连续型随机变量（带密度） | $\mathbb{P}(X \le x) = \int_{-\infty}^x f(t)\,dt$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| loi gaussienne / normale (centrée réduite) | 高斯分布 / （标准）正态分布 | $\mathcal{N}(m,\sigma^2)$ 与 $\mathcal{N}(0,1)$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| théorème central limite (`TCL`) | 中心极限定理 | $\frac{S_n - n\mathbb{E}X_1}{\sqrt{n\operatorname{Var}(X_1)}} \xrightarrow{\mathcal{L}} \mathcal{N}(0,1)$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| correction de continuité | 连续性修正 | 整数值逼近边界加减 $0,5$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| intervalle de confiance / niveau de confiance | 置信区间 / 置信水平 | $I_c$ 与置信度 $\beta$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| prévision par intervalle | 经验均值的区间预测 | 已知 $\mathbb{E}X_1$ 预测 $\bar{X}_n \in \bar{I}_c$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| test de la moyenne / de la fréquence | 均值检验 / 频率检验 | 假设检验 `(H0)` vs `(H1)` | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| hypothèse nulle / hypothèse alternative | 原假设 / 备择假设 | `(H0)` 与 `(H1)` | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |
| critère de rejet / risque d'erreur | 拒绝域准则 / 犯第一类错误风险 | 拒绝风险 $1 - \beta$ | [[PD-12-中心极限定理与置信区间假设检验\|PD-12]] |

### 1.5 常微分方程基础、局部与全局理论（`edo.pdf` Chap. 1）

| 法语原词 | 中文标准译名 | 常用记号 / 说明 | 关联笔记 |
| :--- | :--- | :--- | :--- |
| équation différentielle ordinaire (`EDO`) | 常微分方程 | — | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| équation résolue / non-résolue | 显式（已解）方程 / 隐式方程 | $x^{(n)} = f(t,x,\dots,x^{(n-1)})$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| membre de droite | 右端项（向量场函数） | $f(t, x)$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| problème de Cauchy | 柯西问题（初值问题） | $x'(t)=f(t,x(t)), x(t_0)=x_0$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| condition initiale / données initiales | 初始条件 / 初值数据 | $(t_0, x_0) \in U$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| forme intégrale | 等价积分形式 | $u(t) = x_0 + \int_{t_0}^t f(s,u(s))\,ds$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| (globalement / localement) Lipschitz par rapport à la deuxième variable | 关于第二变元（全局/局部）利普希茨连续 | $\lVert f(t,x)-f(t,y) \rVert \le L\lVert x-y \rVert$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| théorème de Cauchy-Lipschitz | 柯西-利普希茨定理（Picard-Lindelöf） | 局部存在唯一性定理 | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| contraction / théorème du point fixe de Banach | 压缩映射 / 巴拿赫不动点定理 | $d(Tx,Ty) \le K d(x,y), K \in ]0,1[$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| espace métrique complet | 完备度量空间 | 如 $(C([a,b],\mathbb{R}^n), \lVert \cdot \rVert_\infty)$ | [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] |
| solution maximale / durée de vie | 最大解（饱和解）/ 生命期 | $u_{\max} : ]t_-, t_+[ \to \Omega$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| lemme de recollement | 粘合引理（解的延拓唯一性） | 重叠区间必相等且可合并 | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| prolongement d'une solution | 解的延拓 | — | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| solution globale | 全局解（整体解） | 定义于整个时间开区间 $J$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| lemme de sortie de compacts | 逃离紧集引理 | $t_+ < \sup J \Rightarrow$ 终将离开任一紧集 $K$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| version uniforme locale (de Cauchy-Lipschitz) | 局部一致版本（公共步长 $\delta$） | $V_0$ 内所有初值共用 $\delta$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| croissance sous-linéaire | 次线性增长条件 | $\lVert f(t,x) \rVert \le C_1 + C_2 \lVert x \rVert$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| lemme de Gronwall | 格朗沃尔引理（不等式） | 指数型积分不等式估计 | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| continuité par rapport aux données initiales | 对初值数据的连续依赖性 | 差值呈 $\exp(L\lvert t-t_0 \rvert)$ 控 | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| équation homogène / sans second membre | 齐次方程（无非齐次项） | $x'(t) = a(t)x(t)$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| avec second membre | 带非齐次项的（非齐次方程） | $x'(t) = a(t)x(t) + b(t)$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| méthode de variation de la constante | 常数变易法 | 齐次通解系数改为函数 $C(t)$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| équation à variables séparées | 可分离变量方程 | $x' = f(t)g(x)$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |
| explosion en temps fini | 有限时间爆破 | $t_+ < \infty$ 且 $\lVert u(t) \rVert \to \infty$ | [[EDO-02-最大解与生命期及全局解判别与初值连续依赖性\|EDO-02]] |

### 1.6 线性微分方程组、流、相图与稳定性（`edo.pdf` 首页大纲 Chap. 2–4）

| 法语原词 | 中文标准译名 | 常用记号 / 说明 | 关联笔记 |
| :--- | :--- | :--- | :--- |
| système différentiel linéaire non autonome | 非自治线性微分方程组 | $x'(t) = A(t)x(t) + b(t)$ | [[EDO-03-非自治线性微分方程组与预解矩阵\|EDO-03]] |
| système homogène associé | 伴随齐次方程组 | $x'(t) = A(t)x(t)$ | [[EDO-03-非自治线性微分方程组与预解矩阵\|EDO-03]] |
| système fondamental de solutions | 基础解系 | 线性无关的 $n$ 个齐次解 | [[EDO-03-非自治线性微分方程组与预解矩阵\|EDO-03]] |
| matrice résolvante / propagateur | 预解矩阵（状态转移矩阵） | $R(t, s)$ | [[EDO-03-非自治线性微分方程组与预解矩阵\|EDO-03]] |
| formule de Duhamel | 杜哈梅公式（矩阵常数变易） | $x(t) = R(t,t_0)x_0 + \int_{t_0}^t R(t,s)b(s)\,ds$ | [[EDO-03-非自治线性微分方程组与预解矩阵\|EDO-03]] |
| wronskien / formule de Liouville | 朗斯基行列式 / 刘维尔公式 | $W'(t) = \operatorname{tr}(A(t)) W(t)$ | [[EDO-03-非自治线性微分方程组与预解矩阵\|EDO-03]] |
| matrice compagnon | 友矩阵（伴随矩阵） | $n$ 阶线性标量方程转一阶组 | [[EDO-03-非自治线性微分方程组与预解矩阵\|EDO-03]] |
| système différentiel linéaire autonome | 自治线性微分方程组 | $x'(t) = Ax(t)$（$A$ 常矩阵） | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| exponentielle de matrice | 矩阵指数 | $\exp(tA) = \sum_{k=0}^\infty \frac{t^k}{k!} A^k$ | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| valeur propre / vecteur propre | 特征值 / 特征向量 | $Av = \lambda v$ | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| polynôme caractéristique / polynôme minimal | 特征多项式 / 极小多项式 | $\chi_A(\lambda), \mu_A(\lambda)$ | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| sous-espace caractéristique | 广义特征子空间 | $\ker(A - \lambda I)^{m_\lambda}$ | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| décomposition de Dunford | 邓福德分解（半单+幂零） | $A = D + N, DN = ND$ | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| réduction de Jordan | 若尔当标准型 | — | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| comportement asymptotique | 渐近行为（$t \to \pm\infty$） | 由 $\operatorname{Re}\lambda$ 符号决定 | [[EDO-04-自治线性微分方程组与矩阵指数及渐近行为\|EDO-04]] |
| champ de vecteurs / système autonome | 向量场 / 自治系统 | $x'(t) = f(x(t))$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| flot (local / global) | （局部/全局）流（单参数变换群） | $\varphi(t, x_0) = \varphi_t(x_0)$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| orbite / trajectoire | 轨道 / 轨线 | $\gamma(x_0) = \{u(t) : t \in I_{\max}\}$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| portrait de phase | 相图 | 相空间轨道簇几何画像 | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| point d'équilibre / point stationnaire | 平衡点（奇点 / 驻点） | $f(x^*) = 0$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| orbite périodique | 周期轨道 | $\exists T > 0, \varphi(t+T,x_0)=\varphi(t,x_0)$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| nœud (stable / instable / propre / dégénéré) | 结点（稳定/不稳定/正常/退化） | 实特征根同号 | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| col / point selle | 鞍点 | $\det A < 0$（两实根异号） | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| foyer (stable / instable) | 焦点（稳定/不稳定） | 共轭复根 $\alpha \pm i\beta, \alpha \neq 0$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| centre | 中心 | 纯虚根 $\pm i\beta$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| intégrale première | 首次积分（守恒量） | $H(x(t)) = \text{const}$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| dépendance par rapport à un paramètre | 对参数的连续/光滑依赖性 | $x' = f(t,x,\mu)$ | [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] |
| stabilité au sens de Lyapunov | 李雅普诺夫稳定 | $\varepsilon$-$\delta$ 有界保持 | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |
| stabilité asymptotique / exponentielle | 渐近稳定 / 指数稳定 | 稳定且局部吸引 | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |
| équilibre hyperbolique | 双曲平衡点 | $\forall \lambda \in \operatorname{Sp}(Df(x^*)), \operatorname{Re}\lambda \neq 0$ | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |
| linéarisation / matrice jacobienne | 线性化 / 雅可比矩阵 | $A = Df(x^*)$ | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |
| puits / source | 汇点 / 源点 | $\forall \operatorname{Re}\lambda < 0$ / $\forall \operatorname{Re}\lambda > 0$ | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |
| fonction de Lyapunov (faible / stricte) | 李雅普诺夫函数（弱/严格） | $\dot{V}(x) \le 0$ / $\dot{V}(x) < 0$ | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |
| principe d'invariance de LaSalle | 拉萨尔不变性原理 | $\dot{V} \le 0$ 结合最大不变集判渐近稳定 | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |
| bassin d'attraction | 吸引域 | 趋于 $x^*$ 的初值集合 | [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] |

### 1.7 多元微分学：隐函数、局部逆与微分同胚（数学分析 Chapitre 11）

| 法语原词 | 中文标准译名 | 常用记号 / 说明 | 关联笔记 |
| :--- | :--- | :--- | :--- |
| difféomorphisme | 微分同胚 | 开集间双射 $f:U\to V$ 且 $f,f^{-1}\in C^{(p)}$（默认 $p\ge 1$） | [[11-05-局部逆映射定理与微分同胚#3.1 Déf 11.4.5 微分同胚与注记（P22）\|11-05 §3.1]] |
| homéomorphisme (régulier) | 同胚（正则同胚） | $p=0$ 双射且正逆连续为同胚；$p\ge 1$ 称正则同胚（未必 $C^\infty$） | [[11-05-局部逆映射定理与微分同胚#3.1 Déf 11.4.5 微分同胚与注记（P22）\|11-05 §3.1]] |
| inversion locale (`théorème d'inversion locale`) | 局部逆（局部逆映射定理 / 局部逆函数定理） | 同维 $C^{(p)}$ 映射在 $f'(x_0)$ 可逆点附近局部为 $C^{(p)}$-微分同胚 | [[11-05-局部逆映射定理与微分同胚#3.2 Th 11.4.6 局部逆映射定理：陈述（P22）\|11-05 §3.2]] |
| réciproque locale | 局部逆（映射） | $(f\vert_U)^{-1}:V\to U$，注意区分于逻辑中的「逆命题」 | [[11-05-局部逆映射定理与微分同胚#3.2 Th 11.4.6 局部逆映射定理：陈述（P22）\|11-05 §3.2]] |
| application ouverte | 开映射 | 把定义域任意开子集 $V\subset G$ 映成开集 $f(V)$ 的映射 | [[11-05-局部逆映射定理与微分同胚#4.1 Déf 11.4.7 开映射（P23）\|11-05 §4.1]] |
| changement de coordonnées | 坐标变换 | 如平面极坐标变换 $\Phi(\rho,\theta)=(\rho\cos\theta,\rho\sin\theta)$ | [[11-05-局部逆映射定理与微分同胚#4.3 Exemple 极坐标变换：局部与全局（P23）\|11-05 §4.3]] |
| ensemble de niveau | 水平集（等高线 / 等值面） | $\{x\in U: F(x)=c\}$，正则点附近可局部拉直为水平线段 | [[11-05-局部逆映射定理与微分同胚#2.1 Exemple 11.4.4 一般情形：水平集的切超平面（P21）\|11-05 §2.1]] |
| hyperplan tangent | 切超平面 | $x^0+\ker Df(x^0)$，即 $\nabla f(x^0)\cdot(x-x^0)=0$（$m=2$ 切线，$m=3$ 切平面） | [[11-05-局部逆映射定理与微分同胚#2.1 Exemple 11.4.4 一般情形：水平集的切超平面（P21）\|11-05 §2.1]] |

---

## 二、法语数学高频缩写速查表

| 缩写 | 法语全称 | 中文含义 | 出现场合 |
| :--- | :--- | :--- | :--- |
| `v.a.` / `v.a.r.` | variable aléatoire (réelle) | （实值）随机变量 | `proba.pdf` 全篇 |
| `f.r.` | fonction de répartition | 分布函数 $F(x)=\mathbb{P}(X\le x)$ | `proba.pdf` §2.10, §3.4 |
| `f.g.` | fonction génératrice | 概率母函数 $G_X(s)=\mathbb{E}s^X$ | `proba.pdf` §2.11–2.12 |
| `p.s.` | presque sûrement / presque sûr | 几乎必然（概率为 1） | `proba.pdf` §2.8, §3.3 |
| `ssi` | si et seulement si | 当且仅当（iff） | 两份讲义证明中 |
| `i.i.d.` | indépendantes et identiquement distribuées | 独立同分布 | `proba.pdf` Chap. 3 |
| `TCL` | Théorème central limite | 中心极限定理 | `proba.pdf` §3.4–3.5 |
| `LGN` (`LFGN` / `LSGN`) | Loi (faible / forte) des grands nombres | （弱/强）大数定律 | `proba.pdf` §3.2–3.3 |
| `EDO` | Équation différentielle ordinaire | 常微分方程 | `edo.pdf` 全篇 |
| `DL` | Développement limité | 泰勒有限展开（用于线性化 / 渐近） | 线性化与极限推导 |
| `resp.` | respectivement | 分别地、对应地 | 定理与性质陈述 |
| `CQFD` | Ce qu'il fallait démontrer | 证毕（Q.E.D.） | 证明结尾 |
| `SPDG` | Sans perte de généralité | 不失一般性 | 如假设 $\mathbb{E}X_1=0$ |
| `TAF` / `IAF` | Théorème / Inégalité des accroissements finis | 中值定理 / 有限增量不等式 | `proba.pdf` p.64 证明 $G_g^{(k)}$、Lipschitz 判定 |
| `ZFC` | Théorie des ensembles de Zermelo-Fraenkel avec axiome du Choix | 带选择公理的 ZFC 集合论 | `proba.pdf` §1.3.2 历史注记 |

---

## 三、中法 / 英美数学记号与学术习惯差异对照

> [!warning]+ 中法习惯五大“防踩坑”细节
> 1. **法式开区间记号 `$]a, b[$`**：法国数学一律用方括号朝外表示开区间，即 `$]a, b[$` 等价于中文/美式 `$(a, b)$`，`$]a, b]$` 等价于 `$(a, b]$`，`$[a, b[$` 等价于 `$[a, b)$`。**书写 Markdown 时必须把 `$]a, b[$` 完整放入 `$...$` 公式内**，防止被解析器误判！
> 2. **小数逗号与区间分号**：法文原稿小数点用逗号 `,`，例如 `$0,5$` 表示 $0.5$。当区间端点本身带小数时（如 `proba.pdf` p.83），容易产生歧义——**本库中文笔记统一使用英文小数点 `0.5`**，仅在引用 PDF 原文勘误时保留对比。
> 3. **`$\mathbb{N}$` 默认包含 `0`**：在法国体系中，$\mathbb{N} = \{0, 1, 2, \dots\}$，$\mathbb{N}^* = \{1, 2, 3, \dots\}$。注意 `proba.pdf` §2.11 概率母函数定义在 $X : \Omega \to \mathbb{N}$（从 $n=0$ 起求和），而几何分布 $\mathcal{G}(p)$ 取值于 $\mathbb{N}^*$（首次成功时刻 $k = 1, 2, \dots$）。
> 4. **单调性与正负号措辞**：
>    - 法语 *croissante*（递增）= **非严格递增**（$x \le y \Rightarrow f(x) \le f(y)$）；严格递增叫 *strictement croissante*。
>    - 法语 *positif*（正的）= **非负**（$\ge 0$）；严格大于 $0$ 叫 *strictement positif*。
> 5. **排列组合与分布记号（对齐 Quansheng Liu 讲义）**：
>    - 排列数用 $A_n^k$；组合数并存 $C_n^k = \binom{n}{k}$。
>    - 示性函数记为 $\mathbf{1}_A$（使用标准粗体 `1`，不使用额外宏包字体）。
>    - **分布缩写区分**：伯努利分布为花体 $\mathcal{B}(p)$，二项分布为正体斜体 $B(n, p)$；超几何分布按讲义记为 $\mathcal{H}(n, p, N)$（依次为：抽样数 $n$、胜率 $p=N_1/N$、总数 $N$）；几何分布 $\mathcal{G}(p)$ 对应**首次成功试验次数**（非失败次数）；法语文献有时用 $\log$ 表示自然对数 $\ln$（如 `edo.pdf` p.7）。

---

## 四、两份 PDF 的 18 处讲义原文勘误总表

> [!important]+ 使用提示
> 下表按讲义页码逐一核对两份源文件（`proba.pdf` 共 14 处，`edo.pdf` 共 4 处）。在课程笔记正文中，对应位置均已按“**修正后正确数学表达**”呈现，并附简注说明。

| 编号 | 源文件与页码 | 原文错误 / 笔误写法 | 原因分析与正确数学表达 |
| :--- | :--- | :--- | :--- |
| `#01` | `proba.pdf` p.0 (§0) | `opérations sue les ensembles`；`binôme du Newton`；`Poisson.` 后缺右括号 `)` | 法语拼写与标点笔误：应为 `opérations sur les ensembles`、`binôme de Newton` 及闭合括号 `...Poisson).` |
| `#02` | `proba.pdf` p.1 (§1.1.1) | `(A \cap B) \cap C) = A \cap (B \cap C)` | 左侧多出一个右括号 `)`，应为 `(A \cap B) \cap C = A \cap (B \cap C)` |
| `#03` | `proba.pdf` p.9 (§1.2.2) | 生日问题写 `date d'anniversaire \omega_i, i = 1, \cdots, 365`；下文 `au mois deux` | `i` 是人数编号而非天数，应为 `i = 1, \cdots, k`；`au mois` 应为 `au moins`（至少）；且第 13 页末 `deux enfants sont fille` 缺复数 `filles` |
| `#04` | `proba.pdf` p.12 (§1.2.4) | `A'_k` 定义写 `x_1, \cdots, x_k \in E distincts`；概率式写 `\operatorname{card} A_k / \operatorname{card} \Omega` | 有序样本长度为 $n$，应为 `x_1, \cdots, x_n \in E distincts`；后式分子分母漏撇号，应为 `\operatorname{card} A'_k / \operatorname{card} \Omega'` |
| `#05` | `proba.pdf` p.17 (§1.3.1) | Cantor 区间套构造写 `noté I_2, ne contient pas a_2` | **关键下标错位**：上一步 $I_1$ 躲避 $a_0$，下一步 $I_2$ 应躲避 **$a_1$**（`ne contient pas a_1`），才能统一满足归纳规律 $a_n \notin I_{n+1}$ |
| `#06` | `proba.pdf` p.19 (§1.3.2) | 验证单射 $g$ 时写 `= \sum_{i=1}^\infty \frac{y_i}{3^{i+1}}` | 左侧从 $i=0$ 求和，右侧也必须从 **$i=0$** 开始（下文第 20 页写 `y_0 + \sum_{i=1}^\infty y_i/3^i` 正印证此处漏了 $y_0/3$） |
| `#07` | `proba.pdf` p.22 & p.24 (§1.4) | p.22 庞加莱公式外层求和指标写 `\sum_{i=1}^n (-1)^{k-1}`；p.24 Déf. 1.15 写 `d'éléments de \mathcal{A}` | 外层指标应为 **`k=1`**（`\sum_{k=1}^n (-1)^{k-1}`）；Déf. 1.15 中事件域记号已定义为 `\mathcal{F}`，此处误沿用了 `\mathcal{A}` |
| `#08` | `proba.pdf` p.25 (§1.5.1) | 2 孩家庭例题写 `\Omega = \{(0,0),(1,1),(1,0),(1,1)\}` | 重复写了两个 `(1,1)`，漏掉了 `(0,1)`！正确为 `\{(0,0),(0,1),(1,0),(1,1)\}` |
| `#09` | `proba.pdf` p.26–27 (§1.5.2) | 疾病诊断例题写 `20% des cas pour la forme C_1`；数据写 `\mathbb{P}(C_1)=0,5, \mathbb{P}(C_1)=0,3, \mathbb{P}(C_1)=0,2` | 复制粘贴错号：20% 对应 **`C_2`**；三项先验概率依次应为 `\mathbb{P}(C_1)=0,5, \mathbb{P}(C_2)=0,3, \mathbb{P}(C_3)=0,2` |
| `#10` | `proba.pdf` p.29 (§1.6) | 独立性反例写 `1 pour pile, et 1 pour face`；下文写 `A et C sont indépendants, ainsi que A et C` | 应为 **`0 pour pile, et 1 pour face`**；两两独立验证第二句重复写了 `A et C`，后一组应为 **`B et C`** |
| `#11` | `proba.pdf` p.31 & p.43 (§2.1, §2.5.2) | p.31 写 `X : \Omega E` 及 `\{X \in B\} := \{\omega \in \Omega : X(\omega) \in I\}`；p.43 写 `\sum_{y \in Y(\omega)}` | `X : \Omega E` 漏箭头应为 `X : \Omega \to E`；`X(\omega) \in I` 应为 **`B`**；p.43 求和范围应为值域 **`Y(\Omega)`** 而非小写 `Y(\omega)` |
| `#12` | `proba.pdf` p.38 (§2.3) | Chevalier de Méré Jeu b) 写 `S_{24} le nombre de fois d'obtenir 6 pendant les 4 lancers` | 复制 Jeu a) 遗留：应为 **“24 次投掷两枚骰子中出现双 5（deux 5）的次数”** |
| `#13` | `proba.pdf` p.53–62 (§2.9–2.11) | 多处拼写 `Cauchy-Shuwartz`；p.60 `F(x-) := \lim_{y<x,y\to x} F(x)`；p.62 `f^{(k)}(x)` 通项写 `x^{n-1}` | 姓名应拼为 `Cauchy-Schwarz`；左极限被极限函数变量应为 **`F(y)`**；$k$ 阶导数通项幂次应为 **`x^{n-k}`** |
| `#14` | `proba.pdf` p.69, 70, 72, 83, 86 (§3.3, §3.5) | p.69 `\liminf A_n` 写 `\forall k \ge n, x \in A_n`；p.70 Prop 3.4 写 `B_n = \sum_{k=1}^n`；p.72 Rem 3.11 写 `convergence en loi`；p.83 `p \in [0, 1, 0, 9]`；p.86 Ex 3.19(b) `intervalle de confiance de f` | p.69 应为 `\forall n \ge k, \omega \in A_n`；p.70 应为 **`B_n = \bigcup_{k=1}^n A_k`**；p.72 强弱大数定律衔接处是 **依概率收敛**（`en probabilité`）而非 `en loi`；p.83 闭区间 `[0.1, 0.9]` 因小数逗号撞车产生歧义；p.86 应为估计未知参数 **`p`** 的置信区间 |
| `#15` | `edo.pdf` p.4–7, 10 (Chap. 1) | LaTeX 丢失法语重音符号导致空格断词：`par rapport  la deuxième`, `hypoth èses`, `deuxi me`，以及拼写 `in point fixe`, `inetrvalle`, `linaires` | 分别应为 `par rapport à la deuxième`、`hypothèses`、`deuxième`、`un point fixe`、`intervalle`、`linéaires` |
| `#16` | `edo.pdf` p.7–8 (§1.4.1) | §1.4.1 开篇同时混用开区间 `I` 与 `J`；Théorème 1.11–1.13 引用 `(1.11)` 作为齐次方程编号 | 通篇时间区间应统一为 **`J`**（或明确 $I \subset J$）；齐次方程为 **`(1.10)`**，而 `(1.11)` 是假定 $x(t)\neq 0$ 后的分离变量形式 $x'/x = a(t)$ |
| `#17` | `edo.pdf` p.8 (§1.4.1) | 常数变易法混用自变量名：`C'(x) = b(x)e^{-A(x)}` 与 `u_0(x) = C(x)e^{A(t)}` | 自变量被在 $t$ 与 $x$ 间混写，统一按时间变量 $t$ 应为 **`C'(t) = b(t)e^{-A(t)}`** 与 **`u_0(t) = C(t)e^{A(t)}`** |
| `#18` | `edo.pdf` p.9 (§1.4.2 Ex. 1.14) | 题面为 `y' = -x e^y`，解答突然改记号为 `x(t) = -\ln(t^2/2 + C)`，且写初值 `x(0)=0` 得 `C=0` 又在下一行写 `+1`、未交代非全局区间限制 | ① 变量应统一为 $y(x)$ 或改题面为 $x'(t)=-t e^x$；② 当 $x(0)=0$ 时，由 $-\ln(0+C)=0$ 得 **`C = 1`**（而非 `C = 0`！）；③ 一般地仅当 $C > 0$ 时解才是全局的（定义在 $\mathbb{R}$ 上），若 $C \le 0$ 仅在 $\{t^2/2 + C > 0\}$ 上局部存在 |
