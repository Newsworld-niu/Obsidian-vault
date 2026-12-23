---
categories:
  - "[[Repos]]"
repo_groups:
  - "语言学习与翻译"
repo_type: app
areas:
  - "[[Learning]]"
course: []
topics: []
keywords:
  - "macOS"
  - "划词翻译"
  - "OCR"
  - "词典"
  - "DeepL"
  - "MDict"
  - "法语"
  - "Apple 词典"
  - "Apple 翻译"
  - "有道词典"
  - "Claude Code"
  - "Codex"
  - "Ollama"
aliases:
  - "Easydict"
summary: "开源免费的 macOS 词典与翻译软件，支持划词、离线 OCR、MDict 与 AI 翻译。"
repo: "tisfeng/Easydict"
repo_id: "R_kgDOIcFqEw"
url: "https://github.com/tisfeng/Easydict"
language: "Swift"
stars: 15701
license: "GPL-3.0"
last_push: 2026-12-21
archived: false
starred: 2026-05-31
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# tisfeng/Easydict

## 用途与边界

免费开源的 macOS 菜单栏查词翻译工具，支持输入、划词与截图 OCR，将词典释义、机翻和 AI 解释并排显示。在 Mac 上读法语文章或数学 PDF 时直接用得上；它只管即时查词，不做背词计划或间隔复习。

先搭好法语查词组合，再核对文本外发和隐私开关；其余小众付费接口和进阶扩展可先跳过。

## 功能与平台

仅支持 macOS 13.0+（11/12 仅用旧版 2.7.2）。想用 Apple 翻译，macOS 15+ 先在 Easydict「设置 → 服务」的 Apple 翻译打开「苹果离线翻译」并下语言包，否则同 13/14 装快捷指令 `Easydict-Translate-V1.2.0`。

查法语时，第一、二语言设简体中文和英语，法语会自动译成简体中文。查词可在「词典」App 勾法语词典给 Apple Dictionary，或导入离线 `.mdx`/`.mdd` MDict（导入后别移动或改名，否则要重新导入）；默认有道也支持法中词条与朗读。

读长句可用 DeepL、Apple 离线翻译，或复用终端已登录的 Codex、Claude Code（免 API Key）。扫描 PDF 按 `Option + S` 截图翻译，默认用本地 Apple Vision OCR（支持法语）；含公式时，把 OCR 切到 Codex 或 OpenAI 图片模型可保留 LaTeX。

服务按凭据分四档：

- 无需密钥：Apple Dictionary、MDict、DeepL（默认匿名网页接口）等本地或免密钥服务。
- 项目内置：内置 AI（默认调智谱 GLM 免费模型）、小牛翻译、彩云小译等，限流时可能失效。
- 本地 CLI：Claude Code、Codex、GitHub Copilot 等，直接复用终端登录态。
- 用户密钥：OpenAI、Claude、DeepSeek 等大模型及百度、阿里、火山等云翻译接口，须自备 API Key。

## 安装

终端运行 `brew install --cask easydict`，或到 Releases 下载。启动后在系统设置按需开辅助功能（划词）和屏幕录制（截图 OCR）权限，再到「设置 → 服务」增删来源；接 Codex 或 Claude Code 先在终端登录，再点「验证」。

## 替代品

收藏里的 `goldendict-ng` 跨平台，支持多格式词典、超 4 GB 离线词库与全文检索。`CopyTranslator` 跨平台监听剪贴板，擅长去 PDF 多余换行并接入大模型。README 致谢提到本软件灵感来自 Bob，初版基于开源项目 Bob（GPL-3.0）。

## 局限

- 查敏感文本前先停用不用的在线服务：新装默认启用有道、DeepL 和内置 AI（智谱 GLM），Apple Dictionary 与 MDict 须手动加，每次查询会把原文发给已启用在线服务。若在「语种识别」改选「使用 Google 语种识别进行优化」或「使用百度语种识别进行优化」，法语这类非中英首选文本翻译前还会先发去识别语种：选百度只发百度，选 Google 先发 Google，失败再发百度。
- 分享日志前先查隐私与留痕：默认开 Firebase 统计（不含原文，但上报服务名、语言对、字数区间及取词所在应用和网站域名）与 Sentry 崩溃上报，可在「设置 → 通用 → 隐私」关闭；查询历史默认关闭，截图翻译仍会留最近 10 张诊断截图（2.30.0；之后源码改为 5 张），日志文件本身也可能写有选中过的原文，分享前先搜一遍。
- 仅限 macOS，划词、截图与快捷指令依赖系统权限，禁止复制的软件改用截图翻译。

## 第一次用

授辅助功能权限后，在系统「词典」App 勾法语词典，再进 Easydict「设置 → 服务」加 Apple Dictionary（可选加 Codex 或 Claude Code）。先在法语页面选一个单词的原形按 `Option + D` 看词典释义（没出来就重启 Easydict），再选一整句看译文。

## 和现有笔记怎么连

- [[REF-01-中法数学核心术语与符号对照词典]]：读法语数学 PDF 时，机翻常按日常义直译，易踩中第三节差异（如 `positif` 指非负、`croissante` 指非严格递增），也常翻不准第二节缩写（如 `v.a.r.`、`ssi`、`TAF`）；通读后术语须对照 `REF-01` 核准。

## 相关项目

- [[mots-b2 (Newsworld-niu)|mots-b2]]：搭配使用，即时查到的法语生词可收进 `mots-b2` 做 FSRS 复习与听写。
- [[obsidian-fr-learning-beta (JonHu1024)|obsidian-fr-learning-beta]]：搭配使用，查到的词句若想留在 Obsidian 刷填空卡，可交给该插件。
- [[goldendict-ng (xiaoyifang)|goldendict-ng]]：替代，跨平台桌面词典，适合挂多部大型离线词库并排查词与全文检索，不带划词机翻。
- [[CopyTranslator (CopyTranslator)|CopyTranslator]]：替代，跨平台剪贴板翻译，擅长合并外文 PDF 断行，在 Windows 或 Linux 用它。

## 资料入口

- [GitHub 仓库](https://github.com/tisfeng/Easydict)：源码、快捷键说明与更新日志
- [项目官网（easydict.app）](https://easydict.app/)：简介与安装包下载
- [使用指南](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/zh/GUIDE.md)与[服务总览](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/zh/SERVICES.md)：权限、快捷键与各服务使用条件

GPL-3.0 许可；最新正式发布为 `2.30.0`（2026-12-16），核对提交 `8675051`。

## 我的笔记
