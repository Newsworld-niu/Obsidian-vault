---
categories:
  - "[[Likes]]"
like_group: AI 用法
summary: "六阶段名校免费 AI 公开课路线（含 CS336、CS329Z），附当前起步建议与每阶段验收项目。"
author:
  - Tao Wang
  - mentalium
  - bakigul
topics:
  - "[[Python]]"
  - "[[Probability]]"
tweets:
  - "https://x.com/Tao100086/status/2121090869004583272"
  - "https://x.com/mentalium_/status/2120180776343855478"
  - "https://x.com/bakigulai/status/2127262604418547811"
posted: 2026-11-29
created: 2026-12-25
updated: 2026-12-25
---

# AI 自学路线

按你现在的 L2 数学（概率 [[Harvard Stat 110]]、微积分、线代）和 Python 基础，**直接跳过阶段 0，现在最值得先做这三步**：

1. **先打机器学习与深度学习底子**：[[Karpathy 的教学项目]]（*Neural Networks: Zero to Hero*）配 Stanford **CS229**，把反向传播和基础模型自己手写一遍。
2. **真想懂大模型底层再啃 CS336**：[Stanford CS336](https://cs336.stanford.edu/)（从零写分词器、Transformer、GPU kernel 到后训练），完成作业 1 胜过刷十个播放列表。
3. **写智能体系统看 CS329Z**：[Stanford CS329Z](https://cs329z.stanford.edu/)（2026 秋，不靠框架手写 Agent 与评测）。

作者 Tao Wang 最关键的提醒只有一句：**一定要做作业，光看视频等于没学。**

## 一、六阶段免费公开课总表（完整链接见表后）

| 阶段 | 主线推荐（必看） | 可选补充 | 阶段验收项目 |
| :--- | :--- | :--- | :--- |
| **0. 编程与数学**（你可跳过） | Stanford Code in Place、3B1B 线代、MIT 18.06、Stanford CS109 | CS50P、ENGR108、Harvard Stat 110、3B1B 微积分 | 打牢线代、概率与 Python 基础 |
| **1. 机器学习** | Stanford CS229（2018 吴恩达版） | Coursera ML 专项、Cornell CS4780 | 用 NumPy 从零实现线性回归、逻辑回归与 k-means，再跑通一个 Kaggle 数据集 |
| **2. 深度学习与视觉** | Karpathy Zero to Hero、Stanford CS231n（2025） | 3B1B 神经网络系列、UMich EECS 498/598、fast.ai、MIT 6.S191、CS230、CS236、MIT 6.S184 扩散/流匹配 | 做完 CS231n 或 EECS 498 作业，微调一个 ViT 或检测模型 |
| **3. NLP 与大模型** | Stanford CS224N（2024）、Stanford CS336（2026） | CME 295、CS25 前沿、CMU 11-711、HF LLM Course | 做完 CS336 作业 1：从零写 BPE 分词器和 Transformer 并训练起来 |
| **4. 强化学习** | Stanford CS234、Berkeley CS285 | Sutton & Barto 教材、David Silver 课、CS224R、OpenAI Spinning Up、HF Deep RL、CS329H RLHF、CS221 | 在 Gymnasium 实现 DQN 和 PPO；进阶可用 GRPO 微调小模型推理（可配 [[Book-Mathematical-Foundation-of-Reinforcement-Learning (MathFoundationRL)\|赵世钰 RL 教材]]） |
| **5. 智能体（Agent）** | Stanford CS329Z、Berkeley Agent 三部曲 | CS329A 自我改进、CS222 阅读材料、HF Agents Course | 做完 CS329Z HW1（不用框架手写 Agent）和 HW2（评测 Agent） |

### 全部课程直达链接

- **阶段 0**：[Stanford Code in Place](https://codeinplace.stanford.edu/)｜[CS50P](https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V)｜[3B1B 线代](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)｜[MIT 18.06](https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8)｜[ENGR108](https://www.youtube.com/playlist?list=PLoROMvodv4rMz-WbFQtNUsUElIh2cPmN9)｜[Stanford CS109](https://www.youtube.com/playlist?list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg)｜[Harvard Stat 110](https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo)｜[3B1B 微积分](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr)
- **阶段 1**：[Stanford CS229（2018 吴恩达版）](https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU)｜[Coursera ML 专项](https://www.coursera.org/specializations/machine-learning-introduction)｜[Cornell CS4780](https://www.youtube.com/playlist?list=PLl8OlHZGYOQ7bkVbuRthEsaLr7bONzbXS)
- **阶段 2**：[3B1B 神经网络系列](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi)｜[Karpathy Zero to Hero](https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ)｜[Stanford CS231n（2025）](https://www.youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16)｜[UMich EECS 498/598](https://www.youtube.com/playlist?list=PL5-TkQAfAZFbzxjBHtzdVCWE0Zbhomg7r)｜[fast.ai](https://fast.ai/)｜[MIT 6.S191](https://www.youtube.com/playlist?list=PLtBw6njQRU-rwp5__7C0oIVt26ZgjG9NI)｜[CS230](https://www.youtube.com/playlist?list=PLoROMvodv4rNRRGdS0rBbXOUGA0wjdh1X)｜[CS236](https://www.youtube.com/playlist?list=PLoROMvodv4rPOWA-omMM6STXaWW4FvJT8)｜[MIT 6.S184](https://www.youtube.com/playlist?list=PL57nT7tSGAAXwjhDYcxEycx5W7YoSrZyt)
- **阶段 3**：[Stanford CS224N（2024）](https://www.youtube.com/playlist?list=PLoROMvodv4rOaMFbaqxPDoLWjDaRAdP9D)｜[Stanford CS336（2026）](https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV)｜[CME 295](https://www.youtube.com/playlist?list=PLoROMvodv4rOCXd21gf0CF4xr35yINeOy)｜[CS25 前沿](https://www.youtube.com/playlist?list=PLoROMvodv4rNiJRchCzutFw5ItR_Z27CM)｜[CMU 11-711](https://www.youtube.com/playlist?list=PL8PYTP1V4I8D4BeyjwWczukWq9d8PNyZp)｜[HF LLM Course](https://huggingface.co/learn/llm-course)
- **阶段 4**：[Stanford CS234](https://www.youtube.com/playlist?list=PLoROMvodv4rN4wG6Nk6sNpTEbuOSosZdX)｜[Berkeley CS285](https://www.youtube.com/playlist?list=PL_iWQOsE6TfVYGEGiAOMaOzzv41Jfm_Ps)｜[Sutton & Barto 教材](https://incompleteideas.net/book/the-book-2nd.html)｜[David Silver 课](https://www.youtube.com/playlist?list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ)｜[CS224R](https://www.youtube.com/playlist?list=PLoROMvodv4rPwxE0ONYRa_itZFdaKCylL)｜[OpenAI Spinning Up](https://spinningup.openai.com/)｜[HF Deep RL](https://huggingface.co/learn/deep-rl-course)｜[CS329H RLHF](https://web.stanford.edu/class/cs329h/)｜[CS221](https://www.youtube.com/playlist?list=PLoROMvodv4rMeDqwS1yFl3j3sR_-MQNEN)
- **阶段 5**：[Stanford CS329Z](https://cs329z.stanford.edu/)｜Berkeley Agent 三部曲（[2024 秋](https://www.youtube.com/playlist?list=PLS01nW3RtgopsNLeM936V4TNSsvvVglLc) / [2025 春](https://www.youtube.com/playlist?list=PLS01nW3RtgorL3AW8REU9nGkzhvtn6Egn) / [2025 秋](https://www.youtube.com/playlist?list=PLS01nW3RtgoqGkm4UeqNeZLccW-OGc1fJ)）｜[CS329A](https://www.youtube.com/watch?v=6YnLB0XbTnI)｜[CS222 阅读材料](https://joonspk-research.github.io/cs222-fall24/)｜[HF Agents Course](https://huggingface.co/learn/agents-course)

## 二、两门新课速览（截至 2026-12-25 核对官网）

- **Stanford CS336（Language Modeling from Scratch）**：[课程主页](https://cs336.stanford.edu/) 与 [讲义仓库](https://github.com/stanford-cs336/lectures) 完全公开，串起分词、PyTorch 资源核算、模型架构、注意力替代与 MoE、GPU Kernel 与 Triton、并行训练、Scaling Laws、数据清洗与 SFT/RLHF 后训练。
- **Stanford CS329Z（Engineering AI Agents，2026 秋）**：由 Diyi Yang、Michael Ryan、John Yang 讲授，[官网](https://cs329z.stanford.edu/) 公开课表、讲义与作业，先从零手写 RAG、工具调用与智能体循环，再引入 DSPy、多代理、记忆、评测与安全，配两项实战作业和一个学期项目。注：课程录像为陆续放出，开刷前先看官网已更新到第几讲。

## 原推文

> [!quote]- Tao Wang · 2026-11-12
> 整理了一份从零自学 AI 的路线，全部用斯坦福、伯克利、MIT 等名校的免费公开课，YouTube 上都能看。
>
> 分 6 个阶段，大约一年：
> ① 数学和 Python 基础
> ② 机器学习：CS229
> ③ 深度学习与视觉：Karpathy Zero to Hero → CS231n
> ④ NLP 与 Transformer：CS224N → CS336（从零训练一个语言模型）
> ⑤ 强化学习：CS234 + 伯克利 CS285
> ⑥ Agent：斯坦福今年秋天新开的 CS329Z + 伯克利 Agent 系列公开课
>
> 最重要的建议：一定要做作业，光看视频等于没学。
>
> 阶段 0：编程与数学基础
>
> Python
> - [ ] ⭐ Stanford Code in Place（CS106A 的免费线上版）— 官网 (https://codeinplace.stanford.edu/)
> - [ ] ○ Harvard CS50P：讲得非常好的 Python 入门  YouTube (https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V)
>
> 线性代数
> - [ ] ⭐ 3Blue1Brown《线性代数的本质》：先建立直觉 — YouTube (https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)
> - [ ] ⭐ MIT 18.06（Gilbert Strang）：经典中的经典 — · YouTube (https://www.youtube.com/playlist?list=PLE7DDD91010BC51F8)
> - [ ] ○ Stanford ENGR108（Boyd，就是上一版提到的 EE103，现在改了编号），更偏应用 — · YouTube (https://www.youtube.com/playlist?list=PLoROMvodv4rMz-WbFQtNUsUElIh2cPmN9)
>
> 概率与微积分
> - [ ] ⭐ Stanford CS109 —  · YouTube 2022 (https://www.youtube.com/playlist?list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg)
> - [ ] ○ Harvard Stat 110（Joe Blitzstein）：公认最好的概率课之一 — · YouTube (https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo)
> - [ ] ○ 3Blue1Brown《微积分的本质》 — YouTube (https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr)
>
> 阶段 1：机器学习
>
> - [ ] ○ Coursera Machine Learning Specialization（吴恩达）：适合零基础，先建立直觉 — 官网 (https://www.coursera.org/specializations/machine-learning-introduction)
> - [ ] ⭐ Stanford CS229 —  · YouTube 2018 吴恩达版 (https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU)
> - [ ] ○ Cornell CS4780（Kilian Weinberger）：直觉讲得最清楚的机器学习课之一，和 CS229 互补 — · YouTube (https://www.youtube.com/playlist?list=PLl8OlHZGYOQ7bkVbuRthEsaLr7bONzbXS)
> - 验收项目：用 NumPy 从零实现线性回归、逻辑回归和 k-means，再用一个 Kaggle 数据集完整走一遍流程
>
> 阶段 2：深度学习 + 计算机视觉
>
> - [ ] ○ 3Blue1Brown 神经网络系列：用动画讲清反向传播和 Transformer — YouTube (https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi)
> - [ ] ⭐ Karpathy《Neural Networks: Zero to Hero》：从手写自动求导一路写到 GPT。这是理解深度学习最好的入门方式，后几集正好衔接阶段 3 —  ·YouTube (https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ)
> - [ ] ⭐ Stanford CS231n —  · YouTube 2025 (https://www.youtube.com/playlist?list=PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16)（2026 年春季的录像只对选课学生开放）
> - [ ] ○ UMich EECS 498/598（Justin Johnson）：相当于 CS231n 的加长版，作业质量很高，可以替代 CS231n —  · YouTube (https://www.youtube.com/playlist?list=PL5-TkQAfAZFbzxjBHtzdVCWE0Zbhomg7r)
> - [ ] ○ https://fast.ai/ Practical Deep Learning：先跑通，再深入原理 —  · YouTube (https://www.youtube.com/playlist?list=PLfYUBJiXbdtSvpQjSnJJ_PmDQB_VyT5iU)
> - [ ] ○ MIT 6.S191：轻量入门课，每年更新 —  · YouTube (https://www.youtube.com/playlist?list=PLtBw6njQRU-rwp5__7C0oIVt26ZgjG9NI)
> - [ ] ○ Stanford CS230 —  · YouTube Autumn 2025 (https://www.youtube.com/playlist?list=PLoROMvodv4rNRRGdS0rBbXOUGA0wjdh1X)
> - [ ] ○ 生成模型：Stanford CS236 —  · YouTube 2023 (https://www.youtube.com/playlist?list=PLoROMvodv4rPOWA-omMM6STXaWW4FvJT8)；MIT 6.S184 讲流匹配和扩散模型 —  · YouTube 2026 (https://www.youtube.com/playlist?list=PL57nT7tSGAAXwjhDYcxEycx5W7YoSrZyt)
> - 验收项目：完成 CS231n（或 EECS 498）的作业，再微调一个 ViT 或检测模型
>
> 阶段 3：NLP 与 Transformer
>
> - [ ] ⭐ Stanford CS224N — · YouTube Spring 2024 (https://www.youtube.com/playlist?list=PLoROMvodv4rOaMFbaqxPDoLWjDaRAdP9D)
> - [ ] ○ Stanford CME 295：Transformer 和 LLM 概览 —· YouTube Autumn 2025 (https://www.youtube.com/playlist?list=PLoROMvodv4rOCXd21gf0CF4xr35yINeOy)
> - [ ] ⭐ Stanford CS336 —  · YouTube Spring 2026 (https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV)
> - [ ] ○ Stanford CS25：用来跟进前沿 — · YouTube (https://www.youtube.com/playlist?list=PLoROMvodv4rNiJRchCzutFw5ItR_Z27CM)
> - [ ] ○ CMU 11-711 Advanced NLP（Graham Neubig）：覆盖面很广，包括 RAG 和 Agent — · YouTube (https://www.youtube.com/playlist?list=PL8PYTP1V4I8D4BeyjwWczukWq9d8PNyZp)
> - [ ] ○ Hugging Face LLM Course：工程实战 — 官网 (https://huggingface.co/learn/llm-course)
> - 验收项目：完成 CS336 作业 1，从零写一个 BPE tokenizer 和 Transformer 语言模型，并把它训练起来
>
> 阶段 4：强化学习
>
> - [ ] ○ Sutton & Barto《Reinforcement Learning》教材 — 免费在线版 (https://incompleteideas.net/book/the-book-2nd.html)
> - [ ] ○ David Silver RL 课（UCL × DeepMind 2015）：经典的理论入门 —  · YouTube (https://www.youtube.com/playlist?list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ)
> - [ ] ⭐ Stanford CS234：打 RL 基础 — · YouTube Spring 2024 (https://www.youtube.com/playlist?list=PLoROMvodv4rN4wG6Nk6sNpTEbuOSosZdX)
> - [ ] ⭐ Berkeley CS285（Sergey Levine）：深度强化学习最权威的课 —  · YouTube 2023 (https://www.youtube.com/playlist?list=PL_iWQOsE6TfVYGEGiAOMaOzzv41Jfm_Ps)
> - [ ] ○ Stanford CS224R：和 CS285 内容重叠，但用 RL 训练 LLM 的部分讲得更多 —  · YouTube (https://www.youtube.com/playlist?list=PLoROMvodv4rPwxE0ONYRa_itZFdaKCylL)
> - [ ] ○ OpenAI Spinning Up：给算法实现配上代码 — 官网 (https://spinningup.openai.com/)
> - [ ] ○ Hugging Face Deep RL Course — 官网 (https://huggingface.co/learn/deep-rl-course)
> - [ ] ○ Stanford CS329H：RLHF 和偏好学习，Autumn 2026 正在开课 — 官网 (https://web.stanford.edu/class/cs329h/)
> - [ ] ○ Stanford CS221：MDP 和博弈部分可以用来打基础 — · YouTube Autumn 2025 (https://www.youtube.com/playlist?list=PLoROMvodv4rMeDqwS1yFl3j3sR_-MQNEN)
> - 验收项目：在 Gymnasium 上实现 DQN 和 PPO。想进一步的话，用 GRPO 给一个小模型做推理能力的 RL 微调
>
> 阶段 5：Agent
>
> - [ ] ⭐ Stanford CS329Z Engineering AI Agents —  · YouTube 第 1 讲 (https://www.youtube.com/watch?v=DGI4vucR71w)（目前已公开 1–4 讲，后续讲座在官网陆续发布）
> - [ ] ⭐ Berkeley 的 Agent 公开课三部曲，按顺序看：
>   - LLM Agents（2024 秋）— · YouTube (https://www.youtube.com/playlist?list=PLS01nW3RtgopsNLeM936V4TNSsvvVglLc)
>   - Advanced LLM Agents（2025 春）—  · YouTube (https://www.youtube.com/playlist?list=PLS01nW3RtgorL3AW8REU9nGkzhvtn6Egn)
>   - Agentic AI（2025 秋）—  · YouTube (https://www.youtube.com/playlist?list=PLS01nW3RtgoqGkm4UeqNeZLccW-OGc1fJ)
> - [ ] ○ Stanford CS329A Self-Improving AI Agents：偏研究 — · YouTube 第 1 讲 (https://www.youtube.com/watch?v=6YnLB0XbTnI)
> - [ ] ○ Stanford CS222 AI Agents and Simulations：只有阅读材料，没有公开录像 — 官网 (https://joonspk-research.github.io/cs222-fall24/)
> - [ ] ○ Hugging Face Agents Course：动手做 — 官网 (https://huggingface.co/learn/agents-course)
> - 验收项目：完成 CS329Z 的 HW1（不用框架写一个 agent）和 HW2（评测一个 agent）
>
> 推文链接：https://x.com/Tao100086/status/2121090869004583272

> [!quote]- mentalium · 2026-11-10
> this is the most DANGEROUS thing on internet today
>
> Stanford’s free CS336 course teaches you how to build LLMs from scratch
>
> From tokenization and Transformer architecture to GPU kernels, scaling laws, data and post-training
>
> 01 Course site
> https://cs336.stanford.edu/
>
> 02 Lecture 1 — Overview and Tokenization
> https://cs336.stanford.edu/lectures/?trace=lecture_01
>
> 03 Lecture 2 — PyTorch and Resource Accounting
> https://cs336.stanford.edu/lectures/?trace=lecture_02
>
> 04 Lecture 3 — Architectures
> https://github.com/stanford-cs336/lectures/blob/main/lecture_03.pdf
>
> 05 Lecture 4 — Attention Alternatives and Mixture of Experts
> https://github.com/stanford-cs336/lectures/blob/main/lecture_04.pdf
>
> 06 Lecture 6 — GPU Kernels and Triton
> https://cs336.stanford.edu/lectures/?trace=lecture_06
>
> 07 Lecture 7 — Parallelism
> https://cs336.stanford.edu/lectures/?trace=lecture_07
>
> 08 Lecture 9 — Scaling Laws
> https://github.com/stanford-cs336/lectures/blob/main/lecture_09.pdf
>
> 09 Lecture 13 — Data
> https://cs336.stanford.edu/lectures/?trace=lecture_13
>
> 10 Lecture 15 — Mid/Post-training (SFT/RLHF)
> https://github.com/stanford-cs336/lectures/blob/main/lecture_15.pdf
>
> GitHub:
> https://github.com/stanford-cs336/lectures
>
> The course materials are FREE
>
> You can keep collecting playlists, or start building right now
>
> Save this ↓
>
> 推文链接：https://x.com/mentalium_/status/2120180776343855478

> [!quote]- bakigul · 2026-11-29
> Stanford Üniversitesi, yapay zeka ajanları üzerine verdiği yüksek lisans dersinin materyallerini ücretsiz olarak erişime açmış.
>
> 2026 güz dönemine ait, güncel bir eğitim.
>
> Eğitim içeriği:
>
> ▪️ AI Agent mimarileri
> ▪️ Context Engineering
> ▪️ RAG ve MCP
> ▪️ Coding Agents
> ▪️ Multi-Agent sistemler
> ▪️ LangGraph ve DSPy
> ▪️ Agent Memory
> ▪️ Agent değerlendirme ve güvenlik
>
> Ders videolarına, sunumlara, uygulama kodlarına ve okuma materyallerine ücretsiz erişebilirsiniz.
>
> Yapay zeka ajanları geliştirmek isteyenler mutlaka kaydetsin.
>
> 🔗 https://cs329z.stanford.edu/
>
> Yapay zeka hakkında güncel kalmak için
> https://bakigul.substack.com/subscribe
>
> 推文链接：https://x.com/bakigulai/status/2127262604418547811

## 我的笔记