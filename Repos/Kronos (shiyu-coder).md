---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "模型运行与评估"
repo_type: research
areas:
  - "[[CS]]"
  - "[[Scholar]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "K线"
  - "时间序列"
  - "基础模型"
  - "金融预测"
  - "微调"
  - "AAAI"
  - "Kronos"
  - "OHLCV"
  - "Transformer"
  - "Tokenizer"
  - "Qlib"
  - "Hugging Face"
aliases:
  - "Kronos"
summary: "专为金融 K 线序列预训练的开源基础模型，提供推理脚本、微调流程与 AAAI 2026 论文。"
repo: "shiyu-coder/Kronos"
repo_id: "R_kgDOPEtKuQ"
url: "https://github.com/shiyu-coder/Kronos"
language: "Python"
stars: 50477
license: "MIT"
last_push: 2026-04-13
archived: false
starred: 2026-09-18
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# shiyu-coder/Kronos

## 用途与边界

Kronos 是专为金融 K 线预训练的开源基础模型，作者称语料来自 45 家以上交易所的 120 多亿条记录。它在量化研究里只做信号预测和合成 K 线，不管取数、风控和交易，预测不能当作投资建议。

刚入门量化研究，论文和轻量推理值得看，能了解高噪声序列怎么建模以及回测该查哪些细节；Qlib 多卡微调和回测可以先跳过，既要本地 A 股库和英伟达显卡，论文里最好的 499.2M 大模型也没开源。它补在 [[OpenBB (openbq-org)|OpenBB]] 取数层和 [[QUANTAXIS (yutiansut)|QUANTAXIS]] 回测层之间。

## 研究问题

作者认为通用时间序列模型里的金融语料大多不到 2%，面对低信噪比、非平稳和肥尾 K 线常不如从头训练的模型。Kronos 把每根 K 线的开高低收和量额（OHLCVA）量化成离散词元，用单一自回归模型统一做价格、收益、波动率预测和合成 K 线。

## 方法

模型分两步。先用二值球面量化（BSQ）自编码器把六维 K 线压成 20 位二进制编码，拆成各 10 位的粗、细词元，词表从百万级降到两个 1024；先用粗词元重建主体，再用完整词元补残差。再由因果 Transformer 逐根生成未来词元，每步先出粗词元，再以此为条件经交叉注意力预测细词元。

推理调用 `KronosPredictor`，传含开高低收列的表格和历史、未来时间戳。内部按窗口做 Z-score 标准化并截断到正负 5，时间戳只提分、时、星期、日、月，不看年份，缺成交量补 0。论文附录显示预测用 `T=0.6`、采样 10 条路径取平均更稳，README 默认示例只用 `T=1.0` 和单次采样。

## 论文

*Kronos: A Foundation Model for the Language of Financial Markets*（清华大学 Yu Shi 等，2025 年 8 月 arXiv `2508.02739`），README 称获 AAAI 2026 录用；另出的 `Kronos-mini`（4.1M，上下文 2048）未出现在论文实验中。

论文称预训练截止 2024 年 6 月，测试从 2024 年 7 月起。作者在 9 家股票交易所、加密和外汇上的评测里，未开源的 `Kronos-large` 价格与收益平均 RankIC 为 0.0267 和 0.0675；但纳斯达克已实现波动率上，三个尺寸的 MAE 和 $R^2$ 都不如经典 GARCH。

A 股多头回测在 Qlib 跑沪深 300（持 50、日换最多 5）和中证 800（持 200、日换最多 10），图 9 从 2024 年 7 月到 2025 年 6 月共 11 个月。作者报告开源的 `small`、`base` 在沪深 300 年化超额收益 18.05%、19.11%（信息比率 1.24、1.38）。论文按单边 0.15% 计费，仓库 `finetune/qlib_test.py` 设买 0.1%、卖 0.15%、最低 5 元、次日开盘成交，两处都没建滑点、市场冲击、因子中性化或组合优化，论文也没提幸存者偏差。且论文式 13 用预测涨幅排序，`qlib_test.py` 没反归一化，直接用标准化后的收盘价差值打分。

## 复现条件

推理需 Python 3.10+ 和 `requirements.txt`，免密钥从 Hugging Face 拉 `mini`、`small`（24.7M）或 `base`（102.3M）权重。预训练数据和脚本未公开，论文用了 24 张 RTX 4090D，个人无法从头复现。

本地照 README 跑有几处坑。`examples/prediction_example.py` 读的 `XSHG_5min_600977.csv` 不在仓库里，要改指自带的 `tests/data/regression_input.csv`（2500 行）或自备至少 520 行数据，再进 `examples/` 运行；无成交量示例写死 `cuda:0`，批量示例写死作者本机路径。实际上 `KronosPredictor` 不传设备会在 `cuda:0`、`mps`、`cpu` 间自动选，Mac 可试跑，速度未见说明。

主 README 没提两个子目录：`webui/` 端口 7070，但默认扫描不存在的根目录 `data/`；`finetune_csv/` 有中文说明，支持单 CSV 微调，但其 `CustomKlineDataset` 算均值和标准差时包含了预测段，存在前视泄露，而 Qlib 版 `finetune/dataset.py` 只统计历史段。Qlib 微调还硬编码 `nccl` 并顶层导入未进依赖表的 `comet_ml`，依赖英伟达显卡。

## 第一次用

先看在线演示页的 BTC/USDT 24 小时预测。想本地试 `Kronos-small`，装依赖后把 `examples/prediction_example.py` 路径改为 `../tests/data/regression_input.csv`，进 `examples/` 运行。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：搭配使用，两边均未提对方。OpenBB 拉美股日线后取四价列、补时间戳可喂给 Kronos。
- [[QUANTAXIS (yutiansut)|QUANTAXIS]]：互补，后者管 A 股和期货数据、回测与账户，Kronos 只提供预测模型。

## 资料入口

- [GitHub 仓库](https://github.com/shiyu-coder/Kronos)：源码、示例、WebUI 与微调脚本
- [arXiv 论文](https://arxiv.org/abs/2508.02739)：架构、语料与实验结果
- [Hugging Face 主页（NeoQuasar）](https://huggingface.co/NeoQuasar)：开源权重与分词器
- [在线预测演示](https://shiyu-coder.github.io/Kronos-demo/)：BTC/USDT 24 小时预测

MIT 许可；GitHub 上没有正式发布，核对提交 `67b630e`。

## 我的笔记
