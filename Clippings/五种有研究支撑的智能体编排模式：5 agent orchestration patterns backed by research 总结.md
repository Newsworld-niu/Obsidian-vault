---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - YK Sugi
  - Google Cloud
topics:
  - "[[CLI]]"
  - "[[Prompt Engineering]]"
url: "https://x.com/googlecloud/status/2123428849262248255"
tweets:
  - "https://x.com/googlecloud/status/2123428849262248255"
published: 2026-11-19
status: done
created: 2026-12-25
updated: 2026-12-25
---

# 五种有研究支撑的智能体编排模式：《5 agent orchestration patterns backed by research》总结

> [!tldr] 📌 核心结论
> 多智能体不是越多越好——**能单线程干完的小活和强耦合任务，多开代理反而掉分**。Google Cloud 工程师 YK Sugi 对照 11 篇论文整理出 5 种可组合的编排积木，并给出一条清晰决策树：先看任务能否干净拆分、有没有自动测试，再决定单跑还是上哪种多代理，大改动最后再加一道分角色审查团。

> [!info] 本篇定位
> - 原文：YK Sugi（Google Cloud），[5 agent orchestration patterns backed by research](https://x.com/googlecloud/status/2123428849262248255)（X 长文，2026-11-19；文内 11 篇 arXiv / DOI 论文及原流程图已逐一核对）。
> - 相关：[[多智能体怎么分工]]、[[生产级智能体循环四层架构：How Google engineers build production AI agent loops 总结|生产级智能体循环四层架构]]。

## 一、先看总决策路径（整理自原文流程图）

- **简单任务** → 直接**单线程**（不编排）
- **中等任务** → **模式 1：生成与验证分离**（Builder + Verifier）
- **可干净切分的独立模块** → **模式 2：分道并行**（Split into lanes）
- **困难任务 + 有确定性自动测试/评分** → **模式 3：多路择优（Best of N）**
- **困难任务 + 开放无标答（架构/设计）** → **模式 4：模型委员会（Council of models）**
- **以上任一路线收尾后，判断是否为大改动** → 若是，追加 **模式 5：分角色审查团（Team of reviewers）**；否则直接结束。

## 二、五种模式：何时用、何时别用、模板提示词与论文核对

### 1. 生成与验证分离（Builder + Verifier）

- **做法**：一个线程负责写，另开一个**干净上下文的只读子代理**核对 diff 是否真的满足要求。
- **什么时候用**：所有稍有分量、不能只靠感觉过关的改动。
- **什么时候别用**：极小改动，或已有完整自动化测试能给出确定性反馈时，单线程自查即可。
- **原文提示词**：
  ```text
  Start one fresh subagent as a read-only verifier. Have it check whether this diff does what I asked for.
  ```
- **研究依据（已核实）**：
  - Huang et al.（2023，[arXiv:2310.01798](https://arxiv.org/abs/2310.01798)）：无外部反馈时，大模型很难靠自省修正推理错误。
  - Panickssery et al.（2024，[arXiv:2404.13076](https://arxiv.org/abs/2404.13076)）：LLM 评审者能认出并偏袒自己生成的输出。

### 2. 分道并行（Split into lanes）

- **做法**：把边界清晰、互不碰同一批文件的子模块拆给并行子代理（如 `web/`、`api/`、`docs/`），全部做完后统一做集成验证。
- **什么时候用**：任务可按目录或接口干净切块、各块间几乎无共享文件冲突时。
- **什么时候别用**：**小 bug 修复**、**前后步骤强依赖的串行规划**、或**多人会改同一批文件的耦合任务**——硬并行反而显著掉分。
- **原文提示词**：
  ```text
  Start three subagents in parallel: one for the frontend in web/, one for the backend in api/, and one for docs in docs/. Each one edits only files in its own folder. When all three finish, check that the parts work together.
  ```
- **研究依据（已核实）**：
  - *CooperBench*（2026，[arXiv:2601.13295](https://arxiv.org/abs/2601.13295)）：在 600+（原文写 652）项协作编码任务上，两个代理协同改同一仓库时平均成功率比单代理独自做两项**低约 30%**（通信混乱、偏离承诺、误判对方计划）。
  - Google Research / DeepMind & MIT（*Nature Machine Intelligence* 2026，[DOI:10.1038/s42256-026-01268-y](https://doi.org/10.1038/s42256-026-01268-y)）：可并行拆分的金融分析任务（Finance-Agent）上，集中式多代理准确率从单代理 34.9% 升至 63.1%（**相对提升约 80.8%**）；而在强串行依赖的规划基准上，多代理反降 39%–70%。
  - *When Sub-Agents Work in Parallel*（2026，[arXiv:2610.10263](https://arxiv.org/abs/2610.10263)）：在 354 项任务 2,124 次受控运行中分析动态并发的成败条件——在单个 issue 基准（SWE-bench Verified）上开并行后，Claude Code 通过率降了 **24 个百分点**、Codex 基本持平；在长任务基准 LoopsBench 上 Claude Code 提升 **14.3 个百分点**；并发的 token 消耗是顺序执行的 **1.41–3.31 倍**。这里的并发由代理自己决定，不是人预先分道；LoopsBench 只测了 28 题。

### 3. 多路择优（Best of N）

- **做法**：在独立 Git worktree 中并行跑多个候选实现，用**自动化测试集或客观评测脚本**挑出最高分方案。
- **什么时候用**：困难的算法、性能优化或疑难 bug，且**手头有可靠的自动化验证/评分器**。
- **什么时候别用**：**没有可靠评分办法**的任务——靠多数投票或打分模型盲选，选出来的不一定是最好的（数学题实验里，约 100 次采样后增益基本见顶）。
- **原文提示词**：
  ```text
  Run five subagents in parallel on Gemini 4 Hydrogen, each trying to optimize this in its own worktree. Score each attempt on the evals, pick the best one, and tell me the result.
  ```
- **研究依据（已核实）**：
  - *AlphaCode*（DeepMind 2022，[arXiv:2203.07814](https://arxiv.org/abs/2203.07814)）：大量生成候选解再用运行测试过滤，达到编程竞赛竞争力。
  - *Large Language Monkeys*（Brown et al. 2024，[arXiv:2407.21787](https://arxiv.org/abs/2407.21787)）：在 SWE-bench Lite 真实 GitHub 问题上，有自动测试时 `DeepSeek-Coder-V2-Instruct` 解决率从单次 15.9% 升至 250 次采样的 56%；另一组实验做的是 MATH 数学题：没有自动验证器、靠多数投票或奖励模型选答案时，约 100 次采样后基本不再提高（论文摘要写的是「数百次」）。

### 4. 模型委员会（Council of models）

- **做法**：让多个不同模型各自独立提案 → 由匿名评审（隐藏模型名称）打分投票 → 合并各家最强思路。
- **什么时候用**：**没有客观测试的开放性决策**（系统架构选型、视觉设计、方案权衡）。
- **什么时候别用**：有明确单元测试的常规编码或简单改动（成本与耗时过重）。
- **原文提示词**（模型名可按需替换）：
  ```text
  Ask Gemini 4 Carbon, Gemini 4 Neon, and Claude Opus 5.5 each for one independent design. Have three fresh agents on Gemini 4 Carbon, Gemini 4 Neon, and Claude Opus 5.5 score the designs with model names hidden. Merge the best ideas into the winner.
  ```
- **研究依据（已核实）**：
  - *Mixture-of-Agents*（Wang et al. 2024，[arXiv:2406.04692](https://arxiv.org/abs/2406.04692)）：在聊天问答基准（如 AlpacaEval 2.0、MT-Bench）上，分层综合多模型回答可超越单个前沿模型。
  - *Replacing Judges with Juries*（Verga et al. 2024，[arXiv:2404.18796](https://arxiv.org/abs/2404.18796)）：在自动评分任务上，多模型评审团比单个大模型裁判更贴近人类判断。
  - 注：以上两篇论文测的是聊天问答与自动评分，把这套做法用到架构设计决策是作者的推广。

### 5. 分角色审查团（Team of reviewers）

- **做法**：并行开多个只读审查员，**每人只盯一种专门缺陷**（如 UX、代码简洁度、边界条件、安全），修完后再用全新审查员复审直到全部通过。
- **什么时候用**：大改动或高风险合并前的最后一道防线。
- **什么时候别用**：小改动，或把所有审查员设成同一套泛泛清单（一项评聊天回答的研究里，角色全相同的裁判团和单个裁判差不多，角色不同才有提升）。
- **原文提示词**：
  ```text
  Start four read-only reviewers in parallel for UX, code simplicity, edge cases, and security. Fix what they report, then repeat with fresh reviewers until all four approve.
  ```
- **研究依据（已核实）**：
  - Porter, Votta & Basili（1995，*IEEE TSE*，[DOI:10.1109/32.391380](https://doi.org/10.1109/32.391380)）：人类需求审查对照实验，每人专注不同缺陷场景的团队比全员用同一张通用检查表检出的缺陷更多（原文说多约 35%）。
  - *ChatEval*（Chan et al. 2023，[arXiv:2308.07201](https://arxiv.org/abs/2308.07201)）：在 2 个代理评价聊天回答的实验里，角色不同的多代理辩论比单裁判更接近人类评价（准确率 60.0% vs 53.8%），而角色全相同时和单裁判差不多（53.8%），没有带来有效提升。

## 原文细节补充

- 原文写 Google & MIT 研究在金融基准上「高出 80.8%」，该数字是**相对提升**（准确率从 34.9% 提到 63.1%），不是绝对百分点 +80.8%。
