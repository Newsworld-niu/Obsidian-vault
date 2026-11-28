---
categories:
  - "[[Lectures]]"
areas:
  - "[[Math]]"
course:
  - "[[数学分析（多元微分学）]]"
order: 2
chapter: "Chapitre 11 (2/4)"
topics:
  - "[[Multivariable Calculus]]"
  - "[[Differential Calculus]]"
status: learning
created: 2026-11-28
updated: 2026-11-28
---

# 11-02 高阶 Fréchet 微分与多元 Taylor 公式

> [!info] 本篇定位
> - **系列导航**：[[11-01-多元函数的微分与基本性质|← 第 1 篇：微分与基本性质]] ｜ **第 2 篇（本文）** ｜ [[11-03-多元函数极值与曲面切平面|第 3 篇：极值与切平面 →]] ｜ [[11-04-隐函数定理-二元与多元及证明|第 4 篇：隐函数定理]]
> - **原稿范围**：Pages 9–14 上半部分，依次是 Déf-Notation 11.3.9（高阶偏导）、Th 11.3.10（Schwarz）、Déf 11.3.11（$C^{(k)}$ 类）、Déf 11.3.12（一般空间上的 Fréchet 导数）、Déf 11.3.13 / 11.3.13-bis（二阶与 $k$ 阶递归 Fréchet 导数）、例 $f(x,y)=x^2y$ 与 Hessian、Th 11.3.14（高阶导数的对称性）、Th 11.3.15（$C^k\iff D^kf$ 连续）、Th 11.3.16（多元 Taylor 公式）、Rq 11.3.17（Lagrange / Peano 余项），以及 Rq ①②（古典高阶微分 $d^kf(x;h)$ 与极化恒等式）。
> - **不含**：P14 底部的 Déf 11.3.18（极值），它属于第 3 篇。
> - **依据**：原图 `page-09.jpg`–`page-14.jpg`、逐页转写与审校核验。凡是原稿有误的地方，正文写正确版，并在 §5.2 勘误表中列出。
> - **标注约定**：*（原稿此处跳步，已补齐）*、*（原稿留作习题，已补全证明）*、*（讲义补充）* 三种标记说明内容来源。

**阅读路线建议**：第一次读时，先读模块 1、2，再读模块 3 的定义和定理陈述，证明可以先跳过；第二次读时补上证明和模块 4；最后做模块 5 的自测题。

---

## 目录

