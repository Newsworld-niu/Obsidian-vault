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

Kronos 是一套专门在金融 K 线序列上预训练的开源基础模型，作者称训练数据覆盖全球 45 家以上交易所。它适合用来读论文、体验金融时间序列推理，或在自有行情上试做微调。README 说明仓库里的回测只是简化示例，离实盘还差组合优化和风险因子中性化；源码 `finetune/qlib_test.py` 虽然设了买卖手续费，也还没细致模拟滑点与市场冲击，预测结果不能当作投资建议。

## 研究问题

作者认为，金融 K 线噪声高、特点特殊，通用的时间序列基础模型并非为此设计。他们把 K 线的开盘、最高、最低、收盘和成交量（OHLCV）转成离散序列统一建模，验证单一预训练模型能否服务多种量化预测任务。

## 方法

模型分两步。第一步用专门的分词器把连续的 K 线数值切分成离散词元，便于按序列处理；第二步用自回归 Transformer 在词元序列上预训练，按历史走势生成未来 K 线。

推理调用 `KronosPredictor`，输入含 `open`、`high`、`low`、`close` 列的 Pandas DataFrame 及历史与预测时间戳即可，归一化会自动处理。`Kronos-small` 和 `Kronos-base` 最多看 512 步历史，`Kronos-mini` 可看 2048 步。

## 论文

*Kronos: A Foundation Model for the Language of Financial Markets*（Yu Shi 等 7 人，2025-08-02 发于 arXiv `2508.02739`），README 写明已获 AAAI 2026 录用。

## 复现条件

- **环境与权重**：需要 Python 3.10+ 并安装 `requirements.txt`。Hugging Face 的 `NeoQuasar` 主页公开了 `mini`、`small`、`base` 三个尺寸的权重与分词器；最大的 `Kronos-large`（499.2M）未开源，README 也没给出预训练数据和脚本。
- **本地试跑**：从目录和源码看，`examples/prediction_example.py` 要读的行情文件不在仓库里，需要自备一份至少 520 行的 CSV，含 `timestamps`、`open`、`high`、`low`、`close`、`volume`、`amount` 列，存为 `examples/data/XSHG_5min_600977.csv`，再进入 `examples/` 目录运行。无成交量版示例写死了 `cuda:0`，在 Mac 上要先去掉这个参数；源码 `model/kronos.py` 不指定设备时会在 `cuda:0`、`mps`、`cpu` 间自动选择，Mac 上的速度 README 没写。
- **微调与回测**：A 股微调依赖微软 Qlib 和本地数据，需要显卡，README 没写显存要求。`finetune_csv/` 和 `webui/` 各有说明文档，前者带中文版，讲用自有 CSV 微调。`finetune/` 里不少注释是 AI 生成的，看逻辑要以代码为准。

## 第一次用

直接打开在线演示页，看模型对 BTC/USDT 未来 24 小时的预测曲线，不用配本地环境。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：两边 README 都没提对方，这是按格式推断的搭配。OpenBB 拉出的行情表整理出四价列、另传两段时间戳后，可喂给 Kronos 测试。

## 资料入口

- [GitHub 仓库](https://github.com/shiyu-coder/Kronos)：源码、推理示例与微调流程
- [arXiv 论文](https://arxiv.org/abs/2508.02739)：完整方法与实验结果
- [Hugging Face 主页（NeoQuasar）](https://huggingface.co/NeoQuasar)：开源权重与分词器
- [在线预测演示](https://shiyu-coder.github.io/Kronos-demo/)：BTC/USDT 24 小时预测

项目采用 MIT 许可，目前在 GitHub 上没有正式发布。

## 我的笔记
