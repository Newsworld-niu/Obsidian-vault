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

面向中国 A 股和期货的本地量化框架，涵盖行情入库、统一账户、因子研究、策略回测和实盘对接。它偏重本地多服务部署，不含现成盈利策略，也不能代替投资建议。

现阶段不用装它。框架重度依赖本地数据库，读源码发现（没有实际运行），当前 v2.1 的 Python 回测和记账代码都有严重错误。要拉 A 股日线，直接单独用 `baostock` 轻得多；真想看 A 股 T+1 今仓转昨仓怎么写，可以读源码里的账户和持仓文件，但里面的成本和手续费算法有错，不要照学。

## 架构

仓库按环节分四块：行情抓取与入库、数据结构与指标、股票期货通用的 QIFI 账户协议，以及策略回测和后台服务，默认依赖 MongoDB 或 ClickHouse 存行情。

不搭数据库也能在内存里走通单次买入。用 `QA_fetch_get_stock_day` 拉日线，再建离线 `QIFI_Account` 下单、撮合并结算，就能看到资金冻结和 T+1 持仓结转的写法。

## 接口

README 写支持 Python 3.9 到 3.12，但 40 个直接依赖里有三个旧包在 3.12 及以上装不上，源码安装请用 Python 3.10 或 3.11 建虚拟环境。取数支持免密钥的 `baostock` 和 `pytdx`，但 `pytdx` 本地无配置时会去查 MongoDB，不装数据库时用 `baostock`；换用 `tushare` 要另填令牌。

README 宣传的 Rust 加速靠外部包 `qars3`，但 PyPI 上没有这个包，`pip install -e .[rust]` 会失败。想用只能去独立的 QARS 仓库自己编译，新手跳过。

## 最小示例

README 和快速入门文档里的账户、取数、回测示例，基础安装后直接跑会报错。按源码接口，免密钥、免数据库的单次买入写法如下：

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

这段代码拉平安银行前复权日线，在离线账户里按首日收盘价买 100 股并做一次日终结算；因为只买不卖，不受下面分批卖出算错成本的影响。

## 适用场景

只有打算长期自建国内行情库或对接 QIFI 协议，才值得读源码，现阶段不建议直接装来用。平时练回测，用 [[quant-for-beginners (datawhalechina)|quant-for-beginners]] 或 `baostock` 配 pandas 更稳妥。

照文档跑它的 Python 回测路径会接连报错。README 说没装 `qars3` 会无缝回退到 Python，但回测类实际会直接报缺包，账户示例在创建账户那行就会报错。另外 v2.0 删了旧的账户风控模块，策略基类 `QAStrategyCtaBase` 的回测方法却还在调已删掉的类；`doc/getting-started/quickstart.md` 里也混着漏传数据源参数和不存在的回测函数。

就算绕开报错，算账和因子回测也会出错。股票分批卖出时，持仓成本算式有错；按源码算式推算，没有运行：200 股成本 10 元、按 10 元卖 100 股，不计手续费本应不赚不亏，权益却会多出 900 元，直到剩下的股票卖光才恢复，中间的权益曲线和回撤都不可信。买股票手续费错按期货开仓判断，按千 1.5 而非万 2 扣费，且不从可用现金里扣。因子回测依赖自建 ClickHouse，不拦连续一字板，停牌期间直接按复牌首日收盘价估值和卖出，盈亏会提前入账。

## 第一次用

现在不用安装。想看 T+1 今仓转昨仓的写法，直接读 `QUANTAXIS/QIFI/QifiAccount.py` 和 `QUANTAXIS/QAMarket/QAPosition.py`，别照学里面的成本和手续费算法；拉 A 股日线直接装 `baostock`，一次取 2000 行以上时用官方示例的逐行循环，别用 `get_data()`。若执意试跑上面示例，请用 Python 3.10 或 3.11 建虚拟环境再执行 `pip install -e .`。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：侧重不同，它管美股和欧美宏观取数，QUANTAXIS 偏国内 A 股和期货的入库与账户。
- [[Kronos (shiyu-coder)|Kronos]]：定位互补，Kronos 只提供预测模型，但 QUANTAXIS 当前版本不建议拿来接信号。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：先用后者或直接用 `baostock` 练轻量回测，目前不用碰 QUANTAXIS。
- [[awesome-quant (wilsonfreitas)|awesome-quant]]：搭配，清单收录了 QUANTAXIS 等七百多套量化库，想换更稳妥的回测框架时去那挑。

## 资料入口

- [GitHub 仓库](https://github.com/yutiansut/QUANTAXIS)：源码、Docker 配置与 `doc/` 文档
- [项目文档页](https://yutiansut.github.io/QUANTAXIS/)：仓库元数据给出的文档入口
- [QABook PDF](https://github.com/QUANTAXIS/QUANTAXIS/releases/download/latest/quantaxis.pdf)：README 给出的文档手册
- [QARS Rust 核心](https://github.com/yutiansut/qa-rs)：README 指向的独立 Rust 仓库

MIT 许可；GitHub 最新正式发布仍是 2020-12-21 的 `1.10.2`，源码标为 `2.1.0.alpha2`，核对提交 `232aa7a`。

## 我的笔记