1. [[#模块 1 · 全局鸟瞰：为什么一阶微分不够用]]
2. [[#模块 2 · 初学者直觉层]]
3. [[#模块 3 · 严谨核心与完整推导]]
4. [[#模块 4 · 深入掌握与边界压测]]
5. [[#模块 5 · 记号对照、原稿勘误与梯级自测]]

---

## 模块 1 · 全局鸟瞰：为什么一阶微分不够用

### 1.1 痛点场景：切平面看不出弯曲方向

第 1 篇里，$f$ 在 $a$ 处可微的意思是

$$
f(a+h)=f(a)+Df(a)[h]+o(\|h\|).
$$

几何上，$Df(a)$ 给出切平面（切超平面）。下面三个函数在原点的一阶数据完全一样：

$$
f_1(x,y)=x^2+y^2,\qquad f_2(x,y)=x^2-y^2,\qquad f_3(x,y)=-(x^2+y^2).
$$

三者都满足 $f_i(0,0)=0$、$Df_i(0,0)=0$，切平面都是水平面 $z=0$。但在原点附近，$f_1$ 像碗（极小），$f_2$ 像马鞍（不是极值），$f_3$ 像倒扣的碗（极大）。**一阶信息分辨不出这三种情形**，原因在于 $o(\|h\|)$ 把所有二次项都吸收掉了。

想区分它们，就要把被吞掉的二次项单独写出来：

$$
f(a+h)=f(a)+Df(a)[h]+\tfrac12\,D^2f(a)[h,h]+o(\|h\|^2).
$$

这里 $D^2f(a)$ 会遇到三个问题。

1. **它是什么类型的对象？** 一阶微分 $Df(a)$ 吃一个方向 $h$，吐出一个数，是线性型。二阶微分要描述"坡度沿另一个方向怎么变"，所以吃**两个**方向，是**双线性型**。$k$ 阶微分吃 $k$ 个方向，是 **$k$ 线性映射**。
2. **两个方向的顺序要不要紧？** 先沿 $u$ 再沿 $v$，和先沿 $v$ 再沿 $u$，结果相同吗？这就是 Schwarz 定理与 Th 11.3.14 要回答的问题。
3. **一般的 $k$ 阶展开长什么样？** 答案是多元 Taylor 公式 Th 11.3.16。它带有积分、Lagrange、Peano 三种余项。

### 1.2 本篇主线（一句话版）

> **把"再求一次导"看成"对导数映射 $x\mapsto Df(x)$ 再做一次 Fréchet 微分"**，于是 $D^kf(a)$ 自然成为 $k$ 线性映射。在适当条件下它是对称的，所以只要知道对角线 $d^kf(x;h)=D^kf(x)[h,\dots,h]$，就能确定整个映射（极化恒等式）。沿直线 $t\mapsto x+th$ 求导，可以把多元 Taylor 公式化归为一元 Taylor 公式。

### 1.3 知识依赖图

```mermaid
flowchart LR
  subgraph P1["第 1 篇 一阶微分 (P1-8)"]
    A1["Fréchet 可微 Df(a)"] --> A2["偏导数 / Jacobian"]
    A2 --> A3["Th 11.3.7: 偏导连续 => 可微"]
    A1 --> A4["中值定理 TAF / 中值不等式"]
  end
  subgraph P2["第 2 篇 本篇 (P9-14)"]
    B1["Déf 11.3.9 高阶偏导"] --> B2["Th 11.3.10 Schwarz"]
    B1 --> B3["Déf 11.3.11 C^(k) 类"]
    B4["Déf 11.3.12-13 递归 Fréchet 导数 D^k f"] --> B5["Th 11.3.14 D^k f 对称"]
    B3 --> B6["Th 11.3.15 C^k <=> D^k f 连续"]
    B4 --> B6
    B5 --> B7["Rq 1: d^k f 与极化恒等式"]
    B6 --> B8["Th 11.3.16 Taylor + Rq 11.3.17 余项"]
    B8 -->|"对角线写法 Rq 2"| B7
  end
  subgraph P3["第 3 篇 (P14 底-P19)"]
    C1["极值定义 Déf 11.3.18"] --> C2["Fermat 一阶条件"]
    C2 --> C3["Hessian 二阶判别法"]
    C4["切平面 / 法向量"]
  end
  A3 --> B6
  A4 --> B2
  A4 --> B5
  A4 --> B8
  B8 --> C3
  B5 --> C3
  A1 --> C4
```

**怎么用这张图**：本篇的三个证明（Schwarz、对称性、Taylor）都靠第 1 篇的中值定理把多元问题压到一元。第 3 篇的二阶判别法就是"Peano 余项 Taylor 展开 + Hessian 对称"。

---

## 模块 2 · 初学者直觉层

### 2.1 大白话直觉与类比

#### 类比 A："两个投币口的机器"——$D^2f(a)$

把 $D^2f(a)$ 想成一台有两个投币口的机器。

- **第 2 个投币口**投入方向 $v$：机器先测量"沿 $v$ 的坡度"，也就是 $Df(\cdot)[v]$，它是一个随位置变化的数。
- **第 1 个投币口**投入方向 $u$：机器再测量"这个坡度沿 $u$ 移动时变化得多快"。
- 输出就是 $D^2f(a)[u,v]=\left.\dfrac{d}{dt}\right|_{t=0}Df(a+tu)[v]$。

本课采用**递归约定**：第 1 个槽 $u$ 对应**最后**一次求导（外层），第 2 个槽 $v$ 对应**先**做的那次求导（内层）。这个顺序在 §3.4 的 Hessian 矩阵里会变得很重要。

Th 11.3.14 说，只要二阶 Fréchet 导数存在，两个投币口**可以互换**："沿 $v$ 的坡度沿 $u$ 的变化率"等于"沿 $u$ 的坡度沿 $v$ 的变化率"。

> [!warning] 类比的局限
> 真实机器的两个口通常不能互换。互换性是一个**定理**，前提是二阶 Fréchet 导数存在（或 Schwarz 条件成立）。§4.1 的 Peano 反例里，两个"投币顺序"给出 $-1$ 和 $+1$，因为那个函数的二阶 Fréchet 导数在原点不存在。

#### 类比 B："对角线切片 vs 完整多维表格"——$d^kf$ 与 $D^kf$

- $D^kf(x)[h_1,\dots,h_k]$ 是一张**完整的 $k$ 维表格**。在 $\mathbb R^m$ 中它有 $m^k$ 个格子，第 $(i_1,\dots,i_k)$ 格是 $\partial_{i_1\cdots i_k}f(x)$。
- $d^kf(x;h)=D^kf(x)[h,\dots,h]$ 只把**同一个**方向 $h$ 投进全部 $k$ 个口，相当于只看这张表的"**对角线切片**"。它是 $h$ 的 $k$ 次齐次多项式。
- **极化恒等式**是"**解码器**"：表格对称时，仅凭对角线就能还原整张表格。

> [!warning] 类比的局限
> 解码器只对**对称**表格有效。反对称双线性型 $B(u,v)=u_1v_2-u_2v_1$ 的对角线 $B(h,h)\equiv0$ 全是零，但 $B\ne0$。对一般表格，解码器只能还原它的**对称化**部分（见 §4.1(c)）。幸运的是，Th 11.3.14 保证 $D^kf(x)$ 总是对称的，所以解码器在微分学里总能用。

#### 类比 C："沿直线行走的一元化"——Taylor 公式

站在 $x$ 点，沿方向 $h$ 走一条直线 $t\mapsto x+th$，路上记录高度 $\varphi(t)=f(x+th)$。这样多元函数就变成了**一元函数**，可以直接套一元 Taylor 公式。唯一的新工作是计算 $\varphi^{(k)}(0)$，答案正好是 $d^kf(x;h)$（原稿 Rq ② 的说法：*le taux de croissance le long de la droite*）。

> [!warning] 类比的局限
> 必须**整条线段** $[x,x+h]$ 都在定义域里。路上如果有"坑"（定义域的洞或割缝），这种一元化就失效（§4.1(d)）。

### 2.2 术语就地翻译

| 术语（法 / 英） | 中文 | 一句话解释 |
|---|---|---|
| dérivée de Fréchet / Fréchet derivative | Fréchet 导数 | 在点 $a$ 处最佳的连续线性近似 $L=Df(a)$，误差为 $o(\Vert h\Vert)$ |
| au sens récursif | 递归意义下 | $D^kf(a)$ 定义为 $D(D^{k-1}f)(a)$，即对"$(k-1)$ 阶导数映射"再求一次 Fréchet 导数 |
| $\mathcal L(E,\mathcal L(E,F))\cong\mathcal L^2(E,F)$ | 自然等距同构 | "吃一个向量后吐出线性映射"的东西，等价于"一次吃两个向量的双线性映射"：$T\mapsto\big((u,v)\mapsto T[u][v]\big)$，算子范数 $\Vert L\Vert_{\mathrm{op}}:=\sup_{\Vert v\Vert\le1}\Vert L[v]\Vert$ 不变 |
| forme $k$-linéaire / multilinear form | 多线性型 | 对每个变元分别线性的映射，$k$ 个槽 |
| forme symétrique | 对称多线性型 | 任意重排输入，输出不变 |
| produit tensoriel $dx\otimes dy$ | 有序张量积 | $(dx\otimes dy)[u,v]=dx(u)\,dy(v)=u_1v_2$。本课手稿把它简写为 $dx\,dy$，**有顺序**，不是乘法交换 |
| opérateur $(\sum h_i\partial_i)^k$ | 方向导数算子的 $k$ 次幂 | 常系数微分算子 $A_h=\sum_ih_i\partial_i$ 迭代作用 $k$ 次 |
| différentielle classique $d^kf(x;h)$ | 古典 $k$ 阶微分 | $D^kf(x)$ 在对角线上的取值，是 $h$ 的 $k$ 次齐次多项式 |
| identité de polarisation | 极化恒等式 | 由对角线 $Q(h)=B[h,\dots,h]$ 还原对称多线性型 $B$ 的公式 |
| espace vectoriel topologique séparé | Hausdorff 拓扑向量空间 | 有拓扑、加法和数乘连续、极限唯一的向量空间，不一定有范数 |
| reste intégral / de Lagrange / de Peano | 积分 / Lagrange / Peano 余项 | Taylor 余项的三种写法：精确积分、中值点、小 $o$ 估计 |

### 2.3 最小可手算 Toy Examples

#### Toy 1：原稿的 $f(x,y)=x^2y$，两种算法对比

**算法 ①（沿直线求导，原稿 P10）。** 先写一阶：

$$
Df(x,y)[v]=\partial_xf\,v_1+\partial_yf\,v_2=2xy\,v_1+x^2v_2.
$$

把基点沿 $u$ 移动，即 $(x,y)\to(x+tu_1,\,y+tu_2)$：

$$
Df(x+tu_1,y+tu_2)[v]=2(x+tu_1)(y+tu_2)v_1+(x+tu_1)^2v_2 .
$$

对 $t$ 求导（第一项用乘积法则，第二项用链式法则）得

$$
\frac{d}{dt}\,Df(x+tu_1,y+tu_2)[v]=2u_1(y+tu_2)v_1+2(x+tu_1)u_2v_1+2(x+tu_1)u_1v_2,
$$

令 $t=0$ 即得

$$
D^2f(x,y)[u,v]=2y\,u_1v_1+2x\,u_2v_1+2x\,u_1v_2 .
$$

**算法 ②（张量记号，原稿 P11）。** 写 $Df=f_x\,dx+f_y\,dy$，其中 $dx:(x,y)\mapsto e_1^T$（作用在向量 $h$ 上恒读出第一分量 $h_1$，即坐标投影的微分 $d\pi_1(x,y)(h)=h_1$，与基点 $(x,y)$ 无关），$dy:(x,y)\mapsto e_2^T$ 同理。因为 $dx,dy$ 是常值映射，所以 $D(dx)=D(dy)=0$，再由乘积法则 $D(f_x\,dx)=D(f_x)\,dx+f_x\,\underbrace{D(dx)}_0$ 得：

$$
D(Df)=\underbrace{(f_{xx}\,dx+f_{yx}\,dy)}_{D(f_x)}\otimes dx+\underbrace{(f_{xy}\,dx+f_{yy}\,dy)}_{D(f_y)}\otimes dy .
$$

注意这里沿用本课记号 $f_{yx}:=\partial_y(\partial_xf)$，**左边的下标最后作用**，与 $\partial_{ji}f=\partial_j(\partial_if)$ 一致。代入 $f_{xx}=2y$、$f_{yx}=f_{xy}=2x$、$f_{yy}=0$，并用

$$
dx\,dx[u,v]=u_1v_1,\quad dy\,dx[u,v]=u_2v_1,\quad dx\,dy[u,v]=u_1v_2,\quad dy\,dy[u,v]=u_2v_2,
$$

得到 $2y\,u_1v_1+2x\,u_2v_1+2x\,u_1v_2+0$，与算法 ① 一致。✅

> [!tip] 两种算法各自的作用
> 算法 ① 只需对一个参数 $t$ 求导，计算最机械。算法 ② 能直接看出"哪个系数配哪个槽位"，是理解 Hessian 矩阵排法的关键（§3.4）。

#### Toy 2：$k=2$ 极化恒等式手算还原

仍取 $f=x^2y$，在点 $p=(x,y)$。只知道对角线

$$
Q(h)=d^2f(p;h)=D^2f(p)[h,h]=2y\,h_1^2+4x\,h_1h_2 .
$$

用 $B(u,v)=\tfrac12\big(Q(u+v)-Q(u)-Q(v)\big)$：

$$
\begin{aligned}
Q(u+v)&=2y(u_1+v_1)^2+4x(u_1+v_1)(u_2+v_2),\\
Q(u+v)-Q(u)-Q(v)&=2y\cdot2u_1v_1+4x(u_1v_2+v_1u_2),\\
B(u,v)&=2y\,u_1v_1+2x(u_1v_2+u_2v_1).
\end{aligned}
$$

结果与 Toy 1 一致。✅ 这就是"从对角线解码整张对称表格"。

#### Toy 3：古典微分 $d^kf$ 就是沿直线的 $k$ 阶导

仍取 $f=x^2y$，令 $\varphi(t)=f(p+th)=(x+th_1)^2(y+th_2)$。展开后

$$
\varphi(t)=x^2y+t\,(2xy\,h_1+x^2h_2)+t^2\,(y\,h_1^2+2x\,h_1h_2)+t^3\,h_1^2h_2 .
$$

于是 $\varphi''(0)=2(yh_1^2+2xh_1h_2)=Q(h)$，与 Toy 2 吻合；$\varphi'''(0)=6h_1^2h_2=d^3f(p;h)$。这正是 Rq ② 的内容：$\varphi^{(k)}(0)=d^kf(x;h)$。

---

## 模块 3 · 严谨核心与完整推导

**全篇约定**：$G\subset\mathbb R^m$ 为开集（原稿常用 *domaine*，即非空连通开集，但本篇的结论只用到"开"）。$e_1,\dots,e_m$ 为标准基，$\partial_i=\partial/\partial x_i$。在 $\mathbb R^m$ 上范数取哪一种都可以，因为有限维空间上的范数彼此等价。

### 3.1 高阶偏导数（Déf-Notation 11.3.9）

> [!definition] Déf-Notation 11.3.9
> 设 $G\subset\mathbb R^m$ 为区域，$f:G\to\mathbb R$。若 $\partial_if$ 在 $G$ 的每一点存在，并且它关于 $x_j$ 的偏导在点 $x$ 存在，则称之为 $f$ 在 $x$ 处关于 $x_j,x_i$ 的**二阶偏导数**，记作
> $$\frac{\partial}{\partial x_j}\Big(\frac{\partial f}{\partial x_i}\Big)(x)=\partial_{ji}f(x)=\frac{\partial^2f}{\partial x_j\,\partial x_i}(x).$$
> 更一般地，递归定义任意阶偏导：
> $$\partial_{i_{k+1}i_k\cdots i_1}f(x)=\partial_{i_{k+1}}\big(\partial_{i_k\cdots i_1}f\big)(x).$$

> [!important] 读法口诀："右边先动手"
> $\partial_{ji}f$ 中**最右边的下标 $i$ 先求导**，左边的 $j$ 后求导，与复合函数 $\partial_j\circ\partial_i$ 的书写顺序一致。原稿 P11 的 $f_{yx}$ 同样遵循这一约定：$f_{yx}=\partial_y(\partial_xf)$。
> **很多英文教材（如 Stewart）用相反的约定** $f_{xy}=(f_x)_y=\partial_y\partial_xf$。读其他书时一定先核对下标顺序（详见 §4.3）。

（原稿此处分子漏写阶数 $2$，正文已补，见勘误表 #1。）

### 3.2 Schwarz 定理（Th 11.3.10）

> [!theorem] Th 11.3.10（Schwarz）
> 设 $G\subset\mathbb R^m$ 为开集，$f:G\to\mathbb R$，$a\in G$，$i,j\in\{1,\dots,m\}$。假设在 $a$ 的某个邻域 $V\subset G$ 内：
> 1. $\partial_if$、$\partial_jf$ 存在；
> 2. $\partial_j(\partial_if)$ 存在；
> 3. $\partial_j(\partial_if)$ 在 $a$ 处连续。
>
> 则 $\partial_i(\partial_jf)(a)$ 存在，并且 $\partial_i(\partial_jf)(a)=\partial_j(\partial_if)(a)$。

这个版本是"**单侧**"的：它只假设**一个**有序混合偏导存在且在 $a$ 点连续，结论中**反序**偏导的存在性也是推出来的。

**证明** *（原稿留作习题，已补全证明）*

$i=j$ 时结论显然，下设 $i\ne j$，记 $L=\partial_j\partial_if(a)$。取 $r>0$，使闭正方形 $\{a+se_i+te_j:|s|,|t|\le r\}\subset V$。

**第 0 步：构造矩形二阶差分。** 对 $0<|s|,|t|\le r$，定义

$$
Q(s,t)=\frac{f(a+se_i+te_j)-f(a+se_i)-f(a+te_j)+f(a)}{st}.
$$

> [!question] 为什么会想到这一步？
> 混合偏导 $\partial_j\partial_if$ 是"沿 $i$ 的差商再沿 $j$ 求差商"的极限。把两个差商写在一起，就是矩形四个顶点上的**交错和** $f(\nearrow)-f(\rightarrow)-f(\uparrow)+f(\cdot)$。这个表达式关于 $s$ 与 $t$（也就是 $i$ 与 $j$）**天然对称**：先按 $i$ 方向组合，再按 $j$ 方向组合，得到的是同一个数。所以只要证明它的极限可以从两个方向读出来，就能交换求导顺序。Th 11.3.14 的 $\Delta_t$ 用的是同一个思路。

**第 1 步：两次一元中值定理。** 先选对组合方向。若先沿 $j$ 方向组合，得到的是 $\partial_jf$ 的差，再对它用中值定理就需要 $\partial_i\partial_jf$，而这恰恰是要证明其存在的东西。所以**先沿 $i$ 方向组合**，把问题交给已知存在的 $\partial_j\partial_if$。固定 $s,t$，令

$$
\chi(\sigma)=f(a+\sigma e_i+te_j)-f(a+\sigma e_i),\qquad \sigma\text{ 在 }0\text{ 与 }s\text{ 之间}.
$$

由 (1)，$\chi$ 可导，$\chi'(\sigma)=\partial_if(a+\sigma e_i+te_j)-\partial_if(a+\sigma e_i)$。由一元中值定理，存在 $\theta\in\,]0,1[$ 使

$$
Q(s,t)=\frac{\chi(s)-\chi(0)}{st}=\frac{\partial_if(a+\theta se_i+te_j)-\partial_if(a+\theta se_i)}{t}.
$$

再对 $\tau\mapsto\partial_if(a+\theta se_i+\tau e_j)$ 用中值定理，由 (2) 它可导，于是存在 $\eta\in\,]0,1[$ 使

$$
Q(s,t)=\partial_j\partial_if(a+\theta se_i+\eta te_j).
$$

**第 2 步：联合极限。** 由 (3)，任给 $\varepsilon>0$，存在 $\delta\in\,]0,r]$，使当 $0<|s|,|t|<\delta$ 时（因 $0<\theta,\eta<1$，故 $|\theta s|<\delta$、$|\eta t|<\delta$，点 $a+\theta se_i+\eta te_j$ 必落在连续性给出的 $\delta$-正方形邻域内）$|Q(s,t)-L|<\varepsilon$。这个估计对 $\theta,\eta$ 的具体取值是一致的。

**第 3 步：先令 $t\to0$。** 固定 $0<|s|<\delta$。由 (1)，$\partial_jf$ 在 $a+se_i$ 与 $a$ 处存在，因此

$$
\lim_{t\to0}Q(s,t)=\frac{\partial_jf(a+se_i)-\partial_jf(a)}{s}.
$$

在 $|Q(s,t)-L|<\varepsilon$ 中令 $t\to0$，得到

$$
\left|\frac{\partial_jf(a+se_i)-\partial_jf(a)}{s}-L\right|\le\varepsilon\qquad(0<|s|<\delta).
$$

**第 4 步：再令 $s\to0$。** 上式正好说明 $\partial_i(\partial_jf)(a)$ 存在且等于 $L$。$\blacksquare$

### 3.3 $C^{(k)}$ 类（Déf 11.3.11）

> [!definition] Déf 11.3.11
> 设 $G\subset\mathbb R^m$ 为区域，$f:G\to\mathbb R$。若对所有 $i_1,\dots,i_k\in\{1,\dots,m\}$，偏导 $\partial_{i_1\cdots i_k}f$ 在 $G$ 上存在且连续，则称 $f$ 在 $G$ 上 **$k$ 次连续可微**，记作 $f\in C^{(k)}(G,\mathbb R)$，简记 $f\in C^{(k)}(G)$。本课中 $C^{(k)}$ 与 $C^k$ 同义。

> [!note] 低阶偏导也自动连续 *（讲义补充）*
> 定义只要求 **$k$ 阶**偏导连续。设 $g=\partial_{i_2\cdots i_k}f$ 是任一 $k-1$ 阶偏导，它的所有一阶偏导 $\partial_{i_1}g$ 都是 $k$ 阶偏导，在 $G$ 上存在且连续。由第 1 篇 Th 11.3.7（偏导在邻域存在且在该点连续 $\Rightarrow$ 可微），$g$ 在 $G$ 上可微，从而连续。逐阶向下归纳，所有阶数 $\le k$ 的偏导都连续。

> [!note] $C^2$ 时 Schwarz 的条件自动满足
> 若 $f\in C^{(2)}(G)$，对每一对 $(i,j)$，Th 11.3.10 的三个条件都成立，所以 $\partial_{ij}f=\partial_{ji}f$ 在 $G$ 上处处成立。对 $C^{(k)}$，反复使用可知 $k$ 阶偏导与求导顺序无关。

### 3.4 一般空间上的 Fréchet 导数（Déf 11.3.12）

> [!definition] Déf 11.3.12
> 设 $E$ 为赋范向量空间，$F$ 为 **Hausdorff 拓扑向量空间**（espace vectoriel topologique séparé），$f:E\to F$，$a\in E$。若存在连续线性映射 $L:E\to F$，使
> $$f(a+h)=f(a)+L(h)+o(\|h\|),$$
> 即等价地（原稿 P10 页首）
> $$\lim_{\substack{h\to0\\h\ne0}}\frac{f(a+h)-f(a)-L(h)}{\|h\|}=0_F\qquad(\text{按 }F\text{ 的拓扑}),$$
> 则称 $f$ 在 $a$ 处 **Fréchet 可微**。这样的 $L$ 唯一，记作 $Df(a)$。

**为什么 $F$ 只需是 Hausdorff 拓扑向量空间也有意义？** 余项 $r(h)=f(a+h)-f(a)-L(h)$ 是 $F$ 中的向量，$\|h\|$ 是正实数，$r(h)/\|h\|$ 只用到"向量除以非零实数"（数乘）。"$\to0_F$"的意思是：对 $0_F$ 的每个邻域 $W$，当 $h$ 足够小时商落入 $W$。这里不需要 $F$ 上有范数。

**唯一性** *（原稿此处跳步，已补齐）*：设 $L_1,L_2$ 都满足定义。固定 $v\ne0$，取 $h_n=\tfrac1n v$（$n\to\infty$）。两式相减，得到常数列 $(L_1-L_2)v/\|v\|$ 的极限为 $0_F$。在 Hausdorff 空间中极限唯一，常数列的极限就是它自己，所以 $(L_1-L_2)v=0$。

> [!warning] 定义域与"导数映射"
> 原稿紧接着写 $Df:E\to\mathcal L(E,F)$，$x\mapsto Df(x)$。准确地说，$Df$ 只定义在 $f$ 的可微点上。下一节要对 $Df$ 再求导，所以至少需要 **$Df$ 在 $a$ 的某个邻域内有定义**（勘误表 #2）。

### 3.5 二阶与 $k$ 阶递归 Fréchet 导数（Déf 11.3.13 & 11.3.13-bis）

> [!important] 空间假设升级 *（讲义补充）*
> 从这里开始要用算子范数 $\|L\|_{\mathrm{op}}:=\sup_{\|v\|\le1}\|L[v]\|$ 衡量 $\mathcal L(E,F)$ 中的误差，因此**假设 $E,F$ 都是（实）赋范空间**。一般 Hausdorff 拓扑向量空间上没有现成的"目标范数"。不需要完备性。

> [!definition] Déf 11.3.13（二阶 Fréchet 导数）
> 设 $Df$ 在 $a$ 的邻域内有定义。若映射 $Df:x\mapsto Df(x)\in\mathcal L(E,F)$ 在 $a$ 处 Fréchet 可微，则称
> $$D^2f(a):=D(Df)(a)\in\mathcal L\big(E,\mathcal L(E,F)\big)$$
> 为 $f$ 在 $a$ 的**二阶 Fréchet 导数**。等价地，它是唯一满足下式的 $T\in\mathcal L(E,\mathcal L(E,F))$：
> $$\big\|Df(a+h)-Df(a)-T[h]\big\|_{\mathrm{op}}=o(\|h\|).$$

**Rq（原稿 P10 ①②）。** ① $Df:E\to\mathcal L(E,F)$，$a\mapsto Df(a)$。② 有自然等距同构（原稿注明 *voir Prop 9.21*，独立验证见下）：

$$
\mathcal L\big(E,\mathcal L(E,F)\big)\;\cong\;\mathcal L(E,E;F)=\mathcal L^2(E,F),\qquad T\mapsto\big((u,v)\mapsto T[u][v]\big).
$$

所以 $D^2f(a)$ 可以看作**连续双线性映射** $E\times E\to F$。本课统一写

$$
D^2f(a)[u,v]:=\big(D(Df)(a)[u]\big)[v].
$$

**第 1 槽 $u$ 是"对 $Df$ 求导的方向"（外层），第 2 槽 $v$ 是"$Df$ 本身吃的方向"（内层）。**

> [!note] 等距同构的验证 *（讲义补充）*
> 对 $T\in\mathcal L(E,\mathcal L(E,F))$，记 $\tilde T(u,v)=T[u][v]$。则
> $$\|\tilde T\|:=\sup_{\|u\|,\|v\|\le1}\|T[u][v]\|=\sup_{\|u\|\le1}\Big(\sup_{\|v\|\le1}\|T[u][v]\|\Big)=\sup_{\|u\|\le1}\|T[u]\|_{\mathrm{op}}=\|T\|_{\mathrm{op}}.$$
> 反过来，任一连续双线性 $B$ 都由 $T[u]:=B(u,\cdot)$ 给出。所以这是线性的等距双射。

#### 例（原稿 P10–11）：$f(x,y)=x^2y$ 与 Hessian 矩阵的槽位

原稿 P10 先给出 `Rappel`（沿直线求方向导数）：

$$
Df(a)[u]=\left.\frac{d}{dt}f(a_1+tu_1,\,a_2+tu_2)\right|_{t=0}=\left.\Big(\frac{\partial f}{\partial x}(a_1+tu_1,\,a_2+tu_2)\,u_1+\frac{\partial f}{\partial y}(a_1+tu_1,\,a_2+tu_2)\,u_2\Big)\right|_{t=0}=\frac{\partial f}{\partial x}(a)u_1+\frac{\partial f}{\partial y}(a)u_2 .
$$

（原稿中间行第二项误把 $a_1+tu_1$ 写成 $a_1+tu_2$，见勘误表 #3。）*（原稿此处跳步，已补齐）* 对固定的 $v\in E$，评价映射 $\mathrm{ev}_v:\mathcal L(E,F)\to F,\ L\mapsto L[v]$ 是连续线性映射；由链式法则，对 $t\mapsto Df(x+tu)[v]$ 在 $t=0$ 处求导即得 $\mathrm{ev}_v\big(D(Df)(x)[u]\big)=D^2f(x)[u,v]$。这正是 Toy 1 算法 ① 的理论依据，算得

$$
D^2f(x,y)[u,v]=2y\,u_1v_1+2x\,(u_1v_2+u_2v_1).
$$

原稿 Rq：$D(dx)=0$，且 $dx\,dy\ne dy\,dx$。前者是因为 $x\mapsto dx=e_1^T$ 是常值映射；后者是因为 $dx\,dy[e_1,e_2]=1$，而 $dy\,dx[e_1,e_2]=0$。

**一般二元函数的槽位推导。** *（原稿此处跳步，已补齐）* 把 $D(f_x\cdot dx)$ 依递归约定先喂入第 1 槽 $u$、再喂入第 2 槽 $v$：

$$
\big(D(f_x\cdot dx)[u]\big)[v]=\big(D(f_x)[u]\big)\cdot dx(v)=\big(f_{xx}\,dx(u)+f_{yx}\,dy(u)\big)\,dx(v),
$$

可见外层导数 $D(f_x)$ 吃第 1 槽 $u$、常线性型 $dx$ 吃第 2 槽 $v$。同理展开 $D(f_y\cdot dy)$，合起来写成张量积：

$$
D(Df)=f_{xx}\,dx\,dx+f_{yx}\,dy\,dx+f_{xy}\,dx\,dy+f_{yy}\,dy\,dy,
$$

其中 $dy\,dx$ 表示 $dy\otimes dx$，第 1 槽由 $dy$ 读取，第 2 槽由 $dx$ 读取。因此

$$
D^2f[u,v]=f_{xx}\,u_1v_1+f_{yx}\,u_2v_1+f_{xy}\,u_1v_2+f_{yy}\,u_2v_2 .
$$

要写成 $u^{T}H_fv=\sum_{i,j}u_iH_{ij}v_j$，必须让 $H_{ij}$ 等于 $u_iv_j$ 的系数：

$$
\boxed{\;H_f=\begin{pmatrix}H_{11}&H_{12}\\H_{21}&H_{22}\end{pmatrix}=\begin{pmatrix}\partial_x\partial_xf&\partial_x\partial_yf\\\partial_y\partial_xf&\partial_y\partial_yf\end{pmatrix}=\begin{pmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{pmatrix},\qquad D^2f[u,v]=u^{T}H_fv.\;}
$$

一般地，$H_{ij}=D^2f[e_i,e_j]=\partial_i(\partial_jf)=\partial_{ij}f$：**沿 $e_i$ 对"$e_j$ 方向的偏导"求导**。

> [!caution] 与原稿 P11 矩阵的差异（勘误表 #4）
> 原稿把 $H_{12}$ 写成 $\dfrac{\partial^2f}{\partial y\,\partial x}=\partial_y\partial_xf$，把 $H_{21}$ 写成 $\dfrac{\partial^2f}{\partial x\,\partial y}=\partial_x\partial_yf$，又写 $D^2f[u,v]=u^TH_fv$。按本课自己的两条约定（P9 的"右侧先作用"和 P11 的 $dx\,dy[u,v]=u_1v_2$），这相当于**多做了一次转置**。两种改法任选其一：
> - 保留 $u^TH_fv$，矩阵改为上面方框中的形式；
> - 保留原稿矩阵，公式改为 $u^TH_f^{T}v$（即 $v^TH_fu$）。
>
> 在 $C^2$ 或 Th 11.3.14 的条件下 $H_f$ 对称，两者数值相同。这正是原稿例子 $x^2y$ 中 $f_{xy}=f_{yx}=2x$、结果没有出错的原因，但**逻辑上必须区分**：否则在 Peano 型反例中（§4.1(a)，那里 $\partial_x\partial_yf(0,0)=1\ne-1=\partial_y\partial_xf(0,0)$），会把两个不同的数放错位置。另外要注意，那种反例中二阶 Fréchet 导数并不存在，这时偏导数系数表也就不是任何 $D^2f$ 的矩阵（见 §3.6 推论）。

> [!definition] Déf 11.3.13-bis（$k$ 阶递归 Fréchet 导数）
> 若 $D^{k-1}f$ 在 $a$ 附近有定义并在 $a$ 处可微，令
> $$D^kf(a):=D\big(D^{k-1}f\big)(a).$$
> **Rq**：$D^kf(a)\in\mathcal L\big(E,\mathcal L^{k-1}(E,F)\big)=\mathcal L^k(E,F)=\mathcal L(\underbrace{E,\dots,E}_{k\text{ 个}};F)$，槽位约定为
> $$D^kf(a)[h_1,h_2,\dots,h_k]=\Big(D\big(D^{k-1}f\big)(a)[h_1]\Big)[h_2,\dots,h_k].$$

（原稿左端漏写 $(a)$，见勘误表 #5。）

### 3.6 高阶导数的对称性（Th 11.3.14）

> [!theorem] Th 11.3.14（Symétrie des dérivées supérieures）
> 设 $E,F$ 为实赋范空间。若 $f$ 在 $a$ 处有递归意义下的 $k$ 阶 Fréchet 导数，则对任意**置换** $\sigma\in S_k$（即 $\{1,\dots,k\}$ 的任意重排）和 $h_1,\dots,h_k\in E$，
> $$D^kf(a)[h_{\sigma(1)},\dots,h_{\sigma(k)}]=D^kf(a)[h_1,\dots,h_k].$$

原稿紧接着有一条 Rq：*L'hypothèse est plus forte que Schwarz*。**这句话不准确**（勘误表 #6），本讲义把它改写为下面的精确关系（证明与反例见 §4.1(b)）：

> [!important] Th 11.3.14 与 Th 11.3.10 的假设**互不蕴含**
>
> | | 假设的内容 | 推出 |
> |---|---|---|
> | Th 11.3.10（P9） | 对**一对固定坐标** $(i,j)$：某个有序混合偏导 $\partial_j\partial_if$ 在**邻域**存在，并在 $a$ **点**连续 | 反序偏导存在，且两者相等 |
> | Th 11.3.14（P12） | **整张**一阶微分 $x\mapsto Df(x)$ 在 $a$ 点 Fréchet 可微 | $D^2f(a)$ 的所有槽位对称 |
>
> - **P9 ⇏ P12**：$f(x,y)=\lvert x\rvert^{3/2}$ 对 $(i,j)=(x,y)$ 满足 P9，但 $D^2f(0,0)$ 不存在。
> - **P12 ⇏ P9**：$f(x,y)=g(x+y)$，$g(s)=s^4\sin(1/s)$，$g(0)=0$。此时 $D^2f(0,0)=0$ 存在，但 $\partial_y\partial_xf$ 在原点不连续。
> - 若在 $a$ 的邻域内 $f\in C^2$，两组假设**同时**成立。正确的说法是：两个定理各有适用范围，$C^2$ 是两者的公共充分条件。

**证明** *（原稿只写了 $k=2$ 的思路；一般赋范目标空间的标量化和一般 $k$ 的归纳已补齐）*

**第 1 步：$k=2$，$F=\mathbb R$。** 记 $B=D^2f(a)$。由定义，$Df$ 在 $a$ 的某个球 $B(a,\rho)$ 内有定义，且

$$
Df(a+z)-Df(a)=B[z,\cdot\,]+R(z),\qquad\|R(z)\|_{\mathrm{op}}=o(\|z\|)\quad(z\to0).
$$

固定 $u,v\in E$。当 $|t|$ 足够小时，下面用到的点都在 $B(a,\rho)$ 内。定义**矩形二阶差分**

$$
\Delta_t:=f(a+tu+tv)-f(a+tu)-f(a+tv)+f(a).
$$

> [!question] 为什么会想到这一步？
> 与 Schwarz 证明里的 $Q(s,t)$ 一样，$\Delta_t$ 是平行四边形 $a,\ a+tu,\ a+tv,\ a+tu+tv$ 四个顶点上的交错和，**写法本身关于 $u\leftrightarrow v$ 对称**。如果能证明 $\Delta_t=t^2B[v,u]+o(t^2)$，那么交换 $u,v$ 的角色后，同一个 $\Delta_t$ 也等于 $t^2B[u,v]+o(t^2)$，比较 $t^2$ 的系数就得到对称性。证明的全部工作是**从 $\Delta_t$ 中读出二阶项**，而一元中值定理正好能把"差的差"化为"导数的差"。

令 $\psi(s)=f(a+stu+tv)-f(a+stu)$，$s\in[0,1]$。则 $\psi(1)-\psi(0)=\Delta_t$（原图红字标出的 $\theta=1,\theta=0$ 实指参数 $s=1,s=0$ 两端，将变量符号与后文中值点 $\theta$ 混用了），并且

$$
\psi'(s)=\big(Df(a+stu+tv)-Df(a+stu)\big)[tu].
$$

由一元中值定理，存在 $\theta=\theta_t\in\,]0,1[$ 使 $\Delta_t=\psi'(\theta_t)$。记 $z_1=\theta_ttu+tv$、$z_0=\theta_ttu$，则 $z_1-z_0=tv$，于是

$$
\begin{aligned}
\Delta_t&=\big(Df(a+z_1)-Df(a+z_0)\big)[tu]\\
&=\big(B[z_1,\cdot\,]-B[z_0,\cdot\,]+R(z_1)-R(z_0)\big)[tu]\\
&=B[tv,tu]+t\,\big(R(z_1)-R(z_0)\big)[u]\\
&=t^2B[v,u]+t\,\big(R(z_1)-R(z_0)\big)[u].
\end{aligned}
$$

**余项估计。** $\|z_i\|\le|t|(\|u\|+\|v\|)$。任给 $\varepsilon>0$，取 $\delta$ 使 $\|z\|<\delta\Rightarrow\|R(z)\|_{\mathrm{op}}\le\varepsilon\|z\|$。当 $|t|(\|u\|+\|v\|)<\delta$ 时，

$$
\big|t\,(R(z_1)-R(z_0))[u]\big|\le|t|\,\|u\|\cdot2\varepsilon|t|(\|u\|+\|v\|)=2\|u\|(\|u\|+\|v\|)\,\varepsilon\,t^2 .
$$

因为 $\varepsilon>0$ 任意，且上式**对随 $t$ 变化的 $\theta_t$ 一致成立**，所以

$$
\Delta_t=t^2B[v,u]+o(t^2).
$$

> [!note] 关于原稿红字 $o(\|tv\|)$
> 原稿写 $B(tv,u)+o(\|tv\|)$。对固定的 $v\ne0$，$o(\|tv\|)$ 与 $o(|t|)$ 等价，结论不受影响。但它**不能**理解为由"$R(z_1)-R(z_0)=R(tv)$"得来，因为余项 $R$ 没有可加性。真正的理由是 $z_0,z_1$ 都是 $O(|t|)$。统一写成 $o(|t|)$ 还能顺带覆盖 $v=0$ 的情形（勘误表 #7）。

交换 $u,v$：$\Delta_t$ 的表达式不变，同样的推导给出 $\Delta_t=t^2B[u,v]+o(t^2)$。两式相减后除以 $t^2$，令 $t\to0$，得到 $B[v,u]=B[u,v]$。

**第 2 步：$k=2$，$F$ 为一般实赋范空间（标量化）。** 这时**不能**直接对 $F$ 值函数套中值**等式**。第 1 篇 P8 的反例 $t\mapsto(t^2,t^3)$ 说明，向量值函数一般找不到共同的中值点。补救办法是任取连续线性泛函 $\ell\in F^*:=\mathcal L(F,\mathbb R)$，令 $\varphi=\ell\circ f:E\to\mathbb R$。由链式法则，在 $a$ 的邻域内 $D\varphi=\ell\circ Df$，并且

$$
\big\|D\varphi(a+z)-D\varphi(a)-\ell\circ B[z,\cdot\,]\big\|_{\mathrm{op}}\le\|\ell\|\,\|R(z)\|_{\mathrm{op}}=o(\|z\|),
$$

所以 $D^2\varphi(a)=\ell\circ B$。由第 1 步，$\ell\big(B[v,u]-B[u,v]\big)=0$。这对所有 $\ell\in F^*$ 成立，故 $B[v,u]=B[u,v]$。（直观地，当 $F=\mathbb R^n$ 时只需取各坐标投影 $\ell_i(y)=y_i$ 逐分量用第 1 步，无需泛函分析工具；对一般赋范空间，Hahn–Banach 定理保证“若向量 $w$ 在所有连续线性泛函下取值均为 $0$，则 $w=0$”，即 $F^*$ 分离 $F$ 中的点。）

> 注意：这里每个 $\ell$ 各自用各自的中值点 $\theta_t$，**不需要**对所有 $\ell$ 取同一个中值点。这正是标量化能绕开 P8 反例的原因。

**第 3 步：一般 $k\ge3$，对 $k$ 归纳。** 设结论对 $k-1$ 阶成立（对任意赋范目标空间都成立）。

- **末 $k-1$ 个槽对称。** 由定义，$D^{k-1}f$ 在 $a$ 的邻域 $U$ 内有定义。对每个 $x\in U$，$D^{k-1}f(x)$ 本身是递归意义下的 $k-1$ 阶导数，由归纳假设，它关于自己的 $k-1$ 个槽对称。于是

  $$
  D^kf(a)[h_1][h_2,\dots,h_k]=\lim_{t\to0}\frac{D^{k-1}f(a+th_1)[h_2,\dots,h_k]-D^{k-1}f(a)[h_2,\dots,h_k]}{t}.
  $$

  这里用到"在固定的 $(h_2,\dots,h_k)$ 处取值"是 $\mathcal L^{k-1}(E,F)\to F$ 的连续线性映射。右边对 $(h_2,\dots,h_k)$ 的任意重排不变，所以 $D^kf(a)$ 关于末 $k-1$ 个槽对称。

- **前两个槽可以交换。** 令 $g:=D^{k-2}f$，它取值于赋范空间 $G_{k-2}:=\mathcal L^{k-2}(E,F)$。由定义，$Dg=D^{k-1}f$ 在 $a$ 的邻域内有定义，且 $D(Dg)(a)=D^kf(a)$ 存在。对 $g$ 应用第 2 步（目标空间是 $G_{k-2}$），得 $D^2g(a)[h_1,h_2]=D^2g(a)[h_2,h_1]\in G_{k-2}$。在上式两边取值于 $(h_3,\dots,h_k)$，即得

  $$
  D^kf(a)[h_1,h_2,h_3,\dots,h_k]=D^kf(a)[h_2,h_1,h_3,\dots,h_k].
  $$

- **生成整个对称群。** 能交换前两个槽（记作对换 $(1\,2)$），再加上后 $k-1$ 个槽能任意重排，就能像冒泡排序一样通过交换任意相邻两项得到 $\{1,\dots,k\}$ 的全部重排（对换 $(1\,2)$ 与 $\{2,\dots,k\}$ 上的置换一起包含全部相邻对换 $(i\ i{+}1)$，从而生成 $S_k$）。所以 $D^kf(a)$ 完全对称。$\blacksquare$

> [!tip] 推论：二阶 Fréchet 导数存在 ⇒ 混合偏导相等
> 在 $\mathbb R^m$ 上，若 $D^2f(a)$ 存在，则 $\partial_i\partial_jf(a)=D^2f(a)[e_i,e_j]=D^2f(a)[e_j,e_i]=\partial_j\partial_if(a)$（第一个等号见 §3.7 的证明）。所以 Hessian 矩阵对称，原稿矩阵的"转置"在数值上无害。反过来，若两个混合偏导不相等（Peano 反例），则 $D^2f(a)$ 必定**不存在**。

### 3.7 $C^k$ 与 $D^kf$ 连续的等价性（Th 11.3.15）

> [!theorem] Th 11.3.15
> 设 $G\subset\mathbb R^m$ 为区域，$f:G\to\mathbb R$。则
> $$f\in C^k(G,\mathbb R)\iff D^kf\text{ 在 }G\text{ 上递归存在，且 }x\mapsto D^kf(x)\in\mathcal L^k(\mathbb R^m,\mathbb R)\text{ 连续}.$$
> 此时
> $$D^kf(x)[h_1,\dots,h_k]=\sum_{i_1,\dots,i_k=1}^m(h_1)_{i_1}\cdots(h_k)_{i_k}\,\partial_{i_1\cdots i_k}f(x).\tag{*}$$

**证明** *（原稿留作习题，已补全证明）*

**引理（有限维多线性型的系数）。** 对 $T\in\mathcal L^k(\mathbb R^m,\mathbb R)$，记系数 $c_{i_1\cdots i_k}=T[e_{i_1},\dots,e_{i_k}]$。按基展开得

$$
T[h_1,\dots,h_k]=\sum c_{i_1\cdots i_k}(h_1)_{i_1}\cdots(h_k)_{i_k}.
$$

因此 $|c_{i_1\cdots i_k}|\le\|T\|_{\mathrm{op}}\prod\|e_{i_j}\|$，并且由有限维范数等价 $|(h_r)_{i_r}|\le C_1\|h_r\|$，有 $\|T\|_{\mathrm{op}}\le C\max|c_{i_1\cdots i_k}|$（$C$ 只依赖于 $m,k$ 和所选范数）。所以**在算子范数下连续 $\iff$ 全部 $m^k$ 个系数连续**。

**(⇒)** 设 $f\in C^k(G)$。由 §3.3 的注，所有阶数 $\le k$ 的偏导都连续。对 $j=1,\dots,k$ 归纳证明：$D^jf$ 在 $G$ 上存在，并且满足公式 $(\ast)$（把 $k$ 换成 $j$）。

- $j=1$：这是第 1 篇的 Th 11.3.7，$Df(x)[h]=\sum_ih_i\partial_if(x)$。
- $j-1\to j$：由归纳假设，

  $$
  D^{j-1}f(x)=\sum_{i_2,\dots,i_j}\underbrace{\partial_{i_2\cdots i_j}f(x)}_{c(x)}\;dx_{i_2}\otimes\cdots\otimes dx_{i_j},
  $$

  这是有限个"标量函数 $c(x)$ 乘以常值 $(j-1)$ 线性型"之和。每个 $c$ 的一阶偏导 $\partial_{i_1}c=\partial_{i_1i_2\cdots i_j}f$ 连续，由 Th 11.3.7 知 $c$ 可微，且 $Dc(x)[h_1]=\sum_{i_1}(h_1)_{i_1}\partial_{i_1i_2\cdots i_j}f(x)$。又因为 $D\big(c\,T\big)(x)[h_1]=Dc(x)[h_1]\,T$（$T$ 为常量），所以

  $$
  D^jf(x)[h_1][h_2,\dots,h_j]=\sum_{i_1,\dots,i_j}(h_1)_{i_1}\,\partial_{i_1i_2\cdots i_j}f(x)\,(h_2)_{i_2}\cdots(h_j)_{i_j}.
  $$

取 $j=k$，由引理，$D^kf$ 的系数 $\partial_{i_1\cdots i_k}f$ 连续，所以 $x\mapsto D^kf(x)$ 在算子范数下连续。

**(⇐)** 设 $D^kf$ 在 $G$ 上递归存在且连续。则对 $j<k$，$D^jf$ 在 $G$ 上可微，从而连续。对 $j=1,\dots,k$ 归纳证明 $D^jf(x)[e_{i_1},\dots,e_{i_j}]=\partial_{i_1\cdots i_j}f(x)$：$j=1$ 时 $\partial_if(x)=Df(x)[e_i]$（第 1 篇）；由 $j-1$ 到 $j$ 时，

$$
\partial_{i_1}\Big(D^{j-1}f(\cdot)[e_{i_2},\dots,e_{i_j}]\Big)(x)=\Big(D\big(D^{j-1}f\big)(x)[e_{i_1}]\Big)[e_{i_2},\dots,e_{i_j}]=D^jf(x)[e_{i_1},\dots,e_{i_j}].
$$

第一个等号是链式法则：在固定的 $(e_{i_2},\dots)$ 处取值是连续线性映射。左边按定义正是 $\partial_{i_1}\big(\partial_{i_2\cdots i_j}f\big)=\partial_{i_1\cdots i_j}f$。于是所有 $k$ 阶偏导存在，并且它们是连续映射 $D^kf$ 的系数，由引理也连续，即 $f\in C^k(G)$。最后由引理的展开式得到 $(\ast)$。$\blacksquare$

> [!note] 槽位与下标完全对应
> $(\ast)$ 中第 1 个槽 $h_1$ 配最左边的下标 $i_1$（最后求导），与"右边先动手"约定一致。$k=2$ 时就是 $D^2f[u,v]=\sum_{i,j}u_iv_j\,\partial_i\partial_jf=u^TH_fv$，其中 $H_{ij}=\partial_i\partial_jf$，与 §3.5 方框中的矩阵一致。

### 3.8 多元 Taylor 公式（Th 11.3.16）与三种余项（Rq 11.3.17）

记常系数微分算子

$$
A_h:=\sum_{i=1}^mh_i\partial_i,\qquad A_h^jf(x)=\sum_{i_1,\dots,i_j=1}^mh_{i_1}\cdots h_{i_j}\,\partial_{i_1\cdots i_j}f(x).
$$

> [!theorem] Th 11.3.16（Formule de Taylor，积分余项）
> 设 $G\subset\mathbb R^m$ 为区域，$n\ge1$，$f\in C^{(n)}(G,\mathbb R)$，$h\in\mathbb R^m$，且**线段** $[x,x+h]\subset G$。则
> $$f(x+h)=f(x)+\sum_{j=1}^{n-1}\frac{1}{j!}\Big(\sum_{i=1}^mh_i\partial_i\Big)^jf(x)+\underbrace{\frac{1}{(n-1)!}\int_0^1\Big(\sum_{i=1}^mh_i\partial_i\Big)^nf(x+th)\,(1-t)^{n-1}\,dt}_{=:\,r_{n-1}(x;h)}.$$

（原稿积分内的求和指标与 $h_i\partial_i$ 不一致，已统一为 $i$，见勘误表 #8。）

**证明** *（原稿给了骨架，此处补齐细节）*

**第 1 步：一元化。** 由于 $G$ 开、线段紧，存在 $\delta>0$ 使 $x+th\in G$ 对所有 $t\in\,]-\delta,1+\delta[$ 成立。令

$$
\varphi(t)=f(x+th)=f\circ T(t),\qquad T(t)=x+th,\quad T'(t)=h.
$$

**第 2 步：计算 $\varphi^{(k)}$（$k\le n$）。** 断言 $\varphi^{(k)}(t)=A_h^kf(x+th)$。对 $k$ 归纳：若 $k<n$，则 $A_h^kf=\sum h_{i_1}\cdots h_{i_k}\partial_{i_1\cdots i_k}f$ 是 $C^1$ 函数的线性组合（因为其偏导是 $\le n$ 阶偏导，连续），由链式法则，

$$
\frac{d}{dt}\,g(x+th)=Dg(x+th)[h]=\sum_{i}h_i\,\partial_ig(x+th)=(A_hg)(x+th).
$$

取 $g=A_h^kf$，得 $\varphi^{(k+1)}(t)=A_h^{k+1}f(x+th)$。$k=n$ 时右端连续，所以 $\varphi\in C^n$。

> [!note] 这一步其实不需要对称性
> 原稿在 $\varphi''$ 一行中将 $\partial_{ji}f$ 改写为 $\partial_{ij}f$ 时引用了 Th 11.3.14（并在右侧框出 $\partial_i\partial_j=\partial_i\circ\partial_j=\partial_{ij}$ 以说明算子乘积即复合）。实际上
> $$\varphi''(t)=\sum_ih_i\sum_jh_j\,\partial_j\partial_if(x+th)$$
> 已经等于 $A_h^2f$：对**全部**有序对 $(i,j)$ 加权 $h_ih_j$ 求和，交换哑指标名称不会改变和。对称性真正派上用场的地方，是把 $A_h^jf$ 合并成多重指标形式（见下面的 $(\ast\ast)$），以及做极化。

**第 3 步：一元 Taylor 积分公式。** 对 $\psi\in C^n([0,1])$，

$$
\psi(1)=\sum_{j=0}^{n-1}\frac{\psi^{(j)}(0)}{j!}+\int_0^1\frac{(1-t)^{n-1}}{(n-1)!}\,\psi^{(n)}(t)\,dt.
$$

*证明*：对 $n$ 归纳。$n=1$ 就是 Newton–Leibniz 公式。由 $n$ 到 $n+1$，分部积分：

$$
\int_0^1\frac{(1-t)^{n-1}}{(n-1)!}\psi^{(n)}(t)\,dt=\Big[-\frac{(1-t)^n}{n!}\psi^{(n)}(t)\Big]_0^1+\int_0^1\frac{(1-t)^n}{n!}\psi^{(n+1)}(t)\,dt=\frac{\psi^{(n)}(0)}{n!}+\int_0^1\frac{(1-t)^n}{n!}\psi^{(n+1)}(t)\,dt.
$$

把 $\psi=\varphi$ 和第 2 步代入，即得定理。$\blacksquare$

> [!question] 为什么会想到这一步？
> 多元函数的"$n$ 阶导数"是个张量，直接做多元分部积分很麻烦。**直线 $t\mapsto x+th$ 把方向固定住了**，沿线只剩一个变量，所有张量都被 $h$ "喂饱"成数，一元理论就可以直接用。这个技巧在 Schwarz、Th 11.3.14、Taylor 三个证明里反复出现：**多元问题沿直线（或矩形边）压成一元问题**。

> [!theorem] Rq 11.3.17（Lagrange 余项与 Peano 余项）
> 在 Th 11.3.16 的条件下：
> 1. **Lagrange 余项**：存在 $\theta\in\,]0,1[$，使
> $$r_{n-1}(x;h)=\frac{1}{n!}\varphi^{(n)}(\theta)=\frac{1}{n!}\Big(\sum_{i=1}^mh_i\partial_i\Big)^nf(x+\theta h).$$
> 2. **Peano 余项**：固定 $x\in G$，当 $h\to0$ 时
> $$r_{n-1}(x;h)=\frac{1}{n!}\Big(\sum_{i=1}^mh_i\partial_i\Big)^nf(x)+o(\|h\|^n).$$

**证明** *（原稿给出思路，此处补齐）*

*Lagrange。* 记 $c=n\int_0^1(1-t)^{n-1}\varphi^{(n)}(t)\,dt$，权重 $w(t)=n(1-t)^{n-1}\ge0$，$\int_0^1w=1$。设 $\varphi^{(n)}$ 在 $[0,1]$ 上的最小值、最大值为 $m_0,M_0$，则 $m_0\le c\le M_0$。若 $m_0<c<M_0$，设最小值点、最大值点分别为 $t_m,t_M\in[0,1]$。由介值定理，在 $t_m$ 与 $t_M$ 之间存在 $\theta$ 使 $\varphi^{(n)}(\theta)=c$；又因为 $c\ne m_0,M_0$，$\theta$ 严格位于 $t_m,t_M$ 之间，所以 $\theta\in\,]0,1[$。若 $c=m_0$（$c=M_0$ 同理），则 $\int_0^1w\,(\varphi^{(n)}-m_0)=0$，而被积函数连续、非负，且 $w>0$ 于 $[0,1[$，所以 $\varphi^{(n)}\equiv m_0$ 在 $[0,1[$ 上成立，任何内点都可以。于是 $r_{n-1}=\dfrac{c}{n!}=\dfrac{\varphi^{(n)}(\theta)}{n!}$。（也可以直接对 $\varphi$ 使用一元 Taylor–Lagrange 公式。）注意 $\theta$ 依赖于 $h$。

*Peano。* $G$ 是开集，所以 $\|h\|$ 足够小时 $[x,x+h]\subset B(x,r)\subset G$，**Peano 形式是纯局部的，不需要事先假设线段条件**。由积分余项，

$$
r_{n-1}(x;h)-\frac{A_h^nf(x)}{n!}=\frac{1}{(n-1)!}\int_0^1(1-t)^{n-1}\Big(A_h^nf(x+th)-A_h^nf(x)\Big)dt .
$$

而

$$
\big|A_h^nf(x+th)-A_h^nf(x)\big|\le\sum_{i_1,\dots,i_n}|h_{i_1}|\cdots|h_{i_n}|\,\big|\partial_{i_1\cdots i_n}f(x+th)-\partial_{i_1\cdots i_n}f(x)\big|\le\Big(\sum_i|h_i|\Big)^n\,\omega(\|h\|),
$$

其中 $\omega(\rho)=\max_{i_1,\dots,i_n}\sup_{\|y-x\|\le\rho}|\partial_{i_1\cdots i_n}f(y)-\partial_{i_1\cdots i_n}f(x)|\to0$（$\rho\to0$），这正是原稿"$\partial_{i_1\cdots i_n}f(x+\theta h)=\partial_{i_1\cdots i_n}f(x)+o(1)$"的含义。再由 $\big(\sum_i|h_i|\big)^n=O(\|h\|^n)$ 和 $\int_0^1\frac{(1-t)^{n-1}}{(n-1)!}dt=\frac{1}{n!}$，得到

$$
\Big|r_{n-1}(x;h)-\frac{A_h^nf(x)}{n!}\Big|\le\frac{1}{n!}\,O(\|h\|^n)\,\omega(\|h\|)=o(\|h\|^n).\qquad\blacksquare
$$

**多重指标形式** *（讲义补充，便于对接教材）*。当 $f\in C^n$ 时偏导与求导顺序无关，于是由多项式定理，

$$
A_h^jf(x)=\sum_{|\alpha|=j}\frac{j!}{\alpha!}\,\partial^\alpha f(x)\,h^\alpha,\qquad f(x+h)=\sum_{|\alpha|\le n}\frac{\partial^\alpha f(x)}{\alpha!}h^\alpha+o(\|h\|^n),\tag{**}
$$

其中 $\alpha=(\alpha_1,\dots,\alpha_m)\in\mathbb N^m$，$|\alpha|=\sum\alpha_i$，$\alpha!=\prod\alpha_i!$，$h^\alpha=\prod h_i^{\alpha_i}$。例如 $m=2,\ j=2$ 时，$A_h^2f=f_{xx}h_1^2+2f_{xy}h_1h_2+f_{yy}h_2^2$，系数 $2$ 来自 $f_{xy}=f_{yx}$ 的合并。

### 3.9 古典高阶微分与极化恒等式（Rq ①、Ex、Rq ②）

> [!definition] Rq ①：古典 $k$ 阶微分
> $f$ 在 $x$ 的**古典 $k$ 阶微分**是 $h$ 的 $k$ 次齐次多项式
> $$d^kf(x;h):=D^kf(x)[\underbrace{h,\dots,h}_{k}]\qquad(\text{"}h_1=\cdots=h_k=h\text{"}).$$
> 由 Th 11.3.14，$D^kf(x)$ 对称，因此它在对角线上的限制**完全决定**这个 $k$ 线性型（极化）。

> [!theorem] 极化恒等式（原稿 P14 Ex 与一般式）
> 设 $B$ 是实向量空间上的**对称** $k$ 线性型，$Q(h):=B[h,\dots,h]$。
> - $k=2$：$B(u,v)=\tfrac12\big(Q(u+v)-Q(u)-Q(v)\big)$。
> - 一般 $k$：
> $$B[h_1,\dots,h_k]=\frac{1}{k!}\sum_{S\subseteq\{1,\dots,k\}}(-1)^{k-|S|}\,Q\Big(\sum_{j\in S}h_j\Big).$$
>
> 求和包括 $S=\varnothing$（对应 $Q(0)=0$）和 $S=\{1,\dots,k\}$。用于 $B=D^kf(x)$、$Q=d^kf(x;\cdot)$，就得到原稿 P14 的公式。

**$k=2$ 的推导（原稿 P14）**：$Q(u+v)=B(u+v,u+v)=B(u,u)+B(u,v)+B(v,u)+B(v,v)=Q(u)+2B(u,v)+Q(v)$。这里用到对称性 $B(v,u)=B(u,v)$，所以 $B(u,v)=\tfrac12(Q(u+v)-Q(u)-Q(v))$。

**一般 $k$ 的证明** *（原稿只给公式，已补全证明）*

由多线性展开，

$$
Q\Big(\sum_{j\in S}h_j\Big)=\sum_{(j_1,\dots,j_k)\in S^k}B[h_{j_1},\dots,h_{j_k}].
$$

代入后交换求和次序，对每个有序指标组 $\mathbf j=(j_1,\dots,j_k)\in\{1,\dots,k\}^k$，记它**出现过的指标集合**为 $T(\mathbf j)=\{j_1,\dots,j_k\}$。$\mathbf j\in S^k$ 当且仅当 $S\supseteq T(\mathbf j)$，所以

$$
\sum_S(-1)^{k-|S|}Q\Big(\sum_{j\in S}h_j\Big)=\sum_{\mathbf j}B[h_{j_1},\dots,h_{j_k}]\cdot\underbrace{\sum_{S\supseteq T(\mathbf j)}(-1)^{k-|S|}}_{=:c(\mathbf j)}.
$$

记 $T^c$ 为补集，$S=T\cup R$，$R\subseteq T^c$，则 $k-|S|=|T^c|-|R|$，于是

$$
c(\mathbf j)=\sum_{R\subseteq T^c}(-1)^{|T^c|-|R|}=(1-1)^{|T^c|}=\begin{cases}1,&T^c=\varnothing,\\0,&T^c\ne\varnothing.\end{cases}
$$

所以**只有每个指标 $1,\dots,k$ 都恰好出现一次的指标组**（即排列 $\sigma\in S_k$）能保留下来：

$$
\sum_S(-1)^{k-|S|}Q\Big(\sum_{j\in S}h_j\Big)=\sum_{\sigma\in S_k}B[h_{\sigma(1)},\dots,h_{\sigma(k)}]=k!\,B[h_1,\dots,h_k],
$$

最后一步用了 $B$ 的对称性。$\blacksquare$

> [!question] 为什么容斥能消掉所有"缺指标项"？
> 把 $Q(h_1+\dots+h_k)$ 展开，会得到 $k^k$ 项，其中大量项缺了某些 $h_j$（例如 $B[h_1,h_1,\dots]$ 里没有 $h_2$）。我们只要"每个 $h_j$ 恰好出现一次"的那些项。这是经典的容斥计数：**先全加，再减去缺 $1$ 个指标的，加回缺 $2$ 个指标的……** 对一个缺了指标 $j_0$ 的项，把子集 $S$ 按"含不含 $j_0$"两两配对，两者符号相反，恰好抵消（就是上面的 $(1-1)^{|T^c|}=0$）。不缺任何指标的项不受影响。这与"满射计数公式"$\sum_r(-1)^{k-r}\binom kr r^k=k!$ 是同一个恒等式：令所有 $h_j$ 相等即可看出。

> [!note] 去掉对称性会怎样？
> 证明的最后一步之前都没有用到对称性。所以对**任意** $k$ 线性型 $B$，右边总是给出它的**对称化**
> $$\operatorname{Sym}B[h_1,\dots,h_k]=\frac{1}{k!}\sum_{\sigma\in S_k}B[h_{\sigma(1)},\dots,h_{\sigma(k)}].$$
> 对角线只能看到对称部分，反对称部分对对角线完全不可见（§4.1(c)）。

**Rq ②：$d^kf$ 是沿直线的 $k$ 阶变化率。** 令 $\varphi(t)=f(x+th)$。由 §3.8 第 2 步和 $(\ast)$，

$$
\varphi'(0)=Df(x)[h],\quad\varphi''(0)=D^2f(x)[h,h]=d^2f(x;h),\quad\dots,\quad\varphi^{(k)}(0)=D^kf(x)[h,\dots,h]=d^kf(x;h)=A_h^kf(x).
$$

原稿的说法是：*la $k$-ième différentielle classique est le taux de croissance le long de la droite $t\mapsto x+th$*。于是 Taylor 公式（Peano 形式，$f\in C^{(n)}$）有三种等价写法：

$$
\begin{aligned}
f(x+h)&=\sum_{j=0}^n\frac{1}{j!}\,D^jf(x)[\underbrace{h,\dots,h}_{j\text{ fois}}]+o(\|h\|^n)\\
&=\sum_{j=0}^n\frac{1}{j!}\,d^jf(x;h)+o(\|h\|^n)\\
&=\sum_{j=0}^n\frac{1}{j!}\Big(\sum_{i_1,\dots,i_j=1}^mh_{i_1}\cdots h_{i_j}\,\partial_{i_1\cdots i_j}f(x)\Big)+o(\|h\|^n),
\end{aligned}
$$

约定 $D^0f(x)=d^0f(x;h)=f(x)$、$0!=1$。

> [!success] 原稿核对
> 放大原图 P14 可以看到，**第一项 $D^jf(x)$ 左边确有 $\frac{1}{j!}$**（上方短竖、分数线、下方 $j!$），三式都写对了。转写初稿中"漏写分数线"的批注是误判，已撤销（勘误表 #9）。

### 3.10 两道完整标准例题（Worked Examples）

#### Worked Example ①：$f(x,y)=e^x\sin y$ 在 $a=(0,\tfrac\pi2)$ 的 3 阶 Taylor 展开

**任务**：用两种方法求展开，写出 $D^2f(a)$、$d^2f(a;h)$、Hessian 与 Peano 余项，并做数值验算。

**方法 A（一元化：沿直线展开 $\varphi$）。** 令 $\varphi(t)=f(a+th)=e^{th_1}\sin\big(\tfrac\pi2+th_2\big)=e^{th_1}\cos(th_2)$。把两个一元级数相乘：

$$
\varphi(t)=\Big(1+th_1+\tfrac{t^2h_1^2}{2}+\tfrac{t^3h_1^3}{6}+\cdots\Big)\Big(1-\tfrac{t^2h_2^2}{2}+\cdots\Big)=1+t\,h_1+\frac{t^2}{2}\big(h_1^2-h_2^2\big)+\frac{t^3}{6}\big(h_1^3-3h_1h_2^2\big)+O(t^4).
$$

对照 $\varphi(t)=\sum_j\frac{t^j}{j!}d^jf(a;h)$，读出

$$
d^1f(a;h)=h_1,\qquad d^2f(a;h)=h_1^2-h_2^2,\qquad d^3f(a;h)=h_1^3-3h_1h_2^2 .
$$

由 $k=2$ 极化恒等式，

$$
D^2f(a)[u,v]=\tfrac12\big(Q(u+v)-Q(u)-Q(v)\big)=u_1v_1-u_2v_2,\qquad Q(h)=h_1^2-h_2^2 .
$$

**方法 B（偏导数表 + Th 11.3.15）。** 因为 $\partial_xf=f$，所以 $\partial_x$ 作用不改变函数；$\partial_y$ 把 $\sin$ 变成 $\cos$，再变成 $-\sin$。在 $a=(0,\tfrac\pi2)$ 处（$e^0=1$，$\sin\tfrac\pi2=1$，$\cos\tfrac\pi2=0$）：

| 阶 | 偏导与取值 |
|---|---|
| 0 | $f=1$ |
| 1 | $f_x=e^x\sin y=1$，$f_y=e^x\cos y=0$ |
| 2 | $f_{xx}=1$，$f_{xy}=f_{yx}=e^x\cos y=0$，$f_{yy}=-e^x\sin y=-1$ |
| 3 | $f_{xxx}=1$，$f_{xxy}=0$，$f_{xyy}=-1$，$f_{yyy}=-e^x\cos y=0$（混合偏导与顺序无关，因为 $f\in C^\infty$） |

于是

$$
H_f(a)=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad D^2f(a)[u,v]=u^TH_f(a)\,v=u_1v_1-u_2v_2 .
$$

由 $(\ast)$ 或多重指标形式 $(\ast\ast)$：

$$
d^3f(a;h)=f_{xxx}h_1^3+3f_{xxy}h_1^2h_2+3f_{xyy}h_1h_2^2+f_{yyy}h_2^3=h_1^3-3h_1h_2^2 .
$$

两种方法结果一致。✅

**结论（Peano 形式，$n=3$）**：

$$
e^{h_1}\cos h_2=f(a+h)=1+h_1+\frac{h_1^2-h_2^2}{2}+\frac{h_1^3-3h_1h_2^2}{6}+o(\|h\|^3).
$$

由于 $f\in C^\infty$，误差实际上是 $O(\|h\|^4)$。下一项是 $\frac{1}{24}d^4f(a;h)=\frac{h_1^4}{24}-\frac{h_1^2h_2^2}{4}+\frac{h_2^4}{24}$。

**数值验算**（Python 计算，保留有效数字）：

| $h$ | 真值 $e^{h_1}\cos h_2$ | 2 阶近似 | 2 阶误差 | 3 阶近似 | 3 阶误差 |
|---|---|---|---|---|---|
| $(0.1,\ 0.1)$ | $1.0996496668$ | $1.1000000000$ | $-3.50\times10^{-4}$ | $1.0996666667$ | $-1.70\times10^{-5}$ |
| $(0.05,\ 0.05)$ | $1.0499572813$ | $1.0500000000$ | $-4.27\times10^{-5}$ | $1.0499583333$ | $-1.05\times10^{-6}$ |
| $(0.2,\ -0.1)$ | $1.2153008319$ | $1.2150000000$ | $+3.01\times10^{-4}$ | $1.2153333333$ | $-3.25\times10^{-5}$ |

**阶数检验**：$h$ 减半时，2 阶误差缩小约 $3.50/0.427\approx8.2\approx2^3$ 倍，3 阶误差缩小约 $17.0/1.05\approx16.2\approx2^4$ 倍，符合 $O(\|h\|^3)$ 与 $O(\|h\|^4)$。在 $h=(0.1,0.1)$ 处，四阶项 $\frac{10^{-4}}{24}-\frac{10^{-4}}{4}+\frac{10^{-4}}{24}\approx-1.67\times10^{-5}$，与 3 阶误差 $-1.70\times10^{-5}$ 几乎相等。✅

**几何解读（预告第 3 篇）**：$Df(a)=(1,0)\ne0$，所以 $a$ 不是临界点（即导数为零的候选极值点）。但 $H_f(a)=\operatorname{diag}(1,-1)$ 不定（特征值一正一负），说明 $a$ 附近的弯曲"一个方向向上、一个方向向下"。另外 $\operatorname{tr}H_f=f_{xx}+f_{yy}=0$，这与 $e^x\sin y$ 是调和函数（满足 Laplace 方程 $\Delta f=0$）相符。

#### Worked Example ②：由 $Q(h)=d^3f(p;h)$ 还原 $D^3f(p)[u,v,w]$

**任务**：$f(x,y)=x^2y+y^3$（在原稿例子 $x^2y$ 上加一项）。只给出对角线 $Q(h)=d^3f(p;h)$，用 $k=3$ 极化恒等式还原 $D^3f(p)$，并检验。

**第 1 步：求 $Q$。** 三阶偏导是常数，所以 $D^3f(p)$ 与 $p$ 无关：$\partial_{xxy}f=\partial_{xyx}f=\partial_{yxx}f=2$，$\partial_{yyy}f=6$，其余为 $0$。由 $(\ast)$，

$$
Q(h)=d^3f(p;h)=3\cdot2\,h_1^2h_2+6\,h_2^3=6h_1^2h_2+6h_2^3 .
$$

（验证：$\varphi(t)=f(p+th)$ 中 $t^3$ 的系数是 $h_1^2h_2+h_2^3$，乘以 $3!$ 即得 $Q$。）

**第 2 步：$k=3$ 极化。** 公式共 $2^3=8$ 项：

$$
D^3f[u,v,w]=\frac16\Big(Q(u+v+w)-Q(u+v)-Q(u+w)-Q(v+w)+Q(u)+Q(v)+Q(w)-Q(0)\Big).
$$

按单项分开处理（极化是线性的）：

- **对 $h_2^3$**：令 $q(h)=h_2^3$，记 $a=u_2,b=v_2,c=w_2$。则
$(a+b+c)^3-(a+b)^3-(a+c)^3-(b+c)^3+a^3+b^3+c^3=6abc$。
（展开验证：$(a+b+c)^3$ 中 $a^2b$ 型项系数为 $3$，在 $(a+b)^3$ 中被减去 $3$，抵消；$a^3$ 型项 $1-1-1+1=0$；只有 $6abc$ 保留。）所以 $h_2^3\mapsto u_2v_2w_2$。
- **对 $h_1^2h_2$**：由 §3.9 的证明，容斥和只保留"$u,v,w$ 各恰好出现一次"的项。把 $q(u+v+w)=(u_1+v_1+w_1)^2(u_2+v_2+w_2)$ 展开，这类项的来源是：从平方因子中取两个**不同**向量的第一分量（交叉项带系数 $2$），再从第二个因子中取剩下那个向量的第二分量。所以容斥和为
$2u_1v_1\cdot w_2+2u_1w_1\cdot v_2+2v_1w_1\cdot u_2$，除以 $3!=6$ 得 $h_1^2h_2\mapsto\tfrac13(u_1v_1w_2+u_1v_2w_1+u_2v_1w_1)$。（自检：代入 $u=v=w=h$ 得 $\tfrac13\cdot3h_1^2h_2=h_1^2h_2$ ✓。）

合起来：

$$
D^3f(p)[u,v,w]=\frac{6}{3}\big(u_1v_1w_2+u_1v_2w_1+u_2v_1w_1\big)+6\,u_2v_2w_2=2\big(u_1v_1w_2+u_1v_2w_1+u_2v_1w_1\big)+6\,u_2v_2w_2 .
$$

**第 3 步：三重检验。**

1. **与偏导数直接比对**：$D^3f[e_1,e_1,e_2]=2=\partial_{xxy}f$，$D^3f[e_2,e_2,e_2]=6=\partial_{yyy}f$，$D^3f[e_1,e_1,e_1]=0=\partial_{xxx}f$。✅
2. **对称性**：表达式在 $u,v,w$ 的任意置换下不变。✅
3. **数值代入**：取 $u=(1,2)$、$v=(0,1)$、$w=(1,-1)$。

| 子集 $S$ | $\sum_{S}h_j$ | $Q$ | 符号 $(-1)^{3-\lvert S\rvert}$ |
|---|---|---|---|
| $\varnothing$ | $(0,0)$ | $0$ | $-$ |
| $\{u\}$ | $(1,2)$ | $60$ | $+$ |
| $\{v\}$ | $(0,1)$ | $6$ | $+$ |
| $\{w\}$ | $(1,-1)$ | $-12$ | $+$ |
| $\{u,v\}$ | $(1,3)$ | $180$ | $-$ |
| $\{u,w\}$ | $(2,1)$ | $30$ | $-$ |
| $\{v,w\}$ | $(1,0)$ | $0$ | $-$ |
| $\{u,v,w\}$ | $(2,2)$ | $96$ | $+$ |

容斥和 $=96-(180+30+0)+(60+6-12)-0=-60$，除以 $3!=6$ 得 $-10$。

直接代公式：$2\,(1\cdot0\cdot(-1)+1\cdot1\cdot1+2\cdot0\cdot1)+6\cdot2\cdot1\cdot(-1)=2-12=-10$。✅ 两者一致（已用 Python 符号与数值双重验算）。

---

## 模块 4 · 深入掌握与边界压测

### 4.1 破坏条件的反例 / 变式

#### (a) 破坏 Schwarz 的连续性条件：Peano 经典反例

$$
f(x,y)=\begin{cases}xy\,\dfrac{x^2-y^2}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0).\end{cases}
$$

**计算一阶偏导。**

- 沿 $y$ 轴求 $\partial_xf$：对 $y\ne0$，$\partial_xf(0,y)=\lim_{x\to0}\dfrac{f(x,y)-0}{x}=\lim_{x\to0}y\,\dfrac{x^2-y^2}{x^2+y^2}=-y$；又 $\partial_xf(0,0)=0$。所以 $\partial_xf(0,y)=-y$ 对一切 $y$ 成立。
- 沿 $x$ 轴求 $\partial_yf$：对 $x\ne0$，$\partial_yf(x,0)=\lim_{y\to0}\dfrac{f(x,y)}{y}=\lim_{y\to0}x\,\dfrac{x^2-y^2}{x^2+y^2}=x$；所以 $\partial_yf(x,0)=x$。

**计算两个混合偏导。**

$$
\partial_y(\partial_xf)(0,0)=\frac{d}{dy}(-y)\Big|_{0}=-1,\qquad\partial_x(\partial_yf)(0,0)=\frac{d}{dx}(x)\Big|_0=+1 .
$$

在本课记号下：$\partial_{yx}f(0,0)=f_{yx}(0,0)=-1$，$\partial_{xy}f(0,0)=f_{xy}(0,0)=+1$。

> [!warning] 记号提醒
> 若采用 Stewart 式约定 $f_{xy}=(f_x)_y$，同样两个数要写成"$f_{xy}(0,0)=-1$、$f_{yx}(0,0)=1$"。**数值事实是"先 $x$ 后 $y$ 得 $-1$，先 $y$ 后 $x$ 得 $+1$"**，下标怎么写取决于约定。

**哪个条件被破坏了？** $f\in C^1(\mathbb R^2)$，混合偏导在整个平面上都存在，但在原点**不连续**（在 $(x,y)\ne0$ 处，两个混合偏导都等于 $\dfrac{(x^2-y^2)(x^4+10x^2y^2+y^4)}{(x^2+y^2)^3}$，沿 $x$ 轴趋于 $1$，沿 $y$ 轴趋于 $-1$）。Schwarz 的条件 (3) 不成立。由 §3.6 推论，$D^2f(0,0)$ 也**不存在**。

#### (b) Schwarz 与 Th 11.3.14 互不蕴含：两个精确反例

**反例 1：$f(x,y)=|x|^{3/2}$ 满足 Schwarz（对 $(i,j)=(x,y)$），但 $D^2f(0,0)$ 不存在。**

- $\partial_xf(x,y)=\tfrac32\operatorname{sgn}(x)\,|x|^{1/2}$（在 $x=0$ 处由差商 $|x|^{3/2}/x\to0$ 得 $0$，与公式一致），$\partial_yf\equiv0$。条件 (1) ✓。
- $\partial_y(\partial_xf)\equiv0$ 处处存在 ✓（条件 2），连续 ✓（条件 3）。Schwarz 的结论 $\partial_x\partial_yf(0,0)=0=\partial_y\partial_xf(0,0)$ 也确实成立。
- 但 $Df(x,y)=\big(\tfrac32\operatorname{sgn}(x)|x|^{1/2},\,0\big)$ 在原点**不可微**：它的第一分量沿 $x$ 方向的差商为 $\tfrac32|x|^{-1/2}\to\infty$，所以 $\partial_x\partial_xf(0,0)$ 不存在，更谈不上 $D^2f(0,0)$。

**教训**：P9 是"**一对坐标、一个有序混合偏导**"的局部条件，完全不管 $\partial_x\partial_xf$ 这类其他二阶导数。P12 要求**整张** $Df$ 可微。

**反例 2：$f(x,y)=g(x+y)$，$g(s)=s^4\sin\frac1s$（$g(0)=0$），满足 Th 11.3.14 的假设，但不满足 Schwarz 的条件 (3)。**

- $g'(s)=4s^3\sin\frac1s-s^2\cos\frac1s$（$s\ne0$），$g'(0)=\lim\frac{g(s)}{s}=0$。因此 $|g'(s)|\le5s^2$ 对一切 $s$ 成立（利用 $|\sin u|\le|u|$ 得 $|4s^3\sin\frac1s|\le4s^2$；在原点附近也可直接限制 $|s|\le1$）。
- $Df(x,y)=g'(x+y)\,(1,1)$。于是

  $$
  \|Df(h)-Df(0)-0\|_{\mathrm{op}}=|g'(h_1+h_2)|\,\|(1,1)\|\le C\,|h_1+h_2|^2=O(\|h\|^2)=o(\|h\|),
  $$

  所以 $Df$ 在原点 Fréchet 可微，$D^2f(0,0)=0$（对称，符合 Th 11.3.14）。
- $g''(0)=\lim\frac{g'(s)}{s}=0$；对 $s\ne0$，

  $$
  g''(s)=12s^2\sin\tfrac1s-6s\cos\tfrac1s-\sin\tfrac1s .
  $$

  所以 $\partial_y\partial_xf(x,y)=g''(x+y)$ 处处存在（条件 1、2 ✓），但 $-\sin\frac{1}{x+y}$ 一项使它在原点**不连续**（条件 3 ✗）。

**教训**：P12 只需要 $Df$ 在**一点**可微，对二阶偏导在邻域里的行为不做任何要求。P9 要求混合偏导在该点**连续**。两者都是"对称性"的充分条件，侧重点不同。

#### (c) 破坏极化恒等式的"对称性"条件

取 $\mathbb R^2$ 上的反对称双线性型 $B(u,v)=u_1v_2-u_2v_1$（就是行列式 $\det(u,v)$）。

- 对角线：$Q(h)=B(h,h)=h_1h_2-h_2h_1=0$ 对一切 $h$ 成立。
- 极化"还原"：$\tfrac12\big(Q(u+v)-Q(u)-Q(v)\big)=0\ne B(u,v)$（例如 $B(e_1,e_2)=1$）。

**原因**：$\mathcal L^2$ 中的每个 $B$ 都可以唯一分解为 $B=B_{\mathrm{sym}}+B_{\mathrm{anti}}$，对角线只看得到 $B_{\mathrm{sym}}$。所以**极化只能从对角线还原对称部分**。这也说明：如果一个"二阶导数候选"不对称，用 $d^2f$ 就无法把它唯一确定；Th 11.3.14 正是保证 $D^2f$ 不会出现这种情况的定理。

#### (d) 破坏 Taylor 积分 / Lagrange 余项中"线段 $[x,x+h]\subset G$"的条件

**例 1（割缝平面，非凸区域）**：$G=\mathbb R^2\setminus\{(s,0):s\le0\}$，$f(x,y)=\theta(x,y)\in\,]-\pi,\pi[$ 为极角。$f\in C^\infty(G)$，并且

$$
Df(x,y)=\Big(\frac{-y}{x^2+y^2},\ \frac{x}{x^2+y^2}\Big),\qquad\|Df\|\le\frac{1}{r}.
$$

取 $x_0=(-1,\varepsilon)$、$h=(0,-2\varepsilon)$，则 $x_0+h=(-1,-\varepsilon)$。两个端点都在 $G$ 中，但线段穿过割缝，不在 $G$ 内。

- 真值：$f(x_0+h)-f(x_0)\approx(-\pi)-\pi=-2\pi$。
- 若硬套 Lagrange（$n=1$）：在竖直线段 $x=-1$ 上恒有 $|\xi|\ge1$，故 $|f(x_0+h)-f(x_0)|=|Df(\xi)[h]|\le\frac{1}{|\xi|}\cdot2\varepsilon\le2\varepsilon$，与 $\approx2\pi$ 矛盾。积分余项需要沿线段积分，而线段上的某个点根本不在定义域内。

**例 2（挖孔域）**：$G=\mathbb R^2\setminus\{0\}$，$f=\dfrac{1}{x^2+y^2}\in C^\infty(G)$，$x_0=(-1,0)$，$h=(2,0)$。线段经过原点。此时 $\varphi(t)=\dfrac{1}{(1-2t)^2}$ 在 $t=\tfrac12$ 处爆破。$n=1$ 的积分公式 $f(x_0+h)-f(x_0)=\int_0^1\varphi'(t)\,dt$ 的左边为 $0$，右边的积分发散，公式**无意义**。

**教训**：
1. 真正需要的是**这一条线段**在 $G$ 内，而不是 $G$ 凸。在凸集上这个条件对任意 $x,x+h$ 都自动满足。
2. **Peano 形式不受影响**：它是 $h\to0$ 的局部陈述，$h$ 足够小时线段自动落在 $x$ 的某个小球里。

### 4.2 维度 / 阶数 / 对称性检验

| 对象 | 所属空间 | 在 $\mathbb R^m\to\mathbb R$ 中的"格子数" | 独立分量数（对称时） |
|---|---|---|---|
| $Df(x)$ | $\mathcal L(\mathbb R^m,\mathbb R)$ | $m$ | $m$ |
| $D^2f(x)$ | $\mathcal L^2(\mathbb R^m,\mathbb R)$ | $m^2$ | $\binom{m+1}{2}$ |
| $D^kf(x)$ | $\mathcal L^k(\mathbb R^m,\mathbb R)$ | $m^k$ | $\binom{m+k-1}{k}$（重复组合 / 隔板法） |
| $d^kf(x;\cdot)$ | $k$ 次齐次多项式 | — | $\binom{m+k-1}{k}$（单项式个数） |

**自检**：
- 最后两行的独立分量数相等，这正是"对称 $k$ 线性型 $\leftrightarrow$ $k$ 次齐次多项式"一一对应（极化）的维数证据。例如 $m=2,k=3$：$\binom43=4$，对应单项式 $h_1^3,\ h_1^2h_2,\ h_1h_2^2,\ h_2^3$。
- **齐次性**：$d^kf(x;\lambda h)=\lambda^kd^kf(x;h)$。用它可以快速检查 Taylor 各项：第 $j$ 项必须是 $h$ 的 $j$ 次齐次式。
- **量纲**：若 $x$ 的单位是"米"、$f$ 的单位是"焦"，那么 $D^kf$ 的单位是"焦/米$^k$"，喂入 $k$ 个"米"后回到"焦"。Taylor 每项量纲一致。
- **对称性检验**：算完 $D^2f[u,v]$ 后交换 $u,v$，若结果不同，要么计算出错，要么函数不是二阶 Fréchet 可微的。

### 4.3 常见易混淆点辨析

**① $D^kf(x)$ vs $d^kf(x;h)$**

| | $D^kf(x)[h_1,\dots,h_k]$ | $d^kf(x;h)$ |
|---|---|---|
| 本质 | $k$ 线性映射（完整表格） | $k$ 次齐次多项式（对角线） |
| 输入 | $k$ 个可以**不同**的向量 | 一个向量 $h$ |
| 求法 | 递归 Fréchet 导数，或偏导系数 $(\ast)$ | $\varphi^{(k)}(0)$，$\varphi(t)=f(x+th)$ |
| 互推 | → 取 $h_1=\dots=h_k=h$ | → 极化恒等式（需要对称性，由 Th 11.3.14 保证） |

**② $\partial_{ji}f$ 的下标求导顺序**

- 本课：$\partial_{ji}f=\partial_j(\partial_if)=\dfrac{\partial^2f}{\partial x_j\,\partial x_i}$，$f_{yx}=\partial_y(\partial_xf)$。**右边先求导**，与算子复合的书写顺序一致。
- 部分英文教材：$f_{xy}=(f_x)_y$，即**左边先求导**。
- 在 $C^2$ 下两者数值相同，所以平时感觉不到差别。只有在反例（§4.1(a)）、Hessian 槽位（§3.5）这类场合才必须精确。

**③ $dx\,dy$：张量积 vs 楔积**

| | 本课 $dx\,dy=dx\otimes dy$ | 微分形式 $dx\wedge dy$ |
|---|---|---|
| 定义 | $(dx\otimes dy)[u,v]=u_1v_2$ | $(dx\wedge dy)[u,v]=u_1v_2-u_2v_1=\det(u,v)$ |
| 对称性 | 无（$dx\,dy\ne dy\,dx$） | 反对称（$dx\wedge dy=-dy\wedge dx$） |
| 对角线 | $(dx\otimes dy)[h,h]=h_1h_2$ | $(dx\wedge dy)[h,h]=0$ |
| 关系 | $dx\wedge dy=dx\otimes dy-dy\otimes dx$ | 二阶导数 $D^2f$ 的反对称部分为零 |
| 出现场合 | Hessian / 二阶微分 | 面积元 / 曲面积分 / 外微分 |

**常见误区**：把本课的 $dx\,dy$ 当作积分里的"面积元"，或以为 $dx\,dy=-dy\,dx$。在二阶微分里，$D^2f=\sum_{i,j}\partial_i\partial_jf\,dx_i\otimes dx_j$，**对称**的组合 $dx\otimes dy+dy\otimes dx$ 才是常见形态。古典记号 $d^2f=f_{xx}dx^2+2f_{xy}\,dx\,dy+f_{yy}dy^2$ 里的 $dx\,dy$ 指的就是 $h_1h_2$ 这个对角线取值。

**④ "二阶偏导都存在"≠"二阶可微"**

依次加强的链条（在 $\mathbb R^m$ 上）：

$$
f\in C^2\ \Longrightarrow\ D^2f(a)\text{ 存在}\ \Longrightarrow\ \text{所有 }\partial_i\partial_jf(a)\text{ 存在且 }H_f(a)\text{ 对称}.
$$

每个箭头都**不可逆**：

- **第一个箭头**：$g(x+y)$（§4.1(b) 反例 2）的 $D^2f(0)$ 存在，但 $f$ 在原点邻域不是 $C^2$。
- **第二个箭头**：取 $f(x,y)=\dfrac{x^2y^2}{x^2+y^2}$，$f(0,0)=0$。则 $f\in C^1$，$\partial_xf=\dfrac{2xy^4}{(x^2+y^2)^2}$，$\partial_yf=\dfrac{2x^4y}{(x^2+y^2)^2}$，二者在两条坐标轴上恒为 $0$，所以四个二阶偏导在原点都存在且都为 $0$，"Hessian"对称。但 $\partial_xf(t,t)=t/2$ 不是 $o(\lvert t\rvert)$，所以 $\partial_xf$ 在原点不可微，$D^2f(0,0)$ **不存在**。
- **更弱的情形**：Peano 反例说明，仅有二阶偏导存在，连对称都无法保证。

**⑤ Peano 余项中的 $o(\|h\|^n)$ 是"$h\to0$ 时"的陈述**

它不提供任何具体 $h$ 上的误差界。要定量估计误差，用 Lagrange 或积分余项：$|r_{n-1}|\le\frac{1}{n!}\sup_{[x,x+h]}\|D^nf\|_{\mathrm{op}}\,\|h\|^n$。

---

## 模块 5 · 记号对照、原稿勘误与梯级自测

### 5.1 本课记号 ↔ 教材通用记号对照表

| 本课记号 | 教材通用写法 | 含义与注意 |
|---|---|---|
| $\partial_{ji}f$、$\dfrac{\partial^2f}{\partial x_j\partial x_i}$ | $\partial_j\partial_if$、$D_jD_if$ | **右边下标先求导** |
| $f_{yx}$、$f_{xy}$（P11） | $\partial_y\partial_xf$、$\partial_x\partial_yf$ | 与 $\partial_{ji}$ 同一约定；注意与 Stewart 式 $f_{xy}=(f_x)_y$ 相反 |
| $C^{(k)}(G)$、$C^{(k)}(G,\mathbb R)$ | $C^k(G)$ | 所有 $k$ 阶偏导存在且连续（低阶自动连续） |
| $Df(a)$、$f'(a)$ | $df_a$、$Df_a$ | Fréchet 导数（连续线性映射） |
| $D^2f(a)=D(Df)(a)$ | $f''(a)$、$d^2f_a$ | 递归二阶导数，$\in\mathcal L(E,\mathcal L(E,F))\cong\mathcal L^2(E,F)$ |
| $D^kf(a)[h_1,\dots,h_k]$ | $f^{(k)}(a)(h_1,\dots,h_k)$ | 完整的 $k$ 线性型；第 1 槽为最后一次求导 |
| $d^kf(x;h)$ | $d^kf_x(h)$、$f^{(k)}(x)h^k$、$D^kf(x)h^{(k)}$ | 对角线上的 $k$ 次齐次多项式 |
| $\mathcal L(E,E;F)$、$\mathcal L^k(E,F)$ | $L^k(E;F)$、$\operatorname{Bil}(E\times E,F)$ | 连续多线性映射空间 |
| $dx\,dy$ | $dx\otimes dy$ | **有序张量积**，$\ne dx\wedge dy$ |
| $H_f(x,y)$ | $\nabla^2f$、$\operatorname{Hess}f$ | 本讲义统一为 $H_{ij}=\partial_i\partial_jf$，$D^2f[u,v]=u^TH_fv$ |
| $\Big(\sum_ih_i\partial_i\Big)^jf(x)$ | $(h\cdot\nabla)^jf(x)$、$\sum_{\lvert\alpha\rvert=j}\frac{j!}{\alpha!}\partial^\alpha f(x)h^\alpha$ | 方向导数算子的幂；多重指标形式需 $C^j$ |
| $r_{n-1}(x;h)$ | $R_{n-1}(h)$、$R_n$ | 截到 $n-1$ 次后的余项；Peano 形式再提出 $n$ 次项 |
| TAF | MVT（中值定理） | *théorème des accroissements finis* |
| $]0,1[$ | $(0,1)$ | 法式开区间写法 |

### 5.2 原稿勘误表

| 编号与原图位置 | 原稿写法 | 修正后 | 数学依据或核验结果 |
|---|---|---|---|
| #1 P9，Déf-Notation 11.3.9 | $\dfrac{\partial f}{\partial x_j\partial x_i}(x)$ | $\dfrac{\partial^2f}{\partial x_j\partial x_i}(x)=\partial_j(\partial_if)(x)$ | 分子漏写阶数 $2$；本页递归约定清楚，右侧指标先作用 |
| #2 P10，Déf 11.3.12 续 → 11.3.13 | 从"在 $a$ 可微"直接写 $Df:E\to\mathcal L(E,F)$；沿用 Hausdorff 拓扑向量空间 $F$，却直接使用 $\Vert\cdot\Vert_{\mathrm{op}}$ | 写明 $Df$ 定义于可微点，递归求导要求 $Df$ 在 $a$ 的**邻域**内有定义；从 Déf 11.3.13 起**假设 $F$ 为赋范空间** | 在一点可微只给出 $Df(a)$；一般 Hausdorff 拓扑向量空间没有指定的目标范数；赋范即可，不要求完备 |
| #3 P10，Rappel 中间一行 | $\dfrac{\partial f}{\partial y}(a_1+tu_2,\ a_2+tu_2)\,u_2$ | $\dfrac{\partial f}{\partial y}(a_1+tu_1,\ a_2+tu_2)\,u_2$ | 两项必须在同一直线 $a+tu$ 上求值；代入 $t=0$ 后笔误消失，最终答案正确 |
| #4 P11，Hessian 矩阵 | $H_{12}=\dfrac{\partial^2f}{\partial y\partial x}$，$H_{21}=\dfrac{\partial^2f}{\partial x\partial y}$，又写 $D^2f[u,v]=u^TH_fv$ | 保留 $u^TH_fv$ 时取 $H_{12}=\partial_x\partial_yf=f_{xy}$、$H_{21}=\partial_y\partial_xf=f_{yx}$；若保留原矩阵，则写 $u^TH_f^{T}v$ | $H_{12}=D^2f[e_1,e_2]$ 是沿 $x$ 对 $Df[e_2]=\partial_yf$ 求导，与 P9 约定及 $dx\,dy[u,v]=u_1v_2$ 一致；差一次转置，对称时数值相同，例 $x^2y$ 不受影响 |
| #5 P11，Déf 11.3.13-bis | $D^kf=D(D^{k-1}f)(a)$ | $D^kf(a)=D(D^{k-1}f)(a)$ | 左端须为点 $a$ 处的 $k$ 线性映射 |
| #6 P12，Th 11.3.14 后的 Rq | *L'hypothèse est plus forte que Schwarz* | 删去不加限定的强弱比较，改为"两组假设互不蕴含，$C^2$ 是公共充分条件" | 对 P9 的单侧坐标版 Schwarz：$\lvert x\rvert^{3/2}$ 满足 P9 但 $D^2f(0,0)$ 不存在；$g(x+y)$，$g(s)=s^4\sin\frac1s$，满足 $D^2f(0,0)=0$ 但 $\partial_y\partial_xf$ 在原点不连续（§3.6、§4.1(b)） |
| #7 P12，Th 11.3.14 证明 | 直接对 $F$ 值差函数套中值**等式**；红字 $B(tv,u)+o(\Vert tv\Vert)$ | 先对实值函数证明，一般实赋范 $F$ 用 $\ell\in F^*$ 标量化；红字统一为 $o(\lvert t\rvert)$；补一般 $k$ 的相邻换位归纳 | P8 的反例 $(t^2,t^3)$ 排除向量值中值等式；$F^*$ 分离点（Hahn–Banach）；$o(\lvert t\rvert)$ 的理由是 $\Vert z_0\Vert,\Vert z_1\Vert=O(\lvert t\rvert)$，而不是余项可加 |
| #8 P13，Th 11.3.16 积分内（及 $\varphi''(t)$ 末行） | 求和指标与 $h_i\partial_i$ 字形不一致，初稿读作 $j=1$（同页 $\varphi''(t)$ 末行亦有同类 $i/j$ 笔迹混淆） | $\Big(\sum_{i=1}^mh_i\partial_i\Big)^nf(x+th)$ | 坐标指标 $i$ 须被绑定；$j$ 在前一项已用作 Taylor 阶数 |
| #9 **P14，Taylor 首式（转写批注）** | 转写初稿批注为"第一项漏写分数线 $1/$" | **撤销该批注**，保留 $\sum_{j=0}^n\frac1{j!}D^jf(x)[h,\dots,h]$ | 放大原图，第一处 $D^jf(x)$ 左侧可见上方短竖、分数线及下方 $j!$；同行第二式也有 $\frac1{j!}$；**原稿三式均正确** |

> [!note] 不属于本篇的勘误
> P14 底部 Déf 11.3.18（极值）的严格情形比较符号与裁切问题，归第 3 篇处理。

### 5.3 `[待确认]` 与上下文补全清单

- **[已确认] P9 的空间设定**：*espace vectoriel topologique séparé (Hausdorff)* 在原图中清晰可读，P10 页首确实给出了向量余项除以 $\Vert h\Vert$ 的极限。本讲义保留这一一般性（§3.4），并从 Déf 11.3.13 起**补充**赋范假设。
- **[上下文补全] P10 Rq ② 引用的"Prop 9.21 双线性形式"**：指前面章节（第 9 章）关于双线性映射与 $\mathcal L(E,\mathcal L(E,F))$ 同构的命题。原稿未附内容，本讲义在 §3.5 给出了等距同构的独立验证。
- **[上下文补全] P11 Hessian 的槽位**：仅靠 $x^2y$ 例子无法判断槽位顺序，因为混合偏导恰好相等。本讲义以 P9 的递归约定和 P11 对 $dx\,dy[u,v]$ 的明确定义为准。
- **[已补证] P12**：原稿黑字只写了 $k=2$ 的思路；一般赋范目标的标量化、一般 $k$ 的相邻换位归纳是讲义补证（§3.6）。
- **[已补证] P9 Schwarz、P12 Th 11.3.15**：原稿均为 *Dém. exo*，本讲义 §3.2、§3.7 给出完整证明。
- **[待确认] P13 手写 $i/j$**：两者的区别很细微，能确定的只是积分内的求和指标必须与 $h_i\partial_i$ 对齐（勘误 #8）。如果整项都用 $j$ 作哑指标，数学上也正确。
- **[讲义补充] Lagrange 余项的 $\theta$**：$\theta$ 随 $h$ 变化，这不影响 Peano 估计。$\theta\in\,]0,1[$（开区间）的论证见 §3.8。
- **[讲义补充] 多重指标形式 $(\ast\ast)$、$dx\otimes dy$ 与 $dx\wedge dy$ 的对照**：原稿未出现，用于对接其他教材。
- **[范围边界]** P14 下半页 Déf 11.3.18（极值）及其后内容 → 第 3 篇。

### 5.4 梯级自测闭环

> [!question] 题目（先独立作答，再看后面的提示与答案）
>
> **① 费曼复述题**
> 不写任何公式（或至多写三个），用自己的话向一位只学过一元微积分的同学解释：
> (a) 为什么二阶导数在多元情形是一个"吃两个方向的机器"，而不是一个数？
> (b) $D^2f(a)[u,v]$ 中 $u,v$ 各自扮演什么角色？什么定理保证它们可以互换？
> (c) 为什么知道 $d^2f(a;h)$（对所有 $h$）就等于知道了 $D^2f(a)$？什么情况下这种"解码"会失败？
>
> **② 独立应用题**
> 设 $f(x,y)=\ln(1+x+2y)$，在原点附近。
> (a) 写出 $D^2f(0)[u,v]$ 和 Hessian $H_f(0)$，并验证对称。
> (b) 写出带 Peano 余项的 2 阶 Taylor 展开，并在 $h=(0.1,\,0.05)$ 处数值验算误差。
> (c) 已知 $d^3f(0;h)=2(h_1+2h_2)^3$。用极化恒等式（或直接观察）求 $D^3f(0)[u,v,w]$，并用 $\partial_x\partial_x\partial_yf(0)$ 检验。
>
> **③ 边界排雷题**（判断对错，错的给出反例或纠正）
> (a) 若 $\partial_x\partial_yf(0,0)$ 和 $\partial_y\partial_xf(0,0)$ 都存在，则它们相等。
> (b) 若 $D^2f(a)$ 存在，则 $\partial_y\partial_xf$ 在 $a$ 处连续。
> (c) 若对 $(i,j)=(1,2)$ 满足 Schwarz 定理的三个条件，则 $D^2f(a)$ 存在。
> (d) 若双线性型 $B$ 满足 $B(h,h)=0$ 对一切 $h$ 成立，则 $B=0$。
> (e) 在 $G=\mathbb R^2\setminus\{0\}$ 上，$f\in C^\infty(G)$，则 Taylor 积分余项公式对 $x=(-1,0)$、$h=(2,0)$ 成立。
> (f) 本课中 $dx\,dy=-dy\,dx$。
> (g) 按本课槽位约定 $D^2f[u,v]=(D(Df)[u])[v]$（在动用对称性之前），张量展开中 $u_1v_2$ 项的来源系数是 $\partial_y(\partial_xf)$。
> (h) 若 $f\in C^2(G,\mathbb R)$（$G\subset\mathbb R^m$ 为开集），则对任意 $x\in G$，$D^2f(x)$ 存在且对称，且带 Peano 余项的二阶 Taylor 展开在 $x$ 处局部成立。

---

> [!tip]- ① 的提示与参考答案（点击展开）
> **提示**：抓住"坡度本身也是随位置变化的量"。
>
> **参考答案**：
> - (a) 一元时，"坡度"只有一个方向，二阶导数是"坡度的变化率"，一个数就够了。多元时，坡度和方向有关：同一点上，沿不同方向坡度不同，所以一阶导数本身就是"吃一个方向、吐出坡度"的线性机器。二阶导数要描述"某个方向的坡度，沿另一个方向移动时变化多快"，自然要吃两个方向。
> - (b) 第 2 槽 $v$ 选定"测哪个方向的坡度"，第 1 槽 $u$ 选定"沿哪个方向移动去观察坡度的变化"。Th 11.3.14（只要二阶 Fréchet 导数存在）保证两槽可以互换；在偏导数层面，Schwarz 定理（混合偏导连续）也能保证。
> - (c) $d^2f(a;h)=D^2f(a)[h,h]$ 是两个口投入同一个方向的结果。由于 $D^2f(a)$ 对称，用 $B(u,v)=\frac12(Q(u+v)-Q(u)-Q(v))$ 就能把"不同方向"的结果解出来。如果机器不对称（比如 $B(u,v)=u_1v_2-u_2v_1$），对角线看不到反对称部分，解码会失败；但真正的二阶 Fréchet 导数总是对称的。

> [!tip]- ② 的提示与参考答案（点击展开）
> **提示**：记 $\sigma(h)=h_1+2h_2$，沿直线有 $\varphi(t)=\ln(1+t\sigma)$。
>
> **参考答案**：
> - (a) 一元化：$\varphi(t)=\ln(1+t\sigma)=t\sigma-\frac{t^2\sigma^2}{2}+\frac{t^3\sigma^3}{3}-\cdots$，所以 $d^1f(0;h)=\sigma$，$d^2f(0;h)=-\sigma^2=-(h_1+2h_2)^2$，$d^3f(0;h)=2\sigma^3$。
>   极化：$D^2f(0)[u,v]=\frac12\big(-(\sigma(u)+\sigma(v))^2+\sigma(u)^2+\sigma(v)^2\big)=-(u_1+2u_2)(v_1+2v_2)$。
>   偏导验证：$f_{xx}=-\frac{1}{(1+x+2y)^2}$，$f_{xy}=f_{yx}=-\frac{2}{(1+x+2y)^2}$，$f_{yy}=-\frac{4}{(1+x+2y)^2}$，在 $0$ 处
>   $$
>   H_f(0)=-\begin{pmatrix}1&2\\2&4\end{pmatrix},
>   $$
>   对称；$u^TH_f(0)v=-(u_1v_1+2u_1v_2+2u_2v_1+4u_2v_2)=-(u_1+2u_2)(v_1+2v_2)$ ✓。（$\det H_f(0)=0$：$f$ 只依赖于 $x+2y$，沿 $(2,-1)$ 方向不弯曲。）
> - (b) $f(h)=(h_1+2h_2)-\frac12(h_1+2h_2)^2+o(\|h\|^2)$。在 $h=(0.1,0.05)$ 处 $\sigma=0.2$：真值 $\ln1.2=0.1823216$，近似 $0.2-0.02=0.18$，误差 $\approx2.32\times10^{-3}$，与下一项 $\sigma^3/3\approx2.67\times10^{-3}$ 同量级 ✓。
> - (c) $Q(h)=2\sigma(h)^3$ 是线性型 $\sigma$ 的立方，极化得 $D^3f(0)[u,v,w]=2\,\sigma(u)\sigma(v)\sigma(w)=2(u_1+2u_2)(v_1+2v_2)(w_1+2w_2)$（可用 Worked Example ② 的 8 项公式验证）。检验：$D^3f(0)[e_1,e_1,e_2]=2\cdot1\cdot1\cdot2=4$；按本课“右边先动手”约定直接计算：先得 $\partial_yf=\frac{2}{1+x+2y}$，再对 $x$ 连续求两次偏导得 $\partial_x\partial_y f=-\frac{2}{(1+x+2y)^2}$，$\partial_x\partial_x\partial_y f=\frac{4}{(1+x+2y)^3}$，在 $0$ 处为 $4$ ✓。（也可由 $f\in C^\infty$ 交换求导次序，从 $\partial_y(f_{xx})$ 得到同一结果。）

> [!tip]- ③ 的提示与参考答案（点击展开）
> **提示**：对照 §4.1 的四类反例（Peano、$|x|^{3/2}$ 与 $g(x+y)$、反对称型、割缝 / 挖孔域）以及 §4.3 的记号辨析。
>
> **参考答案**：
> - (a) **错**。Peano 反例 $xy\frac{x^2-y^2}{x^2+y^2}$：$\partial_y\partial_xf(0,0)=-1$，$\partial_x\partial_yf(0,0)=1$（§4.1(a)）。
> - (b) **错**。$f=g(x+y)$，$g(s)=s^4\sin\frac1s$：$D^2f(0)=0$ 存在，但 $\partial_y\partial_xf=g''(x+y)$ 在原点不连续（§4.1(b) 反例 2）。
> - (c) **错**。$f=|x|^{3/2}$：$\partial_y\partial_xf\equiv0$ 满足 Schwarz 的全部条件，但 $\partial_x\partial_xf(0,0)$ 不存在，$D^2f(0,0)$ 不存在（§4.1(b) 反例 1）。
> - (d) **错**。$B(u,v)=u_1v_2-u_2v_1$ 满足 $B(h,h)\equiv0$，但 $B\ne0$。正确说法：**若 $B$ 对称**且 $B(h,h)\equiv0$，则 $B=0$（极化恒等式）。
> - (e) **错**。例如 $f=\frac{1}{x^2+y^2}$：线段经过原点，$\varphi(t)=(1-2t)^{-2}$ 在 $t=\frac12$ 爆破，积分余项发散。Taylor 积分 / Lagrange 余项需要**这条线段** $\subset G$（§4.1(d)）。不过 Peano 形式（$h\to0$）仍然成立。
> - (f) **错**。本课 $dx\,dy=dx\otimes dy$ 是有序张量积：$dx\,dy[e_1,e_2]=1$，$dy\,dx[e_1,e_2]=0$，$-dy\,dx[e_1,e_2]=0\ne1$。反交换律 $dx\wedge dy=-dy\wedge dx$ 属于**楔积**（§4.3 ③）。
> - (g) **错**。$u_1v_2$ 的来源系数对应 $D^2f[e_1,e_2]=(D(Df)[e_1])[e_2]=\partial_x(\partial_yf)=f_{xy}$（本课记号，右边先求导）。原稿 P11 矩阵在 $H_{12}$ 位置写成了 $\partial_y\partial_xf$，在形式推导上差一次转置（注：一旦已知 $D^2f$ 存在，Th 11.3.14 立即保证 $\partial_x\partial_yf=\partial_y\partial_xf$，二者数值才相等；§3.5、勘误 #4）。
> - (h) **对**。由 Th 11.3.15，$f\in C^2(G,\mathbb R)$ 推出 $D^2f$ 在 $G$ 上存在且连续；由 Th 11.3.14，$D^2f(x)$ 对称；又因 $G$ 为开集，充分小的 $h$ 自动满足 $[x,x+h]\subset G$，由 Rq 11.3.17 得局部 Peano 二阶展开成立。

---

> [!summary] 一页纸总结
> 1. **高阶偏导**按"右边先动手"记号 $\partial_{ji}f=\partial_j\partial_if$；**Schwarz**（单侧版）要求一个混合偏导在邻域存在、在该点连续。
> 2. **递归 Fréchet 导数** $D^kf(a)=D(D^{k-1}f)(a)\in\mathcal L^k(E,F)$；从二阶起需要 $F$ 赋范；槽位约定为 $D^2f[u,v]=(D(Df)[u])[v]$，第 1 槽是外层求导方向。
> 3. **Hessian**：$H_{ij}=\partial_i\partial_jf$ 时 $D^2f[u,v]=u^TH_fv$（原稿矩阵差一次转置）。
> 4. **对称性 Th 11.3.14**：$D^kf(a)$ 存在 ⇒ 完全对称。证明用矩形二阶差分 $\Delta_t$、中值定理、$\ell\in F^*$ 标量化和相邻换位归纳。它与 Schwarz 的假设**互不蕴含**。
> 5. **Th 11.3.15**：在 $\mathbb R^m$ 上，$C^k\iff D^kf$ 连续，并有系数公式 $(\ast)$。
> 6. **Taylor**：沿直线一元化，$\varphi^{(k)}(0)=d^kf(x;h)=A_h^kf(x)$；积分 / Lagrange 余项需要线段 $\subset G$，Peano 余项是局部的。
> 7. **极化**：对称 $k$ 线性型可由对角线还原，$B=\frac{1}{k!}\sum_S(-1)^{k-|S|}Q(\sum_Sh_j)$；非对称型只能还原对称部分。
