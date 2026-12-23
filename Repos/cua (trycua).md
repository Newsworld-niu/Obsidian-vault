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

`Cua Driver` 会直接控制本机桌面软件和浏览器，怕误操作可改跑本地容器或虚拟机。核心驱动不自带模型，密钥与截图去向取决于你接的助手。走官方安装脚本登录、远程中继或 Cua Cloud，流量会经过 `cua.ai`。务必避开已废弃的 `cuabot`，官方注明它有未修复漏洞。此外 `Cua Spaces` 采用 `FSL-1.1-MIT`，可选视觉扩展含 `AGPL-3.0`。上手建议只按文档装独立的 `Cua Driver`。

## 资料入口

- [GitHub 仓库](https://github.com/trycua/cua)：各组件源码、废弃包安全警告与分目录许可说明
- [官方文档](https://cua.ai/docs)：Cua Driver、本地沙盒、Lume 虚拟机与评测入门

最近组件发布为 `cua-spaces-v0.43.5`（2026-12-22）。核心 SDK、驱动与 Lume 采用 `MIT` 协议，部分组件另附许可。

## 我的笔记
