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
  - "复制翻译"
  - "论文阅读"
  - "大模型翻译"
  - "桌面应用"
  - "PDF 断行优化"
  - "Electron"
aliases:
  - "CopyTranslator"
summary: "监听剪贴板、自动整理 PDF 断行并调用多引擎与大模型翻译的桌面工具。"
repo: "CopyTranslator/CopyTranslator"
repo_id: "MDEwOlJlcG9zaXRvcnkxMzQwMzA4NTc="
url: "https://github.com/CopyTranslator/CopyTranslator"
language: "TypeScript"
stars: 18174
license: "GPL-2.0"
last_push: 2026-02-23
archived: false
starred: 2026-07-15
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# CopyTranslator/CopyTranslator

## 用途与边界

读外文 PDF 论文复制段落常被换行打断，CopyTranslator 会自动合并断行并弹出置顶译文。新版还加入了大模型翻译和文字识别（OCR）。macOS 上已有 Easydict 的话未必再装，更适合在 Windows 或 Linux 读论文。

最大风险是它默认就开着剪贴板监听，复制的任何文字都会自动发给翻译引擎（默认百度）。复制密码或私密内容前要先关监听。平时可以关掉监听，在设置里打开双击 Ctrl+C，用它来触发。另外 README 仍写着谷歌直连，但新版默认已改百度、用谷歌得配代理，且加了匿名事件追踪。按手册装好后，先在设置里确认监听方式和引擎再试用。

## 相关项目

- [[Easydict (tisfeng)|Easydict]]：替代，仅支持 macOS，带划词、截图 OCR 与词典；Mac 优先用它，跨平台看本工具。

## 资料入口

- [GitHub 仓库](https://github.com/CopyTranslator/CopyTranslator)：源码与各平台发布包
- [官网与用户手册](https://copytranslator.github.io/guide/)：安装指南、代理配置与常见问题

采用 `GPL-2.0` 许可，最近正式发布为 v12.1.0（2026-02-23）。

## 我的笔记
