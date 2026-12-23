---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
repo_type: library
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "金融数据"
  - "Python"
  - "行情接口"
  - "MCP"
  - "REST API"
  - "投资研究"
  - "OpenBB"
  - "ODP"
  - "FastAPI"
  - "Pandas"
  - "Excel"
  - "OpenBB Workspace"
aliases:
  - "OpenBB"
summary: "把多来源金融数据统一接到 Python、REST 接口和 AI 智能体的开源数据平台。"
repo: "openbq-org/OpenBB"
repo_id: "MDEwOlJlcG9zaXRvcnkzMjMwNDg3MDI="
url: "https://github.com/openbq-org/OpenBB"
language: "Python"
stars: 76751
license: "NOASSERTION"
last_push: 2026-11-29
archived: false
starred: 2026-09-17
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# openbq-org/OpenBB

## 用途与边界

OpenBB 是公开金融数据接入库，装上不同的数据源包，在 Python 里就能用同一种写法把行情、宏观和财务数据取成表格。它主要负责取数，另有画图、统计检验和技术指标的扩展包，也能在本地开接口给别的程序用；没有回测引擎，也没有交易账户。数据不保证准确，也不能代替投资建议。

5.0 删掉了雅虎、FMP 等 15 个旧源，现在的 17 个源集中在交易所、央行和监管机构，只有 FRED 和 EIA 强制要免费密钥。做量化研究只装两三个源包当公开数据层就够，桌面端和网页工作台可以先跳过。

## 架构

核心包 `openbb-core` 自己不带数据，装了哪些数据源包，`obb` 下面就会多出对应命令，增减包后下次导入会自动更新接口。以 `obb.cboe.equity.historical(symbol="AAPL")` 为例，一次取数分三步。先补默认参数，单只股票从 1950 年起拉，多只股票回溯 720 天；再查一份缓存 24 小时的指数目录，确认代码是不是指数，然后去 Cboe 下载数据；最后洗掉开盘价不大于 0 的异常行并校验格式，装进返回对象，用 `.to_dataframe()` 转成以日期为索引的表格。

旧版写 `obb.equity`，再用参数选数据源；5.0 直接写 `obb.cboe`。好处是只装要用的包，代价是换数据源就得改代码。

## 接口

pip 装到的 5.0.0 支持 Python 3.10 及以上；仓库开发分支升到了 3.11.5，从源码安装时才要注意。`pip install openbb` 带齐 17 个源、画图包、命令行、给其他程序调用的本地 HTTP 接口 `openbb-api` 和给 AI 用的 `openbb-mcp`，默认不含定量包、计量包和技术指标包。命令行默认执行一条命令就退出，结果是一行 JSON，加 `-i` 才进入交互界面。

## 最小示例

根目录 `README.md` 里的 `obb.equity.price.historical("AAPL")` 还是 V4 旧写法，装 5.0 默认包会报错。免密钥拉美股日线和 Fama-French 因子应该这样写：

```python
from openbb import obb

df = obb.cboe.equity.historical(symbol="AAPL", start_date="2024-01-01").to_dataframe()
ff = obb.famafrench.factors(frequency="daily", start_date="2024-01-01").to_dataframe()
```

上面得到的 `df` 是苹果 2024 年起的日线行情表，`ff` 是同期的 Fama-French 日频三因子表。如果要把因子传给 `obb.quantitative.factors` 做回归，因子参数要传 `.results`，不能传这里转好的表格。

## 适用场景

用这套因子数据做回归时，最容易踩的坑是单位。Fama-French 返回的因子数值单位是百分数，直接拿去和股票的小数收益率回归会差 100 倍，计算前要先把收益率乘 100。

做美股和因子研究，先装 `openbb-cboe` 和 `openbb-famafrench`。加装 `openbb-quantitative` 可以做多因子回归和收益归因，加装 `openbb-econometrics` 可以做平稳性检验和 GARCH 波动率模型，要宏观数据再装 `openbb-fred`。做回归前要自己把收盘价算成收益率。收藏里的 QUANTAXIS 覆盖回测和账户，但当前版本问题较多，不建议直接用；要 A 股或雅虎行情也需另找工具。

另外还有几处常见坑。自带的 17 个示例 notebook 用的都是 V4 写法或已删的源，照跑会报错；网上 V4 时期的教程也一样不能照抄。补装分析包时直接写包名，别用 `openbb[routers]`，它会装回按资产分类的命令，`obb.cboe`、`obb.fred` 下的对应命令就不再出现。

Cboe 日线不含最近交易日，循环猛拉可能触发 403 封 IP。数据转成表格后会丢掉序列的单位和说明，需要时先从返回对象的 `extra` 里取。

## 第一次用

新建虚拟环境，运行 `pip install openbb-cboe openbb-famafrench`，跑一遍上面的示例确认免密钥能拿到表格。要拉宏观数据再装 `openbb-fred`，密钥写进 `~/.openbb_platform/user_settings.json`，或设成环境变量 `FRED_API_KEY`。

## 相关项目

- [[Kronos (shiyu-coder)|Kronos]]：两边均未提及对方，按格式推断可以搭配。表格默认把日期放在索引里，取出开高低收四列，再分别传入历史日期和要预测的日期，就能给 Kronos 试用。
- [[QUANTAXIS (yutiansut)|QUANTAXIS]]：侧重不同，QUANTAXIS 是国内 A 股和期货框架，当前回测和记账有严重错误，先别用。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：前置，刚入门量化先跟它学收益指标和基础回测，做正式美股与因子研究再切 OpenBB。
- [[TradingAgents (TauricResearch)|TradingAgents]]：搭配，写代码拉数据表做因子用 OpenBB，想在终端直接对话出美股研报时切过去。
- [[awesome-quant (wilsonfreitas)|awesome-quant]]：搭配，目录收录了 OpenBB 等 700 多个量化库，要另找回测引擎或备选数据源去翻它。

## 资料入口

- [GitHub 仓库](https://github.com/openbq-org/OpenBB)：源码、`LICENSE` 与示例
- [OpenBB 官网](https://openbb.co)：项目入口
- [Python 文档](https://docs.openbb.co/python/installation)：安装、数据源与 V4 迁移
- [Python 接口参考](https://docs.openbb.co/python/reference)：各源参数
- [OpenBB Workspace](https://pro.openbb.co)：README 入口，登录后连 `openbb-api`

GitHub 许可返回 `NOASSERTION`；`LICENSE` 与许可文档明确 5.0 全部文件及发布包由 V4 的 AGPL-3.0 改为 Apache License 2.0，上游数据仍受各源条款约束。最新正式发布是 2026-09-30 的桌面端 ODP Desktop v2.0.0；pip 包 `openbb` 为 5.0.0，源码 `97d575e` 中 `openbb-core` 为 2.0.1。

## 我的笔记
