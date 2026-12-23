---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "智能体框架与应用"
repo_type: course
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[Probability]]"
keywords:
  - "量化交易入门"
  - "回测"
  - "交易策略"
  - "多智能体"
  - "模拟交易"
  - "ChatGPT"
  - "Codex"
  - "Alpaca"
  - "Python"
  - "yfinance"
  - "hft.md"
  - "TradingAgents"
aliases:
  - "awesome-chatgpt-trading"
summary: "把量化入门路线、44 篇策略卡片、13 个教学回测脚本和多智能体交易台放进同一仓库。"
repo: "51bodila/awesome-chatgpt-trading"
repo_id: "R_kgDOWQCDGA"
url: "https://github.com/51bodila/awesome-chatgpt-trading"
language: "Python"
stars: 1224
license: "NOASSERTION"
last_push: 2026-12-14
archived: false
starred: 2026-12-12
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# 51bodila/awesome-chatgpt-trading

## 用途与边界

仓库包含两条线：一条是从零学量化的英文路线、44 篇策略卡片和 13 个 Python 教学回测脚本；另一条是 `desk/` 里的多智能体交易台，串联外部工具给单只美股或加密币出进场、止损和仓位方案，默认只做研究与 Alpaca 模拟下单。它覆盖入门材料、教学回测和 AI 辅助决策，不构成投资建议；仓库未报策略实盘收益，`live.py` 第 16 行写明实盘路径从未用真钱测过。

学过概率论和算法后，这里的数学页太浅，可直接跳过；值得看的是回测陷阱清单、风险仓位笔记和 44 篇策略的论文索引。交易台偏单票波段，依赖多层外部工具和模型额度，做量化研究时先放一边。

## 先修知识

学习路线假设零基础，跑脚本只需安装 pandas、numpy、yfinance 和 matplotlib 四个包；加 `--synthetic` 跑离线合成数据无需联网和密钥。安装交易台需 Python 3.11 到 3.13，配 OpenAI 密钥或 ChatGPT 订阅加 Codex 登录；跑齐外部工具还需 Node.js 20 以上和独立的 Vibe-Trading 登录。

## 章节

文字材料分三块。学习地图含 7 个阶段和 30 天计划；`foundations/` 用五篇百行短文扫一遍概率、统计、时间序列、机器学习和期权数学，细节大多跳去作者外站 hft.md；`strategies/` 分七类收了 44 篇一页摘要，列明思路、失效条件和原论文；`backtesting/` 与 `risk/` 整理了 12 个回测陷阱、多重检验 t 统计量表和凯利公式。

教学代码在 `code/`，核心是 219 行的 `qtlib.py` 和 13 个脚本。读源码有四处 README 没挑明：文档称每个脚本都做次日收盘成交、扣费用并拆后 30% 样本外，但 `overnight_vs_intraday.py` 没调回测函数，只是未扣成本的隔夜与日内收益分解；`qtlib.py` 算夏普默认无风险利率为 0，且每天用前向填充的固定目标权重乘日收益、只在调仓日按差值扣费，等于免费每日再平衡；离线合成数据带正向随机漂移和 0.03 的一阶自相关，趋势或多头脚本在合成数据上也可能显正收益；低波动和低贝塔脚本写死了 30 只存续美股大盘股自 2005 年起回测，自带幸存者偏差。

交易台在 `desk/`，通过子进程调用 Vibe-Trading、TradingAgents 和可选的 ai-hedge-fund，再经 Python 硬规则和受简街公开资料启发的风控法则把关，只允许否定或缩仓。不过 `install.sh` 写死了 TradingAgents 1.0.2，而 TradingAgents 1.0.3 更新日志注明 1.0.2 已不兼容新版 Tauric 接口（该阶段失败时策略师会退回直连模型）；`laws.py` 检查空头论点是否充分，本质也只是数 bear 后 400 字符内是否满 15 个词符。

## 学习路线

按已有数学基础直接从第三周切入：先读 `backtesting/pitfalls.md` 和 `risk/kelly.md`，再翻动量、配对交易、风险平价几篇的失效条件，最后读 `code/qtlib.py` 并修改一两个脚本。数学页和 100 条提示词可跳过；在 Codex 打开仓库可用内置的 `backtest` 和 `critique` 技能，注意 `AGENTS.md` 默认先让你在学量化和跑交易台之间二选一。

## 相关课程

[[Harvard Stat 110]] 和 [[L2 离散概率论]] 已覆盖第一阶段的贝叶斯、期望、方差与极限定理；[[Python 科学计算 (NumPy & Pandas)]] 对应表格运算；[[A New Interpretation of Information Rate (Kelly 1956)]] 是凯利公式原论文。

## 第一次用

克隆仓库并装好 `code/requirements.txt` 后，先离线运行 `python code/strategies/time_series_momentum.py --synthetic`，再对照读 `code/qtlib.py` 里次日成交、换手成本和样本外切分的写法。

## 相关项目

- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：同类入门教程，前者是中文 8 章 Notebook 并含 A 股，本仓库偏英文美股卡片并绑定 ChatGPT 与 Codex。
- [[TradingAgents (TauricResearch)|TradingAgents]]：搭配，`desk/` 会把它装作独立子程序来写策略师研报。
- [[OpenBB (openbq-org)|OpenBB]]：互补，本仓库脚本只拉雅虎财经日线，要多来源公开数据时用 OpenBB。

## 资料入口

- [GitHub 仓库](https://github.com/51bodila/awesome-chatgpt-trading)：学习地图、44 篇策略摘要、13 个回测脚本与交易台源码
- [hft.md](https://hft.md)：作者配套的免费交互数学课、94 条公式与量化面试题库
- [quants.md MCP 目录](https://quants.md/mcps/)：作者维护的交易类 MCP 服务器与券商接口索引

GitHub 许可返回 `NOASSERTION`；`LICENSE` 写明代码目录（含 `.agents/` 与 `.codex/`）用 MIT，文档与提示词用 CC BY 4.0，交易台安装的外部工具沿用原许可。GitHub 上没有正式发布，核对源码提交为 `8c9a1d2`。

## 我的笔记
