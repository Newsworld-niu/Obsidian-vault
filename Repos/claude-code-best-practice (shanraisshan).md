---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
repo_type: collection
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "Claude Code"
  - "子代理"
  - "Hooks"
  - "MCP"
  - "最佳实践"
  - "Skills"
  - "CLAUDE.md"
  - "settings.json"
  - "上下文管理"
  - "工作流"
aliases:
  - "claude-code-best-practice"
summary: "Claude Code 查阅手册，汇总配置规范、专题报告、技巧索引与主流工作流对比。"
repo: "shanraisshan/claude-code-best-practice"
repo_id: "R_kgDOQM0_hQ"
url: "https://github.com/shanraisshan/claude-code-best-practice"
language: "HTML"
stars: 74905
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# shanraisshan/claude-code-best-practice

## 用途与边界

社区作者 Shayan Rais 维护的 Claude Code 查阅手册与配置样本仓，汇总概念索引、字段速查表、专题报告和演示配置。它不是可安装的技能包，也没有按周推进的课程顺序。

适合在调 `settings.json`、`CLAUDE.md`、子代理或技能字段时当工具书翻查；`tutorial/` 里的零基础安装说明、播客笔记、演示幻灯片和订阅名单可以直接跳过。

## 收录范围

核心材料分四块，其余还有播客文字稿、演示页和语音提醒脚本：

- `README.md`：核心与测试期功能总表、84 条官方团队与社区技巧索引，以及主流工作流和技能集横向对比。
- `best-practice/`：8 篇字段速查手册，覆盖技能、子代理、斜杠命令、设置项、内存层级、MCP（模型上下文协议）和启动参数。
- `reports/`：12 篇专题报告，重点讨论命令、子代理与技能如何分工、全局与项目配置边界、为什么外壳约束不能靠提示词替代，以及限额与计费规则。
- `.claude/` 与工作流目录：一套查天气的「命令调用子代理、子代理预载技能」编排示例，加上一份 Claude Code 配 Codex 交叉审查的流程说明。

仓库不讲智能体底层循环怎么写，也不提供拿来就能装进业务项目的通用开发技能。

## 推荐入口

优先读四处最容易直接用到配置里的文档：

- `reports/claude-agent-command-skill.md`：区分命令、子代理和技能各自适合的活，减少上下文互串。
- `reports/claude-global-vs-project-settings.md` 与 `best-practice/claude-memory.md`：核清只存 `~/.claude/` 的全局状态，以及 `CLAUDE.md` 向上全量加载、子目录懒加载的规则。
- `best-practice/claude-skills.md` 与 `best-practice/claude-subagents.md`：改本地技能或子代理时，查 `context: fork`、`paths`、`isolation: "worktree"`、`memory` 等字段。
- `reports/claude-usage-and-rate-limits.md`：查清免费重置、月度 API 赠金（不抵扣交互式 Claude Code）和超额计费的区别。

查和照抄时有三处容易踩坑：

- 只在网页或编辑器里读 Markdown，别在克隆目录直接跑 `claude`。`.claude/settings.json` 放开了 `Edit(*)`、`Write(*)` 和 `Bash(*)`，自动启用 `.mcp.json` 里 3 个 `npx` 服务，还挂了 30 个钩子脚本播提示音并改状态栏。
- 写子代理文件照 `best-practice/claude-subagents.md` 抄字段，别照搬 `.claude/agents/weather-agent.md`。示例文件写的是 `allowedTools`，而速查表列出的官方字段是 `tools`。
- 照搬斜杠命令或设置项前先看文件顶部日期，并用本机 `/help` 或官方文档复核。本批未在实机逐条核实各项功能是否仍有效。

## 更新情况

GitHub 抓取时 `pushed_at` 为 2026-12-22，核对的本地快照是 2026-12-23 的提交 `dbe0183`。同一提交里各篇新旧不一：技能、命令和子代理速查标着更新到 2026-12-23（对应 Claude Code `v2.1.357`），设置手册停在 2026-11-11（`v2.1.322`），MCP 与启动参数停在 2026-03-02。`README.md` 不同表格对外部项目的星数和技能数也有出入，所有功能和设置说明均以仓库对应日期快照为准。

## 第一次用

今天不用克隆，直接打开 `best-practice/claude-memory.md` 和 `reports/claude-global-vs-project-settings.md`，对照检查常用项目的 `CLAUDE.md`：把只针对部分目录的规范拆进带 `paths:` 头的 `.claude/rules/` 文件，让它按路径懒加载，再把确定性规则挪进 `settings.json`。

## 相关项目

- [[learn-claude-code (shareAI-lab)|learn-claude-code]]：搭配，本仓讲 Claude Code 的配置与用法，后者用 Python 从零实现同类代理外壳。
- [[skills (mattpocock)|skills]] 与 [[agent-skills (addyosmani)|agent-skills]]：本仓对比表收录的两套工程技能包，需要直接装流程技能时切过去。
- [[CodexBar (steipete)|CodexBar]]：搭配，本仓讲额度与重置机制，日常在 macOS 菜单栏看余量用它。

## 资料入口

- [GitHub 仓库](https://github.com/shanraisshan/claude-code-best-practice)：总索引、8 篇速查文档、12 篇专题报告与配置样本
- [Claude Code 官方文档](https://code.claude.com/docs)：各概念与配置字段的上游出处
- [Claude Code 更新日志](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)：核对字段和命令的版本变动

MIT 许可；GitHub 上没有正式发布，核对提交 `dbe0183`（2026-12-23，主表与三篇速查对应 Claude Code `v2.1.357`）。

## 我的笔记
