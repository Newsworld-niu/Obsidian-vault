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
  - "Windows"
  - "系统优化"
  - "隐私设置"
  - "精简系统"
  - "注册表"
  - "去预装"
  - "磁盘清理"
aliases:
  - "optimizerDuck"
summary: "集中调 Windows 10/11 隐私、服务与预装应用的免费工具，免安装单文件。"
repo: "itsfatduck/optimizerDuck"
repo_id: "R_kgDOQMt7BQ"
url: "https://github.com/itsfatduck/optimizerDuck"
language: "C#"
stars: 14823
license: "NOASSERTION"
last_push: 2026-12-14
archived: false
starred: 2026-07-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# itsfatduck/optimizerDuck

## 用途与边界

懒得翻注册表关 Windows 遥测和清预装时，可以用免安装的 optimizerDuck 集中处理。它免费开源、无遥测，只支持 Windows 10/11，日常用 Mac 时用不上。每次打开会在后台连 GitHub 查新版，README 说的「完全离线」不准确。

程序必须以管理员运行，且未签名会弹 SmartScreen 警告。默认不自动改动，系统优化项有本地备份可尝试回滚。卸载预装应用和磁盘清理（含回收站、`Windows.old`）没有回滚，操作前须逐项看清。只认官方仓库和官网防仿冒。用前先建系统还原点，以管理员运行 `.exe`，勾选要改的优化项并应用，再重启。

## 资料入口

- [GitHub 仓库](https://github.com/itsfatduck/optimizerDuck)：源码、单文件发布包、隐私政策与免责声明
- [官方网站与文档](https://optimizerduck.app/docs/guides/getting-started)：入门指南、优化原理与故障排查

许可标识为 `NOASSERTION`，仓库 `LICENSE.txt` 与 README 声明采用 `GPL-3.0`。最近正式发布为 v2.30.0（2026-12-05）。

## 我的笔记
