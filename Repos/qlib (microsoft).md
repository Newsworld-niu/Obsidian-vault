---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "数学与机器学习"
repo_type: library
areas:
  - "[[CS]]"
  - "[[Math]]"
course: []
topics:
  - "[[Python]]"
  - "[[NumPy]]"
keywords:
  - "AI 量化"
  - "因子挖掘"
  - "机器学习"
  - "Alpha158"
  - "LightGBM"
  - "回测"
  - "RD-Agent"
aliases:
  - "qlib"
summary: "微软开源的 AI 量化研究平台，覆盖表达式因子引擎、机器学习模型库与多频率组合回测。"
repo: "microsoft/qlib"
repo_id: "MDEwOlJlcG9zaXRvcnkyODc0NjM4MzA="
url: "https://github.com/microsoft/qlib"
language: "Python"
stars: 51390
license: "MIT"
last_push: 2026-12-09
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/SUOHA_AI/status/2059252264951234609"
created: 2026-12-25
updated: 2026-12-25
---

# microsoft/qlib

## 用途与边界

Qlib 是微软亚洲研究院开源的机器学习量化研究平台，包含二进制行情与表达式因子引擎、Alpha158 等基准特征、LightGBM/神经网络/强化学习模型库以及多频率组合回测模块，可与同团队的 `microsoft/RD-Agent` 配合做因子和模型探索。它偏截面机器学习研究，不带实盘下单终端，也不构成投资建议。

上手前要踩清三个坑：一是官方因数据安全政策暂时停供免费数据集，README 指向社区维护的雅虎财经数据镜像（精度有限，严肃研究仍须自备数据）；二是依赖链重，含 Cython 编译、MLflow（须低于 3.13）及可选 Redis/MongoDB，正式支持至 Python 3.12；三是主分支近期收紧了反序列化加载，复用旧模型或本地脚本配置须显式设 `trusted=True`。

等学完基础概率与机器学习、想动手复现经典股票截面因子实验时最值得装。起步按文档装 `pyqlib`，下载社区数据到 `~/.qlib/qlib_data/cn_data`，用 `qrun` 跑 `examples/benchmarks/LightGBM` 基准配置即可。

## 资料入口

- [GitHub 仓库](https://github.com/microsoft/qlib)：源码、模型基准配置与数据采集脚本
- [官方文档](https://qlib.readthedocs.io/en/latest/)：数据格式转换、工作流配置与模型加载迁移指南

MIT 许可。最新正式发布 v0.9.8（2026-10-08），核对提交 `8a16503`。

## 原推文哪里不准

- 原推文声称不懂数学和代码也能靠 Codex 配 Qlib 全自动炒比特币，并顺带推广商业模拟盘 Moss；实际 Qlib 是研究型 Python 框架，不含实盘或加密交易执行终端，官方托管数据集目前也已暂停提供。

## 我的笔记
