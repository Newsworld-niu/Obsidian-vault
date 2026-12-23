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

看课件有 Python 和基础概率就能开始；跑代码需先会 PyTorch 和 `transformers`。硬件与密钥门槛分化大：第 4 章数学蒸馏要至少 40 GB 显存和 50 GB 磁盘，第 9 章全参微调至少 3 张 80 GB A100，第 11 章 RLHF（人类反馈强化学习）作者在 A800 上占约 10 GB 显存、跑 35 分钟；第 2、6、10 章及第 5 章选做部分要通义千问或 OpenAI 密钥，只有第 7 章隐写免密钥且 CPU 可跑。

## 章节

11 章分三块：第 1、2、4 章讲微调部署、提示与思维链（Chain of Thought，分步推理）及用 `Qwen2.5-Math-1.5B` 蒸馏 DeepSeek-R1 解数学题；第 3、5、6、7、10 章偏安全，涵盖知识编辑、水印、越狱评测（仅限安全研究）、文本隐写和智能体安全；第 8、9、11 章讲多模态、界面智能体和近端策略优化（PPO）对齐。

11 份 `.ipynb` 中有 7 份（第 1、2、3、5、6、8、10 章）无代码单元，只复制了说明，真实代码挂在夸克网盘或 EasyEdit、X-SIR、EasyJailbreak、NExT-GPT、R-Judge 等外部库；第 9 章仅有一格留空路径的清洗脚本，自带多步代码的只有第 4、7、11 章。

## 学习路线

现先读第 1、2、4、11 章课件，理清预训练、监督微调（SFT）、推理蒸馏和对齐流程。补完 PyTorch 且备好 12 GB 以上显卡，再按第 11 章到第 4 章动手。

读源码发现（未实际运行）几处过时写法和实操坑：

- 第 1 章课件更新到 DeepSeek-R1，实践仍以 BERT 为例，部署依赖停在 `transformers==4.30.2` 和 `torch==2.0.0`；第 2 章用旧版 `dashscope.Generation.call(prompt=...)`，普通调用示例的注释还吞了换行，照抄报语法错；第 5、6、8、10 章用 `Baichuan-7B`、`Llama-2`、`gpt-3.5-turbo` 或 PyTorch 1.13.1 加 CUDA 11.6 的 NExT-GPT 栈。第 8、9、10 章内页课件链接指着旧目录，要从根目录目录表进。
- 第 4 章 `sft_math.ipynb` 第 31 格导入 `openmathinst_utils`，全库没有该文件也未安装，评测会报错，需自行补回或改用课件提到的 `Math-Verify`；训练只筛了纯数字答案（15310 条），且直接复制 `input_ids` 当 `labels`，没遮盖提问部分损失。
- 第 11 章带了全库唯一 `requirements.txt`，必须锁死里面的 `trl==0.9.4`，`trl` 0.12 起已删除旧版 `PPOConfig` 的 `model_name` 并重写接口；清单还漏了 `wandb`，但代码写死 `wandb.init()`，无账号时要删掉 `log_with="wandb"` 和初始化语句。

## 相关课程

提示词衔接 [[Google Prompting Essentials]]；水印检验与 KL 散度衔接 [[Harvard Stat 110]] 和 [[L2 离散概率论]]。

## 第一次用

不配环境，直接看 `documents/chapter1/dive-into-llm.pdf` 和 `documents/chapter11/RLHF.pdf`。想在 CPU 上免密钥试跑唯一自包含代码，克隆后建并激活虚拟环境，装 `torch`、`transformers`、`jupyter`，打开 `documents/chapter7/llm_stega.ipynb` 跑三格（第 0 格残留旧报错，重跑即可），用约 500 MB 的 GPT-2 对比隐写与普通生成；国内可从 `hf-mirror.com` 下载模型。

## 和现有笔记怎么连

- [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]：2.1 节推论 3 证出 KL 散度非负且仅两分布相同时为零，解释第 11 章 PPO 为何拿它当防跑偏惩罚；2.3 节正态近似对应第 5 章水印检验。
- [[PD-12-中心极限定理与置信区间假设检验]]：2.1 节二项分布高斯近似说明标准化应除以文本长度 $|x|$ 的平方根，对照即知第 5 章 `watermark.pdf` 第 14 页（页码 12/44）误写成了词表大小 $|V|$。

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
