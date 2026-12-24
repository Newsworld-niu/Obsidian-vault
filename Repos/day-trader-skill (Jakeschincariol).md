---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "金融数据与量化"
repo_type: skill
areas: []
course: []
topics:
  - "[[Python]]"
keywords:
  - "日内交易"
  - "美股"
  - "Claude Code"
  - "Agent Skills"
  - "Alpaca"
  - "SEC EDGAR"
  - "Yahoo Finance"
  - "模拟交易"
aliases:
  - "day-trader-skill"
summary: "面向美股日内交易的 11 项 Claude 技能包，覆盖扫图、风控、重采样模拟与模拟盘下单票据。"
repo: "Jakeschincariol/day-trader-skill"
repo_id: "R_kgDOVRA2_g"
url: "https://github.com/Jakeschincariol/day-trader-skill"
language: "Python"
stars: 13191
license: "MIT"
last_push: 2026-10-20
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/fhwofjow51260/status/2127737786002477092"
created: 2026-12-25
updated: 2026-12-25
---

# Jakeschincariol/day-trader-skill

## 用途与边界

这是给 Claude Code 用的 11 项美股日内交易技能，附零依赖 Python 3.8+ 脚本，从扫盘、盯新闻、定止盈止损串到仓位检查和下单票据，默认只做模拟盘且不代替投资建议。它偏零售盘中技术形态交易，离系统化量化研究较远，现在学概率和算法不用急着装。

号称「时光机」的 `trader-timemachine` 不是多年度样本外回测。它只拉雅虎财经近 60 天 5 分钟 K 线做盘内时段重采样模拟 10,000 次，且未计手续费和滑点。脚本本身不连券商，真要跑模拟下单须另装 Alpaca 官方 MCP 并配免费纸盘密钥，还要通过本地确认和 Claude 权限弹窗两道关卡；查财报和新闻须先配 `SEC_USER_AGENT` 邮箱。

想体验可在 Claude Code 里依次运行 `/plugin marketplace add Jakeschincariol/day-trader-skill` 与 `/plugin install day-trader-skill@day-trader-skill`。

## 资料入口

- [GitHub 仓库](https://github.com/Jakeschincariol/day-trader-skill)：11 项技能说明、标准库 Python 脚本与离线测试样本

MIT 许可。GitHub 上没有正式发布（`plugin.json` 记为 2.0.0），核对提交 `3d0f4ef`。

## 原推文哪里不准

- 原推文只说「无需付费 API Key」，未提对接 Alpaca 模拟盘仍需注册账号配纸盘密钥和 MCP，SEC 工具也须填写个人邮箱。
- 推文未说明回测边界：`trader-timemachine` 仅基于近 60 天盘内 K 线重采样且不含成本，并非严格样本外回测。

## 我的笔记
