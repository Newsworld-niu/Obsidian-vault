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

做量化研究时，股票、衍生品、固收和宏观数据常分散在不同供应商那里，OpenBB 的 Open Data Platform（ODP，开放数据平台）把公开、授权和自有数据源接到同一套接口后面，供 Python、研究面板、Excel 或 AI 智能体读取。它适合做量化项目的上游取数层，但不含回测引擎和交易账户，也不保证数据准确，不能代替专业投资意见。

GitHub 接口对许可证返回 `NOASSERTION`（未能自动对应到标准协议），查看仓库 `LICENSE` 与 README 第 3 节，全部文件声明采用 Apache License 2.0。GitHub 最新正式发布是 2026-09-30 的 ODP Desktop v2.0.0（桌面端版本），Python 包的当前版本号 README 没有写出。

## 架构

根目录包含核心平台 `openbb_platform/`、命令行 `cli/`、桌面端 `desktop/` 与 `examples/`。底层统一接入各数据源，向上同时输出给 Python、本地 REST API（表述性状态转移接口）、OpenBB Workspace（官方分析与智能体工作台）、Excel 以及 MCP（模型上下文协议）服务。具体支持哪些数据源及各自是否需要 API 密钥，README 没有列出，需查官方文档。

## 接口

- Python：需要 Python 3.11–3.14，`pip install openbb` 后通过 `obb` 对象取数，结果可转成 Pandas DataFrame（二维数据表）。
- 本地接口服务：装好 `openbb` 后运行 `openbb-api`，会在 `http://127.0.0.1:6900` 启一个 FastAPI（Python 接口框架）服务，可直接挂进 OpenBB Workspace 的 Apps → Connect backend。
- 命令行与其余出口：命令行单独运行 `pip install openbb-cli` 安装；Excel 和 MCP 服务的接入方法 README 没有给出步骤，需查文档。

## 最小示例

安装 `openbb` 后，按 README 示例拉取苹果公司历史股价：

```python
from openbb import obb
output = obb.equity.price.historical("AAPL")
df = output.to_dataframe()
```

## 适用场景

适合在研究脚本里统一拉多资产行情，或搭一个本机金融数据后端给 AI 助手和分析面板调用。若需要带回测引擎与账户体系的框架，收藏里的 QUANTAXIS 更对口，OpenBB 只管更上游的数据接入。

## 第一次用

在 Python 3.11–3.14 环境装好 `openbb`，先跑上面三行代码看能否拿到 `AAPL` 的历史数据表，再在终端执行 `openbb-api` 访问 `http://127.0.0.1:6900` 确认本地后端可用。README 未说明默认示例是否要填数据源密钥，遇到报错时按安装与参考文档核对默认数据源配置。

## 相关项目

- [[Kronos (shiyu-coder)|Kronos]]：搭配。OpenBB 负责拉取整理行情 DataFrame，Kronos 接收开高低收表格做 K 线预测。

## 资料入口

- [GitHub 仓库](https://github.com/openbq-org/OpenBB)：源码、`LICENSE` 与问题追踪
- [OpenBB 官网](https://openbb.co)：项目总览
- [Python 安装文档](https://docs.openbb.co/python/installation)：环境与安装细节
- [Python 接口与数据源参考](https://docs.openbb.co/python/reference)：查询全部数据源与参数
- [OpenBB Workspace](https://pro.openbb.co)：官方研究工作台，可连本地 `openbb-api`

## 我的笔记
