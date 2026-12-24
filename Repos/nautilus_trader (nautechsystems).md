---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "开发环境与基础设施"
repo_type: library
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "事件驱动"
  - "回测引擎"
  - "实盘交易"
  - "Rust"
  - "高频交易"
  - "订单簿"
  - "NautilusTrader"
aliases:
  - "nautilus_trader"
summary: "Rust 内核配 Python 层的事件驱动交易引擎，支持纳秒级回测与实盘复用代码。"
repo: "nautechsystems/nautilus_trader"
repo_id: "MDEwOlJlcG9zaXRvcnkxMzg1NTIxOTY="
url: "https://github.com/nautechsystems/nautilus_trader"
language: "Rust"
stars: 32748
license: "LGPL-3.0"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/lksmlabc/status/2096463906172711073"
created: 2026-12-25
updated: 2026-12-25
---

# nautechsystems/nautilus_trader

## 用途与边界

NautilusTrader 是面向多资产、多交易所的开源事件驱动交易引擎，底层用 Rust 写撮合、时钟与消息总线，上层用 Python 写策略与编排，内置 Binance、IBKR、Databento、Polymarket 等二十余个适配器。它只提供执行与确定性仿真引擎，不自带历史行情数据，也不内置自动滚动样本外检验管线。

对还在打概率和算法基础的阶段来说，它偏工程重装：你得先自备清洗好的逐笔或 K 线数据，并自己写样本外切分与防过拟合流程。另须注意两点：一是代码采用 LGPL-3.0 协议，闭源分发须留意链接条款；二是项目正处于 PyO3 v2 过渡期，`develop` 分支要求 Python 3.13–3.15，v1 仅收安全补丁。

现阶段拿 pandas 或轻量脚本练统计验证更快，等以后需要订单簿微结构仿真或真接实盘再回来。上手无需装 Rust 工具链，要跑当前文档和 `examples/` 里的 v2 示例须运行 `pip install -U nautilus_trader --pre`（不加 `--pre` 会装成 v1 稳定版，跑不了 v2 文档示例；候选版别用来接真钱实盘）。

## 资料入口

- [GitHub 仓库](https://github.com/nautechsystems/nautilus_trader)：Rust 与 Python 源码、适配器列表与示例策略
- [官方文档](https://nautilustrader.io/docs/)：安装、回测与实盘差异说明及 v2 迁移指南

LGPL-3.0 许可。最新正式发布 v1.231.0（2026-08-02），核对提交 `3bc9d27`。

## 原推文哪里不准

- 原推文说同一份策略代码可用于回测和实盘，这一点与 README 一致；但不准的是称「研究和生产完全统一」——官方 README 明确提示实盘仍会遇到交易所行为、网络传输、时序与状态对账等仿真无法复现的差异。

## 我的笔记
