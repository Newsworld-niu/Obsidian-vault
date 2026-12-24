---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - Google
topics:
  - "[[Python]]"
  - "[[Prompt Engineering]]"
url: "https://aistudio.google.com/learn/gemini-4-carbon-developer-guide"
tweets:
  - "https://x.com/googleespanol/status/2123400901637382426"
status: done
created: 2026-12-25
updated: 2026-12-25
---

# Gemini 4 Carbon 开发指南：《Gemini Carbon Developer Guide》总结

> [!tldr] 📌 核心结论
> **Gemini 4 Carbon（`gemini-4-carbon`）是 Google 面向深度推理与长周期验证任务的旗舰模型，共享统一 1M 输入+输出上下文窗口并支持超过 64K token 的长输出（Long Decode）。** 开发接入时优先用 Interactions API 配 `thinking_level`（默认 `medium`），长任务开 `background=True`；从旧版 Gemini 迁移须去掉 `thinking_budget`、采样参数和显式缓存。

> [!info] 本篇定位
> - 原文：Google，[Gemini Carbon: Developer Guide](https://aistudio.google.com/learn/gemini-4-carbon-developer-guide)（Google AI Studio 官方指南，截至 2026-12-25 核对）。
> - 用途：调用 Gemini 4 系列 API、配置多代理分工或迁移旧代码时的速查手册。

## 一、模型定位与定价速查（截至 2026-12-25）

| 模型 | Model ID | 适用场景 | 备注 |
| :--- | :--- | :--- | :--- |
| **Gemini Carbon** | `gemini-4-carbon` | 最难的多步软件工程、架构审查、形式化数学与科研推导、高精金融/法律综合、安全漏洞修复 | 默认 `medium` 思考；2026-12-01 起标准价输入 4 美元 / 输出 20 美元每百万 token（缓存输入立减 95%；**无免费层，且思考 token 同样计费**） |
| **Gemini Neon** | `gemini-4-neon` | 复杂交互式重构、跨仓库调试与分析，需要更快响应与更少输出 token | 与 Carbon 共享 1M 窗口与工具接口，改字符串即可切换（同样无免费层、思考 token 计费） |
| **Gemini Hydrogen** | `gemini-4-hydrogen` | 日常交互式开发、常规改代码、多模态文档管线与并行工作子代理 | **提供免费层**；付费标准价输入 1.50 美元 / 输出 7.50 美元每百万 token（含思考 token），速度快、成本更低 |

- `gemini-4-argon` 已弃用（Google AI Studio 下线，新项目不可调用，旧项目请求自动路由至 `gemini-4-carbon`）。
- 科研与学术人员可申请 6 个月免费 Google Antigravity 使用资格（官方指南附 [申请表](https://forms.gle/WvmBbPvRbpKG1BPn9)）；Google AI Ultra 订阅者与 Gemini API 付费层开发者可直接使用。

## 二、API 关键更新与迁移避坑

### 1. Interactions API 快速上手与 `thinking_level`

用 `thinking_level`（`"low"` / `"medium"` 默认 / `"high"`）控推理深度，取代旧参数（原推文配图即下面这段示例）：

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-carbon",
    input=(
        "Build a single-file HTML drum machine and synth using the "
        "Web Audio API with a 16-step sequencer, tempo slider, and "
        "a live waveform visualizer."
    ),
    generation_config={
        "thinking_level": "medium"  # "low" | "medium" (default) | "high"
    },
)
print(interaction.output_text)
```

### 2. 统一 1M 窗口与超长输出（Long Decode）

- 早期模型输出（含思考）上限锁死在 64K token；Gemini Carbon 改为**输入、思考、输出共享 1M 窗口**，单轮可输出完整多文件 diff、测试套件或长数学证明。
- 默认 `max_output_tokens` 为 `65,536`；要突破 64K，在 Interactions API 传 `background=True` 并调高 `max_output_tokens`（例如 `262144`），再轮询 `interaction.status` 拼接所有 `model_output` 文本段（客户端手动续传目前仅旧 GenerateContent API 支持）。

### 3. 从 Gemini 3 或更早版本迁移的四处必改

1. **换掉 `thinking_budget`**：已弃用并报警告，改用 `thinking_level`。
2. **删掉 `temperature`、`top_p`、`top_k`**：合法范围内的 `temperature` / `top_p` 会被静默忽略（返回 200 无提示）；传 `top_k` 或越界值直接报 `400`。
3. **移除显式上下文缓存（`cached_content`）**：改由隐式缓存自动触发，命中缓存输入省 95%。
4. **拉长客户端超时**：难题推理可能跑几分钟，建议开 `background=True`，或把 HTTP 超时至少调到 15–20 分钟。

迁移工具提示：官方提供 `gemini-api-dev` 技能，可直接装进编程助手自动迁移旧代码。

## 三、官方建议的 5 条工作流经验

1. **长跑前先对齐目标**：先让模型反问边界条件和验收标准、讨论架构，并做一次工具/文档预检，再放手让它连续执行，只在不可逆操作前停下来问人。
2. **给可验证的基线脚本**：给测试套件、运行日志、浏览器截图或让它先写一份可复现基准脚本记下初始分，再循环修问题直到全部转绿。
3. **直接喂多模态参考，配合官方技能**：支持直接传图片、音频、视频、PDF 及 Office/OpenDocument 文档；做前端先给 1–2 张参考图或生成 `DESIGN.md`，官方推荐配 `npx skills add google-gemini/demolab --skill gemini-frontend-design` 与 `npx skills add google-gemini/gemini-skills --skill gemini-api-cli`。
4. **当主协调者搭配轻量模型**：把 Carbon（`medium`/`high`）放在架构设计、协调、安全审计和最终验收位（如 Antigravity 的 `/swarm`），并行实现与单测交给 `gemini-4-hydrogen` 或 `gemini-3.8-flash`；跨模态资产交给 Nano Banana 2.1（图）、Gemini Omni 1.2 Flash（视频）、TTS/Lyria（音频）。
5. **任务收尾做轨迹复盘**：跑完复杂会话后，让 Carbon 检查哪里卡壳绕了路，直接产出对 `AGENTS.md` 或自定义 skill 的改进建议；面对几十个文件的大改动，可先让它画一页交互式架构/数据流导读图再审 diff。

## 四、现阶段用不上的部分

- **Managed Agents 远程托管代理（`agent="antigravity-preview-09-2026"`、`environment="remote"`）**：单次 API 调用即获托管沙盒、联网、代码执行和 MCP 工具，适合搭建企业级自动化后端；个人学习与写算法/量化脚本用 AI Studio、本地 CLI 或标准 Interactions API 已足够。
- **Cyber-permissive 防守专用变体（Fairwind Program）**：面向通过审核的网络安全团队做渗透与漏洞验证，普通开发用不到。
