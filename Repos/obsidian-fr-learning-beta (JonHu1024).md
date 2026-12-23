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

把 Obsidian 笔记里的 `fr-*` 代码块抽成复习卡的插件，附带六部法语名著文本供例句检索。它没有内置词库和现成音频，不适合用来系统扩词或练听写。

日常背词和备考直接用 [[mots-b2 (Newsworld-niu)|mots-b2]] 更省事，现在不必单装。只有想把法语数学笔记里的表达留在原笔记里练填空和变位时，才值得花半小时试试。仓库 `README.md` 与 `SKILL.md` 完全一致，都是给 AI 用的格式转换指南；先读 `Dev.md`，`src/` 可跳过。

## 功能与平台

支持桌面端与移动端（最低 Obsidian 1.4.0）。笔记里用 `fr-word`、`fr-phrase`、`fr-group` 等五种代码块按 `front | back | pos` 书写，缩进行加例句 `e.`/`t.`、变位 `c.`、词形 `f.` 或分组 `g.`。卡片按路径加词面哈希识别，改释义或例句不丢进度，改词面或改路径会重置。

复习页按认识自评、重来卡四选一、拼写或填空检验、巩固推进，底层用 `ts-fsrs` 调度并关掉了短期学习步，24 小时内评过「良好/简单」的卡不会重复弹出；进度存插件目录的 `data.json` 与分目录 `data/` 文件，不写回笔记。查词默认抓法语助手（失败走 MyMemory），翻句默认走 MyMemory，配 DeepSeek 密钥后可用大模型翻译与造句。`Materials/` 里的六部名著（《小王子》《局外人》《茶花女》等，约 13 MB）是纯 `.txt` 原文，只切出 20 词且 120 字符以内的短例句展示，不参与出题。

## 安装

仓库未上架官方商店也没有正式发布，但根目录带了编译成品，可直接装进当前笔记库：把 `main.js`、`manifest.json`、`styles.css`、`versions.json` 复制到 `.obsidian/plugins/fr-learning/`，重启 Obsidian 后启用。

要用名著语料库时，桌面端把 `Materials/` 放库外再填绝对路径，避免 13 MB 文本进 Git 库；手机端才须放库内目录。库里已装 [[obsidian-git (Vinzent03)|obsidian-git]]，启用后可把插件目录下 `data.json`、`data/` 与 `scan-cache.json` 加入 `.gitignore`，但代价是复习进度不会随 Git 同步到其他设备。

## 替代品

与 [[mots-b2 (Newsworld-niu)|mots-b2]] 重合在 FSRS 复习、自定义卡、拼写变位检验和法语助手查词；差别在于 `mots-b2` 自带词库、音频、离线词典和考场，本插件只做笔记内卡片。当前笔记库也已启用 `obsidian-spaced-repetition`，只需基础问答卡时不必再添一套语法。

## 局限

- 直接用根目录成品，别照文档编译或跑验证脚本：仓库缺 `package.json` 和构建脚本，`Dev.md` 的编译命令和 `README.md` 的解析验证都跑不起来；而且 `main.js` 比 `src/` 新，已强制停用 TTS 发音并补了移动端库内语料读取。
- 阅读模式默认不渲染卡片，且漏了分组块：卡片渲染默认关闭，开启后需重启 Obsidian；处理器只注册了 `fr-word` 等四种块，没注册 `fr-group`，分组词族只能在复习页看。
- 词组填空只取首条 `e.` 例句，词面发生变形时须用 `{…}` 显式标出。笔记头写 `fr-learning: true` 会即时加载，不写也能靠后台扫描找到但稍慢，省略 `lang` 时默认按法语处理。

## 第一次用

启用后新建笔记，文件头写 `fr-learning: true` 与 `lang: fr`，插入 `fr-phrase` 代码块：首行 `au moins | 至少`，缩进写 `e. {Au moins} deux personnes ont la même date d'anniversaire.` 与 `t. 至少有两个人生日相同。`。从左侧栏图标或命令面板「打开法语学习复习」进复习页，完成自评并在检验阶段填出 `Au moins`。

## 和现有笔记怎么连

[[REF-01-中法数学核心术语与符号对照词典]] 第四节勘误 `#03` 记录了讲义把「至少」误拼为 `au mois`（应为 `au moins`）；对照 [[PD-02-有限概率空间与古典概型]] 第二节 23 人生日悖论推导，把这类易写错的法语数学短语做成 `fr-phrase` 填空卡，能连着原句语境巩固拼写。

## 相关项目

- [[mots-b2 (Newsworld-niu)|mots-b2]]：更完整的独立法语学习站点，通用背词与听写优先用它。
- [[obsidian-git (Vinzent03)|obsidian-git]]：当前库的同步插件，安装本插件时需处理进度文件忽略规则。

## 资料入口

- [GitHub 仓库](https://github.com/JonHu1024/obsidian-fr-learning-beta)：预编译插件、源码与 `Materials/` 语料
- [开发文档 Dev.md](https://github.com/JonHu1024/obsidian-fr-learning-beta/blob/main/Dev.md)：插件架构、数据流与安装文件清单
- [格式说明 README.md](https://github.com/JonHu1024/obsidian-fr-learning-beta/blob/main/README.md)：卡片语法、分组与挖空规则

README 没有给出官网或在线文档。在素材里没有看到项目级许可声明，复用代码前需要问作者；`Materials/` 六部文本未附授权说明，使用或分发前需自行核实版权。GitHub 上没有正式发布，`manifest.json` 标为 `0.2.0`，核对提交 `def843b`。

## 我的笔记
