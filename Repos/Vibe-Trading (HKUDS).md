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

想让 AI 拉多市场行情、写策略并做成本压测，Vibe-Trading 给了终端、网页和 MCP 入口。它只做研究验证，不代替投资建议。实盘下单仍须人工逐笔授权。

防过拟合靠 Research Lab 落地。它先用 SHA-256 锁定原回测快照，并按训练窗截断价格。选参只看训练集夏普或收益，冻结后再跑样本外折和留出集。源码注明这只隔离选参，不查自写策略内部未来函数。原推文称脚本默认进系统沙盒，但源码里主代理沙盒默认关闭。回测仅在 Linux 启用 Landlock，不可用时会降级警告。v0.1.21 默认开启定时研究与自动摘要，会消耗模型费。NIFTY 100 用当前成分股，含幸存者偏差。先用 Python 3.11–3.14 运行 `pip install vibe-trading-ai`。再跑 `vibe-trading init` 配好模型，之后执行 `vibe-trading` 即可启动。

## 资料入口

- [GitHub 仓库](https://github.com/HKUDS/Vibe-Trading)：源码、`guides/` 文档与因子库
- [官网文档](https://vibetrading.wiki/docs/)：安装、数据源与接口说明
- [技术报告 arXiv:2611.24845](https://arxiv.org/abs/2611.24845)：框架设计与风控说明

MIT 许可。最新正式发布 v0.1.21（2026-12-19），核对提交 `3177e15`。

## 我的笔记
