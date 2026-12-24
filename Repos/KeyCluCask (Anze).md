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
  - "快捷键"
  - "Homebrew"
  - "CheatSheet"
  - "效率工具"
aliases:
  - "KeyCluCask"
summary: "在 macOS 上连按两次并按住 ⌘ 弹出当前软件快捷键清单的工具，仓库仅分发二进制包。"
repo: "Anze/KeyCluCask"
repo_id: "R_kgDOJ9Z51g"
url: "https://github.com/Anze/KeyCluCask"
language:
stars: 2708
license: "BSD-3-Clause-Clear"
last_push: 2026-09-08
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/GithubProjects/status/2084919845997740036"
created: 2026-12-25
updated: 2026-12-25
---

# Anze/KeyCluCask

## 用途与边界

KeyClu 是 macOS（Big Sur 及以上，支持 Apple Silicon 与 Intel）的快捷键速查浮窗：默认连按两次并按住 `⌘` 即可列出当前焦点应用的菜单快捷键、系统手势与 `skhd` 热键，也支持收藏快捷键和导出 Markdown 列表。刚换新软件（如 Obsidian、编辑器或终端）记不住键位时很顺手；不过当前应用自己的快捷键是从菜单栏读的，没进菜单的键位多半列不出来。

用前须了解两点：一是这个 GitHub 仓库**不含应用源码**，只存放说明文档、隐私声明与预编译 `.dmg` 发布包，虽然标了 BSD-3-Clause-Clear 协议，实际无法审计程序源码；二是软件必须开启 macOS 辅助功能权限（Accessibility API）才能读取其他应用的菜单项，隐私声明称使用统计只留在本地数据库不外传。

接受闭源分发与辅助功能权限后，在 Mac 终端运行 `brew install --cask keyclu` 或从 Releases 下载 `.dmg` 安装，再去系统隐私设置授予辅助功能权限即可。

## 资料入口

- [GitHub 仓库](https://github.com/Anze/KeyCluCask)：中文说明 `readme.zh-CN.md`、`PRIVACY.md` 与 `.dmg` 发布页
- [作者应用页](https://sergii.tatarenkov.name/apps/keyclu/)：官方介绍与版本说明

声明采用 BSD-3-Clause-Clear 协议（仅分发预编译包，未公开应用源码）。最新正式发布 v0.33（2026-08-31），核对提交 `9c12a46`。

## 我的笔记
