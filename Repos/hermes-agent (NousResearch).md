---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "个人助手"
  - "长期记忆"
  - "定时任务"
  - "Telegram"
  - "自动生成技能"
  - "Nous Research"
  - "MCP"
  - "多平台网关"
aliases:
  - "hermes-agent"
summary: "带长期记忆、定时任务和技能自演进的个人智能体，支持终端、桌面及聊天软件。"
repo: "NousResearch/hermes-agent"
repo_id: "R_kgDOPRF1Gw"
url: "https://github.com/NousResearch/hermes-agent"
language: "Python"
stars: 275281
license: "NOASSERTION"
last_push: 2026-12-22
archived: false
starred: 2026-10-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# NousResearch/hermes-agent

## 用途与边界

Nous Research 做的现成个人智能体，覆盖终端、桌面、手机和 Telegram 等聊天软件。相比纯编程助手，它主打跨会话记忆、定时任务和自动沉淀技能。

默认终端后端直接在本机跑命令和读写文件，安全文档明言只有换用容器或远程沙盒才算隔离。危险命令默认交辅助模型判断，低风险直接放行、拿不准才问你。要自己确认，须把 `approvals.mode` 设为 `manual`。对话发往所配模型与消息平台，官方同时推广付费订阅 Nous Portal，也能自带密钥。跑官方脚本装完后执行 `hermes setup` 配模型即可对话，接聊天软件另配网关。

## 相关项目

- [[openclaw (openclaw)|openclaw]]：替代，同为接聊天软件的个人智能体，能导入其配置；想用非营利基金会维护的选 OpenClaw。
- [[Hy-Memory (Tencent-Hunyuan)|Hy-Memory]]：搭配，带 Hermes 记忆插件，主要经 MemHub 接入，启用后会替换现有记忆来源。
- [[claude-trading-skills (tradermonty)|claude-trading-skills]]：搭配，那套金融技能库提供配套的 Hermes 研究配置包，做量化研究流程时可接入。

## 资料入口

- [GitHub 仓库](https://github.com/NousResearch/hermes-agent)：源码、安装脚本与安全说明
- [Hermes Agent 官网与文档](https://hermesagent.com/docs/)：客户端下载、模型接入与隔离配置

最近正式发布为 v1.0.8（2026-12-20）。GitHub 许可标识为 `NOASSERTION`，`LICENSE` 声明源码采用 `MIT`，二次分发不得复用官方 Google OAuth 凭据。

## 我的笔记
