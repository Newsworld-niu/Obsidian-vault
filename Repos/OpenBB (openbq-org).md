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

OpenBB V5（`openbb` 5.0.0，`openbb-core` 2.0.1）把多来源金融数据拆成独立扩展包，统一接到 Python、FastAPI 接口、命令行和 MCP 工具。对照 `openbb_platform/extensions/` 和官方文档 `content-odp/python`，仓库只含数据接入、少量因子与计量统计及接口服务，没有回测引擎或交易账户模块；数据不保证准确，也不能代替投资建议。

做量化研究值得按需装几个源包当公开数据层，不用装全家桶。V5 删掉了 15 个 V4 数据源（`openbb-yfinance`、`openbb-fmp`、`openbb-alpha-vantage` 等，旧包锁死 `openbb-core` 1.x，装不进 V5），留下的 17 个源集中在监管、央行和交易所，只有 FRED 和 EIA 强制要免费密钥，其余 15 个基本免密钥就能调（`faqs/data_providers.mdx`）。写研究脚本先装 `openbb-cboe`、`openbb-famafrench`、`openbb-fred` 搭 `openbb-quantitative`、`openbb-econometrics` 就够，桌面端、`cli/` 和 Workspace 可跳过。

## 架构

`openbb-core` 本身不带数据和命令，靠 Python entry points 发现扩展。执行 `from openbb import obb` 时（`openbb_platform/core/openbb/__init__.py`），`PackageBuilder.auto_build()` 对照 `assets/reference.json` 在 `openbb/package/` 生成静态接口模块，再由 `create_app` 挂到 `CommandRunner` 上。拿 `obb.cboe.equity.historical(symbol="AAPL")` 顺着源码跟到底：调用先进 `Container._run`（`app/static/container.py`），经 `StaticCommandRunner` 查路由并校验参数，落到 `openbb_cboe/routers/equity.py` 的 `historical`——函数体只有一行 `OBBject.from_query(OBBQuery(**locals()))`。随后 `QueryExecutor` 取出 `CboeEquityHistoricalFetcher`（`models/equity_historical.py`）跑三段式 TET：`transform_query` 补齐日期（单标的默认 `1950-01-01`，多标的回溯 720 天），`aextract_data` 查本地 24 小时 SQLite 符号缓存再异步拉 `cdn.cboe.com` JSON，`transform_data` 滤掉 `open <= 0` 的行并校验成 Pydantic 列表；最后包成 `OBBject`，`.to_dataframe()` 经 `basemodel_to_df`（`app/utils/__init__.py`）把日期设为排序索引返回。

V5 把 V4 按资产类别汇总的 `obb.equity`、`obb.economy` 改成按数据源分组的 `obb.cboe`、`obb.fred`、`obb.famafrench`。每个源包同时注册 provider 和自己的 router，字段沿用 `standard_models` 但模型名带源前缀（如 `CboeEquityHistorical`）。这样既能单装源包，又能直接暴露 Cboe 期权跨式、VIX 期限结构或 SEC 缓存管理这类源专有能力。对写研究脚本的人，依赖更轻、源头明确；代价是调用路径绑死数据源，没法再改个 `provider=` 就在不同商源间切换。

## 接口

源码 `openbb_platform/core/pyproject.toml` 要求 Python 3.11.5+（文档 `installation.mdx` 仍写 `>=3.10`，以源码为准）。`pip install openbb` 带全部 17 个数据源、画图、命令行和 API/MCP 服务，但默认不装 `openbb-quantitative`、`openbb-econometrics` 和 `openbb-technical`。

同一套路由直接映射为 `openbb-api`（默认 `127.0.0.1:6900`）和 `openbb-mcp`（默认 `127.0.0.1:8001/mcp`，支持 `--tool-discovery`）。命令行 `openbb` 在 V5 默认单次执行输出一行 JSON，加 `-i` 才进交互终端（`migration-from-v4.mdx`）。

