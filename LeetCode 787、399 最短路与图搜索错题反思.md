---
categories:
  - "[[Problems]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
source: "LeetCode 787、399"
topics:
  - "[[Shortest Paths]]"
  - "[[Bellman-Ford]]"
  - "[[Dijkstra]]"
  - "[[DAG Relaxation]]"
  - "[[Topological Sort]]"
  - "[[DFS]]"
  - "[[Python]]"
status: review
created: 2026-12-06
updated: 2026-12-06
---

# LeetCode 787、399 最短路与图搜索｜错题反思

这次的原稿是你自己整理的 Markdown 错题本，没有题目截图，也没有当时完整的提交代码。原稿渲染成 6 页：图 1–图 3 是 787 的错误 1–3，图 4 上半页是 787 的错误 4、下半页起是 399，图 5 是 399 的错误 1–4 和修正版 DFS 的前半，图 6 是修正版 DFS 的后半和你的附言；两部分开头各有一个折叠框嵌入对应页面。下文“第 1 部分”对应原稿前半的 LeetCode 787（K 站中转内最便宜的航班），按原稿分成错误 1–4；“第 2 部分”对应后半的 LeetCode 399（除法求值），也分成错误 1–4，最后再复核你的“修正后的完整 DFS”。原稿没有题面，两题的题面按 LeetCode 官方题意补写，标“题面由编者补写”。原稿里 787 只有“正确写法”，399 有错误片段和修正版，所以下文“你当时的写法”都从原话还原，推断的地方标“推测”。

配套讲义：[[MIT6006-01-Week06-DFS与带权DAG最短路]]（DFS、Kahn 拓扑排序、DAG 松弛），[[MIT6006-02-Week07-Bellman-Ford与负权环]]（Bellman-Ford、分层 DAG、原地更新与层同步快照的对比，787 和 399 都在这篇的“经典应用”里），[[MIT6006-03-Week08-Dijkstra与Johnson全源最短路]]（Dijkstra 与懒删除），[[MIT6006-05-Week10-动态规划下与Floyd-Warshall]]（Floyd），[[MIT6006-06-Week11-动态规划Part4与计算复杂度]]（背包的一维压缩，和 787 错误 4 是同一原理）。算法选型可对照 [[MIT6006-07-Week12-全课总复习与算法选型]]。上一次图论反思是 [[MIT 6.006 最短路建模 DAG 构造与状态分层错题反思]]，其中第 2 节“状态分层 vs 步数分层”和练手 2.3 就是 787；重复计算的老问题见 [[LeetCode 230, 124, 295 算法练习复盘]]。

正文按原稿顺序编为第 1–9 节，练手题编号的第一位就是节号。原稿里的每段代码、787 的反例、编者补的 399 数值反例和全部练手答案都用 Python 跑过，练手答案里附了可以直接运行的 `assert`：原稿三种最短路算法各在 2000 组随机图上与 Floyd 对拍；787 的复制版在 3000 组随机图上与按边数分层的暴力解对拍；399 的 DFS、带权并查集、Floyd 在 1000 多组随机的非空一致方程组上互相对拍，审计时又独立生成 1500 组非空方程组、约 4 万个查询，与用精确分数算出的真值逐一比对，结果全部一致。

## 自我反思（原话）

````
一下是我做leetcode787犯的错误
# 图论最短路 · 错题本

## 错误 1：不会把边列表写成图（邻接表）

**问题**：题目给了 `edges = [(u, v, w), ...]`，不知道怎么转成可以遍历的图。

**正确写法**：

```python
def build_graph(n, edges, directed=True):
    adj = [[] for _ in range(n)]          # 不要写成 [[]] * n，那样 n 个元素是同一个 list
    for u, v, w in edges:
        adj[u].append((v, w))
        if not directed:
            adj[v].append((u, w))         # 无向图：两个方向都要加
    return adj
```

- 点是字符串或编号不连续：用 `adj = defaultdict(list)`
- 起点、终点、权重是三个数组：先 `zip(us, vs, ws)` 拼起来
- 编号从 1 开始：开 `n + 1` 个位置
- 稠密图或 Floyd：用邻接矩阵 `mat = [[INF] * n for _ in range(n)]`

**记忆点**：`adj[u]` 存的是 u 的所有出边 `(v, w)`。Bellman-Ford 直接用 edges 列表，不需要建图。

---

## 错误 2：三种基本算法的代码写不出来

三种算法都只用一个操作，**松弛**：

```python
if dist[u] + w < dist[v]:
    dist[v] = dist[u] + w
```

它们的区别只在于**按什么顺序松弛**：

| 算法 | 顺序从哪来 | 前提 | 复杂度 |
|---|---|---|---|
| DAG 松弛 | 拓扑序 | 无环 | O(V+E) |
| Dijkstra | 每次取 dist 最小的点（堆） | 边权非负 | O((V+E) log V) |
| Bellman-Ford | 不知道顺序，所有边重扫 V−1 轮 | 无 | O(VE) |

### DAG 松弛

```python
from collections import deque

def dag_shortest_path(n, adj, s):
    # 1. 拓扑排序（Kahn：不断取出入度为 0 的点）
    indeg = [0] * n
    for u in range(n):
        for v, _ in adj[u]:
            indeg[v] += 1
    q = deque(u for u in range(n) if indeg[u] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v, _ in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    # 2. 按拓扑序，每个点的出边各松弛一次
    INF = float('inf')
    dist = [INF] * n
    dist[s] = 0
    for u in order:
        if dist[u] == INF:
            continue
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist
```

### Dijkstra

```python
import heapq

def dijkstra(n, adj, s):
    INF = float('inf')
    dist = [INF] * n
    dist[s] = 0
    pq = [(0, s)]                  # (距离, 点)：距离必须放在前面，堆才会按距离排序
    while pq:
        d, u = heapq.heappop(pq)   # 弹出当前距离最小的点
        if d > dist[u]:            # 过期条目，跳过（懒删除）
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist
```

### Bellman-Ford

```python
def bellman_ford(n, edges, s):
    INF = float('inf')
    dist = [INF] * n
    dist[s] = 0
    for _ in range(n - 1):                 # V-1 轮
        updated = False
        for u, v, w in edges:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:                    # 某一轮没有更新，提前结束
            break
    for u, v, w in edges:                  # 第 V 轮：还能松弛说明有负环
        if dist[u] != INF and dist[u] + w < dist[v]:
            return None
    return dist
```

---

## 错误 3：知道方法，但写不出代码

**原因**：只理解了思路，脑子里没有固定的代码骨架，每次都要从零想。

**对策**：把每个算法都拆成同一套四段骨架，按骨架去背、去写：

1. **初始化**：`dist = [INF] * n; dist[s] = 0`
2. **决定顺序**：拓扑序 / 堆 / V−1 轮全扫
3. **松弛**：`if dist[u] + w < dist[v]: dist[v] = dist[u] + w`
4. **返回**：处理不可达（返回 -1）和负环

**练习方法**：
- 看懂之后，合上答案默写一遍，写不出来的地方就是还没掌握的地方
- 隔一天再默写一次
- 每写完一个算法，手算一个 4～5 个点的小例子，逐行核对 dist 的变化

---

## 错误 4：限制最多 k 条边时用了原地更新（LeetCode 787）

**问题**：照抄普通 Bellman-Ford，直接在原数组上更新，结果偷偷用了超过 k+1 条边。

**原因**：原地更新时，本轮刚写进去的 `dist[u]` 马上就会被后面的边读到，在同一轮里接力，一轮可能走好几条边。

**正确写法**：

```python
def findCheapestPrice(n, flights, src, dst, k):
    INF = float('inf')
    dist = [INF] * n
    dist[src] = 0
    for _ in range(k + 1):             # 中转 k 次 = 最多 k+1 条边
        new = dist[:]                  # 复制一份：本轮只读 dist，只写 new
        for u, v, w in flights:
            if dist[u] + w < new[v]:
                new[v] = dist[u] + w
        dist = new
    return dist[dst] if dist[dst] < INF else -1
```

**为什么复制就能解决**：
- 第 i 轮开始时，dist 里每个值最多用了 i 条边，并且整轮冻结不变
- `new[v] = dist[u] + w` 就是在一个 ≤ i 条边的旧值上再加 1 条边，所以 ≤ i+1
- 本轮写进 new 的值，本轮读不到，要到下一轮才能用，所以每轮只能多走 1 条边

**反例**（记住它）：边 `0→1 (100)`、`1→2 (100)`、`0→2 (500)`，k = 0。
原地更新得到 200（用了 2 条边，错），复制得到 500（对）。

**记忆点**：
- 有「最多 k 条边」限制：复制，读 dist、写 new
- 只求最终最短路（普通 Bellman-Ford）：原地更新没问题，收敛还更快
- 题目给的是中转次数 k 时，循环要跑 `k + 1` 轮

一下是我做399犯的错误
LeetCode 399 除法求值：DFS 犯过的四个错误
1. 每层递归都新建 visited，访问记录不共享（导致超时）
问题：path 是 dfs 里的局部变量，每次递归都重新创建，下一层不知道上一层走过哪些点，于是会在 a → b → a → b … 之间无限往返。查询的点不存在或两点不连通时就会超时。

# 错误
def dfs(source, end):
    path = set(source)
    ...

# 正确：从外面传入同一个 visited，所有递归共用
def dfs(source, end, visited):
    visited.add(source)
    ...

for a, b in queries:
    answer.append(dfs(a, b, set()))   # 每个查询用一个新的 visited
2. set(source) 会把字符串拆成单个字符
问题：set('ab') 得到的是 {'a', 'b'}，不是 {'ab'}。变量名有多个字母时，访问记录就错了。

visited = set(source)   # 错误：拆成单个字符
visited = {source}      # 正确：集合里只有一个元素 source
visited = set()         # 空集合（{} 是空字典，不是集合）
visited.add(source)
3. 同一个递归调用了两次
问题：先调用一次 dfs(pt, end) 判断是不是 -1，return 时又调用一次，每多一层计算量就翻倍。

# 错误
if dfs(pt, end) != -1:
    return times * dfs(pt, end)

# 正确：调用一次，把结果存下来复用
r = dfs(pt, end, visited)
if r != -1.0:
    return w * r
4. 没有提前判断终点是否在图里
问题：end 根本不在图中时，结果肯定是 -1，没必要先把整张图搜一遍。

if source not in point or end not in point:
    return -1.0
修正后的完整 DFS
def dfs(source, end, visited):
    if source not in point or end not in point:
        return -1.0
    if end in point[source]:
        return point[source][end]
    visited.add(source)
    for pt, w in point[source].items():
        if pt not in visited:
            r = dfs(pt, end, visited)
            if r != -1.0:
                return w * r
    return -1.0

answer = []
for a, b in queries:
    answer.append(dfs(a, b, set()))
return answer

帮我安排一份反思笔记, 我看到obsidian-skill是已经被导入的, 可以考虑让ai写的时候使用一下这些skill
````

## 先建立一个画面：最短路怎么松弛，图搜索怎么管状态

先说一个词。**松弛**就是：发现“先到 $u$、再走 $u\to v$ 这条边”比目前记录的到 $v$ 的距离更便宜，就把记录改小。下文的 $V$ 是点数，$E$ 是边数。

787 的四条错误，说到底是**松弛的顺序**和**松弛时读的是哪一版数据**；399 不做松弛，它的四条错误说到底是**递归时状态放在哪里**和**每个子问题调用几次**。九节按问题根源分成两类，写法不熟与概念误用，总览如下：

| 节 | 原稿条目 | 类型 | 一句话 |
|---|---|---|---|
| 1 | 787 错误 1 | 写法不熟 | 三种图表示各回答一个不同的问题，先问算法怎么访问边 |
| 2 | 787 错误 2 | 写法不熟 | 三种算法是同一个松弛框架，只差“顺序从哪来” |
| 3 | 787 错误 3 | 写法不熟 | 每一行代码都对应一句不变量，靠不变量写，不靠背 |
| 4 | 787 错误 4 | 概念误用 | 轮数不等于边数；层间依赖必须读旧层、写新层 |
| 5 | 399 错误 1 | 概念误用 | 局部变量每次调用都新建；要共享就从外面传进来 |
| 6 | 399 错误 2 | 写法不熟 + 概念误用 | 构造函数会把字符串逐字符展开 |
| 7 | 399 错误 3 | 概念误用 | 递归调用是一次完整搜索，有开销，还可能有副作用 |
| 8 | 399 错误 4 | 概念误用 | 先做廉价的无解判定；按键取值前先查键 |
| 9 | 399 修正版 DFS | 未出错，供参考 | 修正版正确；补 a/a 的边界和另外三种解法 |

你在原稿里给出的“正确写法”**绝大部分是对的**，下文会逐条说明对在哪里，再补上验算时发现的几处边界。

---

## 第 1 部分：LeetCode 787

> [!question] 题目：LeetCode 787 K 站中转内最便宜的航班（Cheapest Flights Within K Stops，题面由编者补写）
> 有 $n$ 个城市，编号 $0$ 到 $n-1$，由若干航班连接。数组 `flights[i] = [from_i, to_i, price_i]` 表示从城市 `from_i` 飞到 `to_i` 的一班航班，票价 `price_i`。再给三个整数 `src`、`dst`、`k`，求从 `src` 到 `dst`、**最多经过 $k$ 站中转**的最低票价；没有这样的路线就返回 `-1`。
> 
> 约束：$2\le n\le 100$；$0\le$ 航班数 $\le n(n-1)/2$；航班是有向的，`from_i != to_i`，两城之间至多一班；$1\le$ `price_i` $\le 10^4$；$0\le$ `src`, `dst`, `k` $<n$，且 `src != dst`。
> 
> 示例：`n = 4`，`flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]]`，`src = 0`，`dst = 3`，`k = 1`，答案 `700`（$0\to1\to3$；$0\to1\to2\to3$ 只要 $400$，但中转了 2 次）。

> [!note]- 原稿图 1–图 4（787 部分在图 4 上半页结束）
> ![[mit6006-lc787-399-page-01.jpg|600]]
> ![[mit6006-lc787-399-page-02.jpg|600]]
> ![[mit6006-lc787-399-page-03.jpg|600]]
> ![[mit6006-lc787-399-page-04.jpg|600]]

