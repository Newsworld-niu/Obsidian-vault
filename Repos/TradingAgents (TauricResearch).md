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
  - "[[CLI]]"
keywords:
  - "投资研究"
  - "多智能体"
  - "股票分析"
  - "命令行"
  - "财报"
  - "TradingAgents"
  - "TypeScript"
  - "Tauric"
  - "Yahoo Finance"
  - "Polymarket"
  - "组合优化"
aliases:
  - "TradingAgents"
summary: "在终端里调多智能体查金融数据、做风险与估值计算并输出带出处研报的命令行研究助手。"
repo: "TauricResearch/TradingAgents"
repo_id: "R_kgDONjF_4A"
url: "https://github.com/TauricResearch/TradingAgents"
language: "TypeScript"
stars: 127004
license: "Apache-2.0"
last_push: 2026-12-15
archived: false
starred: 2026-10-26
is_starred: true
status:
trial: "unrecorded"
tweets:
  - "https://x.com/foodloss_otoko/status/2128544487215714768"
created: 2026-12-23
updated: 2026-12-23
---

# TauricResearch/TradingAgents

## 用途与边界

TradingAgents 是终端里的金融研究助手。输入问题后，主智能体拉取行情和财报，调用本地统计工具，输出带出处编号的报告，也能导出 PDF 或 Markdown。它只做信息搜集与描述性分析，没有回测引擎，也不下单，输出不能代替专业投资建议。

它和原论文已经分家。2024 年论文写的是模拟交易公司，靠分析师、多空辩论、交易员和风控出每日买卖信号并回测。现在的 v1.0.3 用 TypeScript 重写成研报终端，不再包含论文里的辩论和回测代码。想写 Python 策略或跑回测可先跳过，想快速读美股财报或算组合风险再试。

## 功能与平台

预编译程序只支持 Linux（需 glibc，不支持 Alpine 这类 musl）和 macOS，没有 Windows 版，不需要本机显卡。模型可接 Tauric AI、主流云端接口、ChatGPT 订阅或 Ollama、vLLM 等本地服务；按 Shift+Tab 可切计划模式，先审步骤再执行。

它的统计和组合优化由本地代码算，不靠模型心算；样本太短时会拒绝计算，比如算贝塔系数至少要 60 个日收益。

它还带跨会话记忆：记下上市证券评级后，等你下次再问同一只股票且已满 5 个美股交易日，它会拿评级后 5 个交易日最终收盘价的涨跌对照标普 500 指数基金 SPY 写复盘教训。但这只是观察记录，算不上策略回测。

## 安装

用官方脚本或 npm 全局安装单文件程序：

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
# 或 npm i -g @tauric/tradingagents
```

首次运行 `tradingagents` 会引导选模型，配置存在 `~/.tauric/tradingagents/`。也可用 `-p` 问单题，加 `--json` 输出事件流。

## 替代品

OpenBB 适合把公开数据取成 Python 表格自己写回归和因子，TradingAgents 面向对话出研报，且没有命令行执行环境，自定义技能的 `scripts/` 不会运行。claude-trading-skills 是装进已有助手的技能包，TradingAgents 是独立终端，自带本地计算和出处编号（代码只查编号是否存在，正文数字仍要自己核对）。收藏里还有定时推自选股研报的 daily_stock_analysis。

## 局限

核心门槛是 Tauric API 密钥。15 类数据有 12 类只能走 Tauric；不配密钥时，四个内置专家和 16 个内置技能都会因缺数据源而自动隐藏，只剩主智能体可用雅虎财经的行情与复权日线（覆盖美股及 9 个非美交易所，不含 A 股）、预测市场 Polymarket 赔率和本地计算。仓库未写 Tauric 的收费标准，更新日志只提到存在每日额度。

论文里的收益数字也不能对应当前代码。作者只测了 2024 年 1 到 3 月三个月，表 1 只报苹果、谷歌和亚马逊三只股票（累积收益 23.21% 到 26.62%，夏普比率 5.60 到 8.21），且未说明是否扣除手续费和滑点，也未讨论模型预训练是否见过这段行情。

## 第一次用

装好并配好已有模型后，先不注册 Tauric，用 `-p` 比较 AAPL 和 MSFT 过去一年的波动率与相关性，看清出处标注和无密钥边界，再决定要不要申请 Tauric 密钥。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：互补，写代码取表做因子用 OpenBB，终端对话出研报用它。
- [[claude-trading-skills (tradermonty)|claude-trading-skills]]：同类替代，后者是助手技能包，前者自带本地计算与出处编号。
- [[awesome-chatgpt-trading (51bodila)|awesome-chatgpt-trading]]：后者偏教程与模拟交易，TradingAgents 只做研究分析。
- [[daily_stock_analysis (ZhuLinsen)|daily_stock_analysis]]：替代，同为大模型股票分析，那边侧重工作日定时推自选股简报，终端深挖财报用本工具。

## 资料入口

- [GitHub 仓库](https://github.com/TauricResearch/TradingAgents)：源码、`docs/` 文档与智能体和技能定义
- [Tauric 官网](https://tauric.ai/)：注册与申请 Tauric API 密钥
- [中文文档站](https://tauricresearch.github.io/TradingAgents/zh/)：README 指向的中文说明页
- [原论文 arXiv:2412.20138](https://arxiv.org/abs/2412.20138)：2024 年原始交易框架与三个月回测

采用 Apache-2.0 许可（内嵌 PDF 字体另附开源字体许可 OFL）。最新正式发布为 2026-12-13 的 v1.0.3，核对源码提交为 `1d94c9c`。

## 我的笔记
