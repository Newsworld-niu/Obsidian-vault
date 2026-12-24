---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "自托管与数据归档"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "行情看板"
  - "自选股"
  - "TradingView"
  - "Next.js"
  - "Finnhub"
  - "MongoDB"
  - "Polymarket"
aliases:
  - "OpenStock"
summary: "整合九大市场行情、TradingView 图表、价位提醒与每周 AI 摘要的开源看盘网站。"
repo: "Open-Dev-Society/OpenStock"
repo_id: "R_kgDOP4jlrg"
url: "https://github.com/Open-Dev-Society/OpenStock"
language: "TypeScript"
stars: 22663
license: "AGPL-3.0"
last_push: 2026-12-20
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/bkdgiffug/status/2125474564851351899"
  - "https://x.com/fhwofjow51260/status/2100569731522781650"
created: 2026-12-25
updated: 2026-12-25
---

# Open-Dev-Society/OpenStock

## 用途与边界

OpenStock 是用 Next.js 和 MongoDB 搭的开源行情看板，覆盖美股、加密、外汇等九个市场，提供 TradingView K 线画图、自选股分组和每周一 AI 新闻摘要，并支持在自部署实时模式下配置均线价位提醒。它纯属看盘和资讯工具，没有回测、因子分析或下单功能，也不构成投资建议。

免费官方托管站靠首页和侧栏的代理服务商赞助维持，查看完整公司页须先注册账号，且**不提供价位提醒**。若自己部署，至少要准备 MongoDB、会话密钥和免费 Finnhub 密钥；默认 `cached` 模式每小时刷新行情且无价位提醒，只有设 `NEXT_PUBLIC_OPENSTOCK_DATA_MODE=realtime` 并重新构建（同时补齐 Inngest 与发信密钥）才有价位提醒；要看社区情绪、新闻评分和 AI 摘要，还须分别另配 Adanos、AlphAI 与 Gemini（或 MiniMax、Siray）密钥。

做量化研究直接用代码拉数据更省事，平时想顺手看自选股时直接用托管网页即可，不必为它维护一整套数据库和外部密钥。

## 资料入口

- [GitHub 仓库](https://github.com/Open-Dev-Society/OpenStock)：源码、Docker Compose 部署模板与环境变量清单
- [官方托管站](https://openstock.opendevsociety.org)：免自建直接使用的网页版

AGPL-3.0 许可。最新正式发布 v2026.12.20（2026-12-20），核对提交 `56e5f31`。

## 原推文哪里不准

- 两条推文都称 Gemini 每天按持仓方向发一份 AI 新闻摘要；实查源码定时任务为每周一（UTC 9:00）发送。

## 我的笔记