“最多中转 $k$ 次”就是“至多 $k+1$ 段航班（$k+1$ 条边）”：直飞是 0 次中转、1 段航班，每多中转一站就多坐一段。同理，“恰好中转 $k$ 次”对应“恰好 $k+1$ 段”。这是全题唯一的换算，你在原稿里已经写对了。下文记段数上限为 $B=k+1$。

### 1｜787 · 错误 1：把边列表写成图

> [!question] 题目
> 原稿“错误 1”：题目给了 `edges = [(u, v, w), ...]`，不知道怎么转成可以遍历的图。（787 的 `flights` 就是这样一份边列表。）

#### 我犯的错

原话说的是“不知道怎么转成可以遍历的图”，随后你自己给出了 `build_graph` 和四条变体。

**你写的正确写法本身是对的。** 实测 `build_graph(4, [(0,1,4),(1,2,7)], directed=False)` 得到 `[[(1,4)], [(0,4),(2,7)], [(1,7)], []]`，孤立点 3 是空列表；四个内层列表互不相同。你提醒的 `[[]] * n` 陷阱也对：`bad = [[]] * 4; bad[0].append((1, 4))` 之后四个位置**全部**变成 `[(1, 4)]`，因为它们是同一个列表。`defaultdict(list)`、`zip(us, vs, ws)`、开 `n + 1` 个位置、邻接矩阵四条变体都对；“Bellman-Ford 直接用 edges 列表，不需要建图”这句也对。

**真正卡住的地方不是语法，而是没把“图”看成一种可以选的数据结构。** 题目给的是边列表，你就只会拿边列表用；要逐点找邻居时，才发现手里的数据不支持。三种表示其实回答三个不同的问题：

- 边列表回答“**有哪些边**”：适合每轮把所有边扫一遍。
- 邻接表回答“**从 $u$ 能去哪**”：适合从一个点往外扩展。
- 邻接矩阵回答“**$u$ 到 $v$ 的边权是多少**”：适合 $O(1)$ 查任意两点，以及三重循环的 Floyd。

**差在哪一步**：读完题就去想算法，跳过了“这个算法要怎么访问边”这一问。

**看到什么信号就该先建图**：题目给的是 `edges`、`flights`、`equations`、`prerequisites` 这类成对或三元组的列表。先问算法怎么访问边，再决定建成哪种表示。

##### 对照：三种表示与互相转换

| 表示 | 回答什么 | 典型写法 | 谁用它最省事 | 代价 |
|---|---|---|---|---|
| 边列表 | 有哪些边 | `edges = [(u, v, w), ...]` | Bellman-Ford、787 的分层松弛（每轮扫全部边） | 找 $u$ 的邻居要扫全部边 |
| 邻接表 | 从 $u$ 能去哪 | `adj[u] = [(v, w), ...]`；字符串结点用 `defaultdict(list)` 或 dict 套 dict | DFS、BFS、Dijkstra、Kahn | 列表形式查“$u$、$v$ 之间有没有边”要线性扫 `adj[u]`；dict 套 dict 平均 $O(1)$ |
| 邻接矩阵 | $u$ 到 $v$ 的权 | `mat[u][v]`，缺边为 `INF`，对角线为 `0` | Floyd、稠密图 | 空间 $O(V^2)$，稀疏图浪费 |

下面一段把三种表示互相转换一遍，结点用字符串，图是无向的：

```python
from collections import defaultdict

edges = [("A", "B", 3), ("B", "C", 1), ("A", "C", 5)]    # 无向边列表

# 边列表 → 邻接表（字符串结点用 defaultdict）
adj = defaultdict(list)
for u, v, w in edges:
    adj[u].append((v, w))
    adj[v].append((u, w))                # 无向：两个方向都加

# 邻接表 → 邻接矩阵（先把名字映射成下标）
# 有向图里只有入边的点不是 adj 的键，所以把邻居也收进来
names = sorted(set(adj) | {v for nbrs in adj.values() for v, _ in nbrs})   # ['A', 'B', 'C']
idx = {name: i for i, name in enumerate(names)}
INF = float('inf')
n = len(names)
mat = [[INF] * n for _ in range(n)]      # 不要写成 [[INF] * n] * n
for i in range(n):
    mat[i][i] = 0                        # 自己到自己为 0
for u, nbrs in adj.items():              # 只读邻接表；无向边在 adj 里已存了两个方向
    for v, w in nbrs:
        i, j = idx[u], idx[v]
        mat[i][j] = min(mat[i][j], w)    # 有平行边时取最小

# 邻接表 → 有向边列表（无向边会变成两条）
back = [(u, v, w) for u in adj for v, w in adj[u]]

assert mat == [[0, 3, 5], [3, 0, 1], [5, 1, 0]]
assert len(back) == 2 * len(edges)
```

字符串结点还有一种常见写法是 dict 套 dict：`point[a][b] = w`。它同时是邻接表（`point[a]` 能遍历邻居）和稀疏矩阵（`point[a][b]` 能 $O(1)$ 查权），399 用的就是这种（第 2 部分开头）。

#### 正确的思路和解法

拿到图题，先回答三个问题，再动笔：

1. **结点是什么、怎么编号？** 连续整数就用列表；字符串或不连续编号就用 `defaultdict(list)` 或 dict 套 dict；编号从 1 开始就开 `n + 1` 个位置。
2. **有向还是无向？** 无向就两个方向都加；有向只加 `adj[u]`。787 的航班是有向的。
3. **算法怎么访问边？** 每轮扫全部边，就直接用边列表；从一个点往外扩展，就建邻接表；全源、稠密，就建矩阵。

套到 787 上：分层 Bellman-Ford 每轮扫全部边，`flights` 原样就能用，一行建图代码都不需要；如果改用分层 Dijkstra（第 4 节方法二），要从当前城市往外扩展，就得先把 `flights` 建成邻接表。

#### 以后如何避免

1. 读到边列表，先写一行注释：“算法按 ___ 访问边，所以用 ___ 表示”。
2. 建列表的列表一律写 `[[] for _ in range(n)]`、`[[INF] * n for _ in range(n)]`；看到 `* n` 作用在一个**可变对象**上，立刻停下来。
3. 用矩阵时检查三件事：对角线置 0，缺边置 `INF`，平行边取最小。
4. 无向图建完邻接表，抽查一条边是否在两个方向上都出现。

#### 练手题

1.1 有向边列表 `[(0, 2, 4), (2, 1, 1), (0, 1, 7), (1, 3, 2)]`，$n=4$。写出它的邻接表和邻接矩阵（缺边 `INF`、对角线 0），再把邻接表转回边列表。从 0 出发，哪种表示最适合跑 Dijkstra，哪种最适合跑 Floyd？

1.2 预测下面两段代码的输出，并改正：

```python
bad = [[]] * 3
bad[0].append((1, 4))
print(bad)

m = [[0] * 3] * 3
m[0][1] = 7
print(m)
```

1.3 用邻接矩阵存边 `[(0, 1, 5), (0, 1, 2)]`（两班 $0\to1$ 的航班），如果建矩阵时写 `mat[u][v] = w`，结果是多少？把两条边的顺序反过来呢？应该怎么写？

> [!success]- 提示与答案
> **1.1** 邻接表 `adj = [[(2, 4), (1, 7)], [(3, 2)], [(1, 1)], []]`。邻接矩阵：
> 
> ```python
> INF = float('inf')
> mat = [[0, 7, 4, INF],
>        [INF, 0, INF, 2],
>        [INF, 1, 0, INF],
>        [INF, INF, INF, 0]]
> ```
> 
> 转回边列表：`[(u, v, w) for u in range(4) for v, w in adj[u]]` 得到 `[(0, 2, 4), (0, 1, 7), (1, 3, 2), (2, 1, 1)]`，边的集合不变，只是顺序按起点重排了。Dijkstra 要从弹出的点往外扩展，用邻接表；Floyd 要按下标反复读写 `d[i][k] + d[k][j]`，用矩阵。从 0 出发的最短距离为 `[0, 5, 4, 7]`，可以用第 3 节的 `dijkstra_sk` 核对：
> 
> ```python
> adj = [[] for _ in range(4)]
> for u, v, w in [(0, 2, 4), (2, 1, 1), (0, 1, 7), (1, 3, 2)]:
>     adj[u].append((v, w))
> assert adj == [[(2, 4), (1, 7)], [(3, 2)], [(1, 1)], []]
> assert dijkstra_sk(4, adj, 0) == [0, 5, 4, 7]
> ```
> 
> **1.2** 第一段输出 `[[(1, 4)], [(1, 4)], [(1, 4)]]`，第二段输出 `[[0, 7, 0], [0, 7, 0], [0, 7, 0]]`。原因相同：`[x] * 3` 只是把**同一个对象** `x` 的引用放了三次。改成 `[[] for _ in range(3)]` 和 `[[0] * 3 for _ in range(3)]`。（`[0] * 3` 本身没问题，因为整数不可变，改 `row[1] = 7` 是让这个位置指向新对象。）
> 
> **1.3** 按原顺序得 `2`，反过来得 `5`：后写的覆盖先写的，结果取决于输入顺序。应写 `mat[u][v] = min(mat[u][v], w)`。787 的约束保证两城之间至多一班，所以那道题不会碰到，但一般题目要防。（两种顺序已用代码核对。）

### 2｜787 · 错误 2：三种基本最短路算法写不出来

> [!question] 题目
> 原稿“错误 2”：写出 DAG 松弛、Dijkstra、Bellman-Ford 三种单源最短路算法的代码，并说明它们的前提和复杂度。

#### 我犯的错

原话是“三种基本算法的代码写不出来”，随后你自己给出了松弛操作、对比表和三段完整代码。

**你给出的三段代码全部正确。** 三种算法各用 2000 组随机图与 Floyd 对拍，结果一致（DAG 松弛测的是含负权边的 DAG，Dijkstra 测的是非负权一般图，Bellman-Ford 测的是可能有负环的一般图）。几处写得特别对的细节：

- Dijkstra 的堆里放 `(距离, 点)`，距离在前，堆才按距离排序；`if d > dist[u]: continue` 跳过过期条目，这就是**懒删除**：Python 的 `heapq` 不能原地改某个点的距离，于是距离变小时直接再压一条新条目进去，旧条目留在堆里，等它被弹出时发现 `d > dist[u]` 再丢掉。
- Bellman-Ford 的 `updated` 提前退出、第 $V$ 轮检测负环都对；`dist[u] != INF` 保证只报**从源点可达**的负环。
- 对比表的三列（顺序从哪来、前提、复杂度）都对，二叉堆 Dijkstra 写 $O((V+E)\log V)$ 也对。Bellman-Ford 的“前提：无”要读成“不需要前提就能运行，并能报告从源点可达的负环”；要得到有限的最短距离，终点不能受可达负环影响。

**验算时发现三处值得补的边界：**

1. **Kahn 拓扑排序遇到有环图不报错，答案悄悄出错。** 例如边 $2\to0$、$0\to1$、$1\to0$（权都是 1），从 2 出发。入度为 0 的只有 2，取出 2 以后 0 的入度从 2 降到 1，队列就空了，`order = [2]`。原稿函数返回 `[1, inf, 0]`，而真实距离是 `[1, 2, 0]`：点 1 可达，却被报成不可达。补一行检查即可（练手 2.1）：

   ```python
   if len(order) < n:
       raise ValueError("图中有环，不能用 DAG 松弛")
   ```

