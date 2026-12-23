---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
  - "自托管与数据归档"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "个人助手"
  - "聊天软件接入"
  - "本机运行"
  - "Telegram"
  - "WhatsApp"
  - "插件"
  - "Gateway"
  - "本地优先"
aliases:
  - "openclaw"
summary: "在自有设备上常驻运行的开源个人智能体网关，可从二十多款聊天软件和客户端调用。"
repo: "openclaw/openclaw"
repo_id: "R_kgDOQb6kRw"
url: "https://github.com/openclaw/openclaw"
language: "TypeScript"
stars: 396588
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-03-10
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# openclaw/openclaw

## 用途与边界

由非营利基金会维护的个人智能体应用，通过常驻本地网关把本机能力接进二十多款聊天软件。它无付费版或代币，部分代码改自 Pi 且可换接各类模型，适合想从聊天软件操控本机助手的人。

命令默认直接在本机执行，而且不逐条询问，配套客户端还能调用相机和屏幕。上手先把 `tools.exec.mode` 改成 `ask` 或 `auto`，接多人或公网前另配沙盒。对话发往所配模型与聊天平台。每日更新检查默认开启，会向基金会报送版本、平台和大致位置。`DO_NOT_TRACK=1` 关不掉，须设 `update.checkOnStart: false`。上手跑官网安装脚本，会自动进引导向导配模型。

## 相关项目

- [[pi (earendil-works)|pi]]：直接来源，本仓部分底层代码改自 Pi，只想用极简编程终端或自写扩展时直接看上游。
- [[openclaw101 (mengjian-github)|openclaw101]]：搭配，社区维护的中文导航与 7 天上手教程站，查部署与聊天平台接入案例时翻它。
- [[hermes-agent (NousResearch)|hermes-agent]]：替代，同为接聊天软件的个人智能体，那边主打跨会话记忆与沉淀技能，支持导入本工具配置。

## 资料入口

- [GitHub 仓库](https://github.com/openclaw/openclaw)：网关源码、安全策略与各平台客户端
- [OpenClaw 官网](https://openclaw.ai)与[官方文档](https://docs.openclaw.ai)：安装脚本、沙盒配置与遥测关闭说明

最近正式发布为 v2026.12.17（2026-12-21），采用 `MIT` 协议。

## 我的笔记
