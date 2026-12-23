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

这是一套给 Claude Code、Codex 和网页端 Claude 用的 87 个金融技能包，分两条线：主观投资与波段交易（广度、选股、仓位与复盘），以及量化策略研究（假设登记、数据检查、回测评分与独立审计）。它只做流程约束、风险闸门和回测复核，绝不自动下单，也不能代替专业投资建议；仓库未报实盘收益，审计器最高档结论也只允许人类复核后再做模拟观察。

主攻量化研究时不必装全套。美股波段选股和股息类技能大多重度依赖付费接口，可先跳过；值得单拿出来用的是离线量化研究与审计模块，83 个技能自带确定性 Python 脚本与单元测试，远不只几段提示词。

## 支持的助手

仓库通过 `.agents/plugins/marketplace.json` 支持 Claude Code、Codex 及兼容智能体，把 87 个技能拆成分析、选股、回测、组合四个主题插件；网页端 Claude 可装商店里的精简版 TraderMonty Research（3 到 4 个免 Python 技能），或从 `skill-packages/` 上传单个 `.skill` 文件。共享环境要求 Python 3.11.5 到 3.13，单技能源码兼容到 3.9。

## 触发方式

在 Claude Code 或 Codex 安装插件（或把单个技能目录复制到 `~/.claude/skills/`）后，按 `SKILL.md` 描述用自然语言触发，例如查回测稳健性、算仓位或审计净值序列；仓库另附 `/scenario-analyzer` 等两条斜杠命令，也可直接在终端运行各技能 `scripts/` 里的脚本。注意装插件不会自动装 Python 依赖，仓库级流程脚本仍需完整克隆并配环境变量。

## 能力

核对 `skills-index.yaml` 可知，87 个技能里 63 个正式、18 个测试、6 个实验；83 个带 Python 脚本，仅新闻、研究方法选择、情景分析和美股分析 4 个是纯提示词。20 个硬性要求 Financial Modeling Prep 密钥（免费版每日 250 次且缺选股器、13F 持仓和经济日历接口），其余 67 个不需付费接口；不过免密钥入门里的市场广度和上升趋势两个技能仍要联网拉作者托管在 GitHub 上的公开 CSV，并非纯离线。

读量化线核心技能源码能看出工程很严，也有几处尚未接通的断点。`backtest-expert` 用 100 位小数算期望值防浮点误差，并用硬门槛拦截不足 30 笔、未测滑点、短于 5 年、回撤达 50% 或胜率超 90% 且回撤低于 5% 的异常结果；`trading-strategy-auditor` 仅用 Python 标准库离线运行，按 SHA-256 绑定净值 CSV，用三种块长做平稳自助法配对置信区间和缩水夏普比率。三处限制要注意：`strategy-research-journal` 1.0 尚未实现向审计器 A6 导出试错账本；`manifoldbt-backtester` 依赖另装的 Rust 引擎，只支持单标的、仅做多、单条件且限于均线和相对强弱指标，且只出汇总 JSON，送进审计器只能得证据不足；`cross-sectional-edge-miner` 要求通过 1.2.0 检查器并满足美东 16:00 当日可得性的 1.0 面板快照。

## 使用案例

跑完一条 Python 策略回测后，把策略与暴露匹配基准的日度净值或净收益 CSV 写进清单文件，运行 `trading-strategy-auditor` 的 `audit.py`，离线核验指标能否复现、超额收益是否稳定及成本敏感度，拿到带阻断原因和最小验证实验的 JSON、Markdown 与 HTML 报告。

## 第一次用

无需行情密钥：克隆后运行 `uv sync --locked --extra dev` 和 `python scripts/run_market_regime_daily.py --run-dir reports/quickstart-demo`，用虚构样本走一遍带人工暂停闸门的离线演示；若只想试量化工具，直接用 Python 标准库跑 `position-sizer` 或 `backtest-expert` 里的脚本。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：互补，OpenBB 拉公开数据表，本套件的审计、记账与仓位技能把关回测和风控。
- [[TradingAgents (TauricResearch)|TradingAgents]]：同类替代，后者是自带计算工具的独立研报终端，本套件装进已有助手按需选用。
- [[awesome-chatgpt-trading (51bodila)|awesome-chatgpt-trading]]：后者偏零基础路线与小脚本，本套件偏工程化审计与工作流规范。

## 资料入口

- [GitHub 仓库](https://github.com/tradermonty/claude-trading-skills)：87 个技能源码、`skills-index.yaml`、`workflows/` 与 `.skill` 包
- [官方文档站](https://tradermonty.github.io/claude-trading-skills/)：技能目录、接口要求矩阵与离线快速上手
- [质量看板](https://tradermonty.github.io/claude-trading-skills/en/quality-dashboard/)：README 指向的技能状态与测试健康总览

采用 MIT 许可（`manifoldbt-backtester` 另装的 `manifoldbt` 引擎遵循独立免费许可）。GitHub 上没有正式发布，核对源码提交为 `0135577`。

## 我的笔记
