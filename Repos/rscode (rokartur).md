---
categories:
  - "[[Repos]]"
repo_groups:
  - "开发环境与基础设施"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "VS Code"
  - "代码编辑器"
  - "Rust"
  - "扩展兼容"
  - "GPUI"
  - "Open VSX"
  - "Bun"
aliases:
  - "rscode"
summary: "Rust 和 GPUI 重写的轻量 VS Code 替代品，沿用原有扩展和配置。"
repo: "rokartur/rscode"
repo_id: "R_kgDOV7a68w"
url: "https://github.com/rokartur/rscode"
language: "Rust"
stars: 14594
license: "Apache-2.0"
last_push: 2026-12-21
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# rokartur/rscode

## 用途与边界

嫌 VS Code 启动慢、占内存，可看看这个 Rust 和 GPUI（原生界面框架）重写的版本。它用 Bun 跑原有扩展并能导入配置，扩展默认从 Open VSX 安装而非微软商店。

作者主动砍掉了内置 AI、微软账号同步和遥测，也不做 SSH 与容器远程开发。目前仍有 23 个模块留有兼容缺口，Linux 下的 Webview 依赖 X11。macOS 和 Windows 安装版默认自动更新。起步可去官网或 Releases 下载，macOS 也能用 Homebrew 安装。

## 相关项目

- [[openidea (l0ng-ai)|openidea]]：替代，同为轻量开源编辑器，复用 VS Code 扩展用本工具，习惯 IDEA 键位换那边。

## 资料入口

- [GitHub 仓库](https://github.com/rokartur/rscode)：源码、兼容进度账本与各平台安装命令
- [官方网站](https://rscode.app)：预编译包与安装脚本入口（注意避开无关域名 `rscode.dev` 和 `rscode.org`）

最近正式发布为 v1.151.0.5（2026-12-21），采用 `Apache-2.0` 协议（沿用上游 VS Code 的 MIT 声明见 `NOTICE.txt`）。

## 我的笔记
