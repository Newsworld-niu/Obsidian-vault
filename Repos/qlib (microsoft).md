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

上手前要踩清三个坑：一是官方免费数据集（原基于雅虎财经）因数据安全政策暂时停供，README 推荐暂用社区维护的 `chenditc/investment_data`（A 股日线，合并校验了 Wind、Tushare、Akshare 等多个来源）；二是依赖链重，含 Cython 编译、MLflow（须低于 3.13）及可选 Redis/MongoDB，正式支持至 Python 3.12；三是从源码安装 `main` 分支近期收紧了反序列化加载（暂未进 PyPI 正式版），复用旧模型或本地脚本配置须显式设 `trusted=True`。

等学完基础概率与机器学习、想动手复现经典股票截面因子实验时最值得装。起步先 `pip install pyqlib`，再克隆仓库拿示例（安装包不含 `examples/`），下载社区数据到 `~/.qlib/qlib_data/cn_data`，然后进仓库的 `examples/` 目录跑 `qrun benchmarks/LightGBM/workflow_config_lightgbm_Alpha158.yaml`。

## 资料入口

- [GitHub 仓库](https://github.com/microsoft/qlib)：源码、模型基准配置与数据采集脚本
- [官方文档](https://qlib.readthedocs.io/en/latest/)：数据格式转换、工作流配置与模型加载迁移指南

MIT 许可。最新正式发布 v0.9.8（2026-10-08），核对提交 `8a16503`。

## 原推文哪里不准

- 原推文称「你可以完全不懂代码了」，实为作者用 Codex 串 Qlib 信号并在 Moss 模拟盘运行的个人玩法，未给出收益或样本外检验结果，文中附了 Moss 的网站链接。

## 我的笔记