## 最小示例

根目录 `README.md` 的 `obb.equity.price.historical("AAPL")` 仍是 V4 写法，V5 默认安装会报 `AttributeError`。按 `migration-from-v4.mdx` 与源码，免密钥拉美股日线和 Fama-French 因子应写：

```python
from openbb import obb

df = obb.cboe.equity.historical(symbol="AAPL", start_date="2024-01-01").to_dataframe()
ff = obb.famafrench.factors(frequency="daily", start_date="2024-01-01").to_dataframe()
```

## 适用场景

适合做美股、宏观、SEC 公告和因子研究的上游取数层：用 `openbb-quantitative` 接 `obb.famafrench` 做多因子 OLS、收益归因和协方差方差分解，或用 `openbb-econometrics` 跑 ADF/KPSS、Johansen 协整、GARCH 与 Fama-MacBeth（`extensions/data-processing/`）。要回测和账户体系看收藏里的 QUANTAXIS，要 A 股或雅虎行情另配工具。

避开几个容易踩的坑：`examples/` 除去投稿模板外的 17 个示例 notebook（含 `BacktestingMomentumTrading.ipynb`、`portfolioOptimizationUsingModernPortfolioTheory.ipynb`，甚至只用保留源的 `impliedEarningsMove.ipynb` 和 `usdLiquidityIndex.ipynb`）全停在 V4 路由或已删源 `yfinance`/`fmp`，直接跑会报错。补装分析扩展时别用 `pip install "openbb[routers]"`——`openbb_cboe/__init__.py`、`openbb_fred/__init__.py` 会用 `find_spec` 检测共享路由，一旦装了就会跳过在 `obb.cboe.*`、`obb.fred.*` 下注册对应命令，把 V5 命令藏没了，分析包要单独装。

数据与配置也有细节：Cboe 日线不含最近交易日、分钟线仅最近一天（`models/equity_historical.py`），`utils/helpers.py` 还写明自动化抓取会被 Cboe 返回 403 封 IP；`output_type="dataframe"` 会丢掉 `extra["results_metadata"]`（含 FRED 序列说明和 Cboe 期权标的报价）。此外文档称纯 Python 不读 `openbb.toml` 且不建议把密钥写进其中，但源码 `97d575e` 的 `openbb/__init__.py` 已调 `_load_layered_config()`；密钥放 `~/.openbb_platform/user_settings.json` 或环境变量最稳。

## 第一次用

新建虚拟环境只装 `pip install openbb-cboe openbb-famafrench`，跑上面的示例核对免密钥取数；需要宏观数据再补 `openbb-fred` 并配 `FRED_API_KEY`。

## 相关项目

- [[Kronos (shiyu-coder)|Kronos]]：两边均未提及对方，按格式推断可搭配。`to_dataframe()` 默认把日期放进索引，取出开高低收列并另传两段时间戳，可喂给 Kronos 测试。

## 资料入口

- [GitHub 仓库](https://github.com/openbq-org/OpenBB)：源码、`LICENSE` 与 `examples/`
- [OpenBB 官网](https://openbb.co)：项目与产品入口
- [Python 安装与 V5 文档](https://docs.openbb.co/python/installation)：分包安装、数据源与 V4 迁移
- [Python 接口参考](https://docs.openbb.co/python/reference)：各数据源命名空间参数
- [OpenBB Workspace](https://pro.openbb.co)：README 入口，登录后连本地 `openbb-api`

GitHub 接口许可返回 `NOASSERTION`；仓库 `LICENSE` 与 `faqs/license.mdx` 明确 V5 全部文件及发布包已由 V4 的 AGPL-3.0 改为 Apache License 2.0，上游数据仍受各数据方条款约束。GitHub 最新正式发布是 2026-09-30 的 ODP Desktop v2.0.0（桌面端）；本文核对源码 `97d575e`（`openbb` 5.0.0、`openbb-core` 2.0.1）。

## 我的笔记
