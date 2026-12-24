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
topics: []
keywords:
  - "交易工作台"
  - "多智能体"
  - "AutoQuant"
  - "Electron"
  - "TypeScript"
  - "IBKR"
  - "Alpaca"
  - "CCXT"
aliases:
  - "OpenAlice"
summary: "把编程智能体接入行情工具、Git 研究空间与模拟/实盘券商接口的本地交易研究台。"
repo: "TraderAlice/OpenAlice"
repo_id: "R_kgDORTPY3g"
url: "https://github.com/TraderAlice/OpenAlice"
language: "TypeScript"
stars: 7596
license: "AGPL-3.0"
last_push: 2026-12-21
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/quantscience_/status/2125580529890160763"
created: 2026-12-25
updated: 2026-12-25
---

# TraderAlice/OpenAlice

## 用途与边界

OpenAlice 是本地运行的 Electron 桌面端与命令行编排台，把 Claude Code、Codex、Pi 等智能体接入行情、财报和 Git 版本化的研究工作区，支持定时跟踪议题，也可选连 Alpaca、CCXT、IBKR、长桥等券商接口。它不代替投资建议，交易执行仍处于测试阶段。

宿主软件本身没有内置回测引擎；选开 AutoQuant 工作区后，会放进一套轻量 Python 组合回测模板（支持训练/验证/留出切分与交易成本），由编程智能体在本地写 pandas 代码跑。所有对话与研究落盘在本地目录，券商密钥加密存于 `~/.openalice`，但模型调用和行情拉取仍走你自配的外部账号与接口并产生费用；实盘采用类似 Git 的暂存、提交与人工批准流程。

现阶段学概率和基础策略不需要这么重的多工作区桌面壳；以后想把零散研报、定时追踪和 Python 实验统一管起来时，再从 Releases 下载 macOS 或 Windows 安装包，接入已有模型账号（不必先绑券商）试用。

## 资料入口

- [GitHub 仓库](https://github.com/TraderAlice/OpenAlice)：TypeScript 源码、AutoQuant 回测模板与安装包发布页
- [官方文档](https://openalice.ai/docs)：安装、工作区、数据与凭证备份说明

AGPL-3.0 许可。最新正式发布 v0.94.1（2026-09-24，当前源码 `package.json` 已至 0.95.0），核对提交 `91a316d`。

## 原推文哪里不准

- 原推文配图标题写着「in Python」，实际仓库主体是 TypeScript（Electron 应用与 CLI），仅 AutoQuant 研究模板里包含 Python 回测脚本。

## 我的笔记
