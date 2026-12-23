---
categories:
  - "[[Repos]]"
repo_groups:
  - "数学与机器学习"
  - "编程自学与课程"
repo_type: course
areas:
  - "[[Math]]"
  - "[[CS]]"
course: []
topics:
  - "[[Probability]]"
  - "[[Python]]"
  - "[[NumPy]]"
keywords:
  - "CS229"
  - "斯坦福"
  - "机器学习作业"
  - "Python"
  - "EM 算法"
  - "Machine Learning"
  - "梯度下降"
  - "广义线性模型"
  - "隐式正则化"
  - "双下降"
  - "高斯混合模型"
  - "PCA"
aliases:
  - "stanford-cs229-summer2026"
summary: "斯坦福 CS229 2026 夏季三套完整个人作业，含题面、解答 PDF 与 NumPy 实现。"
repo: "hanange39/stanford-cs229-summer2026"
repo_id: "R_kgDOVkdgzg"
url: "https://github.com/hanange39/stanford-cs229-summer2026"
language: "Python"
stars: 4
license: "MIT"
last_push: 2026-11-13
archived: false
starred: 2026-11-18
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# hanange39/stanford-cs229-summer2026

## 用途与边界

这是学生 Angela Han 在斯坦福 CS229 2026 夏季做完的三套完整个人作业，含官方题面模板、三份带解答的 PDF、全部 14 个 NumPy 脚本以及数据集和产出图。仓库没有讲义，也不涉及 PyTorch 框架或金融数据。

想靠 CS229 练公式推导和底层实现，拿这份仓库做题、对答案最省事。它和 [[Stanford-University-CS229-Machine-Learning (MDz1C)|Stanford-University-CS229-Machine-Learning]] 的 15 题题号与顺序一致，自学用那边读 278 页官方讲义，来这边刷题核对代码。

## 先修知识

有概率论、多元微积分和 Python/NumPy 基础即可开始；大一的线代够起步，矩阵求导、伪逆、奇异值分解这类用到时再查。代码仅用 CPU，无需显卡或接口密钥。

## 章节

书面答案只在顶层 `ps1/ps1.pdf`、`ps2/ps2.pdf` 和 `ps3/ps3.pdf`，`tex/*-sol.tex` 全空。

- PS1：梯度下降（GD）收敛、局部加权回归（LWR）、隐式正则化与双下降。
- PS2：泊松回归、广义线性模型（GLM）凸性、逻辑回归线性可分退化与不平衡分类重加权（另含手写单隐层网络跑 MNIST）。
- PS3：决策树基尼损失与装袋法（Bagging）方差、主成分分析（PCA）、K-means 压缩和半监督高斯混合模型（GMM）的期望最大化算法（EM）。

## 学习路线

面向高维噪声建模，优先做 PS1 题 1、4、5，PS2 题 1–4 和 PS3 题 1、2、4；PS3 题 3 偏演示可跳过，PS2 题 6 做 (a) 即可，PS2 题 5 可只手推梯度。

这是个人作业，对答案不能全信。只重推了 PS2 题 2、PS3 题 1(d) 与 4(a)–(c)，并细读了 `gmm.py`、`nn.py` 与 `poisson.py`，仅这几处确认推导和核心代码无误。其余题目未逐一验算，不保证全对；抽查出以下错误和证明缺口：

- PS1 题 2(a)(ii)：加权正规方程闭式解乘序写反，原文写成 $X^T W y(X^T W X)^{-1}$，应为 $(X^T W X)^{-1} X^T W y$（`lwr.py` 求解无误）。
- PS1 题 4(a) 与 4(e)：4(a) 结论对但跳过充要证明；4(e) 在 $\beta_k<0$ 时漏负号写成 $\phi_k=\sqrt{\beta_k}$，应为 $\sqrt{-\beta_k}$。
- PS2 题 3(c)(v)：原文称特征加高斯噪声以概率 1 破坏线性可分；有限样本下可分构型是非空开集，加连续高斯噪声后仍有正概率保持可分。
- PS3 题 1(b) 与 1(c)：1(b) 原文称不纯节点总有一刀能严格降低基尼损失，异或（XOR）四点就是反例，正确理由是零增益也继续切、点数有限最终每个叶子都纯；1(c) 把误分类损失不变的条件写成恒成立的 $\max_k N_{pk}\le\max_k N_{1k}+\max_k N_{2k}$，应为等号。

另有两处笔误：PS1 题 1(d) 严格下降条件应为 $\nabla J\ne 0$（原文写成 $J\ne 0$），PS2 题 4(c) 中间一步的 `TP+(1-ρ)` 应为乘号。跑代码别照抄 README（写用 Jupyter 和 `pandas`，实际全是 `.py` 且未用 `pandas`），自建虚拟环境装 `numpy`、`scipy`、`matplotlib`、`pillow`，进题目目录运行即可（代码按当前目录读数据）。

## 相关课程

概率衔接 [[Harvard Stat 110]] 和 [[L2 离散概率论]]，多元微分衔接 [[数学分析（多元）]]，代码衔接 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

不跑代码可先看 `ps3/src/semi_supervised_em/`，对比三轮 `pred_*.pdf` 与 `pred_ss_*.pdf`，再查 `gmm.py` 的 `alpha = 20` 手算带标签样本的均值权重。终端运行需建并激活虚拟环境，执行 `pip install numpy scipy matplotlib pillow`，进该目录跑 `python gmm.py`。

## 和现有笔记怎么连

- [[Stat110-02-Ch7-联合分布与多元正态]]：对照 2.1 节混合型贝叶斯（互换连续与离散角色，分母改为对类别求和），能看懂 PS3 题 4 怎样算高斯混合权重 `w`；2.4 节一般和方差（同 [[PD-09-概率不等式与协方差相关系数]] 2.3 节）直接推出 PS3 题 1(d) 相关树方差。
- [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]：2.1 节凹函数 Jensen 不等式与取等条件，帮你看懂 PS3 题 4(a) 半监督 EM 似然为何单调不减。
- [[11-03-多元函数极值与曲面切平面]]：§2.1–2.2 的 Hessian 矩阵与谱定理，对应 PS1 题 1(d) 控制泰勒余项、推出步长上界 $1/\beta_{\max}$。

## 相关项目

- [[Stanford-University-CS229-Machine-Learning (MDz1C)|Stanford-University-CS229-Machine-Learning]]：搭配，取其 278 页官方春季讲义。
- [[Book-Mathematical-Foundation-of-Reinforcement-Learning (MathFoundationRL)|Book-Mathematical-Foundation-of-Reinforcement-Learning]]：互补，强化学习推导看那本教材。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：互补，量化收益、回测与组合指标看那份教程。
- [[approachingalmost (abhishekkrthakur)|approachingalmost]]：进阶，这套作业练底层公式和 NumPy 实现，想转向 Kaggle 工程实战再看那本书。

## 资料入口

- [GitHub 仓库](https://github.com/hanange39/stanford-cs229-summer2026)：三套作业题面、解答 PDF、源码与数据集
- [半监督 EM 代码与预测图](https://github.com/hanange39/stanford-cs229-summer2026/tree/main/ps3/src/semi_supervised_em)：`gmm.py` 与三轮预测图
- [斯坦福 CS229 课程主页](https://cs229.stanford.edu/)：官方课程大纲与材料

MIT 许可；GitHub 上没有正式发布，核对提交 `b1932c6`。

## 我的笔记
