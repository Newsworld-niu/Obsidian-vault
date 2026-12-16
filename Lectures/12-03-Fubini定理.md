---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[数学分析（多元）]]"
order: 8
chapter: "Chapitre 12 (3/3)"
topics:
  - "[[Multivariable Calculus]]"
  - "[[Integral Calculus]]"
status: learning
created: 2026-12-14
updated: 2026-12-15
last_reviewed:
---

# 12-03 Fubini 定理

> [!info] 本篇定位
> - **系列导航**：[[11-01-多元函数的微分与基本性质|第 1 篇：微分与基本性质]] ｜ [[11-02-高阶Frechet微分与多元Taylor公式|第 2 篇：高阶微分与 Taylor]] ｜ [[11-03-多元函数极值与曲面切平面|第 3 篇：极值与切平面]] ｜ [[11-04-隐函数定理-二元与多元及证明|第 4 篇：隐函数定理]] ｜ [[11-05-局部逆映射定理与微分同胚|第 5 篇：局部逆映射定理]] ｜ [[12-01-多元Riemann积分与Lebesgue可积判据|第 6 篇：多元 Riemann 积分与 Lebesgue 判据]] ｜ [[12-02-可求积集与Jordan测度及积分性质|← 第 7 篇：可求积集与 Jordan 测度]] ｜ **第 8 篇（本文）**
> - **课程页**：[[数学分析（多元）]]
> - **原稿范围**：2026-12-12 导出的 37 页整本 PDF 原稿 **P36–P37**，对应 Chapitre 12 §12.2（*Théorème de Fubini*）：截面与外函数记号（`Notation 12.2.1`，P36）→ Fubini 定理陈述（`Th 12.2.2`，P36）→ 结论 a) 中 $f_x$ 一侧的证明（`Dém. a)`，P36–P37）。**原稿止于 P37 第 6 行**「`Donc Leb(D_η)=0 ⇒ f_x est intégrable p.p x`」，其下约 70% 为空白；$f^y$ 对称一侧及 `Th 12.2.2 b)、c)` 全部按模板标 **`〔补证〕`** 补全，其余正反例、数值演算、一般区域应用与 QR 选读均属 **`〔编者补充〕`**（总口径见 [[#§0 开篇：这一篇要解决什么|§0]] 阅读约定，不编造任何 `12.2.x` 编号）。原稿尚未讲到变量替换公式，本篇**不覆盖**变量替换。
> - **依据与页码约定**：本篇正文所标「原稿 P36–P37」一律依据 2026-12-12 导出的 37 页整本 PDF；已归档的 `11-01`～`11-04` 引用的是旧 27 页版本页码，两套页码不通用，跨篇引用一律使用双链与节号，不混用页码。原图不入库，正文以「原稿 P36」这样的文字注明出处。
> - **前置**：
>   - **第 6 篇**：[[12-01-多元Riemann积分与Lebesgue可积判据#1.1 Déf 12.1.1 闭区间与体积|§1.1 闭盒与体积]]、[[12-01-多元Riemann积分与Lebesgue可积判据#1.3 Déf 12.1.2 分割、标记与步长|§1.3 分割与步长]]、[[12-01-多元Riemann积分与Lebesgue可积判据#1.4 Prop 12.1.3 步长基 $\mathcal{B}$|§1.4 步长基]]、[[12-01-多元Riemann积分与Lebesgue可积判据#2.2 Prop 12.1.5 可积 $\Rightarrow$ 有界|§2.2 可积必有界]]、[[12-01-多元Riemann积分与Lebesgue可积判据#3.1 Déf 12.1.6 Lebesgue 零测集|§3.1 零测集]]、[[12-01-多元Riemann积分与Lebesgue可积判据#3.2 Lemme 12.1.7 零测集的五条基本性质（a–e）|§3.2 零测集性质]]、[[12-01-多元Riemann积分与Lebesgue可积判据#3.4 Prop 12.1.9 连续函数的图像是零测集|§3.4 连续图像零测]]、[[12-01-多元Riemann积分与Lebesgue可积判据#4.1 Prop 12.1.12 振幅和判据|§4.1 振幅和判据]]、[[12-01-多元Riemann积分与Lebesgue可积判据#5.2 Lemme 12.1.15 Darboux 和的三条性质（a–c）|§5.2 Darboux 和性质]]、[[12-01-多元Riemann积分与Lebesgue可积判据#5.4 Th 12.1.17 Darboux 可积判据（原稿 P30，本篇正文终点）|§5.4 Darboux 判据]]
>   - **第 7 篇**：[[12-02-可求积集与Jordan测度及积分性质#2.1 Déf 12.1.20 可求积集（P30 绿字「可允许的.」）与 Exemples ①②|§2.1 可求积集]]、[[12-02-可求积集与Jordan测度及积分性质#3.1 Déf 12.1.24 有界集上积分的定义〔E3〕|§3.1 有界集积分]]、[[12-02-可求积集与Jordan测度及积分性质#3.3 Th 12.1.26 可求积集上的 Lebesgue 可积判据与记号 $R(E)$|§3.3 可求积集判据]]、[[12-02-可求积集与Jordan测度及积分性质#4.2 Déf 12.1.29 Jordan 零测集（Jordan 零容）|§4.2 Jordan 零测]]、[[12-02-可求积集与Jordan测度及积分性质#5.4 Lemme 12.1.35 e) ★ 非负积分为零 $\Rightarrow$ 几乎处处为零（P34 红星）|§5.4 红星引理]]
>   - **概率篇与词典**：[[PD-07-常用离散分布族与可和族级数理论#4. 反例警示：如果丢掉条件 (1) 和 (2)，离散 Fubini 如何彻底崩溃？|PD-07 离散换序反例]]、[[PD-09-概率不等式与协方差相关系数#1.1 Markov 不等式（Inégalité de Markov）|PD-09 §1.1 Markov 不等式]]；术语习惯对齐 [[REF-01-中法数学核心术语与符号对照词典|REF-01]]。
> - **标注约定**：`〔补证〕`、`〔编者补充〕`、`〔E#〕` 三种标签与三段式结构，详见 [[#§0 开篇：这一篇要解决什么|§0]] 阅读约定。

> [!example] ✍️ 闭卷检测
> 第一次读之前可当预测题，复习时先不往下看，闭卷作答再点链接对照正文：
> 1. 截面 $f_x$ 不可积的点上，$F(x)$ 的值为什么不能随便填？ → [[#1.2 外函数 F 与 G：坏截面处怎么取值〔E1〕〔E2〕〔E4〕]]
> 2. 写出 Riemann 版 Fubini 定理的全部前提和三条结论。 → [[#2.1 Th 12.2.2 Fubini 定理的完整陈述〔E4〕]]
> 3. $f\in R(I\times J)$ 时，截面不可积的那些 $x$ 为什么只构成零测集？ → [[#§3 证明 a)：截面几乎处处可积（原稿 P36–P37）]]

---

## §0 开篇：这一篇要解决什么

在上一篇 [[12-02-可求积集与Jordan测度及积分性质#7.7 承上启下|第 7 篇 §7.7]] 的结尾，我们留下了一个很现实的痛点：前两篇把闭盒积分、Lebesgue 判据和可求积集搭得很完整，可真要算一个抛物线弓形的面积，我们居然还在数 $N\times N$ 网格里的像素块。

这一篇迎来多元积分的第一台真正计算引擎——**Fubini 定理**（*théorème de Fubini*，原稿 P36 顶绿字「`Fubini定理`」）。它把高维重积分拆成可以套用一元微积分基本定理的累次积分。

带着两个直指要害的问题走进这一篇：

- **问题 1**：高维闭盒 $I\times J$ 上的重积分什么时候能拆成「先积 $y$ 再积 $x$」和「先积 $x$ 再积 $y$」，而且两种次序结果相等？
- **问题 2**：就算整体函数 $f$ 好好地属于 $R(I\times J)$，固定某个 $x$ 切出来的截面函数 $f_x(y)=f(x,y)$ 却可能**根本不可积**！遇到这种「坏截面」该怎么定义外层函数，它们为什么搅不坏最后的积分？

先把全篇脉络画成一张路线图，同时清楚标出原稿 P36–P37 的范围与编者补证、补充应用的边界：

```mermaid
flowchart LR
  S1["§1 截面与外函数<br/>Notation 12.2.1〔E1〕〔E2〕〔E4〕<br/>（原稿 P36）"] --> S2["§2 Fubini 定理与反例网<br/>Th 12.2.2〔E4〕<br/>（原稿 P36）"]
  S2 --> S3["§3 证明 a)：截面 p.p. 可积<br/>f_x 一侧（原稿 P36–P37 止）<br/>f^y 一侧〔补证〕"]
  S2 --> S4["§4 证明 b)、c)：外函数可积<br/>与累次积分相等〔补证〕"]
  S3 --> S5["§5 一般区域累次积分<br/>六步链 + 双序例题 + 换序<br/>〔编者补充〕"]
  S4 --> S5
  S5 -.-> NEXT["后续待补<br/>变量替换公式"]
```

> [!note] 📖 阅读约定
> - **知识点闭环**：严格按原稿 P36–P37 顺序推进，每个知识点自成小闭环——💡 直白讲（含类比失效边界）→ 📘/📐 正式表述（显式全前提 + 首现中法术语）→ 🧪/✗ 正反例（至少 2 例且含反例或边界例）→ 证明 → 📝 应用。
> - **三段式与深度**：核心定理与实质补证采用长三段式（🧭 证前思考[入手+避坑] → 证明[关键转折标 `↳ *为什么*：`] → 🔁 证后总结）；中等命题用短三段式；基础小引理与小例用压缩三段式（想法 → 演算 → 看点）。所有 `〔补证〕` 均留在正文不折叠。
> - **标签**：`〔补证〕` 补齐原稿跳步或 P37 停笔后留白的严格论证；`〔编者补充〕` 原稿未写、为补全计算应用与边界辨析而新增的内容（绝不编造 `12.2.x` 编号；以下 [[#§1 截面与函数 F、G：Notation 12.2.1（原稿 P36）|§1]]–[[#§2 Fubini 定理：陈述、读法与反例排雷（原稿 P36）|§2]] 的例子及 [[#§3 证明 a)：截面几乎处处可积（原稿 P36–P37）|§3]]–[[#§4 证明 b)、c)：外函数可积与累次积分相等〔补证〕|§4]] 数值演算均为 `〔编者补充〕`，正文中不再逐条重复标注，既有 `〔补证〕` 标签保留）；`〔E#〕` 已按 [[#6.3 原稿勘误表|§6.3]] 勘误表第 E# 行改正的原稿明确错误。
> - **反例编号**：文中「反例 N / 边界例 N」按 [[#6.1 全景图与核心反例矩阵|§6.1]] 核心反例速查矩阵统一编号，方便前后互查，不按首次出现顺序排列。
> - **统一记号**：正文对齐前两篇表 1，可积函数类统一写 $R(I),R(J),R(I\times J)$（原稿手写花体 $\mathcal{R}$）；Riemann 和用分号 $\sigma(f;P,\xi)$；$J$ 的分割块数用 $\ell$ 替代原稿易与数字 `1` 混淆的 $l$；盒体积与绝对值均写 $\lvert\cdot\rvert$。

**原稿 P36–P37 彩色批注处理总览**（经高分辨率原图逐行核实，**P36–P37 两页均无任何问号（`?`）或「疑问」中文批注**；全部彩色批注共 **4 处**，正文逐条讲透）：

| # | 原稿页码 | 颜色与原文批注 | 正文落点与讲透重点 |
|---|---|---|---|
| 1 | P36 顶部 | 绿字「`Fubini定理`」（`Théorème Fubini` 正上方） | §0 与 [[#2.1 Th 12.2.2 Fubini 定理的完整陈述〔E4〕\|§2.1]] 定名并补齐标准法语 *théorème de Fubini*（漏介词 `de` 归 [[#6.3 原稿勘误表\|§6.3]] 拼写汇总） |
| 2 | P36 末行 | 红色弧线下划 `(f(x,ξ_j) - f(x,ξ̃_j))`，下方红字「`≤ osc(f, I_{ij})`」 | [[#3.3 坏块振幅估计：讲透 P36 末行红字批注\|§3.3]] **重点讲透**：一条截面上两点的函数值之差为何不超过包含这条截面的整块二维振幅 |
| 3 | P36 末行 | 上一条红字右侧红字「`I_{ij} = I_i × J_j`」 | [[#3.3 坏块振幅估计：讲透 P36 末行红字批注\|§3.3]] 明确乘积子块定义与「点 $(x_i,\xi_j),(x_i,\tilde\xi_j)\in I_{ij}$」的几何含意 |
| 4 | P37 第 2 行 | 红横线下划 $\lvert I_i\rvert\,\lvert J_j\rvert$，上方竖排 `=` 接红字「$\lvert I_{ij}\rvert$」 | [[#3.4 求和缩放与讲透 P37 红字体积等式〔E3〕\|§3.4]] **重点讲透**：$n$ 维、$m$ 维与 $(n+m)$ 维体积的乘法关系，把坏块和升维成全局振幅和 |

---

## §1 截面与函数 F、G：Notation 12.2.1（原稿 P36）

要把一个定义在乘积闭盒 $I\times J$ 上的函数拆成两次积分，第一步得先说清楚：固定其中一个变量之后，剩下的「切片」叫什么，对它求完内层积分得到的「外层函数」又该怎么写。

### 1.1 截面函数与定义域修正〔E1〕

> [!tip] 💡 直白讲：拿一把刀，沿着坐标轴切开高维曲面
> 想象把一座山（二元函数 $z=f(x,y)$ 的图像）立在矩形底座 $I\times J$ 上。把横坐标钉死在 $x$，用一把平行于 $y$ 轴的刀切下去，切面上那条一维轮廓曲线 $y\mapsto f(x,y)$ 就是竖直截面 $f_x$；换个方向钉死 $y$，横切出来的 $x\mapsto f(x,y)$ 就是水平截面 $f^y$。
> **直觉的失效边界**：第一，光是「切出截面」这个动作只是固定变量，本身**不需要** $f$ 有界或可积；第二，别以为整座山的体积规整好算，切出来的每一片就都规整——某一片薄切面上完全可能藏着处处跳跃、根本算不出一维面积的病态函数（见[[#^ex-1-1-2|例 1.1-2]]）。

> [!note] 📘 Notation 12.2.1（前半：截面函数，原稿 P36〔E1〕）
> 设 $I\subset\mathbb{R}^n$、$J\subset\mathbb{R}^m$ 为有界闭盒（允许退化），$f:I\times J\to\mathbb{R}$。对任意固定点 $x\in I$ 与 $y\in J$，定义**截面**（*section*）函数：
> 
> $$
> f_x : J \to \mathbb{R}, \quad f_x(y) := f(x,y), \qquad f^y : I \to \mathbb{R}, \quad f^y(x) := f(x,y).
> $$

这里先处理原稿 P36 的第一处字面笔误 **`〔E1〕`**（见 [[#6.3 原稿勘误表|§6.3]] 勘误表）：原稿左栏把 $f_x$ 的定义域写成了 `f_x : I → ℝ`。但固定 $x\in I$ 后，剩下的自由变量是 $y\in J$，所以 $f_x$ 的定义域必须是 $J$。

可以这样一眼记住上下标：**下标 $x$** 是锁死的 $x$、吃进去的是 $y\in J$；**上标 $y$** 是锁死的 $y$、吃进去的是 $x\in I$。同时留心别把它们跟偏导数 $\partial_x f$ 或幂次 $f^y$ 混为一谈（见 [[#6.2 本课记号对照、符号撞名警示与新增中法术语表|§6.2]] 撞名表）。

> [!example] 🧪 例 1.1-1（正例：不同区间上的截面一眼暴露定义域归属）
> **想法**：故意把 $I$ 和 $J$ 选成不相交的两个区间，立刻看出定义域写错会出什么乱子。
> **演算**：取 $I=[0,2]$、$J=[3,6]$，$f(x,y)=x+2y$。固定 $x=0\in I$，竖直截面是 $f_0:[3,6]\to\mathbb{R},\ f_0(y)=2y$，其积分为 $\int_3^6 2y\,dy=27$；固定 $y=3\in J$，水平截面是 $f^3:[0,2]\to\mathbb{R},\ f^3(x)=x+6$，其积分为 $\int_0^2(x+6)\,dx=14$。若按原稿笔误把公式 $2y$ 延用到 $I=[0,2]$ 才算出 $4$，原截面 $f_0$ 在 $I$ 上根本无定义。
> **看点**：当 $I,J$ 维数不同（如 $I\subset\mathbb{R}^2,\ J\subset\mathbb{R}$）或不相交时，写错定义域会直接让表达式失去意义；$I=J=[0,1]$ 时才容易蒙混过关。

^ex-1-1-1

> [!danger] ✗ 例 1.1-2（边界例：一条竖直截面突然变成 Dirichlet 函数）
> **想法**：看看为什么我们不能天真地认为「每条截面都可积」。
> **演算**：在 $[0,1]^2$ 上定义 $f(x,y):=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$（即当 $x=\frac12$ 且 $y$ 为有理数时取 $1$，其余全取 $0$；这里 $\mathbf{1}_A$ 与第 7 篇的 $\chi_A$ 同义，均表指示函数）。当 $x\ne\frac12$ 时，$f_x\equiv 0$ 处处连续；但一刀切在 $x=\frac12$ 上，截面 $f_{1/2}(y)=\mathbf{1}_{\mathbb{Q}}(y)$ 正是处处不连续的 Dirichlet 函数，$f_{1/2}\notin R([0,1])$。
> **看点**：下节[[#^ex-2-2-1|例 2.2-1]] 会证明这个 $f$ 整体属于 $R([0,1]^2)$——哪怕整体可积，单条截面照样可以彻底不可积！

^ex-1-1-2

### 1.2 外函数 F 与 G：坏截面处怎么取值〔E1〕〔E2〕〔E4〕

既然某些点 $x\in I$ 上的截面 $f_x$ 压根不可积，普通积分 $\int_J f_x(y)\,dy$ 在这些点根本不存在。那外层函数 $F(x)$ 遇到这些「坏截面」时该怎么办？

> [!tip] 💡 直白讲：坏截面处既不能挖洞留空，也不能随手乱填
> 摆在你面前的只有三条路：
> 1. **留空不定义？不行。** Fubini 定理的结论 b)、c) 要谈 $F\in R(I)$ 和 $\int_I F$，按 [[12-01-多元Riemann积分与Lebesgue可积判据#2.1 Déf 12.1.4 Riemann 和与 Riemann 可积|第 6 篇 Déf 12.1.4]]，Riemann 积分要求函数在闭盒 $I$ 的**每一点**都有有限实值，不能缺口。
> 2. **在坏截面处随手填个常数？一般不保 b)。** Riemann 积分对零测集上的改值极其敏感：在下方[[#^ex-1-2-2|例 1.2-2]] 中，坏截面集是 $\mathbb{Q}\cap[0,1]$，本例对有理 $x$ 统一填 $1$ 会把外函数毁成不可积的 Dirichlet 函数从而失败，填 $0$ 则因落在上下积分之间依然成功。
> 3. **安全兜底：取夹在地板 $\underline{J}(f_x)$ 与天花板 $\overline{J}(f_x)$ 之间的值。** 仅有界可保证各下、上积分 $\underline{J}(f_x),\overline{J}(f_x)$ 处处良定，却既不保 b)（如 $[0,1]^2$ 上 $\mathbf{1}_{\mathbb{Q}}(x)$ 使 $F=\mathbf{1}_{\mathbb{Q}}\notin R$），也不保 c)（如 $(2y-1)\mathbf{1}_{\mathbb{Q}}(x)$ 按下积分约定有 $\int F=0\ne -\frac14=\int G$，均见[[#^ex-2-2-4|例 2.2-4]] 反例 5）；在 $f$ **有界且整体可积**（$f\in R(I\times J)$）的前提下，逐点夹在 $[\underline{J}(f_x),\overline{J}(f_x)]$ 间（特别地取下积分 $\underline{J}(f_x)$）才足以通过 [[#§4 证明 b)、c)：外函数可积与累次积分相等〔补证〕|§4]] 的夹逼链保证 b)、c) 成立。
> 
> **直觉的失效边界（两个必须守住的精确口径）**：
> - 第一，在 $f$ 有界且整体可积的前提下，逐点夹在 $[\underline{J}(f_x),\overline{J}(f_x)]$ 间足以保证 b)、c)，绝不能说成「只要越界就必然不可积」——坏截面只有孤立单点时（[[#^ex-1-2-1|例 1.2-1]]），就算强行改填 $2$，外函数照样可积、外积分照样是 $0$。
> - 第二，删除统一有界假设后，原条件 $f\in R(I\times J)$ **不足以保证 $F,G$ 处处有定义**——退化闭盒上会出现无界截面使下积分无定义（这就是下方 `〔E4〕` 补全前提的原因）。但全局有界并非每个个例满足结论的必要条件：例如取 $I=J=[0,1]\times\{0\}$，仅在 $x=y=(\frac1k,0)$ 处取 $k$、其余取 $0$，整体无界但每条截面有界，$F,G$ 与三个积分全为 $0$。

> [!note] 📘 Notation 12.2.1（后半：外函数 $F$ 与 $G$，原稿 P36〔E1〕〔E2〕〔E4〕）
> 设 $I\subset\mathbb{R}^n$、$J\subset\mathbb{R}^m$ 为有界闭盒，允许退化。设 $f:I\times J\to\mathbb{R}$ **有界**且 $f\in R(I\times J)$。（若 $\lvert I\rvert,\lvert J\rvert>0$，有界性由 [[12-01-多元Riemann积分与Lebesgue可积判据#2.2 Prop 12.1.5 可积 $\Rightarrow$ 有界|第 6 篇 Prop 12.1.5]] 自动得到。）
> 
> 定义外函数 $F:I\to\mathbb{R}$ 与 $G:J\to\mathbb{R}$：
> 
> $$
> F(x) := \begin{cases} \displaystyle\int_J f_x(y)\,dy, & \text{若 } f_x \in R(J), \\[6pt] \underline{J}(f_x), & \text{否则}, \end{cases} \qquad G(y) := \begin{cases} \displaystyle\int_I f^y(x)\,dx, & \text{若 } f^y \in R(I), \\[6pt] \underline{J}(f^y), & \text{否则}. \end{cases}
> $$

先把这里改正的原稿三处问题交代清楚（详见 [[#6.3 原稿勘误表|§6.3]] 勘误表）：

- **`〔E1〕`**：原稿 $F(x)$ 的分支条件字面写成 `si f_x ∈ R(I)`，已改为 $f_x\in R(J)$（同页内积分域 $\int_J$ 亦可佐证）。
- **`〔E2〕`**：原稿 $G$ 左侧字面写成 `G(x) :=` 且分支条件写成 `si f^y ∈ R(J)`，已改为 $G(y):=$ 与 $f^y\in R(I)$（上一行已明写 $G:J\to\mathbb{R}$，同页 `Th 12.2.2 a)c)` 均为旁证）。
- **`〔E4〕`**：原稿仅写 $I,J$ 为两个区间且 $f\in R(I\times J)$，漏写「$f$ 有界」。删除统一有界假设后，原条件不足以保证 $F,G$ 处处有定义，退化盒上 $F$ 或 $G$ 可能无定义（见下方[[#^ex-1-2-3|例 1.2-3]]）。

**良定性、一致有界与恒等化简〔补证〕**（原稿此处跳步，已补齐）：因为 $f$ 有界，取常数 $M\ge 0$ 使 $\lvert f(x,y)\rvert\le M\ (\forall (x,y)\in I\times J)$。于是每条截面都共享同一界 $\lvert f_x\rvert\le M$、$\lvert f^y\rvert\le M$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#5.1 Déf 12.1.14 Darboux 上下和|第 6 篇 Déf 12.1.14]]，上下 Darboux 积分在每一点都良定且一致有界：

$$
-M\lvert J\rvert \le \underline{J}(f_x) \le \overline{J}(f_x) \le M\lvert J\rvert \quad (\forall x\in I), \qquad \lvert G(y)\rvert \le M\lvert I\rvert \quad (\forall y\in J).
$$

再仔细看一眼这个分段定义：在 $f_x\in R(J)$ 的好点上，由 [[12-01-多元Riemann积分与Lebesgue可积判据#5.4 Th 12.1.17 Darboux 可积判据（原稿 P30，本篇正文终点）|第 6 篇 Th 12.1.17]]，普通积分本来就等于下积分 $\int_J f_x=\underline{J}(f_x)$！因此两段分支其实可以合并成一个处处成立的恒等式：

$$
F(x) \equiv \underline{J}(f_x) \quad (\forall x\in I), \qquad G(y) \equiv \underline{J}(f^y) \quad (\forall y\in J).
$$

〔编者补充〕保留分段写法的好处是一眼看出：在绝大多数好点上 $F$ 就是普通积分，只在零测的坏截面处才用下积分兜底。

> [!warning] ⚠️ 符号撞名首现警示：闭盒 $J$ vs 下积分 $\underline{J}(\cdot)$
> 原稿把第二个闭盒记作 $J$，同时又沿用前两篇记号把 Darboux 下、上积分记作 $\underline{J}(\cdot),\overline{J}(\cdot)$。**切忌误读 $\underline{J}(f^y)$**：它是 $f^y$ 在闭盒 **$I$**（不是 $J$！）上的下积分，改写为教材通用记号就是 $\underline{\int_I} f^y(x)\,dx$。

> [!example] 🧪 例 1.2-1（正例：单点坏截面取下积分后稳稳归零）
> **想法**：回看[[#^ex-1-1-2|例 1.1-2]] 的 $f(x,y)=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$，检查 $F(x)$ 的逐点取值。
> **演算**：在 $x\ne\frac12$ 处，$f_x\equiv 0\in R([0,1])$，得 $F(x)=0$；在坏点 $x=\frac12$ 处，$f_{1/2}=\mathbf{1}_{\mathbb{Q}}\notin R([0,1])$，按定义进入 `sinon` 分支取下积分 $F(\frac12)=\underline{J}(\mathbf{1}_{\mathbb{Q}})=0$。于是 $F(x)\equiv 0$ 处处连续，外积分 $\int_0^1 F(x)\,dx=0$。
> **看点**：下积分把坏点的值顺滑地接回了周围的 $0$，没有制造任何多余的跳跃。

^ex-1-2-1

> [!danger] ✗ 例 1.2-2（反例 3：坏截面处越界填值毁掉 b)，兼辨充分性）
> **想法**：检验为什么不能在坏截面集上随意赋值——对下面这个函数，在有理 $x$ 处统一填 $1$ 会炸毁外函数可积性，填 $0$ 则成功。
> **演算**：在 $[0,1]^2$ 上取 $h(x,y):=T(x)\mathbf{1}_{\mathbb{Q}}(y)$（$T$ 为第 6 篇的 Thomae 函数：既约分数 $p/q\in(0,1)$ 处 $T(p/q)=1/q$，约定 $T(0)=T(1)=1$，无理点处 $T(x)=0$）。下节[[#^ex-2-2-2|例 2.2-2]] 会证 $h\in R([0,1]^2)$ 且整体积分为 $0$。对无理点 $x$，$h_x\equiv 0\in R([0,1])$ 得 $F(x)=0$；对有理点 $x\in\mathbb{Q}\cap[0,1]$，$T(x)>0$，$h_x=T(x)\mathbf{1}_{\mathbb{Q}}\notin R([0,1])$，其下积分为 $0$、上积分为 $T(x)$，故坏截面集是零测集 $N=\mathbb{Q}\cap[0,1]$。
> - 按定义取下积分（即对有理 $x$ 填 $0$）得 $F\equiv 0\in R([0,1])$（若取上积分得 $U(x)=T(x)\in R([0,1])$），外积分皆为 $0$，全部成功；
> - 若擅自在坏点 $x\in N$ 上一律填 $1$，得到的新函数 $\widetilde F=\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ 正是不可积的 Dirichlet 函数，结论 b) 彻底失败，c) 的外积分压根不存在！
> **看点**：这呼应了 [[12-02-可求积集与Jordan测度及积分性质#5.5 Prop 12.1.36 积分的线性性与 p.p. 不变性|第 7 篇 §5.5]] 的铁律——Riemann 积分不允许在零测集上任意改值。本例对有理 $x$ 统一填 $1$ 会失败，填 $0$ 则成功；而且坏集在 $I$ 中稠密本身既不强制失败、也非失败的必要条件（若把 $h$ 限制在 $x\le\frac12$、其余置零，坏集仅为 $\mathbb{Q}\cap[0,\frac12]$，填 $1$ 仍使外函数在半段 $[0,\frac12]$ 上处处间断而不可积）。同时记住精确边界：在 $f$ 有界且整体可积的前提下，**逐点夹在 $[\underline{J},\overline{J}]$ 间足以保证 b)、c)，并非越界必败**——在 $I=[0,1]$、单点坏集 $N=\{\frac12\}$（[[#^ex-1-2-1|例 1.2-1]]）上改填 $2$，外函数 $2\mathbf{1}_{\{1/2\}}$ 仍可积且外积分为 $0$；在退化外域 $I=\{0\}$ 上改填 $\widetilde F(0)=2$，同样可积且外积分为 $0$。

^ex-1-2-2

> [!danger]- ✗ 例 1.2-3（反例 7：`〔E4〕` 漏掉「$f$ 有界」前提的退化闭盒反例；退化盒细节，可先跳过）
> **想法**：检验原稿 P36 仅写「$f\in R(I\times J)$」而不写「$f$ 有界」时，按本系列书面定义能否走通。
> **演算**：取退化闭盒 $I=\{0\}\subset\mathbb{R}$、非退化闭盒 $J=[0,1]\subset\mathbb{R}$，定义 $f:I\times J\to\mathbb{R}$ 为
> $$
> f(0,0):=0, \qquad f(0,y):=\frac{1}{y} \quad (0<y\le 1).
> $$
> 按 [[12-01-多元Riemann积分与Lebesgue可积判据#1.1 Déf 12.1.1 闭区间与体积|第 6 篇 Déf 12.1.1]]（允许端点相等）与 `Déf 12.1.4`，$I\times J=\{0\}\times[0,1]$ 是退化闭盒，任意带点分割的每个子块体积皆为 $0$，而各标记值都是有限实数（未出现 $\infty\cdot 0$），故一切 Riemann 和恒为 $\sigma(f;R,\xi)=0$。于是 $f\in R(I\times J)$ 且 $\int_{I\times J}f=0$，完全满足原稿字面条件！
> 
> 但截面 $f_0:[0,1]\to\mathbb{R}$ 在非退化闭盒 $J=[0,1]$ 上无界（$f_0(1/k)=k\to\infty$）。由第 6 篇 `Prop 12.1.5` 的逆否命题，$f_0\notin R(J)$，必须进入 `sinon` 分支求 $\underline{J}(f_0)$——而 Darboux 下积分（`Déf 12.1.14 / Th 12.1.16–12.1.17`）**只对有界函数有定义**！即便强行在分点 $0$ 与 $2^{-r}\ (0\le r\le N)$ 处算下和（最左段 $[0,2^{-N}]$ 下确界为 $0$，其余 $N$ 段长度依次为 $2^{-r}$），也得
> $$
> 0\cdot 2^{-N} + \sum_{r=1}^{N}\inf_{y\in[2^{-r},2^{-r+1}]}\frac{1}{y}\cdot 2^{-r} = \sum_{r=1}^{N} 2^{r-1}\cdot 2^{-r} = \frac{N}{2} \xrightarrow{N\to\infty} +\infty,
> $$
> 下和无上界，$F(0)$ 根本无法成为实数！交换变量取 $I=[0,1],J=\{0\}$ 则同理击中 $G(0)$。
> **看点**：在 $f\in R(I\times J)$ 下，「补 $f$ 有界」严格弱于「强行要求两盒非退化 $\lvert I\rvert,\lvert J\rvert>0$」（后者会把 $I=\{0\},J=[0,1],f\equiv 1$ 这类完全无害的常函数也排掉）。因此按 `〔E4〕` 统一补全「$f$ 有界」后，无须排除退化盒，非退化只是自动有界的常用特例（与第 6 篇 `Prop 12.1.5〔E2〕`、第 7 篇 `Déf 12.1.24〔E3〕` 及 `Lemme 12.1.35 d)〔E2〕` 的漏前提口径完全一致）。

^ex-1-2-3

---

## §2 Fubini 定理：陈述、读法与反例排雷（原稿 P36）

把外函数 $F,G$ 的定义钉死之后，原稿 P36 立刻用黄色荧光笔高亮推出了全章核心——**[[#^th-12-2-2|Th 12.2.2]]（Fubini 定理）**。

### 2.1 Th 12.2.2 Fubini 定理的完整陈述〔E4〕

> [!tip] 💡 直白讲：切面包求体积，与表格按行加、按列加
> 理解 Fubini 定理，脑海里装好两幅画面就够了：
> - **几何画面（切片求体积）**：一块立在矩形底面 $I\times J$ 上的面包，高度是 $f(x,y)$。直接算三维体积是 $\int_{I\times J}f$；先固定 $x$ 切出一片薄面包算截面积 $F(x)$，再把薄片沿 $x$ 叠起来就是 $\int_I F(x)\,dx$；改沿 $y$ 切就是 $\int_J G(y)\,dy$。定理断言三者相等。
> - **代数画面（双指标求和换序）**：一张矩阵数表 $\sum_{i,j}a_{ij}$，先算行和再相加，与先算列和再相加结果相同。
> 
> **直觉的失效边界**：
> - 就算在离散无穷数表里，丢掉绝对可和或非负条件，先按行加与先按列加也会算出两个不同的数（见 [[PD-07-常用离散分布族与可和族级数理论#4. 反例警示：如果丢掉条件 (1) 和 (2)，离散 Fubini 如何彻底崩溃？|PD-07 离散换序反例]]）。
> - 在连续的 Riemann 积分里，**重积分**（高维网格的极限）和**累次积分**（嵌套两次低维积分）本来就是两个不同的概念：不仅个别切片可能不可积，反过来，哪怕横切竖切都能算且结果一样，整体也未必 Riemann 可积（见下节[[#^ex-2-2-3|反例 4]]）。

> [!info] 📐 Th 12.2.2（Fubini 定理，*théorème de Fubini*，原稿 P36〔E4〕）
> 设 $I\subset\mathbb{R}^n$、$J\subset\mathbb{R}^m$ 为有界闭盒，允许退化。设 $f:I\times J\to\mathbb{R}$ **有界**且 $f\in R(I\times J)$。（若 $\lvert I\rvert,\lvert J\rvert>0$，有界性由 [[12-01-多元Riemann积分与Lebesgue可积判据#2.2 Prop 12.1.5 可积 $\Rightarrow$ 有界|第 6 篇 Prop 12.1.5]] 自动得到。）沿用 `Notation 12.2.1` 定义的外函数 $F:I\to\mathbb{R}$ 与 $G:J\to\mathbb{R}$，则：
> 
> - **a)（截面几乎处处可积）**：集合 $\{x\in I : f_x\notin R(J)\}$ 是 $\mathbb{R}^n$ 中的 Lebesgue 零测集，集合 $\{y\in J : f^y\notin R(I)\}$ 是 $\mathbb{R}^m$ 中的 Lebesgue 零测集；
> - **b)（外函数可积）**：函数 $F:I\to\mathbb{R}$ 与 $G:J\to\mathbb{R}$ 都是 Riemann 可积的（即 $F\in R(I),\ G\in R(J)$）；
> - **c)（重积分等于两个累次积分，*intégrales itérées*，编者补充的标准法语术语，原稿未写）**：
>   $$
>   \begin{aligned}
>   \int_{I\times J} f(x,y)\,dx\,dy &= \int_I F(x)\,dx = \int_I \left(\int_J f(x,y)\,dy\right) dx \\
>   &= \int_J G(y)\,dy = \int_J \left(\int_I f(x,y)\,dx\right) dy.
>   \end{aligned}
>   $$

^th-12-2-2

背诵和套用这条定理时，有**四个最容易漏掉的细节**，合上书默写时建议逐条自查：

1. **a) 是「几乎处处」而非「处处」，且两个零测集住在不同的空间里**：坏 $x$ 集在 $\mathbb{R}^n$ 中零测，坏 $y$ 集在 $\mathbb{R}^m$ 中零测。注意 $n,m$ 不必都是 $1$——比如 $n=2,m=1$ 时，它把三重积分拆成「先一维后二维」和「先二维后一维」。
2. **b) 依赖坏截面处的下积分兜底与整体可积**：$F,G$ 不是在坏点随便赋值的——在 $f$ 有界且整体可积的前提下，按 [[#§4 证明 b)、c)：外函数可积与累次积分相等〔补证〕|§4]] 将证，逐点夹在 $[\underline{J},\overline{J}]$ 间足以保证 b)、c)；仅有界只保证各下积分良定，既不能单独保证 b)（如 $[0,1]^2$ 上 $g(x,y)=\mathbf{1}_{\mathbb{Q}}(x)$ 使 $F=\mathbf{1}_{\mathbb{Q}}\notin R$），也不能保证 c)（如 $f(x,y)=(2y-1)\mathbf{1}_{\mathbb{Q}}(x)$ 按下积分约定 b) 成立但 $\int F=0\ne -\frac14=\int G$，均见[[#^ex-2-2-4|例 2.2-4]]）。
3. **统一前提里的「$f$ 有界」不可省略〔E4〕**：如果**单看 a)**，原前提下其实仍成立（若 $\lvert I\rvert=0$，坏 $x$ 集含于零测盒 $I$，且每条 $f^y$ 在退化盒 $I$ 上带点和恒为 $0$ 故皆可积；若 $\lvert J\rvert=0$ 交换角色）。但删除统一有界假设后，原条件不足以保证 $F,G$ 处处有定义（[[#^ex-1-2-3|例 1.2-3]] 中 $F(0)$ 无定义；全局有界并非每个个例的必要条件，如 [[#1.2 外函数 F 与 G：坏截面处怎么取值〔E1〕〔E2〕〔E4〕|§1.2]] 双退化对角无界例，但作为定理统一前提不可或缺）。补上「$f$ 有界」后，三条结论对含退化盒的所有情形全部成立。
4. **c) 中第二、第四个等号是记号约定（不判错）**：在零测的坏截面点上，内层记号 $\int_J f(x,y)\,dy$ 按普通积分定义并不存在。原稿在这里写出 $\int_I\bigl(\int_J f(x,y)\,dy\bigr)dx$ 与 $\int_J\bigl(\int_I f(x,y)\,dx\bigr)dy$，意思是沿用 `Notation 12.2.1` 的**简记约定**——即始终理解为 $\int_I F(x)\,dx$ 与 $\int_J G(y)\,dy$，而不是在 $\int_I F$ 之外又多了一条独立待证的等式。

顺手帮你划清三个不同层次的「Fubini」，避免跨课串台：

- **离散换序**（[[PD-07-常用离散分布族与可和族级数理论#§2.4 级数补遗与可和族（Séries et famille sommable）|PD-07 §2.4]]）：处理双指标无穷级数，靠绝对可和（可和族）或非负性保换序。
- **本篇 Riemann 闭盒版 Fubini**：处理有界闭盒上的有界 Riemann 可积函数，需要用下/上积分给坏截面兜底。
- **测度论 Lebesgue 版 Fubini–Tonelli**（高年级课程）：允许无界区域与无界函数，在欧氏 Lebesgue 测度下前提为非负可测（Tonelli，允许积分为 $+\infty$）或可测且整体绝对可积 $\int\lvert f\rvert<\infty$（Fubini），且在完备 Lebesgue 测度下零测集改值不破坏可积性与积分值。

> [!example] 🧪 例 2.1-1（正例：闭盒上连续函数的「零操心」特例）
> **想法**：看看在最常用的连续函数情形下，三条结论怎样瞬间化简成大一熟悉的累次积分。
> **演算**：取 $I=[0,1]$、$J=[0,2]$，$f(x,y)=x^2y$。$f$ 在紧闭盒 $I\times J$ 上连续，故有界且 $D_f=\varnothing$，满足 `Th 12.2.2` 全部前提；同时每条截面 $f_x(y)=x^2y$ 与 $f^y(x)=x^2y$ 都连续，两个例外集均为空集。由 c) 得
> $$
> \int_0^1\left(\int_0^2 x^2y\,dy\right)dx = \int_0^1 2x^2\,dx = \frac{2}{3}, \qquad \int_0^2\left(\int_0^1 x^2y\,dx\right)dy = \int_0^2 \frac{y}{3}\,dy = \frac{2}{3}.
> $$
> **看点**：连续函数在任何闭盒（哪怕退化）上都不必担心坏截面，两种次序的结果天然吻合。

### 2.2 关键反例与适用边界

加上 [[#1.2 外函数 F 与 G：坏截面处怎么取值〔E1〕〔E2〕〔E4〕|§1.2]] 已经见过的[[#^ex-1-2-2|反例 3]]（坏截面处越界填值）与[[#^ex-1-2-3|反例 7]]（退化盒无界 `〔E4〕`），下面五组反例把 `Th 12.2.2` 四周最容易踩空的边界全部立上警示牌。

> [!danger] ✗ 例 2.2-1（反例 1：单点坏截面——为什么 a) 只能说「几乎处处」而不是「处处」）
> **想法**：把一整条不可积的 Dirichlet 函数塞进二维正方形的一条零测竖线里，看整体可积性会不会被它拖垮。
> **演算**：在 $I=J=[0,1]$ 上，取[[#^ex-1-1-2|例 1.1-2]] 的函数
> $$
> f(x,y) := \mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y) = \begin{cases} 1, & x=\tfrac{1}{2}\text{ 且 }y\in\mathbb{Q}\cap[0,1], \\ 0, & \text{其他}. \end{cases}
> $$
> - **证 $f\in R([0,1]^2)$ 且积分为 $0$**：显然 $0\le f\le 1$ 有界。在相对开集 $([0,1]\setminus\{\frac12\})\times[0,1]$ 内 $f$ 局部恒为 $0$，故处处连续；因此间断点集 $D_f\subset\{\frac12\}\times[0,1]$（实则相等）。竖线段 $\{\frac12\}\times[0,1]$ 是 $\mathbb{R}^2$ 中的退化闭盒，二维体积为 $0$，故 $\operatorname{Leb}(D_f)=0$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#4.2 Th 12.1.13 Lebesgue 判据：陈述|第 6 篇 Th 12.1.13]]，**$f\in R([0,1]^2)$**！又因每个非退化小块都含 $x\ne\frac12$ 的点，下和恒为 $0$，由 `Th 12.1.17`（或 [[12-02-可求积集与Jordan测度及积分性质#5.2 Lemme 12.1.35 a)–b) 几乎处处为零则积分为零（P33 黑字小注）|第 7 篇 Lemme 12.1.35 a)]]）得 $\int_{[0,1]^2}f=0$。
> - **核验两侧截面**：竖直截面仅在 $x=\frac12$ 处坏（$f_{1/2}=\mathbf{1}_{\mathbb{Q}}\notin R([0,1])$），坏 $x$ 集 $\{\frac12\}$ 在 $\mathbb{R}$ 中零测；水平截面在 $y\in\mathbb{Q}$ 时是单点尖峰 $\mathbf{1}_{\{1/2\}}\in R([0,1])$，在 $y\notin\mathbb{Q}$ 时恒为 $0$，坏 $y$ 集竟然是空集！
> **看点**：一条在二维里面积为 $0$ 的细线，拆回一维就是满格的整段区间 $[0,1]$，足够藏下一整只 Dirichlet 函数。所以整体 $f\in R(I\times J)$ 绝不可能保证「每条截面都可积」。

^ex-2-2-1

> [!danger] ✗ 例 2.2-2（反例 2：Thomae–Dirichlet 稠密坏集——为什么 a) 不能加强为 Jordan 零测）
> **想法**：想造一个坏截面集在 $[0,1]$ 里稠密（因而非 Jordan 零测）却依然整体可积的函数，需要用 Thomae 函数 $T(x)$ 给每条有理竖线上的 Dirichlet 函数按分母衰减「压振幅」。
> **演算**：在 $[0,1]^2$ 上取[[#^ex-1-2-2|例 1.2-2]] 的 $h(x,y):=T(x)\mathbf{1}_{\mathbb{Q}}(y)$（$T(0)=T(1)=1$）。
> - **证 $h\in R([0,1]^2)$ 且积分为 $0$**：显然 $0\le h\le 1$ 有界。在任意无理横坐标点 $(x_0,y_0)$（$x_0\notin\mathbb{Q}$）处，$0\le h(x,y)\le T(x)\xrightarrow{x\to x_0}0=h(x_0,y_0)$，故 $h$ 在该点连续！从而 $D_h\subset(\mathbb{Q}\cap[0,1])\times[0,1]=\bigcup_{r\in\mathbb{Q}\cap[0,1]}(\{r\}\times[0,1])$（实则相等）。可数条零测线段之并仍零测（第 6 篇 `Lemme 12.1.7 b)`），由 `Th 12.1.13` 得 **$h\in R([0,1]^2)$**；每个非退化块都有无理横坐标点故下和恒 $0$，从而 $\int_{[0,1]^2}h=0$。
> - **核验坏集与不对称性**：$h_x\notin R([0,1])\iff T(x)>0\iff x\in\mathbb{Q}\cap[0,1]$。按 [[12-02-可求积集与Jordan测度及积分性质#4.4 Exemple：单位区间有理点是 Lebesgue 零测但非 Jordan 零测（P33 蓝字）|第 7 篇 §4.4]]，$\mathbb{Q}\cap[0,1]$ 是 Lebesgue 零测集，但**不是 Jordan 零测集**！再看另一侧水平截面：$y\notin\mathbb{Q}$ 时 $h^y\equiv 0$，$y\in\mathbb{Q}$ 时 $h^y=T\in R([0,1])$，所有水平截面处处可积，坏 $y$ 集为空！
> **看点**：一举打掉两个幻觉：① a) 绝不能升级成 Jordan 零测；② 两侧的例外集可以高度不对称（一侧稠密，另一侧空集）。顺便埋个伏笔：本例中对每个 $\eta>0$，阈值集 $D_\eta=\{x:T(x)>\eta\}$ 只有**有限个点**，可数并起来才长成 $\mathbb{Q}\cap[0,1]$——[[#§3 证明 a)：截面几乎处处可积（原稿 P36–P37）|§3]] 证明 a) 时你会亲眼看到这套机制！

^ex-2-2-2

> [!danger] ✗ 例 2.2-3（反例 4：素数分母点阵——为什么 Fubini 的逆命题不成立）
> **想法**：要推翻「两个累次积分都存在且相等 $\Rightarrow f\in R(I\times J)$」，需要找一个在正方形里处处稠密、但每条横线和每条竖线至多只碰到有限个点的集合。素数分母的既约分数恰好做到这一点！
> **演算**：在 $[0,1]^2$ 上令
> $$
> A := \left\{\left(\frac{m}{p},\,\frac{n}{p}\right) : p\text{ 为素数},\; 1\le m,n\le p-1\right\}, \qquad f := \mathbf{1}_A.
> $$
> - **两累次积分处处存在且皆为 $0$**：任取 $x\in[0,1]$。若 $x$ 不能写成素分母既约分数，则 $f_x\equiv 0$；若 $x=m/p$（$p$ 素数、$1\le m\le p-1$），由于 $m$ 与 $p$ 互素，**素分母 $p$ 被 $x$ 唯一确定**，所以这条竖线至多碰到 $A$ 的 $p-1$ 个点（$y=\frac1p,\dots,\frac{p-1}{p}$）。只在有限个点非零的函数必定可积且积分为 $0$！对称地，每条水平截面 $f^y$ 也至多在有限个点非零，积分为 $0$。因此两族截面处处可积，两个累次积分处处良定且同为 $0$。
> - **但整体不可积**：因素数有无穷多个，对任意非退化子块 $[u_1,v_1]\times[u_2,v_2]\subset[0,1]^2$，只要选充分大的素数 $p>\max\bigl(\frac{2}{v_1-u_1},\,\frac{2}{v_2-u_2}\bigr)$，开区间 $(pu_1,pv_1)$ 与 $(pu_2,pv_2)$ 长度皆大于 $2$，各自必含某个整数 $m,n\in\{1,\dots,p-1\}$，从而 $(m/p,n/p)\in A$；同时该块显然含无理点（不在 $A$ 内）。故每块振幅恒为 $1$，对一切分割均有 $s(f,P)=0,\ S(f,P)=1$，即 **$f\notin R([0,1]^2)$**！
> **看点**：Fubini 是单行道——「$f$ 有界且整体可积 $\Rightarrow$ 按此处内积分约定的累次积分可算且相等」，反过来绝不成立！

^ex-2-2-3

> [!danger] ✗ 例 2.2-4（反例 5：仅一侧普通累次积分存在不推整体可积与 c)；兼证仅有界不保 b)）
> **想法**：用两个极简有界函数分清「普通内积分」与「下积分约定」的区别——先借 $y$ 方向正负抵消造出仅一侧**普通**累次积分存在、按下积分约定则 b) 成立而 c) 失败的例子；再补更简单的 $g(x,y)=\mathbf{1}_{\mathbb{Q}}(x)$ 直接说明仅有界保不住 b)。
> **演算**：
> - **(a) 一侧普通累次积分存在，不推整体可积与 c)**：在 $[0,1]^2$ 上取有界函数 $f(x,y):=(2y-1)\mathbf{1}_{\mathbb{Q}}(x)$（$\lvert f\rvert\le 1$，$f$ 在除 $y=\frac12$ 外的整块正方形上间断，故 $f\notin R([0,1]^2)$）。对每个 $x\in[0,1]$，竖直截面 $f_x$ 连续且 $\int_0^1 f(x,y)\,dy=\mathbf{1}_{\mathbb{Q}}(x)\int_0^1(2y-1)\,dy=0$，于是 $F\equiv 0\in R([0,1])$，先对 $y$ 后对 $x$ 的普通累次积分为 $0$。换序后，对一切 $y\ne\frac12$，水平截面 $f^y(x)=(2y-1)\mathbf{1}_{\mathbb{Q}}(x)\notin R([0,1])$：
>   - **按普通内积分口径**：水平内积分对 $y\ne\frac12$ 不存在，因此**只有一侧普通累次积分存在**；
>   - **按 `Notation 12.2.1` 下积分口径**：逐点算得 $G(y)=\underline{J}(f^y)=\min(0,2y-1)$（同时 $\overline{J}(f^y)=\max(0,2y-1)$），它与 $F\equiv 0$ 均在 $[0,1]$ 上**连续**，故两外函数都可积（**b) 实际成立**），但外积分分别为 $\int_0^1 F=0$ 与 $\int_0^1 G=-\frac14$（上积分的外积分为 $+\frac14$），**c) 不成立**。
> - **(b) 仅有界不能保证 b)**：在 $[0,1]^2$ 上取有界函数 $g(x,y):=\mathbf{1}_{\mathbb{Q}}(x)$（$\lvert g\rvert\le 1$，$g\notin R([0,1]^2)$）。对每个 $x\in[0,1]$，竖直截面 $g_x(y)\equiv\mathbf{1}_{\mathbb{Q}}(x)$ 为常函数，无论按普通内积分还是下积分口径均有 $F(x)=\int_0^1 g_x(y)\,dy=\mathbf{1}_{\mathbb{Q}}(x)\notin R([0,1])$，**b) 直接失败**（另一侧 $G(y)=\underline{J}(\mathbf{1}_{\mathbb{Q}})\equiv 0$）。
> **看点**：看例 (a) 必须指明口径——按普通内积分时只有一序存在，按下积分约定时 $F,G$ 都连续（b) 成立）却给出不等的外积分 $0\ne -\frac14$（c) 失败）；而例 (b) 证明仅有界虽保各下积分良定，却连 b) 都保不住。若 $f$ 有界且整体 Riemann 可积，则定理保证 b)、c) 同时成立。仅有界不足以统一保证两条结论。

^ex-2-2-4

> [!danger] ✗ 例 2.2-5（边界例 6：无界反常积分越界，不在本篇范围内）
> **想法**：经典的「两个次序算出不同值」的例子，最适合用来提醒自己：换序前必须先核对定理前提。
> **演算**：在 $(0,1]^2$ 上取 $f(x,y):=\frac{x^2-y^2}{(x^2+y^2)^2}$。因为 $\partial_y\bigl(\frac{y}{x^2+y^2}\bigr)=\frac{x^2-y^2}{(x^2+y^2)^2}$，对每个 $x\in(0,1]$ 有 $\int_0^1 f\,dy=\frac{1}{1+x^2}$，再对 $x$ 积得 $\frac{\pi}{4}$；由反对称性 $f(y,x)=-f(x,y)$，先对 $x$ 后对 $y$ 却得 $-\frac{\pi}{4}$！沿射线 $y=x/2$ 走向原点时 $f(x,x/2)=\frac{12}{25x^2}\to+\infty$，无论怎么延拓到 $[0,1]^2$，$f$ 都无界，由 `Prop 12.1.5` 不属于 $R([0,1]^2)$。
> **看点**：这不是 `Th 12.2.2` 的反例，而是**前提越界**——动笔换序前先问 $f$ 是否有界且属于 $R(I\times J)$。至于无界反常积分，也不能笼统归入 Lebesgue 版 Fubini–Tonelli 的适用范围，而须另验条件：本例既变号（不满足 Tonelli 的非负前提），又不绝对可积——在子区域 $0<y<x/2\ (0<x\le 1)$ 上 $f>0$，先对 $y$ 积分得 $\int_0^{x/2}\lvert f\rvert\,dy=\int_0^{x/2} f\,dy=\bigl[\frac{y}{x^2+y^2}\bigr]_0^{x/2}=\frac{2}{5x}$，再对 $x\in(0,1]$ 积分发散（$\iint_{(0,1]^2}\lvert f\rvert=+\infty$），故不能据两定理直接换序。

^ex-2-2-5

---

## §3 证明 a)：截面几乎处处可积（原稿 P36–P37）

现在进入原稿 P36–P37 实际写出的核心证明——为什么整体 Riemann 可积 $f\in R(I\times J)$ 就能迫使坏截面只占一个 Lebesgue 零测集？先停一分钟想清全局蓝图和四个高危陷阱。

> [!question] 🧭 证前思考
> **入手（Markov 式计数直觉 + 阈值分层）**
> - 按 Darboux 判据，坏截面点集就是 $E:=\{x\in I : \overline{J}(f_x)-\underline{J}(f_x)>0\}$。怎样把「坏点很少」和已知的「$f\in R(I\times J)$ 总体振幅和可以任意小」连上线？
> - 借概率论里的 **Markov 不等式直觉**（[[PD-09-概率不等式与协方差相关系数#1.1 Markov 不等式（Inégalité de Markov）|PD-09 §1.1]]）：如果一堆非负账单的总额很小，那么单笔超过阈值 $\eta$ 的大户所占份额，至多是「总额 $/\eta$」。
> - **直觉的失效边界（为什么不能直接写积分或直接估计 $E$）**：第一，此时还没证明 $g(x):=\overline{J}(f_x)-\underline{J}(f_x)$ 可积（这要由 [[#§4 证明 b)、c)：外函数可积与累次积分相等〔补证〕|§4]] 的加强结论及线性性可得，而 `b)` 本身只述 $F,G$ 的可积性），所以不能对 $g$ 直接套积分版 Markov，只能在**乘积分割的有限和**层面做覆盖估计——让每个碰到阈值集 $D_\eta=\{x:g(x)>\eta\}$ 的小块 $I_i$，都在全局振幅和里交出至少 $\eta\lvert I_i\rvert$ 的账单！第二，$E=\{g>0\}$ 里落差可以任意逼近 $0$，没法除以一个统一阈值，必须先按 $\eta=1/n$ 分层，最后靠「零测集的可数并仍零测」合回 $E$。
> 
> **避坑**
> - *坑 1（把 $\sup/\inf$ 误当作 $\max/\min$）*：呼应第 6 篇 `E4`，上、下 Darboux 和未必被某个标记取到；幸好 $S-s$ **严格**大于 $\eta$，按上/下确界定义必有两套标记把带权差撑过 $\eta$。
> - *坑 2（乘以 $\lvert I_i\rvert$ 求和后保留严格 `<`，原稿 `〔E3〕`）*：严格不等式两边乘以可能为 $0$ 的非负数（或对空集求和）只剩 $\le$；即使坏块集非空，若 $I$ 是退化盒使坏块权重全为 $0$，严格 `<` 照样得出 $0<0$！
> - *坑 3（把本篇 $D_\eta$ 和[[12-01-多元Riemann积分与Lebesgue可积判据#4.3 点振幅、$D_f$ 与 $D_\eta$（原稿 P28 开头）|第 6 篇 §4.3]] 的 $D_\eta$ 搞混）*：第 6 篇的 $D_\eta=\{x:\operatorname{osc}(f,x)\ge\eta\}$ 是闭而紧的点振幅集；本篇的 $D_\eta=\{x\in I:\overline{J}(f_x)-\underline{J}(f_x)>\eta\}$ 用严格 `>`、测截面落差、未必闭。
> - *坑 4（忘掉见证点 $x_i$ 与标记 $\xi,\tilde\xi$ 都依赖坏块下标 $i$）*：原稿省去了下标 $i$，自己推演时务必记清——每块坏块 $I_i$ 挑的是**自己**的 $x_i\in I_i\cap D_\eta$ 和专属标记。

### 3.1 归约到阈值集与可数并（原稿 P36 蓝字）

按 `〔E4〕` 前提，$f$ 在 $I\times J$ 上有界，故每条截面 $f_x$ 在 $J$ 上有界，上下积分 $\underline{J}(f_x),\overline{J}(f_x)$ 良定。由 [[12-01-多元Riemann积分与Lebesgue可积判据#5.4 Th 12.1.17 Darboux 可积判据（原稿 P30，本篇正文终点）|第 6 篇 Th 12.1.17]]（原稿 P36 蓝字 `D'après Darbaux`，拼写校订为 `Darboux`），有

$$
f_x\notin R(J) \iff \underline{J}(f_x) < \overline{J}(f_x) \iff \overline{J}(f_x) - \underline{J}(f_x) > 0.
$$

对每个 $\eta>0$，定义阈值集

$$
D_\eta := \bigl\{x\in I : \overline{J}(f_x) - \underline{J}(f_x) > \eta\bigr\}.
$$

**可数并分解〔补证〕**（原稿此处跳步，已补齐）：我们验证 $\{x\in I : f_x\notin R(J)\} = \bigcup_{n=1}^{\infty} D_{1/n}$。

- 若 $x\in D_{1/n}$，则 $\overline{J}(f_x)-\underline{J}(f_x)>1/n>0$，故 $f_x\notin R(J)$。
- 反之，若 $f_x\notin R(J)$，则 $d:=\overline{J}(f_x)-\underline{J}(f_x)>0$；由 Archimedean 性质，存在正整数 $n>1/d$，即 $d>1/n$，从而 $x\in D_{1/n}$。

↳ *为什么归约到这里就够了*：由 [[12-01-多元Riemann积分与Lebesgue可积判据#3.2 Lemme 12.1.7 零测集的五条基本性质（a–e）|第 6 篇 Lemme 12.1.7 b)]]，可数个 Lebesgue 零测集之并仍是 Lebesgue 零测集。因此只需证明「对任意 $\eta>0$，均有 $\operatorname{Leb}(D_\eta)=0$」（实际只需 $\eta=1/n$），即可推出 $\{x\in I:f_x\notin R(J)\}$ 在 $\mathbb{R}^n$ 中零测。

### 3.2 乘积分割与步长勾股关系〔补证〕

原稿 P36 蓝字任取 $I$ 的分割 $P=\{I_1,\dots,I_k\}$ 与 $J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$（正文用 $\ell$ 替代易与数字 `1` 混淆的 $l$），随后直接写下**乘积分割**（*partition produit*，编者补充的标准法语术语，原稿未写）：

$$
R := \bigl\{I_i\times J_j : 1\le i\le k,\; 1\le j\le \ell\bigr\}.
$$

原稿跳过了「$R$ 确为分割」和「乘积步长公式」两处验证，这里用压缩三段补全：

- **想法**：按分割定义逐条验完「闭盒、覆盖、内部不交」，再用欧氏直径的勾股定理算出 $\lambda(R)$ 与 $\lambda(P),\lambda(Q)$ 的精确关系。
- **演算**：
  1. **$R$ 是 $I\times J$ 的合法分割**：
     - ① 每块 $I_i=\prod_{r=1}^n[a_r,b_r]$ 与 $J_j=\prod_{s=1}^m[c_s,d_s]$ 都是闭盒，其笛卡尔积 $I_i\times J_j$ 仍是 $\mathbb{R}^{n+m}$ 中的闭盒（第 6 篇 `Déf 12.1.1`）。
     - ② $\bigcup_{i=1}^k\bigcup_{j=1}^\ell (I_i\times J_j)=\bigl(\bigcup_{i=1}^k I_i\bigr)\times\bigl(\bigcup_{j=1}^\ell J_j\bigr)=I\times J$，完整铺满。
     - ③ 由乘积拓扑知 $\operatorname{int}_{\mathbb{R}^{n+m}}(I_i\times J_j)=\operatorname{int}_{\mathbb{R}^n}(I_i)\times\operatorname{int}_{\mathbb{R}^m}(J_j)$（任一因子退化则内部为空）。当 $(i,j)\ne(i',j')$ 时，必有 $i\ne i'$ 或 $j\ne j'$，相应因子内部不交，故两乘积块内部不交。
  2. **步长的勾股关系**：按 [[12-01-多元Riemann积分与Lebesgue可积判据#1.3 Déf 12.1.2 分割、标记与步长|第 6 篇 Déf 12.1.2]]，闭盒直径是对角线的欧氏长度，故 $\operatorname{diam}(I_i\times J_j)=\sqrt{\operatorname{diam}(I_i)^2+\operatorname{diam}(J_j)^2}$。对下标 $i,j$ 各自独立取最大值，立得
     $$
     \lambda(R) = \sqrt{\lambda(P)^2 + \lambda(Q)^2} \le \sqrt{2}\,\max\bigl(\lambda(P),\,\lambda(Q)\bigr).
     $$
  3. **任意细的 $(P,Q)$ 存在（含退化盒）**：对任意 $\delta>0$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#1.4 Prop 12.1.3 步长基 $\mathcal{B}$|第 6 篇 Prop 12.1.3]]，存在分割 $P,Q$ 使 $\lambda(P)<\delta,\ \lambda(Q)<\delta$（具体只需细分子盒的正长边；全零长边的单点盒取单块即有 $\lambda=0<\delta$）。
- **看点**：千万别把 $\lambda(R)$ 误记成 $\max(\lambda(P),\lambda(Q))$！比如 $\lambda(P)=\frac32,\ \lambda(Q)=2$ 时，$\max=2$，而真实斜边步长是 $\lambda(R)=\frac52$，若步长门槛是 $\frac94$ 就会误放行。另外留意撞名：本篇无括号的 $R$ 是乘积分割，带括号的 $R(I\times J)$ 是可积函数类（见 [[#6.2 本课记号对照、符号撞名警示与新增中法术语表|§6.2]] 撞名表）。

### 3.3 坏块振幅估计：讲透 P36 末行红字批注

固定任意 $\eta>0$，把所有碰到 $D_\eta$ 的坏块下标收进集合

$$
A := \bigl\{i\in\{1,\dots,k\} : I_i\cap D_\eta \ne \varnothing\bigr\}.
$$

**先看一眼 $\lvert J\rvert=0$ 的退化情形〔补证〕**（原稿此处跳步，已补齐）：若 $\lvert J\rvert=0$，则每条截面 $f_x$ 的所有 Darboux 上下和恒为 $0$，故 $\overline{J}(f_x)=\underline{J}(f_x)=0$，从而 $D_\eta=\varnothing$、$A=\varnothing$，$\operatorname{Leb}(D_\eta)=0$ 已平凡成立，无需往下取点。下面考察任意坏块下标 $i\in A$（这自动蕴含 $D_\eta\ne\varnothing$ 且 $\lvert J\rvert>0$）。

因为 $I_i\cap D_\eta\ne\varnothing$，我们选取一个**依赖 $i$ 的见证点** $x_i\in I_i\cap D_\eta$（原稿简写为 $x$，未标下标 $i$），满足 $\overline{J}(f_{x_i})-\underline{J}(f_{x_i})>\eta$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#5.1 Déf 12.1.14 Darboux 上下和|第 6 篇 §5.1]] 与 `Th 12.1.16`（上和不小于上积分，下和不大于下积分），对 $J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$ 有

$$
S(f_{x_i}, Q) - s(f_{x_i}, Q) = \sum_{j=1}^{\ell} \operatorname{osc}(f_{x_i}, J_j)\,\lvert J_j\rvert \ge \overline{J}(f_{x_i}) - \underline{J}(f_{x_i}) > \eta.
$$

↳ *为什么存在两套标记 $\xi,\tilde\xi$ 让加权差严格大于 $\eta$（不假定极值可达）*：由 [[12-01-多元Riemann积分与Lebesgue可积判据#5.2 Lemme 12.1.15 Darboux 和的三条性质（a–c）|第 6 篇 Lemme 12.1.15 a)]]（已按第 6 篇 `E4` 修正为 $\sup/\inf$），上和是带点和的上确界、下和是带点和的下确界。记严格正余量 $d:=S(f_{x_i},Q)-s(f_{x_i},Q)-\eta>0$（此时必有 $\lvert J\rvert>0$）；在每块 $J_j$ 中分别取 $\xi_j,\tilde\xi_j\in J_j$，使

$$
f(x_i,\xi_j) > \sup_{J_j} f_{x_i} - \frac{d}{4\lvert J\rvert}, \qquad f(x_i,\tilde\xi_j) < \inf_{J_j} f_{x_i} + \frac{d}{4\lvert J\rvert}.
$$

相减乘 $\lvert J_j\rvert$ 求和，误差不超过 $\frac{d}{2\lvert J\rvert}\sum_{j=1}^\ell\lvert J_j\rvert=\frac{d}{2}$，于是存在依赖 $i$ 的两套标记 $\xi,\tilde\xi$ 使

$$
\sum_{j=1}^{\ell} \bigl(f(x_i,\xi_j) - f(x_i,\tilde\xi_j)\bigr)\,\lvert J_j\rvert > S(f_{x_i},Q) - s(f_{x_i},Q) - \frac{d}{2} = \eta + \frac{d}{2} > \eta.
$$

**现在重点拆解你在原稿 P36 末行写下的两处红字批注**：

- 你在 $\bigl(f(x,\xi_j)-f(x,\tilde\xi_j)\bigr)$ 下方用红色弧线划出来，写上 **`≤ osc(f, I_{ij})`**；
- 又在右侧补注 **`I_{ij} = I_i × J_j`**。

这一步正是整段证明把「一维截面的局部病态」转化成「二维整块的全局振幅」的枢纽！记乘积子块 $I_{ij}:=I_i\times J_j$。因为见证点 $x_i\in I_i$，而两个标记 $\xi_j,\tilde\xi_j$ 都落在 $J_j$ 里，所以两个点 $(x_i,\xi_j)$ 与 $(x_i,\tilde\xi_j)$ **都属于闭盒 $I_{ij}=I_i\times J_j$，可在边界上**（例如 $x_i=\frac12$ 恰在共边处，退化块更是内部为空）。

既然两点都属于 $I_{ij}$，前者不超过 $f$ 在整块 $I_{ij}$ 上的上确界，后者不低于 $f$ 在整块 $I_{ij}$ 上的下确界，于是

$$
f(x_i,\xi_j) - f(x_i,\tilde\xi_j) \le \sup_{I_{ij}} f - \inf_{I_{ij}} f = \operatorname{osc}(f, I_{ij}).
$$

用一句大白话说：**沿着一块地砖里某一条竖线的最大落差，绝不可能超过整块地砖里的最大落差**（比如[[#^ex-1-1-1|例 1.1-1]] 的 $f(x,y)=x+2y$ 在右上块 $[\frac12,2]\times[4,6]$ 上整体振幅是 $\frac{11}{2}$，而固定任意 $x_2$ 的竖线振幅只有 $4$）。代入上式并乘非负权重 $\lvert J_j\rvert$，即得对每个坏块下标 $i\in A$ 成立的单块估计：

$$
\eta < \sum_{j=1}^{\ell} \operatorname{osc}(f, I_{ij})\,\lvert J_j\rvert \qquad (\forall i\in A).
$$

### 3.4 求和缩放与讲透 P37 红字体积等式〔E3〕

把刚刚对每个 $i\in A$ 得到的单块估计两边同乘非负体积 $\lvert I_i\rvert\ge 0$，再对所有坏块下标 $i\in A$ 求和，得到

$$
\eta \sum_{i\in A}\lvert I_i\rvert \le \sum_{i\in A}\sum_{j=1}^{\ell} \operatorname{osc}(f, I_{ij})\,\lvert I_i\rvert\,\lvert J_j\rvert.
$$

**为什么要把原稿 P37 第 2 行与第 4 行的严格 `<` 改为 `≤`〔E3〕**：严格不等式两边乘以可能为 $0$ 的数，或对空指标集求和，都只能保留 $\le$！最直接的反例是坏块集为空（$A=\varnothing$，如常函数 $f\equiv 0$），空和为 $0$，原稿直接得出 $0<0$。把两处 $<$ 统一改为 **$\le$** 后得到 $0\le 0$，且丝毫不影响下一步从总振幅和 $<\eta\varepsilon$ 推出严格 $<\varepsilon$（见 [[#6.3 原稿勘误表|§6.3]] 勘误表 `E3`）。

> [!note]- 退化盒细节：边界例 8a（即使 $A\ne\varnothing$ 也保不住严格 $<$，可先跳过）
> 取退化闭盒 $I=\{0\}\subset\mathbb{R}$、$J=[0,1]$ 上的**有界**函数 $f(0,y):=\mathbf{1}_{\mathbb{Q}}(y)$（完全满足 `〔E4〕` 补全后的全部前提）。此时 $\underline{J}(f_0)=0,\ \overline{J}(f_0)=1$，取 $\eta=\frac12$ 与单块分割 $P=\{\{0\}\}$ 后，坏块集 $A=\{1\}$ **非空**，但唯一的坏块体积 $\lvert I_1\rvert=0$，原稿严格 `<` 依然算出 $0<0$！这说明**哪怕排除 $A=\varnothing$ 也保不住严格 $<$**，统一改为 $\le$ 才彻底严密。

^ex-8a

**现在拆解你在原稿 P37 第 2 行中段画出的红字批注**：你在 `|I_i||J_j|` 下划红横线，正上方竖排等号标出红字 **`|I_{ij}|`**。按 [[12-01-多元Riemann积分与Lebesgue可积判据#1.1 Déf 12.1.1 闭区间与体积|第 6 篇 Déf 12.1.1]]，闭盒体积是各边长的连乘积，所以乘积闭盒 $I_{ij}=I_i\times J_j$ 的体积就是两因子体积之积：

$$
\lvert I_{ij}\rvert = \lvert I_i\times J_j\rvert = \lvert I_i\rvert\cdot\lvert J_j\rvert.
$$

务必看清等式里三个体积**分别按 $n$、$m$、$n+m$ 维计算**（$n$ 与 $m$ 可相同）：$\lvert I_i\rvert$ 是 $n$ 维体积，$\lvert J_j\rvert$ 是 $m$ 维体积，$\lvert I_{ij}\rvert$ 是 $(n+m)$ 维体积（二维里就是「横边长 $\times$ 竖边长 $=$ 小矩形面积」）。

接着，因为每块乘积盒都满足 $\operatorname{osc}(f,I_{ij})\,\lvert I_{ij}\rvert\ge 0$，把外层求和从坏块 $i\in A$ 补齐到全部 $1\le i\le k$ 只会增大右端：

$$
\eta \sum_{i\in A}\lvert I_i\rvert \le \sum_{i\in A}\sum_{j=1}^{\ell}\operatorname{osc}(f,I_{ij})\,\lvert I_{ij}\rvert \le \sum_{i=1}^{k}\sum_{j=1}^{\ell}\operatorname{osc}(f,I_{ij})\,\lvert I_{ij}\rvert = S(f,R) - s(f,R).
$$

两边同除以 $\eta>0$，我们就拿到了整段证明的**核心主估计**（按 `〔E3〕` 写 $\le$）：

$$
\sum_{i\in A}\lvert I_i\rvert \le \frac{1}{\eta}\sum_{i=1}^{k}\sum_{j=1}^{\ell}\operatorname{osc}(f,I_{ij})\,\lvert I_{ij}\rvert = \frac{S(f,R)-s(f,R)}{\eta}. \tag{*}
$$

### 3.5 有限覆盖收尾与 Jordan 零测洞察（原稿 P37 末段）

**第一步（坏块盖住 $D_\eta$）**：因为 $D_\eta\subset I=\bigcup_{i=1}^k I_i$，每个 $x\in D_\eta$ 必落在某个子盒 $I_i$ 里，从而 $I_i\cap D_\eta\ne\varnothing$，即 $i\in A$。因此有限闭盒族 $\{I_i : i\in A\}$ 完整覆盖 $D_\eta$（原稿 P37 第 3 行法语手写字形似 `reconvert pas`，实为 `recouvert par`「被……覆盖」，见 [[#6.3 原稿勘误表|§6.3]] 拼写汇总；若某点恰好踩在两块共边上，两块都被收进 $A$，只会让覆盖体积和更大，不影响上界）：

$$
D_\eta \subset \bigcup_{i\in A} I_i.
$$

**第二步（用振幅和判据压预算到 $<\eta\varepsilon$）**：给定任意 $\varepsilon>0$。因为 $f\in R(I\times J)$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#4.1 Prop 12.1.12 振幅和判据|第 6 篇 Prop 12.1.12]]，对目标预算 **$\varepsilon':=\eta\varepsilon>0$**（切记乘上 $\eta$！仅取 $\varepsilon$ 不能对任意 $\eta>0$ 保证目标，$0<\eta<1$ 时界 $\varepsilon/\eta$ 可能过大），存在 $\delta'>0$，使得对一切步长 $\lambda(R)<\delta'$ 的分割 $R$ 都有

$$
\sum_{r}\operatorname{osc}(f,R_r)\,\lvert R_r\rvert < \eta\varepsilon.
$$

令 $\delta:=\delta'/\sqrt{2}>0$。由 [[#3.2 乘积分割与步长勾股关系〔补证〕|§3.2]] 步长勾股关系，只要分割 $(P,Q)$ 满足 $\max(\lambda(P),\lambda(Q))<\delta$，就有 $\lambda(R)\le\sqrt{2}\max(\lambda(P),\lambda(Q))<\delta'$，从而

$$
\frac{1}{\eta}\sum_{i=1}^{k}\sum_{j=1}^{\ell}\operatorname{osc}(f,I_{ij})\,\lvert I_{ij}\rvert < \varepsilon.
$$

**第三步（实例化细分割并直接按定义收尾〔补证〕；原稿此处跳步，已补齐）**：上式对「一切」细分割 $(P,Q)$ 成立；由 [[#3.2 乘积分割与步长勾股关系〔补证〕|§3.2]]（第 6 篇 `Prop 12.1.3`），确实**存在**一对满足 $\max(\lambda(P),\lambda(Q))<\delta$ 的分割 $(P,Q)$。将这对具体的 $(P,Q)$ 代入 $\text{(*)}$，立得覆盖 $D_\eta$ 的有限闭盒族 $\{I_i : i\in A\}$ 满足

$$
\sum_{i\in A}\lvert I_i\rvert \le \frac{1}{\eta}\sum_{i=1}^{k}\sum_{j=1}^{\ell}\operatorname{osc}(f,I_{ij})\,\lvert I_{ij}\rvert < \varepsilon.
$$

↳ *为什么这里直接推出 $\operatorname{Leb}(D_\eta)=0$，无需预设可测或调用外测度*：对照 [[12-01-多元Riemann积分与Lebesgue可积判据#3.1 Déf 12.1.6 Lebesgue 零测集|第 6 篇 Déf 12.1.6]]——一个集合是 Lebesgue 零测集，就是对任意 $\varepsilon>0$ 存在至多可数个闭盒覆盖它且总体积 $<\varepsilon$。有限族本身就是至多可数族！

于是直接按定义得 $\operatorname{Leb}(D_\eta)=0$，结合 [[#3.1 归约到阈值集与可数并（原稿 P36 蓝字）|§3.1]] 的可数并即证 $\{x\in I:f_x\notin R(J)\}$ 在 $\mathbb{R}^n$ 中 Lebesgue 零测。（原稿 P37 第 6 行写作 `Donc Leb(D_η)=0 ⇒ f_x est intégrable p.p x`，**原稿正文在此处停止**。）

**多看深一层：为什么单层是 Jordan 零测，合并后却只剩 Lebesgue 零测？** 仔细瞧刚才得到的覆盖 $\{I_i:i\in A\}$——它只有**有限个**闭盒！按 [[12-02-可求积集与Jordan测度及积分性质#4.2 Déf 12.1.29 Jordan 零测集（Jordan 零容）|第 7 篇 Déf 12.1.29]]，证明实际送了我们一个更强的彩蛋：**对每个固定的 $\eta>0$，$D_\eta$ 都是 $\mathbb{R}^n$ 中的 Jordan 零测集**！

可最后拼回整个坏集用的是**可数并** $\bigcup_{n=1}^\infty D_{1/n}$。Lebesgue 零测对可数并封闭，Jordan 零测却不封闭——就像[[#^ex-2-2-2|例 2.2-2]] 的 $h(x,y)=T(x)\mathbf{1}_{\mathbb{Q}}(y)$，每层 $D_\eta$ 只是有限点集（当然 Jordan 零测），可数并起来却成了稠密的 $\mathbb{Q}\cap[0,1]$，不再是 Jordan 零测。这就是为什么 `Th 12.2.2 a)` 只能写 `Leb`。

### 3.6 水平截面一侧的对称证明〔补证〕

原稿 P37 只证完 $f_x$ 一侧即结束。利用乘积分割 $R=\{I_i\times J_j\}$ 对两个变量的完全对称性，我们补齐 $f^y$ 一侧：

由 `〔E4〕` 前提，每条水平截面 $f^y:I\to\mathbb{R}$ 有界。对每个 $\eta>0$ 令 $D_\eta':=\{y\in J:\overline{J}(f^y)-\underline{J}(f^y)>\eta\}$，同 [[#3.1 归约到阈值集与可数并（原稿 P36 蓝字）|§3.1]] 有 $\{y\in J:f^y\notin R(I)\}=\bigcup_{n=1}^\infty D'_{1/n}$，只需证对任意 $\eta>0$ 均有 $\operatorname{Leb}(D_\eta')=0$（在 $\mathbb{R}^m$ 中）。

任取分割 $P=\{I_1,\dots,I_k\}$ 与 $Q=\{J_1,\dots,J_\ell\}$，记坏块指标集 $B:=\{j\in\{1,\dots,\ell\}:J_j\cap D_\eta'\ne\varnothing\}$（若 $\lvert I\rvert=0$ 则 $D_\eta'=\varnothing$，平凡成立）。对每个 $j\in B$ 任取 $y_j\in J_j\cap D_\eta'$，同 [[#3.3 坏块振幅估计：讲透 P36 末行红字批注|§3.3]] 存在 $P$ 的两套标记 $\zeta,\tilde\zeta$ 使 $\sum_{i=1}^k\bigl(f(\zeta_i,y_j)-f(\tilde\zeta_i,y_j)\bigr)\lvert I_i\rvert>\eta$；因 $(\zeta_i,y_j),(\tilde\zeta_i,y_j)\in I_i\times J_j=I_{ij}$，立得 $\eta<\sum_{i=1}^k\operatorname{osc}(f,I_{ij})\lvert I_i\rvert$。

两边乘 $\lvert J_j\rvert\ge 0$、对 $j\in B$ 求和，并用 $\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$ 及非负项补全，得

$$
\sum_{j\in B}\lvert J_j\rvert \le \frac{1}{\eta}\sum_{i=1}^{k}\sum_{j=1}^{\ell}\operatorname{osc}(f,I_{ij})\,\lvert I_{ij}\rvert.
$$

给定 $\varepsilon>0$，取同 [[#3.5 有限覆盖收尾与 Jordan 零测洞察（原稿 P37 末段）|§3.5]] 的一对细分割 $(P,Q)$ 使右端 $<\varepsilon$，则有限闭盒族 $\{J_j:j\in B\}$ 覆盖 $D_\eta'$ 且总体积 $<\varepsilon$，故 $\operatorname{Leb}(D_\eta')=0$。由可数并封闭，即证 $\{y\in J:f^y\notin R(I)\}$ 在 $\mathbb{R}^m$ 中 Lebesgue 零测。$\blacksquare$

> [!summary] 🔁 证后总结
> - **核心方法**：**阈值分层（$D_\eta$）+ 乘积分割（$R=P\times Q$）+ 局部振幅升维成全局振幅和（Markov 式计数）+ 可数并收拢**。一句话记住：每个坏点在 $D_\eta$ 里至少「吃掉」$\eta$ 的振幅，迫使所在块交出 $\eta\lvert I_i\rvert$ 的账单；整体振幅和可以任意小，坏块总体积就只能任意小。
> - **等价捷径（可跳过选标记）**：正文为紧扣原稿 P36 红字保留了「选两套标记 $\xi,\tilde\xi$」的路线；但其实因切片 $\{x_i\}\times J_j\subset I_{ij}$，直接由定义就有 $\operatorname{osc}(f_{x_i},J_j)\le\operatorname{osc}(f,I_{ij})$，一步就能从 $S(f_{x_i},Q)-s(f_{x_i},Q)>\eta$ 跳到 $\eta<\sum_j\operatorname{osc}(f,I_{ij})\lvert J_j\rvert$，省去选标记！
> - **反例回照**：拿[[#^ex-2-2-2|例 2.2-2]] 的 $h(x,y)=T(x)\mathbf{1}_{\mathbb{Q}}(y)$ 对照每一步——每层 $D_\eta$ 是有限点集（被有限个小闭盒盖住，Jordan 零测），可数并后才变稠密的 $\mathbb{Q}\cap[0,1]$（只剩 Lebesgue 零测）。
> - **可迁移场景**：凡是想从「全局振幅/积分很小」倒推「局部坏点构成零测集」，这套「$1/n$ 分层 → 坏块下界计数 → 压预算到 $\eta\varepsilon$」的模板可反复迁移。

---

## §4 证明 b)、c)：外函数可积与累次积分相等〔补证〕

> **范围提示**：原稿止于 P37 第 6 行（仅证完 `a)` 的 $f_x$ 一侧），本节全部为编者按模板补全的严格证明 **`〔补证〕`**，非课堂板书内容。

> [!question] 🧭 证前思考
> **入手（把二维 Darboux 和按行分组，一网打尽所有夹在 $[\underline{J},\overline{J}]$ 间的函数）**
> - 想证 $F\in R(I)$ 且 $\int_I F=\int_{I\times J}f$，手里最现成的武器仍是乘积分割 $R=\{I_i\times J_j\}$ 上的 Darboux 上下和！
> - 把二维下和 $s(f,R)=\sum_i\bigl(\sum_j m_{ij}\lvert J_j\rvert\bigr)\lvert I_i\rvert$ 按外层下标 $i$ 分组：括号里 $\sum_j m_{ij}\lvert J_j\rvert$ 不大于块内任意截面 $f_x$ 的下和 $s(f_x,Q)$，自然也不大于 $\underline{J}(f_x)$；上和完全对称！
> - 顺势把任意满足 $\underline{J}(f_x)\le\Phi(x)\le\overline{J}(f_x)$ 的函数 $\Phi$ 一起放进夹心层，一次同时证明下积分 $F$、上积分 $\overline{J}(f_\cdot)$ 乃至两者间任何函数都可积且积分相等！
> 
> **避坑**
> - *坑 1（误以为要把「和的下确界」拆成「下确界的和的等式」）*：一般 $\inf_x\sum_j\ne\sum_j\inf_x$，但我们只需要**单方向不等号**！因为 $\sum_j m_{ij}\lvert J_j\rvert$ 本身不含 $x$，它直接是 $\Phi(x)$ 在 $I_i$ 上的常数下界，对 $x\in I_i$ 取下确界立刻得 $\sum_j m_{ij}\lvert J_j\rvert\le\inf_{I_i}\Phi$。
> - *坑 2（企图对一般分割做公共加细）*：本课 `12-01` 允许一般分割，不必硬凑公共加细——直接调用 `Prop 12.1.12` 与 `Prop 12.1.3` 取细的**乘积分割** $R$，一步把 $S(f,R)-s(f,R)$ 压到 $<\varepsilon$。
> - *坑 3（企图用「a) 给出 $F$ 几乎处处等于某函数」直接推 $F\in R(I)$）*：Riemann 积分下「几乎处处相等」**不传递可积性**（回看[[#^ex-1-2-2|例 1.2-2]] 反例 3）；必须走下面这条双边夹逼链。

**证明〔补证〕.** 由 `〔E4〕` 前提，设 $\lvert f(x,y)\rvert\le M\ (\forall (x,y)\in I\times J)$。任取一个在每点都满足

$$
\underline{J}(f_x) \le \Phi(x) \le \overline{J}(f_x) \qquad (\forall x\in I)
$$

的函数 $\Phi:I\to\mathbb{R}$。因每条截面满足 $\lvert f_x\rvert\le M$，有 $\lvert\Phi(x)\rvert\le M\lvert J\rvert$，故 **$\Phi$ 在 $I$ 上有界**，它的 Darboux 上下和与上下积分全部良定。

**第一步（固定任意乘积分割，夹住单块内的 $\Phi(x)$）**：任取 $I$ 的分割 $P=\{I_1,\dots,I_k\}$ 与 $J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$，组成乘积分割 $R=\{I_{ij}=I_i\times J_j\}$。记 $m_{ij}:=\inf_{I_{ij}}f$、$M_{ij}:=\sup_{I_{ij}}f$。

固定任意 $i\in\{1,\dots,k\}$ 与块内任意一点 $x\in I_i$。对每个 $j\in\{1,\dots,\ell\}$，因切片 $\{x\}\times J_j\subset I_i\times J_j=I_{ij}$，有

$$
m_{ij} \le \inf_{y\in J_j} f(x,y) \le \sup_{y\in J_j} f(x,y) \le M_{ij}.
$$

两边同乘非负权重 $\lvert J_j\rvert\ge 0$ 并对 $j=1,\dots,\ell$ 求和，结合 $s(f_x,Q)\le\underline{J}(f_x)\le\Phi(x)\le\overline{J}(f_x)\le S(f_x,Q)$，得到对一切 $x\in I_i$ 成立的链条：

$$
\sum_{j=1}^{\ell} m_{ij}\lvert J_j\rvert \le s(f_x,Q) \le \underline{J}(f_x) \le \Phi(x) \le \overline{J}(f_x) \le S(f_x,Q) \le \sum_{j=1}^{\ell} M_{ij}\lvert J_j\rvert.
$$

**第二步（对 $x\in I_i$ 取确界并外层求和，建立核心双边夹逼链）**：

↳ *为什么这里绝不踩「和的确界」的坑*：上面链条最左端 $\sum_{j=1}^\ell m_{ij}\lvert J_j\rvert$ 与最右端 $\sum_{j=1}^\ell M_{ij}\lvert J_j\rvert$ 都**不含 $x$**，分别是 $\Phi$ 在 $I_i$ 上的常数下界与常数上界。对 $x\in I_i$ 取下确界与上确界，立得

$$
\sum_{j=1}^{\ell} m_{ij}\lvert J_j\rvert \le \inf_{x\in I_i}\Phi(x) \le \sup_{x\in I_i}\Phi(x) \le \sum_{j=1}^{\ell} M_{ij}\lvert J_j\rvert.
$$

两边同乘 $\lvert I_i\rvert\ge 0$、对 $i=1,\dots,k$ 求和，并再次利用体积乘法 $\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$，左右两端恰好化为 $s(f,R)$ 与 $S(f,R)$，中间两项恰为 $s(\Phi,P)$ 与 $S(\Phi,P)$。于是对**任意**分割 $P,Q$ 及其乘积分割 $R$，恒有核心双边夹逼链：

$$
s(f,R) \le s(\Phi,P) \le \underline{J}(\Phi) \le \overline{J}(\Phi) \le S(\Phi,P) \le S(f,R).
$$

*(数值验真：对[[#^ex-1-1-1|例 1.1-1]] 的 $I=[0,2],J=[3,6],f(x,y)=x+2y$，取分点 $\frac12$ 与 $4$，精确算出 $\frac{185}{4}<\frac{225}{4}<60<\frac{255}{4}<\frac{295}{4}$；另一侧 $G$ 的链条为 $\frac{185}{4}<50<60<70<\frac{295}{4}$，分毫不差。)*

**第三步（取细乘积分割夹出可积性与积分等式）**：给定任意 $\varepsilon>0$。因为 $f\in R(I\times J)$，由 [[12-01-多元Riemann积分与Lebesgue可积判据#4.1 Prop 12.1.12 振幅和判据|第 6 篇 Prop 12.1.12]]（振幅和判据） 存在 $\delta'>0$，使 $\lambda(R)<\delta'$ 时 $S(f,R)-s(f,R)<\varepsilon$。按 [[#3.2 乘积分割与步长勾股关系〔补证〕|§3.2]] 取 $\delta=\delta'/\sqrt{2}$ 并调用 `Prop 12.1.3` 取一对分割 $(P,Q)$ 使 $\max(\lambda(P),\lambda(Q))<\delta$，则 $\lambda(R)<\delta'$。代入上面夹逼链立得

$$
0 \le \overline{J}(\Phi) - \underline{J}(\Phi) \le S(f,R) - s(f,R) < \varepsilon.
$$

由 $\varepsilon>0$ 的任意性，得 $\underline{J}(\Phi)=\overline{J}(\Phi)$。因 $\Phi$ 有界，由 [[12-01-多元Riemann积分与Lebesgue可积判据#5.4 Th 12.1.17 Darboux 可积判据（原稿 P30，本篇正文终点）|第 6 篇 Th 12.1.17]]（Darboux 可积判据），**$\Phi\in R(I)$** 且 $\int_I\Phi(x)\,dx=\underline{J}(\Phi)=\overline{J}(\Phi)$。

再看积分值：$\int_{I\times J}f$ 与 $\int_I\Phi$ 同时落在闭区间 $[s(f,R),S(f,R)]$ 内，因此

$$
\left\lvert \int_I\Phi(x)\,dx - \int_{I\times J}f(x,y)\,dx\,dy \right\rvert \le S(f,R) - s(f,R) < \varepsilon.
$$

再次由 $\varepsilon>0$ 的任意性，得

$$
\int_I\Phi(x)\,dx = \int_{I\times J}f(x,y)\,dx\,dy.
$$

**第四步（特取 $F$、上积分与对称施于 $G$）**：特取 $\Phi(x):=F(x)\equiv\underline{J}(f_x)$（以及 $\Phi(x):=\overline{J}(f_x)$），立得 $F\in R(I)$（以及 $\overline{J}(f_\cdot)\in R(I)$）且

$$
\int_{I\times J}f(x,y)\,dx\,dy = \int_I F(x)\,dx = \int_I\underline{J}(f_x)\,dx = \int_I\overline{J}(f_x)\,dx.
$$

完全对称地交换 $I\leftrightarrow J$、$x\leftrightarrow y$、$P\leftrightarrow Q$，对满足 $\underline{J}(f^y)\le\Psi(y)\le\overline{J}(f^y)$ 的任意 $\Psi:J\to\mathbb{R}$（特别地 $\Psi=G\equiv\underline{J}(f^y)$ 与 $\overline{J}(f^y)$）重复一至三步，立得 $G\in R(J)$ 且 $\int_J G(y)\,dy=\int_{I\times J}f(x,y)\,dx\,dy$。结论 `b)`、`c)` 全部证毕！$\blacksquare$

> [!summary] 🔁 证后总结
> 1. **不依赖 `a)` 且结果更强**：整段证明压根没用到 `a)`，并顺带证明了——不仅下、上积分函数 $\underline{J}(f_\cdot)$ 与 $\overline{J}(f_\cdot)$ 都可积且其外积分相等（结合 `a)` 或下条红星引理，二函数几乎处处相等，但未必处处相等，如[[#^ex-2-2-1|反例 1]] 在 $x=\frac12$ 处取值分别为 $0$、$1$），**逐点夹在 $[\underline{J}(f_x),\overline{J}(f_x)]$ 之间的任意函数 $\Phi$** 都满足 `b)` 与 `c)`！
> 2. **充分性而非必要性（防过度断言）**：在 $f$ 有界且整体可积的前提下，$\underline{J}(f_x)\le\Phi(x)\le\overline{J}(f_x)$ 足以保住 `b)、c)`，绝不是「越界就必然不可积」（见[[#^ex-1-2-2|例 1.2-2]] 对比：$I=[0,1]$ 单点坏集改填 $2$ 得 $2\mathbf{1}_{\{1/2\}}$，退化外域 $I=\{0\}$ 改填 $\widetilde F(0)=2$，外函数均仍可积、外积分仍为 $0$）；反过来，也不能由「几乎处处相等」直接推可积（例 1.2-2 反例 3）。
> 3. **退化闭盒直接核对与避坑（边界例 8b〔编者补充〕）**：上述证明已无缝包含退化闭盒。若 $\lvert I\rvert=0$，则 $I\times J$ 退化、整体积分为 $0$，每条 $f^y$ 在退化盒 $I$ 上积分为 $0$ 故 $G\equiv 0$，而 $F$ 是退化盒 $I$ 上有限实值函数故 $\int_I F=0$；$\lvert J\rvert=0$ 则 $F\equiv 0$ 同理；两盒皆退化则 $F\equiv 0$ 且 $G\equiv 0$。**特别避坑**：只退化一侧时**绝不能说两个外函数都恒零**——比如取 $I=\{0\},\ J=[0,1],\ f\equiv 1$，整体与两外积分全是 $0$、$G\equiv 0$，但 **$F(0)=\int_0^1 1\,dy=1\ne 0$**，只是积在单点 $I=\{0\}$ 上才得外积分 $0$！
> 4. **先证 `b)c)` 再秒推 `a)` 的另一视角**：既然已经证出 $\underline{J}(f_\cdot),\overline{J}(f_\cdot)\in R(I)$ 且外积分相等，那么非负可积函数 $g(x):=\overline{J}(f_x)-\underline{J}(f_x)\ge 0$ 满足 $\int_I g(x)\,dx=0$；直接调用 [[12-02-可求积集与Jordan测度及积分性质#5.4 Lemme 12.1.35 e) ★ 非负积分为零 $\Rightarrow$ 几乎处处为零（P34 红星）|第 7 篇红星引理 Lemme 12.1.35 e) ★]]，两行就秒推出 $g=0$ p.p.，也就是 `a)`！对比原稿 P36–P37 的直接覆盖路线，前者依赖第 7 篇红星引理，后者完全初等且白送了「每层 $D_\eta$ 都是 Jordan 零测」的额外洞察。
> 5. **既然 `b)、c)` 不依赖 `a)`，那 `a)` 到底有什么用？** 实际计算时，我们只在好点算普通内层积分并写出公式 $\varphi(x)$；`a)` 保证 $\varphi$ 与 $F$ 只在零测集上可能不同。不过 Riemann 积分下零测改值也可能毁掉可积性（[[#^ex-1-2-2|例 1.2-2]]），所以在 $f$ 有界且整体可积的前提下，坏集非空时还须核对坏点取值是否落在 $[\underline{J},\overline{J}]$ 内；而像 [[#5.2 如何联动 12-01 与 12-02 计算一般区域上的累次积分|§5.2]] 第 5 步那样截面连续或仅有有限个间断点的常见情形，坏集为空，无需操心。

---

## §5 一般区域累次积分与应用专题〔编者补充〕

> **范围提示**：本节全部为编者补充应用 **`〔编者补充〕`**（原稿 P36–P37 仅写到 `Dém. a)`，未含例题），不编造任何 `12.2.x` 编号。涉及具体一元定积分求值时，直接沿用一元微积分基本定理。

### 5.1 闭盒上连续函数情形

- **想法**：实际计算里最常遇到的是闭盒上的连续函数，此时 Fubini 定理卸下了所有下积分与零测坏集的包袱。
- **演算**：设 $I\subset\mathbb{R}^n,\ J\subset\mathbb{R}^m$ 为有界闭盒（允许退化），$f:I\times J\to\mathbb{R}$ 连续。因为有界闭盒是紧集，$f$ 自动有界且 $D_f=\varnothing$，从而 $f\in R(I\times J)$，满足 `Th 12.2.2`（含 `〔E4〕`）全部前提。对每个 $x\in I$、$y\in J$，截面 $f_x\in C(J)\subset R(J)$、$f^y\in C(I)\subset R(I)$，两个例外集均为空集，故普通意义下的累次积分处处良定且
  $$
  \int_{I\times J}f(x,y)\,dx\,dy = \int_I\left(\int_J f(x,y)\,dy\right)dx = \int_J\left(\int_I f(x,y)\,dx\right)dy
  $$
  （若任一盒退化，三者同为 $0$）。
- **看点**：矩形上连续函数可以放心直接套累次积分；真正考验功夫的，是把闭盒引擎接到下一节的一般弯曲区域上。

### 5.2 如何联动 12-01 与 12-02 计算一般区域上的累次积分

`Th 12.2.2` 只写在矩形闭盒 $I\times J$ 上，而做题遇到的几乎都是三角形、抛物线弓形、圆盘等弯曲区域 $E$。怎么把第 6 篇的 Lebesgue 判据、第 7 篇的可求积集和本篇的 Fubini 定理串成一条完整流水线？

> [!tip] 💡 直白讲：套个大矩形做零延拓，内层积分自动缩成变上下限
> 用一个大矩形 $[a,b]\times[c,d]$ 把弯曲区域 $E$ 装进去，在 $E$ 外面补 $0$ 得到零延拓 $\tilde f=f\chi_E$。对大矩形上的 $\tilde f$ 发动 `Th 12.2.2`：固定 $x$ 沿竖线切过去时，$\tilde f_x(y)$ 只在落入 $E$ 内部的那一段 $[\varphi(x),\psi(x)]$ 上非零、外面全是 $0$，于是内层积分 $\int_c^d\tilde f_x(y)\,dy$ 自然缩成了熟悉的变限积分 $\int_{\varphi(x)}^{\psi(x)}f(x,y)\,dy$！
> **直觉的失效边界**：变限公式绝不是看见边界曲线就能直接套的——只要 $E$ 边界不零测（不可求积）、或 $f$ 无界、或某条边界太病态，下面六步链就会在对应一环断掉。

以最典型的 **$x$-型区域**为例：设 $a<b$（若 $a=b$ 则 $E$ 为竖线段、两端积分平凡为 $0$），$\varphi,\psi:[a,b]\to\mathbb{R}$ 连续且 $\varphi\le\psi$，令

$$
E := \bigl\{(x,y)\in\mathbb{R}^2 : a\le x\le b,\; \varphi(x)\le y\le \psi(x)\bigr\}, \qquad f\in C(E).
$$

取常数 $c<\min_{[a,b]}\varphi$、$d>\max_{[a,b]}\psi$，于是外包闭盒 $I\times J=[a,b]\times[c,d]$ 自动非退化（按第 7 篇 `Prop 12.1.25` 积分不依赖 $c,d$ 的选法）。整个证明链严格走完以下**六步**：

1. **边界零测（调用 `12-01`）**：$E$ 有界且闭。边界 $\partial E$ 含于四段之并：上下两条连续图像 $\{(x,\varphi(x))\}$、$\{(x,\psi(x))\}$（由 [[12-01-多元Riemann积分与Lebesgue可积判据#3.4 Prop 12.1.9 连续函数的图像是零测集|第 6 篇 Prop 12.1.9]] 零测），与左右两条竖线段 $\{a\}\times[c,d]$、$\{b\}\times[c,d]$（二维退化闭盒，零测）。有限并仍零测（第 6 篇 `Lemme 12.1.7 b)`），故 $\operatorname{Leb}(\partial E)=0$。
2. **区域可求积（调用 `12-02`）**：$E$ 有界且 $\operatorname{Leb}(\partial E)=0$，由 [[12-02-可求积集与Jordan测度及积分性质#2.1 Déf 12.1.20 可求积集（P30 绿字「可允许的.」）与 Exemples ①②|第 7 篇 Déf 12.1.20]]，**$E$ 可求积**。
3. **函数在 $E$ 上可积（调用 `12-02`）**：$E$ 闭且有界即为紧集，故 $f\in C(E)$ 自动有界且相对间断集 $D_f=\varnothing$。由 [[12-02-可求积集与Jordan测度及积分性质#3.3 Th 12.1.26 可求积集上的 Lebesgue 可积判据与记号 $R(E)$|第 7 篇 Th 12.1.26]]（可求积集 Lebesgue 可积判据），**$f\in R(E)$**。
4. **零延拓落入闭盒 Fubini 前提（调用 `12-02`）**：按 [[12-02-可求积集与Jordan测度及积分性质#3.1 Déf 12.1.24 有界集上积分的定义〔E3〕|第 7 篇 Déf 12.1.24]]，零延拓 $\tilde f:=f\chi_E$ 在 $[a,b]\times[c,d]$ 上有界且属于 $R([a,b]\times[c,d])$，并且 $\int_E f=\int_{[a,b]\times[c,d]}\tilde f$。
5. **每条竖直截面处处可积**：固定任意 $x\in[a,b]$，按第 7 篇零延拓约定，竖直截面 $\tilde f_x(y)$ 在 $y\in[\varphi(x),\psi(x)]$ 内取 $f(x,y)$、其余取 $0$（避免在 $E$ 外求未定义的 $f(x,y)$）。它在 $[c,d]$ 上有界，且至多在 $y=\varphi(x)$ 与 $y=\psi(x)$ 两个端点间断。只有有限个间断点的有界一元函数属于 $R([c,d])$（第 6 篇 `Th 12.1.13` 一维版），故例外集为空，且
   $$
   F(x) = \int_c^d \tilde f_x(y)\,dy = \int_{\varphi(x)}^{\psi(x)} f(x,y)\,dy
   $$
   （若某点 $\varphi(x)=\psi(x)$，则 $\tilde f_x$ 至多在该单点非零，积分为 $0=\int_{\varphi(x)}^{\varphi(x)}f(x,y)\,dy$，依然成立）。
6. **发动 `Th 12.2.2` 收官**：$\tilde f$ 满足 `Th 12.2.2` 全部前提，由结论 c) 立得
   $$
   \int_E f(x,y)\,dx\,dy = \int_{[a,b]\times[c,d]}\tilde f(x,y)\,dx\,dy = \int_a^b\left(\int_{\varphi(x)}^{\psi(x)} f(x,y)\,dy\right)dx.
   $$

对称地，若 $E$ 也能写成 $y$-型区域 $\{u\le y\le v,\ \alpha(y)\le x\le\beta(y)\}$（其中 $[u,v]$ 为 $E$ 的 $y$-投影，$\alpha,\beta:[u,v]\to\mathbb{R}$ 连续且 $\alpha\le\beta$；外包闭盒可取 $[a',b']\times[u,v]$ 使 $a'<\min\alpha,\ b'>\max\beta$），就同样得到先对 $x$ 后对 $y$ 的变限公式 $\int_E f(x,y)\,dx\,dy=\int_u^v\bigl(\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx\bigr)dy$（投影退化 $u=v$ 时两端均为 $0$；画图定限实操亦可对照 [[Stat110-02-Ch7-联合分布与多元正态|Stat 110 Ch7]]）。

### 5.3 例题 A：抛物线与直线围成区域的双序计算

> [!example] 📝 例题 5.3-A（一般区域的双序 Fubini 计算）
> 设平面区域 $E:=\bigl\{(x,y)\in\mathbb{R}^2 : 0\le x\le 1,\; x^2\le y\le x\bigr\}$，计算二重积分 $\displaystyle\int_E xy\,dx\,dy$（要求走通前提核对，并用两种积分次序互验）。

> [!question] 🧭 解题前思考
> **入手**
> - 先画草图：在 $[0,1]$ 上，抛物线 $y=x^2$ 在下方、直线 $y=x$ 在上方，交于 $(0,0)$ 与 $(1,1)$，围成一枚弯月形区域。
> - 它既是 $x$-型区域（$0\le x\le 1,\ x^2\le y\le x$），又是 $y$-型区域（$0\le y\le 1,\ y\le x\le\sqrt{y}$），两种次序都好算，正好做双序互验。
> 
> **避坑**
> - *坑 1（写反上下限）*：在 $[0,1]$ 内是 $x^2\le x$ 与 $y\le\sqrt{y}$，千万别凭 $x>1$ 的直觉把上下限颠倒！
> - *坑 2（跳过前提核对）*：严格分析课里，先用三行把六步链交代清楚，再动笔算累次积分。

**解.**

**第一步（核对六步前提链）**：$E\subset[0,1]^2$ 闭且有界。$\partial E$ 含于连续函数图像 $y=x^2$ 与 $y=x$（$x\in[0,1]$）之并，由第 6 篇 `Prop 12.1.9` 与 `Lemme 12.1.7 b)` 得 $\operatorname{Leb}(\partial E)=0$，故 $E$ 可求积（第 7 篇 `Déf 12.1.20`）。

$f(x,y)=xy$ 在紧集 $E$ 上连续，故有界且 $f\in R(E)$（第 7 篇 `Th 12.1.26`）。取外包闭盒 $[0,1]^2$ 与零延拓 $\tilde f=f\chi_E$，则 $\tilde f$ 有界且 $\tilde f\in R([0,1]^2)$（第 7 篇 `Déf 12.1.24`）。

**第二步（次序一：先对 $y$ 后对 $x$）**：固定 $x\in[0,1]$，竖直截面 $\tilde f_x(y)=xy\,\mathbf{1}_{[x^2,x]}(y)$ 至多在 $y=x^2,x$ 两点间断，处处可积，且

$$
F(x) = \int_0^1 \tilde f_x(y)\,dy = \int_{x^2}^{x} xy\,dy = x\left[\frac{y^2}{2}\right]_{x^2}^{x} = \frac{1}{2}(x^3 - x^5).
$$

↳ *为什么端点 $x=0,1$ 退化成单点也不影响*：在 $x=0,1$ 处 $x^2=x$，截面至多在单点非零，积分为 $0$，与公式 $\frac12(x^3-x^5)$ 的代入值完全一致。

由 `Th 12.2.2 c)` 得

$$
\int_E xy\,dx\,dy = \int_0^1 \frac{1}{2}(x^3 - x^5)\,dx = \frac{1}{2}\left(\frac{1}{4} - \frac{1}{6}\right) = \frac{1}{24}.
$$

**第三步（次序二：先对 $x$ 后对 $y$ 互验）**：对 $(x,y)\in[0,1]^2$，$x^2\le y\le x\iff y\le x\le\sqrt{y}$。固定 $y\in[0,1]$，水平截面 $\tilde f^y(x)=xy\,\mathbf{1}_{[y,\sqrt{y}]}(x)$ 至多两点间断，处处可积，且

$$
G(y) = \int_y^{\sqrt{y}} xy\,dx = y\left[\frac{x^2}{2}\right]_y^{\sqrt{y}} = \frac{1}{2}(y^2 - y^3).
$$

再次由 `Th 12.2.2 c)` 得

$$
\int_E xy\,dx\,dy = \int_0^1 \frac{1}{2}(y^2 - y^3)\,dy = \frac{1}{2}\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{24}.
$$

**量级复核**：区域面积 $\mu(E)=\int_0^1(x-x^2)\,dx=\frac16$；在 $E$ 上 $0\le xy\le 1$，由 [[12-02-可求积集与Jordan测度及积分性质#5.9 Prop 12.1.40 a)–b) 单调性与上下界估计〔E4〕|第 7 篇 Prop 12.1.40 b)]]（上下界估计） 知积分必在 $[0,\frac16]$ 内，结果 $\frac{1}{24}$ 合理且双序一致。$\blacksquare$

> [!summary] 🔁 解题后总结
> **核心方法**：画图定限 → 六步前提链（边界零测 → 可求积 → 零延拓有界可积 → 截面有限间断）→ 双序 Fubini 互验。
> **对照排雷小例**：在三角形 $T=\{0\le y\le x\le 1\}$ 上算 $\int_T(x+2y)\,dx\,dy$，两序均得 $\frac23$；若互换同一内积分的上下限会得 $-\frac23$，若误取对角线另一侧的三角形 $\{0\le x\le y\le 1\}$ 才得 $\frac56$，漏掉区域限制算成整正方形则得 $\frac32$。注意粗界 $\mu(T)\cdot[\min_T f,\max_T f]=[0,\frac32]$ 同时容纳 $\frac23,\frac56,\frac32$，无法据此识别后两个错值——因此必须从原不等式独立定限、双序复算，区间估计只能用来排除越界值。

### 5.4 例题 B：交换积分次序破解无初等原函数积分

> [!example] 📝 例题 5.4-B（交换次序化解「算不动」的累次积分）
> 计算累次积分 $\displaystyle\int_0^1\left(\int_y^1 e^{x^2}\,dx\right)dy$。

> [!question] 🧭 解题前思考
> **入手**：内层 $\int_y^1 e^{x^2}\,dx$ 没有初等原函数，按原次序死路一条！既然 `Th 12.2.2 c)` 保证重积分等于两个累次积分，就把式子还原成平面区域 $E$ 上的二重积分再换序——先对 $y$ 积分时 $e^{x^2}$ 是常数，白送一个因子 $x$，正好凑成 $x^2$ 的导数！
> **避坑**：切忌「看见两个积分号就直接硬换上下限」；必须先确认对应的零延拓满足 `Th 12.2.2`，且画图时看清 $y\le x\le 1$ 是对角线**下方**的三角形，别画成上方。

**解.**

1. **还原区域并核验前提**：记闭三角形 $E:=\{(x,y)\in\mathbb{R}^2: 0\le y\le 1,\; y\le x\le 1\}=\{(x,y): 0\le x\le 1,\; 0\le y\le x\}$。$\partial E$ 由三条线段组成，零测，故 $E$ 可求积；$f(x,y)=e^{x^2}$ 在紧集 $E$ 上连续，故有界且 $f\in R(E)$。取外包闭盒 $[0,1]^2$ 与零延拓 $\tilde f=f\chi_E\in R([0,1]^2)$，其水平与竖直截面各至多在 $x=y$ 一处间断，两族截面处处可积。
2. **发动 `Th 12.2.2 c)` 换序计算**：
   $$
   \int_0^1\left(\int_y^1 e^{x^2}\,dx\right)dy = \int_{[0,1]^2}\tilde f = \int_0^1\left(\int_0^x e^{x^2}\,dy\right)dx = \int_0^1 x e^{x^2}\,dx = \left[\frac{1}{2}e^{x^2}\right]_0^1 = \frac{e-1}{2}.
   $$
3. **区间复核**：$\mu(E)=\frac12$，在 $E$ 上 $1\le e^{x^2}\le e$，积分必落在 $[\frac12,\frac e2]\approx[0.500,1.359]$ 内；$\frac{e-1}{2}\approx 0.8591$ 稳居其中。$\blacksquare$

> [!summary] 🔁 解题后总结
> **核心方法**：「还原二重积分 + 验前提 → 换序凑导数」是 Fubini 定理最经典的实战用法（文末[[#6.5 梯级自测题（题目）|自测题 ②]] 是同一思路的独立演练）。

### 5.5 回收前两篇「禁止使用 Fubini」的遗留题

- **想法**：前两篇里为了不超纲，我们硬靠 $N\times N$ 均匀网格数像素块才算出的几道题，现在套上 Fubini 引擎，体会一下什么叫「降维打击」。
- **演算**：
  1. **回收 [[12-01-多元Riemann积分与Lebesgue可积判据#6.1 例题 6-1：二维可积性判定与积分计算|第 6 篇例题 6-1 (1)]] 与 [[12-02-可求积集与Jordan测度及积分性质#7.5 梯级自测题（题目）|第 7 篇自测题 ②]]**：抛物线区域 $E=\{0\le x\le 1,\ 0\le y\le x^2\}$ 已证可求积，$\chi_E\in R([0,1]^2)$ 且竖直截面至多单点间断。由 `Th 12.2.2 c)` 一行出答案：
     $$
     \mu(E) = \int_{[0,1]^2}\mathbf{1}_{\{y\le x^2\}}\,dx\,dy = \int_0^1\left(\int_0^{x^2} 1\,dy\right)dx = \int_0^1 x^2\,dx = \frac{1}{3}.
     $$
     第 7 篇忙活一整页的 $\lfloor(i-1)^2/N\rfloor$ 平方和夹逼，瞬间化作一行！
  2. **回收 [[12-01-多元Riemann积分与Lebesgue可积判据#6.1 例题 6-1：二维可积性判定与积分计算|第 6 篇例题 6-1 (3)]]（$f_3(x,y)=T(x)y$）与 [[12-01-多元Riemann积分与Lebesgue可积判据#7.5 梯级自测题（题目）|第 6 篇自测题 ②]]（$g(x,y)=T(x)T(y)$）**：已知两者均属于 $R([0,1]^2)$。对 $f_3$，固定 $x$ 积 $y$ 得 $F(x)=\frac12 T(x)$，再积 $x$ 得 $\frac12\int_0^1 T(x)\,dx=0$；对 $g$，每条竖直截面 $g_x(y)=T(x)T(y)$ 皆可积且积分恒为 $F(x)=T(x)\int_0^1 T(y)\,dy=0$，立得 $\int_{[0,1]^2}T(x)T(y)\,dx\,dy=0$。
- **看点**：Fubini 定理不仅大幅省力，也正面解释了为什么对连续非负函数 $f:[a,b]\to[0,+\infty)$ 与曲边梯形 $E=\{a\le x\le b,\ 0\le y\le f(x)\}$，一元定积分 $\int_a^b f(x)\,dx$ 与二维 Jordan 面积 $\mu(E)$ 必然完全一致（若 $f$ 可取负值，如在 $[a,b]$（$a<b$）上取 $f\equiv -1$，一元有向积分 $-(b-a)<0$ 并非面积）。

### 5.6 QR 视角选读：次序统计量期望与边缘密度

> [!note]- 🔍 深入：QR 视角——次序统计量期望与边缘密度〔编者补充〕
> **1. 次序统计量的期望计算**：设两只独立标的的标准化收益 $U,V$ 独立同服从 $\mathcal{U}([0,1])$，联合密度在 $[0,1]^2$ 上恒为 $1$。计算最优者收益 $\mathbb{E}[\max(U,V)]$：
> - 函数 $f(x,y)=\max(x,y)$ 在紧闭盒 $[0,1]^2$ 上连续，满足 `Th 12.2.2`。
> - 沿零体积接缝 $y=x$（调用 [[12-02-可求积集与Jordan测度及积分性质#5.7 Prop 12.1.38 区域可加性与体积有限可加性（P34 红字「交集体积为0.」）|第 7 篇 Prop 12.1.38 b)]]）把 $[0,1]^2$ 拆成 $E_1=\{y\le x\}$ 与 $E_2=\{x\le y\}$，由对称性得
>   $$
>   \mathbb{E}[\max(U,V)] = \int_{[0,1]^2}\max(x,y)\,dx\,dy = 2\int_0^1\left(\int_0^x x\,dy\right)dx = 2\int_0^1 x^2\,dx = \frac{2}{3}.
>   $$
> 
> **2. 边缘密度由截面积分得到**：设连续型随机向量 $(X,Y)$ 的联合密度 $p_{X,Y}$ 非负、在有界闭盒 $I\times J$ 外为零（可选此版本），且在 $I\times J$ 上有界并 Riemann 可积（于是 $\int_{I\times J}p_{X,Y}=1$；注意「盒外为零」不可省，例如 $[0,2]^2$ 上的均匀密度在 $[0,1]^2$ 内积分仅为 $\frac14$）。对几乎处处 $x\in I$ 取普通截面积分 $\int_J p_{X,Y}(x,y)\,dy$、在零测坏点处取下积分 $\underline{J}((p_{X,Y})_x)$、并在 $I$ 外补零，即得到边缘密度（*densité marginale*）$p_X$ 的一个版本（不能默认每条截面都有普通 Riemann 积分：例如 $[0,1]^2$ 上密度 $1+\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$ 归一且整体可积，但在 $x=\frac12$ 处截面无普通 Riemann 积分），而全概率归一 $\int_I p_X(x)\,dx=\int_{I\times J}p_{X,Y}=1$ 正是 `Th 12.2.2 c)`。
> 
> **3. 严守适用疆界**：在量化金融里，非退化二元高斯分布（协方差矩阵正定，如独立标准正态对）支撑为整个 $\mathbb{R}^2$，而独立指数或对数正态对等分布可有无界支撑（如正象限及其闭包），还有些分布的密度在边界发散（如 $\operatorname{Beta}(\frac12,\frac12)$）。这些情形已经超出本篇「有界闭盒 + 有界函数」的 Riemann 版 Fubini，需要测度论中的 **Lebesgue Fubini–Tonelli 定理**（欧氏 Lebesgue 测度下：Tonelli 要求非负可测且允许积分为 $+\infty$，Fubini 要求可测且绝对可积 $\iint\lvert f\rvert<\infty$）来兜底。

---

## §6 收尾模块

### 6.1 全景图与核心反例矩阵

学完 [[#§1 截面与函数 F、G：Notation 12.2.1（原稿 P36）|§1]]–[[#§5 一般区域累次积分与应用专题〔编者补充〕|§5]]，我们把整篇逻辑与原稿、补证、应用的关系收进一张全景图：

```mermaid
flowchart TD
  NOT["Notation 12.2.1〔E1〕〔E2〕〔E4〕<br/>截面 f_x, f^y 与外函数 F = 下积分, G = 下积分"] --> TH["Th 12.2.2 Fubini 定理〔E4〕<br/>前提：有界闭盒（允退化）+ f 有界 + f ∈ R(I×J)"]
  TH --> PA["§3 证明 a)（原稿 P36–P37 止于 f_x 侧）<br/>阈值 D_η + 乘积分割 R + P36/P37 红字〔E3〕<br/>单层 Jordan 零测 → 可数并 Lebesgue 零测"]
  TH --> PBC["§4 证明 b)、c)〔补证〕<br/>核心双边夹逼链 s(f,R) ≤ s(Φ,P) ≤ 下积分 ≤ 上积分 ≤ S(Φ,P) ≤ S(f,R)<br/>适用于任意 下积分 ≤ Φ(x) ≤ 上积分"]
  PBC -.->|"另证视角：+ 12-02 红星引理<br/>Lemme 12.1.35 e) ★"| PA
  TH --> APP["§5 一般区域累次积分〔编者补充〕<br/>12-01 边界零测 → 12-02 可求积与零延拓 → Th 12.2.2<br/>双序互验 + 换序破解无初等原函数"]
```

**全篇 8 类核心反例与边界例速查矩阵**：

| 编号与落点 | 击中的前提 / 常见误区 | 具体构造与核心结论 |
|---|---|---|
| **反例 1**（[[#2.2 关键反例与适用边界\|§2.2]] [[#^ex-2-2-1\|例 2.2-1]]） | 误以为 $f\in R(I\times J)\Rightarrow$ 每条截面都可积 | $[0,1]^2$ 上 $f=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$：$D_f=\{\frac12\}\times[0,1]$ 零测故 $f\in R$，但 $f_{1/2}=\mathbf{1}_{\mathbb{Q}}\notin R([0,1])$ |
| **反例 2**（[[#2.2 关键反例与适用边界\|§2.2]] [[#^ex-2-2-2\|例 2.2-2]]） | 误以为 a) 的例外集是 Jordan 零测，或两侧对称 | $[0,1]^2$ 上 $h=T(x)\mathbf{1}_{\mathbb{Q}}(y)$：$h\in R$，坏 $x$ 集为 $\mathbb{Q}\cap[0,1]$（Lebesgue 零测但非 Jordan 零测），坏 $y$ 集为空 |
| **反例 3**（[[#1.2 外函数 F 与 G：坏截面处怎么取值〔E1〕〔E2〕〔E4〕\|§1.2]] [[#^ex-1-2-2\|例 1.2-2]]） | 误以为坏截面处可随意填数，或误把夹逼当必要条件 | [[#^ex-2-2-2\|反例 2]] 坏处一律填 $1$ 得 $\mathbf{1}_{\mathbb{Q}\cap[0,1]}\notin R$（毁 b)），填 $0$ 则成功；对比[[#^ex-2-2-1\|反例 1]] 单点坏处改填 $2$ 仍可积（说明夹逼并非必要，充分性由 [[#§4 证明 b)、c)：外函数可积与累次积分相等〔补证〕\|§4]] 证明） |
| **反例 4**（[[#2.2 关键反例与适用边界\|§2.2]] [[#^ex-2-2-3\|例 2.2-3]]） | 误以为 Fubini 逆命题成立 | $A=\{(m/p,n/p):p\text{ 素数},\ 1\le m,n\le p-1\},\ f=\mathbf{1}_A$：两累次积分处处存在且皆为 $0$，但 $A$ 稠密使 $f\notin R([0,1]^2)$ |
| **反例 5**（[[#2.2 关键反例与适用边界\|§2.2]] [[#^ex-2-2-4\|例 2.2-4]]） | 误以为一侧普通累次积分存在即可推整体可积与 c)，或误以为仅有界就能保 b) | $[0,1]^2$ 上 $f=(2y-1)\mathbf{1}_{\mathbb{Q}}(x)$：按普通内积分仅先 $y$ 后 $x$ 存在（为 $0$）；按下积分约定则 $F\equiv 0$、$G(y)=\min(0,2y-1)$ 均连续（b) 成立），但外积分 $0\ne -\frac14$（c) 失败，$f\notin R$）。另补 $[0,1]^2$ 上 $g(x,y)=\mathbf{1}_{\mathbb{Q}}(x)$：仅有界但 $F=\mathbf{1}_{\mathbb{Q}}\notin R$，直接毁掉 b) |
| **边界例 6**（[[#2.2 关键反例与适用边界\|§2.2]] [[#^ex-2-2-5\|例 2.2-5]]） | 把无界反常积分当成 Riemann 版 Fubini 的反例 | $(0,1]^2$ 上 $f=\frac{x^2-y^2}{(x^2+y^2)^2}$：两反常累次积分分别为 $\frac{\pi}{4}$ 与 $-\frac{\pi}{4}$，因沿 $y=x/2$ 无界而不在本篇范围内；且变号、不绝对可积（$0<y<x/2$ 上先积 $y$ 得 $\frac{2}{5x}$ 发散），亦不能据 Lebesgue Fubini–Tonelli 直接换序 |
| **反例 7**（[[#1.2 外函数 F 与 G：坏截面处怎么取值〔E1〕〔E2〕〔E4〕\|§1.2]] [[#^ex-1-2-3\|例 1.2-3]]） | 删掉 `〔E4〕` 的「$f$ 有界」前提（退化盒） | $I=\{0\},J=[0,1],f(0,0)=0,f(0,y)=1/y\ (y>0)$：整体带点和恒 $0$ 故 $f\in R(I\times J)$，但 $f_0$ 无界使 $\underline{J}(f_0)$ 无定义 |
| **边界例 8a/8b**（[[#3.4 求和缩放与讲透 P37 红字体积等式〔E3〕\|§3.4]]、[[#§4 证明 b)、c)：外函数可积与累次积分相等〔补证〕\|§4]]） | ① 仅排除 $A=\varnothing$ 保 `〔E3〕` 严格 `<`；② 误以为单侧退化两外函数皆恒零 | 8a：$I=\{0\},J=[0,1],f(0,y)=\mathbf{1}_{\mathbb{Q}}(y),\eta=\frac12$ 得 $A=\{1\}\ne\varnothing$ 但 $\lvert I_1\rvert=0$（$0<0$ 失效）；8b：$I=\{0\},J=[0,1],f\equiv 1$ 得 $F(0)=1\ne 0$ 而三积分皆为 $0$ |

### 6.2 本课记号对照、符号撞名警示与新增中法术语表

**表 1：本课原稿记号 ↔ 教材通用记号对照**

| 本课原稿记号 / 缩写 | 教材常见写法 / 中文对应 | 本篇正文统一处理口径 |
|---|---|---|
| $R(I), R(J), R(I\times J)$ | $\mathcal{R}(I), \mathcal{R}(J), \mathcal{R}(I\times J)$ | **全篇统一写普通大写 $R(\cdot)$**（对齐前两篇表 1；原稿手写花体 $\mathcal{R}$） |
| $\underline{J}(f_x),\ \overline{J}(f_x)$ | $\underline{\int_J} f_x,\ \overline{\int_J} f_x$ | 保留原稿记号，显式提醒下/上积分域随截面而定（$\underline{J}(f^y)$ 积在 $I$ 上！） |
| $f_x,\ f^y$（*sections*） | $f(x,\cdot),\ f(\cdot,y)$ | 保留原稿记号，强调下标锁 $x$、上标锁 $y$ |
| $s(f,R),\ S(f,R)$ | $L(f,R),\ U(f,R)$ | 延续前两篇 Darboux 上下和记号 |
| $\sigma(f;P,\xi)$ | $S(f,P,\xi)$ | 全篇统一用分号 `;`，对齐前两篇表 1 |
| $\lambda(P),\ \lambda(Q),\ \lambda(R)$ | $\lVert P\rVert,\ \operatorname{mesh}(P)$ | 保留原稿步长记号，与外教材 Lebesgue 测度 $\lambda$ 区分 |
| $\ell$（原稿写 $l$） | $J$ 的分割块数 | 正文统一写 $\ell$，避免与数字 `1` 混淆 |
| $\eta$（原稿阈值手写形近 $y$） | 阈值参数 $\eta>0$ | 依上下文统一读作 $\eta$（哑变量，不影响论证） |
| `marquage`、`p.p.`、`Leb` | 标记（采样点集）、几乎处处（a.e.）、Lebesgue 测度 | 保留原稿法语缩写并配中文全称 |

**表 2：本篇 5 组高频符号撞名警示**

| 易混符号 | 常见混淆的两种（或多种）含义 | 正文消歧要点 |
|---|---|---|
| 闭盒 $J$ vs $\underline{J},\overline{J}$ | 第二个因子闭盒 $J\subset\mathbb{R}^m$ vs Darboux 下/上积分记号 | $\underline{J}(f^y)$ 是 $f^y$ 在 **$I$**（不是 $J$！）上的下积分，记号 `J` 并非积分域名称 |
| 本篇 $D_\eta$ vs 第 6 篇 $D_\eta$ | $\{x\in I:\overline{J}(f_x)-\underline{J}(f_x)>\eta\}$ vs [[12-01-多元Riemann积分与Lebesgue可积判据#4.3 点振幅、$D_f$ 与 $D_\eta$（原稿 P28 开头）\|第 6 篇 §4.3]] 的 $\{x\in I:\operatorname{osc}(f,x)\ge\eta\}$ | 所在空间（$I\subset\mathbb{R}^n$ vs 原整体盒）、定义量、不等号（严格 `>` vs `≥`）与拓扑性质（未必闭、单层 Jordan 零测 vs 闭而紧）全部不同 |
| 不同维数的体积 $\lvert\cdot\rvert$ | $\lvert I_i\rvert$ vs $\lvert J_j\rvert$ vs $\lvert I_{ij}\rvert$ | 分别按 $n$、$m$、$n+m$ 维计算（$n$ 与 $m$ 可相同），由 P37 红字 $\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$ 串联 |
| $R$ vs $R(I\times J)$ | 乘积分割 $R=\{I_i\times J_j\}$（无括号）vs 可积函数类 $R(I\times J)$（带括号） | 看有无括号立辨（原稿后者手写花体 $\mathcal{R}$） |
| $\ell$ / $\lambda(P)$ / $f_x,f^y$ | 块数 $l$ vs 数字 $1$；步长 $\lambda(P)$ vs 测度 $\lambda$；截面 $f_x,f^y$ vs 偏导数 / 幂次 | 块数改写 $\ell$；零测统一用 $\operatorname{Leb}$；本篇 $f_x,f^y$ 专指截面，绝非求导或乘方 |

**表 3：本篇新增中法核心术语对照（与 [[REF-01-中法数学核心术语与符号对照词典|REF-01]] 对齐）**

| 法语原词 | 中文标准译名 | 首次出现与说明 |
|---|---|---|
| *théorème de Fubini* | Fubini 定理 | [[#§0 开篇：这一篇要解决什么\|§0]] 与 [[#2.1 Th 12.2.2 Fubini 定理的完整陈述〔E4〕\|§2.1]] `Th 12.2.2`（原稿 P36 顶绿字「Fubini定理」，法语手写漏 `de` 作 `Théorème Fubini`） |
| *section* | 截面 | [[#1.1 截面函数与定义域修正〔E1〕\|§1.1]] `Notation 12.2.1`（记 $f_x, f^y$） |
| *intégrales itérées* | 累次积分 | [[#2.1 Th 12.2.2 Fubini 定理的完整陈述〔E4〕\|§2.1]] `Th 12.2.2 c)`（编者补充的标准法语术语，原稿未写） |
| *partition produit* | 乘积分割 | [[#3.2 乘积分割与步长勾股关系〔补证〕\|§3.2]]（记 $R=\{I_i\times J_j\}$；编者补充的标准法语术语，原稿未写） |

### 6.3 原稿勘误表

按本系列四分法口径，本表收录原稿 P36–P37 中可验证的 **4 项明确错误（`〔E1〕`–`〔E4〕`）** 以及表末的法语手写拼写汇总；课堂合理跳步与 P37 停笔后的留白证明已在正文以 `〔补证〕` 完整补齐。

| 编号 | 原稿位置 | 原稿写法 | 修正后写法 | 错误类型与依据 / 反例 |
|---|---|---|---|---|
| **〔E1〕** | P36 `Notation 12.2.1`（左栏） | $f_x:I\to\mathbb{R}$；$F(x)$ 分支条件写 $\text{si }f_x\in R(I)$ | $f_x:J\to\mathbb{R}$；分支条件改为 $\text{si }f_x\in R(J)$ | **定义域错配**。固定 $x\in I$ 后自由变量为 $y\in J$；同页 $\int_J$ 与 `Th 12.2.2 a)` 的 $f_x\notin R(J)$ 均为旁证。不相交区间 $I=[0,2],J=[3,6]$（[[#^ex-1-1-1\|例 1.1-1]]）立刻暴露错误 |
| **〔E2〕** | P36 `Notation 12.2.1`（右栏） | $G(x):=$；分支条件写 $\text{si }f^y\in R(J)$ | $G(y):=$；分支条件改为 $\text{si }f^y\in R(I)$ | **自变量/可积域错配**。上一行明写 $G:J\to\mathbb{R}$，同页 $f^y:I\to\mathbb{R}$、$\int_I$、`Th 12.2.2 a)` 的 $f^y\notin R(I)$ 与 `c)` 的 $\int_J G(y)\,dy$ 均为旁证 |
| **〔E3〕** | P37 第 2 行左侧 & 第 4 行（`Dém. a)`） | $\eta\sum_{i:I_i\cap D_\eta\ne\varnothing}\lvert I_i\rvert<\sum\sum\cdots$ 与 $\sum_{i:I_i\cap D_\eta\ne\varnothing}\lvert I_i\rvert<\frac{1}{\eta}\sum\sum\cdots$ | 两处严格 $<$ 统一改为 **$\le$**（末尾仍由第 5 行总振幅和 $<\eta\varepsilon$ 得严格 $<\varepsilon$） | **结论边界错（缺空集与零权坏块分支）**。当 $A=\varnothing$（如 $f\equiv 0$）时退化为 $0<0$；即使 $A\ne\varnothing$，取边界[[#^ex-8a\|例 8a]]（$I=\{0\},J=[0,1],f(0,y)=\mathbf{1}_{\mathbb{Q}}(y),\eta=\frac12$）单块分割得 $A=\{1\}$ 但 $\lvert I_1\rvert=0$，严格版仍给 $0<0$ 失效；改 $\le$ 后得 $0\le 0<\varepsilon$ |
| **〔E4〕** | P36 `Notation 12.2.1` & `Th 12.2.2`（共用） | 仅写 $I\subset\mathbb{R}^n,J\subset\mathbb{R}^m$ 两个区间且 $f\in R(I\times J)$，未写 $f$ 有界 | 统一补全为：$I\subset\mathbb{R}^n,J\subset\mathbb{R}^m$ 为有界闭盒（允许退化），$f:I\times J\to\mathbb{R}$ **有界**且 $f\in R(I\times J)$（若 $\lvert I\rvert,\lvert J\rvert>0$ 则由 `Prop 12.1.5` 自动得到） | **漏前提**。按 `12-01 Déf 12.1.1/1.4`，退化盒上任意实值函数带点和恒 $0$ 故可积，但 Darboux 上下积分要求有界。反例 7（[[#^ex-1-2-3\|例 1.2-3]]）：$I=\{0\},J=[0,1],f(0,0)=0,f(0,y)=1/y\ (y>0)$ 满足 $f\in R(I\times J)$，但 $f_0$ 无界致 $\underline{J}(f_0)$ 无定义。补「$f$ 有界」后无须排除退化盒；与 [[12-01-多元Riemann积分与Lebesgue可积判据#7.3 原稿勘误表\|第 6 篇 §7.3 `E2`]]、[[12-02-可求积集与Jordan测度及积分性质#7.3 原稿勘误表\|第 7 篇 §7.3 `E2`/`E3`]] 口径一致 |
| **拼写汇总** | P36–P37 多处（不编 E 号） | P36 `Théorème Fubini`、`Darbaux`、`mesure de Leb nulle`；P37 `reconvert pas` | 依次校订为：`Théorème de Fubini`、`Darboux`、`mesure de Lebesgue nulle`（缩写 `Leb` 保留说明）、`recouvert par`（原图 `ou` 误作 `n`、`par` 误作 `pas`） | 原稿法语拼写与手写笔误汇总，无数学歧义 |

*(说明两处**不判错**的原稿写法：① P36 `Th 12.2.2 c)` 的第二、第四个等号 $\int_I(\int_J f\,dy)\,dx$ 与 $\int_J(\int_I f\,dx)\,dy$ 系沿用 `Notation 12.2.1` 的记号约定，按 $\int_I F$、$\int_J G$ 理解；② P37 第 5 行 `∀P, Q vérifiant max(λ(P), λ(Q)) < δ` 陈述本身正确，仅省略调用 `Prop 12.1.3` 取存在一对 $(P,Q)$ 的课堂跳步。)*

### 6.4 待确认清单

> [!note]- 已定夺记录（2026-12-15，原 1 条待确认项已结案）
> 1. **闭盒非退化与 $f$ 有界（P36 `Notation 12.2.1`、`Th 12.2.2`）——编者判断（2026-12-15）**：维持书面版本现有的「$f$ 有界」补充和 [[#6.3 原稿勘误表|§6.3]] `〔E4〕`，理由同 [[12-01-多元Riemann积分与Lebesgue可积判据#7.4 待确认清单|第 6 篇 §7.4 第 2 项]]、[[12-02-可求积集与Jordan测度及积分性质#7.4 待确认清单|第 7 篇 §7.4 第 3 项]]；原稿看不出课上是否口头默认非退化或已预设 $f$ 有界，不影响正文。
> 
> *（已核实销项：① 经高分辨率原图逐行核查，P36–P37 两页均无任何问号或「疑问」批注，彩色批注确为 4 处；② P37 第 5 行右缘 `< ε` 经局部放大确认完整清晰、未截断；③ P37 第 3 行 `reconvert pas` 确系 `recouvert par` 法语手写笔误，已归入 [[#6.3 原稿勘误表|§6.3]] 拼写汇总；④ 已核查 37 页 PDF 的 P35 下半页为空白，与 `12-02` 间无遗漏内容。）*

### 6.5 梯级自测题（题目）

先合上正文，按由浅入深的顺序做完下面三道题，再点开 [[#6.6 提示与完整答案|§6.6]] 核对提示与完整解答：

**① 费曼复述题**：向一位学过第 6 篇（Darboux 判据、振幅和判据、Lebesgue 零测集）、但没看过本篇证明的同学，讲清 [[#^th-12-2-2|Th 12.2.2]] a)：设 $f$ 有界且 $f\in R(I\times J)$，为什么截面 $f_x$ 不可积的那些 $x$ 只占 $I$ 中一个 Lebesgue 零测集。必须讲到三点：
- (i) 为什么不直接估计坏集 $\{x\in I: f_x\notin R(J)\}$，而要先引入阈值 $\eta$ 与 $D_\eta$；最后又凭什么从 $D_\eta$ 回到整个坏集。
- (ii) 设小块 $I_i$ 碰到了 $D_\eta$。借原稿 P36 末行两处红字（$\le\operatorname{osc}(f,I_{ij})$、$I_{ij}=I_i\times J_j$）与 P37 红字（$\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$）讲清：块内**一个**坏点的一条截面，凭什么逼出 $\eta\lvert I_i\rvert\le\sum_{j}\operatorname{osc}(f,I_{ij})\lvert I_{ij}\rvert$；对坏块求和后为什么应写 $\le$，而不是原稿的 $<$。
- (iii) 对固定的 $\eta$，证明实际得到的是「有限个闭盒盖住 $D_\eta$、总体积 $<\varepsilon$」；既然如此，定理为什么只说 Lebesgue 零测，不说 Jordan 零测。

可以少写 $\varepsilon$-$\delta$，但每一步都要能还原成严格论证。

**② 独立应用题**：计算
$$
\int_0^1\left(\int_{\sqrt{y}}^{1}\sqrt{1+x^3}\,dx\right)dy.
$$
- (a) 把它写成某个平面区域 $E$ 上的二重积分 $\int_E f$，用不等式写出 $E$（最好画图），并证明 $E$ 可求积、$f\in R(E)$。
- (b) 取外包闭盒 $[0,1]^2$ 与零延拓 $\tilde f$。写出两族截面 $\tilde f_x$、$\tilde f^y$，指出各自的间断点，说明 [[#^th-12-2-2|Th 12.2.2]] 的前提全部满足、两个例外集都是空集。
- (c) 交换积分次序，求出精确值。
- (d) 不重算积分，只用 $\mu(E)$ 与被积函数在 $E$ 上的上下界，给出该积分的一个区间估计，用它检验 (c)；若换序时把内层上限误写成 $\sqrt{x}$，这个估计能否发现错误？

**③ 边界排雷题**（判断对错；对的给依据，错的给反例或指出缺的前提。除 (vi) 外均设 $I,J$ 为有界闭盒、$f:I\times J\to\mathbb{R}$ 有界）：
- (i) 若 $f\in R(I\times J)$，则每条截面 $f_x$ 都属于 $R(J)$。
- (ii) 若每条截面 $f_x$、$f^y$ 都可积，且两个累次积分都存在并相等，则 $f\in R(I\times J)$。
- (iii) [[#^th-12-2-2|Th 12.2.2]] a) 的结论可以加强为：$\{x\in I: f_x\notin R(J)\}$ 是 Jordan 零测集。
- (iv) 记 $N=\{x\in I: f_x\notin R(J)\}$。把 $F$ 在 $N$ 上的取值换成任意实数（$N$ 之外不变），b) 与 c) 仍然成立。
- (v) 若 $f$ 在闭盒 $I\times J$ 上连续，则两个例外集都是空集，两个累次积分的内层积分在每一点都有定义，且两个累次积分相等。
- (vi) 有人算出：$f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$ 在 $(0,1]^2$ 上，先对 $y$ 后对 $x$ 的累次（反常）积分等于 $\pi/4$，先对 $x$ 后对 $y$ 的等于 $-\pi/4$，于是断言「[[#^th-12-2-2|Th 12.2.2]] c) 有反例」。这个断言成立。

### 6.6 提示与完整答案

#### ① 费曼复述题

> [!success]- 提示与答案
> **提示**：
> - (i) 「差 $>0$」和「差 $>\eta$」哪一个能拿去和一个给定的预算 $\varepsilon$ 做除法？任何正数 $d$ 都大于某个 $1/n$。
> - (ii) 两个点 $(x_i,\xi_j)$、$(x_i,\tilde\xi_j)$ 落在哪个闭盒里？一个严格不等式两边乘一个可能为 $0$ 的非负数，还剩什么？试 $f\equiv 0$，再试 $I=\{0\}$、$J=[0,1]$、$f(0,y)=\mathbf{1}_{\mathbb{Q}}(y)$。
> - (iii) 有限个闭盒盖住 $\mathbb{Q}\cap[0,1]$ 时，它们的并是闭集。回看[[#^ex-2-2-2|反例 2]] 中每个 $D_\eta$ 有多少个点。
> 
> **完整讲稿与答案要点**：
> 
> **(i) 为什么要先按阈值分层，最后又凭什么拼回整个坏集**
> - 由 `〔E4〕` 前提 $f$ 有界，每条截面 $f_x$ 有界，上下积分 $\overline{J}(f_x)$、$\underline{J}(f_x)$ 处处良定。按 [[12-01-多元Riemann积分与Lebesgue可积判据#5.4 Th 12.1.17 Darboux 可积判据（原稿 P30，本篇正文终点）|第 6 篇 Th 12.1.17]]，$f_x\notin R(J)\iff\overline{J}(f_x)-\underline{J}(f_x)>0$。
> - 「差 $>0$」没有统一的正下界：坏点的落差可以任意逼近 $0$，你没法拿总振幅和去除以一个统一的数来「数」坏块总体积。
> - 固定阈值 $\eta>0$ 后，定义 $D_\eta:=\{x\in I:\overline{J}(f_x)-\underline{J}(f_x)>\eta\}$。现在 $D_\eta$ 里每个坏点至少贡献 $\eta$ 的落差，才能做出「总振幅和 $\ge\eta\times$ 坏块总体积」的 Markov 式计数！
> - **回到整个坏集**：对任何正落差 $d>0$，总有正整数 $n>1/d$ 使 $d>1/n$，因此 $\{x\in I:f_x\notin R(J)\}=\bigcup_{n=1}^\infty D_{1/n}$。由 [[12-01-多元Riemann积分与Lebesgue可积判据#3.2 Lemme 12.1.7 零测集的五条基本性质（a–e）|第 6 篇 Lemme 12.1.7 b)]]，可数个零测集之并仍零测，故只需证每个 $D_\eta$ 零测。
> 
> **(ii) 块内一个坏点的一条截面，凭什么逼出整块二维振幅和（含两处红字与 `〔E3〕`）**
> - 取 $I$ 的分割 $P=\{I_1,\dots,I_k\}$、$J$ 的分割 $Q=\{J_1,\dots,J_\ell\}$，拼成乘积分割 $R=\{I_{ij}=I_i\times J_j\}$（若 $\lvert J\rvert=0$ 则 $D_\eta=\varnothing$ 平凡成立）。设 $I_i\cap D_\eta\ne\varnothing$，取依赖 $i$ 的见证点 $x_i\in I_i\cap D_\eta$。
> - 因上和不小于上积分、下和不大于下积分，有 $S(f_{x_i},Q)-s(f_{x_i},Q)=\sum_{j=1}^\ell\operatorname{osc}(f_{x_i},J_j)\lvert J_j\rvert\ge\overline{J}(f_{x_i})-\underline{J}(f_{x_i})>\eta$。
> - 由 [[12-01-多元Riemann积分与Lebesgue可积判据#5.2 Lemme 12.1.15 Darboux 和的三条性质（a–c）|第 6 篇 Lemme 12.1.15 a)]]（上/下和是带点和的 $\sup/\inf$，未必可达极值），存在依赖 $i$ 的两套标记 $\xi,\tilde\xi$，使 $\sum_{j=1}^\ell\bigl(f(x_i,\xi_j)-f(x_i,\tilde\xi_j)\bigr)\lvert J_j\rvert>\eta$。
> - **P36 末行红字**：因为 $x_i\in I_i$ 且 $\xi_j,\tilde\xi_j\in J_j$，两点 $(x_i,\xi_j)$、$(x_i,\tilde\xi_j)$ 都属于乘积闭盒 $I_{ij}=I_i\times J_j$（可在边界上），因此 $f(x_i,\xi_j)-f(x_i,\tilde\xi_j)\le\sup_{I_{ij}}f-\inf_{I_{ij}}f=\operatorname{osc}(f,I_{ij})$——一条线上的落差不会超过包含它的整块振幅。由此得 $\eta<\sum_{j=1}^\ell\operatorname{osc}(f,I_{ij})\lvert J_j\rvert$。（*等价捷径*：由 $\{x_i\}\times J_j\subset I_{ij}$ 直接得 $\operatorname{osc}(f_{x_i},J_j)\le\operatorname{osc}(f,I_{ij})$，可跳过选标记。）
> - **P37 红字**：两边乘 $\lvert I_i\rvert\ge 0$，利用边长连乘公式 $\lvert I_i\rvert\lvert J_j\rvert=\lvert I_{ij}\rvert$（三者分别按 $n$、$m$、$n+m$ 维计算，$n$ 与 $m$ 可相同），得 $\eta\lvert I_i\rvert\le\sum_{j=1}^\ell\operatorname{osc}(f,I_{ij})\lvert I_{ij}\rvert$。
> - 对坏指标集 $A=\{i:I_i\cap D_\eta\ne\varnothing\}$ 求和并补齐其余非负项，得 $\eta\sum_{i\in A}\lvert I_i\rvert\le\sum_{i=1}^k\sum_{j=1}^\ell\operatorname{osc}(f,I_{ij})\lvert I_{ij}\rvert=S(f,R)-s(f,R)$。
> - **为什么必须写 $\le$ 而不是原稿的 $<$〔E3〕**：严格不等式乘以可能为 $0$ 的非负数（或对空集求和）只能保留 $\le$。两种反例：① $A=\varnothing$（如 $f\equiv 0$）时原稿得 $0<0$；② $A\ne\varnothing$ 但坏块体积全为 $0$ 时同样得 $0<0$，例如 $I=\{0\},J=[0,1],f(0,y)=\mathbf{1}_{\mathbb{Q}}(y),\eta=\frac12$、单块分割，此时 $A=\{1\}$ 但 $\lvert I_1\rvert=0$。改成 $\le$ 后结论不受影响，最后的严格 $<\varepsilon$ 来自下一步。
> 
> **(iii) 单层是有限覆盖（Jordan 零测），为何定理只说 Lebesgue 零测**
> - 给定 $\varepsilon>0$。由 $f\in R(I\times J)$ 与 [[12-01-多元Riemann积分与Lebesgue可积判据#4.1 Prop 12.1.12 振幅和判据|第 6 篇 Prop 12.1.12]]，取预算 $\eta\varepsilon$ 得 $\delta'>0$ 使 $\lambda(R)<\delta'$ 时总振幅和 $<\eta\varepsilon$。由 $\lambda(R)=\sqrt{\lambda(P)^2+\lambda(Q)^2}\le\sqrt2\max(\lambda(P),\lambda(Q))$，令 $\delta=\delta'/\sqrt2$，按 `Prop 12.1.3` 取满足 $\max(\lambda(P),\lambda(Q))<\delta$ 的一对 $(P,Q)$。
> - 每个 $x\in D_\eta$ 都落在某块坏块 $I_i$（$i\in A$）内，故有限闭盒族 $\{I_i:i\in A\}$ 盖住 $D_\eta$ 且 $\sum_{i\in A}\lvert I_i\rvert\le\frac1\eta\bigl(S(f,R)-s(f,R)\bigr)<\varepsilon$，按 `Déf 12.1.6` 直接得 $\operatorname{Leb}(D_\eta)=0$。
> - 因为覆盖只有**有限个**闭盒，每个单层 $D_\eta$ 确实是 Jordan 零测集（[[12-02-可求积集与Jordan测度及积分性质#4.2 Déf 12.1.29 Jordan 零测集（Jordan 零容）|第 7 篇 Déf 12.1.29]]）。但整个坏集是**可数并** $\bigcup_{n=1}^\infty D_{1/n}$：Lebesgue 零测对可数并封闭，Jordan 零测不封闭！例如[[#^ex-2-2-2|反例 2]]（$h(x,y)=T(x)\mathbf{1}_{\mathbb{Q}}(y)$）中每个 $D_\eta$ 都是有限点集，可数并起来却成了稠密的 $\mathbb{Q}\cap[0,1]$，不再是 Jordan 零测集（[[12-02-可求积集与Jordan测度及积分性质#4.4 Exemple：单位区间有理点是 Lebesgue 零测但非 Jordan 零测（P33 蓝字）|第 7 篇 §4.4]]）。
> 
> **自评要点**：是否讲清了「为什么需要统一阈值 $\eta$ + 可数并回去」、「两条红字如何把一维落差升维到二维振幅和 + 两个让严格 `<` 失效的例子」、「有限覆盖（Jordan）经可数并退化为 Lebesgue 零测」。

#### ② 独立应用题

> [!success]- 提示与答案
> **提示**：
> - (a) 对 $x,y\in[0,1]$，$\sqrt{y}\le x$ 等价于什么？$\partial E$ 由哪几段组成，每段为什么零测？
> - (b) 固定 $x$ 看 $y\mapsto\tilde f(x,y)$，它在哪里从非零跳到 $0$？一元有界函数只有有限个间断点时可积吗？
> - (c) 换序后内层被积函数不含 $y$。
> - (d) $\mu(E)$ 在[[12-02-可求积集与Jordan测度及积分性质#7.5 梯级自测题（题目）|第 7 篇自测 ②]] 已算过；$\sqrt{1+x^3}$ 在 $[0,1]$ 上的最小、最大值各是多少？
> 
> **完整解答**：
> 
> **(a) 区域 $E$、可求积性与 $f\in R(E)$**
> - 对 $x,y\in[0,1]$，$\sqrt{y}\le x\iff y\le x^2$。因此
>   $$
>   E = \bigl\{(x,y)\in\mathbb{R}^2 : 0\le y\le 1,\; \sqrt{y}\le x\le 1\bigr\} = \bigl\{(x,y)\in\mathbb{R}^2 : 0\le x\le 1,\; 0\le y\le x^2\bigr\},
>   $$
>   被积函数为 $f(x,y):=\sqrt{1+x^3}$（区域恰好是[[12-02-可求积集与Jordan测度及积分性质#7.5 梯级自测题（题目）|第 7 篇自测题 ②]] 的抛物线下方区域）。
> - **$E$ 可求积**：$E\subset[0,1]^2$ 闭且有界。其边界 $\partial E$ 含于三段之并：抛物线弧 $\{(x,x^2):x\in[0,1]\}$、底边 $\{(x,0):x\in[0,1]\}$（两者皆连续函数图像，由第 6 篇 `Prop 12.1.9` 零测）以及右边竖线段 $\{1\}\times[0,1]$（二维退化闭盒，零测）。由有限并封闭（`Lemme 12.1.7 b)`）得 $\operatorname{Leb}(\partial E)=0$，按第 7 篇 `Déf 12.1.20` 知 **$E$ 可求积**。
> - **$f\in R(E)$**：$f(x,y)=\sqrt{1+x^3}$ 在紧集 $E$ 上连续，故有界（$1\le f\le\sqrt{2}$）且相对间断集 $D_f=\varnothing$。由第 7 篇 `Th 12.1.26`，**$f\in R(E)$**。
> 
> **(b) 零延拓、两族截面与 `Th 12.2.2` 前提核对**
> - 取非退化外包闭盒 $[0,1]^2$ 与零延拓 $\tilde f:=f\chi_E$。$\tilde f$ 在 $[0,1]^2$ 上有界（$0\le\tilde f\le\sqrt{2}$），且由第 7 篇 `Déf 12.1.24` 有 $\tilde f\in R([0,1]^2)$ 与 $\int_{[0,1]^2}\tilde f=\int_E f$。`Th 12.2.2` 的全部前提（含 `〔E4〕` 有界性）均满足。
> - **竖直截面**：对每个 $x\in[0,1]$，$\tilde f_x(y)=\sqrt{1+x^3}\,\mathbf{1}_{[0,x^2]}(y)$ 在 $[0,1]$ 上有界，且至多在 $y=x^2$ 一处间断（$x=1$ 时无间断；$x=0$ 时 $\tilde f_0=\mathbf{1}_{\{0\}}$，积分为 $0$）。有限个间断点的有界一元函数必可积，故对一切 $x\in[0,1]$ 有 $\tilde f_x\in R([0,1])$，
>   $$
>   F(x) = \int_0^1\tilde f_x(y)\,dy = \int_0^{x^2}\sqrt{1+x^3}\,dy = x^2\sqrt{1+x^3}.
>   $$
> - **水平截面**：对每个 $y\in[0,1]$，$\tilde f^y(x)=\sqrt{1+x^3}\,\mathbf{1}_{[\sqrt{y},1]}(x)$ 有界且至多在 $x=\sqrt{y}$ 一处间断（$y=0$ 时无间断），故对一切 $y\in[0,1]$ 有 $\tilde f^y\in R([0,1])$，
>   $$
>   G(y) = \int_{\sqrt{y}}^{1}\sqrt{1+x^3}\,dx,
>   $$
>   恰好就是题目的内层积分。
> - 由此，两个例外集均为空集，题目所求正是 $\int_0^1 G(y)\,dy$，无需动用下积分分支。
> 
> **(c) 交换次序求精确值**
> - 由 `Th 12.2.2 c)`，
>   $$
>   \int_0^1\left(\int_{\sqrt{y}}^{1}\sqrt{1+x^3}\,dx\right)dy = \int_0^1 G(y)\,dy = \int_{[0,1]^2}\tilde f = \int_0^1 F(x)\,dx = \int_0^1 x^2\sqrt{1+x^3}\,dx.
>   $$
> - 令 $u=1+x^3$（$du=3x^2\,dx$），得
>   $$
>   \int_0^1 x^2\sqrt{1+x^3}\,dx = \left[\frac{2}{9}(1+x^3)^{3/2}\right]_0^1 = \frac{2}{9}\bigl(2\sqrt{2}-1\bigr) \approx 0.4063.
>   $$
> - *看点*：原次序内层 $\int\sqrt{1+x^3}\,dx$ 没有初等原函数，换序后多出的因子 $x^2$ 正好凑成 $1+x^3$ 的导数。
> 
> **(d) 区间估计检验与排错**
> - 由[[12-02-可求积集与Jordan测度及积分性质#7.5 梯级自测题（题目）|第 7 篇自测题 ②]]（或 [[#5.5 回收前两篇「禁止使用 Fubini」的遗留题|§5.5]] 一行算得）知 $\mu(E)=\int_0^1 x^2\,dx=\frac13$。在 $E$ 上恒有 $1\le\sqrt{1+x^3}\le\sqrt{2}$，由 [[12-02-可求积集与Jordan测度及积分性质#5.9 Prop 12.1.40 a)–b) 单调性与上下界估计〔E4〕|第 7 篇 Prop 12.1.40 b)]] 得
>   $$
>   \frac{1}{3} \le \int_E \sqrt{1+x^3}\,dx\,dy \le \frac{\sqrt{2}}{3} \quad \bigl(\text{即约 } [0.3333,\; 0.4714]\bigr).
>   $$
>   精确值 $\frac{2}{9}(2\sqrt{2}-1)\approx 0.4063$ 稳稳落在该区间内（在单位方形均匀中点网格 $2000\times 2000$ 上按 $x\ge\sqrt{y}$ 筛选复核约 $0.406321$，高度吻合）。
> - **若误把内层上限写成 $\sqrt{x}$**：算出的是区域 $\{0\le x\le 1,\ 0\le y\le\sqrt{x}\}$（面积 $\frac23$）上的积分，其值满足
>   $$
>   \int_0^1\sqrt{x}\sqrt{1+x^3}\,dx \ge \int_0^1\sqrt{x}\,dx = \frac{2}{3} > \frac{\sqrt{2}}{3}
>   $$
>   （实际数值约 $0.7652$），**远超上界 $\frac{\sqrt{2}}{3}$**，会被这个简单的区间估计当场揪出来！

#### ③ 边界排雷题

> [!success]- 提示与答案
> **提示**：
> - (i) 让不可积的截面只出现在一条竖线上。
> - (ii) 找一个在正方形里稠密、但每条横线竖线只碰到有限个点的集合；分母取素数试试。
> - (iii) [[12-02-可求积集与Jordan测度及积分性质#4.4 Exemple：单位区间有理点是 Lebesgue 零测但非 Jordan 零测（P33 蓝字）|第 7 篇 §4.4]] 的例子能不能当作某个 $f$ 的坏截面集？
> - (iv) 分两种坏集想：只有一个点；在 $[0,1]$ 中稠密。
> - (v) 闭盒是紧集；退化盒也要检查一眼。
> - (vi) 先别算积分，先问 $f$ 能否延拓成 $[0,1]^2$ 上的 Riemann 可积函数：沿 $y=x/2$ 走向原点看函数值。
> 
> **逐条解答**：
> 
> - **(i) 错。** 反例 1（[[#^ex-2-2-1|例 2.2-1]]）：在 $[0,1]^2$ 上取 $f(x,y)=\mathbf{1}_{\{1/2\}}(x)\mathbf{1}_{\mathbb{Q}}(y)$。$f$ 有界且 $D_f=\{\frac12\}\times[0,1]$ 在 $\mathbb{R}^2$ 中零测，故 $f\in R([0,1]^2)$ 且积分为 $0$；但竖直截面 $f_{1/2}=\mathbf{1}_{\mathbb{Q}}\notin R([0,1])$。结论 a) 说的是「几乎处处」，不是「处处」。
> 
> - **(ii) 错。** 反例 4（[[#^ex-2-2-3|例 2.2-3]]）：在 $[0,1]^2$ 上取 $A=\{(m/p,n/p):p\text{ 为素数},\ 1\le m,n\le p-1\}$，$f=\mathbf{1}_A$。既约分数 $m/p$ 唯一确定素分母 $p$，故每条竖线、横线至多碰到 $A$ 的 $p-1$ 个点；每条截面只在有限个点非零，皆可积且积分为 $0$，两累次积分处处存在且同为 $0$。但素数无穷多使 $A$ 及其补集都在 $[0,1]^2$ 中稠密，任意非退化子块振幅为 $1$，对一切分割均有 $S-s=1$，故 $f\notin R([0,1]^2)$。Fubini 的逆命题不成立。
> 
> - **(iii) 错。** 反例 2（[[#^ex-2-2-2|例 2.2-2]]）：在 $[0,1]^2$ 上取 $h(x,y)=T(x)\mathbf{1}_{\mathbb{Q}}(y)$（$T$ 为 Thomae 函数，$T(0)=T(1)=1$）。$D_h=(\mathbb{Q}\cap[0,1])\times[0,1]$ 为可数条线段之并故零测，于是 $h\in R([0,1]^2)$；而 $h_x\notin R([0,1])\iff T(x)>0\iff x\in\mathbb{Q}\cap[0,1]$，它是 Lebesgue 零测集，但不是 Jordan 零测集（[[12-02-可求积集与Jordan测度及积分性质#4.4 Exemple：单位区间有理点是 Lebesgue 零测但非 Jordan 零测（P33 蓝字）|第 7 篇 §4.4]]）。顺带可见，其水平截面 $h^y$ 处处可积，两侧例外集可以不对称。
> 
> - **(iv) 错（一般不成立）。** 反例 3（[[#^ex-1-2-2|例 1.2-2]]）：仍取上面的 $h(x,y)=T(x)\mathbf{1}_{\mathbb{Q}}(y)$，坏集 $N=\mathbb{Q}\cap[0,1]$，原本 $F\equiv 0$。若在 $N$ 上一律改填 $1$，得新函数 $\mathbf{1}_{\mathbb{Q}\cap[0,1]}\notin R([0,1])$，b) 直接失败，c) 的外积分不存在——Riemann 积分不允许在零测集上任意改值。
>   - *精确补充*：在整体有界且可积的前提下，对本例逐点取 $[\underline{J}(h_x),\overline{J}(h_x)]=[0,T(x)]$ 内的任何值（本例对有理 $x$ 统一填 $1$ 会失败，填 $0$ 得 $F\equiv 0$、填 $T(x)$ 得 Thomae 函数则成功）足以保证 b)、c)，这是 [[#§4 证明 b)、c)：外函数可积与累次积分相等〔补证〕|§4]] 夹逼链保证的**充分条件**；而越界并非必然失败——当 $I=[0,1]$、$N=\{\frac12\}$（[[#^ex-2-2-1|反例 1]]）时改填 $2$ 得 $2\mathbf{1}_{\{1/2\}}$，或当退化外域 $I=\{0\}$ 时改填 $\widetilde F(0)=2$，外函数均仍可积且积分为 $0$。同时坏集稠密本身既不强制失败（本例填 $0$ 仍成功），也非失败的必要条件（若将 $h$ 限制在 $x\le\frac12$、其余置零，坏集仅为 $\mathbb{Q}\cap[0,\frac12]$，填 $1$ 仍使外函数在半段处处间断而不可积）。
> 
> - **(v) 对。** 有界闭盒 $I\times J$ 紧致，连续函数 $f$ 自动有界且无间断点，故 $f\in R(I\times J)$，满足 `Th 12.2.2`（含 `〔E4〕`）全部前提，且无须排除退化盒。每条截面 $f_x,f^y$ 均连续，故处处可积，两个例外集都是空集，内层积分在每一点都是普通积分，由 c) 得两累次积分相等（退化盒时三者同为 $0$）。
> 
> - **(vi) 错。** 两个反常累次积分的数值确实分别是 $\frac{\pi}{4}$ 与 $-\frac{\pi}{4}$（因 $\partial_y\bigl[\frac{y}{x^2+y^2}\bigr]=\frac{x^2-y^2}{(x^2+y^2)^2}$，故 $\int_0^1 f\,dy=\frac{1}{1+x^2}$，再对 $x$ 积得 $\frac{\pi}{4}$；由 $f(y,x)=-f(x,y)$，另一次序得 $-\frac{\pi}{4}$），但**它不是 `Th 12.2.2 c)` 的反例，因为定理前提不满足**！
>   - 沿射线 $y=x/2$ 走向原点时，$f(x,x/2)=\frac{12}{25x^2}\to+\infty$（$x\to 0^+$）。无论怎么把 $f$ 补定义到整个 $[0,1]^2$，它在非退化闭盒上始终无界，由第 6 篇 `Prop 12.1.5` 根本不属于 $R([0,1]^2)$。
>   - 这恰恰反过来说明「有界且整体 Riemann 可积」的前提不可丢；无界函数的反常累次积分超出本篇范围，即便转向欧氏 Lebesgue 测度下的 Fubini–Tonelli（分别要求可测且绝对可积，或非负可测并允许积分为 $+\infty$）也须另验条件——本例既变号又不绝对可积（在 $0<y<x/2$ 上先积 $y$ 得 $\frac{2}{5x}$，对 $x\in(0,1]$ 积分发散），同样不能据两定理直接换序。

### 6.7 承上启下

至此，我们完整走完了这本 37 页原稿的最后一节（P36–P37），也为 Chapitre 12 现有笔记画上了闭环：第 6 篇 [[12-01-多元Riemann积分与Lebesgue可积判据|12-01]] 建起闭盒积分与 Lebesgue 判据，第 7 篇 [[12-02-可求积集与Jordan测度及积分性质|12-02]] 通过零延拓与可求积集把积分推广到弯曲区域，本篇则借助 **Fubini 定理** 真正把重积分落地为可计算的累次一元积分。

需要留意的是，原稿止于 P37 第 6 行，Chapitre 12 全章标题中预告（见 [[12-01-多元Riemann积分与Lebesgue可积判据#§0 开篇：这一篇要解决什么|第 6 篇 §0]]）的另一台计算引擎——**变量替换公式**（*changement de variables*，即极坐标、柱坐标、球坐标变换与 Jacobian 行列式）——尚未出现在这本 37 页原稿里。等后续课程笔记补齐后，我们再顺着这条主线继续往后写。

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
