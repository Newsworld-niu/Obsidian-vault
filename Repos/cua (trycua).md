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

这是桌面智能体的开源基础套件，收了跨系统驱动 `Cua Driver`、容器与 macOS 虚拟机沙盒、多语言 SDK 和评测基准。不做桌面智能体开发或评测的话，平时用不上。

核心驱动与本地沙盒免费，但官方在 README 主推收费的 Cua Cloud 托管服务。通用安装脚本默认选装 `Cua Spaces` 并要求登录，远程中继经 `cua.ai`。`Cua Driver` 直接操控本机桌面和浏览器，模型费用与截图去向由所接助手决定。务必避开有已知漏洞的废弃包 `cuabot`。另注意 `Cua Spaces` 采用 `FSL-1.1-MIT`，可选视觉扩展含 `AGPL-3.0`。上手建议只装独立的 `Cua Driver`，授系统权限后接入 MCP 助手。

## 资料入口

- [GitHub 仓库](https://github.com/trycua/cua)：各组件源码、废弃包安全警告与分目录许可说明
- [官方文档](https://cua.ai/docs)：Cua Driver、本地沙盒、Lume 虚拟机与评测入门

最近组件发布为 `cua-spaces-v0.43.5`（2026-12-22）。核心 SDK、驱动与 Lume 采用 `MIT` 协议，部分组件另附许可。

## 我的笔记
