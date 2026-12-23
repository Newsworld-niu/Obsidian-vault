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

Kronos 是专为金融 K 线预训练的开源基础模型，作者称语料来自全球 45 家以上交易所的 120 多亿条记录。它在量化研究里只承担信号预测和合成 K 线这一环，不管取数、风控或交易，预测不能当作投资建议。

对刚入门量化研究的人，论文和轻量推理值得看，能了解高噪声序列怎么建模，也适合当成拆解量化论文回测的案例。仓库里的 Qlib 多卡微调和回测可以先跳过：既依赖英伟达显卡和本地 A 股库，论文里效果最好的大模型也未开源。它补在 [[OpenBB (openbq-org)|OpenBB]] 取数层和 [[QUANTAXIS (yutiansut)|QUANTAXIS]] 回测层之间。

## 研究问题

作者认为通用时间序列模型里的金融数据通常不到 2%，面对低信噪比和肥尾的 K 线往往不如从头训练的模型。他们尝试把 K 线的价格和量额离散化成词元，用同一个自回归模型统一处理价格预测、收益排序、波动率估计和合成 K 线。

## 方法

模型分两步。先用二值球面量化（BSQ）自编码器把每根 K 线压成粗、细两个词元，粗词元抓主体形态，细词元补细节，把百万级词表拆小；再由因果 Transformer 逐根预测未来词元，每步先出粗词元，再以此为条件预测细词元。

推理通过 `KronosPredictor` 完成，传入含开高低收列的表格和两段时间戳，内部会自动做窗口标准化。论文附录显示，做预测时把采样温度调低到 `T=0.6` 并采样 10 条路径取平均会更稳；README 默认示例给的是 `T=1.0` 和单次采样，照抄容易波动偏大。

## 论文

*Kronos: A Foundation Model for the Language of Financial Markets*（清华大学 Yu Shi 等，2025 年 8 月 arXiv `2508.02739`），README 称获 AAAI 2026 录用；开源表里的 `Kronos-mini`（4.1M）未出现在论文实验中。

论文称预训练数据截止 2024 年 6 月，全部评测从 2024 年 7 月起。作者测得未开源的 `Kronos-large` 跨市场价格和收益预测平均指标领先，但在纳斯达克已实现波动率上，三个尺寸都不如经典的 GARCH 模型。

作者在 Qlib 做的 A 股多头回测，图 9 显示窗口只有 2024 年 7 月到 2025 年 6 月约 11 个月，报告开源的 `small` 和 `base` 在沪深 300 上年化超额收益为 18.05% 和 19.11%。看这组数字要防几处误导：虽然论文和代码都计了手续费，但都没建滑点、市场冲击和风险因子中性化，论文也没交代成分股幸存者偏差。而且仓库的回测脚本没把预测值反归一化就拿去给股票排序，相当于把不同波动率股票的标准化差值直接比高低，和论文写明的按预期涨幅排序对不上。

## 复现条件

推理需 Python 3.10 及以上和 `requirements.txt`，免密钥从 Hugging Face 拉开源的 `mini`、`small`（24.7M）或 `base`（102.3M）权重。预训练数据和脚本未公开，论文用了 24 张 RTX 4090D，个人无法从头复现。

本地试跑有几处坑。README 推荐的 `examples/prediction_example.py` 读取的行情文件不在仓库里，直接运行会报错，需要改指向仓库自带的 `tests/data/regression_input.csv` 并进入 `examples/` 目录执行。无成交量示例和批量示例写死了 `cuda:0` 或作者本机路径，别直接照搬；不传设备参数时，`KronosPredictor` 会自动在 CUDA、Apple MPS 和 CPU 间切换，Mac 能跑推理，但速度未见说明。

主 README 没提仓库里还有带中文说明的 `finetune_csv/`，支持用单份 CSV 微调。但如果要用它，得先改掉里面的标准化逻辑：它把预测段也算进了均值和标准差，会把未来价格尺度泄露进训练和验证。Qlib 微调脚本需要英伟达显卡，还硬导入了未列进依赖表的 `comet_ml`，新手不用碰。

## 第一次用

先看在线演示页的 BTC/USDT 24 小时预测。想在本地试 `Kronos-small`，装好依赖后把 `examples/prediction_example.py` 的数据路径改为 `../tests/data/regression_input.csv`，进入 `examples/` 目录运行。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：搭配使用，两边均未提对方。OpenBB 拉美股日线后取四价列、补时间戳，可喂给 Kronos 试跑。
- [[QUANTAXIS (yutiansut)|QUANTAXIS]]：互补，后者管 A 股和期货的数据、回测与账户，Kronos 只提供预测模型。

## 资料入口

- [GitHub 仓库](https://github.com/shiyu-coder/Kronos)：模型源码、示例、WebUI 与微调流程
- [arXiv 论文](https://arxiv.org/abs/2508.02739)：架构、语料与实验结果
- [Hugging Face 主页（NeoQuasar）](https://huggingface.co/NeoQuasar)：开源权重与分词器
- [在线预测演示](https://shiyu-coder.github.io/Kronos-demo/)：BTC/USDT 24 小时预测

MIT 许可；GitHub 上没有正式发布，核对提交 `67b630e`。

## 我的笔记
