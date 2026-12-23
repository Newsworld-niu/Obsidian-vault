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
  - "macOS"
  - "显示器"
  - "HiDPI"
  - "亮度"
  - "DDC"
  - "BetterDisplay 替代"
  - "虚拟显示器"
  - "命令行"
aliases:
  - "Crisp"
summary: "免费开源的 macOS 外接显示器控制工具，支持 HiDPI 缩放、DDC 亮度与虚拟屏。"
repo: "didriksg/Crisp"
repo_id: "R_kgDOTgSHyQ"
url: "https://github.com/didriksg/Crisp"
language: "Swift"
stars: 2785
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-09-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# didriksg/Crisp

## 用途与边界

给 Mac 外接显示器常碰到字发糊或调不了亮度，Crisp 把这些系统藏起来的开关收进了菜单栏。它开源免费、无付费版，支持 HiDPI 缩放、DDC 亮度音量、虚拟屏和 `crispctl` 命令行。只支持 macOS 14 及以上，接外接屏时很实用，平时单用内屏用处不大。

常规功能免密码也不删文件，已过 Apple 公证。但开平滑缩放要输管理员密码写系统显示覆写文件（可移除），接管亮度键需辅助功能权限。源码可见首次安装默认开启开机自启，启动时也会经 Sparkle 查更新。跑 `brew install --cask crisp` 装好打开就能调。

## 资料入口

- [GitHub 仓库](https://github.com/didriksg/Crisp)：源码、发布包、权限说明与 `crispctl` 命令用法
- [官方网站](https://crispmac.app/)：中文介绍页与 BetterDisplay、Lunar 功能对比

最近正式发布为 v1.8.2（2026-12-14），采用 `MIT` 协议。

## 我的笔记
