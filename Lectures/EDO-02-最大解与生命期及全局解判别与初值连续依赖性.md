---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[L2 常微分方程]]"
order: 2
topics:
  - "[[ODE]]"
status: learning
aliases:
  - "最大解与生命期及全局解判别与初值连续依赖性"
  - "最大解与紧集逃逸引理"
  - "Gronwall 引理与初值连续依赖性"
  - "Chapitre 1.3-1.5 EDO"
chapter: "Chapitre 1 (§1.3-§1.5) - 最大解、生命期、全局解与连续依赖性"
created: 2026-11-23
updated: 2026-11-23
last_reviewed:
---

# EDO-02：最大解与生命期及全局解判别与初值连续依赖性 `[PDF原文精讲 + 省略证明补全]`

> [!abstract] 本章定位与来源标注
> **来源标注**：`[PDF原文精讲 + 省略证明补全]` —— 对应刘全升教授讲义 **P.5–10（Chapitre 1, [[#1.3.1 粘合引理、最大解的存在唯一性与有限时间爆破|§1.3]]–[[#^sec-1-5|§1.5]]）** 及 **P.1 大纲重点（*Solutions globales : un exemple sans condition de sous-linéarité*）**。本章精讲并补全讲义中省略的全部核心证明：**粘合引理（[[#^lem-1-5|Lemme 1.5]]，利用区间连通性）**、**最大解存在唯一性（[[#^th-1-4|Théorème 1.4]]）**、**一致局部 Cauchy-Lipschitz（[[#^th-1-7|Théorème 1.7]]）**、**紧集逃逸引理（[[#^lem-1-6|Lemme 1.6]]）与[[#^cor-1-8|推论 1.8]]**、**Gronwall 引理（[[#^lem-1-10|Lemme 1.10]]）**、**次线性增长全局解定理（[[#^th-1-9|Théorème 1.9]]）**、**无次线性增长条件下的全局解能量与先验界方法（补全大纲专项）**、**标量一阶线性与分离变量方程求解陷阱及勘误**、以及**对初值连续依赖性定理（[[#^th-1-15|Théorème 1.15]]）**。
>
> 上一章：[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性]] ｜ 导学：[[EDO-00-MOC-常微分方程导学与全局脉络]] ｜ 下一章：[[EDO-03-非自治线性微分方程组与预解矩阵]]

---

## §1.3 最大解与生命期 (`Solution maximale et durée de vie`) `[PDF原文精讲 + 省略证明补全]`

### 1.3.1 粘合引理、最大解的存在唯一性与有限时间爆破

> [!tip] 零基础直觉：把局部解“接骨”成最长的那一条
> 在 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] 中，Cauchy-Lipschitz 定理只在某个很小的邻域 $]t_0 - \delta, t_0 + \delta[$ 上给了一个局部解。自然地，我们可以从新的端点附近继续往右、往左“接”下去。这就引发两个问题：
> 1. 两个从同一初值出发、定义在不同区间上的解，在重叠部分会不会分叉？
> 2. 如果把所有可延拓的解全部粘在一起，会不会出现“左右两边同时最大但无法合并”的僵局？
> **粘合引理（Lemme de recollement）** 给出了斩钉截铁的回答：只要右端局部 Lipschitz，**同一条轨道永远不可能在半路分叉**，因此所有解可以无条件合并成唯一一条无法再延长的**最大解（solution maximale）**！

> [!info] 严格定义（讲义 P.5）：延拓与最大解 (`Solution maximale`)
> 设 $u : I \to \mathbb{R}^n$ 与 $v : \tilde{I} \to \mathbb{R}^n$ 均为 Cauchy 问题 $(1.1)$ 的解（回忆 $I, \tilde{I}$ 均为含 $t_0$ 的开区间）。
> - 若 $I \subset \tilde{I}$ 且对一切 $t \in I$ 有 $v(t) = u(t)$，则称 $v$ 是 $u$ 的一个**延拓（prolongement）**（即 $u$ 是 $v$ 在 $I$ 上的限制 $v|_I$）；若 $I \subsetneq \tilde{I}$，则称 $v$ 是**真延拓**。
> - 如果 $(1.1)$ 的一个解 $u$ 不能被延拓成定义在严格更大开区间上的解（讲义原文：*« si elle ne peut pas être prolongée en une solution définie sur un intervalle strictement plus grand »*），则称 $u$ 是一个**最大解（solution maximale）**。

为构造最大解，我们需要先把讲义 P.5 的 **[[#^lem-1-5|Lemme 1.5]]（粘合引理）** 证明彻底。注意它的证明思路在 L2 考试中极具代表性——**用实数区间的连通性（connexité）证明局部相等必然全局相等**！

> [!important] Lemme 1.5（讲义 P.5：Recollement / 粘合引理）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 连续且关于第二变量局部 Lipschitz。设 $u : I_1 \to \mathbb{R}^n$ 与 $v : I_2 \to \mathbb{R}^n$ 是方程 $x'(t) = f(t, x(t))$ 的两个解（$I_1, I_2$ 为开区间），且它们在某个公共时刻 $t_0 \in I_1 \cap I_2$ 处取相同的值：$u(t_0) = v(t_0)$。则：
> 1. **重叠区必完全重合**：$u(t) = v(t)$ 对一切 $t \in I_1 \cap I_2$ 成立；
> 2. **可无痛粘合为更大区间上的解**：因此可以在开区间 $I_1 \cup I_2$ 上良定义两者的**粘合（recollement）** $w : I_1 \cup I_2 \to \mathbb{R}^n$：
> $$
> w(t) = \begin{cases}
> u(t), & \text{si } t \in I_1, \\
> v(t), & \text{si } t \in I_2,
> \end{cases} \tag{1.6}
> $$
> 且 $w$ 仍是方程 $x'(t) = f(t, x(t))$ 在开区间 $I_1 \cup I_2$ 上的解。

^lem-1-5

> [!note]- 折叠证明：Lemme 1.5 完整证明（闭开子集与区间连通性论证）
> **第一步：分析交集 $I := I_1 \cap I_2$ 的拓扑性质**。
> 因为 $I_1, I_2$ 都是开区间且 $t_0 \in I_1 \cap I_2$，故 $I = I_1 \cap I_2$ 是一个**非空开区间**。在实轴 $\mathbb{R}$ 上，区间等价于**连通集（ensemble connexe）**——即：$I$ 中既非空又同时相对开、相对闭的子集只能是 $I$ 自身。（即便不想直接引用拓扑学“连通性”名词，也可以用下面的上确界论证替代，二者本质完全一致。）
>
> **第二步：考察重合点集合 $E$**。
> 令
> $$
> E := \{ t \in I \mid u(t) = v(t) \}.
> $$
> 我们验证 $E$ 满足“非空 + 闭 + 开”三条性质：
> 1. **$E$ 非空**：已知 $t_0 \in I$ 且 $u(t_0) = v(t_0)$，故 $t_0 \in E$，$E \ne \emptyset$。
> 2. **$E$ 在 $I$ 中相对闭**：定义差函数 $\Delta(t) := u(t) - v(t)$。由于 $u, v$ 在 $I$ 上可导从而连续，$\Delta : I \to \mathbb{R}^n$ 连续。集合 $E = \Delta^{-1}(\{0\})$ 是单点闭集 $\{0\} \subset \mathbb{R}^n$ 在连续映射下的原像，因此 **$E$ 在 $I$ 中是闭集**。
> 3. **$E$ 在 $I$ 中相对开**：任取 $\tau \in E$，记 $y_\tau := u(\tau) = v(\tau)$，则 $(\tau, y_\tau) \in U$。对以 $(\tau, y_\tau)$ 为初值的 Cauchy 问题应用局部 Cauchy-Lipschitz 定理（[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^th-1-1|Théorème 1.1]]）：存在 $\delta > 0$，使得该 Cauchy 问题在区间 $]\tau - \delta, \tau + \delta[$ 上**最多只有一个解**（并且因为 $I$ 是开区间，可以适当缩小 $\delta > 0$ 使得 $]\tau - \delta, \tau + \delta[ \, \subset I$）。
>    然而 $u$ 和 $v$ 限制在 $]\tau - \delta, \tau + \delta[$ 上都满足方程 $x'(t) = f(t, x(t))$ 与初值 $x(\tau) = y_\tau$！由局部唯一性必有：
>    $$
>    u(t) = v(t), \qquad \forall t \in \,]\tau - \delta, \tau + \delta[\, \subset I.
>    $$
>    从而 $]\tau - \delta, \tau + \delta[\, \subset E$。这说明 $E$ 中每一点都是内点，即 **$E$ 在 $I$ 中是开集**！
>
> **第三步：由连通性得出 $E = I$**。
> 因为 $I$ 是连通区间，$E \subset I$ 非空且在 $I$ 中既开又闭，所以 $E = I$，即 $u(t) = v(t)$ 对一切 $t \in I_1 \cap I_2$ 成立。
> （*注：若用实数完备性写而不提“连通”，则反证：若存在 $t_1 \in I \setminus E$，不妨设 $t_1 > t_0$。令 $s := \inf\{t \in [t_0, t_1] \mid u(t) \ne v(t)\}$。由 $E$ 在 $I$ 中是闭集或 $\Delta$ 连续性可得 $u(s) = v(s)$，即 $s \in E$；再对 $(s, u(s))$ 用局部唯一性得 $s$ 两侧 $\delta$ 邻域内 $u \equiv v$，这与 $s$ 为下确界矛盾！*）
>
> **第四步：验证粘合函数 $w$ 是 $I_1 \cup I_2$ 上的解**。
> 由于 $I_1 \cap I_2 \ne \emptyset$，$I_1 \cup I_2$ 仍是一个含 $t_0$ 的**开区间**。由 $u, v$ 在 $I_1 \cap I_2$ 上完全一致，$w$ 在 $I_1 \cup I_2$ 上良定义。对任一 $t \in I_1 \cup I_2$：
> - 若 $t \in I_1$，因 $I_1$ 是开集，存在邻域 $]t - \eta, t + \eta[\, \subset I_1$，在此邻域上 $w \equiv u$，故 $(t, w(t)) = (t, u(t)) \in U$，且 $w'(t) = u'(t) = f(t, u(t)) = f(t, w(t))$；
> - 若 $t \in I_2$，完全同理。
> 因此 $w$ 是方程在 $I_1 \cup I_2$ 上的解。$\blacksquare$

有了粘合引理，讲义 P.5 的最大解定理便水到渠成！

> [!important] Théorème 1.4（讲义 P.5：Cauchy-Lipschitz, solution maximale / 最大解存在唯一性定理）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 连续且关于第二变量局部 Lipschitz。则对任意初值 $(t_0, x_0) \in U$：
> 1. Cauchy 问题 $(1.1)$ 存在**唯一**的最大解 $u_{\max} : \,]t_-, t_+[\, \to \mathbb{R}^n$，其中 $-\infty \le t_- < t_0 < t_+ \le +\infty$（注：原讲义写 $-\infty \le t_- < t_+ \le \infty$，这里补出 $t_0 \in \,]t_-, t_+[$ 更为精确）；
> 2. 在任何包含 $t_0$ 的开区间 $I$ 上，Cauchy 问题 $(1.1)$ **至多存在一个解**；
> 3. **推论（Conséquence）**：$(1.1)$ 的任意解 $v : I \to \mathbb{R}^n$ 都满足 $I \subset \,]t_-, t_+[$，且 $v$ 恰好是 $u_{\max}$ 在 $I$ 上的限制（即 $v = u_{\max}|_I$）。

^th-1-4

> [!note]- 折叠证明：Théorème 1.4 完整构造性证明（所有解之并集）
> **第一步：收集所有解的集合**。
> 记 $\mathcal{F}$ 为 Cauchy 问题 $(1.1)$ 的全体解 $(I, u)$ 构成的族（其中 $I$ 为含 $t_0$ 的开区间，$u : I \to \mathbb{R}^n$ 是 $(1.1)$ 的解）。由局部 Cauchy-Lipschitz 定理（[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^th-1-1|Théorème 1.1]]），存在 $\delta > 0$ 及在 $]t_0 - \delta, t_0 + \delta[$ 上的解，故 $\mathcal{F}$ **非空**。
>
> **第二步：定义最大存在区间与最大解**。
> 令
> $$
> I_{\max} := \bigcup_{(I, u) \in \mathcal{F}} I.
> $$
> 因为族中每个 $I$ 都是包含公共点 $t_0$ 的开区间，任意多个含公共点的开区间之并仍是一个开区间！记为：
> $$
> I_{\max} = \,]t_-, t_+[, \qquad -\infty \le t_- := \inf_{(I, u) \in \mathcal{F}} (\inf I) < t_0 < \sup_{(I, u) \in \mathcal{F}} (\sup I) =: t_+ \le +\infty.
> $$
> 对任意 $t \in I_{\max}$，必存在至少一个 $(I_1, u_1) \in \mathcal{F}$ 使 $t \in I_1$。我们定义：
> $$
> u_{\max}(t) := u_1(t).
> $$
> **良定义性检验**：若同时有另一解 $(I_2, u_2) \in \mathcal{F}$ 使 $t \in I_2$，因为 $t_0 \in I_1 \cap I_2$ 且 $u_1(t_0) = x_0 = u_2(t_0)$，由 **[[#^lem-1-5|Lemme 1.5]]（粘合引理）** 得 $u_1$ 与 $u_2$ 在 $I_1 \cap I_2$ 上处处相等，故 $u_1(t) = u_2(t)$！因此 $u_{\max}(t)$ 的取值与具体选取哪个局部解 $(I_1, u_1)$ 无关。
>
> **第三步：验证 $(I_{\max}, u_{\max})$ 是解、最大解且唯一**。
> 1. **是解**：显然 $u_{\max}(t_0) = x_0$。对任一 $t \in I_{\max}$，取含 $t$ 的 $(I_1, u_1) \in \mathcal{F}$。因 $I_1$ 是开集，在 $t$ 的某小邻域 $]t - \eta, t + \eta[\, \subset I_1$ 内 $u_{\max}$ 与 $u_1$ 完全重合，故 $(t, u_{\max}(t)) = (t, u_1(t)) \in U$ 且 $u_{\max}'(t) = u_1'(t) = f(t, u_1(t)) = f(t, u_{\max}(t))$。于是 $(I_{\max}, u_{\max}) \in \mathcal{F}$。
> 2. **任何解都是其限制 & 最大性**：对于任一解 $(I, v) \in \mathcal{F}$，按构造有 $I \subset I_{\max}$，且由良定义性对一切 $t \in I$ 有 $v(t) = u_{\max}(t)$。若存在比 $u_{\max}$ 定义域更大的延拓 $(\tilde{I}, \tilde{u}) \in \mathcal{F}$ 使 $I_{\max} \subset \tilde{I}$，则 $(\tilde{I}, \tilde{u}) \in \mathcal{F}$ 反过来给出 $\tilde{I} \subset I_{\max}$，故 $\tilde{I} = I_{\max}$。因此 $u_{\max}$ 是最大解。
> 3. **最大解的唯一性与一般区间上的唯一性**：若 $(I', u')$ 也是最大解，由 $(I', u') \in \mathcal{F}$ 得 $I' \subset I_{\max}$ 且 $u' = u_{\max}|_{I'}$；若 $I' \subsetneq I_{\max}$，则 $u_{\max}$ 便是 $u'$ 的真延拓，与 $u'$ 最大矛盾！故必 $I' = I_{\max}$ 且 $u' = u_{\max}$。此外，在同一开区间 $I$ 上的任意两个解 $v_1, v_2$ 都等于 $u_{\max}|_I$，故 $v_1 = v_2$。
>
> **为什么最大存在区间 $I_{\max}$ 一定是开区间（不可能含端点 $t_+$ 或 $t_-$）？**
> 哪怕把最大解定义推广到允许闭/半开区间，若 $t_+ < +\infty$ 落在了定义域内，则 $(t_+, u_{\max}(t_+)) \in U$，由局部 Cauchy-Lipschitz 定理马上能把解向右再延拓出一段 $]t_+ - \delta, t_+ + \delta[$，从而破坏最大性！故最大解的定义域**必然是开区间 $]t_-, t_+[$**。$\blacksquare$

> [!warning] 两个颠覆直觉的经典陷阱：有限时间爆破 (`Explosion en temps fini`) 与碰撞边界
> **陷阱 1（全局光滑函数也会在有限时间内逃到无穷远——“有限时间爆破”）**：
> 考虑定义在全平面 $U = \mathbb{R} \times \mathbb{R}$ 上的极简自治方程（$f(t, x) = x^2 \in C^\infty(\mathbb{R}^2)$，无任何奇点！）：
> $$
> \begin{cases}
> x'(t) = x(t)^2, \\
> x(0) = x_0.
> \end{cases}
> $$
> - 若 $x_0 = 0$：平衡解 $u_{\max}(t) \equiv 0$，最大区间 $I_{\max} = \mathbb{R}$（全局解）。
> - 若 $x_0 > 0$：用分离变量法解得 $\frac{x'}{x^2} = 1 \implies -\frac{1}{x(t)} + \frac{1}{x_0} = t \implies u_{\max}(t) = \dfrac{x_0}{1 - x_0 t}$。它在 $t \to \frac{1}{x_0}^-$ 时趋向 $+\infty$，因此最大存在区间是：
>   $$
>   I_{\max} = \left]-\infty, \frac{1}{x_0}\right[.
>   $$
> - 若 $x_0 < 0$：同理在过去时刻 $t \to \frac{1}{x_0}^+$ 时趋向 $-\infty$，最大存在区间是 $I_{\max} = \left]\frac{1}{x_0}, +\infty\right[$。
>
> **核心避坑**：为什么 $x_0 = 1$ 时，$\frac{1}{1 - t}$ 不能写“最大存在区间为 $\mathbb{R} \setminus \{1\}$”？因为 $\mathbb{R} \setminus \{1\} = \,]-\infty, 1[\, \cup \,]1, +\infty[$ **不是区间**！一旦跨越 $t = 1$ 的无穷奇点，右侧 $]1, +\infty[$ 上的分支与左侧在 $t = 0$ 处的初值毫无因果联系（你在右侧换一个 $\frac{1}{1-t}$ 或是 $0$ 都不影响左侧）。解的定义域**必须是含 $t_0$ 的连通区间**，故只能是 $]-\infty, 1[$。
>
> **陷阱 2（未必爆炸到无穷——也可能撞上区域边界 $\partial \Omega$）**：
> 若空间区域不是全空间，例如 $U = \mathbb{R} \times \,]0, +\infty[$（$\Omega = \,]0, +\infty[$），考虑最简单的方程 $x'(t) = -1, x(0) = 1$。它的解公式就是 $u(t) = 1 - t$，速度恒定为 $-1$ 根本没发散，但当 $t \to 1^-$ 时，$u(t) \to 0 \notin \Omega$！所以它的最大存在区间是 $]-\infty, 1[$。
>
> **几何推论（不相交原理）**：在 $U$ 内，同一方程 $x' = f(t, x)$ 的两条不同最大解的图像 $\{(t, u_1(t))\}$ 与 $\{(t, u_2(t))\}$ **绝不可能相交**（若交于 $(t_1, y_1)$，由唯一性两解必须完全重合！）。

---

### 1.3.2 生命期、一致局部 Cauchy-Lipschitz 与紧集逃逸引理

现在将研究框定在标准圆柱域 $U = J \times \Omega$（讲义 P.5 §1.3.2）：其中 $J \subset \mathbb{R}$ 是**开区间**，$\Omega \subset \mathbb{R}^n$ 是**开集**。设 $u : \,]t_-, t_+[\, \to \Omega$ 是 Cauchy 问题 $(1.1)$ 的最大解（自然有 $\inf J \le t_- < t_0 < t_+ \le \sup J$）。

> [!info] 严格定义（讲义 P.5）：全局解 (`Solution globale`) 与生命期 (`Durée de vie`)
> - 区间长度 $t_+ - t_-$（以及向右生命期 $t_+ - t_0$、向左生命期 $t_0 - t_-$）常被称为解的**生命期（durée de vie）**。
> - 如果最大解的定义域覆盖了整个时间区间 $J$，即同时满足：
> $$
> t_- = \inf J \quad \text{且} \quad t_+ = \sup J,
> $$
> 则称 $u$ 是一个**全局解（solution globale）**。若仅 $t_+ = \sup J$ 称右半全局解（*globale à droite / en temps positif*）；若仅 $t_- = \inf J$ 称左半全局解（*globale à gauche*）。

若解不是右全局解（即 $t_+ < \sup J$），在逼近“末日时刻” $t \to t_+^-$ 时，轨道 $u(t)$ 在空间 $\Omega$ 中到底会经历什么？它会剧烈震荡但一直待在 $\Omega$ 内部一个有界闭块里吗？绝无可能！下图直观展示了轨道如何被逼出一切紧集：

![[edo-sortie-de-compacts.svg]]

> [!important] Lemme 1.6（讲义 P.6：Sortie de compacts / 紧集逃逸引理）
> 设 $U = J \times \Omega$，$f : J \times \Omega \to \mathbb{R}^n$ 连续且关于第二变量局部 Lipschitz，$(t_0, x_0) \in J \times \Omega$，$u : \,]t_-, t_+[\, \to \Omega$ 为 $(1.1)$ 的最大解。
> 若 $t_+ < \sup J$，则当 $t \to t_+^-$ 时，$u$ **最终彻底离开 $\Omega$ 中的每一个紧集**（*sort définitivement de tout compact $K \subset \Omega$*）：即对任意紧集 $K \subset \Omega$，存在时刻 $\tau_K \in [t_0, t_+[$，使得：
> $$
> \forall t \in [\tau_K, t_+[, \qquad u(t) \notin K.
> $$
> **对称版本**：同理，若 $t_- > \inf J$，则对任意紧集 $K \subset \Omega$，存在 $\sigma_K \in \,]t_-, t_0]$ 使得 $\forall t \in \,]t_-, \sigma_K],\; u(t) \notin K$。

^lem-1-6

在证明紧集逃逸引理之前，讲义 P.6 引入了一个非常精巧的桥梁定理——**一致局部版 Cauchy-Lipschitz（[[#^th-1-7|Théorème 1.7]]）**。注意它与 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^th-1-1|Théorème 1.1]] 的本质区别：在 Théorème 1.1 中，步长 $\delta$ 依赖初值 $(t_0, x_0)$；而在 Théorème 1.7 中，只要初值 $(t_1, x_1)$ 落在参考点 $(t_0, x_0)$ 的某个小邻域 $V_0$ 内，所有解共享**同一个步长 $\delta$**！

> [!important] Théorème 1.7（讲义 P.6：Cauchy-Lipschitz, version uniforme locale / 一致局部版）
> 设 $U \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : U \to \mathbb{R}^n$ 连续且关于第二变量局部 Lipschitz。则对任意 $(t_0, x_0) \in U$，存在 $(t_0, x_0)$ 的一个开邻域 $V_0 \subset U$ 和一个**公共正数** $\delta > 0$，使得对**任意**初值 $(t_1, x_1) \in V_0$，Cauchy 问题
> $$
> \begin{cases}
> x'(t) = f(t, x(t)), \\
> x(t_1) = x_1
> \end{cases} \tag{1.8}
> $$
> 都存在唯一解定义在 $]t_1 - \delta, t_1 + \delta[$ 上（$\delta$ 对所有 $(t_1, x_1) \in V_0$ 一致适用）。

^th-1-7

> [!note]- 折叠证明：Théorème 1.7（一致局部版）与 Lemme 1.6（紧集逃逸引理）完整证明
> **（一）证明 Théorème 1.7（一致局部 Cauchy-Lipschitz）**：
> 因为 $(t_0, x_0) \in U$ 且 $U$ 开，选取足够小的 $a > 0$ 与 $r > 0$，使得**加倍半径的紧闭圆柱**仍完全落于 $U$ 内：
> $$
> Q := [t_0 - 2a, t_0 + 2a] \times \overline{B(x_0, 2r)} \subset U.
> $$
> 1. 由 $f$ 在紧集 $Q$ 上连续且由[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^pty-1-1|性质 1.1]] 关于第二变量在 $Q$ 上局部（从而一致）Lipschitz，定义**只依赖于 $Q$（即只依赖于 $(t_0, x_0)$）的两个一致常数**：
> $$
> M := \sup_{(t, x) \in Q} \lVert f(t, x) \rVert < +\infty, \qquad L := L_Q > 0 \text{（使 }\forall (t,x),(t,y)\in Q,\;\lVert f(t,x)-f(t,y)\rVert \le L\lVert x-y\rVert\text{）}.
> $$
> 2. 现在取 $(t_0, x_0)$ 的**半半径开邻域**：
> $$
> V_0 := \,]t_0 - a, t_0 + a[\, \times B(x_0, r) \subset Q \subset U.
> $$
> 3. **关键包含关系**：对任意初值 $(t_1, x_1) \in V_0$，检查以 $(t_1, x_1)$ 为中心的紧圆柱 $Q_1 := [t_1 - a, t_1 + a] \times \overline{B(x_1, r)}$。由三角不等式：
> - 若 $\lvert t - t_1 \rvert \le a$，则 $\lvert t - t_0 \rvert \le \lvert t - t_1 \rvert + \lvert t_1 - t_0 \rvert < a + a = 2a$；
> - 若 $\lVert x - x_1 \rVert \le r$，则 $\lVert x - x_0 \rVert \le \lVert x - x_1 \rVert + \lVert x_1 - x_0 \rVert < r + r = 2r$。
> 因此对**所有 $(t_1, x_1) \in V_0$**，一律有：
> $$
> Q_1 = [t_1 - a, t_1 + a] \times \overline{B(x_1, r)} \subset Q!
> $$
> 从而在每一个 $Q_1$ 上，$f$ 的上界均不超过 $M$，Lipschitz 常数均不超过 $L$！
> 4. 照搬 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^th-1-1|Théorème 1.1]] 的第三步，令：
> $$
> \delta := \min\!\left(a,\; \frac{r}{2(M + 1)},\; \frac{1}{2L}\right) > 0.
> $$
> 注意右端只出现 $a, r, M, L$，**完全独立于 $(t_1, x_1) \in V_0$**！对任意 $(t_1, x_1) \in V_0$，Picard 算子在 $[t_1 - \delta, t_1 + \delta] \times \overline{B(x_1, r)} \subset Q_1 \subset Q$ 上必是 $\frac{1}{2}$-压缩自映射，故问题 $(1.8)$ 在 $]t_1 - \delta, t_1 + \delta[$ 上存在唯一解！
>
> **（二）证明 [[#^lem-1-6|Lemme 1.6]]（紧集逃逸引理，反证法）**：
> 设 $t_+ < \sup J$。因为 $t_0 \in J$，$t_0 < t_+ < \sup J$ 且 $J$ 是开区间，所以**$t_+$ 本身是一个落在开区间 $J$ 内部的有限实数**（$t_+ \in J$！）。
> 用反证法：假设结论不成立，即存在某个紧集 $K \subset \Omega$，使得 $u(t)$ 并没有最终离开 $K$。这意味着对任意小的左邻域都能在里面抓到回到 $K$ 里的时刻——即存在一个单调递增序列 $\{t_k\}_{k \ge 1} \subset [t_0, t_+[$ 满足：
> $$
> \lim_{k \to \infty} t_k = t_+ \quad \text{且} \quad \forall k \ge 1,\; u(t_k) \in K.
> $$
> 1. 因为 $K \subset \Omega$ 是紧集，点列 $\{u(t_k)\}_{k \ge 1} \subset K$ 必有收敛子列 $\{u(t_{k_j})\}_{j \ge 1}$ 收敛于某个极限点 $x^* \in K \subset \Omega$。
> 2. 注意到**$(t_+, x^*) \in J \times \Omega = U$**（因为 $t_+ \in J$ 且 $x^* \in K \subset \Omega$，这是紧集 $K \subset \Omega$ 与 $t_+ < \sup J$ 共同提供的致命抓手！）。
> 3. 对点 $(t_+, x^*) \in U$ 应用刚才证好的 **Théorème 1.7（一致局部 Cauchy-Lipschitz）**：存在 $(t_+, x^*)$ 的开邻域 $V_0 \subset U$ 和公共正数 $\delta > 0$，使得对任意 $(t_1, x_1) \in V_0$，从 $(t_1, x_1)$ 出发的解至少活到 $]t_1 - \delta, t_1 + \delta[$。
> 4. 因为 $\lim_{j \to \infty} (t_{k_j}, u(t_{k_j})) = (t_+, x^*) \in V_0$，可以选取足够大的下标 $j$ 同时满足以下两条：
>    - $(t_{k_j}, u(t_{k_j})) \in V_0$；
>    - $t_{k_j} > t_+ - \dfrac{\delta}{2}$（即 $t_{k_j} + \delta > t_+ + \dfrac{\delta}{2} > t_+$）。
> 5. 于是从 $(t_1, x_1) := (t_{k_j}, u(t_{k_j})) \in V_0$ 出发的 Cauchy 问题 $(1.8)$ 存在一个解 $v : \,]t_{k_j} - \delta, t_{k_j} + \delta[\, \to \Omega$。由于 $v(t_{k_j}) = u(t_{k_j})$，应用 **[[#^lem-1-5|Lemme 1.5]]（粘合引理）**，将 $u$ 与 $v$ 粘合得到一个定义在更大开区间
> $$
> ]t_-, t_+[\, \cup \,]t_{k_j} - \delta, t_{k_j} + \delta[\, = \,]t_-, t_{k_j} + \delta[
> $$
> 上的解 $w$，且满足 $w(t_0) = u(t_0) = x_0$。但 $t_{k_j} + \delta > t_+ + \frac{\delta}{2} > t_+$，这就构造出了 $u$ 的真延拓，与 $u$ 是最大解矛盾！
> 因此假设不成立，对一切紧集 $K \subset \Omega$，当 $t \to t_+^-$ 时 $u(t)$ 必最终彻底离开 $K$。$\blacksquare$

> [!important] Corollaire 1.8（讲义 P.6：紧集围困全局判别准则）与实操推论
> 设 $u : \,]t_-, t_+[\, \to \Omega$ 为 $J \times \Omega$ 上 Cauchy 问题 $(1.1)$ 的最大解。
> 1. **Corollaire 1.8（逆否命题形式）**：如果存在一个紧集 $K \subset \Omega$ 使得轨迹正向始终被困在 $K$ 中，即
> $$
> u([t_0, t_+[\,) = \{ u(t) \mid t \in [t_0, t_+[\, \} \subset K \subset \Omega,
> $$
> 则必有 **$t_+ = \sup J$**（解在正时间方向上是全局的！）。同理，若 $u(\,]t_-, t_0]) \subset K \subset \Omega$，则 $t_- = \inf J$。
> 2. **全空间 $\Omega = \mathbb{R}^n$ 时的“真极限爆破”判别法**：若 $\Omega = \mathbb{R}^n$ 且 $t_+ < \sup J$，则必有：
> $$
> \lim_{t \to t_+^-} \lVert u(t) \rVert = +\infty.
> $$
> （原因：对任意 $R > 0$，闭球 $K_R = \overline{B(0, R)} \subset \mathbb{R}^n$ 是紧集！由 [[#^lem-1-6|Lemme 1.6]]，只要 $t$ 充分接近 $t_+$ 就必有 $\lVert u(t) \rVert > R$。注意这排除了“来回震荡、上极限为 $+\infty$ 而下极限有界”的可能！）
> 3. **一般真开集 $\Omega \subsetneq \mathbb{R}^n$ 时的边界逃逸**：若 $t_+ < \sup J$，取紧集穷竭 $K_m := \{ x \in \Omega \mid \lVert x \rVert \le m,\; \operatorname{dist}(x, \partial \Omega) \ge \frac{1}{m} \}$（若 $\partial \Omega = \emptyset$ 则无此项），可得 $\lim_{t \to t_+^-} \min\big(\operatorname{dist}(u(t), \partial \Omega),\; \frac{1}{\lVert u(t) \rVert}\big) = 0$——要么范数冲向无穷，要么轨道撞向 $\partial \Omega$。

^cor-1-8

> [!quote] 原讲义 P.5–6 排版勘误标注 (`Errata P.5–6`)
> - **P.5 1.3.1 首句**：`stricetement` 应为 `strictement`。
> - **P.5 1.3.2 首段**：`où J \subset est un intervalle ouvert` 漏掉了集合符号 $\mathbb{R}$，应为 $J \subset \mathbb{R}$。
> - **P.6 [[#^cor-1-8|Corollaire 1.8]]**：原文 `pour un certain compact compact K ⊂ Ω` 重复印了两次 `compact`。

---

### 1.3.3 Gronwall 引理与次线性增长全局解定理

如何证明一个“定义在整个 $\mathbb{R}^n$”上的方程不会在有限时间内爆炸到无穷？最常用的工具就是 **Gronwall 不等式** 配合 **次线性增长（croissance sous-linéaire）** 条件！

> [!important] Lemme 1.10（讲义 P.7：Lemme de Gronwall / 格朗沃尔引理）
> 设 $I \subset \mathbb{R}$ 为区间，$t_0 \in I$，$\psi : I \to \mathbb{R}_+$ 为非负连续函数。若存在常数 $c_0 \ge 0$ 与 $c > 0$（注：讲义写 $c_0, c > 0$，下面证明兼顾 $c_0 = 0$ 情形），使得对一切 $t \in I$ 均有积分不等式：
> $$
> \psi(t) \le c_0 + c \left\lvert \int_{t_0}^t \psi(s)\,ds \right\rvert, \qquad \forall t \in I,
> $$
> 则对一切 $t \in I$ 必有指数界估计：
> $$
> \psi(t) \le c_0 \mathrm{e}^{c \lvert t - t_0 \rvert}, \qquad \forall t \in I.
> $$
> **特别推论（$c_0 = 0$ 唯一性核心工具）**：若 $0 \le \psi(t) \le c \left\lvert \int_{t_0}^t \psi(s)\,ds \right\rvert$，则 $\psi(t) \equiv 0$ 对一切 $t \in I$ 成立！

^lem-1-10

> [!note]- 折叠证明：Lemme 1.10（积分因子求导法 + 时间反演对称性，含 $c_0 = 0$）
> 注意到在求导前不能直接对 $\psi$ 求导（因为 $\psi$ 只是连续，未必可导！），必须把“积分部分”设成辅助函数 $g(t)$ 来求导！
>
> **第一步：先证明右半边 $t \in I \cap [t_0, +\infty[$（此时 $t \ge t_0$，$\lvert \int_{t_0}^t \psi(s)\,ds \rvert = \int_{t_0}^t \psi(s)\,ds$）**。
> 对 $t \ge t_0$，定义辅助函数：
> $$
> g(t) := \int_{t_0}^t \psi(s)\,ds.
> $$
> 因为 $\psi$ 连续，故 $g \in C^1(I \cap [t_0, +\infty[, \mathbb{R})$，满足 $g(t_0) = 0$ 且 $g'(t) = \psi(t)$。题设条件改写为关于 $g$ 的一阶微分不等式：
> $$
> g'(t) - c g(t) \le c_0, \qquad \forall t \in I \cap [t_0, +\infty[.
> $$
> 乘以正积分因子 $\mathrm{e}^{-c(t - t_0)} > 0$，不等号方向不变，左边恰好凑成乘积求导：
> $$
> \frac{d}{dt}\Big(g(t)\mathrm{e}^{-c(t - t_0)}\Big) = \big(g'(t) - c g(t)\big)\mathrm{e}^{-c(t - t_0)} \le c_0 \mathrm{e}^{-c(t - t_0)}.
> $$
> 在 $[t_0, t]$ 上从 $t_0$ 到 $t$ 积分，并利用 $g(t_0) = 0$：
> $$
> g(t)\mathrm{e}^{-c(t - t_0)} - 0 \le \int_{t_0}^t c_0 \mathrm{e}^{-c(s - t_0)}\,ds = \frac{c_0}{c}\Big(1 - \mathrm{e}^{-c(t - t_0)}\Big).
> $$
> 两边同乘 $\mathrm{e}^{c(t - t_0)} > 0$，得：
> $$
> g(t) \le \frac{c_0}{c}\Big(\mathrm{e}^{c(t - t_0)} - 1\Big) \implies c g(t) \le c_0 \mathrm{e}^{c(t - t_0)} - c_0.
> $$
> 将此上界代回原假设 $\psi(t) \le c_0 + c g(t)$，立即消去 $c_0$ 得到：
> $$
> \psi(t) \le c_0 + \big(c_0 \mathrm{e}^{c(t - t_0)} - c_0\big) = c_0 \mathrm{e}^{c(t - t_0)}, \qquad \forall t \in I \cap [t_0, +\infty[.
> $$
>
> **第二步：证明左半边 $t \in I \cap \,]-\infty, t_0]$（时间反演技巧）**。
> 设 $\tilde{I} := \{ \tau \ge 0 \mid t_0 - \tau \in I \}$，并在 $\tilde{I}$ 上定义非负连续函数 $\tilde{\psi}(\tau) := \psi(t_0 - \tau)$。对任意 $\tau \ge 0$ 且 $\tau \in \tilde{I}$，作变量代换 $\sigma = t_0 - s$（即 $s = t_0 - \sigma$）：
> $$
> \tilde{\psi}(\tau) = \psi(t_0 - \tau) \le c_0 + c \left\lvert \int_{t_0}^{t_0 - \tau} \psi(s)\,ds \right\rvert = c_0 + c \int_0^\tau \psi(t_0 - \sigma)\,d\sigma = c_0 + c \int_0^\tau \tilde{\psi}(\sigma)\,d\sigma.
> $$
> 对 $\tilde{\psi}$ 在 $[0, \tau]$ 上应用第一步结论（起点为 $0$），立即有 $\tilde{\psi}(\tau) \le c_0 \mathrm{e}^{c \tau}$。令 $\tau = t_0 - t = \lvert t - t_0 \rvert \ge 0$，即得 $\psi(t) \le c_0 \mathrm{e}^{c \lvert t - t_0 \rvert}$！
>
> **第三步：$c_0 = 0$ 的处理**。
> 上述推导完全适用于 $c_0 = 0$（此时 $\frac{d}{dt}(g(t)\mathrm{e}^{-c(t-t_0)}) \le 0 \implies g(t) \le 0 \implies \psi(t) \le 0 \implies \psi(t) = 0$）；也可令任意 $\varepsilon > 0$ 取 $c_0 = \varepsilon$，再令 $\varepsilon \to 0^+$。$\blacksquare$

> [!important] Théorème 1.9（讲义 P.6：Condition suffisante pour une solution globale / 次线性增长全局解定理）
> 设 $J \subset \mathbb{R}$ 为开区间，**空间区域必须是全空间 $\Omega = \mathbb{R}^n$**。设 $f : J \times \mathbb{R}^n \to \mathbb{R}^n$ 满足 Cauchy-Lipschitz 条件（即连续且关于第二变量局部 Lipschitz），且满足**次线性增长条件（croissance sous-linéaire / 线性控制条件）**：对任意紧区间 $I \subset J$，存在常数 $C_1, C_2 > 0$（注：取决于所选紧区间 $I$），使得：
> $$
> \lVert f(t, x) \rVert \le C_1 + C_2 \lVert x \rVert, \qquad \forall (t, x) \in I \times \mathbb{R}^n.
> $$
> 则对任意 $(t_0, x_0) \in J \times \mathbb{R}^n$，Cauchy 问题 $(1.1)$ 的最大解都是**全局解**（即定义域为全区间 $J$，$t_- = \inf J$ 且 $t_+ = \sup J$）。

^th-1-9

> [!note]- 折叠证明：Théorème 1.9 完整证明（积分估计 + Gronwall + 紧集围困推论 1.8）
> 任取 $(t_0, x_0) \in J \times \mathbb{R}^n$，设 $u : \,]t_-, t_+[\, \to \mathbb{R}^n$ 为最大解。我们用反证法证明 $t_+ = \sup J$（$t_- = \inf J$ 的证明完全对称）。
>
> 假设 $t_+ < \sup J$。因为 $t_0 < t_+ < \sup J$ 且 $J$ 是开区间，所以 $t_+ \in J$，从而闭区间
> $$
> I := [t_0, t_+] \subset J
> $$
> 是 $J$ 中的一个**紧区间**！根据题设的次线性增长条件，存在常数 $C_1, C_2 > 0$ 使得：
> $$
> \lVert f(s, x) \rVert \le C_1 + C_2 \lVert x \rVert, \qquad \forall (s, x) \in [t_0, t_+] \times \mathbb{R}^n.
> $$
> 现在对任意 $t \in [t_0, t_+[$，利用 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^lem-1-2|Lemme 1.2]]（积分等价形式）和积分三角不等式：
> $$
> u(t) = x_0 + \int_{t_0}^t f(s, u(s))\,ds \implies \lVert u(t) \rVert \le \lVert x_0 \rVert + \int_{t_0}^t \lVert f(s, u(s)) \rVert\,ds \le \lVert x_0 \rVert + \int_{t_0}^t \big(C_1 + C_2 \lVert u(s) \rVert\big)\,ds.
> $$
> 注意到 $t - t_0 \le t_+ - t_0$，把常数项合并，得到对一切 $t \in [t_0, t_+[$：
> $$
> \lVert u(t) \rVert \le \Big(\lVert x_0 \rVert + C_1 (t_+ - t_0)\Big) + C_2 \int_{t_0}^t \lVert u(s) \rVert\,ds.
> $$
> 令 $\psi(t) := \lVert u(t) \rVert$（在区间 $[t_0, t_+[$ 上连续非负），$c_0 := \lVert x_0 \rVert + C_1(t_+ - t_0) + 1 > 0$（加 $1$ 防止 $x_0=0, C_1=0$ 时 $c_0=0$ 以便直接套用讲义版 $c_0 > 0$），$c := C_2 > 0$。应用 **[[#^lem-1-10|Lemme 1.10]]（Gronwall 引理）** 于区间 $[t_0, t_+[$：
> $$
> \lVert u(t) \rVert \le c_0 \mathrm{e}^{C_2 (t - t_0)} \le c_0 \mathrm{e}^{C_2 (t_+ - t_0)} =: R, \qquad \forall t \in [t_0, t_+[.
> $$
> 这表明整条正向轨道都被锁死在紧球 $K := \overline{B(0, R)} \subset \mathbb{R}^n$ 内部：
> $$
> u([t_0, t_+[\,) \subset K \subset \mathbb{R}^n.
> $$
> 由 **[[#^cor-1-8|Corollaire 1.8]]**（或 [[#^lem-1-6|Lemme 1.6]]），这必然推出 $t_+ = \sup J$，与假设 $t_+ < \sup J$ 矛盾！
> 同理，在左半侧假设 $t_- > \inf J$，取紧区间 $[t_-, t_0] \subset J$，利用 Gronwall 引理的绝对值形式 $\lvert \int_{t_0}^t \psi(s)\,ds \rvert$ 同样得出 $\lVert u(t) \rVert \le \tilde{R}$ 对一切 $t \in \,]t_-, t_0]$ 成立，再次矛盾。故 $t_- = \inf J$ 且 $t_+ = \sup J$，最大解必为全局解。$\blacksquare$

> [!warning] Théorème 1.9 的两个禁区
> 1. **必须定义在全空间 $J \times \mathbb{R}^n$**：哪怕 $\lVert f(t, x) \rVert \le C_1$ 甚至是个常向量场 $f(t, x) = -1$，只要 $\Omega = \,]0, +\infty[ \, \subsetneq \mathbb{R}$，解依然会在有限时间撞出 $\partial \Omega$（$x(t) = 1 - t$ 撞破 $x = 0$）！原因在于 $\overline{B(0, R)} \cap \Omega$ 在 $\Omega$ 中未必紧！
> 2. **只是“充分条件”，绝非必要条件**：像 $x' = -x^3$ 这样的超线性衰减项根本不满足 $\lvert -x^3 \rvert \le C_1 + C_2 \lvert x \rvert$，但它在正时间上依然全局存在！这正是下一节首页大纲重点要探讨的内容。

---

### 1.3.4 首页大纲重点补全：无次线性增长条件下的全局解判别 (`Solutions globales : un exemple sans condition de sous-linéarité`)

> [!tip] 零基础直觉：向内推的“三次方阻尼墙”与保守机械能量守恒
> 讲义 P.1 大纲专门列了一节：*« Solutions globales : un exemple sans condition de sous-linéarité »*。为什么不需要次线性增长条件也可能全局存在？
> 对比下面两个三次方方程：
> - $x' = +x^3$：粒子往外跑得比线性指数还快，导致有限时间爆破（$t_+ < +\infty$）。
> - $x' = -x^3$：虽然右端也是超线性的（$\lvert -x^3 \rvert$ 涨得比 $C_1 + C_2 \lvert x \rvert$ 快得多），但**符号是负的**！$x > 0$ 时速度朝左推回原点，$x < 0$ 时速度朝右推回原点——这是一个强力的“向心恢复/耗散力”，把轨道死死关在初始半径内部！
>
> 通用绝招：**先验估计（Estimations a priori）+ 紧集围困准则（[[#^cor-1-8|Corollaire 1.8]]）** —— 用一个不增的 Lyapunov/能量函数 $V(u(t))$ 证明轨道永远不会跑出某个紧集 $K$，从而直接绕开 [[#^th-1-9|Théorème 1.9]] 的次线性要求！

> [!example] 示范模型一（一维耗散模型：$x' = -x^3$ —— 正向全局、负向爆破的经典对比！）
> 考虑全平面 $\mathbb{R} \times \mathbb{R}$ 上的 Cauchy 问题：
> $$
> \begin{cases}
> x'(t) = -x(t)^3, \\
> x(0) = x_0 \in \mathbb{R}.
> \end{cases}
> $$
> 1. **局部与唯一最大解**：$f(t, x) = -x^3$ 属于 $C^1(\mathbb{R}^2)$，故存在唯一最大解 $u : \,]t_-, t_+[\, \to \mathbb{R}$。注意 $\lim_{\lvert x \rvert \to \infty} \frac{\lvert -x^3 \rvert}{\lvert x \rvert} = +\infty$，**不满足次线性增长条件**，不能套用 [[#^th-1-9|Théorème 1.9]]！
> 2. **不用解方程，先证明正时间全局存在（$t_+ = +\infty$）**：
>    构造非负能量（平方）函数 $V(t) := \frac{1}{2} u(t)^2$（对 $t \in \,]t_-, t_+[$ 可导）。求导得：
>    $$
>    V'(t) = u(t) u'(t) = -u(t)^4 \le 0, \qquad \forall t \in \,]t_-, t_+[.
>    $$
>    因此 $V$ 在 $[0, t_+[$ 上单调递减，从而对一切 $t \in [0, t_+[$ 有：
>    $$
>    \frac{1}{2} u(t)^2 = V(t) \le V(0) = \frac{1}{2} x_0^2 \implies \lvert u(t) \rvert \le \lvert x_0 \rvert.
>    $$
>    于是正半轨被困在紧区间 $K = [-\lvert x_0 \rvert, \lvert x_0 \rvert] \subset \mathbb{R}$ 内！直接调用 **[[#^cor-1-8|Corollaire 1.8]]**（轨线困于紧集 $\Rightarrow$ 全局存在），立即得 **$t_+ = +\infty$**！
> 3. **反向时间警示（为什么只能保右半轴？）**：
>    若 $x_0 = 0$，则 $u \equiv 0$ 全轴全局；若 $x_0 \ne 0$，实际显式求解 $\frac{-u'}{u^3} = 1 \implies \frac{1}{2 u(t)^2} - \frac{1}{2 x_0^2} = t$，得：
>    $$
>    u(t) = \frac{\operatorname{sgn}(x_0)}{\sqrt{2t + x_0^{-2}}}, \qquad I_{\max} = \left]-\frac{1}{2 x_0^2}, +\infty\right[.
>    $$
>    看！负方向在 $t_- = -\frac{1}{2 x_0^2}$ 处**确实有限时间爆破了**！这是因为往回走等价于时间反演 $\tau = -t$ 下的 $x' = +x^3$。这个例子深刻展示了 [[#^cor-1-8|Corollaire 1.8]] 可以**单侧独立判定** $t_+ = +\infty$！

> [!example] 示范模型二（二维保守振子系统：$x'' + x^3 = 0$ —— 绕开次线性证明双向全实轴 $\mathbb{R}$ 全局存在！）
> 考虑非线性无阻尼弹簧（Duffing 硬弹簧振子）Cauchy 问题：
> $$
> \begin{cases}
> x''(t) + x(t)^3 = 0, \\
> x(t_0) = x_0, \qquad x'(t_0) = y_0.
> \end{cases}
> $$
> **第一步（化为一阶系统，见 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]]）**：令 $y = x'$，得到 $\mathbb{R} \times \mathbb{R}^2$ 上的平面自治系统：
> $$
> \begin{cases}
> x'(t) = y(t), \\
> y'(t) = -x(t)^3,
> \end{cases}
> \qquad (x(t_0), y(t_0)) = (x_0, y_0).
> $$
> 右端 $f(t, x, y) = (y, -x^3)^\top \in C^\infty(\mathbb{R}^3, \mathbb{R}^2)$，故存在唯一最大解 $(x, y) : \,]t_-, t_+[\, \to \mathbb{R}^2$。同样，$\lVert f(t, x, 0) \rVert = \lvert x \rvert^3$ 严重违背次线性增长，[[#^th-1-9|Théorème 1.9]] 彻底失效！
>
> **第二步（构造机械能量守恒量 / 第一积分）**：定义哈密顿能量函数
> $$
> E(x, y) := \frac{1}{2} y^2 + \frac{1}{4} x^4 \qquad (\text{动能 } + \text{ 势能}).
> $$
> 沿任意最大解求导（链式法则）：
> $$
> \frac{d}{dt} E\big(x(t), y(t)\big) = y(t) y'(t) + x(t)^3 x'(t) = y(t)\big(-x(t)^3\big) + x(t)^3 y(t) \equiv 0, \qquad \forall t \in \,]t_-, t_+[.
> $$
> 因此能量守恒：对**一切** $t \in \,]t_-, t_+[$（无论是正时间还是负时间！），都有：
> $$
> \frac{1}{2} y(t)^2 + \frac{1}{4} x(t)^4 = E_0 := \frac{1}{2} y_0^2 + \frac{1}{4} x_0^4.
> $$
> **第三步（用先验界 + 紧集围困导出双向全局解）**：
> 由上式两项均非负，立刻得到一致先验界：
> $$
> \lvert x(t) \rvert \le (4 E_0)^{1/4}, \qquad \lvert y(t) \rvert \le (2 E_0)^{1/2}, \qquad \forall t \in \,]t_-, t_+[.
> $$
> 令紧矩形 $K := [-(4E_0)^{1/4}, (4E_0)^{1/4}] \times [-(2E_0)^{1/2}, (2E_0)^{1/2}] \subset \mathbb{R}^2$（或直接用水平集 $K = \{(x, y) \in \mathbb{R}^2 \mid E(x, y) \le E_0\}$，因 $E$ 连续且强制/径向无界 $\lim_{\lVert (x,y) \rVert \to \infty} E(x,y) = +\infty$，故 $K$ 有界闭，即紧集！）。
> 因为整个轨迹 $(x, y)(\,]t_-, t_+[\,) \subset K \subset \mathbb{R}^2$，在正时间与负时间方向**同时应用 [[#^cor-1-8|Corollaire 1.8]]**，必有：
> $$
> t_+ = +\infty \quad \text{且} \quad t_- = -\infty \implies I_{\max} = \mathbb{R}!
> $$
> **更一般推广**：同样技巧可直接证明对任意满足能量条件 $V(x) \to +\infty$（当 $\lVert x \rVert \to \infty$）的保守系统 $x'' + \nabla V(x) = 0$，以及带有额外正阻尼 $-\gamma x'$（$\gamma > 0$）的耗散系统 $x'' + \gamma x' + x^3 = 0$（正时间 $\frac{dE}{dt} = -\gamma y^2 \le 0$），尽管高度非线性，依然全局存在！（这一能量方法将在 [[EDO-06-平衡点稳定性与线性化及Lyapunov函数方法\|EDO-06]] 正式升华为 **Lyapunov 函数方法**。）

---

## §1.4 标量一阶微分方程显式求解方法与经典陷阱 `[PDF原文精讲 + 省略证明补全]`

### 1.4.1 标量一阶线性微分方程与常数变易法

考虑标量一阶线性方程（讲义 P.7–8 §1.4.1）：
$$
x'(t) = a(t) x(t) + b(t), \qquad t \in J, \tag{1.9}
$$
其中 $J \subset \mathbb{R}$ 为开区间，$a, b : J \to \mathbb{R}$ 为连续函数。

> [!important] Théorème 1.11 & Théorème 1.13（讲义 P.7–8：一阶标量线性方程解的结构与显式公式）
> 设 $J \subset \mathbb{R}$ 为开区间，$a, b \in C(J, \mathbb{R})$，令 $A(t)$ 为 $a(t)$ 在 $J$ 上的任一原函数（例如取 $A(t) = \int_{t_0}^t a(s)\,ds$）。
> 1. **齐次方程（Équation homogène / sans second membre）** $x'(t) = a(t)x(t)$ $(1.10)$：
>    - 对任意初值 $(t_0, x_0) \in J \times \mathbb{R}$，存在**全局唯一解**定义在全区间 $J$ 上：
>    $$
>    u(t) = x_0 \mathrm{e}^{\int_{t_0}^t a(s)\,ds}, \qquad \forall t \in J.
>    $$
>    - 通解（*solution générale*）形式（Remarque 1.12）：$u_h(t) = C \mathrm{e}^{A(t)}$（$C \in \mathbb{R}$ 任意常数）。
> 2. **非齐次方程（Cas général avec second membre）** $(1.9)$：
>    - 若 $u_0$ 是 $(1.9)$ 的任一**特解（solution particulière）**，则 $(1.9)$ 的通解具有**仿射线性结构（structure affine）**：
>    $$
>    u(t) = u_h(t) + u_0(t) = C \mathrm{e}^{A(t)} + u_0(t), \qquad t \in J. \tag{1.12}
>    $$
>    - **常数变易法（Méthode de la variation de la constante）**：令特解 $u_0(t) = C(t) \mathrm{e}^{A(t)}$，代入 $(1.9)$ 化简消去 $a(t) C(t) \mathrm{e}^{A(t)}$ 得：
>    $$
>    C'(t) \mathrm{e}^{A(t)} = b(t) \iff C'(t) = b(t) \mathrm{e}^{-A(t)}.
>    $$
>    取 $C(t) = \int_{t_0}^t b(s)\mathrm{e}^{-A(s)}\,ds$（或任取一原函数），即得满足初值 $u(t_0) = x_0$ 的唯一全局解（标量 Duhamel 公式）：
>    $$
>    u(t) = \mathrm{e}^{\int_{t_0}^t a(s)\,ds} \left(x_0 + \int_{t_0}^t b(s) \mathrm{e}^{-\int_{t_0}^s a(\tau)\,d\tau}\,ds\right), \qquad \forall t \in J.
>    $$

^th-1-11

> [!note]- 折叠证明：不靠 Cauchy-Lipschitz 也不除以 $x(t)$ 的积分因子直接证明（Remarque 1.12 严格化）
> 原讲义 P.7 先假定 $x(t) \ne 0$ 然后写 $\frac{x'(t)}{x(t)} = a(t)$，其实这一步需要解释万一初值 $x_0 \ne 0$ 为什么解中途不会穿零！实际上有一条更干净、**完全无需假设 $x(t) \ne 0$ 也不用提前引用 Cauchy-Lipschitz** 的 **积分因子法（facteur intégrant）**：
> 任取 $(1.9)$ 在 $J$ 上的解 $u$，令 $A(t) := \int_{t_0}^t a(s)\,ds$，构造辅助函数 $z(t) := u(t) \mathrm{e}^{-A(t)}$。因为 $u$ 与 $\mathrm{e}^{-A(t)}$ 都在 $J$ 上可导，直接对乘积求导：
> $$
> z'(t) = \big(u'(t) - a(t) u(t)\big) \mathrm{e}^{-A(t)} = b(t) \mathrm{e}^{-A(t)}, \qquad \forall t \in J.
> $$
> - 当 $b \equiv 0$ 时，$z'(t) \equiv 0$。因为 $J$ 是**区间**，导数为零必为常数：$z(t) \equiv z(t_0) = u(t_0) = x_0$，即 $u(t) = x_0 \mathrm{e}^{A(t)}$（同时一次性证明了存在性与全局唯一性！）。
> - 当 $b$ 一般连续时，两边在 $[t_0, t]$ 上积分立即得 $u(t)\mathrm{e}^{-A(t)} - x_0 = \int_{t_0}^t b(s)\mathrm{e}^{-A(s)}\,ds$，整理即得全部全局唯一解公式。$\blacksquare$

> [!quote] 原讲义 P.7–8 变量名与公式编号勘误 (`Errata P.7–8`)
> 1. **区间符号混用**：P.7 §1.4.1 首行写 `t ∈ I`，紧接着下一行写 `a, b : J → R`。按上下文统一使用开区间 $J$（并在全本笔记中保留区间连通性条件）。
> 2. **公式号错引**：P.7 的 `(1.10)` 是齐次方程 $x' = a(t)x$，`(1.11)` 是变形后的 $\frac{x'}{x} = a(t)$；而 P.8 的 [[#^th-1-11|Théorème 1.11]]、[[#^th-1-11|Remarque 1.12]] 与 [[#^th-1-11|Théorème 1.13]] 均将其错引作 `(1.11)`（该处本意指齐次方程 `(1.10)`，因为 $x_0 = 0$ 时 `u(t) = 0` 也满足 `(1.10)` 而不满足分母含 $x$ 的 `(1.11)`）。
> 3. **P.8 变量符号 $x$ 与 $t$ 严重混用**：讲义 P.8 写 `Soit a(x) une fonction continue sur I`、`où A(x) est une primitive de a(x)`、`C'(x) = b(x)e^{-A(x)}`、甚至同一行出现 `u_0(x) = C(x)e^{A(t)}`！这是把“以 $x$ 为自变量的 $y'(x) = a(x)y + b(x)$”和“以 $t$ 为自变量的 $x'(t) = a(t)x + b(t)$”写串了行。本笔记已全部严格统一为自变量 $t$ 与未知函数 $x(t)$。

---

### 1.4.2 分离变量方程 (`Équations à variables séparées`) 与严格求解模板

> [!info] 严格定义（讲义 P.9 §1.4.2）：分离变量微分方程
> 形如
> $$
> x'(t) = f(t) g(x(t)), \qquad t \in J
> $$
> 的一阶标量方程称为**可分离变量方程（équation à variables séparées）**，其中 $J \subset \mathbb{R}$ 是开区间（讲义误写 $I$），$f : J \to \mathbb{R}$ 连续，$g : \Omega \to \mathbb{R}$ 在某开集 $\Omega \subset \mathbb{R}$ 上连续（常见 $\Omega = \mathbb{R}$）。

很多初学者在写分离变量法时习惯“先除 $g(x)$ 积分，最后再代常数”，极易在下面两件事上被扣光分：
1. 漏掉使 $g(x) = 0$ 的**常值平衡解**；
2. 不证明当 $g(x_0) \ne 0$ 时，最大解在定义域内**永远不会触碰或穿过平衡解**（如果 $g$ 不是局部 Lipschitz，其实还真有可能在有限时间触碰到平衡解，像 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] 的 Peano 反例 $x' = 2\sqrt{\lvert x \rvert}$ 那样！）。

> [!note]- 标准解题四步模板：分离变量方程的满分无漏洞写法（当 $g$ 局部 Lipschitz 时）
> 设 $f \in C(J, \mathbb{R})$ 且 $g \in C(\Omega, \mathbb{R})$ **局部 Lipschitz**（例如 $g \in C^1(\Omega)$），初值 $(t_0, x_0) \in J \times \Omega$：
> 1. **第一步（寻找全部平衡解 / Solutions stationnaires）**：解代数方程 $g(\xi) = 0$（$\xi \in \Omega$）。对每个根 $\xi$，常值函数 $u(t) \equiv \xi$（定义在全区间 $J$ 上）是全局解。若初值满足 $g(x_0) = 0$，由局部 Cauchy-Lipschitz 唯一性（[[#^th-1-4|Théorème 1.4]]），**唯一最大解就是 $u_{\max}(t) \equiv x_0$（定义在 $J$ 上）**，求解立即结束！
> 2. **第二步（非平衡解的保号性与轨道隔离原理）**：设 $g(x_0) \ne 0$。令 $u : \,]t_-, t_+[\, \to \Omega$ 为满足 $u(t_0) = x_0$ 的最大解。则**对一切 $t \in \,]t_-, t_+[\,$，必有 $g(u(t)) \ne 0$**（因此 $g(u(t))$ 保持与 $g(x_0)$ 相同的严格正/负号，且 $u(t)$ 被夹在 $x_0$ 所在的两个相邻零点之间开区间 $\Omega_0 \subset \Omega$ 内！）。
>    *理由（必写！）*：若存在 $t_1 \in \,]t_-, t_+[$ 使得 $g(u(t_1)) = 0$，记 $\xi := u(t_1)$。则常值函数 $v(t) \equiv \xi$ 也是同一方程过点 $(t_1, \xi)$ 的解。由 Cauchy-Lipschitz 唯一性，在 $t_1$ 处两条解重合，即 $u \equiv \xi$ 在 $]t_-, t_+[$ 上恒为常数，特别地 $g(x_0) = g(u(t_0)) = g(\xi) = 0$，矛盾！
> 3. **第三步（分离变量与隐函数反演）**：既然在整个最大存在区间 $]t_-, t_+[$ 上均有 $g(u(t)) \ne 0$，放心除以 $g(u(t))$ 并从 $t_0$ 到 $t$ 定积分：
>    $$
>    \int_{t_0}^t \frac{u'(s)}{g(u(s))}\,ds = \int_{t_0}^t f(s)\,ds \iff G(u(t)) - G(x_0) = F(t) - F(t_0),
>    $$
>    其中 $G(x) = \int_{x_0}^x \frac{1}{g(z)}\,dz$ 是 $\frac{1}{g}$ 在 $\Omega_0$ 上的原函数，$F(t) = \int_{t_0}^t f(s)\,ds$。因为 $G'(x) = \frac{1}{g(x)}$ 在开区间 $\Omega_0$ 上恒正或恒负，所以 **$G : \Omega_0 \to G(\Omega_0)$ 严格单调且为 $C^1$ 微分同胚**！于是可唯一反解出：
>    $$
>    u(t) = G^{-1}\big(F(t) - F(t_0) + G(x_0)\big).
>    $$
> 4. **第四步（精确确定最大存在区间 $]t_-, t_+[$）**：最大存在区间 $]t_-, t_+[$ 就是**包含 $t_0$ 的、使 $F(t) - F(t_0) + G(x_0) \in G(\Omega_0)$ 成立的最大连通开区间**（注意 $t \in J$ 也要同时满足）！

> [!warning] 讲义 P.9 Exemple 1.14 重大印刷勘误修正与完全重解！
> 原讲义 P.9 **Exemple 1.14** 存在**两处严重印刷/符号错误**，务必用红笔在书上改过来：
> - **原讲义原文**：
>   *Exemple 1.14. Résoudre $y' = -x \mathrm{e}^y$.*
>   *Solution générale : $x(t) = -\ln\left(\frac{t^2}{2} + C\right)$, où $C$ est une constante. L'unique solution globale vérifiant $x(0) = 0$ (**donc $C = 0$**) est $x(t) = -\ln\left(\frac{t^2}{2} + 1\right), t \in \mathbb{R}$.*
>
> **勘误剖析（务必注意！）**：
> 1. **变量符号中途跳变**：题干写的是未知函数 $y(x)$ 满足 $y'(x) = -x \mathrm{e}^{y(x)}$；解答却突然把自变量换成了 $t$、未知函数换成了 $x(t)$（即解的是 $x'(t) = -t \mathrm{e}^{x(t)}$）。按统一记号，题目与解答应一致写作 $x'(t) = -t \mathrm{e}^{x(t)}$（或统一为 $y'(x) = -x \mathrm{e}^y$）。
> 2. **常数算错印错**：将 $x(0) = 0$ 代入 $x(t) = -\ln\!\left(\frac{t^2}{2} + C\right)$，得 $0 = -\ln(0 + C) \implies \ln C = 0 \implies \mathbf{C = 1}$！原讲义括号里错印成了 `(donc C = 0)`（如果 $C=0$，不仅 $x(0)$ 没定义，下一行公式里的 `+ 1` 也无从谈起！）。
>
> **按标准四步法的完全规范解答（以 $x'(t) = -t \mathrm{e}^{x(t)}$ 为例）**：
> - 令 $f(t) = -t$，$g(x) = \mathrm{e}^x > 0$（$\forall x \in \mathbb{R}$）。右端属于 $C^\infty(\mathbb{R}^2)$，存在唯一最大解。
> - 因 $\mathrm{e}^x$ 恒大于 $0$，无平衡解。两边乘以 $\mathrm{e}^{-x(t)}$（即除以 $\mathrm{e}^x$）并积分：
>   $$
>   \mathrm{e}^{-x(t)} x'(t) = -t \iff \frac{d}{dt}\big(-\mathrm{e}^{-x(t)}\big) = -t \iff \mathrm{e}^{-x(t)} = \frac{t^2}{2} + C \quad (C \in \mathbb{R}).
>   $$
> - 取对数求解的条件是 $\frac{t^2}{2} + C > 0$：
>   - 若 $C > 0$（例如初值 $x(0) = 0 \implies \mathrm{e}^0 = 0 + C \implies \mathbf{C = 1}$）：对一切 $t \in \mathbb{R}$ 均有 $\frac{t^2}{2} + C > 0$，故得**全实轴 $\mathbb{R}$ 上的全局解** $x(t) = -\ln\!\left(\frac{t^2}{2} + C\right)$；特别当 $x(0) = 0$ 时，$C = 1$，$x(t) = -\ln\!\left(\frac{t^2}{2} + 1\right)$。
>   - 若 $C = 0$（例如初值 $x(1) = \ln 2 \implies \mathrm{e}^{-\ln 2} = \frac{1}{2} = \frac{1^2}{2} + C \implies C = 0$）：要求 $t \ne 0$，因此若 $t_0 > 0$ 则 $I_{\max} = \,]0, +\infty[$，若 $t_0 < 0$ 则 $I_{\max} = \,]-\infty, 0[$，解为 $x(t) = -\ln(t^2 / 2)$（在 $t \to 0$ 时爆破到 $+\infty$！）。
>   - 若 $C = -\frac{a^2}{2} < 0$（$a > 0$）：要求 $\lvert t \rvert > a$，依 $t_0$ 在哪一支分别取 $I_{\max} = \,]a, +\infty[$ 或 $I_{\max} = \,]-\infty, -a[$。

^ex-1-14

---

## §1.5 对初值的连续依赖性 (`Continuité par rapport aux données initiales`) `[PDF原文精讲 + 省略证明补全]`

> [!tip] 零基础直觉：蝴蝶效应的上界控制（Hadamard 适定性的最后一环）
> 在物理和数值计算中，我们永远无法把初始时刻 $t_0$ 和初始位置 $x_0$ 测量到无穷位小数，只能输入带有微扰的初值 $(t_1, x_1)$。如果初值相差一点点，经过一段有限时间后，两条轨迹的偏差会瞬间失控变成天壤之别吗？
> **[[#^th-1-15|Théorème 1.15]]** 用 Gronwall 引理回答：**不会瞬间失控**，在有限时间段上两条解的偏差至多以 $\mathrm{e}^{L \lvert t - t_0 \rvert}$ 的速度放大，从而保证偏离初值趋于 $0$ 时，解曲线在紧区间上一致收敛于原解！这就是偏微分与常微分方程中 **Hadamard 适定性（bien-posé au sens de Hadamard）** 的第三大支柱（存在性 + 唯一性 + 对初值的连续依赖性）。

^sec-1-5

> [!important] Théorème 1.15（讲义 P.10：初值连续依赖性定量估计）
> 设 $U = J \times \Omega \subset \mathbb{R} \times \mathbb{R}^n$ 为开集，$f : J \times \Omega \to \mathbb{R}^n$ 连续且关于第二变量局部 Lipschitz。固定两组初值 $(t_0, x_0), (t_1, x_1) \in J \times \Omega$。设 $u_0, u_1 : I \to \mathbb{R}^n$ 分别为对应 Cauchy 问题
> $$
> \begin{cases} x'(t) = f(t, x(t)), \\ x(t_0) = x_0, \end{cases} \qquad \begin{cases} x'(t) = f(t, x(t)), \\ x(t_1) = x_1 \end{cases} \tag{1.14}
> $$
> 在**同一个紧区间** $I \subset J$（包含 $t_0$ 与 $t_1$）上的解（注：若 $f$ 在 $J \times \Omega$ 上关于 $x$ **全局** $L$-Lipschitz 且在 $J \times \Omega$ 上有界，则无需 $I$ 紧）。
> 则存在仅依赖于 $I, u_0, u_1$ 的常数 $L, M > 0$，使得对一切 $t \in I$ 均有：
> $$
> \lVert u_1(t) - u_0(t) \rVert \le \big(\lVert x_1 - x_0 \rVert + M \lvert t_1 - t_0 \rvert\big) \mathrm{e}^{L \lvert t - t_0 \rvert}.
> $$
> 特别地，当初始时刻相同（$t_1 = t_0$）时，有极为优雅的估计：
> $$
> \lVert u_1(t) - u_0(t) \rVert \le \lVert x_1 - x_0 \rVert \mathrm{e}^{L \lvert t - t_0 \rvert}, \qquad \forall t \in I.
> $$

^th-1-15

> [!note]- 折叠证明：Théorème 1.15 完整证明（积分拆段 + 紧集轨迹包络 + Gronwall）
> **第一步：澄清“$I$ 为紧区间”为何隐含在局部 Lipschitz 常数 $L, M$ 的存在性中**。
> 原讲义框中只写了“*définies sur le même intervalle $I$*”。在一般局部 Lipschitz（而非全局 Lipschitz）假设下，要保证像 $x' = x^2$ 这样的解在 $I$ 上有一致的 $L, M$，严格说需要 $I \subset J$ 是**紧区间**（或至少 $u_0(I), u_1(I)$ 落在某个固定紧集 $K \subset \Omega$ 内，且当 $t_1 \ne t_0$ 时 $f$ 在 $I$ 与轨迹上有一致界 $M$）。下面按标准的紧区间 $I \subset J$（含 $t_0, t_1$）给出无懈可击的证明：
> 考虑两条解曲线在扩展相空间中的图像的并集：
> $$
> K := \big\{ (s, u_0(s)) \mid s \in I \big\} \cup \big\{ (s, u_1(s)) \mid s \in I \big\} \subset J \times \Omega.
> $$
> 因为 $s \mapsto (s, u_i(s))$ 连续且 $I$ 是紧区间，作为两个紧集的并，$K$ 是 $J \times \Omega$ 中的**紧集**！
> - 由 $f$ 在紧集 $K$ 上连续，记 $M := \sup_{(s, x) \in K} \lVert f(s, x) \rVert + 1 > 0$（加 $1$ 确保 $M > 0$）。
> - 在利用均值估计时，$u_0(s)$ 与 $u_1(s)$ 的线段连线未必完全在 $K$ 内部，但我们可以取一个更大的紧集！具体地：对每一点 $(s, u_i(s))$，若只想比较 $(s, u_0(s))$ 和 $(s, u_1(s))$ 这对点，由于两点均属于同一个紧集 $K \subset J \times \Omega$，直接调用 **[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性\|EDO-01]] [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^pty-1-1|性质 1.1]]（局部 Lipschitz 的紧集刻画）**，存在统一常数 $L > 0$（不妨取 $L > 0$），使得对任意两个在同一时刻 $s$ 落于 $K$ 中的点 $(s, u_0(s)), (s, u_1(s)) \in K$，均满足：
> $$
> \lVert f(s, u_1(s)) - f(s, u_0(s)) \rVert \le L \lVert u_1(s) - u_0(s) \rVert, \qquad \forall s \in I!
> $$
> （这完美展示了[[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^pty-1-1|性质 1.1]] 紧集刻画的巨大威力——无需假设 $\Omega$ 凸！）
>
> **第二步：将积分方程拆分并做差估计**。
> 对一切 $t \in I$，由 [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性#^lem-1-2|Lemme 1.2]] 写出两个解的积分表达式：
> $$
> u_0(t) = x_0 + \int_{t_0}^t f(s, u_0(s))\,ds,
> $$
> $$
> u_1(t) = x_1 + \int_{t_1}^t f(s, u_1(s))\,ds = x_1 + \int_{t_1}^{t_0} f(s, u_1(s))\,ds + \int_{t_0}^t f(s, u_1(s))\,ds.
> $$
> 两式相减并取范数，用三角不等式把“初值时刻偏移”和“积分轨道差”彻底分离开：
> $$
> \begin{aligned}
> \lVert u_1(t) - u_0(t) \rVert &= \left\lVert (x_1 - x_0) + \int_{t_1}^{t_0} f(s, u_1(s))\,ds + \int_{t_0}^t \big(f(s, u_1(s)) - f(s, u_0(s))\big)\,ds \right\rVert \\
> &\le \lVert x_1 - x_0 \rVert + \left\lvert \int_{t_1}^{t_0} \lVert f(s, u_1(s)) \rVert\,ds \right\rvert + \left\lvert \int_{t_0}^t \lVert f(s, u_1(s)) - f(s, u_0(s)) \rVert\,ds \right\rvert \\
> &\le \big(\lVert x_1 - x_0 \rVert + M \lvert t_1 - t_0 \rvert\big) + L \left\lvert \int_{t_0}^t \lVert u_1(s) - u_0(s) \rVert\,ds \right\rvert.
> \end{aligned}
> $$
> **第三步：调用 Gronwall 引理收尾**。
> 令非负连续函数 $\psi(t) := \lVert u_1(t) - u_0(t) \rVert$（$t \in I$），并记 $c_0 := \lVert x_1 - x_0 \rVert + M \lvert t_1 - t_0 \rvert \ge 0$。
> - 若 $c_0 > 0$，直接由 **[[#^lem-1-10|Lemme 1.10]]（Gronwall 引理）** 于区间 $I$ 和基点 $t_0$ 得：
> $$
> \lVert u_1(t) - u_0(t) \rVert \le \big(\lVert x_1 - x_0 \rVert + M \lvert t_1 - t_0 \rvert\big) \mathrm{e}^{L \lvert t - t_0 \rvert}, \qquad \forall t \in I.
> $$
> - 若 $c_0 = 0$（即 $(t_1, x_1) = (t_0, x_0)$），对任意 $\varepsilon > 0$ 有 $\psi(t) \le \varepsilon + L \lvert \int_{t_0}^t \psi(s)\,ds \rvert$，故 $\psi(t) \le \varepsilon \mathrm{e}^{L \lvert t - t_0 \rvert}$，令 $\varepsilon \to 0^+$ 得 $\psi(t) \equiv 0$，不等式仍成立。
> 特别当 $t_1 = t_0$ 时，$M \lvert t_1 - t_0 \rvert = 0$，直接得到 $\lVert u_1(t) - u_0(t) \rVert \le \lVert x_1 - x_0 \rVert \mathrm{e}^{L \lvert t - t_0 \rvert}$。$\blacksquare$

> [!tip] 物理与混沌视野：指数项 $\mathrm{e}^{L \lvert t - t_0 \rvert}$ 的深刻含义
> 为什么上面这个估计只在**有限紧区间 $I$** 上能保持初值微小误差不被放大到不可控，而当 $t \to +\infty$ 时就可能失去一致约束力？
> - 因子 $\mathrm{e}^{L \lvert t - t_0 \rvert}$ 中的 $L$ 对应动力系统中的最大局部拉伸率（Lyapunov 指数上界）。在有限时间内（比如明天或后天的天气预报），初值误差 $\delta_0$ 只被放大为 $\delta_0 \mathrm{e}^{L T}$；但若时间 $T$ 很长，哪怕 $\delta_0 = 10^{-10}$，只要 $L > 0$，指数增长依然会让相近轨迹彻底分离——这就是混沌系统（如 Lorenz 吸引子）虽然完全**确定性**且**对初值连续依赖**，却在长期不可预测的数学根源！（另外：更精细的拓扑结论还可以证明，对于任意最大解在紧区间 $[a, b] \subset \,]t_-, t_+[$ 上定义，当 $(t_1, x_1) \to (t_0, x_0)$ 时，新解的最大存在区间也最终包含 $[a, b]$ 并在 $[a, b]$ 上一致收敛于 $u_0$，详见 [[EDO-05-自治系统流与二维相图几何分析\|EDO-05]] 中的“流 $\Phi_t(x)$ 的连续性与开定义域”。）

---

## §1.6 典型例题与习题全解 (`Exercices corrigés`)

> [!question]- 例题 2.1：无需显式求解，利用平衡解隔离与紧集围困证明非自治非线性方程的全局存在性
> **题目**：考虑 Cauchy 问题：
> $$
> \begin{cases}
> x'(t) = t x(t) - x(t)^3, \\
> x(0) = x_0,
> \end{cases}
> \qquad x_0 \in \mathbb{R}.
> $$
> （1）证明对于任意 $x_0 \in \mathbb{R}$，最大解 $u$ 的正半存在区间是 $[0, +\infty[$（即 $t_+ = +\infty$）；
> （2）问 $u$ 在负时间方向上是否一定满足 $t_- = -\infty$？（提示：当 $x_0 = 0$ 与 $x_0 \ne 0$ 分别讨论。）
>
> **解答**：
> 1. **局部存在唯一性与正向先验界**：
>    右端 $f(t, x) = tx - x^3 \in C^\infty(\mathbb{R}^2)$，故对任意 $x_0 \in \mathbb{R}$ 存在唯一最大解 $u : \,]t_-, t_+[\, \to \mathbb{R}$。注意因含 $-x^3$ 项，$f$ 不满足次线性增长条件，不能直接套用 [[#^th-1-9|Théorème 1.9]]。
>    用**紧集围困（[[#^cor-1-8|Corollaire 1.8]]）**：假定 $t_+ < +\infty$，用反证法！此时区间 $[0, t_+]$ 是紧区间。在 $t \in [0, t_+[$ 上构造辅助能量函数 $V(t) := \frac{1}{2} u(t)^2$，求导得：
>    $$
>    V'(t) = u(t) u'(t) = t u(t)^2 - u(t)^4 \le t u(t)^2 = 2 t V(t), \qquad \forall t \in [0, t_+[.
>    $$
>    （*注意：$u(t)^4 \ge 0$ 这一非线性消耗项帮了大忙——把最高次直接扔掉反而变大！*）
>    用积分因子法解微分不等式 $V'(t) - 2t V(t) \le 0$（乘以 $\mathrm{e}^{-t^2} > 0$）：
>    $$
>    \frac{d}{dt}\big(V(t)\mathrm{e}^{-t^2}\big) = \big(V'(t) - 2t V(t)\big)\mathrm{e}^{-t^2} \le 0 \implies V(t)\mathrm{e}^{-t^2} \le V(0) = \frac{1}{2} x_0^2.
>    $$
>    因此对一切 $t \in [0, t_+[$ 有先验界：
>    $$
>    \lvert u(t) \rvert \le \lvert x_0 \rvert \mathrm{e}^{t^2 / 2} \le \lvert x_0 \rvert \mathrm{e}^{t_+^2 / 2} =: R.
>    $$
>    这说明 $u([0, t_+[\,) \subset [-R, R] \subset \mathbb{R}$ 落在紧集内！由 [[#^cor-1-8|Corollaire 1.8]] 得 $t_+ = +\infty$，与假设 $t_+ < +\infty$ 矛盾！故一切最大解均为**右全局解**（$t_+ = +\infty$）。
> 2. **负时间方向讨论（$t_- > -\infty$ 的反例！）**：
>    - 若 $x_0 = 0$，则 $u \equiv 0$ 在全实轴 $\mathbb{R}$ 上有定义，$t_- = -\infty$。
>    - 若 $x_0 \ne 0$，这是一个 **Bernoulli 方程**！令 $z(t) := u(t)^{-2} > 0$（由唯一性，$x_0 \ne 0 \implies u(t)$ 永远不碰平衡解 $x \equiv 0$），则 $z' = -2 u^{-3} u' = -2 u^{-3}(tu - u^3) = -2t z + 2$。用一阶线性方程积分因子 $\mathrm{e}^{t^2}$ 求得：
>    $$
>    \big(z(t)\mathrm{e}^{t^2}\big)' = 2\mathrm{e}^{t^2} \implies u(t)^{-2} = \mathrm{e}^{-t^2}\left(x_0^{-2} + 2\int_0^t \mathrm{e}^{s^2}\,ds\right).
>    $$
>    当 $t < 0$ 向 $-\infty$ 移动时，$\int_0^t \mathrm{e}^{s^2}\,ds = -\int_t^0 \mathrm{e}^{s^2}\,ds \xrightarrow{t \to -\infty} -\infty$！因此存在唯一的有限负时刻 $t_- < 0$ 使 $x_0^{-2} = 2\int_{t_-}^0 \mathrm{e}^{s^2}\,ds$，此时 $\lim_{t \to t_-^+} \lvert u(t) \rvert = +\infty$！故当 $x_0 \ne 0$ 时必有 **$t_- > -\infty$**（只有右半全局，左半有限爆破！）。

> [!question]- 例题 2.2：分离变量法全分类求解与最大区间精准定界
> **题目**：完全求解 Cauchy 问题（对一切初始条件 $x_0 \in \mathbb{R}$ 进行分类，写出每个最大解的显式公式及精确最大存在区间 $]t_-, t_+[$）：
> $$
> \begin{cases}
> x'(t) = t\big(1 - x(t)^2\big), \\
> x(0) = x_0.
> \end{cases}
> $$
>
> **解答**：
> 右端 $f(t, x) = t(1 - x^2) \in C^\infty(\mathbb{R}^2)$，故对任意 $x_0 \in \mathbb{R}$ 存在唯一最大解 $u : \,]t_-, t_+[\, \to \mathbb{R}$。
> 1. **平衡解（$1 - x^2 = 0$）**：当 $x_0 = 1$ 或 $x_0 = -1$ 时，唯一最大解分别为常值函数 $u(t) \equiv 1$ 和 $u(t) \equiv -1$，最大存在区间均为 $]t_-, t_+[\, = \mathbb{R}$。
> 2. **一般非平衡情形（$x_0 \notin \{-1, 1\}$）**：由 Cauchy-Lipschitz 唯一性（粘合与非交性），$u(t)$ 永不穿过平衡线 $x = \pm 1$，因此分三个互斥区域：$\lvert x_0 \rvert < 1$、$x_0 > 1$、$x_0 < -1$。
>    由于 $1 - u(t)^2 \ne 0$，分离变量并部分分式分解：
>    $$
>    \frac{u'(t)}{1 - u(t)^2} = t \implies \frac{1}{2}\left(\frac{1}{1 - u(t)} + \frac{1}{1 + u(t)}\right) u'(t) = t.
>    $$
>    从 $0$ 到 $t$ 积分得：
>    $$
>    \ln \left\lvert \frac{1 + u(t)}{1 - u(t)} \right\rvert - \ln \left\lvert \frac{1 + x_0}{1 - x_0} \right\rvert = t^2 \implies \frac{1 + u(t)}{1 - u(t)} = \frac{1 + x_0}{1 - x_0} \mathrm{e}^{t^2}
>    $$
>    （注意因为 $u(t)$ 永不穿过 $\pm 1$，$\frac{1 + u(t)}{1 - u(t)}$ 在全存在区间内与 $\frac{1 + x_0}{1 - x_0}$ 同号，故直接去掉绝对值号！）。记常数 $k := \frac{1 + x_0}{1 - x_0}$，解出 $u(t)$：
>    $$
>    1 + u(t) = k\mathrm{e}^{t^2}\big(1 - u(t)\big) \implies u(t) = \frac{k\mathrm{e}^{t^2} - 1}{k\mathrm{e}^{t^2} + 1}.
>    $$
>    现在根据 $x_0$ 的区域精确确定**最大存在区间 $]t_-, t_+[$**（即使分母 $k\mathrm{e}^{t^2} + 1 > 0$ 或 $< 0$ 且含 $0$ 的最大开区间）：
>    - **情形 A：$\lvert x_0 \rvert < 1$**。此时 $k = \frac{1 + x_0}{1 - x_0} > 0$，分母 $k\mathrm{e}^{t^2} + 1 > 1 > 0$ 对所有 $t \in \mathbb{R}$ 成立！事实上，这也完全符合紧集围困[[#^cor-1-8|推论 1.8]]，因为轨道始终被夹在紧区间 $[-1, 1]$ 内！故 **$I_{\max} = \mathbb{R}$**（全局解，且 $t \to \pm \infty$ 时 $u(t) \to +1$）。
>    - **情形 B：$x_0 > 1$**。此时 $k = \frac{1 + x_0}{1 - x_0} < -1$，记 $-k = \frac{x_0 + 1}{x_0 - 1} > 1$。分母为零的条件是 $(-k)\mathrm{e}^{t^2} = 1 \iff \mathrm{e}^{t^2} = \frac{x_0 - 1}{x_0 + 1} < 1$，此方程无实数解（因 $\mathrm{e}^{t^2} \ge 1$）！所以对所有 $t \in \mathbb{R}$ 分母恒负，**$I_{\max} = \mathbb{R}$**！（并且 $t \to \pm \infty$ 时 $u(t) \to 1^+$。）
>    - **情形 C：$x_0 < -1$**。此时 $-1 < k = \frac{x_0 + 1}{1 - x_0} < 0$，即 $0 < -k = \frac{\lvert x_0 \rvert - 1}{\lvert x_0 \rvert + 1} < 1$。在 $t = 0$ 时 $k + 1 > 0$，而当 $\mathrm{e}^{t^2} = \frac{1}{-k} = \frac{\lvert x_0 \rvert + 1}{\lvert x_0 \rvert - 1} > 1$ 时，分母在有限正负对称时刻
>      $$
>      t_{\pm} = \pm \sqrt{\ln\!\left(\frac{\lvert x_0 \rvert + 1}{\lvert x_0 \rvert - 1}\right)}
>      $$
>      变为零！因此当 $x_0 < -1$ 时解在正负有限时间双侧爆破到 $-\infty$，最大存在区间为：
>      $$
>      I_{\max} = \left]-\sqrt{\ln\!\left(\frac{\lvert x_0 \rvert + 1}{\lvert x_0 \rvert - 1}\right)},\; +\sqrt{\ln\!\left(\frac{\lvert x_0 \rvert + 1}{\lvert x_0 \rvert - 1}\right)}\right[.
>      $$

> [!question]- 例题 2.3：Gronwall 不等式的延伸考法——近似解（$\varepsilon$-近似解）误差估计引理
> **题目**：设 $f : J \times \mathbb{R}^n \to \mathbb{R}^n$ 连续且关于第二变量**全局 $L$-Lipschitz**（常数 $L > 0$）。设 $u \in C^1(I, \mathbb{R}^n)$ 是 Cauchy 问题 $x' = f(t, x), x(t_0) = x_0$ 在区间 $I \subset J$（$t_0 \in I$）上的精确解；同时设 $v \in C^1(I, \mathbb{R}^n)$ 是满足初值误差 $\lVert v(t_0) - x_0 \rVert \le \delta$ 且在 $I$ 上几乎满足方程的“$\varepsilon$-近似解”：
> $$
> \lVert v'(t) - f(t, v(t)) \rVert \le \varepsilon, \qquad \forall t \in I.
> $$
> 证明对一切 $t \in I$ 都有精确误差上界：
> $$
> \lVert v(t) - u(t) \rVert \le \delta \mathrm{e}^{L \lvert t - t_0 \rvert} + \frac{\varepsilon}{L}\Big(\mathrm{e}^{L \lvert t - t_0 \rvert} - 1\Big).
> $$
>
> **解答**：
> 1. **写出近似积分方程**：记残差函数 $r(s) := v'(s) - f(s, v(s))$，由题设 $\lVert r(s) \rVert \le \varepsilon$ 对所有 $s \in I$ 成立。对 $v'(s) = f(s, v(s)) + r(s)$ 从 $t_0$ 到 $t$ 积分，并与精确解 $u$ 相减：
> $$
> v(t) - u(t) = \big(v(t_0) - x_0\big) + \int_{t_0}^t \big(f(s, v(s)) - f(s, u(s))\big)\,ds + \int_{t_0}^t r(s)\,ds.
> $$
> 2. **取范数并转化成纯常数 $c_0$ 的 Gronwall 形式（技巧！）**：
>    直接取范数得到：
>    $$
>    \lVert v(t) - u(t) \rVert \le \delta + \varepsilon \lvert t - t_0 \rvert + L \left\lvert \int_{t_0}^t \lVert v(s) - u(s) \rVert\,ds \right\rvert.
>    $$
>    **如何去掉 $\varepsilon \lvert t - t_0 \rvert$ 而凑出漂亮的 $\frac{\varepsilon}{L}(\mathrm{e}^{L\lvert t - t_0 \rvert} - 1)$？**
>    只需注意到 $\varepsilon \lvert t - t_0 \rvert = L \left\lvert \int_{t_0}^t \frac{\varepsilon}{L}\,ds \right\rvert$！于是定义辅助函数
>    $$
>    \psi(t) := \lVert v(t) - u(t) \rVert + \frac{\varepsilon}{L},
>    $$
>    将其代回上式两端加上 $\frac{\varepsilon}{L}$：
>    $$
>    \psi(t) \le \left(\delta + \frac{\varepsilon}{L}\right) + L \left\lvert \int_{t_0}^t \left(\lVert v(s) - u(s) \rVert + \frac{\varepsilon}{L}\right) ds \right\rvert = \left(\delta + \frac{\varepsilon}{L}\right) + L \left\lvert \int_{t_0}^t \psi(s)\,ds \right\rvert.
>    $$
> 3. **调用 [[#^lem-1-10|Lemme 1.10]]（Gronwall 引理）**：
>    立即得到 $\psi(t) \le \left(\delta + \frac{\varepsilon}{L}\right)\mathrm{e}^{L \lvert t - t_0 \rvert}$，即：
>    $$
>    \lVert v(t) - u(t) \rVert = \psi(t) - \frac{\varepsilon}{L} \le \delta \mathrm{e}^{L \lvert t - t_0 \rvert} + \frac{\varepsilon}{L}\Big(\mathrm{e}^{L \lvert t - t_0 \rvert} - 1\Big). \quad \blacksquare
>    $$
>    （注：当 $\varepsilon = 0$ 时，这就退化回 [[#^th-1-15|Théorème 1.15]] 中 $t_1 = t_0$ 的情形！）

---

## 本章核心知识小结与下章预告

1. **三张王牌带走本章**：
   - **粘合引理（连通性） $\to$ 最大解 $]t_-, t_+[$**：同源必不叉，最大定义域必开。
   - **紧集逃逸引理 $\to$ [[#^cor-1-8|Corollaire 1.8]]**：进不了一切紧集才会早夭；若先验界或能量函数能把轨道关进某个紧集 $K \subset \Omega$（不论是否满足次线性！），解必然活到边界 $\sup J$ / $\inf J$。
   - **Gronwall 不等式**：一根柱子撑起**次线性全局存在（[[#^th-1-9|Thm 1.9]]）**、**初值连续依赖（[[#^th-1-15|Thm 1.15]]）**、**$\varepsilon$-近似解收敛**三大证明！
2. **下一章预告**：有了“存在、唯一、全局、连续依赖”这把利剑，我们终于可以回到第 1 页 *Note* 中留下的 L1 承诺：研究一般变系数线性方程组 $y'(t) = A(t)y(t) + b(t)$！请继续阅读 [[EDO-03-非自治线性微分方程组与预解矩阵]]。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
