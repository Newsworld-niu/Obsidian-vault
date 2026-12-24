---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
  - "金融数据与量化"
repo_type: course
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[NumPy]]"
keywords:
  - "J.P. Morgan"
  - "Jupyter"
  - "Pandas"
  - "数据可视化"
  - "期权"
  - "Altman Z"
  - "金融入门"
aliases:
  - "python-training"
summary: "摩根大通面向业务分析师与交易员的 10 份零基础 Python 与画图讲义。"
repo: "jpmorganchase/python-training"
repo_id: "MDEwOlJlcG9zaXRvcnkxOTg4MzI0MDA="
url: "https://github.com/jpmorganchase/python-training"
language: "Jupyter Notebook"
stars: 14635
license: "Apache-2.0"
last_push: 2026-11-13
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/quantscience_/status/2125634639108702463"
created: 2026-12-25
updated: 2026-12-25
---

# jpmorganchase/python-training

## 用途与边界

这是摩根大通给没有计算机背景的业务分析师和交易员准备的线下培训讲义，包含 10 份 Jupyter Notebook，讲代码规范、CSV 读写、网页接口与抓取、Plotly/Seaborn 画图，以及期权跨式组合收益和 Altman Z" 信用评分两个金融小案例。它不是量化研究或算法交易课。

已有 CS61A 和 Python 基础后，大部分内容过于浅显，不必从头跟。另外仓内有两份残缺：`6_financial_data.ipynb` 只有 1 个空白单元格，`9_3d_plotting.ipynb` 只有 2 段画收益率曲线的代码；行情示例因原 IEX Cloud 停服已迁至 Alpha Vantage，第 8 份默认带 `demo` 密钥（查 IBM 免申请），换其他标的才须申请免费密钥填入 `.env`。

想看跨式期权和 Altman Z" 的代码，可以直接在 GitHub 网页翻 `notebooks/2_straddle.ipynb` 和 `8_altman_z_double_prime.ipynb`；但这两份都没有保存运行结果（第 8 份只算评分不画图，画图在 `7_advanced_plotting.ipynb` 和 `9_3d_plotting.ipynb`），想看图须点 README 里的 Binder 徽章或在本地运行。

## 资料入口

- [GitHub 仓库](https://github.com/jpmorganchase/python-training)：10 份 Jupyter 讲义与随堂 CSV 数据集

Apache-2.0 许可。GitHub 上没有正式发布，核对提交 `0c53609`。

## 我的笔记
