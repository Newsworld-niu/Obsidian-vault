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
  - "量化框架"
  - "回测"
  - "期货"
  - "股票"
  - "Python"
  - "Rust"
  - "QUANTAXIS"
  - "QIFI"
  - "QARS2"
  - "MongoDB"
  - "ClickHouse"
  - "A股"
  - "pytdx"
  - "baostock"
aliases:
  - "QUANTAXIS"
summary: "面向 A 股和期货的本地量化框架，涵盖行情入库、QIFI 账户、因子研究与策略回测。"
repo: "yutiansut/QUANTAXIS"
repo_id: "MDEwOlJlcG9zaXRvcnk1NDk3Mjc2OQ=="
url: "https://github.com/yutiansut/QUANTAXIS"
language: "Python"
stars: 11450
license: "MIT"
last_push: 2026-09-18
archived: false
starred: 2026-09-17
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# yutiansut/QUANTAXIS

## 用途与边界

面向中国 A 股和期货的本地量化框架，把行情抓取入库、统一账户、因子测试、策略回测、消息队列和实盘对接打包在同一个仓库里。它偏重本地多服务部署，不提供现成盈利策略，也不能代替投资建议。

还在学研究和写回测的阶段，不建议拿它当主力。框架深度绑定 MongoDB、ClickHouse 和 RabbitMQ，v2.0 升级到 v2.1 又留了不少坏掉的 Python 路径。眼下只有两处值得看：免密钥的 A 股取数接口，以及 `QIFI_Account` 怎么记 A 股 T+1、期货保证金和日终结算；调度、Web 服务、Docker 集群和因子库都可以跳过。相比专注欧美公开取数的 [[OpenBB (openbq-org)|OpenBB]] 和只做预测模型的 [[Kronos (shiyu-coder)|Kronos]]，它覆盖的是国内市场从库到账户的底层工程。

## 架构

仓库按环节拆成近二十个子包：`QAFetch` 和 `QASU` 负责拉行情并落到 MongoDB 或 ClickHouse，`QAData` 与 `QAIndicator` 封装表格和指标，`QIFI` 和 `QAMarket` 维护跨股票、期货的统一账户，`QAStrategy` 管策略回调，`QAFactor` 做单因子研究，其余还有消息队列、任务调度和 Web 接口。

以纯内存跑一条最小路径为例：先调用 `QA_fetch_get_stock_day` 走 `baostock` 或 `pytdx`（通达信公开节点）拉 A 股日线，不依赖数据库；再建 `nodatabase=True` 的 `QIFI_Account`，依次调用 `initial()`、`send_order()`、`make_deal()` 和 `settle()`，就能在本地模拟冻结资金、撮合成交、扣除手续费和 T+1 持仓结转。

## 接口

源码 `setup.py` 和主入口限定 Python 3.9 及以上（README 推荐 3.9–3.12），`requirements.txt` 列了 40 个包，含 `pymongo`、`clickhouse-driver`、`pika`、`pytdx`、`baostock` 和 `tushare`。`pytdx` 和 `baostock` 免密钥，`tushare` 需把令牌写进 `~/.quantaxis/setting/config.ini`。

安装后提供 `quantaxis` 等四个命令行入口，可交互式把行情存入本地 MongoDB。额外分组 `pip install -e .[rust]` 用来拉独立的 Rust 包 `qars3` 和 `qadataswap`；仓库自带的 `Cargo.toml` 构建的是旧版 `qapro-rs`，并不是 README 宣传的 QARS2。

## 最小示例

README 和 `doc/getting-started/quickstart.md` 的示例在未装 `qars3` 或直接照抄时都会报错。按源码接口，免密钥、免数据库的最小取数和离线记账写法如下：

