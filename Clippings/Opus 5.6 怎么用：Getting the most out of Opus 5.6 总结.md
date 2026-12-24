---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - Addy Osmani
topics:
  - "[[Prompt Engineering]]"
  - "[[CLI]]"
url: "https://claude.dev/blog/getting-the-most-out-of-opus-5-6/"
tweets:
  - "https://x.com/morganlinton/status/2135130339479896485"
  - "https://x.com/PhedEU/status/2135161533676003396"
  - "https://x.com/TyanHi75657/status/2135165236923818460"
  - "https://x.com/AureaLibe/status/2135140088690717180"
  - "https://x.com/addyosmani/status/2135271682311168394"
published: 2026-12-21
status: done
created: 2026-12-24
updated: 2026-12-24
---

# Opus 5.6 怎么用：《Getting the most out of Opus 5.6》总结

> [!tldr] 📌 核心结论
> **把完整问题和可验证标准交出去，同时给自检设边界。** 相比 Opus 5.5，Opus 5.6 在读图/图纸、有评分标准的开放探索、半途改需求和鼠标精准操作上提升最明显；但它默认会做更多自我核验、耗时更长，旧版 `CLAUDE.md` 里的规避指令反而可能拖后腿，上手前先清旧规则、从默认 `medium` 档起步。

