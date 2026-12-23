---
categories:
  - "[[Repos]]"
repo_groups:
  - "数学与机器学习"
  - "编程自学与课程"
repo_type: course
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[Prompt Engineering]]"
keywords:
  - "大语言模型"
  - "微调"
  - "上海交大"
  - "编程实践"
  - "大模型安全"
  - "SFT"
  - "RLHF"
  - "PPO"
  - "思维链"
  - "模型水印"
  - "隐写术"
  - "知识编辑"
  - "GUI 智能体"
  - "Hugging Face"
  - "PyTorch"
aliases:
  - "dive-into-llms"
summary: "上海交大开源的大模型中文实践教程，11 章含课件与实验，覆盖微调、推理、对齐与安全。"
repo: "Lordog/dive-into-llms"
repo_id: "R_kgDOLrbIZQ"
url: "https://github.com/Lordog/dive-into-llms"
language: "Jupyter Notebook"
stars: 62536
license:
last_push: 2025-10-10
archived: false
starred: 2026-04-02
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Lordog/dive-into-llms

## 用途与边界

上海交大张倬胜团队整理的中文大模型教程，共 11 章，每章含课件、说明与 `.ipynb`。它偏工程流程和前沿导览，不推导网络或优化理论，也不含量化金融案例。

你还在补机器学习底子、目标是量化研究，眼下不必整套学。花半天看几章课件搭起大模型全景即可，知识编辑、水印、越狱、多模态和界面智能体都可先跳过。

## 先修知识

看课件有 Python 和基础概率就能开始；动手跑代码要先会 PyTorch 和 `transformers`。大多数章节要大显存显卡或外部接口密钥（比如第 4 章数学蒸馏要求至少 40 GB 显存），最适合在纯 CPU 上免密钥试跑的是第 7 章隐写。

## 章节

11 章分三块：第 1、2、4 章讲微调部署、提示与思维链（Chain of Thought，分步推理）及数学推理蒸馏；第 3、5、6、7、10 章偏安全，涵盖知识编辑、水印、越狱评测（仅限安全研究）、文本隐写和智能体安全；第 8、9、11 章讲多模态、界面智能体和基于近端策略优化（PPO）的人类反馈强化学习（RLHF）对齐。

多数 `.ipynb` 只是复制了文字说明、没有代码单元，真实代码要从网盘下或另克隆外部仓库；仓内自带多步可运行代码的只有第 4、7、11 三章。

## 学习路线

先读第 1、2、4、11 章课件，理清预训练、监督微调（SFT）、推理蒸馏和对齐流程。补完 PyTorch 且备好显卡后，再按第 11 章到第 4 章动手。

读源码发现（未实际运行）动手前有三类坑：

- 早几章不要照搬环境和示例：实践依赖多停在 2023 年前后的旧版本，照装多半对不上；第 2 章普通调用示例的注释还吞了换行，照抄报语法错。
- 第 4 章没有依赖清单，建议照 notebook 记录装 `transformers` 4.52.3 和 `torch` 2.7.0，别之后单独装最新 `vllm`（会把 `transformers` 升回 5.x 导致训练参数报错；按依赖条件推算 `vllm` 0.9.0 可配，未实测）；评测导入的 `openmathinst_utils` 也不在仓库里，需自行补回或改用课件提到的 `Math-Verify`。另外训练只筛了纯数字答案，且未遮盖提问部分的损失。
- 第 11 章务必按它的 `requirements.txt` 锁死 `trl==0.9.4`，新版 `trl`（0.12 起）改写了 PPO 接口会报错。这份清单漏了 `wandb`，无账号时需删掉 `log_with="wandb"` 和整个 `wandb` 单元格（含 `import wandb` 与 `wandb.init()`）。

## 相关课程

提示词衔接 [[Google Prompting Essentials]]；水印检验与 KL 散度衔接 [[Harvard Stat 110]] 和 [[L2 离散概率论]]。

## 第一次用

不配环境，直接看 `documents/chapter1/dive-into-llm.pdf` 和 `documents/chapter11/RLHF.pdf`。想在 CPU 上免密钥试跑最轻的自包含代码，克隆后建并激活虚拟环境，装 `torch`、`transformers`、`jupyter`，打开 `documents/chapter7/llm_stega.ipynb` 跑三格（第 0 格残留旧报错，重跑即可；国内可从 `hf-mirror.com` 下约 500 MB 的 GPT-2）。跑完屏幕不打印正文，打开同目录的 `outputs-gpt2-stega.txt` 和 `outputs-gpt2-normal.txt` 对比。

## 和现有笔记怎么连

- [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]：2.1 节推论 3 证出 KL 散度非负且仅两分布相同时为零，解释第 11 章 PPO 为何拿它当防跑偏惩罚；2.3 节正态近似对应第 5 章水印检验。
- [[PD-12-中心极限定理与置信区间假设检验]]：2.1 节二项分布高斯近似给出标准化式 $z=\frac{|x|_g-\gamma|x|}{\sqrt{|x|\gamma(1-\gamma)}}$（$|x|$ 为文本长度），对照即知第 5 章 `watermark.pdf` 第 14 页（页码 12/44）把分子和分母里的 $|x|$ 都误写成了词表大小 $|V|$。

## 相关项目

- [[Book-Mathematical-Foundation-of-Reinforcement-Learning (MathFoundationRL)|Book-Mathematical-Foundation-of-Reinforcement-Learning]]：教材重推导且无 PPO 代码，本库第 11 章补上 `trl` 实操。
- [[CV (AccumulateMore)|CV]]：先用它补 PyTorch 与神经网络基础，再来做本库微调。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：前者练金融指标与回测，本库专讲通用大模型工程。

## 资料入口

- [GitHub 仓库](https://github.com/Lordog/dive-into-llms)：11 章课件、说明与 `.ipynb`
- [昇腾《大模型开发全流程》学习专区](https://www.hiascend.com/edu/growth/lm-development#classification-floor-1)：README 给的国产化公益延伸课
- [主讲教师张倬胜主页](https://bcmi.sjtu.edu.cn/home/zhangzs/)：作者主页

在素材里没有看到项目级许可声明，复用代码前需要问作者。最新正式发布为 2025-06-12 的 `v1`，核对提交 `f84c042`。

## 我的笔记
