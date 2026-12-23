---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "A股"
  - "港股"
  - "美股"
  - "大模型分析"
  - "定时推送"
  - "飞书"
  - "GitHub Actions"
  - "自选股"
  - "决策仪表盘"
aliases:
  - "daily_stock_analysis"
summary: "定时拉取多市场行情与新闻并由大模型推送自选股决策简报的工具。"
repo: "ZhuLinsen/daily_stock_analysis"
repo_id: "R_kgDOQ3GISg"
url: "https://github.com/ZhuLinsen/daily_stock_analysis"
language: "Python"
stars: 78300
license: "MIT"
last_push: 2026-12-21
archived: false
starred: 2026-11-13
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# ZhuLinsen/daily_stock_analysis

## 用途与边界

填好自选股、大模型密钥和通知渠道，它会在工作日定时抓取行情、技术指标与新闻，生成评分和风险提示推到飞书、企业微信或邮箱，也带本地网页工作台支持多轮问股。想省事收一份跨 A 股、港股和美股的看盘简报可以试跑，但它偏个人跟踪辅助，不适合做严谨的因子回测，大模型结论更不能代替投资建议。主要坑在数据源：免费行情源易受限流和接口变动影响，而且仓库文档明确写到美股、日韩台澳股及 A 股 ETF 暂不支持资金流数据，稳定跑长期定时仍需自备付费模型和令牌型行情源。最轻的起步是 Fork 仓库，在 GitHub Actions 填好密钥后手动触发一次。

## 资料入口

- [GitHub 仓库](https://github.com/ZhuLinsen/daily_stock_analysis)：源码、完整部署指南与市场支持边界文档
- [项目主页](https://dsa.zhulinsen.tech)：产品展示与文档入口

MIT 许可，最近正式发布为 v3.37.0（2026-12-20）。

## 我的笔记