> [!info] 本篇定位
> - 原文：Addy Osmani，[Getting the most out of Opus 5.6](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/)（claude.dev 官方博客，2026-12-21）；命令语法参照官方 [Claude Code 命令文档](https://code.claude.com/docs/en/commands)（2026-12-24）。
> - 用途：在 Claude Code 切到 Opus 5.6 时对照调整 `CLAUDE.md`、effort 档位和提问方式。

## 一、先做两件配置：清旧规则、定好档位

### 1. 用对两条提示词审查命令

| 你要查什么 | 用哪条命令 | 适用条件与作用 |
| :--- | :--- | :--- |
| 自己日常用的 `CLAUDE.md` 和 skills | `/doctor prompt-audit [path]`（别名 `/checkup`） | 需 Claude Code v2.1.283+；找出新模型不再需要或起反作用的旧指令（如要求「牺牲语法换简洁」会导致 Opus 5.6 输出难读） |
| 自己写的 Claude API / Managed Agents 代码库 | `/claude-api migrate`、`/claude-api prompt-audit`、`/claude-api harness-audit` | 内置 `/claude-api` 技能的子命令，分别用于迁移新模型代码、查应用内旧提示词、删已过时的 agent harness 规避逻辑 |

### 2. Effort 档位别直接照搬 Opus 5.5

- 官方建议从默认 `medium` 起步，因为不同代模型的 effort 档位不一一对应，以前给 Opus 5.5 调好的档位需要重测。
- 自己会逐句检查、快问快答的小任务可以试 `low`。

## 二、日常写代码和做任务可直接照着做的部分

### 1. 给目标和可验证标准，不要把实现步骤写死

有测试、性能指标或评分规则时，把**完整问题、怎么算赢、不能破坏什么**说清，实现路径留给模型自己探索。官方给 Python-Markdown 做性能排查的提示词可以直接套用到自己的代码优化上：

```text
Converting long documents with this library is slow. Find out why. Measure it first, then fix the biggest cause. Keep a change only if it's clearly faster and every test still passes, and show me the times before and after.
```

在官方对比里，Opus 5.6 在 `medium` 档 5 次运行里 5 次都定位到了单段落多链接反复重扫的主瓶颈（1,000 个链接耗时从约 4 秒降到 0.03 秒；Opus 5.5 只在 2/5 次找到，多数运行仍需 3.96 秒）。另一个棋类引擎实验里，没指定做法时 Opus 5.6 自主训出了轻量神经网络估值，100 局里赢了 Opus 5.5 98 局（平 2 负 0）。

### 2. 直接传草图、图纸或截图，并要求它找矛盾

- 别用文字转述界面、图表或草图，直接把原图交出去（官方建筑修缮图纸测试里，12 张图纸核查 31 项尺寸门窗，Opus 5.6 5 次全对）。
- 一次喂多份材料时，加一句 `"Also tell me what in the drawings doesn't match up."`（指出材料之间对不上的地方），既能抓源材料漏洞，也能检验它有没有真读进去。
- 中途改需求时，直接在旧图或旧稿上标出改动处，明确说「**没标的地方保持不变，验收清单沿用上一轮**」，并让它输出到新目录方便对比。

### 3. 在 `CLAUDE.md` 里给自检设上限，防止空等

Opus 5.6 默认会更频繁地反复测试和验证，改一行文案或小函数时容易拖太久。官方给出的 `CLAUDE.md` 限流模板可以直接放进项目：

```text
Run the tests for what you changed, once. Run the full suite once at the end.
Don't benchmark, compare old and new, or re-run passing tests unless I ask.
Do what I asked. If you notice other work worth doing, list it at the end and leave it alone.
For a bug that's hard to reproduce, or a risky change like a migration, check as much as you need to.
```

- 长任务可以给个大致时长目标（如 `"Aim for about 60 minutes"`）加快收敛，但官方提醒少数任务可能因此提前收尾，适合自己会复核的场景；动手前也可以先让它粗估耗时。
- 终端静默通常是在等命令跑完；若想看到进度，可要求它在开工前用一两句说计划，并在切阶段、改计划或启动慢命令时简短汇报。
- 多代理协作时，Opus 5.6 有时会盲目听从其他代理的反对意见（哪怕对方不对），官方建议在 `CLAUDE.md` 里加上 `"Do independent thinking. Don't just blindly trust/obey other bots."`，关键规则也要直接写进 `CLAUDE.md` 而非靠别的代理转述。

### 4. 面向他人的成品：默认留一轮具体返工或干净子代理审查

- 不要只发「帮我改好看点」，第二轮要给出具体的视觉或结构要求（官方在园艺排期表案例里明确指出每季光影、字号、逐周检查裁切与重叠）。
- 做网页、图表或演示时，可先跑通初稿，再派一个没看过过程的新子代理挑刺并重修一轮，但记得加轮次上限（如 `"two rounds max"`），免得无限循环。

### 5. 模型与档位选型速查（官方建议）

| 场景 | 优先选 | 原因 |
| :--- | :--- | :--- |
| 看图、截图、3D 建模、鼠标操作 | Opus 5.6 | 相比 Opus 5.5 领先最明显，对 Fable 5.2 也有优势 |
| 有客观评分或性能指标的开放题 | Opus 5.6 | 会主动探索未明说的新解法 |
| 常规功能开发与修 bug | Opus 5.6（`medium`） | 配合 `CLAUDE.md` 限制测试次数避免久等 |
| 快速来回讨论、自己逐条把关 | Opus 5.6 或 Sonnet 5.6（`low`） | 人在把关，不必开高推理 |
| 统筹大型多代理团队或跨天无人值守 | Fable 5.2 | 官方仍优先选它来带代理团队 |
| 原来在 Opus 5.5 已经跑稳的提示词 | 两者并跑对比 | 先比实际耗时和费用再切 |

注：Opus 5.6 启用了新的安全护栏，偶发误拦正常任务时 Claude Code 通常会自动切其他模型继续，可用 `/feedback` 上报误判。

## 三、现阶段用不上的部分

- **自建 API harness 底层参数**（用 Claude Code 时已自动接管，以后自己写 API 应用再回查）：
  - 编程代理把 `max_tokens` 设为 `128,000` 并开启流式输出（隐藏 thinking 也计入上限，设太小会截断长回合）。
  - 压缩摘要预留至少 `16,000` tokens，`xhigh`/`max` 档至少 `64,000` tokens。
  - 若命令/测试经常停顿超过 5 分钟，可对比测试 1 小时 prompt cache 的成本。
  - thinking 摘要只在整块结束后返回、不流式输出；需进度条时用 beta 请求头 `thinking-token-count-2026-05-13` 读实时 token 计数。
  - 回传 thinking 块时**不可修改前文消息、工具定义或系统提示**，否则全账号校验直接报 400。
  - 解析结构化输出前必须检查 `stop_reason`，若为 `schema_enforcement_failed` 须重发。
  - 官方给「研究类应用」的精简工具输出系统提示（要求窄搜索、只打印需要的几行）明确注明不要加给编程代理。
- **团队专属功能与重型长时演示**：如 Claude Motion（仅 Team / Enterprise 套餐）、连续跑 5–32 小时的 3D 渲染与电路板布线；官方也建议 Pro 用户先拿单张截图加一个小改动试手。
- **鼠标接管（Computer Use）**：只有必须操作无 API 桌面软件时才用得上；平时写数学、算法或量化代码优先走终端和文件工具。真要用鼠标操作时，务必把快捷键、拖拽和滚动规则写进提示词，避免模型靠截图试错烧额度。

## 原推文哪里不准

- 日文推（`@TyanHi75657`）只列了 `/claude-api` 三个子命令，法文推（`@AureaLibe`）只提了 `/doctor prompt-audit`，两者并非同一条命令：前者审 Claude API / Managed Agents 项目，后者审日常 `CLAUDE.md` 和 skills。
- 法文推（`@AureaLibe`）建议切 `xhigh` 跑 `/doctor prompt-audit` 再切回 `high`，属于个人用法，官方建议从默认 `medium` 起步并重测档位。
- `@PhedEU` 推文指向的 X 长文（称 `max` 档白烧额度、需给截止时间）内容没核实；官方指南仅提到给长任务设大致时长目标可提速，但部分任务会提前收尾。
