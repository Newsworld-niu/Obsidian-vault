---
categories:
  - "[[Repos]]"
repo_groups:
  - "电脑操作自动化"
  - "模型运行与评估"
repo_type: library
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "computer use"
  - "桌面自动化"
  - "macOS 虚拟机"
  - "沙盒"
  - "MCP"
  - "评测基准"
aliases:
  - "cua"
summary: "面向桌面操作智能体的开源基础套件，包含跨系统驱动、虚拟机沙盒与评测基准。"
repo: "trycua/cua"
repo_id: "R_kgDONyaAvQ"
url: "https://github.com/trycua/cua"
language: "Rust"
stars: 36735
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-11-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# trycua/cua

## 用途与边界

这是桌面智能体的开源基础套件，包含跨系统驱动 `Cua Driver`、容器与 macOS 虚拟机沙盒及评测基准。不做桌面智能体开发或评测的话，平时用不上。

单独装 `Cua Driver` 免费，接入后助手能直接操控本机桌面和浏览器，默认不逐次确认。macOS 上要先授辅助功能和录屏权限。它也默认发遥测，设 `DO_NOT_TRACK=1` 或跑 `cua-driver telemetry disable` 可关。它的安装脚本会自动接入 Claude Code、Codex 和 Cursor，不想要就加 `--no-connect`。别用仓库的通用安装脚本，它默认装另一个要登录的组件。务必避开有漏洞的废弃包 `cuabot`，官方在 README 也主推收费的 Cua Cloud。模型费用与截图去向由所接助手决定。

## 相关项目

- [[CLI-Anything (HKUDS)|CLI-Anything]]：替代，本套件靠界面元素树加截图操控界面；目标软件能封装成命令行时换 CLI-Anything。

## 资料入口

- [GitHub 仓库](https://github.com/trycua/cua)：各组件源码、废弃包安全警告与分目录许可说明
- [官方文档](https://cua.ai/docs)：Cua Driver、本地沙盒、Lume 虚拟机与评测入门

最近组件发布为 `cua-spaces-v0.43.5`（2026-12-22）。核心 SDK、驱动与 Lume 采用 `MIT` 协议，部分组件另附许可。

## 我的笔记
