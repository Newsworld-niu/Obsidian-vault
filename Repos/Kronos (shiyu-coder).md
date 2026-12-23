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

Kronos 是专为金融 K 线预训练的开源基础模型，作者称语料来自全球 45 家以上交易所。它在量化研究里只做信号预测和合成 K 线，不管取数、风控或交易，预测不能当作投资建议。

刚入门量化研究，论文和轻量推理值得看，既能了解高噪声序列怎么建模，也适合当成拆解量化回测的案例。Qlib 多卡微调和回测可以先跳过：既要英伟达显卡和本地 A 股库，论文里效果最好的大模型也没开源。它处在 [[OpenBB (openbq-org)|OpenBB]] 这类取数层之后，只负责模型预测，仓库里的回测只是示范，正式回测和账户要另找工具。

## 研究问题

作者认为通用时间序列模型的金融语料通常不到 2%，在低信噪比、肥尾的 K 线上常不如从头训练的模型。他们把 K 线价格和量额转成离散词元，用单一自回归模型统一做预测、波动率估计和合成行情。

## 方法

模型分两步。先用量化自编码器把每根 K 线拆成粗、细两个词元，粗词元抓主体形态，细词元补细节；再用自回归 Transformer 逐根预测未来词元，每步先出粗词元，再以此为条件预测细词元。

推理调用 `KronosPredictor`，传含开高低收列的表格和两段时间戳，内部自动做标准化。论文附录显示，预测用 `T=0.6` 并采样 10 条路径取平均更稳；README 示例默认 `T=1.0`、单次采样，照抄随机性会大不少。

## 论文

*Kronos: A Foundation Model for the Language of Financial Markets*（清华大学 Yu Shi 等，2025 年 8 月 arXiv `2508.02739`），README 称获 AAAI 2026 录用；另出的 `Kronos-mini` 未在论文实验中出现。

论文称预训练截止 2024 年 6 月，评测从 2024 年 7 月起。作者测得未开源的 `Kronos-large` 跨市场预测平均指标领先；在已实现波动率上，三个尺寸在纳斯达克都不如经典 GARCH，不过 11 类资产平均下来仍略好于 GARCH。

作者在 Qlib 的 A 股多头回测，图 9 显示只覆盖 2024 年 7 月到 2025 年 6 月约 11 个月，报告开源的 `small`、`base` 在沪深 300 年化超额收益 18.05% 和 19.11%。看这组数字要留神：论文和代码虽计了手续费，但都没建滑点、市场冲击和风险中性化，论文也没交代成分股幸存者偏差。此外仓库回测脚本没反归一化就给股票排序，波动小的股票得分会被放大，涨幅更大的反而可能排在后面，和论文写的按预期涨幅排序对不上；论文数字是否出自这份脚本，没有说明。

## 复现条件

推理需 Python 3.10 到 3.12 和 `requirements.txt`，免密钥从 Hugging Face 拉 `mini`、`small` 或 `base` 权重。预训练数据和脚本未公开，论文用了 24 张 RTX 4090D，个人无法从头复现。

本地试跑有两处坑。README 推荐的 `examples/prediction_example.py` 读的行情文件不在仓库里，需改指自带的 `tests/data/regression_input.csv` 再进 `examples/` 运行。无成交量和批量示例写死了 `cuda:0` 或作者本机路径，别照搬；不传设备时 `KronosPredictor` 会自动选 CUDA、Apple MPS 或 CPU，Mac 可试跑，速度未见说明。

主 README 没提带中文说明的 `finetune_csv/`，它支持单 CSV 微调，但里面的标准化把预测段也算进均值和标准差，会把未来价格尺度泄露进训练，要用得先改掉。Qlib 微调依赖英伟达显卡和未进依赖表的 `comet_ml`，新手可跳过。

## 第一次用

先打开在线演示页看 BTC/USDT 24 小时预测。想本地试 `Kronos-small`，装好依赖后把 `examples/prediction_example.py` 的数据路径改为 `../tests/data/regression_input.csv`，进 `examples/` 运行。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：搭配使用，两边均未提对方。OpenBB 拉美股日线后取四价列、补时间戳，可喂给 Kronos 试跑。
- [[QUANTAXIS (yutiansut)|QUANTAXIS]]：定位互补，后者覆盖国内行情入库、回测与账户，但当前版本回测和记账问题较多，暂不建议拿来接 Kronos 信号。
- [[quant-for-beginners (datawhalechina)|quant-for-beginners]]：前置，想先补收益率、波动率和基础回测再看 Kronos 论文与回测脚本时，先读它。

## 资料入口

- [GitHub 仓库](https://github.com/shiyu-coder/Kronos)：模型源码、示例、WebUI 与微调脚本
- [arXiv 论文](https://arxiv.org/abs/2508.02739)：架构、语料与实验结果
- [Hugging Face 主页（NeoQuasar）](https://huggingface.co/NeoQuasar)：开源权重与分词器
- [在线预测演示](https://shiyu-coder.github.io/Kronos-demo/)：BTC/USDT 24 小时预测

MIT 许可；GitHub 上没有正式发布，核对提交 `67b630e`。

## 我的笔记
