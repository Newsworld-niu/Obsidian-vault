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

OpenBB 是公开金融数据接入库，装上不同数据源包，在 Python 里就能用同一种写法把行情、宏观和财务数据取成表格。它只管取数、少量统计和本地服务，没有回测引擎或交易账户；数据不保证准确，也不能代替投资建议。

5.0 删掉了雅虎、FMP 等 15 个旧源，剩下的 17 个集中在交易所、央行和监管机构，只有 FRED 和 EIA 强制要免费密钥。做量化研究只装两三个源包当公开数据层就够，桌面端和网页工作台可跳过。

## 架构

核心包 `openbb-core` 自己不带数据，装了哪些源包，`obb` 下就多出对应命令，增减包后下次导入会自动更新接口。以 `obb.cboe.equity.historical(symbol="AAPL")` 为例，一次取数分三步。先补默认参数，单只股票从 1950 年起拉，多只股票回溯 720 天；再去 Cboe 下载 JSON，此前会查一份缓存 24 小时的指数目录，确认代码是否属于指数；最后洗掉开盘价不大于 0 的行并校验格式，装进返回对象，用 `.to_dataframe()` 转成日期索引表格。

5.0 把按资产分类的 `obb.equity` 改成按源分组的 `obb.cboe`，依赖更轻，代价是脚本绑死了数据源。

## 接口

pip 装到的 5.0.0 支持 Python 3.10 及以上；仓库开发分支升到 3.11.5，从源码装才要注意。`pip install openbb` 带齐 17 个源、命令行、本地网页接口 `openbb-api` 和给 AI 用的 `openbb-mcp`，不含定量包和计量包。命令行默认跑一次输出一行 JSON，加 `-i` 进交互界面。

## 最小示例

`README.md` 的 `obb.equity.price.historical("AAPL")` 是 4.0 旧写法，5.0 默认包会报错。免密钥拉美股日线和 Fama-French 因子应写：

```python
from openbb import obb

df = obb.cboe.equity.historical(symbol="AAPL", start_date="2024-01-01").to_dataframe()
ff = obb.famafrench.factors(frequency="daily", start_date="2024-01-01").to_dataframe()
```

## 适用场景

美股和因子研究先装 `openbb-cboe`、`openbb-famafrench`，按需补 `openbb-fred` 及 `openbb-quantitative`、`openbb-econometrics`，就能直接接上多因子回归、收益归因和波动率检验。要回测和账户看收藏里的 QUANTAXIS，要 A 股或雅虎行情需另找工具。

几个坑要避开。Fama-French 因子单位是百分数，直接和小数收益率回归会差 100 倍，算前先把收益率乘 100。网上旧教程和自带的 17 个示例 notebook 全停在 4.0 或已删源，照跑会报错。补装分析包别用 `openbb[routers]`，它会带进旧路由让 `obb.cboe`、`obb.fred` 下的新命令不见。另外 Cboe 日线不含最近交易日，循环猛拉易触发 403 封 IP；转表格会丢掉单位说明，需要时先从返回对象的 `extra` 里取。

## 第一次用

新建虚拟环境装 `pip install openbb-cboe openbb-famafrench`，跑上面代码确认免密钥出表；要宏观数据再装 `openbb-fred`，密钥放 `~/.openbb_platform/user_settings.json` 或 `FRED_API_KEY`。

## 相关项目

[[Kronos (shiyu-coder)|Kronos]]：两边均未提及对方，按格式推断可搭配。表格默认把日期当索引，取出开高低收并另传两段时间戳可喂给 Kronos 测试。

## 资料入口

- [GitHub 仓库](https://github.com/openbq-org/OpenBB)：源码、`LICENSE` 与示例
- [OpenBB 官网](https://openbb.co)：项目入口
- [Python 文档](https://docs.openbb.co/python/installation)：安装、数据源与 4.0 迁移
- [Python 接口参考](https://docs.openbb.co/python/reference)：各源参数
- [OpenBB Workspace](https://pro.openbb.co)：README 入口，登录后连 `openbb-api`

GitHub 许可返回 `NOASSERTION`；`LICENSE` 与许可文档明确 5.0 全部文件及发布包由 AGPL-3.0 改为 Apache License 2.0，上游数据仍受各源条款约束。最新正式发布是 2026-09-30 桌面端 ODP Desktop v2.0.0；pip 包 `openbb` 为 5.0.0，源码 `97d575e` 中 `openbb-core` 为 2.0.1。

## 我的笔记
