---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - Andrew Ng
topics:
  - "[[Prompt Engineering]]"
  - "[[Computer Systems]]"
url: "https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map"
tweets:
  - "https://x.com/xiaojia77888/status/2133680132933960107"
published: 2026-08-14
status: done
created: 2026-12-25
updated: 2026-12-25
---

# 吴恩达 AI 工程技能地图：《The AI Engineering Skills Map》总结

> [!tldr] 📌 核心结论
> **「AI 工程技能」不是专指「AI 工程师」这一个岗位，而是所有开发者都要补上的四块能力底座：构建并部署 AI 应用、软件工程基本功、驾驭编程智能体、主导产品构建。** 会 vibe coding 却不懂底层工程权衡的人，连该给智能体什么上下文都不知道，很容易在延迟、数据架构、可靠性与成本上踩坑。

> [!info] 本篇定位
> - 原文：Andrew Ng（DeepLearning.AI *The Batch* 系列五封信，基于 10,000+ 招聘岗位分析、数十次专家与招聘官访谈及问卷整理）：
>   - [Part 1 总览](https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map)（2026-08-14）
>   - [Part 2 构建与部署 AI 应用](https://www.deeplearning.ai/the-batch/he-ai-engineering-skills-map-in-detail-building-and-deploying-ai-applications)（2026-08-21）
>   - [Part 3 软件工程基本功](https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map-in-detail-software-engineering-fundamentals)（2026-08-28）
>   - [Part 4 使用编程智能体](https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map-in-detail-using-coding-agents)（2026-09-04）
>   - [Part 5 主导产品构建](https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map-in-detail-shaping-the-build)（2026-09-11）
> - 用途：每隔半年自查一次技术栈和学习优先级，看清哪些基本功不会因为 AI 写代码而过时。相关：[[AI 会怎样改变量化研究]]、[[Claude Code 最佳实践（新版）：Rethinking Claude Code best practices 总结|Claude Code 新版最佳实践]]。

## 一、四大支柱与 20 项细分技能全景

### 1. 构建与部署 AI 应用（Building and deploying AI applications）

AI 应用和传统软件的本质区别在于**输出不可预测**，因此开发不能一次规划到头，必须靠统计评估与错误分析循环把不可靠组件做成可靠系统。包含 6 项子技能：

- **LLM 基础**：理解分词、上下文窗口取舍、缓存命中、知识截止、推理档位、采样参数、工具调用，知道何时微调或自托管。
- **用数据锚定模型（Grounding）**：超越早期简单向量 RAG，按场景在提示词直塞、按需工具检索、向量索引、知识图谱与结构化语义层间选型，并维护清洗新鲜度管线。
- **构建智能体系统**：在固定工作流与开放循环 harness 之间权衡，决定哪步写死代码、哪步交 LLM，设计工具（MCP/CLI/沙盒）、记忆与长会话上下文管理。
- **评测驱动开发（Evaluation-driven development）**：靠成体系的 evals 和错误分析驱动迭代，而非凭感觉改提示词。
- **生产运维（Operating in production）**：监控、控制成本延迟与线上稳定性。
- **机器学习基础**：经典监督学习与深度学习根基。

### 2. 软件工程基本功（Software engineering fundamentals）

背语法越来越不值钱，但懂系统原理的价值反而变大——不懂权衡的新手让代理「vibe code」出原型，往往在延迟、一致性、安全、可维护性和成本上埋下硬伤。包含 5 项子技能：

- **全栈应用构建**：前后端核心机制（UI、缓存、渲染、API 设计、鉴权、状态与异步、持久化、测试与无障碍）。
- **数据管理**：最难事后推倒重来的地基——访问模式、数据模型与存储选型（关系/文档/KV/图）、事务并发、一致性与数据治理，以及为智能体设计数据基建。
- **系统架构设计**：按项目阶段（原型 vs 首批生产 vs 扩容）划清前后端边界、单体或拆分、选型技术栈。
- **安全与可靠性**：分层测试策略、失败降级与缩小故障爆炸半径；安全工作前移（Shift Left），会用工具查漏洞与依赖供应链风险。
- **生产部署与扩容**：CI/CD、可观测性与告警、负载均衡、分片/索引/副本，以及版本控制与技术债管理。

### 3. 驾驭编程智能体（Using coding agents）

这是四块里演进最快的能力，核心工作流可归为三阶段：**规划（调研 + 写 spec/方案）→ 执行（在自治与人工把关间取平衡 + 自动/人工验证）→ 部署与监控（CI/CD 门禁 + 代理盯日志报障）**。吴恩达在第四封信里特别提醒：社交媒体把「让智能体连续跑几小时、烧掉几千万 token」的用处说得太简单也过度夸大，多数真正有效的用法仍是反复迭代、人适时介入。包含 5 项子技能：

- **掌控工作流**：决定每步投入多少人力 vs 代理算力、何时写详尽 spec（老项目）何时轻提示（全新原型）、何时回退返工。
- **释放代理自治能力**：提供测试、验证器与 evals 让代理自己闭环。
- **审查交付物**：高效审方案与代码，不放过隐蔽缺陷。
- **定制代理与环境**：按项目配规则、工具、技能与权限边界。
- **编程智能体原理**：建立准确心智模型，知道工具擅长与容易翻车的边界，并保持持续试新工具的习惯。

### 4. 主导产品构建（Shaping the build）

当清晰规格说明越来越容易交给智能体实现，工程师的价值重心上移到**决定规格里该写什么**。包含 4 项子技能：

- **推动构建闭环**：保持小步快跑，按阶段判断该出快速原型、MVP、加功能还是跑技术实验。
- **做产品判断**：具备基本产品感、设计感与商业直觉（用户同理心、访谈、A/B 测试、单位经济性）。
- **沟通与带队**：跨产品、业务与非技术团队对齐可行性与预期。
- **高主动性担责（High-agency ownership）**：主动发现问题和机会并推动落地。

底层贯穿所有四块的是**持续学习心态**。

## 二、可以直接拿来用的自查提示词（推文作者 `@xiaojia77888` 补充）

把原文链接和下面这段话发给平时用得最多、了解你背景的 AI 助手，可当阶段性查漏补缺用（注意 AI 对你的了解取决于历史对话覆盖面，结果只作参考）：

```text
假设你是一家顶尖 AI 公司的招聘负责人，根据文章中的技能要求，结合你对我目前能力的了解，你会因为什么录用我？又会因为什么淘汰我？如果给我 6 个月准备时间，我最应该补齐什么？
```

## 三、对现阶段学习方向的对照

- **直接贴合量化研究目标的两块**：第 1 块里的**统计评估与错误分析循环**（和回测验证、样本外检验同源）以及第 2 块里的**数据管理与系统可靠性**——这也是 [[AI 会怎样改变量化研究]] 里提到 AI 难以替你拍板的 Evaluation 与 Loop 地基。
- **暂不必分散精力的部分**：企业级生产扩容（分片、多活、大团队跨部门协调）和商业 GTM 现阶段只需知道概念，L2 阶段优先把概率统计、算法、数据结构与单机工程/回测测试打牢。
