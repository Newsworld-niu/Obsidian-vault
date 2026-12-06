---
categories:
  - "[[Problems]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
source: "MIT 6.006 Problem Set 6：Problem 6-2、6-4、6-5（出处为推断，待确认）"
topics:
  - "[[Shortest Paths]]"
  - "[[DAG Relaxation]]"
  - "[[Topological Sort]]"
  - "[[Bellman-Ford]]"
  - "[[Graph Duplication]]"
status: review
created: 2026-12-01
updated: 2026-12-01
error_types:
  - 建模不会
  - 概念理解偏差
  - 做复杂了
mastery: 2
last_reviewed:
---

# MIT 6.006 最短路建模｜DAG 构造与状态分层错题反思

> [!example] ✍️ 闭卷重做
> - **图 1 · Problem 6-2（Never Return）**：Honor Stone 内外有若干地标（境内共 $n$ 个），已知每个地标的 $(x,y)$ 坐标及境内/境外标记；每条双向小路有正整数长度，每个地标至多连 5 条小路，且从起点 **gorge** 可达所有地标。若从 $a$ 到 $b$ 满足 $a$ 到 gorge 的距离严格小于 $b$ 到 gorge 的距离，则称该步「永不返回」。设计 $O(n)$ 时间算法，求从 gorge 出发、仅走「永不返回」步到达任一境外地标的最短路径 → [[#1｜图 1 · Problem 6-2：Never Return]]
> - **图 2 · Problem 6-4（Tipsy Tannister）**：地图有 $n$ 座城镇和双向道路（每城至多连 7 条路），每条路标有可收的非负整数金币税，每座城标有去酒馆喝酒需花的正整数金币（不足可记欠条）。Lyrion 从 Prince’s Pier 离开酒馆时身无分文且无欠款，此后沿途每到第 3 座城就在该城酒馆喝酒，直到抵达 Summerrise。设计 $O(n^2)$ 时间算法，求遵守该喝酒规则抵达 Summerrise 时最多能剩多少金币（减去欠款）→ [[#2｜图 2 · Problem 6-4：Tipsy Tannister]]
> - **图 3 · Problem 6-5（Cloud Computing）**：云端有充足相同机器可任意并行。作业由代码列表 $C$（元素 $(f,t)$ 为文件名与正整数耗时微秒）和依赖列表 $D$（元素 $(f_1,f_2)$ 表示 $f_1$ 须在 $f_2$ 开始前完成；每个文件都出现在某条依赖中）给出。(a) 设计 $O(\lvert D\rvert)$ 时间算法判断作业能否完成；(b) 设计 $O(\lvert D\rvert)$ 时间算法求完成整个作业的最短耗时（或报告无法完成）；(c) 写出实现 (b) 的 Python 函数 `min_time(C, D)` → [[#3｜图 3 · Problem 6-5：Cloud Computing]]
> 
> 先别往下看，自己做一遍；做完更新 `last_reviewed`，做错就把 `mastery` 调低。

原题共三张图，下文“图 1”到“图 3”按顺序对应 Problem 6-2 Never Return、Problem 6-4 Tipsy Tannister、Problem 6-5 Cloud Computing。从题号、题材和“加权最短路”单元的内容看，题目像是 MIT 6.006（Spring 2020）的 Problem Set 6。原图没有标出处，见文末“待确认”。

配套讲义：[[MIT6006-01-Week06-DFS与带权DAG最短路]]（DFS、拓扑排序、DAG relaxation），[[MIT6006-02-Week07-Bellman-Ford与负权环]]（Bellman-Ford，以及把图按边数展开成分层 DAG，与图 2 的错误直接相关），[[MIT6006-03-Week08-Dijkstra与Johnson全源最短路]]（Dijkstra）。算法选型可对照 [[MIT6006-07-Week12-全课总复习与算法选型]]。上一次算法复盘见 [[MIT 6.006 Problem Set 4 反思]]。

正文按图的顺序编为第 1–3 节，练手题编号的第一位就是节号。文中的答案、反例和练手题都用 Python 和独立的暴力方法对拍过。

## 自我反思（原话）

```
1.图一:没能正确理解永不返回, 没想到借此构造DAG来实现O(n)算法
2.图二:一开始想到用Bellman的算法, 却只把一个点分层成0, 1, ... |V|, 导致结果其实不对, 也没想到答案那样把一个点分成3个状态
3.图三:没想到放置一个supercode, 虽然可以通过遍历D一次来得到无依赖的点, 但还是没有放一个supercode直观
```

## 先建立一个画面：算法是现成的，难在建图

三道题都不需要发明新算法。课上的四个单源最短路工具各有前提：

| 工具 | 前提 | 时间 |
|---|---|---|
| BFS | 无权（每条边算 1） | $O(\lvert V\rvert+\lvert E\rvert)$ |
| DAG relaxation | 图无环；边权可正可负 | $O(\lvert V\rvert+\lvert E\rvert)$ |
| Dijkstra | 边权 $\ge 0$ | $O(\lvert V\rvert\log\lvert V\rvert+\lvert E\rvert)$（Fibonacci 堆；二叉堆为 $O((\lvert V\rvert+\lvert E\rvert)\log\lvert V\rvert)$） |
| Bellman-Ford | 边权任意；能查出从源点可达的负环 | $O(\lvert V\rvert\cdot\lvert E\rvert)$ |

表中的两个术语：**松弛**是用边 $u\to v$ 尝试刷新 $v$ 的距离，若 $d(u)+w(u,v)<d(v)$ 就更新；**负环**是绕一圈总权小于 $0$ 的有向环，绕得越多路径越“短”，最短距离变成 $-\infty$。

真正要做的是**建图**，也就是回答三个问题：

1. **顶点是什么？** 不一定是题目里的地点。顶点要装下“继续往下走时必须记住的全部信息”，也就是**状态**。
2. **边是什么？** 边是一步合法的移动。题目里的规则（只能往外走、第几站喝酒、谁依赖谁）都要翻译成“哪些边存在”。
3. **权是什么？** 权是要最小化的量。最大化就取相反数；顶点上的代价可以挪到进入它的边上。

建好图以后，看它满足哪个工具的前提，再用题目给的时间上界核对。时间上界本身就是提示：本页三题建出的图都只有 $O(n)$ 或 $O(\lvert D\rvert)$ 条边。带权图又要求线性时间，课上只有 DAG relaxation 做得到；要求 $O(n^2)$，正好是 Bellman-Ford 在 $O(n)$ 个顶点、$O(n)$ 条边上的耗时。

---

## 图 1

![[mit6006-sp-modeling-page-01.png]]

### 1｜图 1 · Problem 6-2：Never Return

> [!question] 题目
> **Problem 6-2. Never Return**
>
> Bimsa is a young lioness whose evil uncle has just banished her from the land of Honor Stone, proclaiming: “Run away, Bimsa. Run away, and never return.” Bimsa has knowledge of all landmarks and trails in and around Honor Stone. For each landmark, she knows its $x$ and $y$ coordinates and whether it is inside or outside of Honor Stone. For each trail, she knows its positive integer length and the two landmarks it directly connects. Each landmark connects to at most five trails, each trail may be traversed in either direction, and every landmark can be reached along trails from the **gorge**, the landmark where Bimsa is now. Bimsa wants to leave Honor Stone quickly, while only traversing trails in a way that **never returns**: traversing a trail from landmark $a$ to landmark $b$ never returns if the distance² from $a$ to the gorge is strictly smaller than the distance from $b$ to the gorge. If there are $n$ landmarks in Honor Stone, describe an $O(n)$-time algorithm to determine a shortest route that never returns, from the gorge to any landmark outside of Honor Stone.

题意：地标是顶点，每个地标给出坐标 $(x,y)$，并标明在境内还是境外；trail 是长度为正整数的无向边，每个地标最多连 5 条 trail，所有地标都能从 gorge 沿 trail 走到。要从 gorge 出发，走到任意一个 Honor Stone 外的地标，求最短路线。限制是：每走一条 trail，终点到 gorge 的距离都必须严格大于起点到 gorge 的距离。$n$ 只数 Honor Stone 内部的地标。注意 “distance²” 右上角的 2 是脚注编号，不是平方。脚注 2 的内容没有截入，下文按坐标算出的欧氏（直线）距离理解。

#### 我犯的错

原话：“没能正确理解永不返回，没想到借此构造 DAG 来实现 $O(n)$ 算法。”

**卡点一：容易把“永不返回”读成全程规则。** 按故事读，很容易理解成“离开以后别再回到 Honor Stone”，或者“路线别经过同一个地标两次”。这样理解，算法就得记住整条路线的历史，自然想不到线性算法。其实题目在冒号后面给了定义，它是**一条一条 trail 单独检查的局部规则**：走 $a\to b$ 时，只比较 $a$ 和 $b$ 到 gorge 的直线距离，跟之前走过哪里无关。

也可以反过来检验自己的读法。如果“never return”只是“不重复经过同一个地标”，那么边长为正时，最短路线本来就不会重复经过地标，这个条件就成了废话。出题人不会专门写一条废话，所以这种读法多半不对。

**卡点二：没看出局部规则会给每条边定方向。** 记 $\varphi(v)=(x_v-x_g)^2+(y_v-y_g)^2$，即地标 $v$ 到 gorge $g$ 的距离的平方。距离不是负数，所以比较距离和比较距离的平方结果相同，不用开根号，也就没有浮点误差。对每条 trail $\{a,b\}$：

- $\varphi(a)<\varphi(b)$：只能走 $a\to b$；
- $\varphi(a)>\varphi(b)$：只能走 $b\to a$；
- $\varphi(a)=\varphi(b)$：两个方向都不能走，直接删掉。

于是无向图变成了有向图。沿任何一条有向边，$\varphi$ 都严格变大，所以不可能走回出发点，图中没有有向环，是 DAG。凡是“每走一步，某个只看顶点的量都严格变大”的规则，都会给出 DAG。

**卡点三：没把 $O(n)$ 当作提示。** 边长是任意正整数，BFS 只数边数，不能用；Dijkstra 要 $O(n\log n)$；Bellman-Ford 要 $O(n^2)$。带权又要线性，只剩 DAG relaxation，而它要求图无环。顺着这个提示回头找“这张图为什么无环”，答案就是“永不返回”。另外，“每个地标最多 5 条 trail”保证边数是 $O(n)$；“$n$ 只数境内地标”提醒我们不能把境外的整个世界都搜一遍。

#### 正确的思路和解法

思路：先把规则翻译成边的方向，得到 DAG；再说明境外地标只能当终点，把图的规模压到 $O(n)$；最后跑 DAG relaxation。

**第 1 步：建图 $G'$。**

- 顶点：全部境内地标（$n$ 个，含 gorge），以及与它们直接相连的境外地标。每个境内地标最多 5 条 trail，所以境外顶点不超过 $5n$ 个，总顶点数不超过 $6n$。
- 边：对每个**境内**地标 $u$ 的每条 trail $\{u,v\}$，若 $\varphi(u)<\varphi(v)$，就加有向边 $u\to v$，权为 trail 长度。每次比较 $O(1)$。
- 境外地标不加出边，只当终点。理由：假设最短路线先到了境外地标 $o$，又继续走到另一个境外地标 $o'$。那么停在 $o$ 的前半段也是一条合法路线，而且边长为正，它严格更短，矛盾。所以最短路线第一次出界就结束。
- 边数：每条边的起点都在境内，每个境内地标最多贡献 5 条，所以 $\lvert E'\rvert\le 5n$。
- 实现时不必先列出全部地标：从 gorge 出发，只沿合法方向展开**能走到的**境内地标的 trail，碰到境外地标就停在那里。

**第 2 步：$G'$ 是 DAG。** 假设有有向环 $v_0\to v_1\to\cdots\to v_k=v_0$。沿环 $\varphi$ 严格递增，得到 $\varphi(v_0)<\varphi(v_0)$，矛盾。

**第 3 步：拓扑排序 + 松弛。** 从 gorge 做一次 DFS，按完成时间倒序（逆后序）排列，得到拓扑序。所谓逆后序：一个顶点的出边全部探完、准备回退时把它记下，最后把整张列表倒过来。从 gorge 走不到的顶点不用管，它们的距离一直是 $\infty$，不影响结果。令 $d(g)=0$，其余为 $\infty$。按拓扑序取出每个 $u$，对每条出边 $u\to v$ 松弛：若 $d(u)+w(u,v)<d(v)$，就更新 $d(v)$，并记父指针 $\mathrm{parent}(v)=u$。

**第 4 步：取答案。** 在所有境外顶点中取 $d$ 最小的那个，沿父指针回溯得到路线。如果没有任何境外顶点可达，就报告不存在永不返回的出界路线。

**正确性**：“第一次出界就结束”的合法路线，与 $G'$ 中从 $g$ 到境外顶点的有向路径一一对应；前面已说明最短路线一定是这种路线。DAG relaxation 在 DAG 上对任意边权都能求出正确的单源最短距离。

**时间**：建图 $O(n)$，DFS 和松弛 $O(\lvert V'\rvert+\lvert E'\rvert)=O(n)$，回溯 $O(n)$，总计 $O(n)$。这里假设能直接读出每个地标连着哪些 trail（邻接表）。

下面是一个小例子，数字是 trail 长度，$\varphi$ 是到 gorge 距离的平方：

![[mit6006-never-return-dag.svg]]

按拓扑序 $g,A,D,B,C,Y,X$ 依次松弛：$d(A)=1$，$d(D)=2$，$d(B)=1+4=5$，$d(C)=\min(1+2,\,5+1)=3$，$d(Y)=5+3=8$，$d(X)=3+6=9$。答案是 $8$，路线 $g\to A\to B\to Y$。不加规则时最短的是 $g\to D\to B\to Y$，长 $6$；但 $D$ 与 $B$ 到 gorge 一样远，$D\to B$ 这一步不合法。

> [!tip] 方法二（交叉验证）：在定好方向的图上跑 Dijkstra
> 边长都是正数，所以第 1 步建好的有向图上也可以跑 Dijkstra，答案相同。它要 $O(n\log n)$，达不到题目的要求，只适合用来对拍。我用 2000 组随机小图对比了 DAG relaxation 和 Dijkstra，结果全部一致。
>
> 还有一个“差一点”的做法：按 $\varphi$ 从小到大排序，排好的顺序天然就是拓扑序（每条有向边 $u\to v$ 都满足 $\varphi(u)<\varphi(v)$，排好后所有边都从左指向右）。这完全正确，但比较排序要 $O(n\log n)$。用 DFS 求拓扑序只要 $O(n)$，这正是题目要求线性时间的用意。

#### 以后如何避免

1. 读到加粗或加引号的新名词，先找题目给的定义，逐字翻译成数学条件，再判断它是**全程规则**还是**逐边规则**。
2. 逐边规则就去给边定方向，或者删边。问一句：每走一步，有没有一个只看顶点的量严格变大（或严格变小）？有，图就是 DAG。
3. 盯住“严格”。相等的情况要单独处理，本题等距的 trail 两个方向都不能走。
4. 把时间上界当提示：带权图要线性时间，就去找 DAG；再看度数上界，确认边数是 $O(n)$。
5. 题目只数一部分顶点（本题只数境内）时，确认算法不会碰到范围外的大片图：范围外的点只当终点。

#### 练手题

1.1 设 gorge $g=(0,0)$。境内地标 $P(0,1)$、$Q(1,1)$、$R(-1,1)$、$T(2,0)$、$U(0,-2)$；境外地标 $X(3,0)$、$Y(-2,2)$、$Z(0,-3)$。trail 及长度：$g$–$P$ 2，$g$–$U$ 9，$g$–$T$ 7，$P$–$R$ 1，$R$–$Q$ 1，$P$–$Q$ 5，$Q$–$T$ 2，$T$–$X$ 1，$R$–$Y$ 8，$U$–$Z$ 1，$T$–$U$ 1。求最短的永不返回出界路线，并与不加规则时的最短出界路线比较。

1.2 山地地图上，每个路口 $v$ 有互不相同的海拔 $h(v)$，每条路长度为正。求从 $s$ 到 $t$ 的最短路线，要求先严格上坡、再严格下坡（任何一段都可以为空），时间 $O(\lvert V\rvert+\lvert E\rvert)$。

1.3 如果把本题的规则改成“$a$ 到 gorge 的距离**不大于** $b$ 到 gorge 的距离”（$\le$），第 1 步建出的图还是 DAG 吗？该用什么算法，要多少时间？

> [!success]- 提示与答案
> **1.1** 距离平方：$P$ 1，$Q$ 2，$R$ 2，$T$ 4，$U$ 4，$X$ 9，$Y$ 8，$Z$ 9。$R$–$Q$（都是 2）和 $T$–$U$（都是 4）是等距 trail，删掉。其余定向后松弛：$d(P)=2$，$d(R)=3$，$d(Q)=2+5=7$，$d(T)=\min(7,\,7+2)=7$，$d(U)=9$，$d(X)=8$，$d(Z)=10$，$d(Y)=11$。答案是 **8**，路线 $g\to T\to X$。不加规则时最短的是 $g\to P\to R\to Q\to T\to X$，长 $2+1+1+2+1=7$，但其中 $R\to Q$ 是等距的一步，不合法。
>
> **1.2** 把每个路口拆成两个状态：$(v,\uparrow)$ 表示还在上坡段，$(v,\downarrow)$ 表示已经开始下坡。对每条路，设低的一端为 $a$、高的一端为 $b$，**同时**加入两条边：上坡边 $(a,\uparrow)\to(b,\uparrow)$ 和下坡边 $(b,\downarrow)\to(a,\downarrow)$，权都是这条路的长度。再对每个 $v$ 连一条权为 $0$ 的“转身”边 $(v,\uparrow)\to(v,\downarrow)$。上坡层里海拔严格增，下坡层里严格减，而且只能从上坡层进入下坡层，所以整张图是 DAG。（上坡层按海拔从低到高、下坡层按从高到低排列，就是一个拓扑序；这只用来说明无环，实际求拓扑序仍用 DFS，不必排序。）从 $(s,\uparrow)$ 跑 DAG relaxation，答案是 $d(t,\downarrow)$（下坡段为空时，在 $t$ 走一次 0 权转身边即可，所以只看 $d(t,\downarrow)$）。顶点 $2\lvert V\rvert$ 个，边 $O(\lvert V\rvert+\lvert E\rvert)$ 条，总时间线性。这题把本节的“单调 ⇒ DAG”和第 2 节的“拆状态”合在了一起。（已用 1500 组随机小图与暴力枚举对拍。）
>
> **1.3** 不再保证是 DAG。只要有两个到 gorge 等距、又有 trail 相连的地标，就可以来回走，形成环 $a\to b\to a$。边长仍是正数，所以改用 Dijkstra，边数仍是 $O(n)$，耗时 $O(n\log n)$。可见题目里的 “strictly” 正是线性算法的来源。

---

## 图 2

![[mit6006-sp-modeling-page-02.png]]

### 2｜图 2 · Problem 6-4：Tipsy Tannister

> [!question] 题目
> **Problem 6-4. Tipsy Tannister**
>
> Lyrion Tannister is a greedy, drunken nobleman residing in Prince’s Pier, the capital of Easteros, who wants to travel to the northern town of Summerrise. Lyrion has a map depicting all towns and roads in Easteros, where each road allows direct travel between a pair of towns, and each town is connected to at most seven roads. Each road is marked with the non-negative number of gold pieces he will be able to collect in taxes by traveling along that road in either direction (this number may be zero). Every town has a tavern, and Lyrion has marked each town with the positive number of gold pieces he would spend if he were to drink there. If Lyrion ever runs out of money on his trip, he will just leave a debt marker³ indicating the number of gold pieces he owes. After leaving the tavern in Prince’s Pier with no gold and zero debt, Lyrion’s policy will be to drink at the tavern of every third town he visits along his route until reaching Summerrise. Given Lyrion’s map depicting the $n$ towns in Easteros, describe an $O(n^2)$-time algorithm to compute the maximum amount of gold he can have (minus debts incurred) upon arriving in Summerrise, traveling from Prince’s Pier along a route that follows his drinking policy.

题意：城镇是顶点，道路是无向边，每个城镇最多连 7 条路。走一条路收一次税（非负），在城镇喝酒要花钱（正数）。可以欠债，所以金币可以是负数，不需要额外限制。（如果不许欠债，能不能继续往下走就取决于当前余额，余额也得放进状态，就不止 $3n$ 个状态了。）从 Prince's Pier 出发，之后每到达第 3、6、9……个城镇就喝一次。求到达 Summerrise 时金币（扣掉欠债）的最大值，时间 $O(n^2)$。

题面有几处没说死，本文采用以下约定（见文末“待确认”）：

- Prince's Pier 记为第 0 站。题面说他已经离开那里的酒馆，身上 0 金币、0 欠债，所以那里的酒钱不算。
- 路线可以重复经过同一个城镇，每次到达都计数；每走一次路都收税。
- 第一次到达 Summerrise 时旅程结束，不在 Summerrise 喝酒（题面说 “until reaching Summerrise”“upon arriving”）。

#### 我犯的错

原话：“一开始想到用 Bellman 的算法，却只把一个点分层成 0, 1, ... |V|，导致结果其实不对，也没想到答案那样把一个点分成 3 个状态。”

**想到 Bellman-Ford 是对的。** 收税是收益，喝酒是花费。把金币取相反数当作“代价”以后，边权有正有负，还可能出现负环（见下文），Dijkstra 和 DAG relaxation 都不适用。而 Bellman-Ford 在 $O(n)$ 个顶点、$O(n)$ 条边上正好是 $O(n^2)$。

**错在把两种“分层”混为一谈。** 讲义 [[MIT6006-02-Week07-Bellman-Ford与负权环]] 把 Bellman-Ford 解释成“把每个顶点复制 $\lvert V\rvert+1$ 份，第 $k$ 层表示用了 $k$ 条边”。这里的层号是**算法内部**的计数器，它的正确性依赖一个前提：

> 每条边的代价只取决于这条边本身，跟之前走了多少步无关。

在这个前提下，没有负环时，最短路线可以不重复经过任何顶点（删掉中间的环不会变差），所以至多用 $\lvert V\rvert-1$ 条边：展开到第 $\lvert V\rvert-1$ 层就能求出距离，第 $\lvert V\rvert$ 层用来查负环。

本题的代价**跟步数有关**。同一条路 $u\to v$，如果这是第 3 步，就要在 $v$ 喝酒；如果是第 4 步，就不用。前提不成立，“删掉中间的环不会变差”也就不成立：删掉一个长度不是 3 的倍数的环，后面每一站在“第几站”上的位置都会变，原本不用喝酒的地方可能就要喝了。于是出现三种错误：

1. **只展开 $0,\dots,\lvert V\rvert$ 层，不够深。** 最优路线可能要故意绕一圈来调整喝酒的时机，用的边数超过 $\lvert V\rvert$。
2. **照搬讲义里权为 0 的“原地停留”边**（它把“恰好 $k$ 条边”放宽成“至多 $k$ 条边”）。停留会让层号加 1，却没有真的到达一个城镇，喝酒的时机就被偷偷错开，可以白白躲掉喝酒。
3. **查负环也会漏。** 一个“越绕越赚”的循环，可能要走 6 步以上才回到同一状态，只看第 $\lvert V\rvert$ 层还在不在变小是看不到的。例如链 $P$–$A$–$S$，$P$–$A$ 的税为 $2$，$A$–$S$ 的税为 $0$，酒钱 $P$ 为 $1$、$A$ 为 $10$：在 $P$、$A$ 之间来回 6 步，收税 $12$，只付酒钱 $10+1=11$，每圈净赚 $1$，答案无上界；可是 $\lvert V\rvert=3$，展开 3 层根本碰不到这个 6 步的循环。（已用代码验证。）

下面这个反例把两种错误都暴露出来（已用代码验证）：

> [!example] 反例：链 $P$–$a$–$b$–$c$–$S$，共 5 个城镇
> 四条路的税都是 $0$；酒钱 $P$、$a$、$b$ 各 $1$，$c$ 为 $100$。
>
> - 直走 $P\to a\to b\to c\to S$：第 3 站是 $c$，付 $100$，金币 $-100$。
> - 先绕回 $P$：$P\to a\to P\to a\to b\to c\to S$。第 3 站变成 $a$，只付 $1$；第 6 站是 $S$，不喝。金币 $-1$，这是最优解，但它用了 **6 条边，多于 $\lvert V\rvert=5$**。
> - 只展开 $0..5$ 层、不加停留边：在链上每折返一次，就多走一去一回 2 条边，所以从 $P$ 到 $S$ 的路线边数只能是 $4,6,8,\dots$。至多 5 条边只能直走，输出 $-100$，偏低。
> - 展开 $0..5$ 层并加停留边：在 $b$ 停一步，$c$ 落到第 4 层，$S$ 落到第 5 层，一次都不用喝，输出 $0$，偏高，而且对应的路线根本不合法。

**真正缺的是“状态”这一步。** 以后还要付多少钱，只取决于两件事：现在在哪个城镇，以及离下一次喝酒还差几站。后者只有 3 种可能，所以只要记住 $i=(\text{已到达的城镇数})\bmod 3$（下文称为**相位**），不用记具体走了多少步。把 $(v,i)$ 当作顶点后，代价又只取决于边本身了，Bellman-Ford 的前提重新成立。

两种分层的区别可以这样记：

- **状态分层**（$i\in\{0,1,2\}$）是**建图**的一部分。层与层之间循环 $0\to1\to2\to0$，图里一般仍然有环。
- **步数分层**（$k=0,1,2,\dots$）是 Bellman-Ford **内部**的证明工具。层号只增不减，展开后是 DAG。层数要按**状态图**的顶点数 $3n$ 算，而不是按城镇数 $n$ 算。

你原来的想法离正确答案只差一步：在状态图 $(v,i)$ 上再按步数展开 $3n$ 层，就是 Bellman-Ford 在状态图上实际做的事。

#### 正确的思路和解法

思路：先把喝酒规则需要的记忆放进顶点，得到一张代价只看边的图；把“最大化金币”取相反数，变成“最小化代价”；这张图有环、有负权、可能有负环，所以用 Bellman-Ford。

**建图 $G'$。** 设 $p$ 为 Prince's Pier，$s$ 为 Summerrise，$c(v)>0$ 为在 $v$ 喝酒的花费，$g(u,v)\ge 0$ 为路 $\{u,v\}$ 的税。

- 顶点：$(v,i)$，其中 $v$ 为城镇，$i\in\{0,1,2\}$ 表示到达 $v$ 时已到达的城镇数模 3。共 $3n$ 个。
- 边：对每条路 $\{u,v\}$ 的两个方向、每个 $i$，令 $j=(i+1)\bmod 3$，连 $(u,i)\to(v,j)$，权 $w$ 见下式。进入第 0 层，就是到达了第 3、6、9……站，要喝酒；在 $s$ 不喝。

$$
w=-g(u,v)+\begin{cases}c(v), & j=0\ \text{且}\ v\neq s,\\[2pt] 0, & \text{其他情况.}\end{cases}
$$

- $s$ 的三个副本不加出边：到达即结束。
- 规模：每个城镇最多 7 条路，所以路不超过 $7n/2$ 条；每条路 2 个方向、3 个相位，$\lvert E'\rvert\le 21n$。

**对应关系。** 每条合法路线都恰好对应 $G'$ 中一条从 $(p,0)$ 走到某个 $(s,i)$ 的路径（允许重复经过同一状态，严格说是“游走”），路径权等于“付掉的酒钱 − 收到的税”，也就是到达时金币的相反数。

**跑 Bellman-Ford。** 从 $(p,0)$ 出发，做 $\lvert V'\rvert-1=3n-1$ 轮松弛，再做第 $3n$ 轮检查。第 $3n$ 轮仍能变小的顶点受到负环影响；从这些顶点出发沿边搜索，能到达的顶点都记为 $-\infty$。这一步不能省：只看 $(s,i)$ 自己在第 $3n$ 轮有没有变小，可能漏掉还没传到 $(s,i)$ 的负环影响；反过来，负环若走不到 Summerrise，也不能报无界。

**取答案。**

- 若某个 $(s,i)$ 被记为 $-\infty$：存在一个负环（绕一圈收的税比喝的酒多），绕着它可以无限攒钱，绕完还能到 Summerrise，所以答案无上界。
- 否则答案是 $-\min_{i}\delta\big((p,0),(s,i)\big)$，其中 $\delta(x,y)$ 是从 $x$ 到 $y$ 的最短路径权，也就是 Bellman-Ford 算出的距离。三个都是 $\infty$ 时，到不了 Summerrise。

**负环真的会出现。** 例如 $P$–$A$ 的税为 $100$，两地酒钱都是 $1$。在 $P$、$A$ 之间来回走 6 步，就回到同一个状态，收税 $600$，只喝 2 次酒。在状态图里，这是一个权为 $-598$ 的环。所以必须用能处理负环的 Bellman-Ford。

**时间**：$O(\lvert V'\rvert\cdot\lvert E'\rvert)=O(3n\cdot 21n)=O(n^2)$。

**为什么别的工具不行**：边权有负数，Dijkstra 不适用；相位 $0\to1\to2\to0$ 循环，状态图一般有环，DAG relaxation 不适用。

![[mit6006-tipsy-phase-states.svg]]

> [!tip] 方法二（交叉验证）：直接按步数做 DP
> 设 $\mathrm{best}_k(v)$ 为恰好走 $k$ 条路后停在 $v$ 时最多有多少金币（中途不经过 Summerrise），第 $k$ 步到达的城镇在 $k\equiv 0\pmod 3$ 且不是 Summerrise 时扣酒钱。这其实就是在状态图上按步数逐层展开，因为状态 $(v,k\bmod 3)$ 由 $k$ 决定。答案有限时，一定存在一条至多 $3n-1$ 条边的最优路线，所以对 $k\le 3n-1$ 取 $\mathrm{best}_k(s)$ 的最大值即可。
>
> 判断无界时，不能只看终点的值是否继续变大：“恰好 $k$ 步”的值本身就不单调，进入一个有利的循环之前也可能要先付一大笔酒钱。严格的判据和 Bellman-Ford 一样：对**每个状态**比较“至多 $3n-1$ 步”和“至多 $3n$ 步”的最优值，存在严格变好、而且还能走到 Summerrise 的状态，答案才无上界。
>
> 我用 1500 组随机小图对拍了“状态图 + Bellman-Ford”和这个 DP，有限答案全部一致。对拍时无界用的是一个经验判据（走 $60n$ 步比 $12n$ 步更好），它在这些小权值例子上和 Bellman-Ford 的结论也全部一致，但它本身不是证明。

#### 以后如何避免

1. 代价或规则里出现“第几个”“每隔几步”“奇偶”“最多 $k$ 次”时，先问：**以后要付多少，取决于哪些过去的信息？** 把这些信息压到最少，放进顶点。
2. 压缩时分清“模 $m$”和“上限 $K$”。只关心余数，就记 $i\bmod m$（$m$ 份，状态图一般有环）；关心“不超过 $K$ 次”，就记计数 $0..K$（$K+1$ 份，计数只增，往往是 DAG）。
3. 用 Bellman-Ford 时，$\lvert V\rvert$ 指的是**你建出来的图**的顶点数。状态图有 $3n$ 个顶点，就要 $3n-1$ 轮。
4. 讲义里证明 Bellman-Ford 用的分层图，不要当成通用的建模手段，尤其不要随手加“原地停留”边：停留会让步数加 1，却没有真的走一步。
5. 最大化问题取相反数以后，问一句：有没有负环？有的话，答案可能无上界，要单独报告。
6. 拿小反例检查自己的算法：造一个“绕一圈调整时机更划算”的例子，看算法能不能找到它。

#### 练手题

2.1 三个城镇 $P$、$A$、$S$ 连成一条链：路 $P$–$A$ 的税为 $2$，路 $A$–$S$ 的税为 $0$。酒钱 $P$ 为 $9$，$A$ 为 $3$，$S$ 为 $4$。规则同本题（$P$ 为第 0 站，到 $S$ 不喝）。(a) 最多能带多少金币到 $S$？走哪条路线？(b) 若把 $P$–$A$ 的税改成 $3$，答案如何变化？

2.2 把规则改成“每到达第 $k$ 个城镇喝一次”（$k$ 是输入的正整数）。状态图有多少个顶点和边？Bellman-Ford 要多少时间？如果没有过路税、只想让花掉的酒钱最少，可以换成什么算法？

2.3 有向航班：$0\to1$ 票价 100，$1\to2$ 100，$2\to3$ 100，$0\to3$ 500，$0\to2$ 250。求从 0 到 3、**最多中转 1 次**的最低票价。这里按“已乘航班数”分层是对的，为什么？它和本题的分层有什么不同？

> [!success]- 提示与答案
> **2.1** (a) 路线只能在 $P$、$A$ 之间来回，最后从 $A$ 走到 $S$。每折返一次多走一去一回 2 条边，所以总边数 $k$ 是偶数。走 $k$ 条路时收税 $2(k-1)$；在第 3、6、9……站（不含终点 $S$）喝酒，奇数站是 $A$（3 金币），偶数站是 $P$（9 金币）。逐个算：
>
> | 边数 $k$ | 2 | 4 | 6 | 8 | 10 | 12 |
> |---|---|---|---|---|---|---|
> | 金币 | 2 | 3 | **7** | 2 | 3 | **7** |
>
> 最大值为 **7**，路线 $P\to A\to P\to A\to P\to A\to S$：收税 $10$，只在第 3 站 $A$ 喝一次（$-3$），第 6 站是 $S$，不喝。之后每多绕 6 步，多收 $12$ 税，也多付 $A+P=12$ 酒钱，净赚 $0$，所以答案有限。在状态图里这是一个权为 $0$ 的环，不是负环。
>
> (b) 税改成 $3$ 后，每绕 6 步收税 $18$，酒钱仍是 $12$，净赚 $6$。状态图中出现负环，而且绕完还能去 $S$，答案**无上界**，Bellman-Ford 会把 $(S,\cdot)$ 记为 $-\infty$。（两问均已用代码验证。）
>
> **2.2** 顶点 $kn$ 个；每条路 2 个方向、$k$ 个相位，边不超过 $\tfrac{7n}{2}\cdot 2\cdot k=7kn$ 条。Bellman-Ford 耗时 $O(kn\cdot 7kn)=O(k^2n^2)$。没有过路税时，所有边权都是 $c(v)$ 或 $0$，全部非负，可以在状态图上跑 Dijkstra，耗时 $O(kn\log(kn))$。
>
> **2.3** 状态 $(v,j)$ 中 $j$ 为已乘航班数，最多中转 1 次即 $j\le 2$。$j$ 只增不减，状态图是 DAG，按 $j$ 逐层松弛即可（每一层只读上一层的结果），最后取 $d(3,1)$ 与 $d(3,2)$ 中较小的一个（直飞落在 $j=1$，中转一次落在 $j=2$）。答案 **350**（$0\to2\to3$）；$0\to1\to2\to3$ 只要 $300$，但中转了 2 次，不合法；直飞要 $500$。两种分层的区别：这里的限制是“次数不超过 $K$”，必须记住确切的次数，而次数只增不减，状态图无环；本题只关心次数模 3，状态循环，状态图有环。（对应 LeetCode 787 Cheapest Flights Within K Stops。）

---

## 图 3

![[mit6006-sp-modeling-page-03.png]]

### 3｜图 3 · Problem 6-5：Cloud Computing

> [!question] 题目
> **Problem 6-5. Cloud Computing**
>
> Azrosoft Micure is a cloud computing company where users can upload **computing jobs** to be executed remotely. The company has a large number of identical cloud computers available to run code, many more than the number of pieces of code in any single job. Any piece of code may be run on any available computer at any time. Each computing job consists of a code list and a dependency list.
>
> A **code list** $C$ is an array of code pairs $(f,t)\in C$, where string $f$ is the file name of a piece of code, and $t$ is the positive integer number of microseconds needed for that code to complete when assigned to a cloud computer. Assume file names are short and can be read in $O(1)$ time.
>
> A **dependency list** $D$ is an array of dependency pairs $(f_1,f_2)\in D$, where $f_1$ and $f_2$ are distinct file names that appear in $C$. A dependency pair $(f_1,f_2)$ indicates that the piece of code named $f_1$ must be completed before the piece of code named $f_2$ can begin. Assume that every file name exists in some dependency pair.
>
> (a) A job $(C,D)$ can be **completed** if every piece of code in $C$ can be completed while respecting the dependencies in $D$. Given job $(C,D)$, describe an $O(\lvert D\rvert)$-time algorithm to decide whether the job can be completed.
>
> (b) Azrosoft Micure wants to know how fast they can complete a given job. Given a job $(C,D)$, describe an $O(\lvert D\rvert)$-time algorithm to determine the minimum number of microseconds that would be needed to complete the job (or return that the job cannot be completed).
>
> (c) Write a Python function `min_time(C, D)` that implements your algorithm from (b).

题意：每段代码是一个顶点，带运行时间 $t$；依赖 $(f_1,f_2)$ 是有向边 $f_1\to f_2$。计算机无限多，互不依赖的代码可以同时跑。(a) 判断能否全部完成；(b) 求最少总时间；(c) 写出 `min_time(C, D)`。

#### 我犯的错

- (a) 未出错，供参考。
- (b) 原话：“没想到放置一个 supercode，虽然可以通过遍历 D 一次来得到无依赖的点，但还是没有放一个 supercode 直观。”
- (c) 未提及，供参考。

**先说清楚：你的思路是对的。** 扫一遍 $D$ 就能找出所有没有依赖（入度为 0）的代码，让它们从时刻 0 开始，再按拓扑序往后推，复杂度也是 $O(\lvert D\rvert)$。后半段可以用 DFS 求拓扑序，也可以用 Kahn 算法（反复取出入度为 0 的代码，并把它的后继的入度减 1）。下文“方法二”给出 Kahn 的写法，答案与 supercode 做法完全一致。

**差距在建模习惯，不在对错。** 题目要的是“多个起点 + 时间在顶点上 + 求最长”，课上的黑盒是“一个起点 + 权在边上 + 求最短”。supercode 一次消掉了三处不匹配：

1. **多源 → 单源**：加一段耗时 $0$ 的 supercode $s$，连向每一段代码，$s$ 就是唯一的起点。
2. **点权 → 边权**：把 $t(v)$ 放到进入 $v$ 的每条边上，包括 $s\to v$。这样起点代码自己的耗时也被算了进去，不需要单独初始化。
3. **最长 → 最短**：边权取 $-t(v)$。图无环，负权对 DAG relaxation 没有影响。

改完图以后，直接调用 DAG relaxation，答案就是 $-\min_v d(v)$（$v$ 取遍所有顶点）。正确性由黑盒保证，不必为一个新算法重新写证明。手工初始化时容易漏掉的细节（起点代码各自的耗时、它们都从时刻 0 开始），在改图的写法里都由 $s$ 的出边自动处理。最后的“取遍所有顶点求最小”仍要自己做；如果连这一步也想交给图，可以再加一个超级汇点，让每段代码连向它、权为 $0$。这种“改图以套用现成算法”的习惯叫**归约**，第 1、2 节其实也在用：第 1 节靠删边、定向得到 DAG，第 2 节靠拆状态让代价重新只看边。

**一个容易踩的坑**：如果 $s$ 只连向入度为 0 的代码，又只从 $s$ 开始 DFS，那么一个没有入口的环就不会被访问到。例如 $D$ 中有 $(a,b)$ 和 $(b,a)$，而 $a$、$b$ 没有别的前驱，判环就漏了。解决办法是让 $s$ 连向**每一段**代码，或者对全图做一次完整的 DFS。多出的边 $s\to v$ 不会让有依赖的代码“抢跑”：它的权是 $-t(v)$，而经过任一前驱 $u$ 的路径权是 $d(u)-t(v)\le -t(u)-t(v)<-t(v)$，取最小值时直连边永远比不过。

#### 正确的思路和解法

**(a) 能完成 ⇔ 依赖图无环。**

- 建图：每个文件名一个顶点（用字典把文件名映射到顶点），每个依赖对 $(f_1,f_2)$ 一条有向边 $f_1\to f_2$。
- 有环则不能完成：设有环 $f_1\to f_2\to\cdots\to f_k\to f_1$，环上每段代码都要等前一段完成，谁都没法第一个开始。
- 无环则能完成：存在拓扑序。按拓扑序逐个运行（哪怕一次只跑一段），每段开始时它的前驱都已完成。
- 算法：对全图做 DFS，遇到仍在递归栈上的顶点（回边）就说明有环；或者用 Kahn 算法，最后处理的顶点数少于 $\lvert C\rvert$ 就说明有环。
- 时间：题目保证每个文件名都出现在某个依赖对里，所以 $\lvert C\rvert\le 2\lvert D\rvert$。顶点 $\lvert C\rvert$ 个，边 $\lvert D\rvert$ 条，总时间 $O(\lvert C\rvert+\lvert D\rvert)=O(\lvert D\rvert)$。题目专门假设文件名很短、能在 $O(1)$ 时间读入，所以用文件名做字典的键，每次操作按期望 $O(1)$ 计。

**(b) 最少时间 = 最长依赖链上的耗时之和。**

先想清楚为什么。计算机无限多，所以每段代码在前驱全部完成后立即开始，就是最好的安排。记 $F(v)$ 为 $v$ 的最早完成时间：

$$
F(v)=t(v)+\max_{u\to v}F(u),\qquad\text{没有前驱时，}\max\text{ 取 }0.
$$

- 下界：任何一条依赖链 $f_1\to\cdots\to f_k$ 上的代码只能一个接一个地跑，总时间至少是 $\sum_i t(f_i)$。
- 上界：按上式安排（计算机比代码段多，前驱一结束就能立刻开跑，不用排队），每段代码都在 $F(v)$ 完成，整个 job 在 $\max_v F(v)$ 完成。按拓扑序归纳可知，$F(v)$ 恰好等于以 $v$ 结尾的最长链的耗时之和。

上下界相等，所以答案是 $\max_v F(v)$，也就是**关键路径**（耗时之和最大的依赖链）的长度。

**supercode 归约：**

1. 在 (a) 的图上加一个顶点 $s$，对每段代码 $f$ 加边 $s\to f$；
2. 每条边 $(u,v)$（包括 $s\to v$）的权设为 $-t(v)$；
3. 从 $s$ 做 DFS 求拓扑序，同时判环，有环就返回“不能完成”；
4. 用 DAG relaxation 求 $d(v)=\delta(s,v)$。路径 $s\to f_1\to\cdots\to f_k$ 的权是 $-\sum_i t(f_i)$，所以 $d(v)=-F(v)$；
5. 答案 $=-\min_{v} d(v)$，$v$ 取遍所有顶点（含 $s$，所以空任务返回 $0$）。

时间：顶点 $\lvert C\rvert+1$ 个，边 $\lvert D\rvert+\lvert C\rvert$ 条，都是 $O(\lvert D\rvert)$；DFS 和松弛都是线性的，总计 $O(\lvert D\rvert)$。

![[mit6006-cloud-supercode.svg]]

图中各段代码的最早完成时间：compile 2，lint 1，docs 3，test $\max(2,1)+4=6$，deploy $\max(6,3)+1=7$。答案 **7 μs**，关键路径 compile → test → deploy。

> [!tip] 方法二（交叉验证）：不加 supercode，扫一遍 $D$ 求入度（你的做法）
> 扫一遍 $D$，得到每段代码的入度和出边表。入度为 0 的代码最早在时刻 0 开始，放进队列。每次取出一段代码 $u$，算出 $F(u)$，用它更新每个后继 $v$ 的最早开始时间（取 $\max$），并把 $v$ 的入度减 1，减到 0 就入队。最后处理过的代码数少于 $\lvert C\rvert$，就说明有环。时间同样是 $O(\lvert D\rvert)$。
>
> 两种写法等价：supercode 的出边 $s\to f$，就是把“入度为 0 的代码从时刻 0 开始”写进了图里。

**(c) Python 实现**

下面的实现直接对应 (b) 的五步：字典建图，supercode 连向每段代码，迭代式 DFS 求拓扑序并判环，DAG relaxation 用 $-t(v)$ 作边权，最后取 $-\min d$。

```python
def min_time(C, D):
    """C: [(f, t)] 代码列表；D: [(f1, f2)] 依赖列表（f1 完成后 f2 才能开始）。
    返回完成整个 job 的最少微秒数；有循环依赖、无法完成时返回 None。"""
    time = {f: t for f, t in C}            # 文件名 -> 运行时间
    s = object()                           # supercode：不会与任何文件名重名，耗时 0
    time[s] = 0
    adj = {f: [] for f in time}
    for f1, f2 in D:                       # 依赖 (f1, f2) -> 有向边 f1 -> f2
        adj[f1].append(f2)
    adj[s] = [f for f, _ in C]             # s -> 每一段代码

    # 1) 从 s 做迭代式 DFS：求拓扑序，同时判环
    state = {s: 1}                         # 1 = 还在 DFS 栈上，2 = 已完成，不在字典里 = 未访问
    order = []                             # 后序（完成顺序）
    stack = [(s, iter(adj[s]))]
    while stack:
        u, it = stack[-1]
        for v in it:
            if state.get(v) == 1:          # 指向栈上的点：回边，说明有环
                return None
            if v not in state:             # 新点：压栈，先处理它
                state[v] = 1
                stack.append((v, iter(adj[v])))
                break
        else:                              # u 的出边全部看完
            stack.pop()
            state[u] = 2
            order.append(u)
    order.reverse()                        # 逆后序 = 拓扑序

    # 2) DAG relaxation：边 (u, v) 的权取 -t(v)
    d = {f: float("inf") for f in time}
    d[s] = 0
    for u in order:
        for v in adj[u]:
            if d[u] - time[v] < d[v]:
                d[v] = d[u] - time[v]
    return -min(d.values())                # 最小的 d 取负 = 关键路径长度


C = [("compile", 2), ("lint", 1), ("docs", 3), ("test", 4), ("deploy", 1)]
D = [("compile", "test"), ("lint", "test"), ("test", "deploy"), ("docs", "deploy")]
assert min_time(C, D) == 7
assert min_time([("a", 1), ("b", 1)], [("a", "b"), ("b", "a")]) is None
```

几处细节：

- `s = object()` 生成一个独一无二的对象当 supercode 的名字，不可能和任何文件名重名。
- DFS 写成迭代版：Python 默认的递归深度上限大约是 1000，一条很长的依赖链会让递归版崩溃。栈里存的是迭代器 `iter(adj[u])`，它记得上次 `break` 停在哪条出边，子节点处理完回到 $u$ 时会接着往后扫，所以每条边只看一次。`for ... else` 中的 `else` 只在出边全部看完、没有 `break` 时执行，此时 $u$ 完成。
- 判环靠“回边”：$v$ 还在栈上（`state == 1`）说明从 $v$ 出发又走回了 $v$。$s$ 连向每段代码，所以每个顶点、每条边都会被检查到。
- 复杂度：建字典 $O(\lvert C\rvert+\lvert D\rvert)$；DFS 中每个顶点入栈一次、每条边看一次；松弛时每条边看一次。总计 $O(\lvert C\rvert+\lvert D\rvert)=O(\lvert D\rvert)$。
- 验证：上面的实现与方法二、与独立的暴力方法（传递闭包判环 + 枚举所有路径求最长）在 3000 组随机小例子上结果一致，其中 461 组带环；在长 200000 的依赖链上也能正常运行，没有递归溢出。

> [!example]- 方法二的代码（Kahn，不加 supercode）
> ```python
> from collections import deque
>
> def min_time_kahn(C, D):
>     time = {f: t for f, t in C}
>     adj = {f: [] for f in time}
>     indeg = {f: 0 for f in time}
>     for f1, f2 in D:                       # 扫一遍 D：出边表 + 入度
>         adj[f1].append(f2)
>         indeg[f2] += 1
>     start = {f: 0 for f in time}           # 最早开始时间
>     queue = deque(f for f in time if indeg[f] == 0)
>     done = total = 0
>     while queue:
>         u = queue.popleft()
>         done += 1
>         finish = start[u] + time[u]        # F(u)
>         total = max(total, finish)
>         for v in adj[u]:
>             start[v] = max(start[v], finish)
>             indeg[v] -= 1
>             if indeg[v] == 0:
>                 queue.append(v)
>     return total if done == len(time) else None
> ```

#### 以后如何避免

1. 遇到多个起点（或多个终点），先想能不能加一个超级源点（超级汇点），把问题变成单源问题。
2. 代价在顶点上，就挪到进入它的边上；起点自身的代价，靠超级源点的出边带进来。
3. 求最长路之前先看图是否无环。DAG 上把权取相反数再求最短路即可；有环图上的最长简单路径是 NP 难问题（目前没有已知的多项式时间算法），不能随手取相反数了事：有环图取相反数后，正权环会变成负环，最短距离直接变成 $-\infty$。
4. 改完图检查一句：新图满足所用黑盒的全部前提吗（单源、权在边上、无环）？
5. 判环要覆盖全图：超级源点连向所有点，或者做完整的 DFS。
6. 递归式 DFS 在 Python 里会撞上递归深度上限，输入可能很长时写成迭代版。

#### 练手题

3.1 $C=[(a,3),(b,1),(c,4),(d,1),(e,5)]$，$D=[(a,c),(b,c),(c,d),(b,e),(e,d)]$。求最少完成时间和关键路径。$e$ 最晚可以在什么时刻开始，而不拖慢整个 job？

3.2 城市里有若干家医院，道路双向通行、长度为正。对每个路口，求它到**最近**一家医院的距离，以及是哪一家。要求只跑一次单源最短路。

3.3 在原题基础上，每个依赖对 $(f_1,f_2)$ 还有一个传输延迟 $\ell(f_1,f_2)\ge 0$：$f_1$ 完成后要再等 $\ell$ 微秒，$f_2$ 才能开始。算法怎么改？沿用 3.1 的数据，若只有 $(b,e)$ 的延迟为 $2$、其余都为 $0$，答案是多少？

> [!success]- 提示与答案
> **3.1** $F(a)=3$，$F(b)=1$，$F(c)=\max(3,1)+4=7$，$F(e)=1+5=6$，$F(d)=\max(7,6)+1=8$。最少 **8** 微秒，关键路径 $a\to c\to d$。$d$ 最晚在时刻 $7$ 开始，所以 $e$ 最晚在 $7$ 完成，最晚开始时刻是 $7-5=2$；它最早在时刻 $1$ 开始，因此有 $1$ 微秒的余量。
>
> **3.2** 加一个超级源点 $s$，向每家医院 $h$ 连一条权为 $0$ 的**有向**边 $s\to h$（不要连成双向边，否则相当于能经过 $s$ 在医院之间零成本瞬移），从 $s$ 跑一次 Dijkstra。从 $s$ 到 $v$ 的任何路径都是“$s\to$ 某家医院 $h$，再从 $h$ 到 $v$”，所以 $\delta(s,v)=\min_h\delta(h,v)$。要知道是哪一家，就在松弛时把“来源医院”标签一起传下去：用 $u$ 更新 $d(v)$ 时，令 $\mathrm{src}(v)=\mathrm{src}(u)$。（对每个路口各自沿父指针回溯也能得到答案，但所有路口加起来可能要 $\Theta(\lvert V\rvert^2)$。）时间 $O(\lvert V\rvert\log\lvert V\rvert+\lvert E\rvert)$（Fibonacci 堆），不必对每家医院各跑一次。（已用 1000 组随机图与“每家医院各跑一次再取最小”对拍。）
>
> **3.3** 把边 $(f_1,f_2)$ 的权改成 $-\big(\ell(f_1,f_2)+t(f_2)\big)$，$s\to f$ 的边仍为 $-t(f)$，其余不变；递推式变成 $F(v)=t(v)+\max_{u\to v}\big(F(u)+\ell(u,v)\big)$。代入数据：$e$ 最早在 $1+2=3$ 开始，$F(e)=8$；$F(d)=\max(7,8)+1=9$。答案 **9**，关键路径变成 $b\to e\to d$。

---

## 错误模式总表

| # | 错误模式 | 出现在 | 误解本质 | 矫正动作与自检 |
|---|---|---|---|---|
| 1 | 题目自定义的规则没有逐字翻译 | 图 1 | 把逐边的局部规则当成全程规则，以为要记住整条路线的历史 | 找冒号后的定义，写成关于一条边两端的不等式；问“这条规则只看这一步吗？” |
| 2 | 没认出“单调 ⇒ DAG” | 图 1；练手 1.2 | 没意识到每步严格变大的量能排除所有环 | 找一个只看顶点、沿**所有**边都严格递增（或都严格递减）的量；盯住“严格”，相等要单独处理（练手 1.3） |
| 3 | 不会用时间上界反推工具 | 图 1、图 2 | 只想“哪个算法能做”，不问“哪个算法在这个时间内能做” | 对照工具表：带权 + 线性 ⇒ DAG relaxation；$O(n)$ 个点和边 + $O(n^2)$ ⇒ Bellman-Ford |
| 4 | 混淆状态分层和步数分层 | 图 2；练手 2.3 | 以为 Bellman-Ford 的 $0..\lvert V\rvert$ 层能顺便记录规则；其实它要求边的代价与历史无关 | 先问“以后的代价取决于哪些过去的信息”，放进顶点；Bellman-Ford 的轮数按新图的顶点数算 |
| 5 | 最大化问题忘了无界的情况 | 图 2；练手 2.1(b) | 取相反数后可能出现负环，没想到“绕圈攒钱” | 取相反数后检查负环；答案按“有限 / 无界 / 不可达”三种情况报告 |
| 6 | 给算法打补丁，而不是改图 | 图 3；练手 3.2 | 习惯手工特殊初始化，没想到加点、挪权、取反就能直接调用黑盒 | 先列出黑盒的输入要求（单源、边权、最短），逐条靠改图满足；超级源点连到每个点，以免漏环 |

## 下次动笔前先写的三行

1. **顶点是什么？** 以后的代价取决于哪些过去的信息？把它们放进顶点，例如 $(v,i)$、$(v,\uparrow)$。
2. **边和权是什么？** 规则翻译成“哪些边存在”；点权挪到边上；最大化取相反数；多个起点加超级源点。
3. **新图满足哪个工具的前提？** 无环用 DAG relaxation；权非负用 Dijkstra；有负权或可能有负环用 Bellman-Ford。最后用题目的时间上界核对。

> [!note]- 待确认
> - 题目出处：按题号、题材和内容推断为 MIT 6.006（Spring 2020）Problem Set 6，原图没有标出。vault 里的线索互相矛盾：[[MIT6006-03-Week08-Dijkstra与Johnson全源最短路]] 文末的“Problem Set 6 建模引导”讲的是势能重赋权和桶队列，与这三题对不上；[[MIT6006-02-Week07-Bellman-Ford与负权环]] 文末把 “6-2 Never Return” 记在 Week 7 的 Problem Session 6 下（与 6-1 Topological Training、6-3 DigBuild 并列）。而 6-5(c) 要求写 Python 函数，更像 Problem Set 的格式。是 Problem Set 6 还是 Problem Session 6，有待核对。
> - 上述 Week 7 讲义对 6-2 的引导把“距离”理解成图上的最短路距离（先跑一遍最短路，再按它定方向）。本文没有采用：trail 长度是任意正整数，先求图上最短路距离就要 Dijkstra，达不到 $O(n)$，而且题目给出的坐标会用不上。两份笔记的这处差异留待核对脚注 2 后统一。
> - 图 1 的脚注 2（“distance²”）和图 2 的脚注 3（“debt marker³”）正文没有截入。图 1 按坐标算出的欧氏（直线）距离理解；脚注 3 不影响解法，因为正文已说明可以欠债。
> - 图 1 默认 gorge 在 Honor Stone 内部（否则答案是长度为 0 的空路线），并假设能直接读出每个地标连着哪些 trail。题面只保证每个地标都能从 gorge 走到，不保证存在永不返回的出界路线，所以算法在不存在时报告无解。
> - 图 2 的约定：Prince's Pier 是第 0 站，不计酒钱；路线可以重复经过城镇；第一次到达 Summerrise 即结束，不在那里喝酒。若改成“到 Summerrise 也按规则喝”，只需给进入 $(s,0)$ 的边权加上 $c(s)$。若允许中途路过 Summerrise，就把 Summerrise 当普通城镇处理（照常有出边、按规则喝酒），另设一个无出边的终点副本接收最终到达；最终到达时喝不喝，决定进入这个终点副本的边是否加 $c(s)$。这些改动都不影响 $O(n^2)$。题面没规定无界或不可达时返回什么，本文分别报告“无上界”和“不可达”。
> - 自述第 1 条只说“没能正确理解永不返回”，没有说具体怎么读错的。“读成全程规则”是按故事最常见的误读推测的；另一种可能是把距离读成图上的最短路距离（见上一条）。
> - 自述第 2 条“只把一个点分层成 0, 1, ... |V|”，理解为照讲义把每个城镇复制 $\lvert V\rvert+1$ 层、按层号决定是否喝酒。不确定当时是否加了“原地停留”边，所以两种情况都做了分析。
> - 图 3(c)：题面没规定“不能完成”时的返回值，本文返回 `None`。字典操作按期望 $O(1)$ 计入 $O(\lvert D\rvert)$。
