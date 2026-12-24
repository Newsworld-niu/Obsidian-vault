---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "智能体框架与应用"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[CLI]]"
keywords:
  - "Gemini"
  - "多智能体"
  - "量化研究"
  - "风控规则"
  - "Pine Script"
  - "Alpaca"
  - "ADK"
aliases:
  - "Gemini-TradingAgents"
summary: "串联四个 Gemini 4 模型与多套交易工具、附 Python 硬风控的研报编排器。"
repo: "51bodila/Gemini-TradingAgents"
repo_id: "R_kgDOV8NSSw"
url: "https://github.com/51bodila/Gemini-TradingAgents"
language: "Python"
stars: 453
license: "MIT"
last_push: 2026-11-26
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/0xjackkk/status/2126592075559059770"
  - "https://x.com/wilming/status/2126279310285922719"
created: 2026-12-25
updated: 2026-12-25
---

# 51bodila/Gemini-TradingAgents

## 用途与边界

这个命令行工具把四个 Gemini 4 模型串成一套研究审批流：Neon 写假设，Hydrogen 调 [[Vibe-Trading (HKUDS)|Vibe-Trading]] 做数据收集与滚动前推回测，Argon 跑多空与风控辩论，最后由 Carbon 经 `google/adk-python` 拍板，并由 Python 硬风控校核（单笔止损不超 1%、盈亏比至少 1.5、`KILL` 文件急停）。它只做研究和模拟单，不代替投资建议。

它本身不实现回测引擎，实际依赖命令行外部调用 [[TradingAgents (TauricResearch)|TradingAgents]] 与 Vibe-Trading；代码里也只写死了 Alpaca 模拟盘地址，没有实盘接口。Google 项目必须先开通计费才能用；更关键的是，Google 已于 2026 年 12 月 15 日停用 `gemini-4-argon`（新项目无法调用，老项目会转至 Carbon 计费），而仓库停在 11 月 26 日仍默认用 Argon，运行前须先在 `.env` 设 `GD_MODEL_ANALYST=gemini-4-carbon`（或 `gemini-4-neon`）。费用方面，作者 11 月 25 日估算默认流程约 1.50 到 2.50 美元，此后 Carbon 从 11 月 30 日起涨价一倍（每百万 Token 4/20 美元），实际开销会更高；选装 `ai-hedge-fund` 插件还需另买 20 美元的 Financial Datasets 额度。

目前打概率和回测基础用不上这套编排；如果想参考「模型提议 + 确定性风控规则一票否决」的写法，直接翻仓内 `rules.py` 和 `laws.py` 即可。想运行需 Python 3.11–3.13，跑 `sh install.sh` 后可先不填密钥直接用 `.venv/bin/gemini-tradingagents --dry-run AAPL` 试跑（脚本只安装进仓内 `.venv`，不加入 PATH），确认要调真实接口再在 `.env` 填 `GEMINI_API_KEY` 与替代模型。

## 资料入口

- [GitHub 仓库](https://github.com/51bodila/Gemini-TradingAgents)：编排源码、风控规则 `rules.py` 与 Pine Script 模板

MIT 许可。GitHub 上没有正式发布，核对提交 `63e28ef`。

## 原推文哪里不准

- 两条推文都称其接入 TimesFM 预判波动率且 365 天 BTC 实测比基准强 33%，并能每 4 小时自动跑；源码全仓不含 TimesFM 或定时任务代码。
- 推文说跑完一整套流程「不到 0.5 美元」；实际不到 0.50 美元仅限精简 `--fast` 模式，默认完整流程作者 11 月 25 日估算为 1.50–2.50 美元，11 月 30 日 Carbon 涨价一倍后实际更贵，且须开通付费计费。

## 我的笔记
