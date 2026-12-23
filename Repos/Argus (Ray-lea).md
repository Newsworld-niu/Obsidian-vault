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
  - "任务管理器"
  - "进程管理"
  - "系统监控"
  - "Rust"
  - "GPUI"
  - "硬件监控"
  - "MCP"
aliases:
  - "Argus"
summary: "开源免费的 Windows 任务管理器，支持硬件监控、占用排查和 30 天历史回溯。"
repo: "Ray-lea/Argus"
repo_id: "R_kgDOVF-Ymw"
url: "https://github.com/Ray-lea/Argus"
language: "Rust"
stars: 31542
license: "AGPL-3.0"
last_push: 2026-12-22
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Ray-lea/Argus

## 用途与边界

在 Windows 上排查卡顿或文件被谁占着，Argus 比系统自带任务管理器更趁手。它是开源免费软件，可看进程、端口和硬件读数，并默认留存 30 天资源历史。只支持 Windows 10 22H2 及以上，macOS 在路线图里，Linux 官方不打算做。主力用 Mac 和 Linux 服务器的话，现在用不上。

标准权限就能看全机进程，不含遥测，但默认自动查更新并在失败时回退内置代理。看 CPU 温度要另装 PawnIO 驱动。替换系统任务管理器会写 IFEO 注册表，容易引来杀毒误报。要在 Windows 上试手，从发布页下免安装版运行就行。

## 资料入口

- [GitHub 仓库](https://github.com/Ray-lea/Argus)：源码、发布包、隐私政策与已知问题
- [官方网站](https://argustask.com/)：界面交互演示与下载页
- [在线文档](https://argustask.com/docs/)：安装、权限、硬件兼容与 MCP 接入说明

最近正式发布为 v0.9.2（2026-12-21），采用 `AGPL-3.0` 协议（README 写明 `AGPL-3.0-or-later`）。

## 我的笔记
