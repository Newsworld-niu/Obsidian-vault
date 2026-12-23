---
categories:
  - "[[Repos]]"
repo_groups:
  - "命令行与版本控制"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "PowerShell"
  - "fzf"
  - "模糊搜索"
  - "终端"
  - "PSReadline"
  - "Windows"
aliases:
  - "PSFzf"
summary: "把命令行模糊搜索器 fzf 接入 PowerShell 管道、补全与历史快捷键的模块。"
repo: "kelleyma49/PSFzf"
repo_id: "MDEwOlJlcG9zaXRvcnk3MjA0MTk0OA=="
url: "https://github.com/kelleyma49/PSFzf"
language: "PowerShell"
stars: 1204
license: "MIT"
last_push: 2026-09-20
archived: false
starred: 2026-05-06
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# kelleyma49/PSFzf

## 用途与边界

PSFzf 给 PowerShell 封装了模糊搜索器 `fzf`，接通了命令行快捷键、补全和对象管道。主力用 macOS 或 Linux 终端时基本用不上，改在 Windows 下写命令才值得配。

模块本身不含可执行程序，必须先装好 `fzf` 并加入环境变量，且部分辅助函数只支持 Windows。默认也不覆盖历史搜索键 `Ctrl+R`，需要手动调 `Set-PsFzfOption` 启用。按仓库说明从官方模块库或 Scoop 安装，再把配置写进启动脚本即可。

## 资料入口

- [GitHub 仓库](https://github.com/kelleyma49/PSFzf)：源码、快捷键配置与辅助函数文档
- [PowerShell Gallery](https://www.powershellgallery.com/packages/PSFzf)：模块发行页与安装版本

最近正式发布为 v2.7.12（2026-06-20），采用 `MIT` 协议。

## 我的笔记
