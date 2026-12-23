---
categories:
  - "[[Repos]]"
repo_groups:
  - "游戏与媒体"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "模拟器前端"
  - "libretro"
  - "复古游戏"
  - "跨平台"
  - "着色器"
  - "手柄界面"
aliases:
  - "RetroArch"
summary: "libretro 接口的开源跨平台参考前端，用来统一加载各类模拟器与游戏引擎核心。"
repo: "libretro/RetroArch"
repo_id: "MDEwOlJlcG9zaXRvcnk2ODkzNDQ="
url: "https://github.com/libretro/RetroArch"
language: "C"
stars: 14894
license: "GPL-3.0"
last_push: 2026-12-22
archived: false
starred: 2026-09-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# libretro/RetroArch

## 用途与边界

想用一套界面管理多机种复古游戏核心，RetroArch 是长期活跃的 libretro 官方参考前端。它统一负责音视频、手柄映射与着色器，覆盖 Windows、Linux、macOS、移动端和多款主机。源码已含 Apple Silicon 和 Metal 支持，但 README 列表仍停在 x86-64。

它只是开源前端外壳，不含游戏内容，也不自带全部核心，运行自备内容需遵守版权法规。界面偏向手柄与触屏交互。上手可从官网或官方 Steam 页安装客户端。打开后在 `Online Updater` 的 `Core Downloader` 里下载核心，再从 `Load Content` 打开自备内容。用系统包管理器装的版本可能看不到 `Core Downloader`，Steam 版的核心以 DLC 形式提供。

## 相关项目

- [[BetterJoy (Davidobot)|BetterJoy]]：搭配，在 Windows 玩本前端并想接 Switch 手柄时，配它做 XInput 映射。

## 资料入口

- [GitHub 仓库](https://github.com/libretro/RetroArch)：前端源码、默认配置与构建说明
- [官方网站](https://www.retroarch.com/)：各平台官方安装包入口
- [官方文档中心](https://docs.libretro.com/)：安装编译、核心加载与配置指南

最近正式发布为 v1.22.2（2025-11-20），采用 `GPL-3.0` 协议。

## 我的笔记
