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

Addy Osmani 等人维护的工程技能套件，把谷歌软件工程实践写成 26 项技能（1 个路由元技能加 25 项覆盖定义、规划、实现、验证、审查到上线的流程），附 10 条阶段命令、5 个评审角色和 7 份检查清单。它偏向团队级质量闸门，不是轻量几句提示词。

对比另外三套技能包风格很明确：`obsidian-skills` 讲软件语法与 CLI，`agent_skills` 只有单项苏格拉底导师，`mattpocock/skills` 是精简的个人工具箱（单篇几十到百来行）；本仓每篇长约两三百行，统一内嵌「常见借口反驳表」「红旗清单」和核验勾选，并在 CI 里自带三级评测测触发词和路由冲突。个人开发建议先试 `doubt-driven-development`、`interview-me` 和 `code-review-and-quality`；偏大型前端与上线的无障碍、可观测性、迁移和发布技能可先跳过。

## 支持的助手

支持 Claude Code、Codex、Antigravity CLI、Gemini CLI、Cursor 等助手（Antigravity CLI 与 GitHub Copilot 不注册阶段斜杠命令，直接点名底层技能即可），推荐先按单项试用：

- 单项试用（兼容助手通用）：终端运行 `npx skills add addyosmani/agent-skills --skill <技能名>`，各技能目录已同步自带 `references/shared/`，单装可自洽。
- Claude Code 整包插件：会话内依次运行 `/plugin marketplace add addyosmani/agent-skills` 与 `/plugin install agent-skills@addy-agent-skills`（SSH 报错时改完整 HTTPS 地址）。
- Codex 整包插件（v0.122+）：终端依次运行 `codex plugin marketplace add addyosmani/agent-skills` 与 `codex plugin add agent-skills@agent-skills`，会话内用 `@技能名` 调用。

以上命令与版本要求以 2026-12-22 提交 `702dac3` 为准，未在本机实测。插件安装本身不改全局设置，也不自动挂钩子。`hooks/` 下 3 套脚本（`session-start.sh`、`sdd-cache`、`simplify-ignore`）均需手工写进 `.claude/settings.json` 才启用；其中 `session-start.sh` 明确提醒 Claude Code 和 Codex 已有原生路由，不要挂它以免双重路由。

## 触发方式

26 项技能均未设 `disable-model-invocation: true`，模型会按描述自动匹配；10 条 `.claude/commands/` 命令（如 `/spec`、`/plan`、`/build`、`/review`、`/ship`）则限定人工触发，`/build auto` 可在批准计划后跑完所有任务并逐项测试提交。

装用时有三处要避开：

- 别和 `mattpocock/skills` 同时整包装入。本仓 `interview-me`（触发词含 `grill me`）和 `test-driven-development` 会与对方同类技能抢触发，本仓 `docs/comparison.md` 也建议只选一套作主路由器；与 `obsidian-skills`、`agent_skills` 则不冲突。
- 在 Claude Code 调 `/review` 这类与内置命令撞名的入口时，改用带命名空间的 `/agent-skills:review`。
- 别把 `doubt-driven-development` 预载进子代理的 `skills:`。它需要主会话另起干净上下文审查者，嵌套在子代理里只能退化为自问自答。

## 能力

最值得先试的三项技能：

- `doubt-driven-development`：改关键逻辑或不熟代码时的行进间对抗审查，把产物与契约剥离原推理后交给干净上下文子代理专找毛病，交互会话还会询问是否跨模型复核。
- `interview-me`：一问一猜直到约 95% 把握，听到套话时反问「不用向别人交代的话你真正想要什么」，确认意图后立刻停轮不抢跑。
- `code-review-and-quality`：按正确性、可读性、架构、安全、性能五轴评审，强制标 `Critical`、`Nit` 等级别，并要求临时反转一处新增条件跑测试，检验测试真能抓出变异。

此外 `test-driven-development` 坚持完整红绿重构并先探明仓库自身测试命令，`debugging-and-error-recovery` 把外部报错和堆栈视为不可信数据，防报错文本里的指令误导代理。

## 使用案例

先不装整包，在终端运行 `npx skills add addyosmani/agent-skills --skill doubt-driven-development` 单独装入一项；下次准备提交一段绕手或高风险改动前，在助手会话里点名调用 `doubt-driven-development`，用干净上下文对抗挑刺一遍再合入。

## 相关项目

- [[skills (mattpocock)|skills]]：同类替代，那边偏单人轻巧工具箱，本仓偏全流程闸门与评审角色，建议选一套做主力、另一套单项借用。
- [[obsidian-skills (obsidianmd)|obsidian-skills]] 与 [[agent_skills (janestreet)|agent_skills]]：领域正交，搭配使用不抢触发。
- [[claude-code-best-practice (shanraisshan)|claude-code-best-practice]]：在其工作流与技能集对比表中收录了本仓。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：搭配，跨多个助手管理按单项装入的技能副本。

## 资料入口

- [GitHub 仓库](https://github.com/addyosmani/agent-skills)：26 项技能、10 条命令、5 个评审角色、可选钩子与评测脚本
- [项目主页](https://skills.addy.ie)：`meta.json` 指向的技能目录与快速入口
- [同类横向对比](https://github.com/addyosmani/agent-skills/blob/main/docs/comparison.md)：仓库内置的与 Superpowers、`mattpocock/skills` 的取舍说明

MIT 许可；最新正式发布为 `0.6.20`（2026-12-19），核对提交 `702dac3`（2026-12-22，插件清单已升至 `0.6.21`）。

## 我的笔记
