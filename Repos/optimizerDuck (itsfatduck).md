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

懒得翻注册表关 Windows 遥测和清预装时，可以把这项活交给免安装的 optimizerDuck。它免费开源、纯离线无遥测，只支持 Windows 10/11 的 x64 和 ARM64。日常主力用 Mac 和 Linux 服务器时用不上，折腾 Windows 机器时再翻出来。

程序必须用管理员权限运行，且未做代码签名，首次打开会弹 SmartScreen 警告。它默认不自动生效，优化项带本地回滚备份，但源码标明内置磁盘清理不可逆，删完无法恢复。只认官方仓库和官网防仿冒，用前先建系统还原点，以管理员跑 `.exe` 勾选应用后重启。

## 资料入口

- [GitHub 仓库](https://github.com/itsfatduck/optimizerDuck)：源码、单文件发布包、隐私政策与免责声明
- [官方网站与文档](https://optimizerduck.app/docs/guides/getting-started)：入门指南、优化原理与故障排查

许可标识为 `NOASSERTION`，仓库 `LICENSE.txt` 与 README 声明采用 `GPL-3.0`。最近正式发布为 v2.30.0（2026-12-05）。

## 我的笔记
