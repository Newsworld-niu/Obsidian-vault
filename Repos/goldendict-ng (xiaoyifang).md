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
  - "词典"
  - "GoldenDict"
  - "MDict"
  - "离线查词"
  - "Anki"
  - "Qt"
  - "StarDict"
  - "词形还原"
aliases:
  - "goldendict-ng"
summary: "支持 MDict、StarDict 等多格式本地词库与全文检索的跨平台桌面词典软件。"
repo: "xiaoyifang/goldendict-ng"
repo_id: "MDEwOlJlcG9zaXRvcnkzNzk0NTAyNTM="
url: "https://github.com/xiaoyifang/goldendict-ng"
language: "C++"
stars: 3267
license: "NOASSERTION"
last_push: 2026-12-22
archived: false
starred: 2026-10-11
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# xiaoyifang/goldendict-ng

## 用途与边界

这款跨平台桌面词典从原版 GoldenDict 分支出来继续维护。底层改用新版 Qt 和 WebEngine，支持 MDict、StarDict、DSL 和 Zim 等本地词库。它还支持 Xapian 全文检索、Anki 联动，挂上 Hunspell 词形库也能按词形变化反查词元。学法语或精读英文文献、想并排对照多部权威离线词典时很趁手。

软件只做查词壳子，不自带任何离线词典，词库和词形库都得自己准备。安装文档写明，官方预编译的 macOS 安装包要求 macOS 14.4 及以上。按文档站装好后，在设置里添加本地词典目录就能开查。

## 相关项目

- [[Easydict (tisfeng)|Easydict]]：替代，仅支持 macOS，主打划词、截图 OCR 与机翻；跨平台挂大离线词库用本工具。
- [[mots-b2 (Newsworld-niu)|mots-b2]]：搭配，本工具只管离线查词，查到的法语生词若要做 FSRS 间隔复习和听写练习可交给它。

## 资料入口

- [GitHub 仓库](https://github.com/xiaoyifang/goldendict-ng)：源码、发布包与问题追踪
- [官方文档站](https://xiaoyifang.github.io/goldendict-ng/)：安装指南、词典格式与 Anki 集成说明

许可标识为 `NOASSERTION`，仓库 `LICENSE.txt` 与 README 声明采用 `GNU GPLv3+`。最近正式发布为 v26.11.2（2026-12-09）。

## 我的笔记
