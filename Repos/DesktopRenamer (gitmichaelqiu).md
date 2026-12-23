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
  - "桌面空间"
  - "菜单栏"
  - "Mission Control"
  - "Swift"
  - "Raycast"
  - "SpaceAPI"
aliases:
  - "DesktopRenamer"
summary: "免关 SIP 的免费 macOS 桌面空间命名工具，支持断屏恢复顺序与脚本接口。"
repo: "gitmichaelqiu/DesktopRenamer"
repo_id: "R_kgDOPP6Y6Q"
url: "https://github.com/gitmichaelqiu/DesktopRenamer"
language: "Swift"
stars: 140
license: "MIT"
last_push: 2026-12-20
archived: false
starred: 2026-07-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# gitmichaelqiu/DesktopRenamer

## 用途与边界

DesktopRenamer 免费开源，能在 macOS 13 及以上的菜单栏里给桌面空间命名。它和 Renamer 用途相同，多了断屏恢复顺序、AppleScript 和本地 `SpaceAPI`。平时需要这几样功能时再考虑。

它免关 SIP，但作者无苹果开发者账号，发布包未经公证，首次须手动放行。源码显示核心功能同时要辅助功能和屏幕录制权限。它用 Sparkle 更新，是否自动检查可在设置里开关。可用 `brew install --cask gitmichaelqiu/tap/desktoprenamer` 安装。也可从 Releases 下包，首次须在隐私设置放行并授完两项权限。

## 相关项目

- [[Renamer (Newsworld-niu)|Renamer]]：替代，同为 macOS 桌面命名工具，那边只支持 Apple 芯片与 14+，无断屏恢复。

## 资料入口

- [GitHub 仓库](https://github.com/gitmichaelqiu/DesktopRenamer)：源码、安装包、免公证打开排障与 Raycast 扩展入口
- [SpaceAPI 文档](https://docs.desktoprenamer.mqiu.dev/)：结构化接口规范与变更日志

最近正式发布为 v1.17.4（2026-12-15），采用 `MIT` 协议。

## 我的笔记
