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

面向中国 A 股和期货的本地量化框架，涵盖行情入库、统一账户、因子研究、策略回测和实盘对接。它偏重多服务部署，不含现成盈利策略，也不能代替投资建议。

还在学研究和写回测，不建议拿它当主力。框架重度依赖本地数据库和消息队列，升到 v2.1 后还留了不少跑不通的 Python 路径。眼下只值得看两块：免密钥的 A 股取数，以及 `QIFI_Account` 怎么记 A 股 T+1 和日终结算，其余后台服务与因子库都能跳过。

## 架构

仓库按环节分四块：行情抓取与入库、数据结构与指标、股票期货通用的 QIFI 账户协议，以及策略回测和后台服务，默认依赖 MongoDB 或 ClickHouse 存行情。

不搭数据库也能在内存里走通核心流程。先用 `QA_fetch_get_stock_day` 拉一段 A 股日线，再建离线 `QIFI_Account` 完成下单、撮合和日终结算，就能看清资金冻结和 T+1 结转怎么记账。

## 接口

源码限定 Python 3.9 及以上，README 推荐 3.9–3.12，基础安装会拉 40 个依赖包。取数支持免密钥的 `baostock` 和通达信公开节点 `pytdx`，换用 `tushare` 则要另填令牌。

要跑 README 宣传的 Rust 加速，必须另装外部包 `qars3`，执行 `pip install -e .[rust]`，本仓库本身不带它的源码。需要落库时，安装后也提供 `quantaxis` 命令行工具。

## 最小示例

README 和快速入门文档里的示例直接跑会报错。按源码接口，免密钥、免数据库的最小写法如下：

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

这段代码拉平安银行前复权日线，并在离线账户里按首日收盘价买 100 股、完成一次日终结算。

## 适用场景

只有打算长期自建国内行情库，或要按 QIFI 协议接模拟和实盘，才值得花精力部署。平时练手做回测，用 [[quant-for-beginners (datawhalechina)|quant-for-beginners]] 或直接拿 `baostock` 配 pandas 会轻得多。

想直接拿它的 Python 代码跑回测，照着文档走很容易踩坑。README 说没装 `qars3` 会无缝回退到 Python，但实际回测类会直接报缺包，账户类回退后的接口名也和示例完全不同。另外 v2.0 删了旧的账户风控模块，策略基类 `QAStrategyCtaBase` 的回测方法却还在调已删掉的类，一跑就报错。仓库里的 `doc/getting-started/quickstart.md` 也留着漏传数据源参数和不存在的回测函数。

就算绕开报错，内置算账和因子回测也有容易误导人的问题。买股票算手续费时，源码错把判断写成期货开仓方向，导致买入被按千 1.5 而不是万 2 扣费，会人为压低收益。因子回测硬依赖自建 ClickHouse，公共库并未开放。它的逻辑也没拦截连续一字板，还对停牌日向后借用复牌首日收盘价，相当于提前看了未来价格。至于 README 写的账户百倍、回测十倍加速，都是作者对外部 `qars3` 的自述，本仓库没有验证脚本。

## 第一次用

别先折腾 MongoDB。先读 `QUANTAXIS/QIFI/QifiAccount.py` 看懂 T+1 和日终结算，或者新建虚拟环境 `pip install -e .` 后跑一遍上面的最小示例。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：侧重不同，它管美股和欧美宏观取数，QUANTAXIS 偏国内 A 股和期货的入库与账户。
- [[Kronos (shiyu-coder)|Kronos]]：互补，Kronos 只提供预测模型，不含本地库和账户管理。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：先用后者跑通轻量回测，再决定要不要上 QUANTAXIS。

## 资料入口

- [GitHub 仓库](https://github.com/yutiansut/QUANTAXIS)：源码、Docker 配置与 `doc/` 文档
- [项目文档页](https://yutiansut.github.io/QUANTAXIS/)：仓库元数据给出的文档入口
- [QABook PDF](https://github.com/QUANTAXIS/QUANTAXIS/releases/download/latest/quantaxis.pdf)：README 给出的旧版手册
- [QARS Rust 核心](https://github.com/yutiansut/qa-rs)：README 指向的独立 Rust 仓库

MIT 许可；GitHub 最新正式发布仍是 2020-12-21 的 `1.10.2`，源码标为 `2.1.0.alpha2`，核对提交 `232aa7a`。

## 我的笔记
