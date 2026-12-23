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
created: 2026-12-23
updated: 2026-12-23
---

# TauricResearch/TradingAgents

## 用途与边界

TradingAgents 是终端里的金融研究助手：输入问题后，主智能体查行情和财报、调本地统计工具，输出带出处编号的报告，可导出 PDF 或 Markdown。它只做信息搜集与描述性分析，没有回测引擎，也不下单，输出不能代替专业投资建议。

它和原论文已经分家。2024 年论文写的是模拟交易公司，靠分析师、多空辩论、交易员和风控出每日买卖信号并回测；现在的 v1.0.3 用 TypeScript 重写成研报终端，不再包含论文的辩论和回测代码。眼下想写 Python 策略或跑回测可先跳过，想快速读美股财报或算组合风险再试。

## 功能与平台

预编译程序只支持 Linux（x64、arm64，需 glibc，不支持 Alpine 这类 musl）和 macOS，无 Windows 版，不需本机显卡。模型可接 Tauric AI、主流云端接口、ChatGPT 订阅或 Ollama、vLLM 等本地服务；按 Shift+Tab 切计划模式，先审步骤再执行。

源码有两处 README 没展开。一是 8 个本地计算工具用确定性代码算数字，不靠模型心算：组合优化用 Ledoit-Wolf 协方差收缩和积极集法，支持仅做多、最多 20 只持仓的最小方差、最大夏普与风险平价；风险计算要求最低样本量，波动率至少 20 个日收益、贝塔系数至少 60 个、95% 在险价值至少 100 个，年化需满 90 天，单日跌达 45% 会提示疑似未复权拆股。二是跨会话记忆记下美股评级后，按后续 5 个交易日最终收盘价对照标普 500 指数基金 SPY 写复盘教训，只算观察记录，算不上回测。

## 安装

用官方脚本或 npm 全局安装单文件程序：

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
# 或 npm i -g @tauric/tradingagents
```

首次运行 `tradingagents` 引导选模型，配置存于 `~/.tauric/tradingagents/`。也可用 `-p` 问单题，加 `--json` 输出事件流。

## 替代品

OpenBB 适合在 Python 里把公开数据取成表格自己写回归和因子，TradingAgents 面向对话出研报，且没有命令行执行环境，自定义技能的 `scripts/` 不会运行。claude-trading-skills 是装进 Claude Code 等助手的技能包，TradingAgents 是独立终端，胜在自带确定性计算和出处校验。收藏里还有定时推研报的 daily_stock_analysis。

## 局限

核心门槛是 Tauric API 密钥。路由表里 15 类数据有 12 类只能走 Tauric；无密钥时只有雅虎财经的行情与复权日线（覆盖美股及港、英、日等 9 个非美交易所，不含 A 股）和预测市场 Polymarket 赔率可用。引擎会隐藏缺数据源的子智能体，没有内置专家时连带隐藏全部 16 个内置技能。因此不填密钥时，四个专家和 16 个技能全部消失，只剩主智能体调雅虎日线和本地计算，除非手写只用行情的自定义智能体。仓库未写 Tauric 收费标准，更新日志仅提到存在每日额度。

论文收益数字也不宜对照当前代码。作者只测了 2024 年 1 到 3 月三个月，第 5.1 节举了苹果、英伟达等五只科技股，表 1 只报苹果、谷歌和亚马逊三只，累积收益 23.21% 到 26.62%，夏普比率 5.60 到 8.21。论文声称按日截断市场数据以防前视偏差，但未说明是否扣手续费和滑点，也未讨论所用模型预训练是否覆盖这段时期；脚注承认每次预测调 11 次模型和 20 多次工具，因成本只测三个月且回撤极少才拉高夏普。

## 第一次用

装好并配好已有模型后，先不注册 Tauric，用 `-p` 比较 AAPL 和 MSFT 过去一年的波动率与相关性，看清出处标注和无密钥边界，再决定要不要申请 Tauric 密钥。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：互补，写代码取表做因子用 OpenBB，终端对话出研报用它。
- [[claude-trading-skills (tradermonty)|claude-trading-skills]]：同类替代，后者是助手技能包，前者自带计算与出处校验。
- [[awesome-chatgpt-trading (51bodila)|awesome-chatgpt-trading]]：后者偏教程与模拟交易，TradingAgents 只做研究分析。

## 资料入口

- [GitHub 仓库](https://github.com/TauricResearch/TradingAgents)：源码、`docs/` 文档与智能体和技能定义
- [Tauric 官网](https://tauric.ai/)：注册与申请 Tauric API 密钥
- [中文文档站](https://tauricresearch.github.io/TradingAgents/zh/)：README 指向的中文说明页
- [原论文 arXiv:2412.20138](https://arxiv.org/abs/2412.20138)：2024 年原始交易框架与三个月回测

采用 Apache-2.0 许可（内嵌 PDF 字体另附开源字体许可 OFL）。最新正式发布为 2026-12-13 的 v1.0.3，核对源码提交为 `1d94c9c`。

## 我的笔记
