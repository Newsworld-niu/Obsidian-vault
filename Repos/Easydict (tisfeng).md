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

免费开源的 macOS 菜单栏查词翻译工具，支持输入、划词与截图 OCR，将词典释义、机翻和 AI 解释并排显示。在 Mac 上读法语文章或数学 PDF 时直接用得上；它只管即时查词，不做背词计划或间隔复习（可选的 AnkiConnect 与 `words.jsonl` 词本默认关闭）。

先搭好法语查词组合，再核对文本外发和隐私开关；小众付费接口、PopClip 脚本和本地 HTTP 服务可先跳过。

## 功能与平台

仅支持 macOS 13.0 及以上（11/12 可用旧版 2.7.2）。macOS 15+ 支持 Apple 离线翻译；13/14 用 Apple 翻译须另装快捷指令 `Easydict-Translate-V1.2.0`。

查法语时，第一、二语言设简体中文和英语，法语会自动译成简体中文。查词可在系统「词典」App 勾法语词典交给 Apple Dictionary，或直接导入离线 `.mdx`/`.mdd` MDict；默认开启的有道词典也支持法中双向词条与朗读。长句可用 DeepL、Apple 离线翻译，或复用终端已登录的 Codex、Claude Code（免买 API Key）。读扫描版 PDF 按 `Option + S` 截图翻译，默认走本地 Apple Vision OCR（支持法语）；含数学公式时，将 OCR 切到 Codex 或 OpenAI 图片模型可保留 LaTeX。

服务按凭据分四档：Apple Dictionary、MDict、Apple 翻译、本机 Ollama 及联网的有道、DeepL（默认匿名网页接口）、Google、Bing 无需密钥；内置 AI（源码默认调智谱 GLM 免费模型）及润色/总结/解释、小牛、彩云用项目内置密钥，上游限流时可能失效；Claude Code、Codex、GitHub Copilot、Antigravity 复用 CLI 登录态；OpenAI、Claude、DeepSeek 等大模型与国内云翻译须自备 API Key。

## 安装

终端运行 `brew install --cask easydict`，或到 Releases 下载。启动后在「系统设置 → 隐私与安全性」按需开辅助功能（划词）和屏幕录制（截图 OCR），再到「设置 → 服务」增删来源；接 Codex 或 Claude Code 前先在终端登录，再点「验证」。

## 替代品

收藏里的 `goldendict-ng` 跨平台且擅长超 4 GB 离线词库全文检索，但无 AI 解释、CLI 复用和截图翻译。`CopyTranslator` 跨平台监听剪贴板、擅长去 PDF 多余换行，但非原生菜单栏词典。README 另提同类软件 Bob，Easydict 胜在免费开源且原生支持 MDict 与 CLI。

## 局限

- 查敏感文本前先停用不用的在线服务。新装默认启有道、DeepL 和内置 AI（智谱 GLM），Apple Dictionary 与 MDict 需手动添加，每次查询会把原文同时发给已启用的在线服务；若开启 Google 或百度语种检测优化，法语这类非中英首选文本翻译前还会先发往这两家识别语种。
- 分享日志前先查隐私设置。默认开 Firebase 统计（仅传服务名、语言对和字数区间，不含原文）与 Sentry 崩溃上报，可在设置关闭；查询历史默认关闭，但截图翻译仍会在日志目录留最近 10 张诊断截图。MDict 只记原路径，移动或改名词典会失效。
- 仅限 macOS，划词、截图与快捷指令依赖系统权限，重装或换签名后可能须重新授权；禁止复制的软件改用截图翻译。

## 第一次用

授辅助功能权限后，在系统「词典」App 勾法语词典，再进 Easydict「设置 → 服务」加 Apple Dictionary（可选加 Codex 或 Claude Code），在法语页面选一句按 `Option + D` 对照释义与译文。

## 和现有笔记怎么连

- [[REF-01-中法数学核心术语与符号对照词典]]：读法语数学 PDF 时，通用词典与机翻常按日常义直译，易踩中第三节中法差异（如 `positif` 指非负、`croissante` 指非严格递增），也常翻不准第二节缩写（如 `v.a.r.`、`ssi`、`TAF`）；通读后数学术语仍须对照 `REF-01` 核准。

## 相关项目

- [[mots-b2 (Newsworld-niu)|mots-b2]]：搭配使用，Easydict 管阅读法语材料时即时查词翻译，生词收进 `mots-b2` 做 FSRS 复习和听写。
- [[obsidian-fr-learning-beta (JonHu1024)|obsidian-fr-learning-beta]]：搭配使用，查到的词句若想留在 Obsidian 内刷法语填空卡，可交给该插件复习。

## 资料入口

- [GitHub 仓库](https://github.com/tisfeng/Easydict)：源码、快捷键说明与更新日志
- [项目官网（easydict.app）](https://easydict.app/)：简介与安装包下载
- [使用指南](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/zh/GUIDE.md)与[服务总览](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/zh/SERVICES.md)：权限、快捷键与各服务使用条件

GPL-3.0 许可；最新正式发布为 `2.30.0`（2026-12-16），核对提交 `8675051`。

## 我的笔记
