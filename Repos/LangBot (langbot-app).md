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
topics: []
keywords:
  - "聊天机器人"
  - "飞书"
  - "企业微信"
  - "Discord"
  - "Telegram"
  - "知识库"
  - "MCP"
  - "工作流"
  - "QQ"
aliases:
  - "LangBot"
summary: "把大模型与知识库接入多款聊天软件的机器人平台，支持云端、桌面与自托管。"
repo: "langbot-app/LangBot"
repo_id: "R_kgDOIkq04Q"
url: "https://github.com/langbot-app/LangBot"
language: "Python"
stars: 26567
license: "Apache-2.0"
last_push: 2026-12-21
archived: false
starred: 2026-12-12
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# langbot-app/LangBot

## 用途与边界

想把大模型或 Dify、n8n 工作流接进微信、飞书和 Telegram，这是现成机器人应用。它偏向群聊、客服和团队消息路由，个人学习用不上。

默认监听全部网卡，按 README 的 Docker 命令启动就会挂载 `docker.sock`，不要直接暴露到公网。运行遥测默认上报官方，虽不主动收正文但报错信息可能带出内容。在 `data/config.yaml` 设 `space.disable_telemetry: true` 并重启可关。自部署记录存本地，消息发往所配模型与聊天平台，作者也主推自家云服务。起步可试云端免费层，自部署跑脚本或 Docker 后打开 5300 端口配模型和平台凭证。

## 资料入口

- [GitHub 仓库](https://github.com/langbot-app/LangBot)：源码、Docker Compose 模板与插件脚本
- [项目官网与文档](https://langbot.app)：桌面测试版下载、云端版入口与各平台接入指南

最近正式发布为 v4.12.3（2026-12-15），采用 `Apache-2.0` 协议。

## 我的笔记
