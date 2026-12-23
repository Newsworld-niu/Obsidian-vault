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
  - "Mission Control"
  - "菜单栏"
  - "Swift"
  - "Raycast"
aliases:
  - "Renamer"
summary: "你自己的 macOS 菜单栏工具，用于给桌面空间命名、在调度中心显示标签并按名搜索切换。"
repo: "Newsworld-niu/Renamer"
repo_id: "R_kgDOUpSaVA"
url: "https://github.com/Newsworld-niu/Renamer"
language: "Swift"
stars: 2
license:
last_push: 2026-09-26
archived: false
starred: 2026-09-26
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Newsworld-niu/Renamer

## 用途与边界

这是你自己的 macOS 桌面空间命名工具，用来在 Mission Control 缩略图上显示名称。它支持通过菜单栏或快捷键按名搜索并切换桌面，仓库里还附带一份 Raycast 扩展源码。目前只支持 Apple 芯片与 macOS 14+，README 写明只在 macOS 26.3 实测过。

桌面名称只存于本机 Renamer 目录的 `names.json`，不会自动上传。程序调用了 macOS 未公开的桌面接口，系统更新后可能需要重新适配。预览版未经 Apple 公证，首次需手动放行并授辅助功能权限。从 Releases 下 DMG 拖进应用程序就能用。要从源码构建，先装 Xcode 命令行工具。再依次运行 `app/setup-signing.sh` 和 `app/build.sh`。

## 相关项目

- [[DesktopRenamer (gitmichaelqiu)|DesktopRenamer]]：替代，同为 macOS 桌面命名工具，那边支持系统 13+，多了断屏恢复和 SpaceAPI。

## 资料入口

- [GitHub 仓库](https://github.com/Newsworld-niu/Renamer)：Swift 源码、构建脚本、预览版说明与 Raycast 扩展目录

README 没有给出独立官网。README 写的当前公开版本是 0.1.1 预览版，GitHub 上没有正式发布；仓库根目录未看到项目级许可声明，仅 `raycast/` 子目录附带 `MIT` 协议。

## 我的笔记
