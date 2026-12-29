---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[数学分析（多元）]]"
order: 1401
chapter: "考前补充"
topics:
  - "[[Functional Analysis]]"
  - "[[Fourier Series]]"
  - "[[Multivariable Calculus]]"
status: learning
created: 2026-12-29
updated: 2026-12-29
last_reviewed:
---

# 数学分析考前补充：算子范数、等度连续、Fejér 定理与条件极值

> [!info] 本篇定位
> - **系列导航**：[[13-01-n维空间中的曲面与定向|← 13-01：n 维空间中的曲面与定向]] ｜ **考前补充（本文）**
> - **课程页**：[[数学分析（多元）]]
> - **前置**：[[10-02-三角傅里叶级数与逐点收敛#^th-10-28|10-02 Th 10.28]]、[[11-03-多元函数极值与曲面切平面#^th-11-3-22|11-03 Th 11.3.22]]、[[11-04-隐函数定理-二元与多元及证明#^th-11-4-3|11-04 Th 11.4.3]]、[[11-05-局部逆映射定理与微分同胚#^ex-11-4-4|11-05 Exemple 11.4.4]]

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 写出 Arzelà–Ascoli 定理的前提和结论。 → [[#2.2 Arzelà–Ascoli 定理]]
> 2. 写出 Fejér 定理的前提和两条收敛结论。 → [[#3.2 Fejér 定理]]
> 3. 写出 Lagrange 乘子定理的前提和结论。 → [[#4.2 Lagrange 乘子定理]]

---

先看三个可以立刻算出来、结果却容易出人意料的具体对象。

> [!note] 📘 三个开篇问题
> - **矩阵能把单位圆拉到多远**：取下三角矩阵 $A = \begin{pmatrix}3 & 0 \\ 4 & 5\end{pmatrix}$，特征值可直接读出为 $3$ 和 $5$。把单位向量 $v_1 = \frac{1}{\sqrt{2}}(1, 1)^T$ 送进去，得 $Av_1 = \frac{1}{\sqrt{2}}(3, 9)^T$，长度为 $3\sqrt{5} \approx 6.71$，明显超出了最大特征值 $5$。
> - **有界连续函数列为什么抽不出一致收敛子列**：在 $[0, 1]$ 上取 $f_n(x) = x^n$。每个函数都连续，且全部落在 $[0, 1]$ 里一致有界；但对任意子列，它在 $[0, 1[$ 上逐点趋于 $0$、在 $x = 1$ 处恒为 $1$，极限函数不连续，所以任何子列都不能一致收敛。
> - **约束极值方程组为什么会漏掉最小点**：在曲线 $S = \{(x, y) \in \mathbb{R}^2 : y^2 = x^3(1 - x)\}$ 上求 $f(x, y) = x$ 的最小值。容易看出 $0 \le x \le 1$，最小点显然是原点 $(0, 0)$；但若按「目标函数梯度与约束曲线法向量共线」列方程 $(1, 0) = \lambda\bigl(x^2(4x - 3),\, 2y\bigr)$，第一式迫使 $x \ne 0$，只能解出最大点 $(1, 0)$，最小点 $(0, 0)$ 根本不在解集里。

这三个现象各自对应一类经典分析问题：线性映射最多把单位长度放大多少倍、函数集合还要补什么条件才能保证抽出一致收敛子列（即第 2 节的相对紧）、等式约束下怎样列出全部极值候选点并做二阶判别。加上傅里叶级数部分和可能振荡或发散时，如何对前 $n$ 个部分和取平均使之稳定下来，合起来就是下面四节的内容。

---

## 1 算子范数

这一节回答两个问题：怎样定量衡量一个线性映射最多把单位向量放大多少倍，以及这一放大倍数何时有限、何时能取到、具体怎么算。

### 1.1 算子范数的定义、四种写法与矩阵公式

全篇记标量域 $\mathbb{K} = \mathbb{R}$ 或 $\mathbb{C}$。设 $(E, \lVert\cdot\rVert_E)$ 与 $(F, \lVert\cdot\rVert_F)$ 是 $\mathbb{K}$ 上的赋范向量空间，在不致混淆时两边范数都简记为 $\lVert\cdot\rVert$。对线性映射 $T : E \to F$，我们把它在单位球上放大倍数的上确界称为算子范数（与 [[11-01-多元函数的微分与基本性质#1.2 Landau 记号、滤子基与算子范数|11-01 §1.2]] 中的 $\lVert L\rVert_{\mathrm{op}}$ 是同一个量）。

> [!note] 📘 定义（有界线性映射与算子范数，*opérateur linéaire borné / norme d'opérateur*）
> 设 $E, F$ 为 $\mathbb{K}$ 上的赋范空间，$T : E \to F$ 为线性映射。若存在常数 $C \ge 0$，使对一切 $x \in E$ 都有
>
> $$
> \lVert Tx\rVert \le C\lVert x\rVert,
> $$
>
> 则称 $T$ 为**有界线性映射**（或**有界线性算子**），并定义 $T$ 的**算子范数**为
>
> $$
> \lVert T\rVert := \sup_{\lVert x\rVert \le 1} \lVert Tx\rVert.
> $$
>
> 所有从 $E$ 到 $F$ 的有界线性映射组成的集合记作 $\mathcal{L}(E, F)$；若 $T$ 无界，约定 $\lVert T\rVert = +\infty$。

^def-op-norm

注意「有界线性映射」里的**有界**指的是**把单位球映成有界集**，绝不是说值域 $T(E)$ 本身有界。只要 $T \ne 0$，任取 $x_0 \in E$ 使 $Tx_0 \ne 0$，则 $\lVert T(tx_0)\rVert = \lvert t\rvert\lVert Tx_0\rVert \xrightarrow{\lvert t\rvert \to \infty} +\infty$，任何非零线性映射的值域都必然无界。

算算子范数时，有四种等价写法可以按题目方便随时切换。

> [!info] 📐 命题（算子范数的四种等价写法与基本不等式）
> 设 $E, F$ 为赋范空间，$T : E \to F$ 线性。
>
> **1. 四种等价写法**：当 $E \ne \{0\}$ 时，
>
> $$
> \lVert T\rVert = \sup_{x \ne 0}\frac{\lVert Tx\rVert}{\lVert x\rVert} = \sup_{\lVert x\rVert = 1}\lVert Tx\rVert = \sup_{\lVert x\rVert \le 1}\lVert Tx\rVert = \inf\bigl\{C \ge 0 : \forall x \in E,\ \lVert Tx\rVert \le C\lVert x\rVert\bigr\}.
> $$
>
> 当 $T$ 有界时，最后一个下确界可取到，即它就是满足 $\lVert Tx\rVert \le C\lVert x\rVert$ 的最小非负常数（$\min$）；当 $E = \{0\}$ 时，后两种写法仍成立且给出 $\lVert T\rVert = 0$。
>
> **2. 基本放缩**：若 $T$ 有界，则对一切 $x \in E$ 有 $\lVert Tx\rVert \le \lVert T\rVert\lVert x\rVert$。
>
> **3. 复合次乘性**：若 $T \in \mathcal{L}(E, F)$、$S \in \mathcal{L}(F, G)$，则 $S \circ T \in \mathcal{L}(E, G)$，且 $\lVert ST\rVert \le \lVert S\rVert\lVert T\rVert$。

^prop-op-norm-forms

**证明**：设 $E \ne \{0\}$，依次记等式右端四个量为 $M_1, M_2, M_3, M_4$（允许取 $+\infty$；若满足条件的 $C$ 不存在，约定 $\inf \varnothing = +\infty$）。

先证 $M_1 = M_2 = M_3$：

- 对任意 $x \ne 0$，令 $u := x/\lVert x\rVert$，由齐次性 $\lVert Tx\rVert/\lVert x\rVert = \lVert Tu\rVert$，得 $M_1 = M_2$；
- 由 $\{x : \lVert x\rVert = 1\} \subset \{x : \lVert x\rVert \le 1\}$，得 $M_2 \le M_3$；
- 对 $0 < \lVert x\rVert \le 1$ 有 $\lVert Tx\rVert \le \lVert Tx\rVert/\lVert x\rVert \le M_1$（$x = 0$ 平凡），得 $M_3 \le M_1$。

三式合并即得

$$
M_1 = M_2 = M_3.
$$

再证 $M_1 = M_4$。对任意使 $\lVert Tx\rVert \le C\lVert x\rVert$ 恒成立的 $C \ge 0$，对非零 $x$ 除以 $\lVert x\rVert$ 得 $M_1 \le C$，故 $M_1 \le M_4$。

若 $M_1 < +\infty$，则 $\lVert Tx\rVert \le M_1\lVert x\rVert$ 对一切 $x \in E$ 成立，说明 $C = M_1$ 属于 $M_4$ 的可行常数集合，故下确界在 $C = M_1$ 处取到，即 $M_4 = M_1$ 且基本放缩不等式 $\lVert Tx\rVert \le \lVert T\rVert\lVert x\rVert$ 成立。若 $M_1 = +\infty$，由 $M_1 \le M_4$ 亦有 $M_4 = +\infty = M_1$。

最后对任意 $x \in E$ 连用两次基本不等式：

$$
\lVert STx\rVert \le \lVert S\rVert\lVert Tx\rVert \le \lVert S\rVert\lVert T\rVert\lVert x\rVert,
$$

由最小常数刻画即得 $\lVert ST\rVert \le \lVert S\rVert\lVert T\rVert$。$\blacksquare$

次乘不等式可以严格小于：取 $S = T = \begin{pmatrix}0 & 1 \\ 0 & 0\end{pmatrix}$，在欧氏范数下 $\lVert S\rVert = \lVert T\rVert = 1$，但 $ST = 0$，故 $\lVert ST\rVert = 0 < 1$。此外，由 $\lVert T\rVert = 0 \implies Tx \equiv 0$、齐次性及 $\lVert(T + S)x\rVert \le (\lVert T\rVert + \lVert S\rVert)\lVert x\rVert$，算子范数是 $\mathcal{L}(E, F)$ 上的范数。

当 $E = \mathbb{R}^n$、$F = \mathbb{R}^m$ 且定义域和值域配**同一个** $p$-范数时，实矩阵 $A = (a_{ij}) \in M_{m\times n}(\mathbb{R})$ 的诱导算子范数记作 $\lVert A\rVert_1, \lVert A\rVert_2, \lVert A\rVert_\infty$（后文函数一致范数也沿用 [[10-02-三角傅里叶级数与逐点收敛#1.1 形式三角级数、三角多项式与收敛方式|10-02 §1.1]] 记作 $\lVert f\rVert_\infty$，看对象是矩阵还是函数即可分清）。这三个矩阵范数都有闭式公式。

> [!info] 📐 命题（实矩阵的 $1$-范数、$\infty$-范数与 $2$-范数公式）
> 设 $A = (a_{ij}) \in M_{m\times n}(\mathbb{R})$，定义域 $\mathbb{R}^n$ 与值域 $\mathbb{R}^m$ 均配同一 $p$-范数。则：
>
> - **列和范数**：$\lVert A\rVert_1 = \max_{1 \le j \le n}\sum_{i=1}^m \lvert a_{ij}\rvert$（各列绝对值和的最大值）；
> - **行和范数**：$\lVert A\rVert_\infty = \max_{1 \le i \le m}\sum_{j=1}^n \lvert a_{ij}\rvert$（各行绝对值和的最大值）；
> - **谱范数（$2$-范数）**：$\lVert A\rVert_2 = \sqrt{\lambda_{\max}(A^T A)}$，其中 $\lambda_{\max}(A^T A)$ 为实对称半正定矩阵 $A^T A$ 的最大特征值。

^prop-matrix-norms

三种范数的证明都走同一套两步法：先放缩证上界，再构造具体的取等向量。

> [!note]- 折叠证明：实矩阵三种诱导范数公式
> **1. 证 $1$-范数**：记 $C_1 := \max_{1 \le j \le n}\sum_{i=1}^m \lvert a_{ij}\rvert$。对任意 $x = (x_1, \dots, x_n)^T \in \mathbb{R}^n$，
>
> $$
> \lVert Ax\rVert_1 = \sum_{i=1}^m \left\lvert\sum_{j=1}^n a_{ij}x_j\right\rvert \le \sum_{j=1}^n \lvert x_j\rvert\left(\sum_{i=1}^m \lvert a_{ij}\rvert\right) \le C_1\sum_{j=1}^n \lvert x_j\rvert = C_1\lVert x\rVert_1,
> $$
>
> 故 $\lVert A\rVert_1 \le C_1$。
>
> 取达到最大列和的列号 $j_0$，令 $x := e_{j_0}$（$\lVert e_{j_0}\rVert_1 = 1$），则 $\lVert Ae_{j_0}\rVert_1 = \sum_{i=1}^m \lvert a_{i j_0}\rvert = C_1$，故 $\lVert A\rVert_1 = C_1$。
>
> **2. 证 $\infty$-范数**：记 $C_\infty := \max_{1 \le i \le m}\sum_{j=1}^n \lvert a_{ij}\rvert$。对任意 $x \in \mathbb{R}^n$ 与每个 $i$，
>
> $$
> \lvert (Ax)_i\rvert = \left\lvert\sum_{j=1}^n a_{ij}x_j\right\rvert \le \left(\sum_{j=1}^n \lvert a_{ij}\rvert\right)\lVert x\rVert_\infty \le C_\infty\lVert x\rVert_\infty,
> $$
>
> 对 $i$ 取最大值即得 $\lVert Ax\rVert_\infty \le C_\infty\lVert x\rVert_\infty$，故 $\lVert A\rVert_\infty \le C_\infty$。
>
> 取达到最大行和的行号 $i_0$，构造取等向量 $x \in \mathbb{R}^n$：
>
> $$
> x_j := \begin{cases} 1, & a_{i_0 j} \ge 0, \\ -1, & a_{i_0 j} < 0, \end{cases} \qquad (1 \le j \le n).
> $$
>
> 它满足 $\lVert x\rVert_\infty = 1$，且 $\lvert (Ax)_{i_0}\rvert = \sum_{j=1}^n \lvert a_{i_0 j}\rvert = C_\infty$，从而 $\lVert A\rVert_\infty = C_\infty$。
>
> **3. 证 $2$-范数**：对一切 $x \in \mathbb{R}^n$ 有 $\lVert Ax\rVert_2^2 = (Ax)^T(Ax) = x^T(A^T A)x \ge 0$，故 $A^T A$ 是 $n \times n$ 实对称半正定矩阵，特征值满足 $0 \le \lambda_1 \le \dots \le \lambda_n = \lambda_{\max}(A^T A)$。由实对称矩阵谱定理，存在正交矩阵 $Q$ 使 $Q^T(A^T A)Q = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$。令 $x = Qy$，则 $\lVert y\rVert_2 = \lVert x\rVert_2$ 且
>
> $$
> \lVert Ax\rVert_2^2 = y^T\operatorname{diag}(\lambda_1, \dots, \lambda_n)y = \sum_{j=1}^n \lambda_j y_j^2 \le \lambda_{\max}(A^T A)\sum_{j=1}^n y_j^2 = \lambda_{\max}(A^T A)\lVert x\rVert_2^2,
> $$
>
> 故 $\lVert A\rVert_2 \le \sqrt{\lambda_{\max}(A^T A)}$。
>
> 取 $A^T A$ 对应于 $\lambda_{\max}(A^T A)$ 的单位特征向量
>
> $$
> v_1 := Q e_n \qquad (\lVert v_1\rVert_2 = 1),
> $$
>
> 代入得 $\lVert Av_1\rVert_2^2 = \lambda_{\max}(A^T A)$，等号取到，故 $\lVert A\rVert_2 = \sqrt{\lambda_{\max}(A^T A)}$。$\blacksquare$

### 1.2 有界等价于连续

算子范数有限（即有界）是一个纯粹的代数不等式条件，连续性则是一个拓扑性质；但对线性映射而言，这两个概念完全等价，而且只要在原点一个点连续，就足以推出全局一致连续。

> [!tip] 💡 直白讲：线性映射的增量只看差向量，原点小球的放缩倍数就是全局的放大倍数
> 设 $E, F$ 是赋范空间，$T : E \to F$ 是**线性**映射。因为 $Tx - Ty = T(x - y)$，函数在任意点 $y$ 附近的增量和在原点 $0$ 附近一模一样。
>
> 只要 $T$ 在 $0$ 处连续，半径为 $\delta$ 的小球就被压进半径为 $1$ 的球里；把任意非零向量缩到这个小球表面，再按线性把倍数乘回来，就得到全局估计 $\lVert Tx\rVert \le \frac{1}{\delta}\lVert x\rVert$，它立刻变成全局 Lipschitz 映射，从而处处连续。

> [!info] 📐 定理（线性算子有界等价于连续，*continuité et caractère borné d'une application linéaire*）
> 设 $E, F$ 为 $\mathbb{K}$ 上的赋范空间，$T : E \to F$ 为线性映射。以下四条互相等价：
>
> - $T$ 在 $E$ 上处处连续；
> - $T$ 在原点 $0 \in E$ 处连续；
> - $T$ 是有界线性映射（即存在 $C \ge 0$ 使对一切 $x \in E$ 有 $\lVert Tx\rVert \le C\lVert x\rVert$）；
> - $T$ 在 $E$ 上全局 Lipschitz 连续（从而一致连续）。

^th-bounded-continuous

> [!question] 🧭 入手
> - **最自然的想法**：把四条串成单向闭环——处处连续 $\Rightarrow$ $0$ 处连续 $\Rightarrow$ 有界 $\Rightarrow$ 全局 Lipschitz $\Rightarrow$ 处处连续；核心在于靠线性缩放，把原点附近小球上的局部控制放大为全空间的线性界。
> - **为什么会这么想**：线性映射满足 $T(\alpha x) = \alpha T(x)$，它没有「局部弯曲」或「远处变陡」的可能，在原点附近一个任意小的闭球上被控住，整个空间的增长率就随之定死。
> - **为什么不选别的路**：单凭平移 $T(x_0 + h) - T(x_0) = T(h)$ 也能直接从「$0$ 处连续」跳到「处处连续」，不过绕道「有界」可以顺手拿到定量的算子范数 $\lVert T\rVert$，后面的估计与 Fréchet 微分都离不开这个常数。

按下面三步试着自己推导核心环节「$0$ 处连续 $\Rightarrow$ 有界 $\Rightarrow$ Lipschitz」，再展开完整证明核对开闭球的细节：

1. 由 $T$ 在 $0$ 处连续，对 $\varepsilon = 1$ 取 $\delta_0 > 0$，令 $\delta := \delta_0/2$ 保证闭球 $\lVert y\rVert \le \delta$ 严格落在开球内。
2. 对任意非零 $x \in E$，把缩放向量 $y := \frac{\delta}{\lVert x\rVert}x$ 代入 $\lVert Ty\rVert < 1$，提出标量即得 $\lVert Tx\rVert \le \frac{1}{\delta}\lVert x\rVert$。
3. 由线性性改写 $\lVert Tx - Ty\rVert = \lVert T(x - y)\rVert \le C\lVert x - y\rVert$，完成闭环。

> [!note]- 折叠证明：有界等价于连续
> **处处连续 $\Rightarrow$ $0$ 处连续**：特化到点 $0 \in E$ 即得。
>
> **$0$ 处连续 $\Rightarrow$ 有界**：因 $T$ 线性，有 $T(0) = 0$。由 $T$ 在 $0$ 处连续，取 $\varepsilon = 1$，存在 $\delta_0 > 0$ 使对一切满足 $\lVert y\rVert < \delta_0$ 的 $y \in E$ 有 $\lVert Ty\rVert = \lVert Ty - T(0)\rVert < 1$。
>
> 令 $\delta := \frac{\delta_0}{2} > 0$，则一切满足 $\lVert y\rVert \le \delta$ 的向量都严格落在开球 $\lVert y\rVert < \delta_0$ 内，因而满足 $\lVert Ty\rVert < 1$。对任意非零向量 $x \in E$，取缩放向量
>
> $$
> y := \frac{\delta}{\lVert x\rVert}\,x,
> $$
>
> 它满足 $\lVert y\rVert = \delta$，故 $\lVert Ty\rVert < 1$。利用齐次性提出正标量 $\frac{\delta}{\lVert x\rVert}$：
>
> $$
> \frac{\delta}{\lVert x\rVert}\lVert Tx\rVert = \left\lVert T\!\left(\frac{\delta}{\lVert x\rVert}x\right)\right\rVert = \lVert Ty\rVert < 1 \implies \lVert Tx\rVert < \frac{1}{\delta}\lVert x\rVert.
> $$
>
> 补上 $x = 0$ 的情形（两端均为 $0$），即对一切 $x \in E$ 有 $\lVert Tx\rVert \le \frac{1}{\delta}\lVert x\rVert$，所以 $T$ 有界，且 $\lVert T\rVert \le \frac{1}{\delta}$。
>
> **有界 $\Rightarrow$ 全局 Lipschitz**：设对一切 $z \in E$ 有 $\lVert Tz\rVert \le C\lVert z\rVert$。对任意 $x, y \in E$，令 $z = x - y$ 并用线性性，得
>
> $$
> \lVert Tx - Ty\rVert = \lVert T(x - y)\rVert \le C\lVert x - y\rVert,
> $$
>
> 即 $T$ 是全局 $C$-Lipschitz 映射（因而一致连续）。
>
> **全局 Lipschitz $\Rightarrow$ 处处连续**：Lipschitz 映射自动在每一点连续，闭环完成。$\blacksquare$

回看 [[11-02-高阶Frechet微分与多元Taylor公式#^def-11-3-12|11-02 Déf 11.3.12]] 定义赋范空间上的 Fréchet 微分时，定义特意要求线性映射 $L$ **连续**（$L \in \mathcal{L}(E, F)$）：在有限维空间 $\mathbb{R}^m \to \mathbb{R}^n$ 中（[[11-01-多元函数的微分与基本性质#^prop-1-2|11-01 Prop 1.2]]），线性映射自动有界从而自动连续；可一旦进入无穷维赋范空间，线性映射可以不连续（下文求导算子就是例子），连续性不再自动成立。

> [!tip] 证明里容易走错的地方
> - **开球缩放到球面时漏掉半径减半**：从 $0$ 处连续拿到的是开球条件 $\lVert y\rVert < \delta_0 \implies \lVert Ty\rVert < 1$。直接把 $x$ 缩成长度 $\delta_0$ 会落在球面上，无法代入前提；令 $\delta = \delta_0/2$ 就能严格落回开球内部。

> [!summary] 🔁 总结
> - **核心手法**：利用线性缩放把原点附近的小球估计放大到整个空间，打通「连续 $\Longleftrightarrow$ 有界 $\Longleftrightarrow$ Lipschitz」。
> - **什么时候想到它**：要证一个线性算子连续时，直接去证 $\lVert Tx\rVert \le C\lVert x\rVert$；要证它不连续时，只需找一列单位向量（或非零向量列）使 $\lVert Tx_n\rVert/\lVert x_n\rVert \to +\infty$。
> - **后面在哪再用**：紧接着用于六类算子范数计算；在泛函分析与偏微分方程中，有界性是讨论算子空间 $\mathcal{L}(E, F)$ 范数与 Banach 空间上微分的起点。

### 1.3 算子范数的六类常见题型

算一个算子的范数，标准动作永远分两步：**先证上界** $\lVert Tx\rVert \le C\lVert x\rVert$ 得 $\lVert T\rVert \le C$；**再证下界**——找一个非零向量取到等号，或取不到时造一列 $x_n$ 让 $\lVert Tx_n\rVert/\lVert x_n\rVert \to C$。两步缺任何一步都不算完。下面按六种典型题型逐一演练。

第一题练具体矩阵的三种诱导范数，顺带回头解开开篇第一个问题，辨清 $2$-范数与最大特征值、Frobenius 范数的区别。

> [!example] 📝 例题 1（矩阵的 $1, \infty, 2$ 范数与特征值对照）
> 对矩阵 $A = \begin{pmatrix}3 & 0 \\ 4 & 5\end{pmatrix}$，分别计算 $\lVert A\rVert_1$、$\lVert A\rVert_\infty$ 与 $\lVert A\rVert_2$，各自给出一个取到范数的非零向量，并将 $\lVert A\rVert_2$ 与 $A$ 的最大特征值及 Frobenius 范数 $\lVert A\rVert_F = \sqrt{\sum_{i,j} a_{ij}^2}$ 作对比。

^ex-op-matrix

> [!success]- 提示与答案
> **答案速览**：$\lVert A\rVert_1 = 7$（$e_1 = (1, 0)^T$ 取到），$\lVert A\rVert_\infty = 9$（$(1, 1)^T$ 取到），$\lVert A\rVert_2 = 3\sqrt{5} \approx 6.708$（$v_1 = \frac{1}{\sqrt{2}}(1, 1)^T$ 取到）。对照：$A$ 的最大特征值为 $5 < \lVert A\rVert_2$，Frobenius 范数为 $\sqrt{50} \approx 7.071 > \lVert A\rVert_2$。
>
> 直接应用 [[#^prop-matrix-norms|实矩阵范数公式]]：
>
> **1. $1$-范数（最大列绝对值和）**：两列绝对值和分别为 $\lvert 3\rvert + \lvert 4\rvert = 7$ 与 $\lvert 0\rvert + \lvert 5\rvert = 5$，故 $\lVert A\rVert_1 = 7$。取第一列对应的标准基向量 $e_1 = (1, 0)^T$，$\lVert e_1\rVert_1 = 1$ 且 $Ae_1 = (3, 4)^T$，$\lVert Ae_1\rVert_1 = 7$。
>
> **2. $\infty$-范数（最大行绝对值和）**：两行绝对值和分别为 $\lvert 3\rvert + \lvert 0\rvert = 3$ 与 $\lvert 4\rvert + \lvert 5\rvert = 9$，故 $\lVert A\rVert_\infty = 9$。第二行元素全正，取 $x = (1, 1)^T$，$\lVert x\rVert_\infty = 1$ 且 $Ax = (3, 9)^T$，$\lVert Ax\rVert_\infty = 9$。
>
> **3. $2$-范数（$\sqrt{\lambda_{\max}(A^T A)}$）**：先算对称矩阵
>
> $$
> A^T A = \begin{pmatrix}3 & 4 \\ 0 & 5\end{pmatrix}\begin{pmatrix}3 & 0 \\ 4 & 5\end{pmatrix} = \begin{pmatrix}25 & 20 \\ 20 & 25\end{pmatrix}.
> $$
>
> 其特征多项式为 $(\lambda - 25)^2 - 400 = (\lambda - 45)(\lambda - 5)$，特征值为 $45$ 与 $5$，于是 $\lVert A\rVert_2 = \sqrt{45} = 3\sqrt{5} \approx 6.708$。解 $(A^T A - 45I)v = 0$ 得单位特征向量 $v_1 = \frac{1}{\sqrt{2}}(1, 1)^T$，验算 $Av_1 = \frac{1}{\sqrt{2}}(3, 9)^T$，长度为 $\sqrt{\frac{9 + 81}{2}} = 3\sqrt{5}$。几何上，单位圆被 $A$ 映成长半轴为 $3\sqrt{5}$ 的椭圆（见下图）：
>
> ![[analyse-op-norm-ellipse.svg|760]]
>
> **4. 两个对照**：
>
> - **与最大特征值对照**：$A$ 是下三角矩阵，特征值为 $3$ 和 $5$，最大特征值模长 $5$ 严格小于 $\lVert A\rVert_2 = 3\sqrt{5}$。对一般方阵只保证 $\max_i \lvert\lambda_i\rvert \le \lVert A\rVert_2$；实对称矩阵因 $A^T A = A^2$（复情形更一般地，满足 $A^* A = A A^*$ 的正规矩阵）**一定满足** $\lVert A\rVert_2 = \max_i\lvert\lambda_i\rvert$，不能把这一等式直接套到非对称矩阵上。
> - **与 Frobenius 范数对照**：一般地，$\lVert A\rVert_F^2 = \sum_{i,j} a_{ij}^2 = \operatorname{tr}(A^T A)$ 恒等于 $A^T A$ 全体非负特征值之和。本题中 $\lVert A\rVert_F = \sqrt{3^2 + 0^2 + 4^2 + 5^2} = \sqrt{50} = \sqrt{45 + 5} \approx 7.071$，且对任意矩阵总有 $\lVert A\rVert_2 = \sqrt{\lambda_{\max}(A^T A)} \le \lVert A\rVert_F$。

第二题练线性泛函（取值在 $\mathbb{K}$ 中的线性映射），同时看清定义域换一种范数时，同一个泛函的算子范数会跟着改变。

> [!example] 📝 例题 2（内积泛函与换范数对比）
> 1. 设 $H$ 为 $\mathbb{K}$ 上的预 Hilbert 空间（内积 $\langle x, a\rangle$ 沿用 [[10-01-内积空间中的傅里叶系数与完备正交系#1.1 内积约定、预 Hilbert 空间与内积连续性|10-01 §1.1]] 约定，对第一变元线性），固定 $a \in H$，定义 $\varphi_a(x) := \langle x, a\rangle$。求 $\lVert\varphi_a\rVert$。
> 2. 在 $\mathbb{R}^3$ 上定义线性泛函 $\varphi(x_1, x_2, x_3) := x_1 + 2x_2 - 2x_3$。分别求 $\mathbb{R}^3$ 配 $2$-范数、$1$-范数、$\infty$-范数时的算子范数 $\lVert\varphi\rVert$。

^ex-op-inner

> [!success]- 提示与答案
> **答案速览**：$\lVert\varphi_a\rVert = \lVert a\rVert$；$\mathbb{R}^3$ 上 $\varphi$ 在 $2$-范数、$1$-范数、$\infty$-范数下的算子范数依次为 **$3$、$2$、$5$**。
>
> **第 1 问**：由 Cauchy–Schwarz 不等式，对一切 $x \in H$ 有 $\lvert\varphi_a(x)\rvert = \lvert\langle x, a\rangle\rvert \le \lVert a\rVert\lVert x\rVert$，故 $\lVert\varphi_a\rVert \le \lVert a\rVert$。若 $a = 0$，则 $\varphi_0 \equiv 0$，$\lVert\varphi_0\rVert = 0 = \lVert a\rVert$；若 $a \ne 0$，取单位向量 $u = a/\lVert a\rVert$，得 $\lvert\varphi_a(u)\rvert = \langle a, a\rangle/\lVert a\rVert = \lVert a\rVert$，故 $\lVert\varphi_a\rVert = \lVert a\rVert$。
>
> **第 2 问**：把 $\varphi(x)$ 写成向量 $a = (1, 2, -2)^T$ 与 $x$ 的点积，按所配范数逐一做「上界 + 取等向量」：
>
> - **配 $2$-范数**：直接套第 1 问得 $\lVert\varphi\rVert = \lVert a\rVert_2 = \sqrt{1^2 + 2^2 + (-2)^2} = 3$，在单位向量 $\frac{1}{3}(1, 2, -2)^T$ 处取到。
> - **配 $1$-范数**：$\lvert\varphi(x)\rvert \le \lvert x_1\rvert + 2\lvert x_2\rvert + 2\lvert x_3\rvert \le 2(\lvert x_1\rvert + \lvert x_2\rvert + \lvert x_3\rvert) = 2\lVert x\rVert_1$，故 $\lVert\varphi\rVert \le 2$；取 $e_2 = (0, 1, 0)^T$（$\lVert e_2\rVert_1 = 1$），$\lvert\varphi(e_2)\rvert = 2$，故 $\lVert\varphi\rVert = 2$。
> - **配 $\infty$-范数**：$\lvert\varphi(x)\rvert \le (1 + 2 + 2)\lVert x\rVert_\infty = 5\lVert x\rVert_\infty$，故 $\lVert\varphi\rVert \le 5$；取 $x = (1, 1, -1)^T$（$\lVert x\rVert_\infty = 1$），$\varphi(x) = 5$，故 $\lVert\varphi\rVert = 5$。
>
> 同一个线性泛函，定义域范数换了，算子范数也随之改变。一般地，定义域 $\mathbb{R}^n$ 配 $p$-范数时，泛函 $x \mapsto a^T x$ 的算子范数恰为系数向量 $a$ 的 $q$-范数 $\lVert a\rVert_q$（其中 $\frac{1}{p} + \frac{1}{q} = 1$，$p = 1$ 对应 $q = \infty$）；对照本题 $a = (1, 2, -2)^T$，恰有 $\lVert a\rVert_2 = 3$、$\lVert a\rVert_\infty = 2$、$\lVert a\rVert_1 = 5$。

进入无穷维函数空间 $C([0, 1], \mathbb{R})$（配一致范数 $\lVert f\rVert_\infty := \max_{t\in[0, 1]} \lvert f(t)\rvert$），想取等号的「理想函数」往往不连续、不在空间里，这时下界可以改用**逼近列**来证。

> [!example] 📝 例题 3（带权积分泛函：连续逼近列求范数）
> 在 $E = \bigl(C([0, 1], \mathbb{R}), \lVert\cdot\rVert_\infty\bigr)$ 上，设 $w \in C([0, 1], \mathbb{R})$ 给定，定义线性泛函
>
> $$
> \varphi(f) := \int_0^1 w(t)f(t)\,dt.
> $$
>
> 证明 $\lVert\varphi\rVert = \int_0^1 \lvert w(t)\rvert\,dt$。

^ex-op-weight

> [!success]- 提示与答案
> **答案速览**：$\lVert\varphi\rVert = \int_0^1 \lvert w(t)\rvert\,dt$。上界直接提 $\lVert f\rVert_\infty$，下界用连续逼近列 $f_n(t) = \frac{w(t)}{\lvert w(t)\rvert + 1/n}$。
>
> **第 1 步（上界）**：对任意 $f \in E$，
>
> $$
> \lvert\varphi(f)\rvert \le \int_0^1 \lvert w(t)\rvert\lvert f(t)\rvert\,dt \le \left(\int_0^1 \lvert w(t)\rvert\,dt\right)\lVert f\rVert_\infty,
> $$
>
> 故 $\lVert\varphi\rVert \le \int_0^1 \lvert w(t)\rvert\,dt$。
>
> **第 2 步（下界逼近列）**：若 $w \equiv 0$，则 $\varphi \equiv 0$，两边均为 $0$。下设 $w \not\equiv 0$。想让 $w(t)f(t) = \lvert w(t)\rvert$，理想选择是 $f(t) = \operatorname{sgn}(w(t))$，但它可能在 $w$ 的零点处不连续。为消除零点分母的奇性，对每个正整数 $n \ge 1$ 构造
>
> $$
> f_n(t) := \frac{w(t)}{\lvert w(t)\rvert + 1/n} \qquad (t \in [0, 1]).
> $$
>
> 分母恒大于等于 $1/n > 0$，故 $f_n \in C([0, 1], \mathbb{R})$，且对一切 $t \in [0, 1]$ 有 $\lvert f_n(t)\rvert = \frac{\lvert w(t)\rvert}{\lvert w(t)\rvert + 1/n} < 1$，从而 $\lVert f_n\rVert_\infty \le 1$。计算 $\varphi(f_n)$ 与目标上界之差：
>
> $$
> \int_0^1 \lvert w(t)\rvert\,dt - \varphi(f_n) = \int_0^1 \left(\lvert w(t)\rvert - \frac{w(t)^2}{\lvert w(t)\rvert + 1/n}\right)dt = \int_0^1 \frac{\frac{1}{n}\lvert w(t)\rvert}{\lvert w(t)\rvert + 1/n}\,dt \le \int_0^1 \frac{1}{n}\,dt = \frac{1}{n},
> $$
>
> 其中用到了 $\frac{\lvert w(t)\rvert}{\lvert w(t)\rvert + 1/n} < 1$。于是对一切 $n \ge 1$ 有
>
> $$
> \lVert\varphi\rVert \ge \lvert\varphi(f_n)\rvert \ge \varphi(f_n) \ge \int_0^1 \lvert w(t)\rvert\,dt - \frac{1}{n}.
> $$
>
> 令 $n \to \infty$ 得 $\lVert\varphi\rVert \ge \int_0^1 \lvert w(t)\rvert\,dt$。合并上下界即证 $\lVert\varphi\rVert = \int_0^1 \lvert w(t)\rvert\,dt$。

下一题取 $w(t) = t - \frac{1}{2}$，它只在一个点为零并在那里变号，单位球上没有任何连续函数能取到算子范数。

> [!example] 📝 例题 4（上确界在单位球上取不到）
> 续 [[#^ex-op-weight|例题 3]]，取 $w(t) = t - \frac{1}{2}$，即 $\varphi(f) = \int_0^1 \bigl(t - \frac{1}{2}\bigr)f(t)\,dt$。求 $\lVert\varphi\rVert$，并证明不存在满足 $\lVert f\rVert_\infty \le 1$ 的 $f \in C([0, 1], \mathbb{R})$ 使得 $\lvert\varphi(f)\rvert = \lVert\varphi\rVert$。

^ex-op-unattained

> [!success]- 提示与答案
> **答案速览**：$\lVert\varphi\rVert = \frac{1}{4}$，且单位球内没有连续函数能取到 $\lvert\varphi(f)\rvert = \frac{1}{4}$（取等会迫使 $f$ 在 $\frac{1}{2}$ 左右分别恒为 $-1$ 与 $+1$，或整体差一个负号，与连续性矛盾）。
>
> 由 [[#^ex-op-weight|例题 3]] 直接算得
>
> $$
> \lVert\varphi\rVert = \int_0^1 \left\lvert t - \frac{1}{2}\right\rvert dt = \int_0^{1/2}\left(\frac{1}{2} - t\right)dt + \int_{1/2}^1\left(t - \frac{1}{2}\right)dt = \frac{1}{8} + \frac{1}{8} = \frac{1}{4}.
> $$
>
> 用反证法证明取不到。假设存在 $f \in C([0, 1], \mathbb{R})$ 使 $\lVert f\rVert_\infty \le 1$ 且 $\lvert\varphi(f)\rvert = \frac{1}{4}$。若 $\varphi(f) = -\frac{1}{4}$，用 $-f$ 替换 $f$（仍满足 $\lVert -f\rVert_\infty \le 1$），故不妨设 $\varphi(f) = \frac{1}{4} = \int_0^1 \lvert w(t)\rvert\,dt$。
>
> 考察连续函数 $h(t) := \lvert w(t)\rvert - w(t)f(t)$（$t \in [0, 1]$）。因 $\lvert f(t)\rvert \le 1$，有 $w(t)f(t) \le \lvert w(t)\rvert$，所以 $h(t) \ge 0$ 处处成立；同时其积分为
>
> $$
> \int_0^1 h(t)\,dt = \int_0^1 \lvert w(t)\rvert\,dt - \varphi(f) = \frac{1}{4} - \frac{1}{4} = 0.
> $$
>
> 连续非负函数的积分为 $0$，必有 $h \equiv 0$，即对一切 $t \in [0, 1]$ 成立 $w(t)f(t) = \lvert w(t)\rvert$：
>
> - 当 $t \in [0, \frac{1}{2}[$ 时，$w(t) < 0$，约去 $w(t)$ 得 $f(t) = -1$；
> - 当 $t \in ]\frac{1}{2}, 1]$ 时，$w(t) > 0$，约去 $w(t)$ 得 $f(t) = +1$。
>
> 于是 $\lim_{t\to (1/2)^-} f(t) = -1 \ne 1 = \lim_{t\to (1/2)^+} f(t)$，与 $f$ 在 $t = \frac{1}{2}$ 处连续矛盾。故上确界取不到。

第五题把泛函升级为从 $C([0, 1], \mathbb{R})$ 到自身的积分算子，并对比**连续核**和核在对角线上间断的 **Volterra 算子**（它在第 2 节还会再出场）。

> [!example] 📝 例题 5（连续核积分算子与 Volterra 算子）
> 在 $E = \bigl(C([0, 1], \mathbb{R}), \lVert\cdot\rVert_\infty\bigr)$ 上考察两个线性算子：
> 1. 设 $K \in C([0, 1]^2, \mathbb{R})$，定义 $(Tf)(x) := \int_0^1 K(x, t)f(t)\,dt$。证明 $\lVert T\rVert = \max_{x\in[0, 1]}\int_0^1 \lvert K(x, t)\rvert\,dt$，并具体计算 $K(x, t) = x - t$ 时的 $\lVert T\rVert$。
> 2. 定义 Volterra 算子 $(Vf)(x) := \int_0^x f(t)\,dt$。说明为什么不能直接套第 1 问的连续核公式，再单独求出 $\lVert V\rVert$。

^ex-op-integral

> [!success]- 提示与答案
> **答案速览**：连续核算子 $\lVert T\rVert = \max_{x\in[0, 1]}\int_0^1 \lvert K(x, t)\rvert\,dt$，对 $K(x, t) = x - t$ 得 $\lVert T\rVert = \frac{1}{2}$（$f \equiv 1$ 取到）；Volterra 算子核在对角线 $t = x$ 处不连续，单独算得 $\lVert V\rVert = 1$（$f \equiv 1$ 取到）。
>
> **第 1 问（一般连续核）**：先确认 $T$ 映入 $E$——由 $K$ 在紧集 $[0, 1]^2$ 上一致连续，对固定 $f \in E$，当 $x \to x_0$ 时 $\lvert(Tf)(x) - (Tf)(x_0)\rvert \le \lVert f\rVert_\infty\int_0^1 \lvert K(x, t) - K(x_0, t)\rvert\,dt \to 0$，故 $Tf \in C([0, 1], \mathbb{R})$。
>
> 同理，$g(x) := \int_0^1 \lvert K(x, t)\rvert\,dt$ 在 $[0, 1]$ 上连续，因而能取到最大值 $M := \max_{x\in[0, 1]} g(x) = g(x_0)$（对某个 $x_0 \in [0, 1]$）。
>
> 上界：对任意 $f \in E$ 与 $x \in [0, 1]$，
>
> $$
> \lvert(Tf)(x)\rvert \le \int_0^1 \lvert K(x, t)\rvert\lvert f(t)\rvert\,dt \le g(x)\lVert f\rVert_\infty \le M\lVert f\rVert_\infty,
> $$
>
> 对 $x$ 取最大值即得 $\lVert Tf\rVert_\infty \le M\lVert f\rVert_\infty$，故 $\lVert T\rVert \le M$。
>
> 下界：固定达到最大值的 $x_0$，记 $w(t) := K(x_0, t) \in C([0, 1], \mathbb{R})$，借 [[#^ex-op-weight|例题 3]] 的逼近列 $f_n(t) = \frac{w(t)}{\lvert w(t)\rvert + 1/n}$（$\lVert f_n\rVert_\infty \le 1$），得
>
> $$
> \lVert T\rVert \ge \lVert Tf_n\rVert_\infty \ge \lvert(Tf_n)(x_0)\rvert \ge \int_0^1 \lvert K(x_0, t)\rvert\,dt - \frac{1}{n} = M - \frac{1}{n}.
> $$
>
> 令 $n \to \infty$ 得 $\lVert T\rVert \ge M$，故 $\lVert T\rVert = M$。
>
> **具体算 $K(x, t) = x - t$**：分段积分得
>
> $$
> g(x) = \int_0^1 \lvert x - t\rvert\,dt = \int_0^x (x - t)\,dt + \int_x^1 (t - x)\,dt = \frac{x^2 + (1 - x)^2}{2} = \left(x - \frac{1}{2}\right)^2 + \frac{1}{4}.
> $$
>
> 该二次函数在两端点 $x = 0$ 与 $x = 1$ 处达到最大值 $\frac{1}{2}$，故 $\lVert T\rVert = \frac{1}{2}$。留意这里可以直接取常值函数 $f \equiv 1$（$\lVert f\rVert_\infty = 1$）：虽然 $(Tf)(1/2) = 0$，但在端点处 $(Tf)(1) = \int_0^1 (1 - t)\,dt = \frac{1}{2}$（且 $(Tf)(0) = -\frac{1}{2}$），所以 $\lVert Tf\rVert_\infty = \frac{1}{2}$，上确界已经取到。
>
> **第 2 问（Volterra 算子）**：把 $(Vf)(x) = \int_0^x f(t)\,dt$ 改写为 $\int_0^1 \mathbf{1}_{\{t \le x\}} f(t)\,dt$，核函数 $\mathbf{1}_{\{t \le x\}}$ 在对角线 $t = x$ 上从 $1$ 跳到 $0$，不在 $C([0, 1]^2, \mathbb{R})$ 中，不能直接套用第 1 问的前提。
>
> 直接按两步法计算：对任意 $f \in E$ 与 $x \in [0, 1]$，
>
> $$
> \lvert(Vf)(x)\rvert = \left\lvert\int_0^x f(t)\,dt\right\rvert \le \int_0^x \lvert f(t)\rvert\,dt \le x\lVert f\rVert_\infty \le \lVert f\rVert_\infty,
> $$
>
> 故 $\lVert Vf\rVert_\infty \le \lVert f\rVert_\infty$，即 $\lVert V\rVert \le 1$。再取 $f \equiv 1$（$\lVert f\rVert_\infty = 1$），有 $(Vf)(x) = x$，于是 $\lVert Vf\rVert_\infty = 1$，从而 $\lVert V\rVert = 1$。

第六题看无界算子的最经典反例——求导算子，并验证「有界还是无界」并不只由表达式本身决定，还取决于定义域配哪一个范数。

> [!example] 📝 例题 6（求导算子：一致范数下无界，换 $C^1$ 范数后有界但取不到）
> 考察求导算子 $D : C^1([0, 1], \mathbb{R}) \to \bigl(C([0, 1], \mathbb{R}), \lVert\cdot\rVert_\infty\bigr)$，$Df = f'$。
> 1. 若定义域 $C^1([0, 1], \mathbb{R})$ 配一致范数 $\lVert f\rVert_\infty$，证明 $D$ 无界（因而不连续）。
> 2. 若定义域改配范数 $\lVert f\rVert_{C^1} := \lVert f\rVert_\infty + \lVert f'\rVert_\infty$，证明 $D$ 有界且 $\lVert D\rVert = 1$，但该上确界在单位球上取不到。

^ex-op-unbounded

> [!success]- 提示与答案
> **答案速览**：双一致范数下 $D$ 无界（$f_n(x) = x^n$ 给出比值 $n \to \infty$）；定义域改配 $\lVert\cdot\rVert_{C^1}$ 后 $\lVert D\rVert = 1$（$x^n$ 给出比值 $\frac{n}{n+1} \to 1$），且任何非零 $f \in C^1$ 都满足严格不等式 $\lVert f'\rVert_\infty < \lVert f\rVert_{C^1}$，故取不到。
>
> **第 1 问**：对每个正整数 $n \ge 1$，取 $f_n(x) = x^n \in C^1([0, 1], \mathbb{R})$。它满足 $\lVert f_n\rVert_\infty = 1$，而导数 $(Df_n)(x) = nx^{n-1}$ 满足 $\lVert Df_n\rVert_\infty = n$。于是对一切 $n \ge 1$ 有
>
> $$
> \frac{\lVert Df_n\rVert_\infty}{\lVert f_n\rVert_\infty} = n \xrightarrow{n\to\infty} +\infty,
> $$
>
> 所以不存在常数 $C \ge 0$ 使 $\lVert Df\rVert_\infty \le C\lVert f\rVert_\infty$ 恒成立，即 $D$ 无界；由 [[#^th-bounded-continuous|有界等价于连续定理]] 知 $D$ 不连续。
>
> **第 2 问**：改配 $\lVert f\rVert_{C^1} = \lVert f\rVert_\infty + \lVert f'\rVert_\infty$ 后，对任意 $f \in C^1([0, 1], \mathbb{R})$，显然有
>
> $$
> \lVert Df\rVert_\infty = \lVert f'\rVert_\infty \le \lVert f\rVert_\infty + \lVert f'\rVert_\infty = \lVert f\rVert_{C^1},
> $$
>
> 故 $D$ 有界且 $\lVert D\rVert \le 1$。再取 $f_n(x) = x^n$，有 $\lVert f_n\rVert_\infty = 1$、$\lVert f_n'\rVert_\infty = n$，于是
>
> $$
> \frac{\lVert Df_n\rVert_\infty}{\lVert f_n\rVert_{C^1}} = \frac{n}{1 + n} \xrightarrow{n\to\infty} 1,
> $$
>
> 故 $\lVert D\rVert \ge 1$，合并得 $\lVert D\rVert = 1$。
>
> 证明取不到：对任意非零 $f \in C^1([0, 1], \mathbb{R})$，必有 $\lVert f\rVert_\infty > 0$，因此严格不等式
>
> $$
> \lVert Df\rVert_\infty = \lVert f'\rVert_\infty < \lVert f\rVert_\infty + \lVert f'\rVert_\infty = \lVert f\rVert_{C^1}
> $$
>
> 恒成立，不存在满足 $\lVert f\rVert_{C^1} \le 1$ 的函数使 $\lVert Df\rVert_\infty = 1$。

> [!tip] 算算子范数时两个最容易漏的坑
> - **只证了上界就写等号**：推出 $\lVert Tx\rVert \le C\lVert x\rVert$ 只说明 $\lVert T\rVert \le C$；必须再给出取等向量或逼近列证明 $\lVert T\rVert \ge C$，否则可能把上界放得太大。
> - **把不在空间里的函数当成取等向量**：在 $C([0, 1], \mathbb{R})$ 里求积分泛函范数时，$\operatorname{sgn}(w)$ 不连续时不能直接代入；改用连续逼近列，或另找一个能取等的连续函数（如 [[#^ex-op-integral|例题 5]] 的 $f \equiv 1$）。

另外要注意，不要把定义里的 $\sup$ 默认成 $\max$：在有限维赋范空间里，单位球面是紧集，连续函数 $x \mapsto \lVert Tx\rVert$ 一定能取到最大值；可到了无穷维，单位球不再紧，算子范数未必能取到（见 [[#^ex-op-unattained|例题 4]] 与 [[#^ex-op-unbounded|例题 6]]）。

无穷维单位球不紧，正是下一节的起点：在连续函数空间 $C(K)$ 里，闭且有界已经不足以保证紧性，一个函数族究竟还要满足什么条件，才能保证从中总能抽出一致收敛的子列？

---

## 2 等度连续与 Arzelà–Ascoli 定理

这一节回答：在连续函数空间里，给一个函数族补上什么条件，才能像有限维的 Bolzano–Weierstrass 定理那样，保证任意函数列都存在一致收敛的子列。

### 2.1 等度连续的定义、对照表与判断方法

设 $(K, d)$ 是紧度量空间（读下文时可一直把 $K$ 想成闭区间 $[a, b]$，$d(x, y) = \lvert x - y\rvert$），$C(K) := C(K, \mathbb{K}^n)$ 为 $K$ 上取值于有限维空间 $\mathbb{K}^n$ 的连续函数全体。该空间配一致范数 $\lVert f\rVert_\infty := \max_{x\in K}\lVert f(x)\rVert$（$\mathbb{K}^n$ 上配欧氏范数）；本节用花体 $\mathcal{F} \subset C(K)$ 表示函数族，避免与赋范空间 $F$ 或第 3 节的 Fejér 核 $F_n$ 混淆。

要让整族函数「步调一致地连续」，关键就是把 $\varepsilon$-$\delta$ 定义里的 $\delta$ 从函数 $f$ 的依赖中解放出来。

> [!note] 📘 定义（等度连续，*équicontinuité*）
> 设 $(K, d)$ 为度量空间，$\mathcal{F} \subset C(K, \mathbb{K}^n)$ 为函数族。
>
> - 称 $\mathcal{F}$ 在点 $x_0 \in K$ 处**等度连续**，是指对任意 $\varepsilon > 0$，存在 $\delta > 0$（只依赖 $\varepsilon$ 与 $x_0$，**不依赖 $f \in \mathcal{F}$**），使对**一切** $f \in \mathcal{F}$ 与一切满足 $d(x, x_0) < \delta$ 的 $x \in K$，都有 $\lVert f(x) - f(x_0)\rVert < \varepsilon$。若 $\mathcal{F}$ 在 $K$ 的每一点处都等度连续，称 $\mathcal{F}$ 在 $K$ 上（逐点）**等度连续**。
> - 称 $\mathcal{F}$ 在 $K$ 上**一致等度连续**，是指对任意 $\varepsilon > 0$，存在 $\delta > 0$（只依赖 $\varepsilon$，**不依赖点与 $f \in \mathcal{F}$**），使对一切 $f \in \mathcal{F}$ 与一切满足 $d(x, y) < \delta$ 的 $x, y \in K$，都有 $\lVert f(x) - f(y)\rVert < \varepsilon$。

^def-equicontinuity

等度连续最容易读糊涂的地方就是量词顺序——究竟 $\delta$ 可以跟着谁变。把四种连续性并排放在一张表里对比，差别一目了然：

> [!note] 📘 四种连续性对照：$\delta$ 究竟可以依赖谁
> | 说法 | 量词顺序简写 | $\delta$ 可以依赖 |
> |---|---|---|
> | 每个 $f \in \mathcal{F}$ 在每点连续 | $\forall f\ \forall x_0\ \forall \varepsilon\ \exists \delta\ \forall x$ | $\varepsilon$、$x_0$、$f$ |
> | 每个 $f \in \mathcal{F}$ 一致连续 | $\forall f\ \forall \varepsilon\ \exists \delta\ \forall x, y$ | $\varepsilon$、$f$ |
> | $\mathcal{F}$ 逐点等度连续 | $\forall x_0\ \forall \varepsilon\ \exists \delta\ \forall f\ \forall x$ | $\varepsilon$、$x_0$ |
> | $\mathcal{F}$ 一致等度连续 | $\forall \varepsilon\ \exists \delta\ \forall f\ \forall x, y$ | $\varepsilon$ |

和单个连续函数的 Heine–Cantor 定理完全平行，当定义域 $K$ 是紧集时，逐点等度连续会自动升级为一致等度连续。

> [!info] 📐 命题（紧集上逐点等度连续推出一致等度连续）
> 设 $(K, d)$ 为紧度量空间。若 $\mathcal{F} \subset C(K, \mathbb{K}^n)$ 在 $K$ 上逐点等度连续，则 $\mathcal{F}$ 在 $K$ 上一致等度连续。

^prop-equi-compact

**证明**：任给 $\varepsilon > 0$。由逐点等度连续性，对每个 $z \in K$ 存在 $\delta_z > 0$，使对一切 $f \in \mathcal{F}$ 与 $d(u, z) < \delta_z$ 有 $\lVert f(u) - f(z)\rVert < \frac{\varepsilon}{2}$。

开球族 $\bigl\{B(z, \delta_z/2) : z \in K\bigr\}$ 覆盖紧集 $K$，故存在有限子覆盖 $B(z_1, \delta_{z_1}/2), \dots, B(z_m, \delta_{z_m}/2)$。取公共步长

$$
\delta := \min_{1 \le j \le m} \frac{\delta_{z_j}}{2} > 0.
$$

对任意满足 $d(x, y) < \delta$ 的 $x, y \in K$，先由有限覆盖取 $j$ 使 $x \in B(z_j, \delta_{z_j}/2)$。则 $d(x, z_j) < \frac{\delta_{z_j}}{2} < \delta_{z_j}$，且由三角不等式 $d(y, z_j) \le d(y, x) + d(x, z_j) < \delta + \frac{\delta_{z_j}}{2} \le \delta_{z_j}$。因此对一切 $f \in \mathcal{F}$，

$$
\lVert f(x) - f(y)\rVert \le \lVert f(x) - f(z_j)\rVert + \lVert f(z_j) - f(y)\rVert < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.\quad \blacksquare
$$

实际做题时，直接验证等度连续最省力的充分条件是公共 Lipschitz 常数或凸集上的导数一致有界。

> [!info] 📐 命题（等度连续的常用充分判据）
> 1. 若存在与 $f$ 无关的常数 $L \ge 0$，使对一切 $f \in \mathcal{F}$ 与 $x, y \in K$ 有 $\lVert f(x) - f(y)\rVert \le L\,d(x, y)$（公共 Lipschitz 常数），则 $\mathcal{F}$ 在 $K$ 上一致等度连续（取 $\delta = \frac{\varepsilon}{L + 1}$ 即可）。
> 2. 特别地，若 $K \subset \mathbb{R}^m$ 是**凸**紧集（例如闭区间 $[a, b]$），$\mathcal{F}$ 中每个函数在含 $K$ 的开集上可微（或 $[a, b]$ 上可导）且存在公共常数 $M$ 使 $\sup_{f\in\mathcal{F},\, x\in K}\lVert Df(x)\rVert \le M$，则由 [[11-01-多元函数的微分与基本性质#^th-11-3-5|11-01 Th 11.3.5]]（向量值中值不等式，需要线段落在定义域内即凸性），$\mathcal{F}$ 具有公共 Lipschitz 常数 $M$，从而一致等度连续。

^prop-equi-criterion

务必留意：**导数一致有界只是充分条件，不是必要条件**；即使一列函数的导数不一致有界，它仍可能一致等度连续。下面用一道五合一的判断题把常见函数列过一遍。

> [!example] 📝 例题 7（判断五列函数在 $[0, 1]$ 上是否等度连续）
> 判断以下五列定义在 $[0, 1]$ 上的实函数是否等度连续，并说明理由：
> 1. $f_n(x) = \dfrac{\sin(nx)}{n}$；
> 2. $g_n(x) = \sin(nx)$；
> 3. $h_n(x) = x^n$（顺便讨论把区间缩成 $[0, a]$，$0 < a < 1$ 的情形）；
> 4. $p_n(x) \equiv n$；
> 5. $q_n(x) = \sqrt{x + \dfrac{1}{n}}$。

^ex-equi-judge

> [!success]- 提示与答案
> **答案速览**：**(1) 是；(2) 否；(3) $[0, 1]$ 上否，$[0, a]$（$a < 1$）上是；(4) 是（但无界）；(5) 是（虽导数不一致有界）。**
>
> **1. $f_n(x) = \frac{\sin(nx)}{n}$：是。** 导数 $\lvert f_n'(x)\rvert = \lvert\cos(nx)\rvert \le 1$ 对一切 $n \ge 1$ 与 $x \in [0, 1]$ 一致成立，由 [[#^prop-equi-criterion|等度连续充分判据]]，有公共 Lipschitz 常数 $1$，一致等度连续。
>
> **2. $g_n(x) = \sin(nx)$：否。** 在 $x_0 = 0$ 处，对任意 $\delta > 0$，取足够大的 $n$ 使 $x_n := \frac{\pi}{2n} \in \,]0, \min(1, \delta)[$，则 $\lvert x_n - 0\rvert < \delta$，而 $\lvert g_n(x_n) - g_n(0)\rvert = \lvert\sin(\pi/2) - 0\rvert = 1$。取 $\varepsilon = \frac{1}{2}$ 即不存在公共 $\delta$。
>
> **3. $h_n(x) = x^n$：在 $[0, 1]$ 上否，在任意 $[0, a]$（$0 < a < 1$）上是。** 在 $[0, 1]$ 上考察 $x_0 = 1$：对任意 $\delta \in \,]0, 1[$，取 $x = 1 - \frac{\delta}{2} \in [0, 1]$，有 $\lvert x - 1\rvert < \delta$，而 $\lim_{n\to\infty} h_n(x) = 0$，故对充分大的 $n$ 有 $\lvert h_n(x) - h_n(1)\rvert = 1 - (1 - \frac{\delta}{2})^n > \frac{1}{2}$，在 $x_0 = 1$ 处不等度连续。
>
> 若把区间缩到 $[0, a]$（$0 < a < 1$），则 $\lvert h_n'(x)\rvert = nx^{n-1} \le na^{n-1} \xrightarrow{n\to\infty} 0$，数列 $(na^{n-1})_{n\ge 1}$ 有界，导数一致有界，故在 $[0, a]$ 上等度连续。
>
> 把第 3 列 $x^n$ 与第 1 列 $\sin(nx)/n$ 的图像并排对比，就能一眼看出「不等度连续」与「等度连续」的几何差别：
>
> ![[analyse-equicontinuity-families.svg|760]]
>
> 左栏的 $x^n$ 在 $x = 1$ 处越来越陡，固定高度为 $\varepsilon$ 的红带后，所需的 $\delta_n$ 随 $n$ 增大不断缩向 $0$，找不到公共的 $\delta$；右栏的 $\sin(nx)/n$ 全体被斜率 $\pm 1$ 的灰虚线夹住，取 $\delta = \varepsilon$ 就能让所有曲线在 $[0, \delta]$ 内都留在绿色 $\varepsilon$ 带里。
>
> **4. $p_n(x) \equiv n$：是。** 对一切 $x, y \in [0, 1]$ 与一切 $n \ge 1$，恒有 $\lvert p_n(x) - p_n(y)\rvert = 0$，任意 $\delta > 0$ 都满足定义。这顺便提醒我们：**等度连续不蕴含逐点有界**。
>
> **5. $q_n(x) = \sqrt{x + 1/n}$：是。** 虽然 $q_n'(0) = \frac{\sqrt{n}}{2} \to +\infty$ 导数不一致有界，但对任意 $a, b \ge 0$ 都有初等不等式 $\lvert\sqrt{a} - \sqrt{b}\rvert \le \sqrt{\lvert a - b\rvert}$（不妨设 $a \ge b \ge 0$，等价于 $\sqrt{a} \le \sqrt{b} + \sqrt{a - b}$，两边平方即 $a \le a + 2\sqrt{b(a - b)}$，显然成立）。于是对一切 $x, y \in [0, 1]$ 与 $n \ge 1$，有 $\lvert q_n(x) - q_n(y)\rvert \le \sqrt{\lvert x - y\rvert}$；对任意 $\varepsilon > 0$ 取与 $n$ 无关的 $\delta = \varepsilon^2$，即得 $\lvert q_n(x) - q_n(y)\rvert < \varepsilon$。

### 2.2 Arzelà–Ascoli 定理

有了等度连续，现在可以把连续函数空间里的紧性准则精确写出来。先说明白一个容易误读的词：**相对紧**（*relativement compact*）是指 $\mathcal{F}$ 的闭包 $\overline{\mathcal{F}}$ 在 $C(K, \mathbb{K}^n)$ 中是紧集。在度量空间里，这等价于：$\mathcal{F}$ 中每个序列都有**一致收敛的子列**，极限 $f$ 在 $C(K, \mathbb{K}^n)$ 里。注意 $f$ 一定连续，但**未必属于** $\mathcal{F}$（除非 $\mathcal{F}$ 是闭集；反例见下文 [[#^ex-ascoli-integral|例题 8]] 的 Volterra 算子）。

> [!tip] 💡 直白讲：紧集上的连续函数族，加上「逐点有界」和「等度连续」，就能抽一致收敛子列
> 设 $(K, d)$ 是**紧**度量空间，$\mathcal{F} \subset C(K, \mathbb{K}^n)$ 取值在**有限维**空间 $\mathbb{K}^n$ 里。
>
> 仅靠逐点有界抽不出一致收敛子列，是因为函数可能越往后越陡（像 $x^n$）。补上等度连续后，整族函数的抖动幅度被一个公共 $\delta$ 压住：先在 $K$ 里挑一个可数稠密点网，用对角线法挑出在网点上处处收敛的子列；再靠等度连续把网点上的收敛铺到全集，借 $K$ 的紧性（只需有限个代表点）把逐点收敛直接升级成一致收敛。

> [!info] 📐 Arzelà–Ascoli 定理（*Théorème d'Arzelà–Ascoli*）
> 设 $(K, d)$ 为紧度量空间，函数空间 $C(K, \mathbb{K}^n)$ 配备一致范数 $\lVert f\rVert_\infty := \max_{x\in K}\lVert f(x)\rVert$。子集 $\mathcal{F} \subset C(K, \mathbb{K}^n)$ 在 $C(K, \mathbb{K}^n)$ 中**相对紧**（即 $\mathcal{F}$ 中任意序列 $(f_k)_{k\ge 1}$ 都有在 $K$ 上一致收敛到某个 $f \in C(K, \mathbb{K}^n)$ 的子列），当且仅当同时满足：
>
> - **逐点有界**：对每个 $x \in K$，集合 $\{f(x) : f \in \mathcal{F}\} \subset \mathbb{K}^n$ 有界（等价地，在等度连续前提下，$\mathcal{F}$ 在 $C(K, \mathbb{K}^n)$ 中一致有界）；
> - **等度连续**：$\mathcal{F}$ 在 $K$ 上（逐点）等度连续。

^th-ascoli

在展开主证明之前，先看清括号里的等价性：当 $K$ 紧、$\mathcal{F}$ 逐点有界且等度连续时，取 $\varepsilon = 1$ 得一致等度连续步长 $\delta > 0$，再用有限个 $\delta$-球 $B(z_1, \delta), \dots, B(z_p, \delta)$ 覆盖 $K$。每个中心处有 $\sup_{f\in\mathcal{F}}\lVert f(z_j)\rVert \le M_j$，于是对一切 $x \in K$（落入某个 $B(z_j, \delta)$）和一切 $f \in \mathcal{F}$，都有

$$
\lVert f(x)\rVert \le \lVert f(z_j)\rVert + 1 \le \max_{1\le j\le p} M_j + 1.
$$

所以**逐点有界加等度连续在紧集上自动推出一致有界**。

> [!question] 🧭 入手
> - **最自然的想法**：充分性走三步——先利用紧度量空间存在可数稠密集 $D$，用 Cantor 对角线法在 $D$ 上抽逐点收敛子列；再用一致等度连续加有限 $\delta$-网，把 $D$ 上有限个代表点的收敛统一升级为全集 $K$ 上的一致 Cauchy 列；最后由 $C(K, \mathbb{K}^n)$ 完备得一致收敛。必要性反过来用有限 $\varepsilon$-网配有限个函数各自的一致连续性。
> - **为什么会这么想**：取值在有限维 $\mathbb{K}^n$ 里的有界数列，可以靠 Bolzano–Weierstrass 一次抽一个点的收敛子列；对角线法是把「逐个点抽子列」一口气推广到可数个点的标准工具。而要把可数点网的收敛变成全集一致收敛，正好需要两件东西：每个 $x \in K$ 离某个代表点很近（有限 $\delta$-网，靠紧性），且相近两点的函数值差统一很小（一致等度连续）。
> - **为什么不选别的路**：① 不能对不可数集 $K$ 逐点抽子列，因为不可数次套抽没有对角线可取；② 不能在 $C(K, \mathbb{K}^n)$ 中直接由「闭且有界」推「紧」，无穷维空间的单位球不再紧（见下文 [[#^ce-ascoli-nonequi|反例 3]] 的 $x^n$）。

充分性的三步骨架非常规整，先照这三行自己试着把每步不等式写一遍，再展开核对细节：

1. 由 $K$ 紧构造可数稠密集 $D = \{x_1, x_2, \dots\} \subset K$，借逐点有界与 $\mathbb{K}^n$ 的 Bolzano–Weierstrass 定理，用对角线法抽出子列 $(g_m)$ 在 $D$ 上每一点收敛。
2. 任给 $\varepsilon > 0$，由 [[#^prop-equi-compact|紧集上逐点推一致等度连续]] 取公共 $\delta > 0$，再由 $K$ 紧在 $D$ 中挑出有限个代表点 $y_1, \dots, y_r$ 使 $K \subset \bigcup_{s=1}^r B(y_s, \delta)$。
3. 对这**有限个** $y_s$ 取公共阈值 $N = \max_{1\le s\le r} N_s$ 使 $m, l \ge N$ 时 $\lVert g_m(y_s) - g_l(y_s)\rVert < \varepsilon/3$，三段三角不等式即证 $(g_m)$ 一致 Cauchy，从而一致收敛。

> [!note]- 折叠证明：Arzelà–Ascoli 定理（充分性与必要性）
> **充分性（逐点有界 + 等度连续 $\implies$ 相对紧）**：任取序列 $(f_k)_{k\ge 1} \subset \mathcal{F}$。
>
> **第 1 步（可数稠密集与对角线抽子列）**：对每个正整数 $j \ge 1$，紧集 $K$ 可被有限个半径为 $1/j$ 的开球覆盖，取这些球心组成有限集 $D_j$。令 $D := \bigcup_{j=1}^\infty D_j$，则 $D$ 至多可数且在 $K$ 中稠密（对任意 $x \in K$ 与 $j \ge 1$，存在 $d \in D_j \subset D$ 使 $d(x, d) < 1/j$）。
>
> 若 $D$ 有限，则 $K = D$ 本身是有限集，对有限个点逐次用 Bolzano–Weierstrass 抽子列即得全集上一致收敛的子列。
>
> 下设 $D = \{x_1, x_2, \dots\}$ 为可数无穷集。在 $x_1$ 处，$\bigl(f_k(x_1)\bigr)_{k\ge 1}$ 是有限维空间 $\mathbb{K}^n$ 中的有界列，由 Bolzano–Weierstrass 定理存在收敛子列，记为 $(f_{1, k})_{k\ge 1}$。归纳地，若已选出子列 $(f_{j-1, k})_{k\ge 1}$，它在 $x_j$ 处仍是有界列，再从中抽子列 $(f_{j, k})_{k\ge 1}$ 使其在 $x_j$ 处收敛。取对角线子列
>
> $$
> g_m := f_{m, m} \qquad (m \ge 1).
> $$
>
> 对任意固定的 $x_j \in D$，尾列 $(g_m)_{m\ge j}$ 中每项 $f_{m, m}$ 在上一行 $(f_{m-1, k})$ 中都排在 $f_{m-1, m-1}$ 之后，逐层回溯知它们按严格递增的下标依序取自 $(f_{j, k})_{k\ge 1}$，故从第 $j$ 项起 $(g_m)_{m\ge j}$ 是 $(f_{j, k})_{k\ge 1}$ 的子列，从而 $\bigl(g_m(x_j)\bigr)_{m\ge 1}$ 收敛。于是 $(g_m)$ 在 $D$ 上每一点都逐点收敛。
>
> **第 2 步（一致等度连续与有限代表点）**：任给 $\varepsilon > 0$。由 $K$ 紧与 [[#^prop-equi-compact|紧集上逐点推一致等度连续]]，$\mathcal{F}$ 一致等度连续，存在 $\delta > 0$ 使对一切 $f \in \mathcal{F}$ 与 $d(u, v) < \delta$ 有
>
> $$
> \lVert f(u) - f(v)\rVert < \frac{\varepsilon}{3}.
> $$
>
> 开球族 $\bigl\{B(y, \delta) : y \in D\bigr\}$ 覆盖 $K$（因为 $D$ 在 $K$ 中稠密，每个 $x \in K$ 的 $\delta$-球内都有 $D$ 中的点）。由 $K$ 紧，存在**有限个**点 $y_1, \dots, y_r \in D$ 使 $K \subset \bigcup_{s=1}^r B(y_s, \delta)$。
>
> **第 3 步（有限取最大阈值，证一致 Cauchy 并收尾）**：因为每个 $y_s \in D$ 上数列 $\bigl(g_m(y_s)\bigr)_{m\ge 1}$ 收敛（因而是 Cauchy 列），对每个 $s \in \{1, \dots, r\}$ 存在 $N_s$，使 $m, l \ge N_s$ 时 $\lVert g_m(y_s) - g_l(y_s)\rVert < \frac{\varepsilon}{3}$。因为只有**有限个** $y_s$，可以取公共阈值
>
> $$
> N := \max_{1 \le s \le r} N_s.
> $$
>
> 任取 $x \in K$，按第 2 步选 $s \in \{1, \dots, r\}$ 使 $d(x, y_s) < \delta$。则对一切 $m, l \ge N$，由三段三角不等式得
>
> $$
> \begin{aligned}
> \lVert g_m(x) - g_l(x)\rVert &\le \lVert g_m(x) - g_m(y_s)\rVert + \lVert g_m(y_s) - g_l(y_s)\rVert + \lVert g_l(y_s) - g_l(x)\rVert \\
> &< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon.
> \end{aligned}
> $$
>
> 上式对 $x \in K$ 一致成立，故 $\lVert g_m - g_l\rVert_\infty \le \varepsilon$，即 $(g_m)$ 在 $C(K, \mathbb{K}^n)$ 中是一致 Cauchy 列。由于 $\mathbb{K}^n$ 完备且连续函数列的一致极限仍连续，$(g_m)$ 在 $K$ 上一致收敛于某个 $f \in C(K, \mathbb{K}^n)$。
>
> **必要性（相对紧 $\implies$ 逐点有界且等度连续）**：设 $\mathcal{F}$ 相对紧。若 $\mathcal{F}$ 在某点 $x_0$ 无界，可取 $(f_k) \subset \mathcal{F}$ 使 $\lVert f_k(x_0)\rVert \ge k$，任何子列在 $x_0$ 处都趋于无穷，不可能一致收敛，矛盾。故 $\mathcal{F}$ 逐点有界（同理一致有界）。
>
> 再证一致等度连续：任给 $\varepsilon > 0$。由闭包的定义，$\overline{\mathcal{F}}$ 中每个元素到 $\mathcal{F}$ 的距离为 $0$，因此以 $\mathcal{F}$ 中的函数为球心、$\varepsilon/3$ 为半径的一致范数开球族 $\bigl\{B(h, \varepsilon/3) : h \in \mathcal{F}\bigr\}$ 已经覆盖紧集 $\overline{\mathcal{F}}$；取有限子覆盖，可找到有限个函数 $h_1, \dots, h_p \in \mathcal{F}$，使对任意 $f \in \mathcal{F}$ 都存在某个 $h_j$ 满足 $\lVert f - h_j\rVert_\infty < \frac{\varepsilon}{3}$（这叫做 $\mathcal{F}$ 的有限 $\frac{\varepsilon}{3}$-网）。
>
> 每个 $h_j$ 在紧集 $K$ 上一致连续，存在 $\delta_j > 0$ 使 $d(x, y) < \delta_j \implies \lVert h_j(x) - h_j(y)\rVert < \frac{\varepsilon}{3}$。取 $\delta := \min_{1 \le j \le p} \delta_j > 0$。对任意 $f \in \mathcal{F}$ 与 $d(x, y) < \delta$，挑出满足 $\lVert f - h_j\rVert_\infty < \frac{\varepsilon}{3}$ 的 $h_j$，得
>
> $$
> \lVert f(x) - f(y)\rVert \le \lVert f(x) - h_j(x)\rVert + \lVert h_j(x) - h_j(y)\rVert + \lVert h_j(y) - f(y)\rVert < \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon.
> $$
>
> 故 $\mathcal{F}$ 一致等度连续。$\blacksquare$

> [!tip] 证明与使用里两个容易走错的地方
> - **第 3 步必须对有限个代表点取 $N = \max_{1\le s\le r} N_s$**：如果直接对每个 $x \in K$ 各自取收敛阈值 $N(x)$，那只得到逐点收敛，拿不到一致 Cauchy；紧性把无穷多个点压缩成有限个 $y_1, \dots, y_r$，才允许取最大值。
> - **结论是「存在一致收敛子列」，不是「整列一致收敛」**：例如 $[0, 1]$ 上 $f_n(x) = (-1)^n$ 逐点有界且等度连续，但整列发散，只是能抽出常值 $1$ 或 $-1$ 的收敛子列。

定理的每一条前提——$K$ 紧、逐点有界、等度连续、以及取值在有限维空间 $\mathbb{K}^n$——去掉任何一条都会失效。前三条各配一个只破坏该前提的干净反例，第四条（有限维取值）的反例放在后面的表里。

> [!danger] ✗ 反例 1：定义域 $K$ 不紧时，有界且公共 Lipschitz 仍可能抽不出一致收敛子列
> 想保住一致有界与公共 Lipschitz 常数却抽不出一致收敛子列，最直接的办法是在无界定义域上造一个固定高度的鼓包，让它顺着数轴不断往远处移——每点最终都落回 $0$，但峰值始终保持为 $1$。取 $K = \mathbb{R}$（非紧），定义向右平移的小帐篷列
>
> $$
> f_n(x) := \max\bigl(0,\, 1 - \lvert x - n\rvert\bigr) \qquad (n \ge 1,\ x \in \mathbb{R}).
> $$
>
> 核对其他条件：对一切 $n, x$ 有 $0 \le f_n(x) \le 1$（一致有界），且 $\lvert f_n(x) - f_n(y)\rvert \le \lvert x - y\rvert$（公共 Lipschitz 常数 $1$，一致等度连续），取值在 $\mathbb{R}$ 中。但对任意固定的 $x \in \mathbb{R}$，当 $n > x + 1$ 时 $f_n(x) = 0$，故整列逐点收敛到 $0$；如果存在一致收敛子列，极限必是 $0$，可对一切 $n$ 有 $\lVert f_n - 0\rVert_\infty = f_n(n) = 1 \not\to 0$，矛盾。

^ce-ascoli-noncompact

保住紧集 $K = [0, 1]$ 与等度连续，只拆掉逐点有界，结论同样保不住：

> [!danger] ✗ 反例 2：没有逐点有界时，紧集上等度连续也可能抽不出收敛子列
> 取紧集 $K = [0, 1]$ 与常值函数列 $f_n(x) \equiv n$。它在 $[0, 1]$ 上满足 $\lvert f_n(x) - f_n(y)\rvert = 0$（等度连续），仅缺逐点有界。对任意子列 $(f_{n_k})$，每一点都有 $f_{n_k}(x) = n_k \to +\infty$，连逐点收敛子列都不存在。

^ce-ascoli-unbounded

再把逐点有界也补齐，只破坏等度连续，就回到开篇第二个对象：

> [!danger] ✗ 反例 3：没有等度连续时，紧集上一致有界仍可能抽不出一致收敛子列
> 回到开篇第二个对象：取紧集 $K = [0, 1]$ 与 $f_n(x) = x^n$。它在 $[0, 1]$ 上一致有界（$0 \le x^n \le 1$），仅在 $x = 1$ 处破坏等度连续。它的任意子列 $(x^{n_k})$ 在 $[0, 1[$ 上逐点趋于 $0$、在 $x = 1$ 处恒为 $1$，逐点极限函数不连续；因为连续函数列的一致极限必须连续，故不存在一致收敛子列。

^ce-ascoli-nonequi

把四条前提和它们各自管哪一步汇总成表：

> [!note] 📘 Arzelà–Ascoli 定理四个条件各管什么
> | 条件 | 用在证明哪一步 | 去掉会怎样 | 反例 |
> |---|---|---|---|
> | $K$ 紧 | 造可数稠密集 $D$；逐点等度连续升一致；取有限代表点 $y_1, \dots, y_r$ | 质量或鼓包可以逃往无穷远，逐点收敛但不一致 | [[#^ce-ascoli-noncompact\|反例 1]]（$\mathbb{R}$ 上平移小帐篷） |
> | 逐点有界 | 第 1 步每点用 Bolzano–Weierstrass 抽子列 | 函数值跑到无穷大，抽不出收敛子列 | [[#^ce-ascoli-unbounded\|反例 2]]（$f_n \equiv n$） |
> | 等度连续 | 第 2、3 步把代表点上的收敛控制传给附近全部点 | 逐点极限可以变不连续，无法一致收敛 | [[#^ce-ascoli-nonequi\|反例 3]]（$[0, 1]$ 上 $x^n$） |
> | 取值在有限维 $\mathbb{K}^n$ | 第 1 步有界列用 Bolzano–Weierstrass 抽收敛子列 | 无穷维目标空间里有界不推相对紧 | 取 $K = \{0\}$，目标空间 $\bigl(C([0, 1], \mathbb{R}), \lVert\cdot\rVert_\infty\bigr)$，$f_n(0) := (t \mapsto t^n)$（由 [[#^ce-ascoli-nonequi\|反例 3]] 无收敛子列） |

对照四条前提后，把本节的证明主线与解题触发信号收拢如下。

> [!summary] 🔁 总结
> - **核心手法**：可数稠密集对角线抽子列 $\to$ 一致等度连续控制点间偏差 $\to$ 紧性有限代表点取最大阈值升为一致 Cauchy。
> - **什么时候想到它**：需要从一列连续函数里抽出一致收敛子列，或证明某个函数集合在 $C(K)$ 中相对紧时，立刻去查「定义域紧」「逐点有界」「等度连续」三件事。
> - **后面在哪再用**：紧接着用于把稠密集上的逐点收敛升级为一致收敛，以及证明积分算子的紧性。

### 2.3 推论与应用：从逐点到一致与积分算子紧性

如果一个等度连续的函数列已经知道在稠密集上逐点收敛，就不必再抽子列——整列自动在紧集上一致收敛。

> [!info] 📐 命题（等度连续加稠密集逐点收敛推出一致收敛）
> 设 $(K, d)$ 为紧度量空间，$(f_k)_{k\ge 1} \subset C(K, \mathbb{K}^n)$ 在 $K$ 上等度连续。若 $(f_k)$ 在 $K$ 的某个稠密子集 $D$ 上逐点收敛（特别地，若在 $K$ 上处处逐点收敛），则 $(f_k)$ 在 $K$ 上一致收敛，且极限函数属于 $C(K, \mathbb{K}^n)$。

^prop-equi-pointwise

**证明**：这正是 [[#^th-ascoli|Arzelà–Ascoli 定理]] 证明的第 2、3 步——因为整列 $(f_k)$ 已经在稠密集 $D$ 上逐点收敛，跳过第 1 步的对角线抽子列，直接用 $K$ 紧推出一致等度连续、在 $D$ 中取有限 $\delta$-网 $y_1, \dots, y_r$ 并令 $N = \max_s N_s$，三段三角不等式即证 $(f_k)$ 在 $K$ 上一致 Cauchy，从而一致收敛于某个 $f \in C(K, \mathbb{K}^n)$。$\blacksquare$

最后回接第 1 节的积分算子，用 [[#^th-ascoli|Arzelà–Ascoli 定理]] 证明连续核积分算子把单位球映成相对紧集，同时用 Volterra 算子把「相对紧不等于紧（像未必闭）」落到实处。

> [!example] 📝 例题 8（积分算子像的相对紧性与 Volterra 像的不闭性）
> 记 $B_1 := \{f \in C([0, 1], \mathbb{R}) : \lVert f\rVert_\infty \le 1\}$ 为单位闭球。
> 1. 对 [[#^ex-op-integral|例题 5]] 的连续核积分算子 $(Tf)(x) = \int_0^1 K(x, t)f(t)\,dt$（$K \in C([0, 1]^2, \mathbb{R})$），证明像集 $T(B_1)$ 在 $C([0, 1], \mathbb{R})$ 中相对紧。
> 2. 对 [[#^ex-op-integral|例题 5]] 的 Volterra 算子 $(Vf)(x) = \int_0^x f(t)\,dt$，证明 $V(B_1)$ 同样相对紧，但在 $C([0, 1], \mathbb{R})$ 中**不是闭集**。

^ex-ascoli-integral

> [!success]- 提示与答案
> **答案速览**：$T(B_1)$ 由 $\lVert Tf\rVert_\infty \le \lVert T\rVert$ 一致有界、由 $K$ 在 $[0, 1]^2$ 上一致连续得等度连续，故相对紧；$V(B_1)$ 有公共 Lipschitz 常数 $1$ 同样相对紧，但取 [[#^ex-op-weight|例题 3]] 中逼近 $\operatorname{sgn}(t - \frac{1}{2})$ 的 $f_n \in B_1$，$Vf_n$ 一致收敛到 $\lvert x - \frac{1}{2}\rvert - \frac{1}{2}$，它在 $\frac{1}{2}$ 处不可导，不在 $V(B_1)$ 内，故 $V(B_1)$ 不闭。
>
> **第 1 问**：逐条核对 [[#^th-ascoli|Arzelà–Ascoli 定理]] 的前提（定义域 $[0, 1]$ 紧；本题中 $K$ 专指积分核函数）：
>
> **一致有界（从而逐点有界）**：对任意 $f \in B_1$，有 $\lVert Tf\rVert_\infty \le \lVert T\rVert\lVert f\rVert_\infty \le \lVert T\rVert$。
>
> **等度连续**：$K$ 在紧正方形 $[0, 1]^2$ 上连续，故一致连续。任给 $\varepsilon > 0$，存在 $\delta > 0$，使只要 $\lvert x - y\rvert < \delta$ 就对一切 $t \in [0, 1]$ 有 $\lvert K(x, t) - K(y, t)\rvert < \varepsilon$。于是对一切 $f \in B_1$ 与 $\lvert x - y\rvert < \delta$，
>
> $$
> \lvert(Tf)(x) - (Tf)(y)\rvert \le \int_0^1 \lvert K(x, t) - K(y, t)\rvert\lvert f(t)\rvert\,dt < \varepsilon.
> $$
>
> 由 Arzelà–Ascoli 定理，$T(B_1)$ 在 $C([0, 1], \mathbb{R})$ 中相对紧（在泛函分析里，把有界集映成相对紧集的线性算子称为**紧算子**）。
>
> **第 2 问**：对 $V(B_1)$，任取 $f \in B_1$ 与 $x, y \in [0, 1]$，有 $\lVert Vf\rVert_\infty \le 1$（由 $\lVert V\rVert = 1$）且 $\lvert(Vf)(x) - (Vf)(y)\rvert = \left\lvert\int_y^x f(t)\,dt\right\rvert \le \lvert x - y\rvert$（公共 Lipschitz 常数 $1$，等度连续），由 Arzelà–Ascoli 定理知 $V(B_1)$ 相对紧。
>
> 证明 $V(B_1)$ 不闭：取 [[#^ex-op-weight|例题 3]] 中对应 $w(t) = t - \frac{1}{2}$ 的连续逼近列 $f_n(t) = \frac{t - 1/2}{\lvert t - 1/2\rvert + 1/n} \in B_1$，记分段连续函数 $s(t) := \operatorname{sgn}(t - \frac{1}{2})$，以及它的变上限积分
>
> $$
> g(x) := \int_0^x s(t)\,dt = \left\lvert x - \frac{1}{2}\right\rvert - \frac{1}{2} \in C([0, 1], \mathbb{R}).
> $$
>
> 对一切 $x \in [0, 1]$，换元 $u = \lvert t - \frac{1}{2}\rvert$ 计算总误差上界：
>
> $$
> \begin{aligned}
> \lvert(Vf_n)(x) - g(x)\rvert &\le \int_0^1 \lvert f_n(t) - s(t)\rvert\,dt = 2\int_0^{1/2} \left(1 - \frac{u}{u + 1/n}\right)du \\
> &= \frac{2}{n}\int_0^{1/2} \frac{du}{u + 1/n} = \frac{2}{n}\ln\!\left(1 + \frac{n}{2}\right) \xrightarrow{n\to\infty} 0.
> \end{aligned}
> $$
>
> 因此 $Vf_n \to g$ 在 $[0, 1]$ 上一致收敛，即 $g \in \overline{V(B_1)}$。但若 $g = Vf$ 对某个 $f \in C([0, 1], \mathbb{R})$ 成立，按微积分基本定理 $g$ 必须在 $[0, 1]$ 上处处可导，可 $g(x) = \lvert x - \frac{1}{2}\rvert - \frac{1}{2}$ 在 $x = \frac{1}{2}$ 处不可导，矛盾。故 $g \notin V(B_1)$，$V(B_1)$ 不闭，只能说相对紧。

在常微分方程里，[[EDO-2026-01-Cauchy问题与局部存在唯一性#^th-peano|EDO-2026-01 的 Peano 定理]]（该篇只陈述定理，未展开证明）正是对 Euler 折线列套用 Arzelà–Ascoli 定理，才在仅有连续性、没有 Lipschitz 条件时保证了局部解的存在。

前面第 2 节靠紧集上的一致性解决了函数列的抽子列问题。下面转回傅里叶级数：它独立于 Arzelà–Ascoli 定理，同样利用紧区间上的一致连续性，看对前 $n$ 个部分和取算术平均怎样压平振荡。

---

## 3 Fejér 定理

这一节回答：傅里叶部分和 $S_n(f)$ 仅凭连续性未必收敛、在跳跃点旁还会持续过冲时，对它们取算术平均（Cesàro 平均）为什么就能压平振荡并稳定收敛。

### 3.1 Cesàro 平均与 Fejér 核

> [!note] 📘 记号约定（沿用 10-02）
> 全节记号与卷积约定全部沿用 [[10-02-三角傅里叶级数与逐点收敛#2.1 Dirichlet 核的定义、闭式与图像|10-02 §2.1–§2.2]]：
> - $f : \mathbb{R} \to \mathbb{C}$ 为 $2\pi$-周期函数，且 $f\vert_{[-\pi, \pi]} \in \mathcal{R}_1([-\pi, \pi])$（除有限个奇点外局部黎曼可积且绝对可积）；
> - 傅里叶系数 $c_k(f) = \frac{1}{2\pi}\int_{-\pi}^\pi f(x)e^{-ikx}\,dx$；
> - Dirichlet 核 $D_k(t) = \sum_{j=-k}^k e^{ijt}$，当 $t \notin 2\pi\mathbb{Z}$ 时等于 $\frac{\sin((k + 1/2)t)}{\sin(t/2)}$，当 $t \in 2\pi\mathbb{Z}$ 时等于 $2k + 1$（[[10-02-三角傅里叶级数与逐点收敛#^def-10-16|10-02 Déf 10.16]]、[[10-02-三角傅里叶级数与逐点收敛#^prop-10-17|Prop 10.17]]）；
> - 周期卷积 $(f * g)(x) := \frac{1}{2\pi}\int_{-\pi}^\pi f(x - y)g(y)\,dy$，部分和 $S_k(f) = D_k * f$（[[10-02-三角傅里叶级数与逐点收敛#^prop-10-18|10-02 Prop 10.18]]）。

把前 $n$ 个部分和 $S_0(f), S_1(f), \dots, S_{n-1}(f)$ 取算术平均，卷积的线性性立刻把平均转嫁到核函数上。

> [!note] 📘 定义（Cesàro 平均与 Fejér 核，*moyenne de Cesàro / noyau de Fejér*）
> 对整数 $n \ge 1$，定义 $f$ 的第 $n$ 个 **Fejér 平均**（又称 Cesàro 平均）与第 $n$ 个 **Fejér 核**为
>
> $$
> \sigma_n(f) := \frac{1}{n}\sum_{k=0}^{n-1} S_k(f), \qquad F_n(t) := \frac{1}{n}\sum_{k=0}^{n-1} D_k(t) \qquad (t \in \mathbb{R}).
> $$
>
> 由 [[10-02-三角傅里叶级数与逐点收敛#^prop-10-18|10-02 Prop 10.18]]、线性性以及 $D_k$（从而 $F_n$）的偶性，立即得到卷积与对称半区间表示：
>
> $$
> \sigma_n(f)(x) = (f * F_n)(x) = \frac{1}{2\pi}\int_{-\pi}^\pi f(x - t)F_n(t)\,dt = \frac{1}{2\pi}\int_0^\pi \bigl(f(x + t) + f(x - t)\bigr)F_n(t)\,dt.
> $$

^def-fejer

（换教材时留意下标：有的书把平均定义为 $\frac{1}{n+1}\sum_{k=0}^n S_k(f)$，下标差 $1$，所有收敛结论完全相同。）

把 $S_k(f) = \sum_{\lvert j\rvert \le k} c_j(f)e^{ijx}$ 代入 $\sigma_n(f)$ 交换求和次序，频率 $j$（$\lvert j\rvert < n$）在 $k = \lvert j\rvert, \dots, n - 1$ 中共出现 $n - \lvert j\rvert$ 次，于是立即得到三角多项式写法：

$$
\sigma_n(f)(x) = \sum_{\lvert j\rvert < n}\left(1 - \frac{\lvert j\rvert}{n}\right)c_j(f)e^{ijx}.
$$

这个式子既表明 $\sigma_n(f)$ 是一个次数不超过 $n - 1$ 的三角多项式，也给出一种直观理解：它把高频项按线性三角形权重 $1 - \frac{\lvert j\rvert}{n}$ 温和地压小，而不是像 $S_n(f)$ 那样把 $\lvert j\rvert \le n$ 的项原样保留、之后一刀截断。

更关键的变化发生在核函数 $F_n$ 身上。用一次裂项相消，就能算出 $F_n$ 的闭式与三条决定性性质。

> [!info] 📐 命题（Fejér 核的闭式与三条好性质）
> 对任意整数 $n \ge 1$：
>
> **闭式与偶周期性**：$F_n$ 是 $2\pi$-周期的 $C^\infty$ 实值偶函数；当 $t \notin 2\pi\mathbb{Z}$ 时，
>
> $$
> F_n(t) = \frac{1}{n}\left(\frac{\sin(nt/2)}{\sin(t/2)}\right)^2,
> $$
>
> 当 $t \in 2\pi\mathbb{Z}$ 时，$F_n(t) = n$。
>
> **性质 1（非负性）**：对一切 $t \in \mathbb{R}$，有 $F_n(t) \ge 0$。
>
> **性质 2（单位总权重）**：$\frac{1}{2\pi}\int_{-\pi}^\pi F_n(t)\,dt = 1$，且由偶性 $\frac{1}{2\pi}\int_0^\pi F_n(t)\,dt = \frac{1}{2}$。
>
> **性质 3（尾部一致衰减）**：对任意 $\delta \in \,]0, \pi[$ 与一切 $\delta \le \lvert t\rvert \le \pi$，有
>
> $$
> 0 \le F_n(t) \le \frac{1}{n\sin^2(\delta/2)} \xrightarrow{n\to\infty} 0.
> $$

^prop-fejer-kernel

**证明**：偶性、周期性与平滑性直接继承自各 $D_k$。当 $t \in 2\pi\mathbb{Z}$ 时，$D_k(t) = 2k + 1$，故 $F_n(t) = \frac{1}{n}\sum_{k=0}^{n-1}(2k + 1) = \frac{n^2}{n} = n$。

当 $t \notin 2\pi\mathbb{Z}$ 时，利用积化和差 $2\sin\bigl((k + \tfrac{1}{2})t\bigr)\sin(t/2) = \cos(kt) - \cos\bigl((k + 1)t\bigr)$ 作裂项相消：

$$
\begin{aligned}
F_n(t) &= \frac{1}{n}\sum_{k=0}^{n-1}\frac{\sin\bigl((k + \tfrac{1}{2})t\bigr)}{\sin(t/2)}
= \frac{1}{2n\sin^2(t/2)}\sum_{k=0}^{n-1}\bigl(\cos(kt) - \cos\bigl((k + 1)t\bigr)\bigr) \\
&= \frac{1 - \cos(nt)}{2n\sin^2(t/2)} = \frac{2\sin^2(nt/2)}{2n\sin^2(t/2)} = \frac{1}{n}\left(\frac{\sin(nt/2)}{\sin(t/2)}\right)^2.
\end{aligned}
$$

平方直接给出性质 1（$F_n \ge 0$）。对 [[10-02-三角傅里叶级数与逐点收敛#^prop-10-17|10-02 Prop 10.17]] 中的 $\frac{1}{2\pi}\int_{-\pi}^\pi D_k(t)\,dt = 1$ 取算术平均即得性质 2。当 $\delta \le \lvert t\rvert \le \pi$ 时，$\sin(\lvert t\rvert/2) \ge \sin(\delta/2) > 0$ 且 $\sin^2(nt/2) \le 1$，代入闭式即得性质 3。$\blacksquare$

把 $n = 8$ 时的 Dirichlet 核 $D_8$ 与 Fejér 核 $F_8$ 并排画出来，就能一眼看清为什么取平均之后振荡明显减弱：

![[analyse-fejer-dirichlet-kernels.svg|760]]

看上面那张图：左栏的 $D_8$ 有大片浅红负半波，远处振幅由与 $n$ 无关的包络 $\pm 1/\sin(\lvert t\rvert/2)$ 决定，$n$ 再大也不会变小；右栏的 $F_8$ 从不落到横轴下方（闭式是一个平方），主峰之外有 $F_n(t) \le \frac{1}{n\sin^2(t/2)}$，$n$ 增大时压近 $0$。

### 3.2 Fejér 定理

凭借 $F_n$ 的三条性质，不需要任何 Dini 条件、不需要导数，只要函数在一点有左右极限（或处处连续），Fejér 平均就能收敛。

> [!tip] 💡 直白讲：非负核把近处变成非负加权平均，尾部自动压零省掉高频抵消
> 设 $f : \mathbb{R} \to \mathbb{C}$ 是 $2\pi$-周期函数，且 $f\vert_{[-\pi, \pi]} \in \mathcal{R}_1([-\pi, \pi])$。
>
> 因为 $F_n \ge 0$ 且半区间积分恒为 $\frac{1}{2}$，做误差估计时 $\lvert F_n\rvert = F_n$，近处只需对称差本身小（不再需要除 $t$ 后可积的 Dini 条件）；远处 $F_n(t) \le \frac{1}{n\sin^2(\delta/2)}$ 自己一致压向 $0$，不需要 Riemann–Lebesgue 引理，逐点情形甚至不需要 $f$ 有界。于是只要左右极限存在，$\sigma_n(f)(x)$ 就收敛到它们的平均；若 $f$ 处处连续，取与 $x$ 无关的 $\delta$，就得到整个 $\mathbb{R}$ 上的一致收敛。

> [!info] 📐 Fejér 定理（*Théorème de Fejér*）
> 设 $f : \mathbb{R} \to \mathbb{C}$ 为 $2\pi$-周期函数，且 $f\vert_{[-\pi, \pi]} \in \mathcal{R}_1([-\pi, \pi])$。
>
> **逐点收敛**：若 $f$ 在点 $x \in \mathbb{R}$ 处左右极限 $f(x^+), f(x^-)$ 均存在且有限，则
>
> $$
> \lim_{n\to\infty} \sigma_n(f)(x) = \frac{f(x^+) + f(x^-)}{2}.
> $$
>
> 特别地，若 $f$ 在 $x$ 处连续，则 $\lim_{n\to\infty}\sigma_n(f)(x) = f(x)$。
>
> **一致收敛**：若 $f \in C(\mathbb{R}, \mathbb{C})$（等价地，$f \in C([-\pi, \pi], \mathbb{C})$ 且 $f(-\pi) = f(\pi)$），则 $\sigma_n(f)$ 在 $\mathbb{R}$ 上一致收敛到 $f$，即 $\lVert\sigma_n(f) - f\rVert_\infty \xrightarrow{n\to\infty} 0$。

^th-fejer

> [!question] 🧭 入手
> - **最自然的想法**：完全沿用 [[10-02-三角傅里叶级数与逐点收敛#^th-10-28|10-02 Th 10.28]] 的对称差 $\psi_x(t) := f(x+t) - f(x^+) + f(x-t) - f(x^-)$ 与 $[0, \delta], [\delta, \pi]$ 两段切分，只是把 $D_n$ 换成 $F_n$，三条性质在证明里各管一段。
> - **为什么会这么想**：性质 2 把目标常数收进同一个积分 $\frac{1}{2\pi}\int_0^\pi \psi_x(t)F_n(t)\,dt$；性质 1（$F_n \ge 0$）让近处由 $\lvert\psi_x\rvert\lvert F_n\rvert = \lvert\psi_x\rvert F_n$ 提出 $\varepsilon$ 后总积分仍不超过 $\frac{1}{2}$；性质 3 则把远处直接压进 $\frac{1}{n\sin^2(\delta/2)} \to 0$。
> - **为什么不选别的路**：逐点情形不能改用 $\lVert f\rVert_\infty$ 控远处积分，因为 $\mathcal{R}_1$ 允许 $f$ 在远离 $x$ 处有无界但绝对可积的奇点，必须借 $\int_\delta^\pi \lvert\psi_x(t)\rvert\,dt < +\infty$ 控远处；到了第二条连续周期情形，$f$ 自动有界且一致连续，再用 $\lVert f\rVert_\infty$ 就能拿掉所有对 $x$ 的依赖，直接升级为一致收敛。

按下面四步骨架先试着自己写一遍，再展开核对：

1. 用性质 2 把误差写成 $\frac{1}{2\pi}\int_0^\pi \psi_x(t)F_n(t)\,dt$，在 $\delta \in \,]0, \pi[$ 处切成 $I_1, I_2$。
2. 逐点近处：由 $\psi_x(t) \to 0$ 定 $\delta$，借性质 1 与 2 得 $\lvert I_1\rvert \le \varepsilon/2$。
3. 逐点远处：固定 $\delta$，借性质 3 与 $\int_\delta^\pi \lvert\psi_x\rvert < \infty$ 取大 $n$ 得 $\lvert I_2\rvert < \varepsilon/2$。
4. 一致情形：借一致连续取公共 $\delta$，远处用 $\lvert\psi_x\rvert \le 4\lVert f\rVert_\infty$ 配 $\frac{\pi-\delta}{2\pi} \le \frac{1}{2}$ 得一致界。

> [!note]- 折叠证明：Fejér 定理（三条核性质各司其职）
> 沿用 [[10-02-三角傅里叶级数与逐点收敛#^th-10-28|10-02 Th 10.28]] 的记号，定义对称差
>
> $$
> \psi_x(t) := f(x + t) - f(x^+) + f(x - t) - f(x^-).
> $$
>
> **第 1 步（合并成误差积分并切分）**：由 [[#^prop-fejer-kernel|Fejér 核性质 2]]（$\frac{1}{2\pi}\int_0^\pi F_n(t)\,dt = \frac{1}{2}$）与 [[#^def-fejer|Fejér 平均的对称表示]]，相减得
>
> $$
> \sigma_n(f)(x) - \frac{f(x^+) + f(x^-)}{2} = \frac{1}{2\pi}\int_0^\pi \psi_x(t)F_n(t)\,dt.
> $$
>
> 对任意 $\delta \in \,]0, \pi[$，把积分切成近处 $I_1 := \frac{1}{2\pi}\int_0^\delta \psi_x(t)F_n(t)\,dt$ 与远处 $I_2 := \frac{1}{2\pi}\int_\delta^\pi \psi_x(t)F_n(t)\,dt$。
>
> **第 2 步（证逐点收敛：近处用性质 1 + 2）**：任给 $\varepsilon > 0$。由左右极限存在，当 $t \to 0^+$ 时 $f(x + t) - f(x^+) \to 0$ 且 $f(x - t) - f(x^-) \to 0$，故 $\lim_{t\to 0^+} \psi_x(t) = 0$。取与 $n$ 无关的 $\delta \in \,]0, \pi[$，使对一切 $t \in \,]0, \delta]$ 有 $\lvert\psi_x(t)\rvert < \varepsilon$。
>
> 利用性质 1（$F_n(t) \ge 0$，故 $\lvert F_n(t)\rvert = F_n(t)$）和性质 2，对**一切** $n \ge 1$ 有
>
> $$
> \lvert I_1\rvert \le \frac{1}{2\pi}\int_0^\delta \lvert\psi_x(t)\rvert F_n(t)\,dt \le \varepsilon\cdot\frac{1}{2\pi}\int_0^\delta F_n(t)\,dt \le \varepsilon\cdot\frac{1}{2\pi}\int_0^\pi F_n(t)\,dt = \frac{\varepsilon}{2}.
> $$
>
> **第 3 步（证逐点收敛：远处用性质 3 + 绝对可积）**：保持上面的 $\delta$ 不动。因为 $f$ 是 $2\pi$-周期且 $f\vert_{[-\pi, \pi]} \in \mathcal{R}_1([-\pi, \pi])$，常数
>
> $$
> M_x := \frac{1}{2\pi}\int_\delta^\pi \lvert\psi_x(t)\rvert\,dt \le \frac{1}{2\pi}\int_{-\pi}^\pi \lvert f(u)\rvert\,du + \frac{\lvert f(x^+)\rvert + \lvert f(x^-)\rvert}{2} < +\infty
> $$
>
> 有限且与 $n$ 无关（其中 $\int_\delta^\pi \lvert f(x \pm t)\rvert\,dt$ 换元后分别落在同一周期 $[x - \pi, x + \pi]$ 的两个不相交子区间 $[x + \delta, x + \pi]$ 与 $[x - \pi, x - \delta]$ 上，相加不超过整周期积分）。应用性质 3（$[\delta, \pi]$ 上 $0 \le F_n(t) \le \frac{1}{n\sin^2(\delta/2)}$），得
>
> $$
> \lvert I_2\rvert \le \frac{1}{2\pi}\int_\delta^\pi \lvert\psi_x(t)\rvert F_n(t)\,dt \le \frac{M_x}{n\sin^2(\delta/2)} \xrightarrow{n\to\infty} 0.
> $$
>
> 取 $N$ 使 $n \ge N$ 时 $\lvert I_2\rvert < \frac{\varepsilon}{2}$，则 $\left\lvert\sigma_n(f)(x) - \frac{f(x^+) + f(x^-)}{2}\right\rvert \le \lvert I_1\rvert + \lvert I_2\rvert < \varepsilon$。逐点收敛得证。
>
> **第 4 步（证一致收敛）**：设 $f \in C(\mathbb{R}, \mathbb{C})$ 且 $2\pi$-周期，则 $f(x^+) = f(x^-) = f(x)$，$\psi_x(t) = f(x + t) - f(x) + f(x - t) - f(x)$。因为 $f$ 在紧集 $[-\pi, \pi]$ 上连续且以 $2\pi$ 为周期，它在整个 $\mathbb{R}$ 上一致连续且有界（$\lVert f\rVert_\infty = \max_{u\in[-\pi, \pi]}\lvert f(u)\rvert < +\infty$）。
>
> 任给 $\varepsilon > 0$，由一致连续性存在**与 $x$ 无关**的 $\delta \in \,]0, \pi[$，使 $\lvert t\rvert \le \delta$ 时对一切 $x \in \mathbb{R}$ 有 $\lvert f(x \pm t) - f(x)\rvert < \frac{\varepsilon}{2}$，从而 $\lvert\psi_x(t)\rvert < \varepsilon$。近处同第 2 步得 $\lvert I_1\rvert \le \frac{\varepsilon}{2}$（对一切 $x, n$ 一致成立）。
>
> 远处对一切 $x \in \mathbb{R}$ 与 $t \in [\delta, \pi]$ 有 $\lvert\psi_x(t)\rvert \le 4\lVert f\rVert_\infty$，结合性质 3 与区间长度估计 $\frac{\pi - \delta}{2\pi} \le \frac{1}{2}$，得与 $x$ 无关的一致界：
>
> $$
> \lvert I_2\rvert \le \frac{1}{2\pi}\int_\delta^\pi 4\lVert f\rVert_\infty\cdot\frac{1}{n\sin^2(\delta/2)}\,dt = \frac{4\lVert f\rVert_\infty(\pi - \delta)}{2\pi n\sin^2(\delta/2)} \le \frac{2\lVert f\rVert_\infty}{n\sin^2(\delta/2)}.
> $$
>
> 若改用整周期式 $\sigma_n(f)(x) - f(x) = \frac{1}{2\pi}\int_{-\pi}^\pi (f(x-t) - f(x))F_n(t)\,dt$ 配 $\lvert f(x-t) - f(x)\rvert \le 2\lVert f\rVert_\infty$，也得同一上界。取与 $x$ 无关的 $N$ 使 $n \ge N$ 时右端小于 $\frac{\varepsilon}{2}$，即对一切 $x \in \mathbb{R}$ 有 $\lvert\sigma_n(f)(x) - f(x)\rvert < \varepsilon$，从而 $\lVert\sigma_n(f) - f\rVert_\infty \le \varepsilon$。$\blacksquare$

> [!tip] 理解与使用 Fejér 定理的两个易错点
> - **逐点收敛并不要求 $f$ 有界**：证明第 3 步只用到了全局绝对可积 $f\vert_{[-\pi, \pi]} \in \mathcal{R}_1([-\pi, \pi])$；把 $\lvert\psi_x\rvert$ 放成 $4\lVert f\rVert_\infty$ 只用于第二条「连续周期函数的一致收敛」。
> - **不要把 $\sigma_n(f)$ 收敛误记成 $S_n(f)$ 收敛**：Fejér 定理保证的是前 $n$ 个部分和的**算术平均** $\sigma_n(f)$ 收敛；连续周期函数自身的傅里叶级数部分和 $S_n(f)$ 依然可以在某点发散（见 [[10-02-三角傅里叶级数与逐点收敛#^th-10-28|10-02 Th 10.28]] 提及的 du Bois-Reymond 反例）。

> [!summary] 🔁 总结
> - **核心手法**：切分 $[0, \delta]$ 与 $[\delta, \pi]$，用 $F_n \ge 0$、总积分为 $1$、尾部 $O(1/n)$ 一致衰减三条性质各收一段，省去 Dini 条件与 Riemann–Lebesgue 引理。
> - **什么时候想到它**：需要不依赖导数就用三角多项式一致逼近连续周期函数，或者已经知道某点傅里叶级数收敛、想直接认出它的和时，立刻用 Fejér 定理。
> - **后面在哪再用**：紧接着推出认极限的单向推论、Weierstrass 逼近的第二证法与连续周期函数的平方平均收敛。

### 3.3 推论、四定理对照与典型应用

由基础分析里的 Cesàro 均值定理：若数列 $(u_k)_{k\ge 0}$ 收敛到极限 $L$，则它的算术平均 $\frac{1}{n}\sum_{k=0}^{n-1} u_k$ 必收敛到同一个 $L$。把它直接套到 $u_k = S_k(f)(x)$ 上，就得到做求和题最顺手的单向推论。

> [!info] 📐 推论（若部分和收敛，极限只能是左右极限的平均值）
> 设 $f : \mathbb{R} \to \mathbb{C}$ 为 $2\pi$-周期函数，$f\vert_{[-\pi, \pi]} \in \mathcal{R}_1([-\pi, \pi])$，且在点 $x$ 处左右极限 $f(x^+), f(x^-)$ 均存在且有限。若傅里叶级数的部分和 $S_n(f)(x)$ **已经收敛**，则其极限必然等于 $\frac{f(x^+) + f(x^-)}{2}$；特别地，若 $f$ 在 $x$ 处连续且 $S_n(f)(x)$ 收敛，则 $\lim_{n\to\infty} S_n(f)(x) = f(x)$。

^cor-fejer-limit

**证明**：设 $S_k(f)(x) \to L$。由 Cesàro 均值定理得 $\sigma_n(f)(x) \to L$；又由 [[#^th-fejer|Fejér 定理]] 知 $\sigma_n(f)(x) \to \frac{f(x^+) + f(x^-)}{2}$，故 $L = \frac{f(x^+) + f(x^-)}{2}$。$\blacksquare$

> [!tip] 推论的方向只有这一个
> - **$\sigma_n$ 收敛推不出 $S_n$ 收敛**：取交错数列 $u_k = (-1)^k$，它的算术平均 $\frac{1}{n}\sum_{k=0}^{n-1}(-1)^k \in \{0, \frac{1}{n}\}$ 趋于 $0$，数列本身却发散；同理，连续周期函数的 $\sigma_n(f)$ 一致收敛，但 $S_n(f)$ 仍可能在某点发散。

Fejér 定理还立即给出 [[10-03-傅里叶系数的衰减与三角系的完备性#^cor-10-32|10-03 Cor 10.32]]（Weierstrass 三角多项式逼近）的第二证法：三角多项式列 $\sigma_n(f)$ 直接一致收敛到连续 $2\pi$-周期函数 $f$。

仍设 $f$ 是连续的 $2\pi$-周期函数，记 $\lVert g\rVert_2 := \bigl(\int_{-\pi}^\pi \lvert g(x)\rvert^2\,dx\bigr)^{1/2}$。因 $\sigma_n(f)$ 是次数不超过 $n - 1$ 的三角多项式，由 [[10-01-内积空间中的傅里叶系数与完备正交系#^prop-10-4|10-01 Prop 10.4]] 中 $S_{n-1}(f)$ 在同阶三角多项式里的最佳平方逼近性质，立得

$$
\lVert f - S_{n-1}(f)\rVert_2 \le \lVert f - \sigma_n(f)\rVert_2 \le \sqrt{2\pi}\,\lVert f - \sigma_n(f)\rVert_\infty \xrightarrow{n\to\infty} 0.
$$

再结合连续周期函数在 $\mathcal{R}_2([-\pi, \pi])$ 中的稠密性，即可推出一般 $\mathcal{R}_2$ 函数的平方平均收敛。

把本课程学过的四条傅里叶级数收敛定理放进一张对照表，遇到收敛题时先对号入座：

> [!note] 📘 傅里叶级数四条收敛定理对照
> | 定理 | 要什么条件 | 能得到什么 | 不能得到什么 |
> |---|---|---|---|
> | **Dini 逐点** | $2\pi$-周期、$\mathcal{R}_1$，且在 $x$ 处满足 Dini 条件（如分段 $C^1$） | $S_n(f)(x) \to \frac{f(x^+)+f(x^-)}{2}$ | 不给一致收敛；单凭连续推不出 Dini 条件 |
> | **平方平均** | $f \in \mathcal{R}_2([-\pi, \pi])$ | $\lVert S_n(f) - f\rVert_2 \to 0$ | 推不出逐点收敛，也推不出一致收敛 |
> | **一致收敛** | $f \in C^{m-1}([-\pi, \pi])$，$f^{(j)}(-\pi) = f^{(j)}(\pi)$（$0 \le j \le m - 1$，含 $f$ 本身），$f^{(m)}$ 分段连续（$m \ge 1$） | $S_n(f) \to f$ 绝对且一致收敛，附截断误差界 $o(n^{-(m-1/2)})$ | 仅有连续且首尾相接（缺导数分段连续）时套不上 |
> | **Fejér** | $2\pi$-周期、$\mathcal{R}_1$；在 $x$ 处有左右极限，或在 $\mathbb{R}$ 上连续 | $\sigma_n(f)(x) \to \frac{f(x^+)+f(x^-)}{2}$；在 $\mathbb{R}$ 上连续时 $\sigma_n(f) \to f$ 一致收敛 | 推不出 $S_n(f)$ 收敛 |
>
> 出处：Dini 逐点见 [[10-02-三角傅里叶级数与逐点收敛#^th-10-28|10-02 Th 10.28]]；平方平均见 [[10-03-傅里叶系数的衰减与三角系的完备性#^th-10-34|10-03 Th 10.34]]，配套的能量等式 $\frac{1}{2\pi}\lVert f\rVert_2^2 = \sum\lvert c_k\rvert^2$ 见 [[10-03-傅里叶系数的衰减与三角系的完备性#^prop-10-35|10-03 Prop 10.35]]；一致收敛见 [[10-03-傅里叶系数的衰减与三角系的完备性#^th-10-31|10-03 Th 10.31]]；Fejér 见 [[#^th-fejer|本节定理]]。
>
> Fejér 定理本身推不出 $S_n(f)$ 收敛，但若已另外证明 $S_n(f)(x)$ 收敛，可用 [[#^cor-fejer-limit|本节推论]] 认出极限。

在跳跃间断点附近，Fejér 平均和部分和的视觉差别非常鲜明。把方波 $f(x) = \operatorname{sgn}(x)$（按 $2\pi$ 周期延拓）与它的 $S_{15}$、$\sigma_{16}$ 画在同一张图上：

![[analyse-fejer-square-wave.svg|760]]

看上面那张图：蓝色部分和 $S_{15}$ 在原点右侧冲到约 $1.18$（Gibbs 过冲），而橙色 Fejér 平均 $\sigma_{16}$ 全程平滑且峰值仅约 $0.96 \le 1$。这不是巧合——由 $F_n \ge 0$ 与 $\frac{1}{2\pi}\int_{-\pi}^\pi F_n = 1$，当 $f$ 取实值且 $m \le f(t) \le M$ 处处成立时，乘以 $F_n(t)$ 积分立刻得 $m \le \sigma_n(f)(x) \le M$，Fejér 平均永远不会越出原函数的上下界。

下面先练一道「先判级数收敛再求和」的典型计算题。

> [!example] 📝 例题 9（已知收敛，用 Fejér 推论求 Leibniz 级数和）
> 设 $f$ 为 $2\pi$-周期方波，在 $]-\pi, \pi[$ 上取 $f(x) = \operatorname{sgn}(x)$，且 $f(0) = f(\pi) = 0$。写出 $f$ 的傅里叶级数，不验证 Dini 条件，仅用交错级数判别法与 [[#^cor-fejer-limit|Fejér 推论]] 计算 $\sum_{k=0}^\infty \frac{(-1)^k}{2k + 1}$。

^ex-fejer-sum

> [!success]- 提示与答案
> **答案速览**：$f \sim \frac{4}{\pi}\sum_{k=0}^\infty \frac{\sin((2k+1)x)}{2k+1}$；在 $x = \frac{\pi}{2}$ 处由交错级数判别法知部分和收敛，由 Fejér 推论其和等于 $f(\frac{\pi}{2}) = 1$，于是 $\sum_{k=0}^\infty \frac{(-1)^k}{2k + 1} = \frac{\pi}{4}$。
>
> 改用实余弦-正弦系数 $a_m(f) = \frac{1}{\pi}\int_{-\pi}^\pi f(x)\cos(mx)\,dx$、$b_m(f) = \frac{1}{\pi}\int_{-\pi}^\pi f(x)\sin(mx)\,dx$（见 [[10-02-三角傅里叶级数与逐点收敛#1.1 形式三角级数、三角多项式与收敛方式|10-02 §1.1]]）。因 $f$ 为奇函数，$a_m(f) = 0$（$m \ge 0$）。对 $m \ge 1$，
>
> $$
> b_m(f) = \frac{2}{\pi}\int_0^\pi \sin(mx)\,dx = \frac{2(1 - (-1)^m)}{\pi m} = \begin{cases} \dfrac{4}{\pi m}, & m = 2k + 1\text{ 为奇数}, \\ 0, & m\text{ 为偶数}. \end{cases}
> $$
>
> 于是 $f$ 的傅里叶级数为 $\frac{4}{\pi}\sum_{k=0}^\infty \frac{\sin((2k + 1)x)}{2k + 1}$。在 $x = \frac{\pi}{2}$ 处，$\sin\bigl((2k + 1)\frac{\pi}{2}\bigr) = (-1)^k$，级数化为
>
> $$
> \frac{4}{\pi}\sum_{k=0}^\infty \frac{(-1)^k}{2k + 1}.
> $$
>
> 因为 $\frac{1}{2k + 1}$ 单调递减趋于 $0$，按交错级数判别法（Leibniz 准则），该级数在 $x = \frac{\pi}{2}$ 处**收敛**，即部分和 $S_n(f)(\frac{\pi}{2})$ 存在有限极限（因偶数项全为 $0$，有 $S_{2K+2}(f)(\frac{\pi}{2}) = S_{2K+1}(f)(\frac{\pi}{2})$，整列收敛到同一极限）。又 $f$ 在 $x = \frac{\pi}{2}$ 处连续且 $f(\frac{\pi}{2}) = 1$，由 [[#^cor-fejer-limit|Fejér 推论]] 立得
>
> $$
> \frac{4}{\pi}\sum_{k=0}^\infty \frac{(-1)^k}{2k + 1} = 1 \implies \sum_{k=0}^\infty \frac{(-1)^k}{2k + 1} = \frac{\pi}{4}.
> $$
>
> 对照 [[10-02-三角傅里叶级数与逐点收敛#5.1 锯齿波与 Leibniz 级数|10-02 §5.1]] 用锯齿波加 Dini 判别法得到的同一个和：这里绕过了 Dini 条件检查，代价是要先用别的方法确认级数本身确实收敛。

下一题是经典的「非负傅里叶系数推出一致收敛」证明题，同时用到 Fejér 定理与推论。

> [!example] 📝 例题 10（非负傅里叶系数推出一致收敛）
> 设 $f \in C(\mathbb{R}, \mathbb{C})$ 是 $2\pi$-周期函数，且它的所有复傅里叶系数满足 $c_k(f) \ge 0$（$\forall k \in \mathbb{Z}$）。证明：级数 $\sum_{k\in\mathbb{Z}} c_k(f)$ 收敛，且傅里叶级数 $S_n(f)$ 在 $\mathbb{R}$ 上一致收敛到 $f$。

^ex-fejer-positive

> [!success]- 提示与答案
> **答案速览**：利用 $c_k \ge 0$ 与 $\sigma_n(f)(0) \le \lVert f\rVert_\infty$，先固定截断阶数 $m$ 再令 $n \to \infty$ 得 $\sum_{\lvert k\rvert\le m} c_k \le \lVert f\rVert_\infty$，从而 $\sum c_k < \infty$；再由 Weierstrass M 判别法得 $S_n(f)$ 一致收敛，最后由 [[#^cor-fejer-limit|Fejér 推论]] 认出极限就是 $f$。
>
> **第 1 步（证明 $\sum_{k\in\mathbb{Z}} c_k(f) < +\infty$）**：任取正整数 $m$，对一切整数 $n > m$，考察 $\sigma_n(f)$ 在 $x = 0$ 处的值。因为所有 $c_k(f) \ge 0$ 且系数权重 $1 - \frac{\lvert k\rvert}{n} \ge 0$，舍去 $m < \lvert k\rvert < n$ 的非负项不会把和变大：
>
> $$
> \sum_{\lvert k\rvert \le m} \left(1 - \frac{\lvert k\rvert}{n}\right)c_k(f) \le \sum_{\lvert k\rvert < n} \left(1 - \frac{\lvert k\rvert}{n}\right)c_k(f) = \sigma_n(f)(0).
> $$
>
> 另一方面，由 $c_k(f) \ge 0$ 知 $\sigma_n(f)(0) \ge 0$；再由 $F_n \ge 0$ 与 $\frac{1}{2\pi}\int_{-\pi}^\pi F_n = 1$ 得 $\sigma_n(f)(0) \le \lvert\sigma_n(f)(0)\rvert \le \lVert f\rVert_\infty$（也可由 [[#^th-fejer|Fejér 定理]] 得 $\sigma_n(f)(0) \to f(0)$，同样有界）。保持 $m$ 固定，令 $n \to \infty$，左端有限项中每一项的系数 $1 - \frac{\lvert k\rvert}{n} \to 1$，于是得到
>
> $$
> \sum_{\lvert k\rvert \le m} c_k(f) \le \lVert f\rVert_\infty \qquad (\forall m \ge 1).
> $$
>
> 非负级数的对称部分和有上界，故 $\sum_{k\in\mathbb{Z}} c_k(f) < +\infty$。
>
> **第 2 步（一致收敛并认出极限为 $f$）**：对一切 $x \in \mathbb{R}$ 与 $k \in \mathbb{Z}$，有 $\lvert c_k(f)e^{ikx}\rvert = c_k(f)$。因 $\sum_{k\in\mathbb{Z}} c_k(f) < +\infty$，由 Weierstrass M 判别法，部分和 $S_n(f)(x) = \sum_{\lvert k\rvert \le n} c_k(f)e^{ikx}$ 在 $\mathbb{R}$ 上一致收敛到某个连续函数 $g$。
>
> 特别地，在每一点 $x \in \mathbb{R}$ 处 $S_n(f)(x) \to g(x)$ 已收敛；而 $f$ 在 $x$ 处连续，由 [[#^cor-fejer-limit|Fejér 推论]] 必有 $g(x) = f(x)$。因此 $S_n(f)$ 在 $\mathbb{R}$ 上一致收敛到 $f$。

前面三节处理了线性算子与函数级数。现在回到多元微积分——若要在等式约束下求函数的最值（例如回头重算第 1 节的 $\lVert A\rVert_2^2 = \max_{\lVert x\rVert_2 = 1} x^T A^T A x$），需要 Lagrange 乘子法。

---

## 4 条件极值与 Lagrange 乘子法

这一节回答：当变量受到 $k$ 个等式约束 $g_1(x) = \dots = g_k(x) = 0$ 限制时，约束梯度线性无关的极值点必须满足什么一阶方程组、怎样做二阶判别，以及求条件最值时怎样不漏掉奇异点。

> [!note] 📘 本节记号约定
> - $U \subset \mathbb{R}^m$ 为开集，$1 \le k < m$；目标函数 $f : U \to \mathbb{R}$，约束映射 $g = (g_1, \dots, g_k) : U \to \mathbb{R}^k$；
> - 约束集 $S := \{x \in U : g(x) = 0\}$，候选点记作 $a \in S$；
> - $Dg(a)$ 为 $k \times m$ 雅可比矩阵（第 $j$ 行为 $\nabla g_j(a)^T$）；在约束梯度线性无关的正则点（$\operatorname{rank} Dg(a) = k$）处，切空间定义为 $T_a S := \ker Dg(a) = \{v \in \mathbb{R}^m : \forall j,\ \nabla g_j(a)\cdot v = 0\}$（该记号只在正则点使用）。

### 4.1 约束集的切方向引理

在 [[11-05-局部逆映射定理与微分同胚#2.1 水平集的切超平面|11-05 §2.1]] 中，[[11-05-局部逆映射定理与微分同胚#^ex-11-4-4|Exemple 11.4.4]] 只处理了单个约束方程（$k = 1$）的情形。为了证明一般 $k$ 个约束的 Lagrange 乘子定理，先用 [[11-04-隐函数定理-二元与多元及证明#^th-11-4-3|11-04 Th 11.4.3]]（多元隐函数定理）证出：只要 $k$ 个约束梯度线性无关，核空间 $\ker Dg(a)$ 里的每一个方向，都能由一条留在 $S$ 上的 $C^1$ 曲线走出来。

> [!info] 📐 引理（切方向的存在性，*existence de courbes tangentes*）
> 设 $U \subset \mathbb{R}^m$ 为开集，$1 \le k < m$，$g = (g_1, \dots, g_k) \in C^1(U, \mathbb{R}^k)$，$a \in S = \{x \in U : g(x) = 0\}$。若 $\nabla g_1(a), \dots, \nabla g_k(a)$ 线性无关（即 $\operatorname{rank} Dg(a) = k$），则对任意 $v \in \ker Dg(a)$，存在 $\eta > 0$ 与 $C^1$ 曲线 $r : \,]-\eta, \eta[\, \to U$，使得
>
> $$
> r(t) \in S \quad (\forall t \in \,]-\eta, \eta[), \qquad r(0) = a, \qquad r'(0) = v.
> $$

^lem-tangent-path

**证明**：因 $\operatorname{rank} Dg(a) = k$，适当重排坐标使变量拆成 $x = (y, z) \in \mathbb{R}^{m-k} \times \mathbb{R}^k$（$a = (y_0, z_0)$、$v = (v_y, v_z)$）且 $k \times k$ 方块 $D_z g(a)$ 可逆。

由 [[11-04-隐函数定理-二元与多元及证明#^th-11-4-3|11-04 Th 11.4.3]]（多元隐函数定理），存在开球 $V = B(y_0, \delta)$ 与邻域 $W$（$V \times W \subset U$）及唯一的 $C^1$ 映射 $\varphi : V \to W$，使 $\varphi(y_0) = z_0$、$g(y, \varphi(y)) \equiv 0$ 且

$$
D\varphi(y_0) = -\bigl[D_z g(a)\bigr]^{-1} D_y g(a).
$$

取 $\eta > 0$ 足够小，使 $\lvert t\rvert < \eta$ 时 $y_0 + t v_y \in V$，定义 $C^1$ 曲线

$$
r(t) := \bigl(y_0 + t v_y,\ \varphi(y_0 + t v_y)\bigr) \qquad (t \in \,]-\eta, \eta[).
$$

显然 $r(t) \in S$ 且 $r(0) = (y_0, \varphi(y_0)) = a$。由 $v \in \ker Dg(a)$ 得 $D_y g(a)v_y + D_z g(a)v_z = 0$，左乘 $[D_z g(a)]^{-1}$ 得 $v_z = -[D_z g(a)]^{-1}D_y g(a)v_y = D\varphi(y_0)v_y$。按链式法则求导即得

$$
r'(0) = \bigl(v_y,\ D\varphi(y_0)v_y\bigr) = (v_y, v_z) = v.\quad \blacksquare
$$

### 4.2 Lagrange 乘子定理

有了切方向引理，就能直接推出条件极值的一阶必要条件。先看几何画面。

> [!tip] 💡 直白讲：沿约束能走的切方向上，$f$ 的一阶变化率都是 $0$
> 设 $f, g \in C^1$，在约束点 $a \in S$ 处 $k$ 个约束梯度**线性无关**，且 $a$ 是 $f\vert_S$ 的局部极值点。如果目标函数的梯度 $\nabla f(a)$ 沿着某个切方向 $v \in T_a S$ 还有非零分量，那么沿 $S$ 上一条在 $a$ 处速度为 $v$ 的曲线往前走和往后走，$f$ 一侧变大、一侧变小，这与 $a$ 是极值点矛盾。
>
> 所以 $\nabla f(a)$ 必须垂直于整个切空间 $T_a S = \ker Dg(a)$。在几何上（$\nabla f(a) \ne 0$ 时），单个约束下就是目标函数的等高线与约束曲面在 $a$ 处相切，多个约束（$k \ge 2$）下则是等高面的切空间包含 $T_a S$；代数上，$\nabla f(a)$ 必须落在各约束梯度 $\nabla g_1(a), \dots, \nabla g_k(a)$ 张成的法空间里。

以目标函数 $f(x, y) = xy$ 为例，在椭圆 $S : \frac{x^2}{8} + \frac{y^2}{2} = 1$ 上拖动橙色点 $P$（或下方角度滑块），观察过 $P$ 的等高线 $xy = f(P)$（$P$ 落在坐标轴上时退化为两条坐标轴，其余位置为双曲线）何时与椭圆相切，以及 $\nabla f(P)$ 沿单位切向量 $T$ 的方向导数 $D_T f(P) := \nabla f(P)\cdot T$ 怎样在临界点处归零并变号。

```widget
src: Attachments/widgets/analyse-lagrange-tangency.html
static: Attachments/analyse-lagrange-tangency.svg
title: 沿椭圆移动时，梯度切向分量怎样归零
```

为了把线性组合写成统一的求偏导格式，本篇统一用**减号**定义 **Lagrange 函数**（*fonction de Lagrange*）：

$$
L(x, \lambda) := f(x) - \sum_{j=1}^k \lambda_j g_j(x) \qquad (x \in U,\ \lambda = (\lambda_1, \dots, \lambda_k) \in \mathbb{R}^k).
$$

（部分教材写成加号 $f + \sum \lambda_j g_j$，乘子 $\lambda$ 仅差一个负号，解出的候选点 $a$ 完全相同。）

> [!info] 📐 Lagrange 乘子定理（*Théorème des multiplicateurs de Lagrange*）
> 设 $U \subset \mathbb{R}^m$ 为开集，$1 \le k < m$，$f \in C^1(U, \mathbb{R})$，$g = (g_1, \dots, g_k) \in C^1(U, \mathbb{R}^k)$，约束集 $S = \{x \in U : g(x) = 0\}$。若 $a \in S$ 是 $f\vert_S$ 的局部极值点，且 $\nabla g_1(a), \dots, \nabla g_k(a)$ 线性无关，则存在**唯一**的 $\lambda = (\lambda_1, \dots, \lambda_k) \in \mathbb{R}^k$，使得
>
> $$
> \nabla f(a) = \sum_{j=1}^k \lambda_j \nabla g_j(a),
> $$
>
> 等价地，$(a, \lambda)$ 是 Lagrange 函数 $L(x, \lambda) = f(x) - \sum_{j=1}^k \lambda_j g_j(x)$ 的临界点，即满足 $\nabla_x L(a, \lambda) = 0$ 与 $\nabla_\lambda L(a, \lambda) = -g(a) = 0$。

^th-lagrange

> [!question] 🧭 入手
> - **最自然的想法**：对每个切向量 $v \in \ker Dg(a)$，先借 [[#^lem-tangent-path|切方向引理]] 造出 $S$ 上的 $C^1$ 曲线 $r(t)$，把多元条件极值压回一元函数 $f \circ r$ 在 $t = 0$ 处的极值，推出 $\nabla f(a) \perp \ker Dg(a)$；再用线性代数正交补恒等式 $(\ker Dg(a))^\perp = \operatorname{span}\{\nabla g_1(a), \dots, \nabla g_k(a)\}$ 得到线性组合，由线性无关得 $\lambda$ 唯一。
> - **为什么会这么想**：在约束集 $S$ 上，点不能随意往所有方向移动，只能沿落在 $S$ 里的曲线动，所以一阶条件只能管到切空间里的方向；而 $\ker Dg(a)$ 定义本身就是全部 $\nabla g_j(a)$ 的公共正交补，把「垂直于正交补」翻回原张成子空间，直接给出乘子方程。
> - **为什么不选别的路**：也可以在局部图像 $z = \varphi(y)$ 上直接对无约束函数 $h(y) = f(y, \varphi(y))$ 求导，令 $D_y f + D_z f \cdot D\varphi = 0$，再代入 $D\varphi = -(D_z g)^{-1}D_y g$ 并令 $\lambda^T := D_z f(a)[D_z g(a)]^{-1}$ 验证 $\nabla f(a) = \sum \lambda_j \nabla g_j(a)$——这条路同样走得通（下一节证二阶条件正是用它）。这里先抽离切方向引理，能把「$\nabla f \perp T_a S$」的几何关系摆在最显眼的位置。

照下面三行骨架先自己默写一遍，再展开完整证明：

1. 对任意 $v \in \ker Dg(a)$，由 [[#^lem-tangent-path|切方向引理]] 取 $S$ 上曲线 $r(t)$ 满足 $r(0) = a, r'(0) = v$，由 $f \circ r$ 在 $0$ 取极值得 $\nabla f(a)\cdot v = 0$。
2. 记 $W := \operatorname{span}\{\nabla g_1(a), \dots, \nabla g_k(a)\}$，由 $\ker Dg(a) = W^\perp$ 与有限维正交补性质 $(W^\perp)^\perp = W$，得 $\nabla f(a) \in W$。
3. 写出 $\nabla f(a) = \sum_{j=1}^k \lambda_j \nabla g_j(a)$，并由 $\nabla g_1(a), \dots, \nabla g_k(a)$ 线性无关推出系数 $\lambda$ 唯一。

> [!note]- 折叠证明：Lagrange 乘子定理
> **第 1 步（$\nabla f(a)$ 垂直于切空间 $\ker Dg(a)$）**：任取 $v \in \ker Dg(a)$。因 $\nabla g_1(a), \dots, \nabla g_k(a)$ 线性无关，由 [[#^lem-tangent-path|切方向引理]]，存在 $\eta > 0$ 与 $S$ 上的 $C^1$ 曲线 $r : \,]-\eta, \eta[\, \to U$，满足 $r(0) = a$ 与 $r'(0) = v$。
>
> 考察一元复合函数 $\phi(t) := f(r(t))$（$t \in \,]-\eta, \eta[$）。因为 $a$ 是 $f\vert_S$ 的局部极值点且 $r(t) \in S$ 连续趋于 $a$，故 $t = 0$ 是 $\phi$ 的局部极值点。由一元 Fermat 定理与多元链式法则，得
>
> $$
> 0 = \phi'(0) = Df(a)[r'(0)] = \nabla f(a)\cdot v.
> $$
>
> 因 $v \in \ker Dg(a)$ 任意，故 $\nabla f(a) \in (\ker Dg(a))^\perp$。
>
> **第 2 步（线性代数正交补给出线性组合）**：记 $W := \operatorname{span}\{\nabla g_1(a), \dots, \nabla g_k(a)\} \subset \mathbb{R}^m$。由 $Dg(a)$ 的第 $j$ 行为 $\nabla g_j(a)^T$，有
>
> $$
> v \in \ker Dg(a) \iff \forall j \in \{1, \dots, k\},\ \nabla g_j(a)\cdot v = 0 \iff v \in W^\perp,
> $$
>
> 即 $\ker Dg(a) = W^\perp$。在欧氏空间 $\mathbb{R}^m$ 中，任意子空间都满足 $(W^\perp)^\perp = W$（显然 $W \subset (W^\perp)^\perp$，且维数满足 $\dim (W^\perp)^\perp = m - \dim W^\perp = m - (m - \dim W) = \dim W$）。因此
>
> $$
> \nabla f(a) \in (\ker Dg(a))^\perp = (W^\perp)^\perp = W = \operatorname{span}\{\nabla g_1(a), \dots, \nabla g_k(a)\}.
> $$
>
> **第 3 步（乘子存在且唯一）**：由 $\nabla f(a) \in W$，存在 $\lambda_1, \dots, \lambda_k \in \mathbb{R}$ 使 $\nabla f(a) = \sum_{j=1}^k \lambda_j \nabla g_j(a)$；又因为 $\nabla g_1(a), \dots, \nabla g_k(a)$ 线性无关，作为 $W$ 的一组基，表示系数 $(\lambda_1, \dots, \lambda_k)$ 唯一。最后按 $L(x, \lambda) = f(x) - \sum_{j=1}^k \lambda_j g_j(x)$ 求偏导，$\nabla_x L(a, \lambda) = \nabla f(a) - \sum_{j=1}^k \lambda_j \nabla g_j(a) = 0$ 且 $\nabla_\lambda L(a, \lambda) = -g(a) = 0$，两套写法完全等价。$\blacksquare$

> [!danger] ✗ 反例：满足 Lagrange 方程组只是必要条件，未必是极值点
> 取 $f(x, y) = x^3$ 与约束 $g(x, y) = y = 0$（即 $x$ 轴）。在原点 $a = (0, 0)$ 处，约束梯度 $\nabla g(0, 0) = (0, 1) \ne 0$ 线性无关，而 $\nabla f(0, 0) = (0, 0) = 0\cdot\nabla g(0, 0)$，取 $\lambda = 0$ 满足 Lagrange 方程组。但沿约束 $y = 0$ 有 $f(x, 0) = x^3$，在原点左侧取负、右侧取正，原点不是极值点。

^ce-lagrange-necessary

除了把必要条件错当成充分条件，套用公式时还有两类常见误解需要注意。

> [!tip] 用 Lagrange 乘子法时两个最容易写错的说法
> - **不要写「$\lambda \ne 0$」或「约束极值点必有 $\nabla f = 0$」**：乘子 $\lambda_j$ 完全可以是 $0$（当 $f$ 在 $a$ 处本身就是无约束临界点时就有 $\lambda = 0$）；反之在约束极值点处，$\nabla f(a)$ 通常非零，只要求它与约束梯度线性相关。
> - **不要说「求 $L(x, \lambda)$ 的最大值或最小值」**：约束梯度线性无关时，$(a, \lambda)$ 只是 $L$ 的**临界点**，一定不是 $L$ 关于 $(x, \lambda)$ 的局部极值点——在 $a$ 附近沿使 $g$ 变号的方向走，再把 $\lambda$ 稍微挪一点，$L$ 就有增有减。

方程组解出的只是候选点（不等于极值点，且**可能**漏掉约束梯度线性相关或 $f$ 不可微的点），须再比较函数值或做二阶判别。求条件全局最值时，按下面三步流程走就不会漏点（可与 [[11-03-多元函数极值与曲面切平面#^th-weierstrass|11-03 §2.3]] 的无约束全局最值三步对照）：

> [!note] 📘 求条件全局最值的三步流程
> 1. **先说明最值存在**：确认约束集 $S$ **非空、有界、闭**（即非空紧集）且 $f$ 在 $S$ 上连续，由 [[11-03-多元函数极值与曲面切平面#^th-weierstrass|11-03 Weierstrass 最值定理]] 保证全局最大值与最小值必存在。（若 $S$ 无界，须另验无穷远处趋势。）
> 2. **列全全部候选点**：
>    - 约束梯度线性相关的点（单个约束即 $\nabla g(x) = 0$，多个约束即 $\operatorname{rank} Dg(x) < k$）且落在 $S$ 上；
>    - $S$ 上满足 Lagrange 方程组 $\nabla f(x) = \sum_{j=1}^k \lambda_j \nabla g_j(x)$、$g(x) = 0$ 的解；
>    - $f$ 不可微的点；若约束区域含不等式（如闭区域 $g(x) \le 0$），再单列区域内部的临界点（$\nabla f = 0$）。
> 3. **逐一比较函数值**：在最值已确认存在的前提下，直接比所有候选点的 $f$ 值——最大者即全局最大值，最小者即全局最小值，这一步**不需要**做二阶判别。

> [!summary] 🔁 总结
> - **核心手法**：切方向引理化归为一元极值得 $\nabla f(a) \perp \ker Dg(a)$，再用正交补转成 $\nabla f(a) = \sum \lambda_j \nabla g_j(a)$。
> - **什么时候想到它**：在等式约束下求局部极值或全局最值时，先查紧性保存在，再查梯度线性相关点，最后列 Lagrange 方程组。
> - **后面在哪再用**：下一节建立局部极值的二阶充分条件，随后用于六类条件极值算例，并从极值视角重新得到第 1 节的矩阵 $2$-范数公式。

### 4.3 条件极值的二阶充分条件

如果题目要求判定某个候选点是不是**局部**极值点，就把 [[11-03-多元函数极值与曲面切平面#^th-11-3-22|11-03 Th 11.3.22]] 搬到切空间 $T_a S = \ker Dg(a)$ 上。它只回答局部问题；约束集不紧时，全局最值仍要另看无穷远处的趋势。判定时要看 **Lagrange 函数的 $x$-Hessian**，而不是单独的 $H_f(a)$。

> [!info] 📐 定理（条件极值的二阶充分条件）
> 设 $U \subset \mathbb{R}^m$ 为开集，$1 \le k < m$，$f \in C^2(U, \mathbb{R})$，$g = (g_1, \dots, g_k) \in C^2(U, \mathbb{R}^k)$。设 $a \in S$ 满足 $\nabla g_1(a), \dots, \nabla g_k(a)$ 线性无关，且 $(a, \lambda)$ 满足 Lagrange 方程组 $\nabla_x L(a, \lambda) = 0$。记
>
> $$
> H := H_x L(a, \lambda) = H_f(a) - \sum_{j=1}^k \lambda_j H_{g_j}(a),
> $$
>
> 考察二次型 $v \mapsto v^T H v$ 限制在切空间 $T_a S = \ker Dg(a)$ 上的定号性：
>
> - 若对一切非零 $v \in T_a S$ 均有 $v^T H v > 0$（限制在 $T_a S$ 上正定），则 $a$ 是 $f\vert_S$ 的**严格局部极小点**；
> - 若对一切非零 $v \in T_a S$ 均有 $v^T H v < 0$（限制在 $T_a S$ 上负定），则 $a$ 是 $f\vert_S$ 的**严格局部极大点**；
> - 若存在 $u, w \in T_a S$ 使 $u^T H u > 0 > w^T H w$（限制在 $T_a S$ 上不定），则 $a$ **不是** $f\vert_S$ 的局部极值点；
> - 若限制在 $T_a S$ 上只是半正定或半负定，则二阶条件无法判定 $a$ 是不是局部极值点。

^th-lagrange-second

**证明**：与 [[#^lem-tangent-path|切方向引理]] 相同，适当重排坐标使 $x = (y, z) \in \mathbb{R}^{m-k} \times \mathbb{R}^k$、$a = (y_0, z_0)$ 且 $D_z g(a)$ 可逆。由 [[11-04-隐函数定理-二元与多元及证明#^th-11-4-3|11-04 Th 11.4.3]]（$C^2$ 情形），$S$ 在 $a$ 附近是 $C^2$ 映射 $\varphi : V \to W$ 的图像。记参数化 $\Phi(y) := (y, \varphi(y))$，则 $a$ 是 $f\vert_S$ 的（严格）局部极值点，当且仅当 $y_0$ 是无约束函数 $h(y) := f(\Phi(y))$ 的（严格）局部极值点。

若直接对 $f(\Phi(y))$ 求二阶导，会冒出含隐函数二阶导数的项 $\sum_p \frac{\partial f}{\partial x_p}(a)\frac{\partial^2 \Phi_p}{\partial y_s \partial y_r}(y_0)$（$\nabla f(a)$ 一般非零）。为消去该项，利用 $S$ 上恒有 $g(\Phi(y)) = 0$，固定乘子 $\lambda$ 记 $\ell(x) := L(x, \lambda)$，则 $h(y) = \ell(\Phi(y))$ 且 $\nabla \ell(a) = \nabla_x L(a, \lambda) = 0$。写成分量求一阶偏导：

$$
\frac{\partial h}{\partial y_r}(y) = \sum_{p=1}^m \frac{\partial \ell}{\partial x_p}(\Phi(y))\frac{\partial \Phi_p}{\partial y_r}(y).
$$

代入 $y = y_0$ 先确认 $\nabla h(y_0) = 0$。再对 $y_s$ 求导并代入 $y = y_0$，含 $\Phi$ 二阶导数的那一项因 $\nabla \ell(a) = 0$ 全为零，只剩

$$
\frac{\partial^2 h}{\partial y_s \partial y_r}(y_0) = \sum_{p, q=1}^m \frac{\partial^2 \ell}{\partial x_q \partial x_p}(a)\frac{\partial \Phi_p}{\partial y_r}(y_0)\frac{\partial \Phi_q}{\partial y_s}(y_0),
$$

写成矩阵即 $H_h(y_0) = D\Phi(y_0)^T H D\Phi(y_0)$。由 [[#^lem-tangent-path|切方向引理]] 的导数验算，$u \mapsto v := D\Phi(y_0)u = (u, D\varphi(y_0)u)$ 是 $\mathbb{R}^{m-k}$ 到切空间 $T_a S = \ker Dg(a)$ 的线性同构，且满足

$$
u^T H_h(y_0) u = v^T H v.
$$

直接对无约束函数 $h$ 套用 [[11-03-多元函数极值与曲面切平面#^th-11-3-22|11-03 Th 11.3.22]]，即得前三条；第四条对应 $H_h(y_0)$ 只是半定的情形，该定理不下结论。$\blacksquare$

（部分教材用「加边 Hessian 行列式」来判别限制在切空间上的定号性；本篇直接算切空间基向量代入 $v^T H v$，步骤更直观，也更容易避免行列式符号记反。）

> [!tip] 二阶判别里两个最容易踩的坑
> - **不能只看 $H_f(a)$ 而漏掉 $-\sum \lambda_j H_{g_j}(a)$**：例如 $f(x, y) = y$ 在单位圆 $g(x, y) = x^2 + y^2 - 1 = 0$ 上，$H_f \equiv 0$ 根本看不出弯曲；可在北极点 $(0, 1)$ 处乘子 $\lambda = \frac{1}{2}$，算得 $H = H_f - \frac{1}{2}H_g = -I_2$，限制在切线上负定，立判严格局部极大。
> - **不需要 $H$ 在整个 $\mathbb{R}^m$ 上定号，只看它在切空间 $T_a S$ 上的限制**：例如 $f(x, y) = xy$ 在直线 $g(x, y) = x + y - 2 = 0$ 上，候选点 $(1, 1)$ 处 $\lambda = 1$，$H = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}$ 在全平面不定；但切空间由 $v = (1, -1)^T$ 张成，$v^T H v = -2 < 0$，仍是严格局部极大点。

### 4.4 条件极值的常见题型

下面按六种典型情形（五道例题加一个奇异点反例）逐一演练，先从 §4.2 交互图示里的单约束椭圆最值开始。

> [!example] 📝 例题 11（单个约束：椭圆上的最值）
> 求 $f(x, y) = xy$ 在椭圆 $S = \left\{(x, y) \in \mathbb{R}^2 : \dfrac{x^2}{8} + \dfrac{y^2}{2} = 1\right\}$ 上的最大值与最小值。

^ex-lagrange-ellipse

> [!success]- 提示与答案
> **答案速览**：四个候选点为 $(\pm 2, \pm 1)$（对应 $\lambda = \pm 2$），全局最大值为 **$2$**（在 $(2, 1)$ 与 $(-2, -1)$ 取到），全局最小值为 **$-2$**（在 $(-2, 1)$ 与 $(2, -1)$ 取到）。
>
> **第 1 步（最值存在）**：椭圆 $S$ 是非空有界闭集（紧集），$f(x, y) = xy$ 连续，由 [[11-03-多元函数极值与曲面切平面#^th-weierstrass|11-03 Weierstrass 最值定理]]，全局最值存在。
>
> **第 2 步（检查梯度退化点并列方程组）**：记 $g(x, y) = \frac{x^2}{8} + \frac{y^2}{2} - 1$，则 $\nabla g(x, y) = \bigl(\frac{x}{4}, y\bigr)^T$。令 $\nabla g = 0$ 得 $(0, 0) \notin S$，故 $S$ 上无奇异点。
>
> 写 Lagrange 函数 $L(x, y, \lambda) = xy - \lambda\bigl(\frac{x^2}{8} + \frac{y^2}{2} - 1\bigr)$，由 $\nabla_x L = 0$ 与 $g = 0$ 得
>
> $$
> \begin{cases}
> y = \dfrac{\lambda}{4}x, \\[4pt]
> x = \lambda y, \\[2pt]
> \dfrac{x^2}{8} + \dfrac{y^2}{2} = 1.
> \end{cases}
> $$
>
> 若 $y = 0$，由第二式得 $x = 0$，不在椭圆上，故 $y \ne 0$。把 $x = \lambda y$ 代入第一式得 $y = \frac{\lambda^2}{4}y$，约去 $y$ 得 $\lambda^2 = 4$，即 $\lambda = \pm 2$：
>
> - $\lambda = 2$ 时，$x = 2y$，代入椭圆方程得 $\frac{4y^2}{8} + \frac{y^2}{2} = y^2 = 1 \implies y = \pm 1$，得 $(2, 1)$ 与 $(-2, -1)$，函数值均为 $2$。
> - $\lambda = -2$ 时，$x = -2y$，同理得 $y = \pm 1$，得 $(-2, 1)$ 与 $(2, -1)$，函数值均为 $-2$。
>
> **第 3 步（比大小）**：比较四个候选点，全局最大值为 $2$，全局最小值为 $-2$。

第二题接上题，实算一次二阶充分条件，体验切空间限制的写法。

> [!example] 📝 例题 12（二阶判别实算）
> 续 [[#^ex-lagrange-ellipse|例题 11]]，用 [[#^th-lagrange-second|条件极值二阶充分条件]] 验证 $(2, 1)$ 是 $f\vert_S$ 的严格局部极大点。

^ex-lagrange-second

> [!success]- 提示与答案
> **答案速览**：在 $(2, 1)$ 处 $\lambda = 2$，$H = \begin{pmatrix}-1/2 & 1 \\ 1 & -2\end{pmatrix}$，切空间由 $v = (2, -1)^T$ 张成，$v^T H v = -8 < 0$，故为严格局部极大点。
>
> 在 $a = (2, 1)$ 处已求得 $\lambda = 2$。分别计算 $f$ 与 $g$ 的 Hessian 矩阵：
>
> $$
> H_f(2, 1) = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}, \qquad H_g(2, 1) = \begin{pmatrix}1/4 & 0 \\ 0 & 1\end{pmatrix},
> $$
>
> 于是 Lagrange 函数的 $x$-Hessian 为
>
> $$
> H = H_f(2, 1) - 2 H_g(2, 1) = \begin{pmatrix}-1/2 & 1 \\ 1 & -2\end{pmatrix}.
> $$
>
> 再求切空间 $T_a S = \ker Dg(2, 1)$：因 $\nabla g(2, 1) = (\frac{1}{2}, 1)^T$，切向量 $w = (w_1, w_2)^T$ 满足 $\frac{1}{2}w_1 + w_2 = 0$，故 $T_a S = \operatorname{span}\{v\}$，其中 $v = (2, -1)^T$。对任意非零切向量 $tv$（$t \ne 0$），
>
> $$
> (tv)^T H (tv) = t^2\begin{pmatrix}2 & -1\end{pmatrix}\begin{pmatrix}-1/2 & 1 \\ 1 & -2\end{pmatrix}\begin{pmatrix}2 \\ -1\end{pmatrix} = t^2\begin{pmatrix}2 & -1\end{pmatrix}\begin{pmatrix}-2 \\ 4\end{pmatrix} = -8t^2 < 0.
> $$
>
> （注意矩阵 $H$ 在全平面上是半负定的，特征值为 $0$ 和 $-5/2$，但限制在切空间上严格负定。）由 [[#^th-lagrange-second|条件极值二阶充分条件]]，$(2, 1)$ 是严格局部极大点。

第三题练两个约束方程的典型套路：先证交线紧，再查两个梯度是否共线，最后分类解方程组（别忘了检验分支是否真的落在约束上）。

> [!example] 📝 例题 13（两个约束：空间曲线上离原点最近与最远的点）
> 在空间曲线 $S = \{(x, y, z) \in \mathbb{R}^3 : x + y + 2z = 2,\ z = x^2 + y^2\}$ 上，求离原点最近与最远的点及对应距离。

^ex-lagrange-two

> [!success]- 提示与答案
> **答案速览**：最近点为 $\bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr)$（距离 $\frac{\sqrt{3}}{2}$），最远点为 $(-1, -1, 2)$（距离 $\sqrt{6}$）。
>
> 最小化或最大化距离等价于优化距离平方 $f(x, y, z) = x^2 + y^2 + z^2$（$C^\infty$ 且无根号）。记约束 $g_1(x, y, z) = x + y + 2z - 2$、$g_2(x, y, z) = x^2 + y^2 - z$。
>
> **第 1 步（证明 $S$ 紧）**：$S$ 是两个连续函数零集的交，故为闭集；点 $\bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr)$ 同时满足两式，故 $S$ 非空。把 $z = x^2 + y^2$ 代入平面方程得 $2x^2 + x + 2y^2 + y = 2$，配方为
>
> $$
> \left(x + \frac{1}{4}\right)^2 + \left(y + \frac{1}{4}\right)^2 = \frac{9}{8},
> $$
>
> 可见 $(x, y)$ 落在平面上的圆周上（有界），进而 $z = x^2 + y^2$ 也有界。因此 $S$ 是非空紧集，$f$ 的全局最值必存在。
>
> **第 2 步（检查两个约束梯度是否线性相关）**：$\nabla g_1 = (1, 1, 2)^T$，$\nabla g_2 = (2x, 2y, -1)^T$。两向量线性相关当且仅当存在 $c \in \mathbb{R}$ 使 $(2x, 2y, -1) = c(1, 1, 2)$，由第三分量得 $c = -\frac{1}{2}$，从而 $x = y = -\frac{1}{4}$。若满足 $g_2 = 0$ 则 $z = \frac{1}{8}$，此时 $g_1 = -\frac{9}{4} \ne 0$，不在平面上。故 $S$ 上处处满足 $\nabla g_1, \nabla g_2$ 线性无关。
>
> **第 3 步（解 Lagrange 方程组）**：记 $L(x, y, z, \lambda, \mu) = x^2 + y^2 + z^2 - \lambda g_1 - \mu g_2$，由 $\nabla_x L = 0$ 得
>
> $$
> \begin{cases}
> 2x = \lambda + 2\mu x, \\
> 2y = \lambda + 2\mu y, \\
> 2z = 2\lambda - \mu.
> \end{cases}
> $$
>
> 前两式移项写为 $2(1 - \mu)x = \lambda$ 与 $2(1 - \mu)y = \lambda$，分两种情形：
>
> - **分支一（$\mu = 1$）**：前两式给出 $\lambda = 0$，代入第三式得 $2z = -1 \implies z = -\frac{1}{2}$。但 $S$ 上有 $z = x^2 + y^2 \ge 0$，矛盾，此分支无解舍去。
> - **分支二（$\mu \ne 1$）**：前两式直接给出 $x = y$。代入 $g_2 = 0$ 得 $z = 2x^2$，再代入 $g_1 = 0$ 得 $2x + 4x^2 = 2$，即 $2x^2 + x - 1 = (2x - 1)(x + 1) = 0$，解得两个候选点：
>   - $x = \frac{1}{2}$：点 $P_1 = \bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr)$，$f(P_1) = \frac{3}{4}$，距离为 $\frac{\sqrt{3}}{2}$；
>   - $x = -1$：点 $P_2 = (-1, -1, 2)$，$f(P_2) = 6$，距离为 $\sqrt{6}$。
>
> **第 4 步（比大小）**：最近点为 $\bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr)$（距离 $\frac{\sqrt{3}}{2}$），最远点为 $(-1, -1, 2)$（距离 $\sqrt{6}$）。

第四题练常见的「闭区域（不等式约束）最值」：内部用无约束一阶条件，边界用 Lagrange 乘子法，最后合在一起比大小。

> [!example] 📝 例题 14（闭区域最值：内部临界点加边界乘子法）
> 求 $f(x, y) = x^2 + 2y^2 - x$ 在闭单位圆盘 $D = \{(x, y) \in \mathbb{R}^2 : x^2 + y^2 \le 1\}$ 上的全局最大值与全局最小值。

^ex-lagrange-disk

> [!success]- 提示与答案
> **答案速览**：全局最小值为 **$-\frac{1}{4}$**（在内部点 $(\frac{1}{2}, 0)$ 取到），全局最大值为 **$\frac{9}{4}$**（在边界点 $\bigl(-\frac{1}{2}, \pm\frac{\sqrt{3}}{2}\bigr)$ 取到）。
>
> $D$ 是非空紧集，$f$ 连续，全局最值存在。因为 $f$ 处处可微，候选点只来自开圆盘内部临界点与单位圆周边界两部分。
>
> **1. 开圆盘内部（$x^2 + y^2 < 1$）**：令 $\nabla f(x, y) = (2x - 1, 4y)^T = (0, 0)^T$，解得唯一临界点 $\bigl(\frac{1}{2}, 0\bigr)$。验算 $(\frac{1}{2})^2 + 0^2 = \frac{1}{4} < 1$，确在内部；函数值 $f\bigl(\frac{1}{2}, 0\bigr) = \frac{1}{4} - \frac{1}{2} = -\frac{1}{4}$。
>
> **2. 边界圆周（$g(x, y) = x^2 + y^2 - 1 = 0$）**：$\nabla g = (2x, 2y)^T$ 在单位圆上永不为零。列 Lagrange 方程组：
>
> $$
> \begin{cases}
> 2x - 1 = 2\lambda x, \\
> 4y = 2\lambda y, \\
> x^2 + y^2 = 1.
> \end{cases}
> $$
>
> 由第二式 $2y(2 - \lambda) = 0$ 分两支：
>
> - $y = 0$：代入圆周得 $x = \pm 1$，对应点 $(1, 0)$（$f = 0$）与 $(-1, 0)$（$f = 2$）。
> - $\lambda = 2$：代入第一式得 $2x - 1 = 4x \implies x = -\frac{1}{2}$，再由圆周方程得 $y = \pm\frac{\sqrt{3}}{2}$。两点函数值均为 $f\bigl(-\frac{1}{2}, \pm\frac{\sqrt{3}}{2}\bigr) = \frac{1}{4} + 2\cdot\frac{3}{4} + \frac{1}{2} = \frac{9}{4}$。
>
> **3. 合并比大小**：五处候选值依次为 $-\frac{1}{4}, 0, 2, \frac{9}{4}, \frac{9}{4}$，故全局最小值为 $-\frac{1}{4}$，全局最大值为 $\frac{9}{4}$。

第五种情形是一个反例，回到开篇第三个对象，看约束梯度为零时方程组怎样漏掉全局最小点。

> [!danger] ✗ 反例：约束梯度为零的尖点被方程组漏掉，却恰是全局最小点
> 想让 Lagrange 方程组漏掉一个真实的最值点，最直接的办法是造一条闭合曲线，让它最左端的那一点满足 $\nabla g = 0$——在原点形成尖点就能做到。取目标函数 $f(x, y) = x$，约束曲线 $S$ 定义为
>
> $$
> y^2 = x^3(1 - x), \qquad \text{即 } g(x, y) := y^2 + x^4 - x^3 = 0.
> $$
>
> 曲线在原点处的尖点见下图：
>
> ![[analyse-lagrange-cusp.svg|700]]
>
> 结论：$S$ 是紧集，全局最小点 $(0, 0)$ 根本不在 Lagrange 方程组的解集里（方程组只解出最大点 $(1, 0)$）。
>
> 坏在 [[#^th-lagrange|Lagrange 乘子定理]] 的「约束梯度线性无关」前提：在 $(0, 0)$ 处 $\nabla g(0, 0) = (0, 0)^T$，曲线两支在原点都切于 $x$ 轴且都在 $x \ge 0$ 一侧，$S$ 在原点附近不是正则的 $C^1$ 曲线，切方向引理的结论在这里不成立。

^ce-lagrange-cusp

> [!note]- 折叠验证：尖点反例的最值与方程组
> **1. $S$ 是非空紧集与全局最值**：由 $y^2 = x^3(1 - x) \ge 0$ 得 $0 \le x \le 1$，且 $\lvert y\rvert \le \sqrt{1} = 1$，而 $S$ 是连续函数 $g$ 的零集故闭合，因此 $S$ 是非空紧集。由此立得 $f(x, y) = x$ 在原点 $(0, 0) \in S$ 取全局最小值 $0$，在 $(1, 0) \in S$ 取全局最大值 $1$。
>
> **2. 解 Lagrange 方程组**：由 $\nabla f = (1, 0)^T$ 与 $\nabla g(x, y) = \bigl(x^2(4x - 3),\, 2y\bigr)^T$，列方程组：
>
> $$
> 1 = \lambda x^2(4x - 3), \qquad 0 = 2\lambda y, \qquad y^2 = x^3(1 - x).
> $$
>
> 第一式迫使 $\lambda \ne 0$ 且 $x \ne 0$；第二式给出 $y = 0$；代入约束 $x^3(1 - x) = 0$ 并结合 $x \ne 0$，**唯一解只有最大点 $(1, 0)$**（$\lambda = 1$），全局最小点 $(0, 0)$ 不在解集里。
>
> **3. 按三步流程补全奇异点**：单列满足 $\nabla g(x, y) = (0, 0)^T$ 的点，解得 $(0, 0)$ 与 $(\frac{3}{4}, 0)$。检验约束方程：$(0, 0) \in S$ 被顺利抓出；而 $g(\frac{3}{4}, 0) = -\frac{27}{256} \ne 0$，故 $(\frac{3}{4}, 0) \notin S$，舍去。

最后一题把第 4 节拉回第 1 节：用 Lagrange 乘子法直接导出实对称矩阵的最大特征值变分刻画，再套到 $A^T A$ 上回到矩阵 $2$-范数。

> [!example] 📝 例题 15（单位球面上的瑞利商与矩阵 $2$-范数回接）
> 设 $n \ge 2$，$M \in M_n(\mathbb{R})$ 为实对称矩阵，考察函数 $f(x) = x^T M x$（非零向量上的比值 $\frac{x^T M x}{x^T x}$ 称为 $M$ 的**瑞利商**，限制在单位球面上即为 $x^T M x$）在单位球面 $S^{n-1} = \{x \in \mathbb{R}^n : \lVert x\rVert_2^2 = 1\}$ 上的最值。证明：$f\vert_{S^{n-1}}$ 的每个临界点都是 $M$ 的单位特征向量，对应的函数值就是该特征值，且 $\max_{\lVert x\rVert_2 = 1} x^T M x = \lambda_{\max}(M)$。再用它重算 [[#^ex-op-matrix|例题 1]] 中 $A = \begin{pmatrix}3 & 0 \\ 4 & 5\end{pmatrix}$ 的 $\lVert A\rVert_2$。

^ex-lagrange-eigen

> [!success]- 提示与答案
> **答案速览**：Lagrange 方程化为 $Mx = \lambda x$，故临界点正是单位特征向量、临界值 $x^T M x = \lambda$，最大值必为 $\lambda_{\max}(M)$；令 $M = A^T A$ 立刻回得 $\lVert A\rVert_2^2 = \lambda_{\max}(A^T A) = 45$（另一特征值 $5$ 对应最小拉伸平方）。
>
> 单位球面 $S^{n-1} = \{x \in \mathbb{R}^n : g(x) := x^T x - 1 = 0\}$ 非空紧，$f(x) = x^T M x$ 连续，全局最值存在。因 $\nabla g(x) = 2x$ 在 $S^{n-1}$ 上处处非零，所有极值点均满足 Lagrange 方程组。
>
> 因 $M$ 实对称，由二次型展开 $f(x + h) - f(x) = 2h^T M x + h^T M h = 2(Mx)^T h + o(\lVert h\rVert_2)$ 直接得 $\nabla f(x) = 2Mx$。于是 $\nabla f(x) = \lambda\nabla g(x)$ 化为
>
> $$
> 2Mx = 2\lambda x \iff Mx = \lambda x \qquad (\lVert x\rVert_2 = 1).
> $$
>
> 也就是说，约束临界点正是 $M$ 的全部单位特征向量，乘子 $\lambda$ 就是对应的特征值，而在该点处的函数值为
>
> $$
> f(x) = x^T(Mx) = x^T(\lambda x) = \lambda\lVert x\rVert_2^2 = \lambda.
> $$
>
> 由实对称矩阵的特征值全为实数，每个特征值 $\lambda$ 都有实单位特征向量 $u \in S^{n-1}$ 使 $f(u) = \lambda$；同时 $f$ 在紧集 $S^{n-1}$ 上必取到全局最大、最小值，且极值点必在这批单位特征向量中，所以
>
> $$
> \max_{\lVert x\rVert_2 = 1} x^T M x = \lambda_{\max}(M), \qquad \min_{\lVert x\rVert_2 = 1} x^T M x = \lambda_{\min}(M).
> $$
>
> 回到第 1 节：对任意实矩阵 $A$，令对称矩阵 $M = A^T A$（$A$ 只有一列时 $M$ 是一个数，下式直接成立），就有 $\lVert A\rVert_2^2 = \max_{\lVert x\rVert_2 = 1} \lVert Ax\rVert_2^2 = \max_{\lVert x\rVert_2 = 1} x^T(A^T A)x = \lambda_{\max}(A^T A)$。代入 [[#^ex-op-matrix|例题 1]] 的 $A^T A = \begin{pmatrix}25 & 20 \\ 20 & 25\end{pmatrix}$，两个特征值 $45$ 与 $5$ 正是像椭圆长、短半轴长度的平方，于是 $\lVert A\rVert_2 = \sqrt{45} = 3\sqrt{5}$。

---

## 5 速查、关联讲义与自测

先把本篇四节的解题触发信号和易漏处收成一张速查表。

> [!summary] 🔁 四节速查
> | 主题 | 看到什么 | 第一步做什么 | 最容易漏什么 |
> |---|---|---|---|
> | **算子范数**（§1） | 求线性映射/矩阵/积分算子范数或判连续 | 先放缩证上界 $\lVert Tx\rVert \le C\lVert x\rVert$ | 漏找取等向量或逼近列；误拿 $\lambda_{\max}(A)$ 当 $\lVert A\rVert_2$ |
> | **等度连续与 Ascoli**（§2） | 判函数族等度连续，或抽一致收敛子列 | 查公共 Lipschitz / 导数一致界，核对三条件 | 漏查定义域紧性；误把相对紧当成极限落在原集合里 |
> | **Fejér 定理**（§3） | 连续周期函数三角逼近，或已知级数收敛求和 | 写清 $F_n$ 三条性质，或先判 $S_n$ 收敛再用推论 | 混淆 $\sigma_n$ 收敛与 $S_n$ 收敛（推论单向） |
> | **条件极值**（§4） | 等式或闭区域约束下求最值、判局部极值 | 先证约束集紧保最值存在，再查 $\nabla g$ 相关点 | 漏掉 $\nabla g = 0$ 奇异点；二阶只看 $H_f$ 漏 $-\sum\lambda_j H_{g_j}$ |

与本篇密切相连的其余专题已在同课程讲义中完整展开，复习时直接按下面入口跳转：

> [!note] 📘 其余相关主题所在讲义
> - **内积空间、Bessel 不等式与完备正交系**：[[10-01-内积空间中的傅里叶系数与完备正交系#^prop-10-5|10-01 Prop 10.5]]、[[10-01-内积空间中的傅里叶系数与完备正交系#^th-10-8|10-01 Th 10.8]]
> - **傅里叶级数与 Dini 逐点收敛**：[[10-02-三角傅里叶级数与逐点收敛#^th-10-28|10-02 Th 10.28]]
> - **平方平均收敛与 Parseval 等式**：[[10-03-傅里叶系数的衰减与三角系的完备性#^th-10-34|10-03 Th 10.34]]、[[10-03-傅里叶系数的衰减与三角系的完备性#^prop-10-35|10-03 Prop 10.35]]
> - **傅里叶变换算例与高斯函数**：[[10-04-傅里叶变换与逐点反演#3.1 边界算例：为什么有些函数的变换会跳变|10-04 §3.1]]、[[10-04-傅里叶变换与逐点反演#^ex-gaussian|10-04 高斯函数变换]]
> - **傅里叶变换的 Borel 卷积公式**：[[10-05-速降函数空间与傅里叶变换的结构性质#^th-10-57|10-05 Th 10.57]]（系数随定义而变：归一化约定 $\widehat{f}$ 下为 $\widehat{f*g} = (2\pi)^{n/2}\widehat{f}\cdot\widehat{g}$，带 $(2\pi)^{-n}$ 前导因子的非对称约定 $\mathcal{F}[f]$ 下为 $\mathcal{F}[f*g] = (2\pi)^n\mathcal{F}[f]\cdot\mathcal{F}[g]$，若正变换不带系数则系数为 $1$，动笔前先核对定义）
> - **多元无条件极值（一阶与二阶条件）**：[[11-03-多元函数极值与曲面切平面#^th-11-3-19|11-03 Th 11.3.19]]、[[11-03-多元函数极值与曲面切平面#^th-11-3-22|11-03 Th 11.3.22]]

最后做三道判断题，先独立写下判断与理由，再展开核对。

> [!example] ✍️ 自测（判断题，先独立判断再展开答案）
> 1. 设 $f : \mathbb{R} \to \mathbb{R}$ 是 $2\pi$-周期连续函数。判断两句说法的正误：(i) 对一切 $x \in \mathbb{R}$，傅里叶部分和 $S_n(f)(x)$ 必收敛到 $f(x)$；(ii) 若在某点 $x_0$ 处已知 $S_n(f)(x_0)$ 收敛，则其极限必等于 $f(x_0)$。
> 2. 欲在约束集 $S = \{(x, y) \in \mathbb{R}^2 : g(x, y) := (x^2 + y^2 - 1)^2 = 0\}$ 上求 $f(x, y) = x$ 的最值。列出 Lagrange 方程组 $\nabla f = \lambda\nabla g$ 发现无解，由此能否断定 $f$ 在 $S$ 上没有最值？
> 3. 函数列 $f_n(x) = \arctan(nx)$（$x \in [0, 1]$，$n \ge 1$）中，每一个函数都在 $[0, 1]$ 上全局 Lipschitz 连续。能否由此推出 $\{f_n : n \ge 1\}$ 在 $[0, 1]$ 上等度连续？

> [!success]- 答案
> **答案速览**：**1. (i) 错，(ii) 对；2. 不能（错）；3. 不能（错）。**
>
> **第 1 题**：**(i) 错**——[[#^th-fejer|Fejér 定理]] 保证一致收敛到 $f$ 的是 Cesàro 平均 $\sigma_n(f)$，而不是部分和 $S_n(f)$；存在 $2\pi$-周期连续函数（du Bois-Reymond 反例），其 $S_n(f)$ 在某点发散。**(ii) 对**——这正是 [[#^cor-fejer-limit|Fejér 推论]]：既然已知 $S_n(f)(x_0)$ 收敛，其算术平均 $\sigma_n(f)(x_0)$ 必收敛到同一个极限，而由 Fejér 定理 $\sigma_n(f)(x_0) \to f(x_0)$，故极限必为 $f(x_0)$。
>
> **第 2 题**：**不能。** 约束集 $S$ 就是单位圆周 $x^2 + y^2 = 1$（非空紧集），连续函数 $f(x, y) = x$ 在其上显然取到全局最大值 $1$（点 $(1, 0)$）和全局最小值 $-1$（点 $(-1, 0)$）。列出方程组 $\nabla f = \lambda\nabla g$ 得到
>
> $$
> (1, 0)^T = \lambda\cdot 4(x^2 + y^2 - 1)(x, y)^T = (0, 0)^T,
> $$
>
> 它之所以无解，是因为所写的约束函数 $g$ 在整个 $S$ 上处处满足 $\nabla g = 0$，违反了 [[#^th-lagrange|Lagrange 乘子定理]] 的「约束梯度非零」前提。把约束改写成等价的正则方程 $x^2 + y^2 - 1 = 0$（或按流程先单列 $\nabla g = 0$ 的点），就不会得出错误结论。
>
> **第 3 题**：**不能。** 每个固定的 $f_n(x) = \arctan(nx)$ 满足 $\lvert f_n'(x)\rvert = \frac{n}{1 + n^2 x^2} \le n$，确是 $n$-Lipschitz 的，但常数 $L_n = n$ 依赖 $n$ 且无界，不满足 [[#^prop-equi-criterion|公共 Lipschitz 常数]] 条件。在 $x_0 = 0$ 处，对任意 $\delta > 0$，取大 $n$ 使 $x_n = \frac{1}{n} \in \,]0, \min(1, \delta)[$，有 $\lvert f_n(x_n) - f_n(0)\rvert = \arctan 1 = \frac{\pi}{4}$，故该族在 $[0, 1]$ 上**不等度连续**。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
