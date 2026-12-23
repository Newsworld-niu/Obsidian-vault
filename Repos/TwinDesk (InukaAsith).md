---
categories:
  - "[[Repos]]"
repo_groups:
  - "网络与远程访问"
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "屏幕共享"
  - "键鼠共享"
  - "剪贴板同步"
  - "KDE Connect 替代"
  - "iPhone"
  - "Android"
  - "局域网"
  - "macOS"
  - "AirPlay"
aliases:
  - "TwinDesk"
summary: "免账号免云端的跨设备协同工具，在电脑和手机间共享键鼠、屏幕与文件。"
repo: "InukaAsith/TwinDesk"
repo_id: "R_kgDOVIgWig"
url: "https://github.com/InukaAsith/TwinDesk"
language: "JavaScript"
stars: 7453
license: "GPL-3.0"
last_push: 2026-12-21
archived: false
starred: 2026-10-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# InukaAsith/TwinDesk

## 用途与边界

手头同时用 Mac、另一台电脑和手机时，TwinDesk 能把它们拼成一套共用桌面。它支持 macOS 13+、Windows、Linux 桌面及手机和浏览器，纯命令行服务器用不上。

默认免账号、不走云端，但会连 GitHub 查更新（可在 General › Updates 关）。它监听 `0.0.0.0:47800` 建本地 TLS 连接。Mac 安装包未公证，需授录屏、辅助功能和输入监控权限。两台设备装好授权后同网核对配对码，Mac 推荐按 README 用 Homebrew 装。功能默认全关，配对后还要手动打开共享键鼠或剪贴板等开关。

## 相关项目

- [[tailremote (LewisOrton)|tailremote]]：替代，同网段多设备协同用本工具，出门想经 Tailscale 用浏览器连回桌面换那边。

## 资料入口

- [GitHub 仓库](https://github.com/InukaAsith/TwinDesk)：源码、多平台安装包与安全隐私文档
- [项目官网](https://twin-desk.vercel.app)：功能概览与各端下载入口

最近正式发布为 v3.3.5（2026-12-15），采用 `GPL-3.0` 协议。

## 我的笔记
