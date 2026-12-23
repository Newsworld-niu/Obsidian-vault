---
categories:
  - "[[Repos]]"
repo_groups:
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "格式转换"
  - "PDF"
  - "Word"
  - "图片"
  - "音视频"
  - "离线"
  - "拖放"
  - "macOS"
  - "Linux"
  - "命令行"
aliases:
  - "Filee"
summary: "按住热键拖放即可离线转换 270 种格式的免费跨平台工具，另提供命令行接口。"
repo: "KnifeLemon/Filee"
repo_id: "R_kgDOUz1Obg"
url: "https://github.com/KnifeLemon/Filee"
language: "C#"
stars: 38325
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-10-22
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# KnifeLemon/Filee

## 用途与边界

按住热键把文件拖到光标圆环里，Filee 就能离线转出 270 种格式，涵盖文档、图片和音视频。它免费开源，支持 Windows、Linux 和 macOS 13+ 预览版，也提供命令行。在 Mac 批量转文档图片，或合并拆分 PDF 时都用得上。

文件只在本地转、无遥测，默认联网仅查更新。输出默认存原文件旁，开启替换原件也会先移进废纸篓。macOS 版仍在预览且未公证，首次被拦时到「隐私与安全性」点「仍要打开」。运行时另需辅助功能和访达自动化权限。音视频、LaTeX 等格式还需按需联网下载外部引擎。Mac 下压缩包解压后跑 `./install.sh`，按提示把 `filee` 目录加进 PATH。打开应用授完权，按住 `Option` 拖文件就能转。

## 相关项目

- [[pdfcraft (PDFCraftTool)|pdfcraft]]：替代，只临时合并拆分或 OCR PDF、不想装桌面端时，用那边浏览器本地跑更省事。

## 资料入口

- [GitHub 仓库](https://github.com/KnifeLemon/Filee)：源码、各平台安装包、隐私政策与引擎说明
- [官方网站](https://filee.sh)：交互演示与预设广场
- [命令行手册](https://filee.sh/cli/)：`filee` 子命令与监控目录参数

最近正式发布为 v2.7.0（2026-12-17），采用 `MIT` 协议（随包第三方组件沿用原许可）。

## 我的笔记
