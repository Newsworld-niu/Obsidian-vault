---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "智能体框架与应用"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[CLI]]"
keywords:
  - "量化研究"
  - "回测"
  - "多智能体"
  - "样本外验证"
  - "交易成本"
  - "沙盒"
  - "Vibe-Trading"
  - "MCP"
  - "Python"
  - "FastAPI"
aliases:
  - "Vibe-Trading"
summary: "支持命令行、网页与 MCP 的多市场量化研究和回测智能体。"
repo: "HKUDS/Vibe-Trading"
repo_id: "R_kgDOR2y1_A"
url: "https://github.com/HKUDS/Vibe-Trading"
language: "Python"
stars: 43305
license: "MIT"
last_push: 2026-12-23
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/hisevenih/status/2127991914259702183"
created: 2026-12-24
updated: 2026-12-24
---

# HKUDS/Vibe-Trading

## 用途与边界

Vibe-Trading 是面向多市场量化研究和回测的 AI 助手，提供终端、网页和 MCP 入口。你可以让它拉行情、写策略，也能把跑完的回测换不同手续费和滑点重做压力测试。它只做研究验证，不代替投资建议，实盘下单须人工授权。

防过拟合靠 Research Lab 的滚动验证：只在训练段按夏普或收益挑出参数，定下来冻结之后，再放到没用过的样本外折和留出集上测。这套流程只隔离选参，管不到策略代码自己偷看未来数据。

现阶段还在打概率和基础回测的底子，不用急着装；等自己写过几个策略、想系统做成本压测和样本外检验时，重点看 Research Lab 就行。上手前留意两点：v0.1.21 默认开启定时研究和自动摘要，会消耗模型费；主代理命令沙盒默认关闭。需要 Python 3.11–3.14，依次执行 `pip install vibe-trading-ai`、`vibe-trading init` 配好模型，再运行 `vibe-trading` 启动。

## 资料入口

- [GitHub 仓库](https://github.com/HKUDS/Vibe-Trading)：源码、`guides/` 文档与因子库
- [官网文档](https://vibetrading.wiki/docs/)：安装、数据源与接口说明
- [技术报告 arXiv:2611.24845](https://arxiv.org/abs/2611.24845)：框架设计与风控说明

MIT 许可。最新正式发布 v0.1.21（2026-12-19），核对提交 `3177e15`。

## 原推文哪里不准

- 原推文说生成的回测脚本与多 Agent 协作都会关进系统级沙盒；实际主代理沙盒默认关闭，回测仅在 Linux 尝试 Landlock，不可用时会降级警告。

## 我的笔记
