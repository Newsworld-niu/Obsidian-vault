---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
repo_type: course
areas:
  - "[[Algorithm]]"
  - "[[CS]]"
course: []
topics:
  - "[[Algorithms]]"
  - "[[Dynamic Programming]]"
  - "[[C++]]"
keywords:
  - "算法竞赛"
  - "OI"
  - "ICPC"
  - "数据结构"
  - "动态规划"
  - "图论"
  - "最短路"
  - "二分查找"
  - "并查集"
  - "分层图"
  - "C++"
  - "Python"
  - "STL"
aliases:
  - "OI-wiki"
summary: "社区共建的中文算法竞赛知识库，涵盖图论、动态规划与数据结构讲解及参考代码。"
repo: "OI-wiki/OI-wiki"
repo_id: "MDEwOlJlcG9zaXRvcnkxNDA1MTY3MzY="
url: "https://github.com/OI-wiki/OI-wiki"
language: "TypeScript"
stars: 27363
license:
last_push: 2026-12-21
archived: false
starred: 2026-10-22
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# OI-wiki/OI-wiki

## 用途与边界

社区维护的中文编程竞赛（OI 信息学奥赛、ICPC 大学生程序设计竞赛）知识库，含专题正文与参考代码。方针页明确不收深度学习、强化学习等非竞赛内容，也不作教材或语言手册。

目前学 MIT 6.006、刷 LeetCode 并瞄准量化研究，它适合当实现手册按需查，不必通读。它把思路、不变量与代码放在同页，能补「懂思路写不出骨架、建图与状态边界易错」的短板；高阶竞赛专题直接跳过。

## 先修知识

会 C++ 或 Python 基础及复杂度即可。在线读零依赖；本地用 MkDocs（静态文档工具）预览按 README 需 Python 3 与 `uv`（服务端渲染公式另需 Node.js）。

## 章节

全站分十四块，最贴合当前主线的是四块。图论的 `图的存储` 对比四种存图结构；`最短路` 收齐 Floyd、Bellman-Ford、队列优化 SPFA、Dijkstra 证明与双语言代码，及超级源点判负环与 Johnson 势能推导（无代码）；`拓扑排序` 与 `DAG`（有向无环图）讲判环与拓扑序最短路。

动态规划重点看基础、记忆化搜索、`背包 DP 基础`（含 0-1 背包正序压缩反例）及区间与树形 DP。数据结构与基础里，`二分` 给出五种循环不变量对照表，`二叉堆` 附对顶堆动态中位数，`并查集` 含带权与扩展域，`BST` 与 `AVL` 给旋转图示和伪代码；写 C++ 可顺查 STL（标准模板库）和 `常见错误`。

## 学习路线

站内 `contest/roadmap.md` 仍在编辑、只写到入门级，别照走。跟着 MIT 6.006 和错题查单页即可：先查建图、最短路与 DAG，再查二分、对顶堆和基础 DP。网络流、树链剖分、后缀自动机、进阶线段树、冷门平衡树、多项式与高等数论筛法、计算几何、莫队及评测工具属竞赛专用，直接跳过；线段树基础、树状数组、单调栈与单调队列、前缀和、双指针、字典树、KMP 和最小生成树不在此列，刷题碰到就查。`数学/概率论` 仅数篇入门页，远浅于在学的 Stat 110 和离散概率论。

查阅和参考代码时注意三件事：

- 上官网或镜像站读，别在 GitHub 翻源码。大量页面用片段语法外引代码，GitHub 只显示占位符。
- 别把 Python 示例当模板照抄。全站以 C++ 为主，部分 Python 页按 1-indexed 全局数组直译（如 `bfs` 用链式前向星加 `queue.Queue`、Bellman-Ford 靠全局变量 `dis` 返回），同页堆优化 Dijkstra 才是常规 `heapq` 函数；看懂后改写成 0-indexed 函数更稳。
- 套最短路和分层图代码前先核前提。最短路页的 Bellman-Ford 是原地更新，解「最多 $k$ 条边」会串层；`拆点` 页的转移式和代码都对，读文字说明注意两点：「父亲节点」指任意前驱点，$j=0$ 时没有免费通行那一项。

## 相关课程

算法主线衔接 [[MIT 6.006]] 与 [[CLRS (Introduction to Algorithms)]]；写 C++ 时配 [[C++ Primer Plus]] 查 STL 与常见错误。

## 第一次用

打开 `oi-wiki.org`，先看「算法基础 → 二分」的五种写法对照表，再读「图论 → 图的存储」和「图论 → 最短路」的堆优化 Dijkstra。

## 和现有笔记怎么连

- [[LeetCode 787、399 最短路与图搜索错题反思]]：第 1、2、4 节复盘建图、最短路骨架和 $k$ 边原地覆盖，对照 `图的存储` 与 `最短路` 可巩固骨架，并避开原地 Bellman-Ford。
- [[LeetCode 1514 最大概率路径与 Dijkstra 本质错题反思]]：第 1、3 节总结非负权前提与防反复入堆，对应 `最短路` 的 $D(y)\le D(u)$ 证明与 `vis[u]` 跳过写法。
- [[LeetCode 230, 124, 295 算法练习复盘]]：第 03 节手写二分空列表边界与双堆中位数，对应 `二分` 不变量表与 `二叉堆` 对顶堆。
- [[MIT6006-06-Week11-动态规划Part4与计算复杂度]]：2.1 节第 3 小节 0-1 逆序与完全背包正序证明，对应 `背包 DP 基础` 正序反例与多重背包分组。

## 相关项目

- [[cs-self-learning (PKUFlyingPig)|cs-self-learning]]：搭配，那份指南挑公开课与路线，这里补算法代码骨架与边界。

## 资料入口

- [GitHub 仓库](https://github.com/OI-wiki/OI-wiki)：全站源码与构建配置
- [OI Wiki 官网](https://oi-wiki.org)：在线阅读与搜索
- [状态与镜像页](https://status.oi-wiki.org)：主站不畅时选镜像

README 声明除特别注明外，非代码部分采用 CC BY-SA 4.0 及附加 SATA 许可（未单列代码许可）；GitHub 上没有正式发布，核对提交 `baa9908`。

## 我的笔记
