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
- `reports/`：12 篇专题报告，讨论命令、子代理与技能分工、全局与项目配置边界、外壳约束以及限额与计费规则。
- `.claude/` 与工作流目录：查天气的「命令→子代理→技能」编排示例，外加 Claude Code 配 Codex 交叉审查流程说明。

仓库不讲智能体底层循环怎么写，也不提供可直接装进业务项目的通用开发技能。

## 推荐入口

优先读四处最容易直接用到配置里的文档：

- `reports/claude-agent-command-skill.md`：区分命令、子代理和技能各自适合的活，减少上下文互串。
- `reports/claude-global-vs-project-settings.md` 与 `best-practice/claude-memory.md`：查全局 `~/.claude/` 与项目级分工，以及 `CLAUDE.md` 向上全量加载、子目录懒加载的规则（注意前一篇把 `~/.claude/settings.local.json` 列作一层，但官方文档的用户级设置里没有这一层）。
- `best-practice/claude-skills.md` 与 `best-practice/claude-subagents.md`：改本地技能或子代理时，核对 `context: fork`、`paths`、`isolation: "worktree"`、`memory` 等字段。
- `reports/claude-usage-and-rate-limits.md`：理清免费重置、Max/Ultra/Team 的月度 API 赠金（不抵扣交互式 Claude Code 及套餐登录的 `claude -p`）和超额计费的区别。

查和照抄时有三处容易踩坑：

- 只在网页或编辑器里读 Markdown，别在克隆目录里跑 `claude`。仓库 `.claude/settings.json` 放开了 `Edit(*)`、`Write(*)` 和 `Bash(*)`（22 条 `ask` 规则会让 `rm`、`npm` 等命令先询问），信任目录后会自动启 `.mcp.json` 里 3 个 `npx` 服务，还在 30 个钩子事件上同挂播音脚本 `hooks.py`。
- 写子代理文件照 `best-practice/claude-subagents.md` 抄字段，别照搬 `.claude/agents/weather-agent.md`。示例写的是 `allowedTools`，官方子代理字段是 `tools`；不认识的字段会被静默忽略且不报错，结果变成省略 `tools`、继承全部工具。
- 照搬斜杠命令或设置项前先核对时效。速查手册看顶部日期，`claude-memory.md` 和 `reports/` 没标日期，均以官方文档和本机 `/help` 为准；这里没有逐条实测。

## 更新情况

最近一次推送是 2026-12-22。仓库内各篇维护进度并不齐：技能、命令、子代理三篇速查最新（2026-12-23），设置手册停在 11 月，MCP 和启动参数停在 3 月。`README.md` 不同表格对外部项目的星数和技能数也有新旧出入，所有功能和设置说明均以官方文档为准。

## 第一次用

今天不用克隆，直接读 `README.md` 的「CLAUDE.md + .claude/rules」一节与 `best-practice/claude-memory.md`，对照检查常用项目的 `CLAUDE.md`：把只针对部分目录的规范拆进带 `paths:` 头的 `.claude/rules/` 文件实现按路径懒加载，再把确定性规则挪进 `settings.json`。

## 相关项目

- [[learn-claude-code (shareAI-lab)|learn-claude-code]]：搭配，本仓讲 Claude Code 的配置与用法，后者用 Python 从零实现同类代理外壳。
- [[skills (mattpocock)|skills]] 与 [[agent-skills (addyosmani)|agent-skills]]：本仓对比表收录的两套工程技能包，需要直接装流程技能时切过去。
- [[CodexBar (steipete)|CodexBar]]：搭配，本仓讲额度与重置机制，日常在 macOS 菜单栏看余量用它。
- [[vibe-coding-cn (2025Emma)|vibe-coding-cn]]：替代，那边是中文结对编程旧指南（停在 2025 年底），查新配置与机制看本仓。
- [[impeccable (pbakaus)|impeccable]]：搭配，本仓对比表收录的界面设计评审技能包，需要给网页做逐块设计打磨时切过去。

## 资料入口

- [GitHub 仓库](https://github.com/shanraisshan/claude-code-best-practice)：总索引、8 篇速查文档、12 篇专题报告与配置样本
- [Claude Code 官方文档](https://code.claude.com/docs)：各概念与配置字段的上游出处
- [Claude Code 更新日志](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)：核对字段和命令的版本变动

MIT 许可；GitHub 上没有正式发布，核对提交 `dbe0183`（2026-12-23，三篇最新速查对应 Claude Code `v2.1.357`）。

## 我的笔记
