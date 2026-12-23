---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "AI 编程实践"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "软件工程流程"
  - "测试"
  - "代码审查"
  - "规格说明"
  - "Claude Code"
  - "Agent Skills"
  - "TDD"
  - "对抗审查"
  - "Codex"
aliases:
  - "agent-skills"
summary: "Addy Osmani 维护的 26 项全生命周期工程技能套件，配阶段命令、评审角色与路由评测。"
repo: "addyosmani/agent-skills"
repo_id: "R_kgDORRCyRw"
url: "https://github.com/addyosmani/agent-skills"
language: "JavaScript"
stars: 126122
license: "MIT"
last_push: 2026-12-19
archived: false
starred: 2026-09-17
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# addyosmani/agent-skills

## 用途与边界

Addy Osmani 等人把谷歌软件工程实践写成 26 项技能（1 个路由元技能加 25 项覆盖定义、规划、实现、验证、审查到上线的流程），Claude Code 整包插件另附 10 条阶段命令、5 个评审角色和 7 份清单。相比精简的 `mattpocock/skills`，本仓每篇多在两百到四百行，统一内嵌借口反驳表、红旗清单与核验勾选；三级评测中 CI 跑结构和路由冲突前两级，第三级真实行为评测按需手动跑、消耗 token。

个人开发先试 `doubt-driven-development`、`interview-me` 和 `code-review-and-quality`；偏大型前端与上线的无障碍、可观测性、迁移和发布技能可跳过。

## 支持的助手

支持 Claude Code、Codex、Antigravity CLI、Gemini CLI、Cursor 等助手（Antigravity CLI 与 Copilot 不注册阶段命令，直接点名技能），建议先按单项试用：

- 单项试用：终端运行 `npx skills add addyosmani/agent-skills --skill <技能名>`，只装技能（不含 10 条命令和 5 个评审角色）；用到共用清单的 15 项各自带一份 `references/shared/`。
- Claude Code 整包：会话内依次运行 `/plugin marketplace add addyosmani/agent-skills` 与 `/plugin install agent-skills@addy-agent-skills`（SSH 报错改 HTTPS 地址）。
- Codex 整包（v0.122+）：终端依次运行 `codex plugin marketplace add addyosmani/agent-skills` 与 `codex plugin add agent-skills@agent-skills`，会话内用 `@技能名` 调用。

命令以 2026-12-22 提交 `702dac3` 为准，未实测。插件默认装到用户级，会在 `~/.claude/settings.json` 登记启用，对所有项目生效；不会自动装钩子。`hooks/` 里的脚本都要自己写进 `.claude/settings.json` 才生效，其中 `session-start.sh` 在 Claude Code 和 Codex 里不要挂，免得双重路由。

## 触发方式

26 项技能均允许模型按描述自动匹配；10 条 `.claude/commands/` 命令（如 `/spec`、`/plan`、`/build`、`/review`、`/ship`）只有 Claude Code 整包插件提供，且限定人工触发；Codex 整包只带技能，用 `@技能名` 调用。`/build auto` 可在批准计划后自动跑完任务并逐项测试提交。

装用时有三处要避开：

- 别和 `mattpocock/skills` 同时整包装入。本仓 `interview-me`（含 `grill me` 触发词）和 `test-driven-development` 会与对方同类技能抢触发，`docs/comparison.md` 也建议只选一套作主路由器；与 `obsidian-skills`、`agent_skills` 不冲突。
- `/review`、`/plan`、`/ship` 都与 Claude Code 内置命令重名，一律带前缀调用。尤其是 `/ship`，内置版会提交、推送并开 PR，用技能包须敲 `/agent-skills:ship`。
- 仓库规定 `doubt-driven-development` 只在主会话用，别预载进子代理的 `skills:`，子代理里碰到应交回主会话处理。

## 能力

最值得先试的三项技能：

- `doubt-driven-development`：改关键逻辑或不熟代码时的行进间对抗审查，把产物与契约剥离原推理交给干净上下文子代理挑刺，交互会话还会询问是否跨模型复核。
- `interview-me`：一问一猜直到约 95% 把握，听到套话时反问「不用向别人交代的话你真正想要什么」，确认意图后立刻停轮不抢跑。
- `code-review-and-quality`：按正确性、可读性、架构、安全、性能五轴评审，强制标 `Critical`、`Nit` 等级别，并要求临时反转一处新增条件跑测试，确认测试能抓出变异。

此外 `test-driven-development` 走完整红绿重构并先探明仓库自身测试命令，`debugging-and-error-recovery` 把外部报错和堆栈当不可信数据，防报错文本里的指令误导代理。

## 使用案例

先不装整包，在终端运行 `npx skills add addyosmani/agent-skills --skill doubt-driven-development`；下次准备提交高风险改动前，在会话里点名调用它，用干净上下文挑刺一遍再合入。

## 相关项目

- [[skills (mattpocock)|skills]]：同类替代，那边偏单人轻巧工具箱，本仓偏全流程闸门与评审角色，建议选一套做主力、另一套单项借用。
- [[obsidian-skills (obsidianmd)|obsidian-skills]] 与 [[agent_skills (janestreet)|agent_skills]]：领域正交（Obsidian 语法与苏格拉底导师），搭配使用不抢触发。
- [[claude-code-best-practice (shanraisshan)|claude-code-best-practice]]：在其工作流与技能集对比表中收录了本仓。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：搭配，跨多个助手管理按单项装入的技能副本。
- [[agentic-awesome-skills (sickn33)|agentic-awesome-skills]]：衍生收录，那份技能大库收入了本仓部分技能，要用完整 26 项流程与评审角色直接装本仓。

## 资料入口

- [GitHub 仓库](https://github.com/addyosmani/agent-skills)：26 项技能、10 条命令、5 个评审角色、可选钩子与评测脚本
- [项目主页](https://skills.addy.ie)：`meta.json` 指向的技能目录与快速入口
- [同类横向对比](https://github.com/addyosmani/agent-skills/blob/main/docs/comparison.md)：仓库内置的与 Superpowers、`mattpocock/skills` 的取舍说明

MIT 许可；最新正式发布为 `0.6.20`（2026-12-19），核对提交 `702dac3`（2026-12-22，插件清单已升至 `0.6.21`）。

## 我的笔记
