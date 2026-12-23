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

仓库虽叫 CV，实为四门中文深度学习视频课的 157 份 `.ipynb` 笔记（约 227 MB，内嵌大量截图），涵盖 PyTorch、深度学习基础、视觉、序列模型、Transformer 与 RAG（检索增强生成）。全库只有笔记和 README，不含数据、辅助脚本或量化案例；README 后半段多为微信群与内推广告，学习看顶部入口和编号文件即可。

对你补机器学习和 PyTorch 底子，它值得挑着学，不必全刷。最适合配李沐、土堆视频练熟 PyTorch 和序列网络，纯视觉与过时的 TensorFlow 1.x 作业直接跳过。

## 先修知识

有 Python、多元微积分和基础概率就能直接开始。1xx 基础篇、2xx 前半段在 CPU 上即可跑；2xx 有 26 篇调 GPU（大卷积网、Transformer、BERT 需显卡加速，`230` 需多卡）。`100–354` 全部免密钥，只有 `401`、`404`、`405`、`407–409` 调 DeepSeek 接口，需按 `401` 说明充值并配 `DEEPSEEK_API_KEY`。

## 章节

157 份笔记按百位编号分四块：

- `100–122`（23 篇）：土堆 PyTorch 入门，从 Dataset/DataLoader、`nn.Module` 与卷积池化讲到 CIFAR-10 训练验证和 GPU 切换。
- `200–268`（69 篇）：李沐《动手学深度学习》笔记，含基础（`202–215`，自动求导、回归、多层感知机与正则化）、视觉（`216–245`，ResNet、SSD、FCN）、序列与自然语言（`246–265`，自回归、RNN/LSTM、注意力、Transformer、BERT）及优化算法。
- `300–354`（55 篇）：吴恩达五门专项课讲义、测验和作业，29 篇纯图文无代码，26 篇为代码作业。
- `400–409`（10 篇）：大飞课程笔记，虽标称「大模型 Agent」，实讲 DeepSeek 接口、ChromaDB/LangChain RAG 与字符级小 Transformer（`406`），无工具调用或多步智能体；`500–5XX` 未上线。

## 学习路线

结合量化方向，先看 `103–108`、`114–120` 熟悉 PyTorch，再精读 `202–214` 打通训练、正则化与自动求导，接着看 `246–263` 补序列与 Transformer；想看手推反向传播可翻 `310–313` 和 `320–321` 的代码思路。`216–245`、`329–341` 图像专题和 `400–409` 可跳过或快扫。学完能独立用 PyTorch 写网络和训练循环，掌握主流序列结构。

读代码发现（未实际运行）几处过时栈和缺失坑：

- `200–268` 写于 `Python 3.6.3` 和 `d2l==0.17.0` 时期，44 篇调用 `d2l` 辅助库（含 `train_ch3`、`train_ch6` 等旧函数）；新版 `d2l==1.0.3` 既删了这些函数，又锁死 `numpy==1.23.5`（Python 3.12 以上装不上），`0.17.x` 同样锁旧依赖。建议把 2xx 当图解对照，代码用原生 PyTorch 重写或看原书新版。另 `117`、`233` 等 5 篇仍用旧参数 `pretrained=True`。
- `300–354` 基于 `tensorflow==1.8.0`、`Keras==2.1.5` 和 `scipy==1.2.1`（见 `300`），7 篇用已移除的 TF 1.x `tf.Session`/`tf.contrib`，8 篇用独立 `keras`，4 篇用已删的 `scipy.misc`，当代环境跑不通，当图文讲义看即可。
- 仓库不带数据与脚本：3xx 有 18 篇导入缺失的 `lr_utils`、`tf_utils`、`rnn_utils` 等模块，`103–105` 读本地图片，需从 README 百度网盘另下；4xx 读缺失的 `my_knowledge/` 和 `test/`，`403–405` 写死 Windows 路径 `model_dir\BAAI\...`，Linux 需改斜杠，`405` 的 `from langchain.prompts import PromptTemplate` 在 LangChain 1.0 起也需改用 `langchain_core.prompts`。
- 笔记偶有手误（如 `204` 将向量对标量求导写为标量，`207` 似然式误作 $1^{-l(y,y')}$），公式以原书或数学笔记为准。

## 相关课程

微积分与反向传播衔接 [[数学分析（多元）]]；回归与序列衔接 [[Harvard Stat 110]] 和 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

不配环境可下载几个 `.ipynb` 用本地 Jupyter 看图文（GitHub 在线常漏图）。想在 CPU 上免数据、免 `d2l` 试跑，克隆后建并激活虚拟环境，装 `torch` 和 `jupyter`，打开 `205_自动求导.ipynb` 跑完 10 个代码格验证自动求导。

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
