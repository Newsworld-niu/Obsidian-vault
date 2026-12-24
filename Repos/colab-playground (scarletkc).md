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
  - "Google Colab"
  - "GPU"
  - "费用限制"
  - "端口转发"
  - "Rust"
  - "GPUI"
  - "MCP"
  - "llama.cpp"
aliases:
  - "colab-playground"
summary: "管理 Google Colab 多账号、GPU 会话费用上限与端口转发的非官方桌面端。"
repo: "scarletkc/colab-playground"
repo_id: "R_kgDOVwJsOg"
url: "https://github.com/scarletkc/colab-playground"
language: "Rust"
stars: 731
license: "MIT"
last_push: 2026-12-15
archived: false
starred: 2026-11-23
is_starred: true
status:
trial: "unrecorded"
tweets:
  - "https://x.com/realchendahuang/status/2124809310199058652"
created: 2026-12-23
updated: 2026-12-23
---

# scarletkc/colab-playground

## 用途与边界

如果常租 Google Colab 的 GPU 算力，这款桌面端能帮你管多账号会话和账单。它套在官方 `colab` 命令行外层，支持挑卡、端口转发，也自带跑笔记本和部署模型插件。平时只用浏览器免费版，就暂时用不上。

关软件不停止 Colab 计费，花费上限也只在软件开着时检查，开会话时记得设自动停机。切账号会改整台机器的 `colab` 登录，软件默认每天查 GitHub 更新。安装包未签名，Windows 和 macOS 首次打开要手动放行。起步需备好 Google 账号，Windows 端要配 WSL。没有 `colab` 时向导可代装，但本机要先有 `python3` 或 `uv`。下载 Releases 包后按向导登录即可。

## 资料入口

- [GitHub 仓库](https://github.com/scarletkc/colab-playground)：源码、插件规范与各系统预编译包
- [使用与安装说明](https://github.com/scarletkc/colab-playground/blob/main/docs/USAGE.md)：系统依赖、首次启动放行与更新机制

README 没有给出单独官网。最近正式发布为 v0.8.0（2026-12-09），采用 `MIT` 协议。

## 我的笔记
