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

如果打算系统打牢强化学习（Reinforcement Learning，RL）的数学底座，S. Zhao 编写、2025 年由 Springer 与清华大学出版社出版的这本开放教材（*Mathematical Foundations of Reinforcement Learning*，源于 2019 年起的研究生课程）是很直接的入口。仓库放出合订本 `Book-all-in-one.pdf`、分章 PDF、附录、Springer 勘误、幻灯片（`Lecture slides/`）以及 Python/MATLAB 两版网格世界环境代码（`Code for grid world/`）。

它适合想弄懂经典算法推导逻辑的读者，不适合只想调深度强化学习框架跑大型工程的人。官方代码只给环境、不附各章算法答案（留作线下作业），README 收录的第三方代码作者声明未验证。GitHub 上没有正式发布；在素材里没有看到项目级许可声明，复用代码或内容前需要问作者。

## 先修知识

零 RL 基础可读，但要求具备一定概率论与线性代数基础，常用前置收在 `4 - Appendix.pdf`。你现有的概率与多元微积分进度可直接衔接，学到第 2 章矩阵-向量贝尔曼方程时再同步补齐线代即可。

## 章节

全书十章统一围绕网格世界（grid world）展开，进阶推导放在可跳读的灰底方框内：

- **基础工具（Ch 1–4）**：基本概念与马尔可夫决策过程（MDP）→ 状态值、贝尔曼方程及矩阵-向量求解 → 贝尔曼最优方程 → 值迭代、策略迭代与截断策略迭代。
- **核心算法（Ch 5–10）**：蒙特卡洛（MC Basic、Exploring Starts、$\varepsilon$-greedy）→ 随机近似（Robbins-Monro）与随机梯度下降（SGD）→ 时序差分（TD、Sarsa、Q-learning）→ 值函数近似与深度 Q 网络（DQN）→ 策略梯度与 REINFORCE → 演员-评论家（Actor-Critic，含优势函数、重要性采样与确定性版本）。

## 学习路线

十章前后强依赖，作者建议按顺序结合视频课推进（中文发在 Bilibili/YouTube，英文 YouTube 共 54 讲）。灰底方框可初读跳过；每章学完就在 `Code for grid world/` 的 Python 环境里自己写算法，卡壳再参考第三方代码。

## 相关课程

- **已有课程**：[[Harvard Stat 110]] 与 [[L2 离散概率论]] 覆盖概率前置；[[MIT 6.006]] 的动态规划铺垫 Ch 2–4；[[数学分析（多元）]] 衔接 Ch 6、Ch 8–9 的梯度优化。
- **收藏同类**：两份斯坦福 CS229 笔记与作业（`stanford-cs229-summer2026`、`Stanford-University-CS229-Machine-Learning`）偏通用机器学习，本书专攻强化学习。

## 第一次用

先看 YouTube 第 1 讲 30 分钟导览（或 Bilibili 对应中文课），翻完 `2 - Overview of this book.pdf` 与 `3 - Chapter 1 Basic Concepts.pdf`，再浏览 Python 版网格世界接口。

## 和现有笔记怎么连

- [[Stat110-06-Ch11-马尔可夫链与可逆性]]：§2.1 定义离散时间马尔可夫链与转移矩阵 $Q$，§2.6 用一步分析法写出吸收链期望步数 $m_i = 1 + \sum_j q_{ij} m_j$，§2.7 表格直接将其对应到 RL 的 MDP 与类贝尔曼方程。读本书 Ch 1–2 时对照这一讲，能看出贝尔曼方程是在马尔可夫转移上加入动作与奖励回报后的一步递推。
- [[MIT6006-04-Week09-动态规划上中与SRTBOT]]：§2.1 强调标准动态规划要求子问题依赖为有向无环图（DAG），并单列“概率期望加权求和递推”。本书 Ch 2–4 承接这一边界，展示状态转移带环且按概率加权时如何转用矩阵求解与值/策略迭代。

## 资料入口

- [GitHub 仓库](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning)：全书与分章 PDF、勘误、幻灯片与网格世界代码
- [Springer 出版页](https://link.springer.com/book/9789819739431)：正式出版信息
- [中文视频课（Bilibili）](https://space.bilibili.com/2044042934)：中文课程视频
- [英文视频课（YouTube 54 讲）](https://youtube.com/playlist?list=PLEhdbSEZZbDaFWPX4gehhwB9vJZJ1DNm8&si=D1T4pcyHsMxj6CzB)：分章英文课，含 30 分钟导览
- [作者课题组主页（Westlake）](https://shiyuzhao.westlake.edu.cn)：作者学术信息（另有 Google Sites 主页 `https://www.shiyuzhao.net`）

## 我的笔记
