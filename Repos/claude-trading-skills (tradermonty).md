---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "金融数据与量化"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "股票研究"
  - "选股"
  - "回测"
  - "风险管理"
  - "Claude"
  - "Codex"
  - "Agent Skills"
  - "回测审计"
  - "仓位管理"
  - "Python"
  - "FMP"
  - "manifoldbt"
aliases:
  - "claude-trading-skills"
summary: "面向 Claude Code、Codex 和网页端的 87 个金融研究、回测审计与风控技能套件。"
repo: "tradermonty/claude-trading-skills"
repo_id: "R_kgDOQFWqwg"
url: "https://github.com/tradermonty/claude-trading-skills"
language: "Python"
stars: 11166
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-11-16
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# tradermonty/claude-trading-skills

## 用途与边界

这是一套给 Claude Code、Codex 和网页端 Claude 用的 87 个金融技能包，分主观投资选股与量化策略研究两条线。它只做研究流程、风险闸门和回测复核，绝不自动下单，也不能代替专业投资建议。仓库未报实盘收益，审计器最高档结论也只允许人类复核后再做模拟观察。

主攻量化研究时不必装全套。美股波段选股和股息类技能不少要接 FMP，选股器等端点还得付费，可先跳过；真正值得抽出来用的是离线量化审计与风控模块，83 个技能自带 Python 脚本与单元测试，远不只几段提示词。

## 支持的助手

支持 Claude Code、Codex 及兼容插件市场的智能体，把全部技能拆成分析、选股、回测、组合四个主题插件；在终端先运行 `claude plugin marketplace add tradermonty/claude-trading-skills`，再运行 `claude plugin install trading-skills-backtesting@claude-trading-skills`（下文两个量化技能都在这个插件里）。网页端 Claude 可在商店装精简版 TraderMonty Research，或从 `skill-packages/` 上传单个 `.skill` 文件。共享环境要求 Python 3.11.5 到 3.13。

## 触发方式

装好插件或把单个技能复制到 `~/.claude/skills/` 后，用自然语言即可按描述触发，例如问回测稳健性或算仓位；仓库另附两条斜杠命令，也可直接跑各技能 `scripts/` 下的脚本。注意装插件不会自动装 Python 依赖。

## 能力

87 个技能涵盖市场状态、选股、交易计划、组合与股息、交易复盘和策略研究等九类，绝大部分自带 Python 脚本。其中 20 个硬性要求 Financial Modeling Prep 密钥，免费版每日限 250 次且不含选股器和 13F 持仓接口；其余 67 个不需付费接口，但免密钥入门里的市场广度和上升趋势仍要联网拉作者托管在 GitHub 上的公开 CSV。

做量化研究最值得用的是 `backtest-expert` 和 `trading-strategy-auditor`，两者只靠 Python 标准库就能离线跑。`backtest-expert` 给汇总指标打分，但真正管用的是硬门槛：交易不足 30 笔、没测滑点、回测短于 5 年，或者回撤达 50%、胜率高得反常（超 90% 且回撤低于 5%），都会直接拦下。

`trading-strategy-auditor` 目前仍是 beta，负责复核整条日度净值或净收益序列。它会重算指标，用平稳自助法（按随机块重采样来保留时间相关性）检验策略是否真跑赢暴露匹配的基准，并在已知试错次数时算缩水夏普比率（扣除反复调参碰运气的虚高）；缺证据、对不上原数或跑不过基准时都会截停。作者在文档开头就说明，多数真实回测会得到「证据不足」或「暂缓」；这是常见结果，先看报告列出的阻断原因，可能是证据本来就不够，也可能是清单填错了。

有两处断点容易让人白忙一场：`manifoldbt-backtester` 依赖另装的 Rust 引擎，只支持单标的做多，且只输出汇总 JSON，送进审计器只能走快速复核、必然得出证据不足；研究日志 `strategy-research-journal` 1.0 也还不能直接导出试错记录给审计器，多轮试错账本目前仍要自己整理。

## 使用案例

跑完一条 Python 策略回测后，按 `skills/trading-strategy-auditor/assets/manifest-template.json` 填好清单，填入策略与对比基准的日度净值 CSV 及各自 SHA-256，对比序列角色填 `exposure_matched_control`，运行 `audit.py` 即可离线拿到含阻断原因和最小验证实验的审计报告。

## 第一次用

无需行情密钥：先装好 `uv`，克隆后运行 `uv sync --locked --extra dev` 和 `.venv/bin/python scripts/run_market_regime_daily.py --run-dir reports/quickstart-demo`，用虚构样本走一遍离线演示（停在人工决策闸门时退出码 3 属正常等待）。只想试量化工具的话，直接用 Python 标准库跑 `position-sizer` 或 `backtest-expert` 里的脚本。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：互补，OpenBB 负责拉数据表，本套件把关回测和风控。
- [[TradingAgents (TauricResearch)|TradingAgents]]：替代，后者是独立研报终端，本套件装进已有助手按需用。
- [[awesome-chatgpt-trading (51bodila)|awesome-chatgpt-trading]]：后者偏入门和小脚本，本套件偏回测审计与规范。
- [[hermes-agent (NousResearch)|hermes-agent]]：搭配，README 提供配套的 Hermes 交易研究包，想脱离编码助手跑研究流程可配它。

## 资料入口

- [GitHub 仓库](https://github.com/tradermonty/claude-trading-skills)：87 个技能源码、`skills-index.yaml`、`workflows/` 与 `.skill` 包
- [官方文档站](https://tradermonty.github.io/claude-trading-skills/)：技能目录、接口要求矩阵与离线快速上手
- [质量看板](https://tradermonty.github.io/claude-trading-skills/en/quality-dashboard/)：README 指向的技能状态与测试健康总览

采用 MIT 许可（`manifoldbt-backtester` 另装的 `manifoldbt` 引擎遵循独立免费许可）。GitHub 上没有正式发布，核对源码提交为 `0135577`。

## 我的笔记
