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

西湖大学赵世钰按 2019 年起研究生课整理的强化学习教材，免费放出全书 PDF、勘误、幻灯片与网格世界环境；清华版 2024 年 10 月前已出，Springer 版 2025 年 1 月出版（仓库 PDF 已并入 2025 年 7 月勘误）。它专讲推导与收敛，不教调包也不附算法代码（留作作业，README 里的第三方实现未经作者核验）。书里例子都基于离散网格世界，Ch 10 末（pp. 235–236）明说不含 PPO、TRPO、SAC、TD3、模型学习与多智能体 RL。

## 先修知识

前言要求概率论与线性代数基础，不需 RL 背景。按你现有的概率、常微分方程和多元微积分底子，附录 A、D 可跳过，看 §6.3 Dvoretzky 证明时再查附录 B–C 的几乎必然收敛与拟鞅。

## 章节

按 `2 - Overview of this book.pdf`（p. x），十章分为基础工具（Ch 1–3）和算法（Ch 4–10）。Ch 1 建 MDP；Ch 2 把贝尔曼方程写成 $v_\pi = r_\pi + \gamma P_\pi v_\pi$，用 Gershgorin 圆盘定理证 $I - \gamma P_\pi$ 可逆（p. 27）；Ch 3 证贝尔曼最优方程 $v = \max_\pi(r_\pi + \gamma P_\pi v)$ 在 $\|\cdot\|_\infty$ 下压缩，得唯一 $v^*$ 与贪心 $\pi^*$；Ch 4 推出值迭代、策略迭代，并用截断策略迭代统一为评估步数 $j_{\text{truncate}}=1$ 与 $\infty$（p. 71）。

Ch 5 起去掉模型，用蒙特卡洛回报做评估。Ch 6 暂停讲 RL，专讲随机近似（增量均值 $\to$ Robbins-Monro $\to$ Dvoretzky $\to$ SGD），铺出 Ch 7 的 TD 统一视角（Table 7.2，p. 148）：Sarsa 解贝尔曼方程所以 on-policy，Q-learning 直接解贝尔曼最优方程所以 off-policy。Ch 8–10 切到函数逼近：Ch 8 用平稳分布加权导出 DQN 的目标网络与经验回放（1,000 步即收敛，表格 Q-learning 需 10 万步；但 100 步时 loss 归零而值误差仍约 4，Fig. 8.11–8.12）；Ch 9 推策略梯度定理与 REINFORCE；Ch 10 改用 TD 估值得 QAC，减基线 $v_\pi(s)$ 得优势 Actor-Critic（A2C），再扩到重要性采样 off-policy 与确定性策略梯度（DPG）。

Ch 3 §3.5（Fig. 3.4，pp. 49–50）用数字拆穿常见直觉：$5\times 5$ 网格设 $r_{\text{boundary}}=r_{\text{forbidden}}=-1$、$r_{\text{target}}=1$、$r_{\text{other}}=0$：$\gamma=0.9$ 时，$(4,1)$ 最优策略敢穿过禁区 $(4,2)$ 直奔目标 $(4,3)$（该格值 $8.0$，目标 $10.0$）；$\gamma$ 降到 $0.5$ 或 $r_{\text{forbidden}}$ 改到 $-10$（该格降为 $2.5$）才绕行。Theorem 3.6（p. 51）接着证出奖励仿射变换 $\alpha r+\beta$ 不改最优策略，破除“每步不扣分就会绕远路”的误解。

## 学习路线

做量化研究值得花时间，把值迭代、随机近似、TD 和策略梯度推透后，看最优执行或做市 RL 论文会踏实得多，但书里没有金融案例。按你的基础，可配视频课推进：Ch 1 扫读、Ch 2–4 快过，精力放 Ch 6–10；灰底证明框（§6.3、§8.2.5、§9.3 Kronecker 积）初读可跳。

写作业留意 Python 代码的坑：`Code for grid world/python_version/src/grid_world.py`（83–85 行）碰禁区会弹回原格（`x, y = state`），与 Ch 1 §1.3 和 Fig. 3.4a 的“可进入但受罚”相反；`examples/arguments.py` 默认奖励改为 $10/-5/-1$；该文件还写死了 `sys.path.append("..")` 和 `from examples.arguments import args`（须在 `examples/` 下运行），其 README 的 `np.random.choice(env.action_space)` 对元组列表也会报错（示例脚本用 `random.choice`）。

## 相关课程

[[Harvard Stat 110]]、[[L2 离散概率论]]、[[L2 常微分方程]]、[[MIT 6.006]] 与 [[数学分析（多元）]] 覆盖前置；收藏里的两份 CS229 偏通用机器学习，本书专讲强化学习。

## 第一次用

先看英文导览和 `2 - Overview of this book.pdf`，再读 160 行的 `grid_world.py` 核对环境差异后动手。

## 和现有笔记怎么连

- [[Stat110-06-Ch11-马尔可夫链与可逆性]]：§2.1–2.5 的 $Q$ 与 $\mathbf{s}Q=\mathbf{s}$ 对应 Ch 2 的 $P_\pi$ 与 Ch 8–9 的 $d_\pi^T P_\pi = d_\pi^T$；§2.6 吸收链期望步数 $m_i = 1 + \sum_j q_{ij} m_j$ 即固定策略、每步奖励 $1$、$\gamma=1$ 且吸收态值为 $0$ 的贝尔曼方程。
- [[MIT6006-04-Week09-动态规划上中与SRTBOT]]：§2.1 把无环依赖当作 DP 红线，本书 Ch 4 却也称动态规划。对照 Ch 2 §2.2 环形网格可见分歧：6.006 按拓扑序一次算完，RL 状态成环，须解方程或迭代。
- [[EDO-01-微分方程基本概念与Cauchy-Lipschitz局部存在唯一性]]：§1.2.2 的 Banach 不动点定理（`Théorème 1.3`）即 Ch 3 §3.3.3 的压缩映射定理（Theorem 3.1），作用在贝尔曼最优算子上得值迭代指数收敛。
- [[PD-11-依概率收敛与强大数定律]]：3.2 节几乎必然收敛与第四节强大数定律对应 Ch 5 Box 5.1、Ch 6–7 收敛定理及附录 B（pp. 248–249）。

## 资料入口

- [GitHub 仓库](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-Reinforcement-Learning)：全书与分章 PDF、勘误、幻灯片与环境代码
- [Springer 出版页](https://link.springer.com/book/9789819739431)：出版信息
- [Bilibili 中文视频课](https://space.bilibili.com/2044042934)：中文课频道
- [英文视频课（YouTube，54 个视频）](https://youtube.com/playlist?list=PLEhdbSEZZbDaFWPX4gehhwB9vJZJ1DNm8&si=D1T4pcyHsMxj6CzB)：1 个导览加 10 讲 53 段
- [作者课题组主页](https://shiyuzhao.westlake.edu.cn)：作者信息，另有 `https://www.shiyuzhao.net`

GitHub 上没有正式发布。在素材与仓库文件里均未看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
