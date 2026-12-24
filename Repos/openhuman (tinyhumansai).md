---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
  - "开发环境与基础设施"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "Rust"
  - "智能体框架"
  - "桌面应用"
  - "Token 压缩"
  - "OpenHuman"
aliases:
  - "openhuman"
summary: "Rust 内核的轻量多智能体运行底座与桌面应用，主打低内存占用与上下文压缩。"
repo: "tinyhumansai/openhuman"
repo_id: "R_kgDORTXxrg"
url: "https://github.com/tinyhumansai/openhuman"
language: "Rust"
stars: 43309
license: "GPL-3.0"
last_push: 2026-12-15
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/bkdgiffug/status/2126200347400036376"
created: 2026-12-25
updated: 2026-12-25
---

# tinyhumansai/openhuman

## 用途与边界

OpenHuman 是用 Rust 写的智能体运行底座，既提供 macOS、Windows 和 Linux 桌面应用，也提供可嵌入的 Rust 库，作者自测主打低内存和上下文压缩（标称 10 美元服务器可跑数百个轻量代理）。日常已经用 Claude Code 和 Codex 写作业与代码时，没必要再换一套通用助手壳。

项目 README 明确标注尚处早期测试阶段（early beta），接口和体验都还粗糙。源码里桌面端接入了云端模型与 OAuth 服务，并内置 Sentry、OpenPanel 与 GA4 统计模块（代码注释标明须经用户同意开启）；此外仓库采用 GPL-3.0 协议，闭源二次开发须留意传染性。

以后想研究 Rust 写低开销代理框架，或在服务器批量托管轻量代理时，再从 Releases 下载对应安装包并接入自己的模型密钥试跑。

## 资料入口

- [GitHub 仓库](https://github.com/tinyhumansai/openhuman)：Rust 源码、桌面端工程与安装脚本说明
- [官方文档](https://tinyhumans.gitbook.io/openhuman/)：快速上手、Token 压缩与性能说明

GPL-3.0 许可。最新正式发布 v0.64.15（2026-10-09），核对提交 `737e798`。

## 原推文哪里不准

- 原推文把它写成「能完全本地部署的私有 AI 助手」，未提及仓库仍处 early beta，且实际推理仍需自配云端或本地模型接口，桌面端亦含云端授权与可选分析统计模块。

## 我的笔记
