---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "技能与插件"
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

填好自选股、模型密钥和通知渠道，它会在工作日定时抓行情与新闻，把决策报告推到飞书或邮箱。它也带本地网页端问股，但偏看盘简报，不适合做因子回测，结论也不能代替投资建议。

模型至少要配一个，Gemini 免费版可用但有速率限制，本地也支持 Ollama。免费行情源容易遇限流或接口变动，长期跑时 README 建议另配 Tushare 这类令牌源。另据仓库文档，美股和 A 股 ETF 等不提供资金流数据。想零服务器试用，Fork 后先到 Actions 页启用工作流。再去 Settings 的 Secrets 填好模型、自选股和通知渠道，手动运行一次。每次运行会把报告和日志传成构建产物，公开 Fork 别人也能下载，介意就改本地跑。

## 相关项目

- [[TradingAgents (TauricResearch)|TradingAgents]]：替代，同为大模型股票分析，想在终端交互深挖美股财报换那边，定时推简报用本工具。

## 资料入口

- [GitHub 仓库](https://github.com/ZhuLinsen/daily_stock_analysis)：源码、完整部署指南与市场支持边界文档
- [项目主页](https://dsa.zhulinsen.tech)：产品展示与文档入口

MIT 许可，最近正式发布为 v3.37.0（2026-12-20）。

## 我的笔记
