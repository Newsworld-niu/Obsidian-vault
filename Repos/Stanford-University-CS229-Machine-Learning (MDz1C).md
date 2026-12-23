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

这个仓库首页称收录个人听课笔记与作业，真正有用的是里面打包的 278 页斯坦福 CS229 2026 春季官方原版讲义（`notes/Original_notes-CS229_Spring26.pdf`，Tengyu Ma 与 Andrew Ng 2026 年 8 月版，零批注）。

想系统补机器学习理论，直接拿这份讲义当主教材；内容已更新到双下降、扩散模型、大语言模型推理和近端策略优化（PPO）。仓内 2025 夏季作业和 [[stanford-cs229-summer2026 (hanange39)|stanford-cs229-summer2026]] 的 15 题题号一致，但没写完，做题对答案去那边。

## 先修知识

有概率论、多元微积分与 Python/NumPy 基础即可读讲义；大一的线代够起步，矩阵求导、伪逆、奇异值分解这类用到时再查（官方线代讲义未收入本仓）。读讲义和跑已完成的 PS1 脚本仅需 CPU，无显卡或密钥要求。

## 章节

278 页讲义分六编 21 章与附录 A（高斯与 KL 散度恒等式）：监督学习讲回归、广义线性模型（GLM）和支持向量机（SVM）；深度学习讲神经网络与反向传播；泛化与正则讲偏差-方差、双下降和隐式正则；无监督讲 K-means、期望最大化（EM）与主成分分析（PCA）；生成与基础模型讲扩散模型、Transformer 与推理；强化学习讲马尔可夫决策过程（MDP）、线性二次调节器（LQR）和 PPO。

另附 2025 夏季三套题面（上游 `@flawnn/CS229`）、空白 `instructions/*-sol.tex` 和 6 页不可检索手写图 `ps1/ps1_solved.pdf`。

## 学习路线

讲义不用从头通读，按量化建模优先级分四档：

- 先读第 1–4 章与第 10–12 章：前四章把极大似然、指数族和多元正态接到回归、分类与 GLM 上；第 10–12 章由 K-means 铺垫 EM（估隐状态混合分布），再用 PCA 压共线性特征。
- 精读第 8–9 章：金融特征多、噪声大、回测极易过拟合，这两章用霍夫丁（Hoeffding）不等式说清样本量与泛化误差，又把正则化、交叉验证和贝叶斯高斯先验串在一起。注意这两章假设样本独立同分布，9.3 节交叉验证是随机切分，行情数据要按时间先后切，否则会用到未来信息。
- 扫一眼第 5–6 章（核与 SVM），第 7、14–18 章等做深度或大模型再查。
- 跳过第 13 章与第 19–21 章，强化学习另看专门教材更省力。

作业别用这份：PS2 没有书面推导，代码只做完题 1、3、4；PS3 全空。已写的也有推导错，例如 PS1 题 2(a)(i) 原题损失前有 $\frac{1}{2}$，手写解把加权矩阵 $W$ 错写成 $2\operatorname{diag}(w)$（差 4 倍）。

## 相关课程

概率衔接 [[Harvard Stat 110]] 与 [[L2 离散概率论]]，多元微分衔接 [[数学分析（多元）]]，代码衔接 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

打开 `notes/Original_notes-CS229_Spring26.pdf`，读第 9.4 节看高斯先验怎样压住高维参数范数，再翻附录 A.1（第 267 页）的条件高斯推导。也可对照 `ps1/src/gd_convergence/experiment.py`，手算 $x^2+2y^2$ 在 $(-1,0.5)$ 处学习率 `0.01` 的首步 $(-0.98,0.48)$，以及 `0.6` 时第二个坐标每步乘 $-1.4$、发散。

## 和现有笔记怎么连

- [[11-03-多元函数极值与曲面切平面]]：§2.1–2.2 用 Hessian 正定判极小值，对照 PS1 梯度下降实验能看懂碗底确定后为何步长超过 $2/\lambda_{\max}$ 仍会发散。
- [[Stat110-02-Ch7-联合分布与多元正态]]：2.7 节用正交残差推二元条件正态，讲义附录 A.1（第 267 页）推广到高维分块矩阵，衔接高斯判别分析与扩散模型。
- [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]：2.1 节 Jensen 不等式与 Chernoff 思路，分别接上讲义第 11.2–11.3 节 EM 与第 8.3 节 Hoeffding 泛化界。

## 相关项目

- [[stanford-cs229-summer2026 (hanange39)|stanford-cs229-summer2026]]：搭配，三套作业解答与代码齐全。
- [[Book-Mathematical-Foundation-of-Reinforcement-Learning (MathFoundationRL)|Book-Mathematical-Foundation-of-Reinforcement-Learning]]：互补，强化学习完整证明看那边。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：互补，量化指标与回测入门看那份教程。
- [[dive-into-llms (Lordog)|dive-into-llms]]：进阶，讲义第五编看完接那边的微调与安全实践。
- [[approachingalmost (abhishekkrthakur)|approachingalmost]]：进阶，本讲义打机器学习理论基础，学完想练 Kaggle 表格与竞赛工程套路看那本书。

## 资料入口

- [GitHub 仓库](https://github.com/MDz1C/Stanford-University-CS229-Machine-Learning)：官方讲义、题面与部分代码
- [2026 春季官方讲义](https://github.com/MDz1C/Stanford-University-CS229-Machine-Learning/tree/main/notes)：`Original_notes-CS229_Spring26.pdf`（278 页）
- [梯度下降实验](https://github.com/MDz1C/Stanford-University-CS229-Machine-Learning/tree/main/ps1/src/gd_convergence)：`experiment.py` 与轨迹图
- [斯坦福 CS229 课程主页](https://cs229.stanford.edu/)：官方主页
- [2025 夏季作业上游](https://github.com/flawnn/CS229/tree/main)：题面来源

GitHub 上没有正式发布；仓库里没有看到项目级许可声明，复用代码前需要问作者，核对提交 `5316cf6`。

## 我的笔记
