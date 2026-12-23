---
categories:
  - "[[Repos]]"
repo_groups:
  - "模型运行与评估"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "本地大模型"
  - "推理引擎"
  - "显卡"
  - "量化模型"
  - "Windows"
  - "Mac"
  - "OpenAI 兼容接口"
aliases:
  - "Strata"
summary: "支持多品牌显卡与 Apple 芯片的跨平台本地大模型推理引擎，提供兼容接口与桌面端。"
repo: "Niko1221/Strata"
repo_id: "R_kgDOUpvcvQ"
url: "https://github.com/Niko1221/Strata"
language: "C++"
stars: 67485
license: "MIT"
last_push: 2026-12-21
archived: false
starred: 2026-10-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Niko1221/Strata

## 用途与边界

Strata 是免费开源的本地大模型推理引擎，支持 NVIDIA、AMD、Intel Arc 显卡及 Apple 芯片。它也能通过兼容接口接入 Claude Code 和 Codex。想离线跑开源模型时值得关注，但推荐模型包动辄 10 GB 以上，对内存和磁盘要求高。

纯本地推理免账号免密钥、无遥测，下完模型可断网，服务默认只监听 `127.0.0.1`。桌面端不控其他软件，但自带编程智能体：默认手动模式读文件不询问，改文件和跑命令需确认且不限当前目录。若另填外部模型密钥，本地以明文保存，项目也未经外部安全审计。首次运行须联网下引擎和模型，可去 Releases 下包或装终端工具跑 `strata launch`。

## 资料入口

- [GitHub 仓库](https://github.com/Niko1221/Strata)：安装包、硬件兼容指南、模型清单与隐私安全文档

README 没有给出独立官网或文档站。最近正式发布为 v0.2.37（2026-12-21），采用 `MIT` 协议。

## 我的笔记
