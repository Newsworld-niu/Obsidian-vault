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
  - "软件工程"
  - "TypeScript"
  - "需求澄清"
  - "Claude Code"
  - "Agent Skills"
  - "TDD"
  - "代码审查"
  - "排错"
  - "grill-me"
aliases:
  - "skills"
summary: "Matt Pocock 个人工程技能包，插件含 27 项，主打决策树追问、切片 TDD 与分轴审查。"
repo: "mattpocock/skills"
repo_id: "R_kgDORHkddg"
url: "https://github.com/mattpocock/skills"
language: "Shell"
stars: 354829
license: "MIT"
last_push: 2026-12-21
archived: false
starred: 2026-08-04
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# mattpocock/skills

## 用途与边界

Matt Pocock 公开的个人工程技能集，仓库共 39 项，插件版正式暴露 27 项（`engineering/` 20 项与 `productivity/` 7 项），另有 `in-progress/` 9 项和 `misc/` 3 项未进插件。相比偏向谷歌式全流程与反借口清单的 `agent-skills`，本仓单篇多为几十到一百多行，把重心压在需求拷问、领域词汇表和最小验证循环，不覆盖上线监控和团队合规。

个人写代码优先试 `grill-me`、`diagnosing-bugs` 和 `code-review`；偏团队议题流转的 `triage`、`wayfinder`、`to-questionnaire` 可以跳过。

## 支持的助手

支持 Claude Code、Codex、GitHub Copilot、Gemini CLI 及兼容 `skills.sh` 的助手（Copilot 与 Gemini CLI 另有各自命令见 README；同一助手别同时装插件和 `skills.sh`，否则每项重复两份）：

- Claude Code：终端运行 `claude plugin install mattpocock-skills@claude-plugins-official`（官方市场按固定提交同步，可能略落后于 `main`）。
- Codex：终端依次运行 `codex plugin marketplace add mattpocock/skills` 与 `codex plugin add mattpocock-skills@mattpocock`。
- 单项可编辑副本：终端运行 `npx skills@latest add mattpocock/skills`。

命令以 2026-12-19 提交 `6634aff` 为准，未实测。插件默认装到用户级，会在 `~/.claude/settings.json` 登记启用，对所有项目生效（单项目加 `--scope local`）；不会自动装钩子。

个别技能运行后会改配置：`/setup-matt-pocock-skills` 会在当前项目生成 `docs/agents/*.md` 并编辑项目根 `CLAUDE.md` 或 `AGENTS.md`；未进插件的 `skills/misc/git-guardrails-claude-code` 若手动运行，会询问并往项目或全局 `settings.json` 写拦截危险 `git` 命令的 `PreToolUse` 钩子。

## 触发方式

插件 27 项按触发权分成两类：16 项编排类（如 `/grill-me`、`/implement`、`/teach`）标有 `disable-model-invocation: true`，只接受手敲斜杠命令；11 项纪律类（如 `grilling`、`tdd`、`diagnosing-bugs`、`code-review`）允许模型按描述自动匹配。

装用时有三处要避开：

- 别和 `addyosmani/agent-skills` 同时整包装入。两套里的 `grilling` 与 `interview-me`（后者含 `grill me` 触发词）、`tdd` 与 `test-driven-development` 会互相抢触发；和 `obsidian-skills`、`agent_skills` 则不冲突（本仓 `/teach` 禁用了自动触发）。
- `/code-review` 与 Claude Code 内置技能重名。装插件的用 `/mattpocock-skills:code-review`；用 `npx skills` 单拷的会顶替内置那份，不想顶替就改掉文件夹名和 `name:` 字段。
- 用 `npx skills` 单拷时别漏前置技能。最值得试的三项里，`grill-me` 必须带上 `grilling`，`code-review` 缺跟踪配置时会要求先跑 `/setup-matt-pocock-skills`（建议一并勾选），`diagnosing-bugs` 可单拷；其余看该技能正文里点名了谁就一起拷。

## 能力

最值得先试的三项技能：

- `grill-me`（底层 `grilling`）：把方案拆成决策树，每轮一次性抛出前提已定的问题并附推荐答案，查代码事实时派干净上下文子代理去查，不反复问人。
- `diagnosing-bugs`：六阶段排错纪律，先强制造出秒级红灯复现命令并最小化，再列 3–5 条可证伪假设、用带前缀日志定位并补回归测试，禁止未复现先猜原因。
- `code-review`：针对指定基准点后的改动，并行起两个干净上下文子代理分别审「规范与 Fowler 坏味道」和「是否满足规格」，分栏报告不互相掩盖。

另外 `tdd` 要求先对齐公共接口接缝、按垂直切片一测一改，并把重构留到审查阶段；`improve-codebase-architecture` 会扫近期高频改动目录，生成临时 HTML 报告再逐项追问重构。

## 使用案例

下次要给自己的项目动一个边界模糊的改动前，在终端运行 `npx skills@latest add mattpocock/skills`，在交互列表里勾上 `grilling` 和 `grill-me`；然后在助手会话里敲 `/grill-me` 并贴上三行改动想法，让它按决策树把边界问清后再动代码。

## 相关项目

- [[agent-skills (addyosmani)|agent-skills]]：同类替代，那边偏全生命周期规范和五轴评审，两套建议选一套作主力、另一套按单项借用。
- [[obsidian-skills (obsidianmd)|obsidian-skills]] 与 [[agent_skills (janestreet)|agent_skills]]：同为技能包但领域正交（分别是 Obsidian 语法与苏格拉底导师），搭配使用不会抢触发。
- [[claude-code-best-practice (shanraisshan)|claude-code-best-practice]]：在其工作流与技能集榜单中重点收录了本仓，可对照看用法定位。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：搭配，跨多个编程助手管理已安装的本地技能副本。
- [[agentic-awesome-skills (sickn33)|agentic-awesome-skills]]：衍生收录，那份技能大库收入了本仓 19 项技能，单用这套流程直接从本仓装，省得版本落后。

## 资料入口

- [GitHub 仓库](https://github.com/mattpocock/skills)：39 项技能源码、插件清单、`docs/` 说明与变更日志
- [AI Hero Skills 主页](https://aihero.dev/skills)：仓库 `meta.json` 指向的项目页
- [skills.sh 索引页](https://skills.sh/mattpocock/skills)：README 给出的单技能安装与检索入口

MIT 许可；最新正式发布为 `v1.3.2`（2026-10-29），核对提交 `6634aff`（2026-12-19，含未发版改动）。

## 我的笔记
