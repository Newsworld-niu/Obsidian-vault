---
categories:
  - "[[Likes]]"
like_group: AI 用法
summary: "Claude Code 顾问模式原理、命令、2027 年 1 月停用提醒与替代方案。"
author:
  - xsmryze
topics:
  - "[[CLI]]"
tweets:
  - "https://x.com/xsmryze/status/2120990383094038583"
posted: 2026-11-12
created: 2026-12-25
updated: 2026-12-25
---

# Claude Code 的顾问模式

> [!warning] 官方已宣布弃用（截至 2026-12-25 核对官方文档）
> [Claude Code 官方文档](https://code.claude.com/docs/en/advisor) 已将 Advisor 工具标为**弃用**：个人订阅与 Anthropic Console 账号将于 **2027-01-05 UTC** 停用（AWS/GCP 官方托管与 AWS Marketplace 企业版为 **2027-01-20 UTC**）。官方现建议直接用 `/model` 选单个强模型，或改用下面的 `opusplan` / 子代理方案；停用后若仍需强开，须在 v2.1.353+ 设置环境变量 `CLAUDE_CODE_ENABLE_DEPRECATED_ADVISOR=1`。

## 核心思路与适用场景

**顾问模式**（Advisor tool）让较快、较便宜的主模型负责日常读写和改代码，只在三类关键节点把完整对话交给更强模型把关：**定方案前、同一错误反复卡住时、宣布完成前**。

- **省钱机制**：只在决策点付费调用顾问，且中途开关 `/advisor` 不会失效主模型的 prompt cache（但顾问每次都要重读完整对话，顾问自身读入不复用缓存）。
- **适合**：常规回合多、但关键决策定成败的长任务；短任务或每步都需要强推理的活直接切主模型更划算。

## 官方用法（停用前 / 强开后适用）

- **会话内切换并保存默认**：`/advisor opus`（关掉用 `/advisor off`，按 `Ctrl+O` 可看顾问建议）。
- **写入配置**：在设置文件加 `"advisorModel": "opus"`。
- **单次启动**：`claude --advisor opus`（顾问级别必须不低于主模型，例如 Sonnet 主 + Opus 顾问、Haiku 主 + Opus 顾问）。
- **平台限制**：仅支持 Anthropic API、Claude Platform on AWS、Claude Models on Google Cloud（Anthropic 托管），不支持 Amazon Bedrock、Google Cloud Agent Platform 与 Microsoft Foundry。

## 官方推荐的替代分工方式

| 做法 | 强模型何时介入 | 怎么启用 |
| :--- | :--- | :--- |
| **`/model`** | 全程单强模型（官方现默认推荐） | 会话内切模型，配合 effort 档位控耗时 |
| **`opusplan`** | 仅规划阶段用强模型，执行切回 Sonnet | 在模型配置中选用 `opusplan` |
| **指定模型的子代理** | 整个委派子任务（例如只读搜代码用 Haiku） | 在子代理配置里分别设 `model` |
| **Advisor 工具（即将停用）** | 主模型中途自主决定何时求助 | `/advisor` 或 `--advisor` |

## 原推文哪里不准

- `@xsmryze` 推文顺带推荐的「JEV engineering」并非 Anthropic 或 Claude Code 官方功能，也没有出现在其附带的官方文档页里。
- 推文写于 2026-11-12，此后官方文档已将 Advisor 工具标为弃用（2027-01-05 UTC 起逐步停用），现阶段建议改用官方推荐的 `/model`、`opusplan` 或子代理方案。

## 原推文

> [!quote]- xsmryze · 2026-11-12
> THIS IS ACTUAL F*CKING GOLD
>
> Anthropic just shared one of the best tricks for Claude Code.
>
> The idea: run Sonnet, Haiku and Opus 5.5 together, each one doing only the job it's best at.
>
> Opus-level judgment on every big call, without paying Opus rates for every routine turn.
>
> You just launch Claude Code like this:
>
> claude --model sonnet --advisor opus
>
> here's the split:
>
> → Sonnet 5.5 runs the session and writes the code
> → Haiku 5.5 explores files and docs in parallel
> → Opus 5.5 stays on call as advisor for the big calls
> → you stop spending Opus on work that doesn't need it
>
> Opus only steps in at three moments:
>
> → before a plan locks
> → when the same error shows up twice
> → before calling it done
>
> Sonnet builds. Haiku explores. Opus reviews.
>
> JEV engineering is the same move one layer down: the forks that need no thinker (which file, which tool, retry or stop) go to JEV in milliseconds, and the big models only see the ones that split
>
> the full tree
> > Sonnet 5.5 runs the main session and edits code
> > search maps the repo on Haiku 5.5
> > grep finds call sites on Haiku 5.5
> > docs pulls the API reference on Haiku 5.5
> > Opus 5.5 on call as advisor, reads the whole transcript when consulted
> > JEV routes micro-forks in milliseconds
>
> paste the tree and this prompt into Claude Code ↓
>
> "Rebuild my Claude Code setup around this tree:
> 1. Run the main session on Sonnet 5.5 with Opus 5.5 as advisor.
> 2. Create three read-only Haiku 5.5 subagents: search (maps the repo), grep (finds call sites), docs (pulls the API reference).
> 3. Add one rule to CLAUDE.md: consult the advisor before locking a plan, after the same error twice, and before calling a task done.
> 4. Route fast deterministic forks (tool choice, path selection, retries) through JEV.
> Show me every change as a diff first. No edits until I say go."
>
> ↳ https://code.claude.com/docs/en/advisor
>
> save it, you'll use this every single day.
>
> 推文链接：https://x.com/xsmryze/status/2120990383094038583

> [!quote]- NO1ennn（被引用推文）
> this is pure f*cking treasure...  Anthropic just released the most dangerous model they've ever shipped  everything you need is inside: what it built, the real costs, when it's a waste, and 5 prompts that build anything  read before you burn your limits:  https://x.com/i/article/2120515552300941313
>
> 推文链接：https://x.com/N01ennn/status/2120538916906299643

## 我的笔记