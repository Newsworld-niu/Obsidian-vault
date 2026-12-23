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

Obsidian 官方维护的 7 项 Agent Skills 套件，让 AI 助手读懂 Obsidian 扩展语法、数据库视图和命令行工具。用 AI 助手整理笔记时用得上；但它只提供格式和工具规范，库里怎样算「复习过」或属性填哪些词，仍要按库内规则来。

先用 `obsidian-markdown` 和 `obsidian-bases` 处理笔记与视图，再理顺本机两份副本的更新方式；不用官方付费 Sync/Publish 或模板批量生文时，`obsidian-headless` 和 `knap` 可以跳过。

## 支持的助手

遵循 Agent Skills 规范，支持 Claude Code、ChatGPT/Codex、Antigravity、Cursor、GitHub Copilot、OpenCode 等十几种助手。Claude Code 在终端依次运行 `claude plugin marketplace add obsidianmd/obsidian-skills` 与 `claude plugin install obsidian@obsidian-skills`（会话内把 `claude plugin` 换成 `/plugin`）；Codex 在终端先运行 `codex plugin marketplace add obsidianmd/obsidian-skills`，再到插件目录安装；其他助手可用 `npx skills add https://github.com/obsidianmd/obsidian-skills` 或复制 `plugins/obsidian/skills/` 下目录。

Linux 服务器上的两处副本状态不同：

- 笔记库 `.agents/skills/` 里已有 5 项上游技能（缺 `obsidian-headless` 和 `knap`），内容和参考文件与上游一致；库内另加了 `obsidian-vault-linker`、`qmd` 等自用技能，且 `obsidian-markdown/scripts/review_writer.py` 是放进上游目录里的闪卡脚本。
- 这台 Linux 服务器上的 Claude Code 读的是 `~/.claude/skills/` 那份 11 月底旧版（7 项都在，5 项落后于 `1.2.4`，3 项缺 `references/`）；你 Mac 上的情况没有核对。若想改用官方插件维护，先确认里面没有自己改过的内容，再替换并用 `claude plugin update obsidian@obsidian-skills` 更新。

## 触发方式

助手按各技能描述自动匹配：提到双链、callout 或 frontmatter 触发 `obsidian-markdown`，提到 `.base` 筛选或公式触发 `obsidian-bases`，提到 `.canvas` 触发 `json-canvas`，命令行查库、抓网页或批量渲染模板时匹配其余四项。因库里还有 `obsidian-vault-linker`、`qmd` 等相邻技能，想按官方规范排查语法时直接点名技能名更稳。

## 能力

7 项技能按是否需要另装软件分两类：

纯格式类无需另装软件：`obsidian-markdown` 负责双链、嵌入、callout、属性及读取 `.obsidian` 库配置；`obsidian-bases` 负责 `.base` 筛选、公式和视图（看板需 Obsidian 1.14+，地图需 Maps 社区插件）；`json-canvas` 负责 `.canvas` 节点与连线布局。

命令行类需先装前提工具：

- `obsidian-cli`：操控运行中的桌面笔记库并调试插件；需在 Obsidian 设置里开启官方 CLI（别装同名 npm 包 `obsidian-cli`）。
- `defuddle`：提取网页正文转 Markdown 去噪；需 `npm install -g defuddle`。
- `knap`：按模板把 JSON 或 CSV 批量渲染成笔记；需 Node.js 20+ 与 `npm install -g knap`（或 `npx knap`）。
- `obsidian-headless`：无桌面端环境下用 `ob` 跑官方 Sync 与 Publish（公测）；需 Node.js 22+、`npm install -g obsidian-headless` 及对应订阅。

使用和更新有三点容易踩坑：

- 更新库内 `.agents/skills/` 时，只覆盖上游的 `SKILL.md` 与 `references/` 再用 `git diff` 检查，别整目录删改，否则会丢掉自己加的 `obsidian-markdown/scripts/review_writer.py`。
- 写含 LaTeX 公式（如 `\theta`）或长正文时，直接改文件而别用 `obsidian-cli` 的 `content=` 参数，它会把 `\n` 和 `\t` 转成换行与制表符。
- 编辑 `.base` 时，`properties:` 段下的自定义属性必须带 `note.` 前缀，裸写会被忽略。

## 使用案例

排查某篇错题为何没出现在复习面板：在助手会话里点名 `obsidian-markdown` 和 `obsidian-bases`，让它只读比较 [[CS61A 03 Trees 错题]] 与 [[CS61A 待完成项目清单]]，逐条对照 [[Problems.base]] 和 [[Review.base]] 的「待复习错题」筛选条件，即可看出后者虽归入 `Problems` 类，却因 `status` 是 `learning` 而非 `review` 被挡在复习视图外。

## 和现有笔记怎么连

- [[Style Guide]]：「Standard Properties」与「Review Properties」定义了本库的列表双链属性、9 个 `error_types` 词表以及「闭卷重做才更新 `last_reviewed`」等语义规则，需与本套件提供的语法规范配合使用。

## 相关项目

- [[agent_skills (janestreet)|agent_skills]]：同为 `SKILL.md` 技能包，搭配用于苏格拉底式闭卷追问。
- [[obsidian-git (Vinzent03)|obsidian-git]]：搭配使用，管理笔记库改动历史与同步，更新本地技能前也便于比对差异。
- [[Skill-Switch (Newsworld-niu)|Skill-Switch]]：搭配，用于跨 Claude Code、Codex 等多个助手集中管理和同步这套技能目录。

## 资料入口

- [GitHub 仓库](https://github.com/obsidianmd/obsidian-skills)：7 项技能源码与各助手安装命令
- [Obsidian Flavored Markdown](https://help.obsidian.md/obsidian-flavored-markdown)与[Bases 语法](https://help.obsidian.md/bases/syntax)：格式与公式官方文档
- [Obsidian CLI](https://help.obsidian.md/cli)与[Obsidian Headless](https://help.obsidian.md/headless)：命令行启用、同步与发布文档

MIT 许可；最新正式发布为 `1.2.4`（2026-12-14），核对提交 `43d0e1f`。

## 我的笔记