```python
import QUANTAXIS as QA
from QUANTAXIS.QIFI.QifiAccount import QIFI_Account

df = QA.QA_fetch_get_stock_day("baostock", "000001", "2024-01-01", "2024-01-31", if_fq="01")
acc = QIFI_Account("demo", "1", model="BACKTEST", init_cash=100000, nodatabase=True)
acc.initial()
order = acc.send_order("000001", 100, float(df["close"].iloc[0]), 1, datetime="2024-01-02")
acc.make_deal(order)
acc.settle()
```

上面先用 `baostock` 拉平安银行前复权日线，再在离线账户里按首日收盘价买 100 股并做一次日终结算。

## 适用场景

只有打算长期维护本地 A 股、期货库，或后续要接 QIFI 协议做模拟和实盘时，才值得投入配置成本。若只是学回测思路，用 [[quant-for-beginners (datawhalechina)|quant-for-beginners]] 或直接调 `baostock` 配 pandas 会轻得多。

读源码能避开几处大坑。第一，README 说 `QARSBridge` 没装 `qars3` 会自动回退 Python 且 API 完全兼容，实际源码里 `QARSBacktest` 直接抛 `ImportError`，`QARSAccount` 只是给 `QIFI_Account` 起别名，而 `QIFI_Account` 没有 `.buy()`、`.get_positions()` 等方法，照跑会崩。第二，v2.0 删了 `QAARP`，但 `QAStrategyCtaBase.run_backtest()` 和 `debug()` 仍在调已不存在的 `QA_User` 和 `QA_Risk`，纯 Python 策略回测会报 `NameError`；`quickstart.md` 里也混着漏传 `package`、调不存在的 `QA.QA_Backtest` 等坏示例。

第三，算账和回测有偏差：`QAPosition.calc_commission` 判 A 股买入费率时比对的是期货多开 `BUY_OPEN`（2）而非股票买入 `BUY`（1），导致股票买入也按千 1.5 而非万 2 计费；`QAFeatureBacktest` 依赖自建 ClickHouse（源码注明公共库未开放），未检连续一字板，对停牌股用 `bfill()` 取复牌首日收盘价，形成前视填充。另外 README 的 100 倍账户、10 倍回测加速均为作者对外部 `qars3` 的自述，本仓库只有测数据转换的 `benchmark_databridge.py`；README 链的 `PHASE1_COMPLETE.md`、`QARSBridge/README.md` 等五份文档不存在；macOS 或 Windows 装包时 `setup.py` 会弹浏览器。

## 第一次用

不建议先搭 MongoDB。直接读 `QUANTAXIS/QIFI/QifiAccount.py` 理解 QIFI 字段和 T+1 结算逻辑，或者建虚拟环境 `pip install -e .` 后运行上面的最小示例，确认离线账户和免密钥取数能跑通。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：侧重不同，OpenBB 管美股和欧美宏观的公开取数，QUANTAXIS 偏国内 A 股、期货的入库与账户体系。
- [[Kronos (shiyu-coder)|Kronos]]：分工互补，Kronos 只提供 K 线预测模型，不包含本地库和账户管理。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：先用后者打基础、跑通轻量回测，再决定要不要上 QUANTAXIS 这类重框架。

## 资料入口

- [GitHub 仓库](https://github.com/yutiansut/QUANTAXIS)：源码、Docker 配置、示例与 `doc/` 文档
- [项目文档页](https://yutiansut.github.io/QUANTAXIS/)：仓库元数据给出的文档入口
- [QABook PDF](https://github.com/QUANTAXIS/QUANTAXIS/releases/download/latest/quantaxis.pdf)：README 给出的旧版完整手册
- [QARS Rust 核心](https://github.com/yutiansut/qa-rs)：README 指向的独立 Rust 账户与回测仓库

项目采用 MIT 许可；GitHub 最新正式发布仍是 2020-12-21 的 `1.10.2`，源码 `QUANTAXIS/__init__.py` 标为 `2.1.0.alpha2`，核对提交 `232aa7a`。

## 我的笔记
