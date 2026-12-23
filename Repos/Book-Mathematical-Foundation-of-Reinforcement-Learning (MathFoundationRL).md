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

这是 S. Zhao 按 2019 年起讲授的研究生课整理的强化学习教材，书名 *Mathematical Foundations of Reinforcement Learning*，清华版 2024 年 10 月前已出版，Springer 英文版为 2025 年。仓库免费放出全书 PDF、勘误、幻灯片和网格世界环境代码，适合想弄懂算法数学推导的读者，不适合只想调框架跑工程的人。官方只给环境、不附算法实现，README 列出的第三方代码未经作者验证。

## 先修知识

不需要强化学习基础，书里从基本概念讲起。README 要求先有一定的概率论和线性代数基础，附录 `4 - Appendix.pdf` 收了一部分常用数学。第 2 章就会用矩阵和向量写贝尔曼方程，线性代数最好在开始前就熟悉。

## 章节

全书共十章，例子都基于网格世界，进阶推导放在灰底方框里可跳读。按 `2 - Overview of this book.pdf` 和结构图分两部分：

- **基础工具（Ch 1–3）**：基本概念与 MDP（马尔可夫决策过程）、贝尔曼方程与矩阵求解、贝尔曼最优方程。
- **算法（Ch 4–10）**：值迭代与策略迭代、蒙特卡洛、随机近似与 SGD、时序差分与 Q-learning、值函数近似与 DQN、策略梯度、Actor-Critic。按书中概览，第 6 章不讲强化学习算法，用来为第 7 章铺垫数学工具。

## 学习路线

十章前后关联紧，作者建议按顺序配视频看。视频有中文频道，英文版在 YouTube 共 54 个视频：1 个导览加 10 讲拆成的 53 段。灰底方框初读可跳过，每章学完可在 `Code for grid world/` 里用 Python 或 MATLAB 自己写算法。

## 相关课程

- **已有课程**：[[Harvard Stat 110]] 和 [[L2 离散概率论]] 覆盖概率前置，[[MIT 6.006]] 的动态规划可与第 4 章对照，[[数学分析（多元）]] 的梯度衔接第 6、8、9 章优化。
- **收藏同类**：两份斯坦福 CS229 笔记与作业（`stanford-cs229-summer2026`、`Stanford-University-CS229-Machine-Learning`）偏通用机器学习，本书专讲强化学习。

## 第一次用

先看英文 YouTube 第 1 个 30 分钟导览视频，翻完 `2 - Overview of this book.pdf` 和第 1 章，再看看 `Code for grid world/` 的 Python 接口。

## 和现有笔记怎么连

- [[Stat110-06-Ch11-马尔可夫链与可逆性]]：§2.1 讲离散时间马尔可夫链与转移矩阵 $Q$，§2.6 用一步分析法列出吸收链期望步数 $m_i = 1 + \sum_j q_{ij} m_j$，§2.7 表格直接把它对应到 MDP 与类贝尔曼方程。这个方程正是策略固定、每步奖励为 1、不打折扣时的贝尔曼方程；读本书第 1–2 章时对照看，能清楚看到动作、奖励和折扣是怎么加上去的。
- [[MIT6006-04-Week09-动态规划上中与SRTBOT]]：§2.1 把依赖图无环当作 DP 的红线，并单列了「概率期望加权求和 DP」；本书概览则把第 4 章也称为动态规划。两边用词不同：6.006 靠拓扑序一次算完，RL 里状态可以成环，所以要解方程组或反复迭代。

## 资料入口

- [GitHub 仓库](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning)：全书与分章 PDF、勘误、幻灯片和环境代码
- [Springer 出版页](https://link.springer.com/book/9789819739431)：英文版信息
- [Bilibili 中文视频课](https://space.bilibili.com/2044042934)：中文课频道
- [英文视频课（YouTube，54 个视频）](https://youtube.com/playlist?list=PLEhdbSEZZbDaFWPX4gehhwB9vJZJ1DNm8&si=D1T4pcyHsMxj6CzB)：1 个导览加 10 讲共 53 段
- [作者课题组主页](https://shiyuzhao.westlake.edu.cn)：作者信息，另有 `https://www.shiyuzhao.net`

GitHub 上没有正式发布。在素材里没有看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
