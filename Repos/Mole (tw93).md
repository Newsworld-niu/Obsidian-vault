---
categories:
  - "[[Repos]]"
repo_groups:
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics:
  - "[[CLI]]"
keywords:
  - "macOS"
  - "磁盘清理"
  - "卸载软件"
  - "系统监控"
  - "命令行"
  - "Linux"
  - "Windows"
  - "缓存清理"
aliases:
  - "Mole"
summary: "清理缓存、彻底卸载软件、分析磁盘与看状态的一体化命令行工具，主打 macOS。"
repo: "tw93/Mole"
repo_id: "R_kgDOP1JGWw"
url: "https://github.com/tw93/Mole"
language: "Shell"
stars: 78767
license: "GPL-3.0"
last_push: 2026-12-22
archived: false
starred: 2026-07-28
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# tw93/Mole

## 用途与边界

Mac 空间告急、想清构建缓存或卸掉软件残留时，一条 `mo` 命令就能处理。它主打 macOS 12 及以上，仓库另设分支提供 Windows 和 Linux 命令行版。

本仓库命令行免费开源，但官网的 Mole for Mac 是作者另出的闭源桌面产品。卸载与磁盘分析删文件默认进废纸篓，而 `clean`、`purge` 和 `installer` 永久删除。`mo clean` 会默认清空废纸篓，且开跑前不列清单逐项确认，只问要不要清系统缓存。动手前务必先跑 `mo clean --dry-run` 预览。想留废纸篓，先跑 `mo clean --whitelist`，勾上 Trash 按回车保存。不要套 `sudo` 运行，它按需提权，下载也要避开仿冒站。Mac 跑 `brew install mole` 就能装好开始用。

## 相关项目

- [[bleachbit (bleachbit)|bleachbit]]：替代，同为开源清理工具，本工具主打 macOS，清理 Windows 或 Linux 换那边。

## 资料入口

- [GitHub 仓库](https://github.com/tw93/Mole)：CLI 源码、安全边界说明、Windows/Linux 分支及各子命令文档
- [项目官网](https://mole.fit)：独立闭源桌面端介绍与下载页

最近正式发布为 V1.77.0（2026-12-12），采用 `GPL-3.0` 协议。

## 我的笔记
