---
categories:
  - "[[Repos]]"
repo_groups:
  - "网络与远程访问"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "下载管理器"
  - "IDM 替代"
  - "BitTorrent"
  - "浏览器扩展"
  - "Rust"
  - "yt-dlp"
  - "aria2"
  - "macOS"
aliases:
  - "misterdownloadmanager"
summary: "纯 Rust 编写的跨平台开源下载器，支持多线程、BT、视频与无界面服务。"
repo: "anefzaoui/misterdownloadmanager"
repo_id: "R_kgDOVbNNlg"
url: "https://github.com/anefzaoui/misterdownloadmanager"
language: "Rust"
stars: 26396
license: "GPL-3.0"
last_push: 2026-12-22
archived: false
starred: 2026-11-13
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# anefzaoui/misterdownloadmanager

## 用途与边界

Mister Download Manager 是纯 Rust 写的开源下载器，界面和习惯对标收费的 IDM。它支持 macOS 11+、Windows、Linux、Android 和 Docker 无界面模式。想给 Mac 找多线程下载工具，或在 Linux 服务器上挂远程下载时，可以留作备选。

macOS 版未公证，作者在 README 写明还没在真机测过，首次打开要到隐私与安全手动放行。它默认连 GitHub 查更新，桌面版的远程和 aria2 接口默认关闭。Docker 无界面版默认开启远程页面，须用配对码配对，文档提醒勿把端口开到公网。Mac 装完 DMG 放行并配好浏览器扩展就能接管下载。

## 资料入口

- [GitHub 仓库](https://github.com/anefzaoui/misterdownloadmanager)：源码、各平台安装包与隐私说明
- [官网与帮助文档](https://misterdownloadmanager.com)：下载入口、macOS 安装与 Docker 部署教程

最近正式发布为 v0.6.1（2026-12-20），采用 `GPL-3.0` 协议。

## 我的笔记