2. **Bellman-Ford 返回 `None` 会丢掉信息。** 题目如果要求“受负环影响的点标为 $-\infty$，其余照常输出”，就不能只看第 $V$ 轮，要从第 $V$ 轮还能变小的点出发做一次 BFS，把能走到的点都标成 $-\infty$。原因和反例见 [[MIT6006-02-Week07-Bellman-Ford与负权环#3.1 高危易错坑与最小反例清单（5 条）|第 02 篇 §3.1 陷阱一]]。

3. **表里 Dijkstra 的“前提：边权非负”，对你这个写法要说得更准确。** 你的版本没有 `visited` 集合，一个点距离变小了就重新入堆。这种写法遇到负权边（但没有负环）时**答案仍然正确**，只是失去了 $O((V+E)\log V)$ 的保证，最坏会退化到指数级（[[MIT6006-03-Week08-Dijkstra与Johnson全源最短路#3.1 高危易错坑与最小反例清单（4 条）|第 03 篇 §3.1 陷阱一]]的“面试追问”）。而“每个点弹出一次就定稿”的 `visited` 写法，遇到负权边可能算错（练手 2.2 就是一例）。所以“边权非负”是 Dijkstra **贪心定稿**成立的前提，也是复杂度保证的前提。

**真正的误解**：你把三种算法当成三份互不相关的代码来背。其实你自己的对比表已经点破了，它们都只做松弛，区别只在“顺序从哪来”。这一点还没变成写代码时的骨架，所以才有错误 3。

**看到什么信号就该想到哪种算法**：先问三个问题。有没有环？边权有没有负数？边数有没有限制？

- 无环 → DAG 松弛（负权也行）。
- 有环、边权非负 → Dijkstra。
- 有环、有负权，或要查负环 → Bellman-Ford。
- 边数有上限 → 分层 Bellman-Ford（第 4 节）。

#### 正确的思路和解法

三种算法各自靠一句不变量保证正确，记住这句话，代码就能推出来：

- **DAG 松弛**：处理 $u$ 时，$u$ 的所有前驱都已处理完，所以 `dist[u]` 已经是最终值。用它松弛出边时，后继只是收到一个“经 $u$ 过来”的候选值，要等它的前驱全部处理完、轮到它自己时才定案。拓扑序正是为此而来，像排课：一门课的先修课全部修完才能修它；Kahn 里的“入度”就是还没修完的先修课门数。例如“练习建议”里的五点图，点 1 先从 0 拿到 4，处理完 2 才降到 3。
- **Dijkstra**：边权非负时，堆里距离最小的点不可能再被别的点改小，所以弹出时 `d == dist[u]` 就是最终值。懒删除只是把“丢掉过期条目”这件事推迟到弹出时再判断。
- **Bellman-Ford**：第 $i$ 轮结束后，`dist[v]` 不超过“至多用 $i$ 条边”的最短路。没有从源点可达的负环时，每个可达点都有一条最短路是简单路径（不重复经过点），$V$ 个点不重复地连起来至多 $V-1$ 条边，所以 $V-1$ 轮够了；第 $V$ 轮还能变小，说明存在可达负环。

三段代码按同一个骨架并排写出来，放在下一节。

#### 以后如何避免

1. 动笔前先写三问的答案：有没有环、有没有负权、边数有没有限制。答案决定算法。
2. 用 DAG 松弛时，输入如果没保证无环，加 `len(order) == n` 检查。
3. 用 Dijkstra 时，确认所有边权 $\ge 0$；写懒删除时，`continue` 那一行不能漏。
4. 用 Bellman-Ford 时，先看题目要的是“有没有负环”还是“哪些点受影响”，后者要补传播。

#### 练手题

2.1 边 $2\to0$、$0\to1$、$1\to0$，权都是 1，$n=3$，从 2 出发。手算原稿 `dag_shortest_path` 的 `indeg`、`order` 和返回值，和真实最短距离比较。加上环检查以后会怎样？

2.2 边 $0\to1\,(1)$、$0\to2\,(3)$、$2\to1\,(-3)$、$1\to3\,(1)$，从 0 出发。分别手算：(a) 原稿的懒删除 Dijkstra；(b) 加了 `visited`、每个点弹出一次就定稿的 Dijkstra（松弛时跳过已定稿的点）。哪个对？

2.3 $n=4$，从 0 出发，边 $0\to1\,(1)$、$2\to3\,(-2)$、$3\to2\,(1)$。原稿 `bellman_ford` 返回什么？再加一条边 $1\to2\,(1)$ 呢？

> [!success]- 提示与答案
> **2.1** `indeg = [2, 1, 0]`，队列开始只有 2。取出 2，`indeg[0]` 变成 1，队列空，`order = [2]`。按 `order` 只松弛 2 的出边，得 `dist = [1, inf, 0]`。真实距离是 `[1, 2, 0]`（$2\to0\to1$），点 1 被误报为不可达，函数却不报任何错。加上 `if len(order) < n: raise ValueError(...)` 以后，这里会直接报“有环”，提醒你换 Bellman-Ford 或 Dijkstra。用第 3 节的 `dag_sp` 核对（原稿的 `dag_shortest_path` 没有环检查，在这张图上返回 `[1, inf, 0]`）：
> 
> ```python
> adj = [[(1, 1)], [(0, 1)], [(0, 1)]]        # 0→1、1→0、2→0
> try:
>     dag_sp(3, adj, 2)
>     raise AssertionError("应该报有环")
> except ValueError:
>     pass
> edges = [(u, v, w) for u in range(3) for v, w in adj[u]]
> assert bellman_ford_sk(3, edges, 2) == [1, 2, 0]
> ```
> 
> **2.2** 真实距离 `[0, 0, 3, 1]`（$0\to2\to1\to3$ 为 $3-3+1=1$）。
> 
> (a) 懒删除版：弹出 $(0,0)$，得 `dist[1]=1`、`dist[2]=3`；弹出 $(1,1)$，得 `dist[3]=2`；弹出 $(2,3)$；弹出 $(3,2)$，松弛 $2\to1$ 得 `dist[1]=0`，重新入堆；弹出 $(0,1)$，松弛 $1\to3$ 得 `dist[3]=1`；弹出 $(1,3)$。结果 `[0, 0, 3, 1]`，**正确**。
> 
> (b) `visited` 版：1 在距离 1 时就被定稿；后来 2 发现 $3-3=0<1$，但 1 已定稿，跳过，3 的距离停在 2。结果 `[0, 1, 3, 2]`，**错误**。
> 
> 结论：你的写法在负权边上碰巧仍对，但没有复杂度保证；面试和讲义里说“Dijkstra 不能有负权”，指的是 (b) 这种贪心定稿的写法，以及 $O((V+E)\log V)$ 的保证。有负权就该用 Bellman-Ford，它在这张图上也返回 `[0, 0, 3, 1]`。核对代码（`dijkstra_sk`、`bellman_ford_sk` 见第 3 节）：
> 
> ```python
> import heapq
> 
> def dijkstra_final(n, adj, s):              # (b)：每个点弹出一次就定稿
>     INF = float('inf')
>     dist = [INF] * n
>     dist[s] = 0
>     done = [False] * n
>     pq = [(0, s)]
>     while pq:
>         d, u = heapq.heappop(pq)
>         if done[u]:
>             continue
>         done[u] = True
>         for v, w in adj[u]:
>             if not done[v] and d + w < dist[v]:
>                 dist[v] = d + w
>                 heapq.heappush(pq, (dist[v], v))
>     return dist
> 
> adj = [[(1, 1), (2, 3)], [(3, 1)], [(1, -3)], []]
> edges = [(u, v, w) for u in range(4) for v, w in adj[u]]
> assert dijkstra_sk(4, adj, 0) == [0, 0, 3, 1]       # (a)
> assert dijkstra_final(4, adj, 0) == [0, 1, 3, 2]    # (b)
> assert bellman_ford_sk(4, edges, 0) == [0, 0, 3, 1]
> ```
> 
> **2.3** 负环 $2\to3\to2$（权和 $-1$）从 0 走不到，`dist[2]`、`dist[3]` 一直是 `inf`，`dist[u] != INF` 让这两条边永远不松弛，返回 `[0, 1, inf, inf]`。这是对的：从 0 看出去，没有负环影响。加上 $1\to2$ 以后负环可达，第 $V$ 轮还能松弛，返回 `None`。如果题目要“整张图有没有负环”，就要加超级源点连向所有点，或者把 `dist` 全部初始化为 0。
> 
> ```python
> INF = float('inf')
> E1 = [(0, 1, 1), (2, 3, -2), (3, 2, 1)]
> assert bellman_ford_sk(4, E1, 0) == [0, 1, INF, INF]
> assert bellman_ford_sk(4, E1 + [(1, 2, 1)], 0) is None
> ```

### 3｜787 · 错误 3：知道方法，但写不出代码

> [!question] 题目
> 原稿“错误 3”：只理解了思路，脑子里没有固定的代码骨架，每次都要从零想。

#### 我犯的错

**你对原因的判断是对的，开出的对策也是对的。** 原稿的四段骨架（初始化 → 决定顺序 → 松弛 → 返回）就是讲义里的通用松弛框架；“合上答案默写、隔天再写、手算 4～5 个点的小例子”也是有效的练法。下文“练习建议”会把它细化成具体节奏。

**更深一层的原因**：你现在只有“看懂”和“默写”两种状态，中间缺了“**从不变量推出代码**”这一步。只靠记忆背下来的代码，遇到变形时只能原样照抄，错误 4 正是这样来的：普通 Bellman-Ford 背熟了，787 一来就把它整段搬过去，没有问“每一行在维护什么”。

**看到什么信号就说明还没掌握**：默写时，如果某一行说不出它在维护哪条不变量，或者说不出删掉它会怎样，这一行就还没掌握，哪怕你写对了。

#### 正确的思路和解法

##### 四段骨架并排

| 段 | DAG 松弛 | Dijkstra | Bellman-Ford | 分层 Bellman-Ford（787） |
|---|---|---|---|---|
| 1 初始化 | `dist = [INF]*n; dist[s] = 0` | 同左 | 同左 | 同左 |
| 2 顺序从哪来 | Kahn 拓扑序 | 堆：每次取 `dist` 最小的点 | 所有边重扫 $V-1$ 轮 | 所有边重扫 $B=k+1$ 轮，**每轮复制一份** |
| 3 松弛 | 每个点的出边各一次 | 弹出点的出边；变小就入堆 | 原地：读写同一个 `dist` | 读 `dist`、写 `new` |
| 4 返回 | 有环要报错；返回数组 | 返回数组，不可达是 `INF` | 第 $V$ 轮查负环，有则返回 `None` | 通用函数返回数组；787 只取 `dist[dst]`，`INF` 转成 `-1` |
| 守住的不变量 | 处理 $u$ 时前驱都已处理完 | 弹出时 `d == dist[u]` 即最终值 | 第 $i$ 轮后 `dist` $\le$ 至多 $i$ 条边的最短路 | 第 $i$ 轮后 `dist` $=$ 至多 $i$ 条边的最短路 |

第 1 段四列完全相同；算法之间的差别在第 2、3 段，第 4 段则随接口而变（返回整个数组、返回 `None`，还是只取一个终点）。下面把四个函数按同一套注释写出来：

```python
import heapq
from collections import deque

def dag_sp(n, adj, s):
    INF = float('inf')
    dist = [INF] * n                         # 1 初始化
    dist[s] = 0
    indeg = [0] * n                          # 2 顺序：拓扑序（Kahn）
    for u in range(n):
        for v, _ in adj[u]:
            indeg[v] += 1
    q = deque(u for u in range(n) if indeg[u] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v, _ in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    if len(order) < n:
        raise ValueError("图中有环，不能用 DAG 松弛")
    for u in order:                          # 3 松弛：每个点的出边各一次
        if dist[u] == INF:
            continue
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist                              # 4 返回

def dijkstra_sk(n, adj, s):
    INF = float('inf')
    dist = [INF] * n                         # 1 初始化
    dist[s] = 0
    pq = [(0, s)]                            # 2 顺序：每次取 dist 最小的点
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:                  # 3 松弛
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist                              # 4 返回

def bellman_ford_sk(n, edges, s):
    INF = float('inf')
    dist = [INF] * n                         # 1 初始化
    dist[s] = 0
    for _ in range(n - 1):                   # 2 顺序：所有边重扫 V-1 轮
        updated = False
        for u, v, w in edges:                # 3 松弛（原地）
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break
    for u, v, w in edges:                    # 4 返回：先查负环
        if dist[u] != INF and dist[u] + w < dist[v]:
            return None
    return dist

def bellman_ford_k(n, edges, s, B):
    INF = float('inf')
    dist = [INF] * n                         # 1 初始化
    dist[s] = 0
    for _ in range(B):                       # 2 顺序：所有边重扫 B 轮
        new = dist[:]                        #   每轮读 dist、写 new
        for u, v, w in edges:                # 3 松弛（读旧写新）
            if dist[u] + w < new[v]:
                new[v] = dist[u] + w
        dist = new
    return dist                              # 4 返回：dist[v] = 至多 B 条边的最短路
```

前三个函数就是你原稿里的代码，只是 DAG 松弛把初始化挪到了最前面、补了环检查；第四个是 787 的通用版，`bellman_ford_k(n, flights, src, k + 1)[dst]` 就是 787 的答案（`INF` 时返回 `-1`）。四个函数都已在随机图上与 Floyd 或暴力解对拍。

##### 每一行守住什么

默写时，对下面每一行都要能说出“删掉它会怎样”：

| 代码 | 守住什么 | 删掉会怎样 |
|---|---|---|
| `dist[s] = 0` | 唯一的“已知正确”的起点 | 所有点都停在 `INF` |
| Kahn 的 `indeg[v] == 0` 才入队 | 前驱全部处理完才轮到 $v$ | 用到还没定下来的 `dist[u]` |
| `if d > dist[u]: continue` | 只处理每个点的最新条目 | 非负权下答案不变，但每个过期条目都会把出边重扫一遍，最坏多出 $O(VE)$ 次检查 |
| 堆里 `(距离, 点)` 的顺序 | 按距离出堆 | 按点的编号出堆，贪心失效 |
| `range(n - 1)` | 最短简单路径至多 $V-1$ 条边 | 少了会漏，多了只是白跑 |
| `dist[u] != INF` | 只从可达点出发松弛 | 用浮点 `inf` 时结果不变（`inf + w` 仍是 `inf`）；换成整数 `INF` 且有负权时，会从不可达点松弛出假距离，第 $V$ 轮还会把不可达的负环误报出来 |
| `new = dist[:]` | 本轮只读上一轮的值 | 一轮可能走多条边（第 4 节） |

#### 以后如何避免

1. 每个算法默写时，先写四行注释 `# 1 初始化`……`# 4 返回`，再往里填代码。
2. 每写完一行，在旁边用一句话写它守住的不变量；写不出来，回到讲义对应的证明。
3. 遇到变形题，先问“变的是哪一段”：787 变的是第 2、3 段（轮数和读哪一版），第 1 段照旧，第 4 段只是改成取一个终点、把 `INF` 换成 `-1`。

#### 练手题

3.1 用同一套四段骨架写出**无权图**（每条边权都是 1）的单源最短路。第 2 段的“顺序”从哪来？为什么这种顺序下每个点只会入队一次？

3.2 不看上面的表，对原稿 Bellman-Ford 的这三行各写一句“删掉会怎样”：`if not updated: break`、第 $V$ 轮那个循环、`range(n - 1)` 改成 `range(n - 2)`。

> [!success]- 提示与答案
> **3.1** 顺序来自**先进先出的队列**：BFS 一层一层往外走，第 $d$ 层的点全部出队之前，第 $d+1$ 层的点不会出队，所以一个点第一次被赋值时就是它的最短距离，之后 `dist[u] + 1 < dist[v]` 不会再成立，每个点只入队一次，时间 $O(V+E)$。边权都相等时，BFS 和 Dijkstra 都按距离非降的顺序处理点，只是同一层里的先后可以不同。
> 
> ```python
> from collections import deque
> 
> def bfs_sp(n, adj, s):
>     INF = float('inf')
>     dist = [INF] * n                         # 1 初始化
>     dist[s] = 0
>     q = deque([s])                           # 2 顺序：先进先出，一层一层
>     while q:
>         u = q.popleft()
>         for v in adj[u]:
>             if dist[u] + 1 < dist[v]:        # 3 松弛（边权都是 1）
>                 dist[v] = dist[u] + 1
>                 q.append(v)
>     return dist                              # 4 返回
> 
> assert bfs_sp(4, [[1, 2], [3], [3], []], 0) == [0, 1, 1, 2]
> ```
> 
> （已在 2000 组随机无权图上与 Floyd 对拍。）
> 
> **3.2** 删掉 `if not updated: break`：答案不变，只是不再提前结束，总跑满 $V-1$ 轮。删掉第 $V$ 轮循环：有可达负环时，函数会返回一组“看起来正常”的有限数；其实从负环出发还能走到的那些点，距离是 $-\infty$，其余点仍可能有限或不可达。改成 `range(n - 2)`：最短路恰好用 $V-1$ 条边时（例如一条链 $0\to1\to\cdots\to n-1$，边的顺序倒着给），最后一个点算不出来，紧接着的检环循环（原来的第 $V$ 轮，现在实际是第 $V-1$ 轮）还会把它误判成负环、返回 `None`。

### 4｜787 · 错误 4：限制最多 k 条边时用了原地更新

> [!question] 题目
> 原稿“错误 4”：在 LeetCode 787 里照抄普通 Bellman-Ford，直接在原数组上更新，结果偷偷用了超过 $k+1$ 条边。

#### 我犯的错

原话还原：你照抄普通 Bellman-Ford，在原数组上更新、跑 $k+1$ 轮。当时的代码原稿没有给出，推测是下面这样（和修正版只差一行复制）：

```python
for _ in range(k + 1):
    for u, v, w in flights:
        if dist[u] + w < dist[v]:          # 读写同一个 dist
            dist[v] = dist[u] + w
```

**你的修正写法正确**，3000 组随机图与按边数分层的暴力解对拍一致，官方示例也得到 700。你写的“为什么复制就能解决”三条，其实就是一个正确的归纳证明；“中转 $k$ 次 = 最多 $k+1$ 条边”的换算也对。反例同样对：边 `0→1 (100)`、`1→2 (100)`、`0→2 (500)`，$k=0$，原地更新得 200，复制得 500。

**误解的本质：以为 Bellman-Ford 的“轮数”就是“边数”。** 记 $\delta_i(s,v)$ 为“至多用 $i$ 条边”时从 $s$ 到 $v$ 的最短路，$\delta(s,v)$ 为不限边数时的最短路（如果允许负环，就取所有游走长度的下确界，可以是 $-\infty$）。把初始化看成第 0 轮的结果 $d^{(0)}$，第 $i$ 轮（$i\ge0$）结束后：

$$
\delta(s,v)\;\le\; d^{(i)}_{\text{原地}}[v]\;\le\;\delta_i(s,v),\qquad d^{(i)}_{\text{复制}}[v]=\delta_i(s,v).
$$

原地更新只保证一个**上界**：`dist` 至少和“至多 $i$ 条边”一样好，但可能更好，因为它可能已经偷偷用了更多条边。普通最短路只要这个上界，（无负环时）最后收敛到 $\delta$ 就行，所以原地更新没问题，收敛得不会更晚，往往更早；787 要的是**等式**，原地更新就错了。复制以后，本轮写进 `new` 的值本轮读不到，每一轮恰好把允许的边数上限加一，上界变成等式。

**为什么会这样想**：讲义里“第 $k$ 层 = 用了 $k$ 条边”的分层图很直观，容易以为“一轮”就是“一层”，没注意到原地更新时同一轮里会层层接力。普通 Bellman-Ford 提前收敛反而是好事，这又强化了“原地没问题”的印象。

**验算时发现的四个细节：**

1. **这个 bug 依赖边的扫描顺序，小样例可能碰巧通过。** 把反例的边改成 `[(1,2,100), (0,1,100), (0,2,500)]`，先扫 `1→2` 时 `dist[1]` 还是 `inf`，原地更新也得到 500。只有边的顺序“顺着路径”时才会接力。所以本地样例全过、提交才错，是这类 bug 的典型症状。
2. **`new = dist`（不带 `[:]`）等于没复制。** `new` 和 `dist` 指向同一个列表，实测仍然得到 200。修正有没有效，取决于是否真的创建了新对象。这和错误 1 的 `[[]] * n`、399 的 visited 共享是同一个概念（见“错误模式总表”的 A）。
3. **`dist[u] != INF` 这一行在你的 787 代码里可以省。** `float('inf') + w` 仍是 `inf`（哪怕 $w$ 为负），`inf < new[v]` 永远不成立。但如果换成整数 `INF = 10**9`，边权又可能为负，`INF + (-5) < INF` 成立，就会从不可达点“松弛”出假距离，这时必须加上这个判断。
4. **边界都对。** `src == dst`（官方约束排除了，但函数仍返回 0）；$k\ge n$ 时多跑的几轮只是数组不再变化，结果不变；不可达返回 $-1$。前两条都靠“票价为正”：没有可以反复利用的负环，原地停留最便宜，超过 $n-1$ 段也不会再变便宜。如果把题目推广到允许负票价，它们就会失效，例如加一条自环 $0\to0$ 票价 $-2$，`src = dst = 0`、预算 4 段时答案是 $-8$，不是 0。

**看到什么信号就该想到复制**：题面出现“最多 / 恰好 $k$ 条边、$k$ 站、$k$ 步、$k$ 次”，或者递推式里写着“第 $i$ 层依赖第 $i-1$ 层”。这时立刻问：**本轮写进去的值，本轮会不会被读到？** 会，就复制一份，或者改变循环方向。

##### 概念误用：层间依赖的迭代必须读旧层、写新层

**一般形式**：如果第 $i$ 层的每个值只能由第 $i-1$ 层算出来，那么能不能在同一个数组上原地覆盖，取决于“本轮刚写进去的值会不会被本轮读到”。会被读到就要双缓冲（复制一份），或者调整循环方向，保证每个旧值在被覆盖之前，所有依赖它的转移都已经读完。0-1 背包倒序就是这样：先更新大容量 $c$（它要读 $c-w$ 的旧值），再覆盖较小的 $c-w$。

| 场景 | 本轮读到新值会怎样 | 正确做法 |
|---|---|---|
| 787 / 至多 $k$ 条边 | 一轮走多条边 | 读 `dist`、写 `new` |
| 0-1 背包一维压缩 | 同一物品用两次 | 容量**倒序**遍历 |
| 完全背包一维压缩 | 正是想要的“可重复使用” | 容量**正序**遍历 |
| 生命游戏、Jacobi 迭代 | 一格读到邻居的新状态 | 两个数组轮流用 |
| BFS 按层处理 | 本层和下一层混在一起 | 先记下 `len(q)`，只弹这么多 |
| 普通 Bellman-Ford | 不会更晚收敛，往往更早，不影响最终答案 | 原地更新即可 |

背包的循环方向，讲义里有完整的不变量证明：[[MIT6006-06-Week11-动态规划Part4与计算复杂度#3. 1D 空间压缩的循环方向严密证明（为什么 0-1 逆序而完全背包正序）|第 06 篇 §2.1 第 3 点]]。787 的原地更新反例，讲义也有一个 4 个点的版本：[[MIT6006-02-Week07-Bellman-Ford与负权环#3.1 高危易错坑与最小反例清单（5 条）|第 02 篇 §3.1 陷阱二]]。

**另一种视角：给状态加一维“已用边数”。** 把每个城市拆成 $(v, j)$，$j$ 是已用的边数，$0\le j\le B$。每条航班 $u\to v$ 变成 $(u,j)\to(v,j+1)$，$0\le j<B$。$j$ 只增不减，这张分层图是 DAG，按 $j$ 一层一层松弛。只放真实航班时，第 $j$ 层的值是“**恰好**用 $j$ 段”的最低价；要得到“**至多** $j$ 段”的 $D_j$，就取前 $j$ 层的最小值，或者再加一条费用 0 的“原地”边 $(v,j)\to(v,j+1)$，表示这段额度没用。复制版 Bellman-Ford 做的正是后者：`dist` 是第 $j$ 层，`new` 是第 $j+1$ 层，`new = dist[:]` 就是那条费用 0 的原地边。这和上次反思里的“状态分层 vs 步数分层”是同一件事的两面：那里的喝酒规则只关心步数模 3，状态图有环；这里的限制是“不超过 $K$”，必须记住确切的次数，次数只增不减，状态图无环（[[MIT 6.006 最短路建模 DAG 构造与状态分层错题反思#2｜图 2 · Problem 6-4：Tipsy Tannister|上次反思第 2 节]]，练手 2.3 就是 787）。

#### 正确的思路和解法

记 $D_i(v)$ 为至多 $i$ 段航班到达 $v$ 的最低价：

$$
D_0(v)=\begin{cases}0, & v=\text{src},\\ \infty, & \text{其他},\end{cases}\qquad D_{i+1}(v)=\min\Big(D_i(v),\ \min_{(u,v,w)\in\text{flights}}\big(D_i(u)+w\big)\Big),\quad 0\le i<B.
$$

其中没有航班飞到 $v$ 时，内层最小值按空集约定为 $\infty$。

↳ 为什么对：至多 $i+1$ 段的最优行程，要么本来就至多 $i$ 段（第一项），要么删掉最后一段后是一条至多 $i$ 段的行程（第二项）。答案是 $D_B(\text{dst})$，$B=k+1$。

**方法一：复制版 Bellman-Ford（你的写法）。** `new = dist[:]` 就是第一项 $D_i(v)$，内层循环算第二项。时间 $O((k+1)(V+E))$，其中复制占 $O(V)$、扫边占 $O(E)$；空间 $O(V)$。代码就是你原稿里的 `findCheapestPrice`，或者第 3 节的 `bellman_ford_k(n, flights, src, k + 1)`。

**方法二：分层 Dijkstra。** 票价都是正数，所以也可以在状态 $(v,j)$ 上跑 Dijkstra，第一次弹出终点就是答案：

```python
import heapq

def cheapest_layered(n, flights, src, dst, k):
    adj = [[] for _ in range(n)]
    for u, v, w in flights:
        adj[u].append((v, w))
    INF = float('inf')
    best = [[INF] * (k + 2) for _ in range(n)]   # best[u][j]：恰好用 j 段到 u 的最低价
    best[src][0] = 0
    pq = [(0, src, 0)]
    while pq:
        cost, u, j = heapq.heappop(pq)
        if cost > best[u][j]:
            continue                             # 过期条目，先丢掉
        if u == dst:
            return cost                          # 第一次弹出终点就是答案
        if j == k + 1:
            continue                             # 段数已用完，不能再飞
        for v, w in adj[u]:
            if cost + w < best[v][j + 1]:
                best[v][j + 1] = cost + w
                heapq.heappush(pq, (cost + w, v, j + 1))
    return -1
```

这里**不能只按城市定案**：一条更便宜、但用了更多段的前缀，可能把段数用光；较贵、但段数少的前缀，才是唯一能继续飞到终点的那条（练手 4.3）。所以 `best` 必须按状态 $(v,j)$（城市、已用段数）记。分层 Dijkstra 只在票价非负时成立（787 的票价都是正数）。两种方法在 3000 组随机图上结果一致。

**怎么选**：787 的 $n\le100$，复制版 Bellman-Ford 代码最短、不会写错，面试首选。分层 Dijkstra 的状态有 $B\cdot V$ 个，最坏时间 $O(BE\log(BV))$，比复制版的 $O(B(V+E))$ 多一个对数因子，空间也多一维；它的优势在于终点票价低、能早早弹出终点提前结束，而不是“$k$ 很大”。

#### 以后如何避免

1. 看到“最多 / 恰好 $k$”，先把 $k$ 换算成段数 $B$，并写清是“至多 $B$ 段”还是“恰好 $B$ 段”，写在代码第一行的注释里。前者每轮复制旧层，后者每轮从全 `INF` 的新层开始（练手 4.2）。
2. 递推式里有“上一层”，就问：本轮写进去的值本轮会不会被读到？会就复制，或者改循环方向。
3. 复制一定写 `dist[:]` 或 `dist.copy()`，然后用 `new is not dist` 自查一次。
4. 自造一个“顺着路径排列边”的小反例来测，不要只用题目给的样例：这类 bug 依赖边的顺序。
5. 分层 Dijkstra 的 `visited` 或 `best` 要按“城市 + 段数”记，不能只按城市。

#### 练手题

4.1 航班按顺序给出：`[(0,1,1), (1,2,1), (2,3,1), (0,3,10), (0,2,5)]`，`src=0`、`dst=3`、`k=1`。分别手算复制版和原地更新版的结果，指出原地版用了几条边。

4.2 把 787 改成“**恰好**用 $B$ 段航班”。复制版要改哪一行？用航班 `[(0,1,1), (1,2,1), (0,2,5)]` 从 0 出发，求恰好 1、2、3 段到 2 的最低价。

4.3 航班 `[(0,1,1), (1,2,1), (0,2,5), (2,3,1)]`，`src=0`、`dst=3`、`k=1`。有人写了“每个城市只弹出一次就定案”的分层 Dijkstra，会输出什么？正确答案是多少？

4.4 0-1 背包：只有一件物品，重量 2、价值 3，容量 4。一维数组 `dp` 分别按容量正序、倒序更新，结果各是多少？哪个对？它和 787 的原地更新是什么关系？

> [!success]- 提示与答案
> **4.1** 复制版：第 1 轮从 `[0, inf, inf, inf]` 得 `[0, 1, 5, 10]`；第 2 轮读这一版，$1\to2$ 得 2，$2\to3$ 得 $5+1=6$，结果 `[0, 1, 2, 6]`，答案 **6**（$0\to2\to3$，2 段）。原地版第 1 轮就按顺序接力：`dist[1]=1`，`dist[2]=2`，`dist[3]=3`，答案 3，用了 $0\to1\to2\to3$ 共 **3 段**，超过上限 2。正确答案 6 也可以枚举验证：能到 3 且至多 2 段的路线只有 $0\to3$（10）和 $0\to2\to3$（6）。
> 
> ```python
> def inplace_k(n, edges, s, B):              # 原地更新版（错误写法）
>     dist = [float('inf')] * n
>     dist[s] = 0
>     for _ in range(B):
>         for u, v, w in edges:
>             if dist[u] + w < dist[v]:
>                 dist[v] = dist[u] + w
>     return dist
> 
> fl = [(0, 1, 1), (1, 2, 1), (2, 3, 1), (0, 3, 10), (0, 2, 5)]
> assert bellman_ford_k(4, fl, 0, 2) == [0, 1, 2, 6]    # 复制版，第 3 节
> assert inplace_k(4, fl, 0, 2)[3] == 3                 # 偷用了 3 段
> ```
> 
> **4.2** 把 `new = dist[:]` 改成 `new = [INF] * n`。复制的那一份正是“少用几段也可以”的 $D_i(v)$ 项；换成全 `INF`，本轮的值就只能来自“上一层再加一段”，变成“恰好”。到 2 的最低价：恰好 1 段 **5**（直飞），恰好 2 段 **2**（$0\to1\to2$），恰好 3 段 **`inf`**（图里没有环，凑不出 3 段）。顺带一提，恰好 2 段时 `dist[0]` 也变成 `inf`：起点不能“原地停留”。
> 
> ```python
> def exactly_B(n, edges, s, B):
>     INF = float('inf')
>     dist = [INF] * n
>     dist[s] = 0
>     for _ in range(B):
>         new = [INF] * n                     # 唯一的改动：新层从全 INF 开始
>         for u, v, w in edges:
>             if dist[u] + w < new[v]:
>                 new[v] = dist[u] + w
>         dist = new
>     return dist
> 
> fl = [(0, 1, 1), (1, 2, 1), (0, 2, 5)]
> assert [exactly_B(3, fl, 0, B)[2] for B in (1, 2, 3)] == [5, 2, float('inf')]
> assert exactly_B(3, fl, 0, 2)[0] == float('inf')
> ```
> 
> **4.3** 按城市定案的写法：弹出 $(0, 0, 0)$；弹出 $(1, 1, 1)$；弹出 $(2, 2, 2)$，城市 2 定案，但段数已经用完，不能再飞；之后 $(5, 2, 1)$ 弹出时城市 2 已定案，被跳过。终点到不了，输出 **`-1`**。正确答案是 **6**：$0\to2\to3$，先花 5 直飞 2（只用 1 段），再飞 3。便宜的前缀 $0\to1\to2$ 把段数用光了，贵的前缀反而是唯一能继续的。正文里按 `best[u][j]` 记状态的版本输出 6（它另在 3000 组随机图上与复制版对拍一致）。
> 
> ```python
> import heapq
> 
> def cheapest_city_once(n, flights, src, dst, k):   # 错误写法：每个城市只弹出一次
>     adj = [[] for _ in range(n)]
>     for u, v, w in flights:
>         adj[u].append((v, w))
>     done = set()
>     pq = [(0, src, 0)]
>     while pq:
>         cost, u, j = heapq.heappop(pq)
>         if u in done:
>             continue
>         done.add(u)
>         if u == dst:
>             return cost
>         if j == k + 1:
>             continue
>         for v, w in adj[u]:
>             if v not in done:
>                 heapq.heappush(pq, (cost + w, v, j + 1))
>     return -1
> 
> fl = [(0, 1, 1), (1, 2, 1), (0, 2, 5), (2, 3, 1)]
> assert cheapest_city_once(4, fl, 0, 3, 1) == -1
> assert cheapest_layered(4, fl, 0, 3, 1) == 6       # 正文的按状态版
> assert bellman_ford_k(4, fl, 0, 2)[3] == 6
> ```
> 
> **4.4** 正序（`for c in range(2, 5)`）：`dp[2] = 3`，接着 `dp[4] = dp[2] + 3 = 6`，读到了本轮刚写的 `dp[2]`，同一件物品用了两次，**错**。倒序（`for c in range(4, 1, -1)`）：先算 `dp[4] = dp[2] + 3 = 3`，此时 `dp[2]` 还是旧值 0；再算 `dp[2] = 3`，结果 **3**，对。这和 787 是同一原理：0-1 背包每件物品只能用一次，相当于“这一轮只能多加一件”；倒序让被读的 `dp[c - w]` 总是旧层的值，作用和 787 的复制一样。完全背包允许重复，正好要正序。
> 
> ```python
> def one_item(caps):                         # 重量 2、价值 3，容量 4
>     dp = [0] * 5
>     for c in caps:
>         dp[c] = max(dp[c], dp[c - 2] + 3)
>     return dp[4]
> 
> assert one_item(range(2, 5)) == 6           # 正序：同一件用了两次
> assert one_item(range(4, 1, -1)) == 3       # 倒序：对
> ```

---

## 第 2 部分：LeetCode 399

> [!question] 题目：LeetCode 399 除法求值（Evaluate Division，题面由编者补写）
> 给一组变量对 `equations[i] = [A_i, B_i]` 和实数数组 `values`，表示方程 $A_i / B_i = \text{values}[i]$，每个 $A_i$、$B_i$ 是代表一个变量的字符串。再给一组查询 `queries[j] = [C_j, D_j]`，求 $C_j / D_j$。返回所有查询的答案；某个答案无法确定时返回 `-1.0`。输入保证合法：方程之间没有矛盾，查询不会出现除以 0。没有在 `equations` 里出现过的变量是未定义的，涉及它的查询答案无法确定。
> 
> 约束：方程和查询各 1–20 个；变量名长 1–5，由小写字母和数字组成；$0<\text{values}[i]\le 20$。
> 
> 示例：`equations = [["a","b"],["b","c"]]`，`values = [2.0, 3.0]`，`queries = [["a","c"],["b","a"],["a","e"],["a","a"],["x","x"]]`，答案 `[6.0, 0.5, -1.0, 1.0, -1.0]`。

> [!note]- 原稿图 4–图 6（399 部分从图 4 下半页开始；图 4 已在第 1 部分嵌入）
> ![[mit6006-lc787-399-page-05.jpg|600]]
> ![[mit6006-lc787-399-page-06.jpg|600]]

**建图**：每个变量是一个结点；方程 $a/b=v$ 拆成两条有向边 $a\xrightarrow{v}b$ 和 $b\xrightarrow{1/v}a$。沿一条路径把边权连乘，中间变量全部约掉：

$$
\frac{c}{d}=\frac{x_0}{x_1}\cdot\frac{x_1}{x_2}\cdots\frac{x_{m-1}}{x_m}=\prod_{i=1}^{m}w(x_{i-1},x_i),\qquad x_0=c,\ x_m=d.
$$

方程组没有矛盾，所以同一连通分量里任意两条路径的乘积相同，找到**任意一条**路径就行。原稿用的 `point` 是 dict 套 dict，`point[a][b]` 就是 $a/b$。原稿没有给建图代码，推测是：

```python
point = {}
for (a, b), v in zip(equations, values):
    point.setdefault(a, {})[b] = v          # setdefault：a 不在 point 里就先放一个空 dict，再返回 point[a]
    point.setdefault(b, {})[a] = 1.0 / v
```

这里故意用普通 dict 加 `setdefault`，不用 `defaultdict`：`defaultdict` 在“只是读一下”时也会插入新键，原因见第 8 节。注意每条方程都建了两个方向，所以这张图**必然有环**（$a\to b\to a$）。这一点决定了第 5 节的错误为什么会无限往返。

### 5｜399 · 错误 1：每层递归都新建 visited

> [!question] 题目
> 原稿 399 “错误 1”：每层递归都新建 visited，访问记录不共享，导致超时。

#### 我犯的错

原话还原：

```python
def dfs(source, end):
    path = set(source)
    ...
```

`path` 是 `dfs` 的局部变量。Python 每调用一次函数，就新建一个栈帧（这次调用独立的一套局部变量），函数体里的 `path = set(source)` 也随之新建一个集合。先只看单字母变量名，这时 `set(source)` 恰好等于 `{source}`（多字母名字还有第 6 节的问题）。即便如此，`path` 也只能挡住“回到自己”，挡不住“回到父结点”：从 $a$ 走到 $b$，$b$ 的 `path` 里只有 $b$，于是又走回 $a$，如此往返。DFS 走的不再是简单路径，而是任意游走。

**后果（实测）**：方程 $a/b=2$、$x/y=3$，查询 $a/x$。两点不连通，搜索永远找不到终点，在 $a$、$b$ 之间无限递归。本地 Python 默认递归上限是 1000，会抛 `RecursionError`；你在 LeetCode 上看到的是超时，推测是平台调高了递归上限，所以先撞上了时间限制；也可能是原代码被 `...` 省略的部分和错误 3 的“调用两次”叠在一起，或者记忆里把运行错误和超时统称了。不管哪种，根源是同一个 bug。只要搜索还能反复进入一个没被挡住的环，**查不到**的查询（例如两点不连通）就可能无限递归；能查到的查询可能碰巧先找到终点而返回。变量根本不在图里时，用普通 dict 建图甚至会先在 `point[source]` 抛 `KeyError`（第 8 节）。

**你的修正正确**：把 `visited` 从外面传进来，所有递归共用同一个集合；“每个查询用一个新的 `visited`”也对。如果多个查询共用一个 `visited`，后面的查询会被前面留下的标记挡住（练手 5.3）。

**误解的本质**：没分清“函数体”和“一次搜索”。在函数体里建一个集合，并不等于“这次搜索有一个集合”；对象只有被**传进**下一层调用，或者放在**外层**（闭包、`self`），各层才能看到同一个。这和 [[CS61A 06 Efficiency 闭包与作用域错题]] 里“调用 `f(x)` 时，参数名指向 `x` 所指的同一个对象；在函数里重新赋值只改局部名字”是同一个知识点。

**看到什么信号就该检查**：图是双向的或者有环（399 每条方程建两个方向，必然有环），而 `visited` 是在 `dfs` 函数体里新建的。这种写法一定有问题。

##### 概念误用：哪些状态跨递归共享，哪些按查询隔离

**一般形式**：先给每个状态定一个“寿命”，再决定把它放在哪里。

| 状态 | 寿命 | 放在哪里 | 回溯时要不要撤销 |
|---|---|---|---|
| 可达性搜索的 `visited`（399、岛屿数量、克隆图） | 一次查询 | 查询入口新建，参数或闭包传给各层 | 不要 |
| 枚举简单路径的 `on_path`（全部路径、最长简单路径、单词搜索、全排列） | 当前这条路径 | 参数或闭包 | **要**：返回前 `remove` |
| 只依赖参数的记忆化表 | 整个程序 | 外层字典或 `@lru_cache` | 不要 |
| 图本身 `point` | 整个程序 | 外层 | 只读 |

**399 为什么不用 `remove`**：399 只问“能不能到、乘积是多少”。可达性搜索中，一个点被访问过一次，从它出发能到的地方就都试过了，永久标记是对的；方程组又没有矛盾，任何一条路径的乘积都相同，不需要换一条路再试。只有当答案**依赖具体走哪条路**时（数所有简单路径、求最长简单路径、单词搜索里同一格不能重复用），才要在返回前把自己从 `visited` 里删掉，让别的路径还能经过它（练手 5.2）。注意“方程组可能矛盾”不属于这一类：检测矛盾时可以永久保留每个点算出的值，再逐条检查没走过的边是否一致，同样不需要回溯（练手 9.2）。

**三种共享写法**：作为参数传下去（你的写法）；放在闭包里（下面的写法，对集合调用 `add` 不需要 `nonlocal`，因为没有给名字重新赋值）；放在 `self` 上。三种都对，选一种固定下来。

#### 正确的思路和解法

用闭包把 `visited` 放在查询这一层，递归函数只管搜索：

```python
def query(source, end):
    visited = set()                     # 这次查询的访问记录：入口新建一次
    def dfs(u):
        if u == end:
            return 1.0
        visited.add(u)                  # 各层改的是同一个集合
        for v, w in point[u].items():
            if v not in visited:
                r = dfs(v)
                if r != -1.0:
                    return w * r
        return -1.0
    return dfs(source)
```

（调用前还要先判断两端是否在图中，见第 8 节；完整版本见第 9 节。）

#### 以后如何避免

1. 写递归前，在注释里列出每个状态的寿命：一次查询、当前路径、整个程序。
2. `visited = set()` 只能出现在查询入口，不能出现在递归函数体的第一行。
3. 问一句“答案依赖具体路径吗”：依赖就回溯（`remove`），不依赖就永久标记。
4. 有环图上的 DFS，先用一个“查不到”的查询测一次，看会不会无限递归。

#### 练手题

5.1 无向图 `G = {0: [1], 1: [0], 2: []}`，下面的函数判断 $u$ 能否到 $t$。调用 `reach_bad(0, 2)` 会怎样？改正它。

```python
def reach_bad(u, t):
    seen = set()
    seen.add(u)
    if u == t:
        return True
    for v in G[u]:
        if v not in seen and reach_bad(v, t):
            return True
    return False
```

5.2 无向图 `G = {0: [1, 2], 1: [0, 2, 3], 2: [0, 1, 3], 3: [1, 2]}`，数从 0 到 3 的**简单路径**条数。写一个 DFS，分别在“返回前 `remove`”和“不 `remove`”两种情况下运行，结果各是多少？哪个对？

5.3 方程 $a/b=2$、$b/c=3$、$c/d=4$，依次查询 $a/d$、$c/a$。按原稿的修正版 DFS（先判断 `if end in point[source]` 那一版）手算：如果所有查询**共用一个** `visited`，两个答案各是多少？

> [!success]- 提示与答案
> **5.1** 每次调用都新建 `seen`，从 0 走到 1，1 的 `seen` 里只有 1，又走回 0，无限往返，抛 `RecursionError`。改法是从外面传入同一个集合：
> 
> ```python
> G = {0: [1], 1: [0], 2: []}
> 
> def reach(u, t, seen):
>     if u == t:
>         return True
>     seen.add(u)
>     for v in G[u]:
>         if v not in seen and reach(v, t, seen):
>             return True
>     return False
> 
> assert reach(0, 2, set()) is False and reach(0, 1, set()) is True
> ```
> 
> **5.2** 简单路径有 4 条：$0\text{-}1\text{-}3$、$0\text{-}2\text{-}3$、$0\text{-}1\text{-}2\text{-}3$、$0\text{-}2\text{-}1\text{-}3$。
> 
> ```python
> G = {0: [1, 2], 1: [0, 2, 3], 2: [0, 1, 3], 3: [1, 2]}
> 
> def count_paths(u, t, visited, undo):
>     if u == t:
>         return 1
>     visited.add(u)
>     total = 0
>     for v in G[u]:
>         if v not in visited:
>             total += count_paths(v, t, visited, undo)
>     if undo:
>         visited.remove(u)               # 回溯：让别的路径还能经过 u
>     return total
> 
> assert count_paths(0, 3, set(), True) == 4
> assert count_paths(0, 3, set(), False) == 2
> ```
> 
> 带 `remove` 得 **4**，对；不带得 2：走完 $0\to1\to\cdots$ 以后 1、2 都被永久标记，回到 0 再试 $0\to2$ 时，2 已经“访问过”了。枚举路径要回溯，可达性不用。（已用代码核对。）
> 
> **5.3** 第一个查询 $a/d$ 得 **24**，搜索途中 $a$、$b$ 被加进 `visited`（$c$ 处直接查到了 $d$，$c$ 本身没被加进去）。第二个查询 $c/a$：$c$ 的邻居 $b$ 已被标记，$d$ 的邻居 $c$ 刚被标记，走不出去，得 **`-1.0`**，正确答案是 $\frac16$。每个查询新建一个 `set()` 就对了。如果按本节正文 `if u == end` 的写法，第一次查询后 `visited = {a, b, c}`，第二次查询同样因为 $b$ 已标记、走到 $d$ 又回不到别处而得 `-1.0`。
> 
> ```python
> point = {}
> for (a, b), v in zip([("a", "b"), ("b", "c"), ("c", "d")], [2.0, 3.0, 4.0]):
>     point.setdefault(a, {})[b] = v
>     point.setdefault(b, {})[a] = 1.0 / v
> 
> def dfs(source, end, visited):              # 原稿的修正版 DFS
>     if source not in point or end not in point:
>         return -1.0
>     if end in point[source]:
>         return point[source][end]
>     visited.add(source)
>     for pt, w in point[source].items():
>         if pt not in visited:
>             r = dfs(pt, end, visited)
>             if r != -1.0:
>                 return w * r
>     return -1.0
> 
> shared = set()
> assert dfs("a", "d", shared) == 24.0 and shared == {"a", "b"}
> assert dfs("c", "a", shared) == -1.0               # 被上一个查询的标记挡住
> assert abs(dfs("c", "a", set()) - 1 / 6) < 1e-12   # 新建 visited 就对了
> ```

### 6｜399 · 错误 2：set(source) 把字符串拆成单个字符

> [!question] 题目
> 原稿 399 “错误 2”：`set('ab')` 得到的是 `{'a', 'b'}`，不是 `{'ab'}`；变量名有多个字母时，访问记录就错了。

#### 我犯的错

原话还原：`visited = set(source)`，本意是“建一个只含 `source` 的集合”。

**你的修正写法正确**：实测 `set('ab') == {'a', 'b'}`；`{source}` 得到只含一个元素的集合；空集合要写 `set()`，`type({})` 是 `dict`。

**误解的本质**：把 `set(x)` 读成“把 $x$ 放进一个集合”，实际意思是“把 $x$ **迭代出来的每个元素**放进集合”。字符串在 Python 里可以迭代，迭代出来的是一个个字符。

**为什么会这样想**：类比 `int('3')`、`str(3)` 这类“转换”函数的直觉；再加上 LeetCode 样例的变量名多半是单个字母，`set('a') == {'a'}` 碰巧成立，bug 一直潜伏。可 399 的约束允许变量名长 1–5，不能指望测试里只有单字母变量。

**后果**：对多字母变量，`visited` 里装的是单个字符。名字恰好是其中一个字符的变量会被误判为“已访问”，而 `source` 本身反而没记上。在原稿的旧代码里，它和错误 1 叠在一起，很难单独看出来（练手 6.2 把它单独拎出来）。

**看到什么信号就该停下**：构造函数的参数是一个结点名或字符串，而你想要的是“只含这一个元素”。

##### 概念误用：接受可迭代对象的构造函数会把字符串逐字符展开

| 写法 | 结果 | 想要“只含 `'ab'`”应写 |
|---|---|---|
| `set('ab')` | `{'a', 'b'}` | `{'ab'}` 或 `set(['ab'])` |
| `list('ab')` | `['a', 'b']` | `['ab']` |
| `tuple('ab')` | `('a', 'b')` | `('ab',)`（逗号不能省，`('ab')` 就是字符串 `'ab'`） |
| `frozenset('ab')` | `frozenset({'a', 'b'})` | `frozenset(['ab'])` |
| `dict.fromkeys('ab', 0)` | `{'a': 0, 'b': 0}` | `{'ab': 0}` |
| `Counter('ab')`（`from collections import Counter`） | `Counter({'a': 1, 'b': 1})` | `Counter(['ab'])` |
| `{}` | 空字典 | 空集合写 `set()` |

**一般形式**：凡是参数写成 `iterable` 的构造函数，都会把传进去的东西迭代一遍。传字符串就是逐字符；想要单个元素，就用字面量 `{x}`、`[x]`、`(x,)`，或者先包一层列表。

#### 正确的思路和解法

```python
visited = {source}       # 只含 source 一个元素
visited = set()          # 空集合，再 visited.add(source)
```

第 9 节的完整写法用的是后者：入口 `set()`，进入结点时 `add`。

#### 以后如何避免

1. 建集合时，有初始元素用 `{x}`，没有就用 `set()`；不写 `set(变量)`，除非这个变量本来就是一组元素。
2. 自测用例里至少放一个多字母变量名，比如 `"ab"`、`"x1"`。
3. 写 `tuple` 字面量时检查单元素的逗号。

#### 练手题

6.1 不运行，写出下面每个表达式的值：`set('abc')`、`{'abc'}`、`list('ab')`、`tuple('ab')`、`('ab')`、`dict.fromkeys('ab', 0)`、`Counter('aab')`、`set(['ab'])`、`type({})`。

6.2 方程 `ab / b = 2`、`b / c = 3`（变量名是 `"ab"`、`"b"`、`"c"`，`ab` 是一个变量，不是乘积），查询 `ab / c`。下面的代码已经修好了错误 1（共享 `visited`），只剩 `set(source)`。输出是多少？正确答案是多少？

```python
def solve(point, source, end):
    visited = set(source)
    def dfs(u):
        if end in point[u]:
            return point[u][end]
        visited.add(u)
        for v, w in point[u].items():
            if v not in visited:
                r = dfs(v)
                if r != -1.0:
                    return w * r
        return -1.0
    return dfs(source)
```

> [!success]- 提示与答案
> **6.1** `{'a', 'b', 'c'}`；`{'abc'}`；`['a', 'b']`；`('a', 'b')`；`'ab'`（括号只是分组，不是元组）；`{'a': 0, 'b': 0}`；`Counter({'a': 2, 'b': 1})`；`{'ab'}`；`<class 'dict'>`。（已用代码核对。）
> 
> **6.2** `visited` 一开始是 `{'a', 'b'}`。从 `"ab"` 出发，`"c"` 不是直接邻居；唯一的邻居 `"b"` 已经在 `visited` 里，被跳过，输出 **`-1.0`**。令 $z$ 表示变量 `"ab"`，正确答案 $\frac{z}{c}=\frac{z}{b}\cdot\frac{b}{c}=2\times3=$ **6.0**，第 9 节的完整写法输出 6.0。如果变量名都是单字母，这个 bug 根本不会出现。
> 
> ```python
> point = {"ab": {"b": 2.0}, "b": {"ab": 0.5, "c": 3.0}, "c": {"b": 1 / 3}}
> assert solve(point, "ab", "c") == -1.0
> assert calcEquation([["ab", "b"], ["b", "c"]], [2.0, 3.0], [["ab", "c"]]) == [6.0]   # 第 9 节
> ```

### 7｜399 · 错误 3：同一个递归调用了两次

> [!question] 题目
> 原稿 399 “错误 3”：先调用一次 `dfs(pt, end)` 判断是不是 `-1`，`return` 时又调用一次，每多一层计算量就翻倍。

#### 我犯的错

原话还原：

```python
if dfs(pt, end) != -1:
    return times * dfs(pt, end)
```

**你对复杂度的判断是对的。** 在一条单向链 $x_0\to x_1\to\cdots\to x_m$ 上查 $x_0/x_m$，每层调用两次下一层，总调用次数满足 $T(m)=1+2\,T(m-1)$、$T(1)=1$，所以

$$
T(m)=2^{m}-1.
$$

实测 $m=1,\dots,11$ 都吻合，$m=20$ 时调用了 1048575 次。修正写法 `r = dfs(...)` 只调用一次、复用结果，也对。

**你没提到、但更严重的后果（实测）：修好了错误 1、却保留调用两次，答案会错。** 链 $a\text{-}b\text{-}c\text{-}d\text{-}e$，比值依次为 2、3、4、5，查询 $a/e$，正确答案 $120$，“共享 `visited` + 调用两次”的版本返回 **$-2.0$**。过程是这样的（按原稿修正版的 `if end in point[source]` 写法，只把递归改回调用两次）：第一次调用 `dfs(b)` 一路往下走，把 $b$、$c$ 加进了 `visited`（$d$ 直接查到邻居 $e$ 就返回了，没有进 `visited`）；第二次调用 `dfs(b)` 时，$b$ 的邻居 $a$、$c$ 都已标记，走不通，返回 $-1$；于是 $a$ 返回 $2\times(-1)=-2$。递归函数修改了共享状态，“再调一次”和“复用上次的返回值”就不再等价。

**误解的本质**：把递归调用当成“查一个值”，以为它很便宜、调用几次结果都一样。其实它是**一次完整的搜索**：有开销，还可能改动共享状态。

**为什么会这样想**：数学里写两遍 $f(x)$ 不花代价；`if f(): return g(f())` 读起来又很顺。这不是第一次了：[[LeetCode 230, 124, 295 算法练习复盘#02　最大路径和：你想对了路径形状，超时发生在计算次数上|LeetCode 124 的复盘]]里，超时也发生在同一子问题被反复计算上。这是一个**反复出现**的模式。

**看到什么信号就该改**：同一个表达式 `f(args)` 在一个函数里出现两次；或者 `if` 条件和 `return` 里各调用了一次同一个函数。

##### 概念误用：递归调用是一次完整的计算，可能有副作用

**一般形式**：每次调用对下一层调用 $c$ 次，递归深度为 $h$，第 $d$ 层就有 $c^{d}$ 次调用，逐层加起来共 $1+c+\cdots+c^{h}$ 次（$c=1$ 时是 $h+1$，$c\ge2$ 时是 $\Theta(c^{h})$）；总时间还要乘上每次调用自身做的工作。只要函数会修改共享状态，重复调用还可能改变结果。

应对分两层：

1. **同一层里重复**：调用一次，存下返回值。只要你本来就是想复用第一次的结果，这样改总是安全的。
2. **不同分支之间重复**（例如斐波那契里 $f(n-2)$ 被 $f(n)$ 和 $f(n-1)$ 都用到）：用记忆化，`@lru_cache` 或手写字典。但记忆化只适用于**结果只依赖参数**的纯函数。399 的 `dfs(source, end, visited)` 结果还依赖 `visited`：直接加 `@lru_cache` 会报 `TypeError: unhashable type: 'set'`；把 `visited` 改成全局变量来绕开，缓存又会忽略它，返回错误的旧结果。

#### 正确的思路和解法

```python
r = dfs(pt, end, visited)     # 只调用一次
if r != -1.0:
    return w * r
```

#### 以后如何避免

1. 写完递归函数，在函数体里搜一遍函数名：同一组参数出现两次，就改成存变量。
2. 递归函数如果改了外面的状态（`visited.add`、`append`），在函数名旁边注释“有副作用”，提醒自己不能重复调用、不能直接记忆化。
3. 估算调用次数：逐层把调用次数加起来（每次调用分出 $c$ 个、深度 $h$，就是 $1+c+\cdots+c^{h}$），再乘每次调用的工作量，看是不是可接受。

#### 练手题

7.1 单向链 $x_0\to x_1\to\cdots\to x_m$（只有正向边，所以不需要 `visited`），用“调用两次”的写法查 $x_0/x_m$。用计数器验证总调用次数是 $2^m-1$。

7.2 链 $a\text{-}b\text{-}c\text{-}d\text{-}e$（双向建图），比值 2、3、4、5。按原稿的修正版 DFS（先判断 `if end in point[source]` 那一版），只把递归改回“调用两次”，在“共享 `visited` + 调用两次”的写法下手推 $a/e$ 的返回值。

7.3 下面三个函数，哪个可以直接加 `@lru_cache`？(a) `fib(n)`，写成 `fib(n - 1) + fib(n - 2)`；(b) 399 的 `dfs(source, end, visited)`；(c) 网格从 $(i,j)$ 走到右下角的路径数 `ways(i, j)`，只能向右或向下。

> [!success]- 提示与答案
> **7.1**
> 
> ```python
> def count_calls(m):
>     point = {f"x{i}": {f"x{i+1}": 2.0} for i in range(m)}
>     point[f"x{m}"] = {}
>     cnt = 0
>     def dfs(s, t):
>         nonlocal cnt                    # 给 cnt 重新赋值，所以要 nonlocal
>         cnt += 1
>         if t in point[s]:
>             return point[s][t]
>         for p, w in point[s].items():
>             if dfs(p, t) != -1:
>                 return w * dfs(p, t)    # 第二次调用
>         return -1.0
>     dfs("x0", f"x{m}")
>     return cnt
> 
> assert [count_calls(m) for m in range(1, 6)] == [1, 3, 7, 15, 31]
> assert count_calls(20) == 2 ** 20 - 1
> ```
> 
> 顺带对比第 5 节：对集合 `visited.add(u)` 不需要 `nonlocal`，对整数 `cnt += 1` 需要，因为后者是给名字重新赋值。
> 
> **7.2** 返回 **$-2.0$**（正确值 120）。$a$ 加入 `visited` 后，第一次调用 `dfs(b)`：$b$ 加入，$b$ 两次调用 `dfs(c)`；每次 $c$ 都加入 `visited`（第二次是重复加入），再两次调用 `dfs(d)`，$d$ 直接查到 $d/e=5$，所以 $d$ 从没进过 `visited`，$c$ 两次都返回 $4\times5=20$，$b$ 返回 $3\times20=60$。回到 $a$：第一次结果 $60\ne-1$，于是**第二次**调用 `dfs(b)`。此时 `visited = {a, b, c}`，$b$ 的邻居 $a$、$c$ 都已标记，走不通，返回 $-1$，$a$ 返回 $2\times(-1)=-2$。注意出错的是最外层的第二次调用：内层 $c$ 的第二次调用碰巧没出错，只是因为 $d$ 靠“直接邻居”提前返回、没被标记。
> 
> ```python
> point = {}
> for (a, b), v in zip([("a", "b"), ("b", "c"), ("c", "d"), ("d", "e")], [2.0, 3.0, 4.0, 5.0]):
>     point.setdefault(a, {})[b] = v
>     point.setdefault(b, {})[a] = 1.0 / v
> 
> def dfs_twice(source, end, visited):        # 修正版，但递归调用了两次
>     if source not in point or end not in point:
>         return -1.0
>     if end in point[source]:
>         return point[source][end]
>     visited.add(source)
>     for pt, w in point[source].items():
>         if pt not in visited:
>             if dfs_twice(pt, end, visited) != -1.0:
>                 return w * dfs_twice(pt, end, visited)
>     return -1.0
> 
> assert dfs_twice("a", "e", set()) == -2.0
> ```
> 
> **7.3** (a) 可以，纯函数、参数可哈希，加上以后从指数级降到 $O(n)$。(b) 不可以：`visited` 是集合，不可哈希，直接报 `TypeError`；而且结果依赖 `visited` 的内容，不是纯函数。(c) 可以，`ways(i, j)` 只依赖 $(i,j)$。要拿到 $O(\text{行数}\times\text{列数})$ 的保证，网格要固定，每个状态的结果要一直缓存到算完：写 `@cache` 或 `@lru_cache(maxsize=None)`；`@lru_cache` 默认只留 128 个结果，网格大了会被淘汰、重新计算。这里把每次加法按单位成本计。（(b) 的 `TypeError` 已用代码核对。）

### 8｜399 · 错误 4：没有提前判断终点是否在图里

> [!question] 题目
> 原稿 399 “错误 4”：`end` 根本不在图中时，结果肯定是 `-1`，没必要先把整张图搜一遍。

#### 我犯的错

原话还原：你在修正版里补了一行 `if source not in point or end not in point: return -1.0`，理由是“没必要先把整张图搜一遍”。

**你的判断对，而且这一行首先关系到正确性，其次才是效率。** 验算发现：

- `point` 是普通 dict 时，`source` 不在图中，访问 `point[source]` 直接抛 `KeyError`（实测 `KeyError: 'z'`）。
- `point` 是 `defaultdict` 时，访问 `point[source]` 会**悄悄插入**一个新键，污染整张图：实测查一次 $z/z$ 之后，`'z' in point` 变成 `True`。后面的查询如果有“自己除以自己返回 1.0”的基例，未定义的变量 $z$ 就会被答成 1.0（练手 8.1）。

原稿没有给建图代码，不确定 `point` 是哪一种，两种后果都可能（见“待确认”）。

**一个小改进（不算错）**：这个判断写在 `dfs` 里，每一层递归都会再查一次。其实只需要在查询入口判断一次；递归到更深层时，`source` 是从图里走出来的，必然在图中。

**修正版里的一处隐藏边界：自己除以自己（$a/a$）。** 你的修正版里没有写 `if source == end: return 1.0`，乍一看容易以为查询 $a/a$ 会返回 $-1.0$。实测 $a$ 在图中时，代码从 $a$ 走到某个邻居 $b$，在 $b$ 处发现 $a$ 是直接邻居，绕回来返回 $w\cdot\frac1w$。多数比值下正好是 1.0；但比值为 1.9 时，`1.9 * (1 / 1.9)` 得到 `0.9999999999999999`（LeetCode 判题允许这点误差，但不够干净）。$x$ 不在图中时，$x/x$ 正确返回 $-1.0$。更清楚的写法是在“是否在图中”的判断**之后**加一行 `if source == end: return 1.0`，顺序不能反（练手 8.1）。

**看到什么信号就该先判无解**：题面写着“未出现的变量返回 $-1$”，或者查询里的结点可能根本不在输入中。

##### 概念误用：先做廉价的无解判定，按键取值前先查键

**一般形式**：搜索之前，先把能廉价判定的情况处理掉（$O(1)$ 的查表，或者顶多扫一遍输入），再展开 $O(V+E)$ 的搜索；按键取值之前，先用 `in` 检查键是否存在。对 `defaultdict`，**读取也会写入**：`d[k]` 在 $k$ 不存在时会插入默认值，只有 `k in d` 和 `d.get(k)` 不会。

| 题目 | 廉价的无解判定 | 代价 |
|---|---|---|
| 399 | 任一变量不在图中 → $-1.0$；两端相同且在图中 → $1.0$ | 字典查键，平均 $O(1)$ |
| 787 | `src == dst` → 0（官方约束已排除）；否则 `dst` 没有入边 → $-1$ | 前者 $O(1)$；后者从 `flights` 查要扫一遍 $O(E)$，已维护入度表才是 $O(1)$ |
| 一般单源最短路 | 起点不在图中；起点不等于终点且终点没有入边 | 同上；一般的“不可达”无法 $O(1)$ 判定，要靠搜索 |

#### 正确的思路和解法

```python
for a, b in queries:
    if a not in point or b not in point:   # 先判无解，不碰 point[a]
        answer.append(-1.0)
    else:
        answer.append(dfs(a, b, set()))    # dfs 第一行：if source == end: return 1.0
```

#### 以后如何避免

1. 每道题动笔前，列出所有能廉价判定的输入：结点不存在、起点等于终点、终点没有入边，并写清每一条的代价。
2. 用 `defaultdict` 时，所有“只是看看”的地方都写 `k in d` 或 `d.get(k)`，不写 `d[k]`。
3. 把无解判定放在查询入口，递归函数只处理“两端都在图中”的情况。

#### 练手题

8.1 建图用 `point = defaultdict(dict)`，方程只有 $a/b=2$。DFS 的开头是：

```python
if source not in point or end not in point:
    return -1.0
if source == end:
    return 1.0
```

先查询 $z/z$，得多少？如果程序别处有一行 `point["z"]`（比如调试时打印了一下），再查 $z/z$ 呢？如果把两个 `if` 的顺序反过来，第一次查询 $z/z$ 又得多少？

8.2 对 787 写出入口的提前无解判定，说明为什么“`dst` 没有入边就返回 $-1$”是对的，以及这一步的代价。

> [!success]- 提示与答案
> **8.1** 第一次：$z$ 不在图中，返回 **$-1.0$**，正确。执行 `point["z"]` 之后，`defaultdict` 插入了 `point["z"] = {}`，`'z' in point` 为真，于是通过第一个判断、命中 `source == end`，返回 **1.0**，错了：$z$ 是未定义变量。两个 `if` 顺序反过来时，第一次查询就直接返回 **1.0**，同样错。所以：自查询基例必须放在“是否在图中”之后；`defaultdict` 上只用 `in` 检查。（已用代码核对。）
> 
> **8.2**
> 
> ```python
> def quick_reject(flights, src, dst):
>     if src == dst:
>         return 0
>     if all(v != dst for _, v, _ in flights):
>         return -1
>     return None                             # 判不了，交给松弛
> 
> assert quick_reject([(0, 1, 5)], 0, 2) == -1
> assert quick_reject([(0, 1, 5)], 1, 1) == 0
> assert quick_reject([(0, 1, 5)], 0, 1) is None
> ```
> 
> 起点不等于终点时，任何到达 `dst` 的路线，最后一段航班都要以 `dst` 为终点；没有这样的航班，就不存在路线。所以 `src == dst` 必须先判，顺序不能反。从 `flights` 检查要扫一遍，代价是 $O(E)$，不是 $O(1)$；已经维护了入度表才是 $O(1)$。它通常比 $k+1$ 轮松弛便宜，但 $k=0$ 时只跑一轮松弛，两者同阶，省不了什么。787 的约束已排除 `src == dst`，写上它是为了让函数在约束之外也正确。

### 9｜399 · 修正后的完整 DFS 与四种解法对照

> [!question] 题目
> 原稿 399 末尾“修正后的完整 DFS”是否正确？除了 DFS，这道题还有哪些解法，各适合什么场合？

#### 我犯的错

未出错，供参考。

你的修正版**整体正确**。官方示例 `[["a","b"],["b","c"]]`、`[2.0, 3.0]` 上，五个查询依次返回 `[6.0, 0.5, -1.0, 1.0, -1.0]`，和标准答案一致；两点不连通时返回 $-1.0$；在随机生成的非空一致方程组上与带权并查集、Floyd 对拍一致（审计时独立生成的 1500 组、约 4 万个查询也与精确分数算出的真值一致）。四个错误的修正都在里面：`visited` 从外面传入、用的是 `set()`、递归只调用一次、入口判断两端是否在图中。

需要补的只有第 8 节说的两点：自查询最好显式返回 1.0；“是否在图中”的判断可以挪到查询入口。递归深度最多是变量个数，本题至多 40 个变量，不会碰到递归上限；变量更多时要改成迭代写法。

#### 正确的思路和解法

把四个修正和两点补充合在一起，推荐写法如下：

```python
def calcEquation(equations, values, queries):
    point = {}
    for (a, b), v in zip(equations, values):
        point.setdefault(a, {})[b] = v
        point.setdefault(b, {})[a] = 1.0 / v

    def dfs(source, end, visited):          # 调用前已保证 source、end 都在图中
        if source == end:
            return 1.0
        visited.add(source)
        for pt, w in point[source].items():
            if pt not in visited:
                r = dfs(pt, end, visited)    # 只调用一次，结果存下来
                if r != -1.0:
                    return w * r
        return -1.0

    answer = []
    for a, b in queries:
        if a not in point or b not in point:  # O(1) 无解判定，入口只做一次
            answer.append(-1.0)
        else:
            answer.append(dfs(a, b, set()))   # 每个查询一个新的 visited
    return answer
```

和你的版本相比，去掉了“`end` 是否为直接邻居”的判断：`source == end` 的基例已经覆盖它（走到 `end` 时返回 1.0，上一层乘上边权），自查询也直接得到精确的 1.0（比值 1.9 的例子也是 `1.0`）。时间：建图 $O(E)$，每次查询最坏 $O(V+E)$。

##### 四种解法对照

| 解法 | 代码量 | 单次查询 | 什么时候选 |
|---|---|---|---|
| DFS（递归） | 最短 | $O(V+E)$ | 查询少、图小，面试首选，写得最快 |
| BFS（队列里带着乘积） | 稍长 | $O(V+E)$ | 图可能很深、怕递归上限时；讲义写法见 [[MIT6006-02-Week07-Bellman-Ford与负权环]] 的经典应用 ③ |
| 带权并查集 | 中等 | 练手 9.1 只做路径压缩，均摊 $O(\log V)$；再加按大小合并可到 $O(\alpha(V))$ | 查询很多，或者方程是一条条动态加进来的 |
| Floyd（传递闭包） | 短 | 预处理 $O(V^3)$，之后 $O(1)$ | 变量少（几十个）、查询极多，想一次算出所有两两比值 |

Floyd 写法如下，`r[i][j]` 就是 $i/j$，按“中转变量 $k$”逐个扩充：

```python
def calc_floyd(equations, values, queries):
    r = {}
    for (a, b), v in zip(equations, values):
        r.setdefault(a, {a: 1.0})[b] = v
        r.setdefault(b, {b: 1.0})[a] = 1.0 / v
    for k in r:
        for i in r:
            if k in r[i]:                    # 已知 i/k
                for j in list(r[k]):         # 已知 k/j
                    if j not in r[i]:
                        r[i][j] = r[i][k] * r[k][j]
    return [r[a].get(b, -1.0) if a in r else -1.0 for a, b in queries]
```

方程组没有矛盾，所以某个 $i/j$ 第一次算出来就是最终值，不需要取最小（这正是和最短路 Floyd 的区别）。中转变量 $k$ 必须放在最外层：外层处理完前几个 $k$ 时，表里已经有“只借这几个变量中转”能算出的全部比值，下一轮再多放开一个；把 $k$ 放到里层，就会拿还没扩充完的表去推，漏掉一些比值。带权并查集见练手 9.1。

**如果方程可能互相矛盾**（例如数据来自带噪声的报价），“任选一条路径”就不成立了：不同路径会给出不同的乘积。这时要检测矛盾：取 $-\ln$ 把乘积变成加法，矛盾的环在某个方向上权和小于 0，就是负环，用 Bellman-Ford 检测。要查整张图，得加一个连向所有变量的超级源点，或者把 `dist` 全部初始化为 0，让每个连通分量都被扫到。这是讲义里外汇套利的同一个模型（[[MIT6006-02-Week07-Bellman-Ford与负权环]] 的经典应用 ① 和 ③ 的 QR 延伸），练手 9.2 给出一个不用对数的直接检测法。

#### 以后如何避免

1. 选解法前先看两个数：查询有多少、变量有多少。查询少用 DFS/BFS，查询多用并查集，变量少、查询极多用 Floyd。
2. 题目说“没有矛盾”时，记住这句话就是“任选一条路径”的依据；没有这句话，就要先检测矛盾。
3. 递归 DFS 的深度上限是结点数；结点可能上千时，改 BFS 或迭代 DFS。

#### 练手题

9.1 用带权并查集实现 399。直觉：每个连通块选一个根当“基准货币”，每个变量只记自己对父结点的汇率，查询时沿父结点一路乘到根。`parent[x]` 是 $x$ 的父结点，`ratio[x]` 是 $x/\text{parent}[x]$。写出 `find`（带路径压缩）和合并，并用官方示例测试。

9.2 方程组 $a/b=2$、$b/c=3$、$a/c=5$ 有没有矛盾？写一个函数检测任意方程组是否自洽，并用 $-\ln$ 解释为什么矛盾等价于负环。

> [!success]- 提示与答案
> **9.1** 关键是合并时的比值：要让 $a/b=v$ 成立，设 $a$、$b$ 的根分别是 $r_a$、$r_b$，已知 $a/r_a$、$b/r_b$，把 $r_a$ 挂到 $r_b$ 下，令 $\frac{r_a}{r_b}=v\cdot\frac{b/r_b}{a/r_a}$。
> 
> ```python
> def calc_uf(equations, values, queries):
>     parent, ratio = {}, {}                  # ratio[x] = x / parent[x]
>     def find(x):
>         if parent[x] != x:
>             root = find(parent[x])
>             ratio[x] *= ratio[parent[x]]    # 此时 ratio[parent[x]] 已是 parent[x] / root
>             parent[x] = root
>         return parent[x]
>     for (a, b), v in zip(equations, values):
>         for x in (a, b):
>             if x not in parent:
>                 parent[x], ratio[x] = x, 1.0
>         ra, rb = find(a), find(b)
>         if ra != rb:
>             parent[ra] = rb
>             ratio[ra] = v * ratio[b] / ratio[a]
>     ans = []
>     for a, b in queries:
>         if a not in parent or b not in parent or find(a) != find(b):
>             ans.append(-1.0)
>         else:
>             ans.append(ratio[a] / ratio[b])  # (a/root) / (b/root)
>     return ans
> 
> out = calc_uf([("a", "b"), ("b", "c")], [2.0, 3.0],
>               [("a", "c"), ("b", "a"), ("a", "e"), ("a", "a"), ("x", "x")])
> assert [round(x, 12) for x in out] == [6.0, 0.5, -1.0, 1.0, -1.0]
> ```
> 
> （另在随机生成的非空一致方程组上与 DFS、Floyd 对拍一致。）这份实现只做了路径压缩，合并时固定把 $r_a$ 挂到 $r_b$ 下，没有按大小或秩合并，所以不能套用经典的 $O(\alpha(V))$ 均摊界，只能保证均摊 $O(\log V)$。要补按大小合并，反向挂接（把 $r_b$ 挂到 $r_a$ 下）时比值要取倒数。
> 
> **9.2** 有矛盾：由前两条得 $a/c=2\times3=6\ne5$。检测方法是给每个分量选一个根，令根的“势” $p=1$，沿边 $u/v=w$ 推出 $p[v]=p[u]/w$；遇到已经有势的点，就检查 $p[u]/p[v]$ 是否等于 $w$：
> 
> ```python
> from collections import defaultdict
> 
> def consistent(equations, values, tol=1e-9):
>     g = defaultdict(list)
>     for (a, b), v in zip(equations, values):
>         g[a].append((b, v))
>         g[b].append((a, 1.0 / v))
>     p = {}                                   # p[x] = x / 本分量的根
>     for root in g:
>         if root in p:
>             continue
>         p[root] = 1.0
>         stack = [root]
>         while stack:
>             u = stack.pop()
>             for v, w in g[u]:                # u / v = w
>                 if v not in p:
>                     p[v] = p[u] / w
>                     stack.append(v)
>                 elif abs(p[u] / p[v] - w) > tol * max(1.0, abs(w)):
>                     return False
>     return True
> 
> assert consistent([("a", "b"), ("b", "c"), ("a", "c")], [2.0, 3.0, 6.0])
> assert not consistent([("a", "b"), ("b", "c"), ("a", "c")], [2.0, 3.0, 5.0])
> ```
> 
> 取 $-\ln$：边 $u\to v$ 的权 $-\ln w(u,v)$，环 $a\to b\to c\to a$ 的权和为 $-\ln 2-\ln 3-\ln\frac15=-\ln 1.2<0$，是负环；反方向的环权和为 $+\ln1.2$。比值都是正数、每条方程都配了倒数边时，方程组自洽 $\iff$ 每个环的乘积都是 1 $\iff$ 每个环的对数权和都是 0；只要有一个环的乘积不是 1，两个方向里必有一个权和小于 0，就是负环。所以 Bellman-Ford 查负环就是查矛盾，要查整张图同样得用超级源点或全零初始化。浮点程序实际检测的是“在容差内一致”：不留容差，精确自洽的方程组也可能因舍入被误报（讲义第 02 篇 §3.1 陷阱五）。上面的函数对每个分量各选一个根，遍历了所有分量。

---

## 错误模式总表

| # | 错误模式 | 出现在 | 误解本质 | 矫正动作与自检 |
|---|---|---|---|---|
| A | 同一个对象还是新对象（别名与共享） | 787 错误 1（`[[]] * n`，你已避开）、错误 4（`new = dist` 没复制）；399 错误 1（visited 每层新建）、练手 5.3（多个查询共用 visited） | 不清楚哪些操作创建新对象、哪些只是让名字指向已有对象 | 写下每个可变对象的寿命；复制用 `[:]`，自查 `a is not b`；见 [[CS61A 06 Efficiency 闭包与作用域错题]] |
| B | 读到的是哪个时刻的值 | 787 错误 4（本轮读到本轮刚写的值）；399 错误 3（第二次调用读到被污染的 visited）；Dijkstra 过期条目（你已用懒删除处理对） | 循环或递归之间有数据依赖，却没规定“本轮只能读哪一版” | 写递推式时标出“读第 $i-1$ 层、写第 $i$ 层”；递归有副作用就不重复调用 |
| C | 调用次数和复杂度意识弱（**反复出现**） | 399 错误 1（无限往返）、错误 3（$2^m$）、错误 4（白白搜一遍）；[[LeetCode 230, 124, 295 算法练习复盘\|LeetCode 124 复盘]] | 把递归调用当成“查一个值” | 逐层把调用次数加起来，再乘每次的工作量；同一调用不出现两次 |
| D | 会讲思路但没有骨架，变形时照抄模板 | 787 错误 1–3（写不出）、错误 4（照抄普通 Bellman-Ford） | 只背代码，没有“从不变量推出代码”这一步 | 四段骨架 + 每行一句不变量；变形题先问“变的是哪一段” |
| E | 边界和无解情况最后才想（**反复出现**） | 399 错误 4、a/a 查询；Kahn 遇环静默出错；[[通用编程踩坑与报错记录#反思\|通用踩坑记录·反思]]里“写代码不考虑边界情况” | 先写主流程，边界靠测出来 | 动笔前列出廉价的无解判定清单；自测必含“查不到”“自己到自己”“多字母名字” |
| F | 构造函数语义当成“放进去”而不是“迭代进去” | 399 错误 2 | 不熟悉可迭代对象协议 | 单元素用字面量 `{x}`、`[x]`、`(x,)`；空集合 `set()` |

## 可复用方法清单

| 方法 | 题型信号 | 一句话模板 | 本篇出处 |
|---|---|---|---|
| 按访问方式选图表示 | 给了 `edges` / `flights` / `equations` | “算法按 ___ 访问边，所以用边列表 / 邻接表 / 矩阵” | 第 1 节；练手 1.1 |
| 四段骨架 | 任何单源最短路 | “初始化 → 顺序从哪来 → 松弛 → 返回；主要改第 2、3 段，第 4 段按接口调整” | 第 3 节 |
| 三问选算法 | 带权最短路 | “有没有环？有没有负权？边数有没有限制？” | 第 2 节 |
| 读旧层、写新层 | “最多 / 恰好 $k$ 条边 / 步 / 次”；一维压缩 DP | “本轮写的值本轮会不会被读到？会就复制或倒序” | 第 4 节；练手 4.1、4.2、4.4 |
| 状态加一维 | 限制次数且要记确切次数 | “顶点改成 $(v, j)$，$j$ 只增不减，分层图是 DAG” | 第 4 节；练手 4.3 |
| 乘积型关系建图 | 比值、汇率、换算 | “$a/b=v$ 建两条边 $v$ 和 $1/v$，沿路径连乘” | 第 2 部分开头 |
| 状态寿命表 | 递归 DFS | “一次查询的放入口，当前路径的要回溯，整个程序的放外层” | 第 5 节；练手 5.2 |
| 存下返回值 | 递归里出现同一调用两次 | “`r = f(...)` 一次，后面只用 `r`；纯函数再考虑记忆化” | 第 7 节；练手 7.3 |
| 先判无解 | 查询的结点可能不存在 | “先 `in` 检查，再取值；基例放在存在性判断之后” | 第 8 节；练手 8.1 |
| 对数化 | 乘积、比值是否自洽、套利 | “取 $-\ln$，乘积变加法，矛盾 / 套利 = 负环” | 第 9 节；练手 9.2 |

按“题目信号 → 算法”画成的选型画布（每个算法结点写了前提、复杂度和骨架里“顺序从哪来”）：

![[LeetCode 787、399 最短路算法选型.canvas]]

讲义里更完整的全课决策树见 [[MIT6006-07-Week12-全课总复习与算法选型#1.2 全课算法选型总决策树|总复习 §1.2]]，状态分层等建模手法见 [[MIT6006-07-Week12-全课总复习与算法选型#2.2 MIT 6.006 六大建模变形武器库（Graph & State-Space Modeling Toolkit）|总复习 §2.2]]。

## 下次动笔前先写的三行

**为什么这几次总在同一类地方出错。** 回看 787 和 399 的八条错误，加上 LeetCode 124 的超时，共同点是：你**先写主流程，再靠测试发现状态和次数的问题**。主流程（松弛、DFS 往下走）你都会写，出错的是主流程“周围”的三件事：数据是新的还是共享的，每个子问题算了几次，哪些输入根本不用算。这三件事不在算法的“思路”里，所以看懂思路时注意不到，写代码时才冒出来。要改的是动笔前多写三行：

1. **状态**：要用的每个可变对象，是新建还是共享？寿命是一次查询、当前路径还是整个程序？本轮或本次只能读哪一版？
2. **次数**：每个子问题调用几次？总复杂度大概是多少？有没有同一个调用写了两遍？
3. **无解**：哪些输入可以廉价地判掉（结点不存在、起点等于终点、终点没有入边、自己除以自己）？每一条的代价是 $O(1)$ 还是要扫一遍输入？

三行写完再写主流程。

## 练习建议

你的目标是量化研究（QR）。QR 面试的算法轮常要求在白板或共享编辑器里不靠 IDE 写出图论代码（推测，按常见面试形式），而且常从金融场景出题：汇率套利就是负环检测，带约束的最短路就是分层状态。所以这次的练习重点是**合上笔记写出能跑的代码**，而不是再看懂一遍。

**1. 默写节奏（每次 20–30 分钟）。** 以第一次学会的那天为第 1 天：

| 时间 | 内容 | 时长 |
|---|---|---|
| 第 1 天 | 合上笔记默写四段骨架的四个函数（第 3 节），写完用下面的核对清单打勾，再手算下面的 5 点例子 | 30 分钟 |
| 第 2 天 | 默写 787 的复制版和分层 Dijkstra；默写 399 的完整 DFS | 25 分钟 |
| 第 4 天 | 不看题解做练手 4.1、4.3、5.2、7.2，只写答案再对照 | 25 分钟 |
| 第 7 天 | 计时 20 分钟，从空白文件写出 787 和 399 并通过官方示例；写不出的那一段回到对应小节 | 20 分钟 |
| 之后每周一次 | 从下面的题源里抽 1 道新题，先写“三行”再写代码 | 30 分钟 |

**2. 每次默写的核对清单。** 写完一个函数，逐项打勾：

- [ ] **初始化**：`dist = [INF] * n`，`dist[s] = 0`；列表的列表用推导式建。
- [ ] **顺序**：这段顺序来自哪里（拓扑序 / 堆 / 全部边重扫 $B$ 轮）？轮数对吗（$V-1$ 还是 $k+1$）？
- [ ] **松弛**：读的是哪一版（原地 / 复制）？`d > dist[u]` 的过期判断写了吗？
- [ ] **返回**：不可达怎么处理（`INF` 还是 $-1$）？负环、有环检查写了吗？
- [ ] **三行**：状态寿命、调用次数、无解判定都过了一遍吗？

**3. 手算表格示例。** 用这张 5 个点的图（点 4 孤立）手算，逐行核对 `dist` 的变化：边 $0\to1\,(4)$、$0\to2\,(1)$、$2\to1\,(2)$、$1\to3\,(1)$，从 0 出发。

| 算法 | 步骤 | `dist[0..4]` |
|---|---|---|
| DAG 松弛 | 入度 `[0, 2, 1, 1, 0]`，拓扑序 $0,4,2,1,3$；处理 0 | `[0, 4, 1, ∞, ∞]` |
| | 处理 4（`∞`，跳过）、处理 2 | `[0, 3, 1, ∞, ∞]` |
| | 处理 1 | `[0, 3, 1, 4, ∞]` |
| Dijkstra | 弹出 $(0,0)$ | `[0, 4, 1, ∞, ∞]` |
| | 弹出 $(1,2)$ | `[0, 3, 1, ∞, ∞]` |
| | 弹出 $(3,1)$；之后 $(4,1)$ 过期跳过，弹出 $(4,3)$ | `[0, 3, 1, 4, ∞]` |
| Bellman-Ford（原地，按上面的边序） | 第 1 轮 | `[0, 3, 1, 4, ∞]` |
| | 第 2 轮没有更新，提前结束 | `[0, 3, 1, 4, ∞]` |
| 分层（复制，$B=3$） | 第 1 轮（至多 1 条边） | `[0, 4, 1, ∞, ∞]` |
| | 第 2 轮（至多 2 条边） | `[0, 3, 1, 5, ∞]` |
| | 第 3 轮（至多 3 条边） | `[0, 3, 1, 4, ∞]` |

最后两段对比特别值得手算：同一张图、同样的边序，原地版第 1 轮就到了 `[0, 3, 1, 4, ∞]`，复制版要 3 轮。这就是第 4 节的“上界 vs 等式”。（表中每一行都已用代码核对。）

**4. 题源（按本篇的弱点排序）。**

- **分层状态 / 限制次数**：LeetCode 1928（规定时间内到达终点的最小花费）、1129（颜色交替的最短路径）。
- **DFS 的状态共享与回溯**：LeetCode 547（省份数量，可达性，不回溯）、79（单词搜索，要回溯）、133（克隆图，visited 用字典）。
- **三种最短路的直接应用**：LeetCode 743（网络延迟时间，Dijkstra）、207 / 210（课程表，Kahn 与判环）、1514（概率最大的路径，乘积型，与 399 对照）、1334（阈值距离内邻居最少的城市，Floyd）。
- **并查集**：LeetCode 990（等式方程的可满足性），之后回头用并查集重做 399。
- **QR 方向**：讲义第 02 篇的外汇套利例子，自己造一组汇率，用 $-\ln$ 加 Bellman-Ford 找出套利环并还原路径。

**5. 检验进步的标准。** 两周后，从空白文件出发，20 分钟内写出 787（复制版）和 399（完整 DFS），一次通过官方示例，并且能对每一行说出它守住的不变量。做到了，说明骨架已经变成你自己的；卡住的那一段，回到对应小节重新默写。

> [!note]- 待确认
> - 本次没有题目原图，原稿是学习者自己整理的 Markdown 错题本，图 1–图 6 是它的 6 页渲染版。任务书原本说不嵌入；定稿按 vault 格式规范“错题反思要嵌入原图”的要求，把 6 页复制到 `Attachments/`，在两部分开头用折叠框嵌入。如果觉得重复，可以删掉这两个折叠框和对应附件。
> - 两题题面按 LeetCode 官方题意补写。787 的约束已按审计意见改为 $2\le n\le100$ 并补上航班数上限；两路审计都报告对照过官网约束，编者本人没有再打开官网逐字核对。
> - 399 错误 1：你说的是“超时”，本地实测是 `RecursionError`。正文推测 LeetCode 调高了递归上限，所以表现为超时；原稿用 `...` 省略了旧代码的其余部分，也可能还有别的结构。
> - 399 原稿没有给 `point` 的建图代码，不确定是普通 dict 还是 `defaultdict`。两者在错误 4 下的后果不同（`KeyError` 还是悄悄污染），正文两种都写了；第 2 部分开头的建图代码是推测。
> - 787 错误 4 里“当时的写法”（原地更新跑 $k+1$ 轮）是按原话推测的，原稿没有给出当时的代码。
> - “练习建议”里关于 QR 面试形式的说法是推测。
