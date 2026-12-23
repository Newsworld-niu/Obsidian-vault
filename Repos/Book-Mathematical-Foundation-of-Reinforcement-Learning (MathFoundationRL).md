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

西湖大学赵世钰的强化学习教材，仓库免费放出 PDF、勘误、幻灯片与环境代码；清华版 2024 年 10 月前已出，Springer 版 2025 年 1 月出版，仓库 PDF 已并入 2025 年 7 月勘误。全书专讲推导，代码只给网格环境，不给书里算法的实现；README 列的第三方实现，作者没有核验。

想把基础算法从头推一遍，这本书值得读；眼下只想调库跑 PPO、SAC 或找金融案例，书里没有（pp. 235–236），可先不读。

## 先修知识

前言要求概率论和线性代数基础，不需要强化学习背景；第二章起就用矩阵写方程，线代不熟要另外补。熟悉概率的话，附录 A 可以跳过；附录 D 讲凸性和梯度下降收敛，读第六章后半前翻一遍；附录 B 讲测度论概率，附录 C 讲序列收敛，看证明再查。

## 章节

书里多数例子是机器人走网格，每走一步拿一次分，越晚拿到的分按折扣率打折。第三章有个 5×5 的例子：撞边界或进禁区扣 1 分，到目标加 1 分，其余 0 分。折扣率 0.9 时，从第 4 行第 1 列出发，最优路线穿过旁边的禁区直奔第 3 列的目标，因为眼前扣 1 分，换来的是更早开始得分。折扣率降到 0.5，以后的分不值钱了，眼前这 1 分就不肯扣；把禁区罚到负 10 也会让它绕开。奖励同乘正数或同加常数，最优策略不变；让它不绕远路的是折扣率小于 1（pp. 49–53）。

十章分三段看。前四章假设规则已知：先算从每个位置出发平均能拿多少折扣总分，再据此改进路线；每轮评估一步叫值迭代，评估到收敛叫策略迭代。第五到七章不知道规则，从走过的记录里学：第五章等一整局走完取平均，第七章每步更新一次，Q-learning 就在这里。中间的第六章讲随机近似，说明逐步更新为什么能收敛。

后三章解决表格存不下的问题，用函数拟合价值或策略。深度 Q 学习有两个技巧：目标值里的参数隔一段时间才更新，让梯度好算；训练时从存下的样本里均匀抽取，打散前后样本的相关性。样本太少时，损失降到 0，状态值误差仍停约 5（p. 186）。最后两章直接优化动作概率，再把估值和策略合起来讲 Actor-Critic。

## 学习路线

作者希望读者打好基础再自学新算法。按 `2 - Overview of this book.pdf` 建议逐章读，弄懂第四章再往下；第一章的网格例子可读快些，第六章第 3 节可跳，后面较深的证明按兴趣选读。

配套代码有几处坑：`grid_world.py` 碰禁区会弹回原格，与书里「可进禁区但扣分」相反；`examples/arguments.py` 默认奖励是到目标 10、碰禁区负 5、每步负 1，书里是 1、负 1、0。运行前要先进入 `examples` 目录，不然找不到模块；README 的 `np.random.choice` 会报错，改用 `random.choice`。

## 相关课程

概率对应 [[Harvard Stat 110]] 和 [[L2 离散概率论]]；[[数学分析（多元）]] 的梯度、[[MIT 6.006]] 的动态规划、[[L2 常微分方程]] 的矩阵和不动点也会用到。笔记库里没有单独的线性代数课，遇到矩阵式子要另外补。两份 CS229 偏通用机器学习，这本专讲强化学习。

## 第一次用

先看英文 30 分钟导览和 `2 - Overview of this book.pdf`，再扫一遍 `grid_world.py` 核对规则差异。

## 和现有笔记怎么连

- [[Stat110-06-Ch11-马尔可夫链与可逆性]]：2.6 节算吸收链期望步数的方程，就是固定策略、每步奖励 1、不打折扣且吸收态值为 0 时的贝尔曼方程。
- [[MIT6006-04-Week09-动态规划上中与SRTBOT]]：2.1 节要求依赖无环；本书第四章的值迭代和策略迭代也叫动态规划，但机器人能走回原格，排不出先后顺序，只能解方程或反复迭代。

## 相关项目

- [[Stanford-University-CS229-Machine-Learning (MDz1C)|Stanford-University-CS229-Machine-Learning]]：搭配，那份是通用机器学习讲义，强化学习只占末尾三章，要系统补证明时接本书。
- [[stanford-cs229-summer2026 (hanange39)|stanford-cs229-summer2026]]：搭配，配上面那份 CS229 讲义刷通用机器学习习题，本书专攻强化学习数学推导。
- [[dive-into-llms (Lordog)|dive-into-llms]]：进阶，本书只讲原理不给 PPO 代码，看完策略梯度去那边第 11 章练 `trl` 实操。
- [[CV (AccumulateMore)|CV]]：搭配，本书专攻强化学习数学推导，想补深度学习网络结构与 PyTorch 写法看那边。
- [[awesome-math (rossant)|awesome-math]]：搭配，本书大量用矩阵方程而笔记库缺独立线代课，卡壳时去那份目录查开源线代讲义。

## 资料入口

- [GitHub 仓库](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning)：PDF、勘误、幻灯片与代码
- [Springer 出版页](https://link.springer.com/book/9789819739431)：出版信息
- [Bilibili 中文课](https://space.bilibili.com/2044042934)：中文频道
- [YouTube 英文课](https://youtube.com/playlist?list=PLEhdbSEZZbDaFWPX4gehhwB9vJZJ1DNm8&si=D1T4pcyHsMxj6CzB)：54 个视频，1 导览加 10 讲
- [作者主页](https://shiyuzhao.westlake.edu.cn)：课题组主页

GitHub 上没有正式发布。仓库里没有看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
