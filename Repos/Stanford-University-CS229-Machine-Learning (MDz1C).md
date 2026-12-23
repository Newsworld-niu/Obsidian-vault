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
  - "机器学习笔记"
  - "作业解答"
  - "手写推导"
  - "Machine Learning"
  - "官方讲义"
  - "梯度下降"
  - "广义线性模型"
  - "扩散模型"
  - "Transformer"
  - "PPO"
aliases:
  - "Stanford-University-CS229-Machine-Learning"
summary: "收录 278 页斯坦福 CS229 2026 春季官方讲义及未写完的 2025 夏季个人作业。"
repo: "MDz1C/Stanford-University-CS229-Machine-Learning"
repo_id: "R_kgDOUIqu-w"
url: "https://github.com/MDz1C/Stanford-University-CS229-Machine-Learning"
language: "TeX"
stars: 6
license:
last_push: 2026-11-14
archived: false
starred: 2026-11-18
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# MDz1C/Stanford-University-CS229-Machine-Learning

## 用途与边界

首页称收录 2026 春季个人听课笔记与 2025 夏季作业，实际查核文件后，核心是一份 278 页官方原版讲义（`notes/Original_notes-CS229_Spring26.pdf`，Tengyu Ma 与 Andrew Ng 2026 年 8 月版，零批注），搭配三套未写完的个人作业（题面上游取自 `@flawnn/CS229`）。

系统补机器学习理论，这份新版官方讲义值得精读，内容已更新到双下降、扩散模型、大语言模型推理与近端策略优化（PPO）。两份 CS229 收藏的 15 题题号与顺序完全一致；自学宜用本仓读讲义，做题与对代码去 [[stanford-cs229-summer2026 (hanange39)|stanford-cs229-summer2026]]。

## 先修知识

有概率论、多元微积分与 Python/NumPy 基础即可读讲义；矩阵求导、拉格朗日对偶与特征分解要补线性代数（官方线代讲义未收入本仓）。读讲义和跑已完成的 PS1 脚本仅用 CPU，无需显卡或密钥。

## 章节

278 页讲义分六编 21 章与附录 A（高斯与 KL 恒等式）：监督学习（线性与逻辑回归、广义线性模型 GLM、高斯判别分析 GDA、核方法、支持向量机 SVM）；深度网络与反向传播；泛化、双下降、样本复杂度与隐式正则；无监督（K-means、期望最大化算法 EM、变分推断、主成分分析 PCA、独立成分分析 ICA）；生成与基础模型（扩散、低秩适配 LoRA、检索增强生成 RAG、Transformer、混合专家 MoE、思维链强化学习 RLVR）；强化学习（马尔可夫决策过程 MDP、线性二次调节器 LQR、REINFORCE、PPO）。

作业完成度低：`instructions/*-sol.tex` 全空；书面只有 6 页不可检索手写图 `ps1/ps1_solved.pdf`，PS2、PS3 无书面解。代码只做完 PS1 五题与 PS2 前三题，其余未完成，PS3 还缺 `peppers-*.tiff`。

## 学习路线

读讲义优先第 1–4、8–9、11–12 章（贴近高维噪声建模），第五编按需选读，第六编对照强化学习教材即可。

个人作业别当标准答案。逐页重推 `ps1_solved.pdf` 全部 6 页并静态审读多份源码，查出多处硬伤：

- 书面（PS1）：题 2(a)(i) 权重矩阵 $W$ 错写成 $2\operatorname{diag}(w)$（应为 $\frac{1}{2}\operatorname{diag}(w)$，差 4 倍），连带 2(a)(iii) 多出系数 $\frac{1}{2}$；题 4(a) 逆向证明把投影阵 $X^T(XX^T)^{-1}X$ 当单位阵约掉（$n<d$ 时秩仅 $n$）；题 1(d) 选做移项重减了 $1$；题 5(a) 闭式解漏求逆号。
- 代码（静态审读）：PS2 `mnist/nn.py` 读 `.csv` 会报错（仓内是 `.csv.gz`），`forward_prop` 矩阵乘序写反，`backward_prop` 写两行即断，正则版与 `simple_nn.py`、PS3 `k_means.py` 和 `gmm.py` 均留空；`poisson.py` 未存预测且 `theta_0=None` 会报错，`logreg.py` 用 L2 而非题面 L1 停机。

三套 `ps*/README.md` 均让跑 `uv pip install -r environment.txt`，但仓内并无该文件（仅 `ps2/src/.python-version` 写 `3.12`）。已完成脚本改用 `Path(__file__).parent` 定位数据，在任意目录都能直接跑。

## 相关课程

概率衔接 [[Harvard Stat 110]] 与 [[L2 离散概率论]]，多元微分衔接 [[数学分析（多元）]]，代码衔接 [[Python 科学计算 (NumPy & Pandas)]]，笔记库缺独立线代课。

## 第一次用

先翻 `notes/Original_notes-CS229_Spring26.pdf` 目录与附录 A.1（第 267 页）。想试梯度下降步长，打开 `ps1/src/gd_convergence/experiment.py`：目标函数 $x^2+2y^2$、初值 $(-1,0.5)$，手算学习率 `0.01` 首步得 $(-0.98,0.48)$，学习率 `0.6` 时第二坐标每步乘 $-1.4$ 发散，再对照轨迹图。

## 和现有笔记怎么连

- [[11-03-多元函数极值与曲面切平面]]：§2.1–2.2 用 Hessian 正定判极小值，PS1 `gd_convergence` 追问了碗底确定后为何步长超过 $2/\lambda_{\max}$ 仍会跨谷发散。
- [[Stat110-02-Ch7-联合分布与多元正态]]：2.7 节用正交残差 $W$ 推二元条件正态，讲义附录 A.1（第 267 页）把同一手法推广到高维分块矩阵，直接用于 GDA 与扩散模型。
- [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]：2.1 节 Jensen 不等式与 Chernoff 指数界思路，分别接上讲义第 11.2 节 EM 推导和第 8.3 节 Hoeffding 样本复杂度界。

## 相关项目

- [[stanford-cs229-summer2026 (hanange39)|stanford-cs229-summer2026]]：搭配，三套作业解答与代码齐全。
- [[Book-Mathematical-Foundation-of-Reinforcement-Learning (MathFoundationRL)|Book-Mathematical-Foundation-of-Reinforcement-Learning]]：互补，第六编强化学习完整证明看那边。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：互补，量化指标与回测入门看那份教程。
- [[dive-into-llms (Lordog)|dive-into-llms]]：进阶，第五编原理看完接那边的微调与安全实践。

## 资料入口

- [GitHub 仓库](https://github.com/MDz1C/Stanford-University-CS229-Machine-Learning)：官方讲义、题面与部分代码
- [2026 春季官方讲义](https://github.com/MDz1C/Stanford-University-CS229-Machine-Learning/tree/main/notes)：`Original_notes-CS229_Spring26.pdf`（278 页）
- [梯度下降实验](https://github.com/MDz1C/Stanford-University-CS229-Machine-Learning/tree/main/ps1/src/gd_convergence)：`experiment.py` 与轨迹图
- [斯坦福 CS229 课程主页](https://cs229.stanford.edu/)：官方主页
- [2025 夏季作业上游](https://github.com/flawnn/CS229/tree/main)：题面来源

GitHub 上没有正式发布；在素材里没有看到项目级许可声明，复用代码前需要问作者，核对提交 `5316cf6`。

## 我的笔记
