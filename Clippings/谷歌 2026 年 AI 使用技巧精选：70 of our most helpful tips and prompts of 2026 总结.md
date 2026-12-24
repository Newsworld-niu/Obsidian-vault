---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
  - "[[Learning]]"
author:
  - Molly McHugh-Johnson
topics:
  - "[[Prompt Engineering]]"
url: "https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/"
tweets:
  - "https://x.com/NewsFromGoogle/status/2135763894199050439"
published: 2026-12-21
status: done
created: 2026-12-25
updated: 2026-12-25
---

# 谷歌 2026 年 AI 使用技巧精选：《70 of our most helpful tips and prompts of 2026》总结

> [!tldr] 📌 核心结论
> **原文 70 条涵盖大量日常消费、Pixel 手机与旅游购物技巧，这里只筛出和学习、开发、求职效率直接相关的 19 条。** 最值得立刻试的是三类：用 **Gemini Docs MCP + Agent Skills** 避免代理写过时 Gemini API 代码、用 **Gemini API 文件切片**只按需要的页/片段付费，以及用 **Gemma 4** 在本机离线跑代码与推理。

> [!info] 本篇定位
> - 原文：Molly McHugh-Johnson，[70 of our most helpful tips and prompts of 2026](https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/)（Google 官方博客，2026-12-21；推文另附 X 长文版）。
> - 筛选原则：跳过家居、穿搭、买菜、Pixel 独占、旅游订票和家长控制等消费向条目，仅保留对数理学习、编程开发和日常工具效率有用的条目（括号内为原文序号）。相关：[[Gemini 4 Carbon 开发指南：Gemini Carbon Developer Guide 总结|Gemini 4 Carbon 开发指南]]。

## 一、编程与模型开发（最实用）

- **Gemini Docs MCP + Agent Skills 防过时代码（#31）**：把实时文档 MCP 与最佳实践技能接入编程代理，避免模型凭旧训练数据写错 Gemini API；Google 2026 年 4 月内部评测称组合使用后通过率达 96.3%，每道正确回答 token 少 63%。
- **Gemini API 原生文件切片 `file slicing`（#32）**：直接传入 PDF、Office/OpenDocument（文档、幻灯片、表格）或音视频时，只指定要读的页码、工作表/单元格或时间片段，既不污染上下文，也只按实际读取片段计费。
- **本地离线跑开源 Gemma 4（#33）**：Apache 2.0 许可，支持离线写代码、复杂逻辑与智能体流程——E2B/E4B 可跑在手机与树莓派，12B 可跑在 16 GB 显存或统一内存笔记本，量化版 26B MoE 和 31B 可跑在消费级显卡（Hugging Face / Kaggle / Ollama 获取）。
- **Google Antigravity 远程代理与 `/swarm`（#27）**：符合条件的套餐可在云端虚拟机异步跑重构和建功能，回来直接看通过的测试与 PR；任务太大时用 `/swarm` 在隔离工作区并行跑多个代理避免互相覆盖。
- **手绘草图直接转网页原型（#28）**：纸上画完草图拍照上传 Gemini 并打开 Canvas，直接问 `"Can you code this app?"` 出可交互预览，再实时改配色与功能。
- **AI Studio 一站建网页或原生 Android 应用（#29）**：内置 Firebase 数据库与鉴权，网页支持多人交互或接 Workspace，原生 Kotlin/Jetpack Compose 应用可在浏览器内置模拟器直接预览。

## 二、课程学习与资料整理

- **Gemini 应用内按项目建 Notebook（#10）**：在侧栏点 `new notebook`，把同一门课或求职项目的历史对话、PDF、笔记和自定义指令收在一处，避免上下文散落。
- **Gemini Canvas 把讲义转测验与闪卡（#20）**：在对话旁开 Canvas，直接让它把课程 PDF 转成选择题测验、闪卡，或把表格变成计算器/追踪器。
- **Gemini Notebook 手机录音 + 幻灯片/视频概览（#21、#22）**：手机端支持直接录课堂讲解并和手写笔记、讲义放一起问答引用；也可把上传资料转成自定义幻灯片或讲解视频，渲染前可先改大纲与风格。
- **对话内嵌交互式 3D 模型与物理模拟（#23）**：遇到抽象的空间几何、分子或物理过程，直接让 Gemini 在聊天里生成可旋转交互的 3D 模拟。
- **Google Docs / Drive 原生编辑 Markdown（#5）**：直接预览、协作编辑和评论 `.md` 文件并保留版本历史，不必反复导出转换。

## 三、求职、浏览器与账号安全

- **用固定提示词把零散经历改写成简历要点（#1）**：附上原始经历笔记和目标岗位描述，可用官方示例提示词：
  ```text
  Act as a professional resume writer. Use my raw, unedited notes about my past work and turn it into four high-impact resume bullets for a _____ role. Start each bullet with a strong action verb. Keep the tone executive, clear, and ATS-friendly.
  ```
- **Google Sheets `=AI` 函数批量填充并附来源引用（#4）**：单次最多填充、分类或调研 3,000 个单元格，每个单元格带可点击网页出处方便复核。
- **Chrome 一键 Skills 与侧栏对比（#6、#35）**：桌面版 Chrome 里的 Gemini 可把常用提示词存成 Skill，输入 `/` 或点 `+` 一键在当前页复用；开侧栏可直接总结长报告或跨标签页对比规格，不用切窗口。
- **查重复扣费订阅（#36）**：在 Gmail 侧栏问 `"Find all recurring subscription receipts in my Gmail from the last 6 months. List the service, the monthly cost and the next renewal date."` 快速清理忘退的订阅。
- **AI 内容水印检测与账号安全（#63、#65）**：用 SynthID Detector 检查图/视频/音频是否带 Google 或合作方 AI 水印；定期跑 Google Security Checkup 清掉闲置第三方授权并开启 passkeys。
