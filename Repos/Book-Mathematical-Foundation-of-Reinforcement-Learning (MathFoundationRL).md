---
categories:
  - "[[Repos]]"
repo_groups:
  - "数学与机器学习"
repo_type: course
areas:
  - "[[Math]]"
  - "[[CS]]"
course: []
topics:
  - "[[Markov Chains]]"
  - "[[Probability]]"
  - "[[Dynamic Programming]]"
keywords:
  - "强化学习"
  - "贝尔曼方程"
  - "教材"
  - "讲义"
  - "视频课"
  - "MDP"
  - "蒙特卡洛"
  - "时序差分"
  - "Q-learning"
  - "策略梯度"
  - "Actor-Critic"
  - "网格世界"
  - "Python"
  - "MATLAB"
aliases:
  - "Book-Mathematical-Foundation-of-Reinforcement-Learning"
summary: "强化学习数学基础教材的完整 PDF、课件、中英视频课与网格世界环境代码。"
repo: "MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning"
repo_id: "R_kgDOHx8fmA"
url: "https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning"
language: "MATLAB"
stars: 18861
license:
last_push: 2026-12-01
archived: false
starred: 2026-03-10
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning

## 用途与边界

西湖大学赵世钰的强化学习教材，免费放出 PDF、勘误、幻灯片与网格世界环境。清华版 2024 年 10 月前已出，Springer 版 2025 年 1 月出版，仓库 PDF 已并入 2025 年 7 月勘误。全书专讲推导、不附源码，第三方实现未经作者核验。

## 先修知识

前言要求概率论与线性代数基础，不需强化学习背景。熟悉概率可跳附录 A，附录 D 讲凸性与梯度下降收敛，附录 B、C 备查。

## 章节

全书只用机器人走网格一个例子，从头推到 Actor-Critic。5×5 网格按行列标坐标，每步拿即时奖励，越远的奖励按折扣率打折。设禁区扣 1 分、目标加 1 分、其余 0 分：折扣率 0.9 时，4 行 1 列最优路线穿过 4 行 2 列禁区直奔 4 行 3 列目标，早拿分更划算；降到 0.5 或禁区罚到负 10 才绕开。奖励同乘正数或加减常数不改最优策略，防绕路靠折扣率小于 1（pp. 49–53）。

十章按知道多少信息分三段。前段已知环境，先算平均折扣回报再迭代找路线，每轮评估一步是值迭代，算到收敛是策略迭代。中段去掉模型从数据学，先整局取平均，再改每步更新得 Q-learning；第六章停下来补随机近似，不然每步更新像凭空冒出来。

后三章解决表格存不下的问题，改用函数拟合价值或策略。深度 Q 学习固定目标参数并均匀抽样打破相关性，样本太少时损失归零而误差仍停约 5（p. 186）；最后把估值和策略合起来讲 Actor-Critic。

## 学习路线

做量化研究值得读，虽无金融案例也不含 PPO 等新算法，但基础推得透，看论文补新算法不发怵。按 `2 - Overview of this book.pdf` 逐章读，弄懂第四章再往下，开头可读快些，标明可跳的证明按兴趣选读。

配套代码有几处坑：`grid_world.py` 碰禁区弹回原格，与书里「可进禁区但扣分」相反；`examples/arguments.py` 默认奖励是 10、负 5、负 1。运行须进 `examples` 目录，README 的 `np.random.choice` 会报错，换 `random.choice`。

## 相关课程

学过 [[Harvard Stat 110]]、[[L2 离散概率论]]、[[L2 常微分方程]]、[[MIT 6.006]] 或 [[数学分析（多元）]] 前置够用；两份 CS229 偏通用机器学习，这本专讲强化学习。

## 第一次用

先看英文 30 分钟导览和 `2 - Overview of this book.pdf`，再扫一遍 `grid_world.py` 核对规则。

## 和现有笔记怎么连

- [[Stat110-06-Ch11-马尔可夫链与可逆性]]：2.6 节吸收链期望步数方程，就是固定策略、每步奖励 1、不打折扣且吸收态值为 0 的贝尔曼方程。
- [[MIT6006-04-Week09-动态规划上中与SRTBOT]]：2.1 节要求依赖无环，本书也把规划算法叫动态规划；前者靠拓扑序一次算完，这里状态可成环，须解方程或迭代。

## 资料入口

- [GitHub 仓库](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning)：PDF、勘误、幻灯片与代码
- [Springer 出版页](https://link.springer.com/book/9789819739431)：出版信息
- [Bilibili 中文课](https://space.bilibili.com/2044042934)：中文频道
- [YouTube 英文课](https://youtube.com/playlist?list=PLEhdbSEZZbDaFWPX4gehhwB9vJZJ1DNm8&si=D1T4pcyHsMxj6CzB)：54 个视频，1 导览加 10 讲
- [作者主页](https://shiyuzhao.westlake.edu.cn)：课题组主页

GitHub 上没有正式发布。在素材与仓库文件里均未看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
