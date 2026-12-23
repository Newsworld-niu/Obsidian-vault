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

读外文 PDF 论文时复制段落常被多余换行打断，CopyTranslator 监听剪贴板、自动合并断行后把译文弹到置顶窗口，新版还加入了大模型翻译和文字识别（OCR）。如果平时在 macOS 上已经顺手用着 Easydict，这款跨平台 Electron 工具未必再装，更适合在 Windows 或 Linux 上频啃论文时备着。要注意 README 正文仍写着谷歌翻译直连，但最新版本已把默认引擎改为百度，用谷歌得在设置里配代理。此外 `package.json` 显示底层停在较老的 Electron，macOS 开拖拽复制须手动授予辅助功能与屏幕录制权限，新版也增加了匿名事件追踪。按手册装好后开启监听剪贴板即可试用。

## 资料入口

- [GitHub 仓库](https://github.com/CopyTranslator/CopyTranslator)：源码与各平台发布包
- [官网与用户手册](https://copytranslator.github.io/guide/)：安装指南、代理配置与常见问题

采用 `GPL-2.0` 许可，最近正式发布为 v12.1.0（2026-02-23）。

## 我的笔记
