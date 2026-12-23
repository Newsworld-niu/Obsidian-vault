---
categories:
  - "[[Repos]]"
repo_groups:
  - "数学与机器学习"
  - "智能体框架与应用"
repo_type: course
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[NumPy]]"
keywords:
  - "深度学习"
  - "PyTorch"
  - "李沐"
  - "吴恩达"
  - "Jupyter Notebook"
  - "中文笔记"
  - "土堆"
  - "动手学深度学习"
  - "d2l"
  - "CNN"
  - "RNN"
  - "Transformer"
  - "BERT"
  - "RAG"
  - "LangChain"
  - "ChromaDB"
  - "DeepSeek"
aliases:
  - "CV"
summary: "虽名为 CV，实为 157 篇深度学习中文视频笔记，含 PyTorch、李沐、吴恩达与 RAG。"
repo: "AccumulateMore/CV"
repo_id: "R_kgDOHGP7Lw"
url: "https://github.com/AccumulateMore/CV"
language: "Jupyter Notebook"
stars: 24452
license:
last_push: 2026-12-19
archived: false
starred: 2026-04-02
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# AccumulateMore/CV

## 用途与边界

仓库虽叫 CV，实为四门深度学习视频课的 157 份中文 `.ipynb` 笔记（内嵌截图），涵盖 PyTorch、基础、视觉、序列与 RAG（检索增强生成）。全库不含数据、脚本或量化案例，README 后半段多为广告，看顶部入口和编号文件即可。

补 PyTorch 和深度学习底子时值得挑着看，配李沐和土堆视频练熟代码与序列网络即可，纯视觉和依赖 TensorFlow 1.x 或旧 Keras 的作业直接跳过。

## 先修知识

有 Python、多元微积分和基础概率就能开始。1xx 与 2xx 基础篇 CPU 可跑，2xx 从 `220` 起的卷积网、Transformer 和 BERT 训练较慢，最好有显卡。密钥方面，1xx 到 3xx 全部免密钥，仅 4xx 多数笔记调 DeepSeek 需充值配密钥。

## 章节

157 份笔记按百位编号分四块：

- `100–122`（23 篇）：土堆 PyTorch 入门，涵盖 DataLoader、`nn.Module`、卷积池化与 CIFAR-10 训练验证。
- `200–268`（69 篇）：李沐《动手学深度学习》笔记，含基础（自动求导、回归、正则化）、视觉（ResNet、SSD、FCN）与序列（RNN/LSTM、注意力、Transformer、BERT）。
- `300–354`（55 篇）：吴恩达五门专项课讲义、测验和作业，过半为纯图文无代码。
- `400–409`（10 篇）：大飞课程笔记，虽标称「大模型 Agent」，实讲 DeepSeek 接口、RAG 与字符级小 Transformer，尚无多步智能体；预告的 `500–5XX` 未上线。

## 学习路线

结合量化方向，先看 1xx 数据与训练套路熟悉 PyTorch，再精读 2xx 基础与序列篇（到 Transformer）；想练手推反向传播可做 3xx 只用 NumPy 的前期作业，图像、TensorFlow 1.x/旧 Keras 作业与 4xx 可跳过。学完能独立用 PyTorch 写网络与训练循环。

读代码发现（未实际运行）上手前要注意三件事：

- 照 `201` 直接装 `d2l` 会得到 1.0.3：Python 3.12 以上装不上，更早版本也有约三分之一笔记缺旧函数或参数对不上。按源码判断（未实测），想跑 2xx 代码可先试笔记原用的 `d2l==0.17.0`，另装 `torch`、`torchvision` 和 `ipython<9`；仍不行再当图解看，代码用原生 PyTorch 重写。
- 3xx 作业分两类：`322`、`337–341` 和 `349`、`350`、`352–354` 依赖 TensorFlow 1.x 或旧 Keras（部分还调已移除的 `scipy.misc.imread`），当讲义看即可；`310–313`、`320`、`321`、`348`、`351` 只用 NumPy 等常规库，读代码看 `310` 可直接试，其余要先补缺的辅助文件。
- 仓库不带数据集和辅助脚本：数据集在 README 的百度网盘，但 3xx 作业导入的 `lr_utils`、`rnn_utils` 等脚本是否也在网盘里，README 没有说明；1xx 前几篇的图片同样不在库里。

另外笔记偶有手误，公式以原书或数学笔记为准。比如 `204` 文字把 $m$ 维向量对标量求导误写成标量，按该页分子布局应为 $m$ 维列向量（以同页截图为准）；`207` 把 L2 损失的高斯似然误写成 $1^{-l(y,y')}$（恒等于 1），正确应正比于 $e^{-l(y,y')}$。

## 相关课程

微积分与反向传播衔接 [[数学分析（多元）]]；回归与序列衔接 [[Harvard Stat 110]] 和 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

只想看图文，装好 Jupyter 后下载几个 `.ipynb` 打开即可，不用装 PyTorch（README 提醒用 PyCharm 打开会漏图，GitHub 在线预览也常漏图）。想在 CPU 上免数据、免 `d2l` 试跑，克隆后建并激活虚拟环境，装 `torch` 和 `jupyter`，打开 `205_自动求导.ipynb` 跑完 10 个代码格验证自动求导。

## 和现有笔记怎么连

- [[Stat110-04-Ch9-条件期望与Adam-Eve法则]]：2.3 节性质 5 证明均方误差最优预测是条件期望 $E[Y\mid X]$、限定线性即 OLS，对应 `206` 与 `246` 的均方误差目标。
- [[Stat110-06-Ch11-马尔可夫链与可逆性]]：2.1 节马尔可夫性衔接 `246_序列模型.ipynb` 的滞后窗自回归与多步误差累积。
- [[11-01-多元函数的微分与基本性质]]：1.10 节 Jacobian 与 2.3 节链式法则补全 `204`、`205` 和 `311–313` 反向传播略过的证明。

## 相关项目

- [[Stanford-University-CS229-Machine-Learning (MDz1C)|Stanford-University-CS229-Machine-Learning]]：补经典机器学习推导，本库补深度学习与 PyTorch。
- [[dive-into-llms (Lordog)|dive-into-llms]]：补完本库 PyTorch 与 Transformer 后，切过去学微调与对齐。
- [[Book-Mathematical-Foundation-of-Reinforcement-Learning (MathFoundationRL)|Book-Mathematical-Foundation-of-Reinforcement-Learning]]：本库学监督与序列网络，那本补强化学习推导。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：本库打模型底子，那篇把指标与回测接上金融数据。

## 资料入口

- [GitHub 仓库](https://github.com/AccumulateMore/CV)：157 份 `.ipynb` 笔记、课程视频链接与百度网盘数据集入口

README 没有给出独立官网或在线文档。在素材里没有看到项目级许可声明，复用代码前需要问作者。GitHub 上没有正式发布，核对提交 `cdff03a`。

## 我的笔记
