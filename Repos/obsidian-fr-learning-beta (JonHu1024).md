---
categories:
  - "[[Repos]]"
repo_groups:
  - "语言学习与翻译"
  - "笔记与知识管理"
repo_type: app
areas:
  - "[[Learning]]"
course: []
topics: []
keywords:
  - "法语"
  - "Obsidian 插件"
  - "填空卡"
  - "FSRS"
  - "间隔复习"
  - "Français"
  - "Obsidian"
  - "语料库"
  - "法语助手"
  - "动词变位"
aliases:
  - "obsidian-fr-learning-beta"
summary: "在 Obsidian 笔记里用代码块写法语卡片，按 FSRS 调度复习并附名著例句检索。"
repo: "JonHu1024/obsidian-fr-learning-beta"
repo_id: "R_kgDOT6rNww"
url: "https://github.com/JonHu1024/obsidian-fr-learning-beta"
language: "JavaScript"
stars: 2
license:
last_push: 2026-08-18
archived: false
starred: 2026-09-07
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# JonHu1024/obsidian-fr-learning-beta

## 用途与边界

把 Obsidian 笔记里的 `fr-*` 代码块抽成复习卡的插件，附六部法语名著文本供例句检索。它无内置词库和音频，不适合系统扩词或练听写。

日常背词和备考用 [[mots-b2 (Newsworld-niu)|mots-b2]] 更省事，现在不必单装。只有想把法语数学笔记里的表达留在原笔记练填空和变位时，才值得花半小时试。`README.md` 与 `SKILL.md` 完全一致，是给 AI 用的格式转换指南；先读 `Dev.md`，`src/` 可跳过。

## 功能与平台

支持桌面与移动端（最低 Obsidian 1.4.0）。笔记里用 `fr-word`、`fr-phrase`、`fr-group` 等五种代码块按 `front | back | pos` 写，缩进行加例句 `e.`/`t.`、变位 `c.`、词形 `f.` 或分组 `g.`。卡片按路径加词面哈希识别，改释义例句不丢进度，改词面会重置；笔记改名或移动后旧进度下次启动自动清理且找不回，先定好文件名和位置再复习。

复习按认识自评、重来卡四选一、拼写填空检验、巩固推进，用 `ts-fsrs` 并关掉短期学习步，24 小时内评「良好/简单」不重复弹出；逐卡进度存插件目录 `data/`，不写回笔记。查词默认抓法语助手（失败走 MyMemory），翻句走 MyMemory；填 DeepSeek 密钥即可 AI 造句，把「翻译模式」改成 DeepSeek 才会改用大模型查词和翻译。

`Materials/` 六部名著（《小王子》《局外人》《茶花女》等，约 13 MB）为纯 `.txt` 原文，只切出 20 词且 120 字符以内的短例句展示，不出题。

## 安装

仓库未上架官方商店也无正式发布，但根目录带编译成品，可直接装进当前库：把 `main.js`、`manifest.json`、`styles.css`、`versions.json` 复制到 `.obsidian/plugins/fr-learning/`，重启 Obsidian 后启用。

要用名著语料库时，桌面端把 `Materials/` 放库外再填绝对路径，避免 13 MB 文本进 Git 库；手机端才须放库内。库里已装 [[obsidian-git (Vinzent03)|obsidian-git]]，`data.json` 会明文存 DeepSeek 密钥，启用前先把 `.obsidian/plugins/fr-learning/data.json` 和同目录的 `scan-cache.json` 加入 `.gitignore`；逐卡进度在 `data/` 里，想跨设备同步就保留它，拉取后先重启 Obsidian 再复习，否则旧进度会覆盖新的。

## 替代品

与 [[mots-b2 (Newsworld-niu)|mots-b2]] 重合在 FSRS 复习、自建卡、拼写变位与法语助手查词；差别在 `mots-b2` 自带词库、音频与考场，本插件只做笔记内卡片。库里已装 `obsidian-spaced-repetition`，只做普通问答卡不必再添语法。

## 局限

- 直接用根目录成品，别照 `Dev.md` 编译：仓库缺 `package.json` 和构建脚本，且 `main.js` 比 `src/` 新（已强制停用 TTS 并补了移动端库内语料读取）。`README.md` 的解析验证只依赖仓库里的源码，要先克隆仓库，首次运行需联网取 `tsx`（未实测）。
- 阅读模式默认不渲染卡片，且漏了分组块：卡片渲染默认关闭，开启后需重启 Obsidian；处理器只注册了 `fr-word` 等四种块，没注册 `fr-group`，分组词族只能在复习页看。
- 词组填空只取首条 `e.` 例句，词面发生变形时须用 `{…}` 显式标出。笔记头写 `fr-learning: true` 会即时加载，不写也能靠后台扫描找到但稍慢，省略 `lang` 时默认按法语处理。

## 第一次用

启用后新建笔记，文件头写 `fr-learning: true` 与 `lang: fr`，插入 `fr-phrase` 代码块：首行 `au moins | 至少`，缩进写 `e. {Au moins} deux personnes ont la même date d'anniversaire.` 与 `t. 至少有两个人生日相同。`。从左侧栏图标或命令面板「打开法语学习复习」进复习页，完成自评并在检验阶段填出 `Au moins`。

## 和现有笔记怎么连

[[REF-01-中法数学核心术语与符号对照词典]] 第四节勘误 `#03` 记录了讲义把「至少」误拼为 `au mois`（应为 `au moins`）；对照 [[PD-02-有限概率空间与古典概型]] 第二节 23 人生日悖论推导，把这类易写错的法语数学短语做成 `fr-phrase` 填空卡，能连着原句语境巩固拼写。

## 相关项目

- [[mots-b2 (Newsworld-niu)|mots-b2]]：更完整的独立法语学习站点，通用背词与听写优先用它。
- [[obsidian-git (Vinzent03)|obsidian-git]]：当前库的同步插件，启用本插件前须先忽略 `data.json` 防密钥进 Git，同时保留 `data/` 同步进度。
- [[Easydict (tisfeng)|Easydict]]：搭配，在 macOS 读法语资料时先用它划词查义，需要巩固的词句再写进本插件练填空。

## 资料入口

- [GitHub 仓库](https://github.com/JonHu1024/obsidian-fr-learning-beta)：预编译插件、源码与 `Materials/` 语料
- [开发文档 Dev.md](https://github.com/JonHu1024/obsidian-fr-learning-beta/blob/main/Dev.md)：架构、数据流与安装文件清单
- [格式说明 README.md](https://github.com/JonHu1024/obsidian-fr-learning-beta/blob/main/README.md)：卡片语法、分组与挖空规则

README 没有给出官网或在线文档。仓库里没有看到项目级许可声明，复用代码前需要问作者；`Materials/` 六部文本未附授权说明，使用或分发前需自行核实版权。GitHub 上没有正式发布，`manifest.json` 标为 `0.2.0`，核对提交 `def843b`。

## 我的笔记
