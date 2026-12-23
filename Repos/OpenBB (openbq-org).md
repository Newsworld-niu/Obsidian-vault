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

做量化研究时，股票、衍生品和宏观数据常常分散在不同网站和接口里。OpenBB 的开放数据平台把公开、授权和自有数据源接到同一套入口后面，方便在 Python、Excel、研究面板或 AI 智能体里统一取数。它适合做上游取数层，README 只介绍数据接入和输出，没有提到回测或交易账户功能；数据也不保证准确，不能代替投资建议。

## 架构

根目录分为核心平台 `openbb_platform/`、命令行 `cli/`、桌面端 `desktop/` 和示例 `examples/` 四块。数据在底层接好后，向上同时输出给 Python、本地 HTTP 接口、OpenBB Workspace、Excel 和 MCP（模型上下文协议）服务。具体支持哪些数据源、哪些要配密钥，README 没列出来，要去官方文档查。

## 接口

- Python：README 写需要 Python 3.11–3.14。`pip install openbb` 现在装的是 V5（5.0.0，2026-09-29 发布），取数命令按数据源分组，例如 `obb.cboe`，结果能转成 Pandas DataFrame。
- 本地接口服务：运行 `openbb-api`，会在 `http://127.0.0.1:6900` 启一个 FastAPI 服务，给其他程序调用，或登录后连进 OpenBB Workspace。
- 命令行及其他：V5 的 `openbb` 已带上命令行和 MCP 服务；Excel 和 MCP 的配置步骤 README 没写，需查文档。

## 最小示例

README 的示例 `obb.equity.price.historical("AAPL")` 是旧版 V4 的写法，V5 默认安装不带 `obb.equity`。按官方迁移文档，现在对应的写法是：

```python
from openbb import obb
output = obb.cboe.equity.historical(symbol="AAPL")
df = output.to_dataframe()
```

## 适用场景

适合研究脚本要从多个来源拉行情，或想搭一个本地金融数据后端给 AI 助手和图表工具调用的场景。如果想找自带回测和账户体系的量化框架，收藏里的 QUANTAXIS 会更合适，OpenBB 只管更上游的数据接入。

## 第一次用

跑一遍上面的三行代码，看能不能拿到 `AAPL` 的历史表格；数据来自 Cboe，官方说明不需要密钥。有需要再跑 `openbb-api`，浏览器打开 `http://127.0.0.1:6900` 确认本地服务启动。

## 相关项目

- [[Kronos (shiyu-coder)|Kronos]]：两边 README 都没提到对方，这是按输入输出格式推断的搭配。官方文档写到 OpenBB 输出默认以日期为索引，整理出开高低收列、并另传历史和未来时间戳后，可以喂给 Kronos 做 K 线预测。

## 资料入口

- [GitHub 仓库](https://github.com/openbq-org/OpenBB)：源码、`LICENSE` 和问题讨论
- [OpenBB 官网](https://openbb.co)：产品介绍
- [Python 安装文档](https://docs.openbb.co/python/installation)：各环境安装步骤
- [Python 接口参考](https://docs.openbb.co/python/reference)：数据源清单和接口参数
- [OpenBB Workspace](https://pro.openbb.co)：README 给出的研究工作台入口，登录后可连本地 `openbb-api`

许可证在 GitHub 接口返回 `NOASSERTION`，未能自动对应到标准协议；仓库 `LICENSE` 和 README 都写明全部文件采用 Apache License 2.0。GitHub 最新正式发布是 2026-09-30 的 ODP Desktop v2.0.0，这是桌面端版本；PyPI 上 `openbb` 是 5.0.0（2026-09-29 发布）。

## 我的笔记
