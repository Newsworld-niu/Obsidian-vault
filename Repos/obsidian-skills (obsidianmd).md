---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "笔记与知识管理"
repo_type: skill
areas:
  - "[[CS]]"
  - "[[Learning]]"
course: []
topics: []
keywords:
  - "Obsidian"
  - "Markdown"
  - "Bases"
  - "JSON Canvas"
  - "Agent Skills"
  - "Codex"
  - "Claude Code"
  - "Obsidian CLI"
  - "Obsidian Headless"
  - "Defuddle"
  - "Knap"
  - "SKILL.md"
aliases:
  - "obsidian-skills"
summary: "Obsidian 官方 AI 技能套件，覆盖笔记语法、Bases、Canvas 与命令行。"
repo: "obsidianmd/obsidian-skills"
repo_id: "R_kgDOQyvZCA"
url: "https://github.com/obsidianmd/obsidian-skills"
language: "Shell"
stars: 59552
license: "MIT"
last_push: 2026-12-14
archived: false
starred: 2026-12-06
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# obsidianmd/obsidian-skills

## 用途与边界

Obsidian 官方维护的 7 项 Agent Skills 套件，让 AI 助手读懂 Obsidian 扩展语法、数据库视图和命令行工具。你日常用 Codex 和 Claude Code 整理笔记，现在直接用得上；但它只提供格式和工具规范，库里怎样算「复习过」或属性填哪些词，仍要按库内规则来。

先用 `obsidian-markdown` 和 `obsidian-bases` 处理笔记与视图，再理顺本机两份副本的更新方式；不用官方付费 Sync/Publish 或模板批量生文时，`obsidian-headless` 和 `knap` 可以跳过。

## 支持的助手

遵循 Agent Skills 规范，支持 Claude Code、ChatGPT/Codex、Antigravity、Cursor、GitHub Copilot、OpenCode 等十几种助手。Claude Code 在终端依次运行 `claude plugin marketplace add obsidianmd/obsidian-skills` 与 `claude plugin install obsidian@obsidian-skills`（会话内把 `claude` 换成 `/plugin`）；Codex 在终端先运行 `codex plugin marketplace add obsidianmd/obsidian-skills`，再到插件目录安装；其他助手可用 `npx skills add https://github.com/obsidianmd/obsidian-skills` 或复制 `plugins/obsidian/skills/` 下目录。

核对你本机两处已有副本后，状态并不一致：笔记库 `.agents/skills/` 里已有 5 项上游技能（缺 `obsidian-headless` 和 `knap`），内容和参考文件与上游完全一致，库内另加了 `obsidian-vault-linker`、`qmd` 等自用技能，且 `obsidian-markdown/scripts/review_writer.py` 是你放进上游目录里的闪卡脚本。本机 `~/.claude/skills/` 虽然 7 项都在，但仍是 11 月底旧版，5 项已落后于 `1.2.4`，且 `obsidian-markdown`、`obsidian-bases`、`json-canvas` 缺了 `references/` 参考文档。

## 触发方式

助手按各技能描述自动匹配：提到双链、callout 或 frontmatter 触发 `obsidian-markdown`，提到 `.base` 筛选或公式触发 `obsidian-bases`，提到 `.canvas` 触发 `json-canvas`，命令行查库、抓网页或批量渲染模板时匹配其余四项。因库里还有 `obsidian-vault-linker`、`qmd` 等相邻技能，想按官方规范排查语法时直接点名技能名更稳。

## 能力

7 项技能按是否需要另装软件分两类：

纯格式类无需另装软件：`obsidian-markdown` 负责双链、嵌入、callout、属性及读取 `.obsidian` 库配置；`obsidian-bases` 负责 `.base` 筛选、公式和视图（看板需 Obsidian 1.14+，地图需 Maps 社区插件）；`json-canvas` 负责 `.canvas` 节点与连线布局。

命令行类需先装前提工具：`obsidian-cli` 调用运行中的桌面端自带 `obsidian` 命令（在设置里开启官方 CLI，别装同名 npm 包 `obsidian-cli`）；`defuddle` 提取网页正文转 Markdown，需 `npm install -g defuddle`；`knap` 按模板把 JSON/CSV 批量渲染成笔记，需 Node.js 20+ 与 `npm install -g knap`（或 `npx knap`）；`obsidian-headless`（`ob` 命令，公测）在无桌面端环境下跑官方 Sync/Publish，需 Node.js 22+、`npm install -g obsidian-headless` 及对应订阅。

使用和更新有三点容易踩坑：

- 更新库内 `.agents/skills/` 时，只覆盖上游的 `SKILL.md` 与 `references/` 再用 `git diff` 检查，绝不要整目录删改，否则会抹掉 `obsidian-markdown/scripts/review_writer.py` 或同级的 `obsidian-vault-linker`。更新全局 Claude Code 建议删掉 `~/.claude/skills/` 里的过期副本，改走官方插件安装并用 `claude plugin update obsidian@obsidian-skills` 维护。
- 写含 LaTeX 公式（如 `\theta`）或长正文时，直接改文件而别用 `obsidian-cli` 的 `content=` 参数，因为 `content=` 会无条件把 `\n` 和 `\t` 转成换行与制表符；另外 `obsidian` 命令出错仍返回退出码 `0`（只在输出前打 `Error:`），脚本里不能只看退出码。
- 编辑 `.base` 时，`properties:` 段下的自定义属性必须带 `note.` 前缀，裸写会被忽略；用 `obsidian-headless` 时不要与桌面 Sync 同时同步同一个库，以免冲突。

## 使用案例

排查某篇错题为何进不了复习面板：用 `obsidian-markdown` 核对 [[CS61A 03 Trees 错题]]（`status: review`、`mastery: 3`、`last_reviewed` 空）和 [[CS61A 待完成项目清单]]（`status: learning`），再用 `obsidian-bases` 对照 [[Problems.base]] 与 [[Review.base]] 的「待复习错题」筛选条件，即可看出后者虽属于 `Problems` 类，却因 `status` 不为 `review` 而被挡在复习视图外。

## 第一次用

在助手会话里点名 `obsidian-markdown` 和 `obsidian-bases`，让它只读比较上面两篇错题和 [[Review.base]]，逐条列出每个筛选条件与实际属性值，不修改任何文件。

## 和现有笔记怎么连

- [[Style Guide]]：「Standard Properties」与「Review Properties」定义了本库的列表双链属性、9 个 `error_types` 词表以及「闭卷重做才更新 `last_reviewed`」等语义规则，需与本套件提供的语法规范配合使用。

## 相关项目

- [[agent_skills (janestreet)|agent_skills]]：同为 `SKILL.md` 技能包，搭配用于苏格拉底式闭卷追问。
- [[obsidian-git (Vinzent03)|obsidian-git]]：搭配使用，管理笔记库改动历史与同步，更新本地技能前也便于比对差异。

## 资料入口

- [GitHub 仓库](https://github.com/obsidianmd/obsidian-skills)：7 项技能源码与各助手安装命令
- [Obsidian Flavored Markdown](https://help.obsidian.md/obsidian-flavored-markdown)与[Bases 语法](https://help.obsidian.md/bases/syntax)：格式与公式官方文档
- [Obsidian CLI](https://help.obsidian.md/cli)与[Obsidian Headless](https://help.obsidian.md/headless)：命令行启用、同步与发布文档

MIT 许可；最新正式发布为 `1.2.4`（2026-12-14），核对提交 `43d0e1f`。

## 我的笔记
