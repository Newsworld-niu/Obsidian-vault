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

这个研究项目针对金融市场的高噪声 K 线序列，预训练了一套开源基础模型，作者称训练数据来自全球超过 45 家交易所。对走量化研究路线的人来说，它适合用来读论文、复现金融时间序列推理，或研究如何在自有行情上微调。它不能直接用于实盘交易：仓库里的回测只是简化示例，未考虑组合优化、因子中性化、交易成本与滑点，预测结果也不能当作投资建议。

代码采用 MIT 许可，GitHub 上没有正式发布。参数最大的 `Kronos-large`（499.2M）未开源，仓库也没有提供预训练数据与预训练脚本。

## 研究问题

通用时间序列基础模型（TSFMs）在金融市场高噪声行情下表现受限。作者试图把多维 K 线序列（OHLCV：开盘价、最高价、最低价、收盘价与成交量）离散化后统一建模，验证单一预训练模型能否服务多种量化预测任务。

## 方法

模型分两阶段：先由专门的分词器（`KronosTokenizer`）将连续 K 线量化为分层离散词元，再在词元序列上预训练仅解码器（decoder-only）的自回归 Transformer（基于注意力机制的序列模型）。

推理封装在 `KronosPredictor` 中，自动处理归一化与反归一化。输入需为含 `open`、`high`、`low`、`close` 列的 Pandas DataFrame（二维数据表，`volume` 与 `amount` 可选）及对应时间戳，支持通过温度 `T`、核采样阈值 `top_p` 和采样条数 `sample_count` 做概率采样，多标的可用 `predict_batch` 并行预测（要求历史窗口和预测长度一致）。`small`、`base` 最大上下文为 512，`mini` 为 2048。

## 论文

*Kronos: A Foundation Model for the Language of Financial Markets*（Yu Shi、Zongliang Fu 等 7 人），2025-08-02 发于 arXiv（`2508.02739`），README 注明已获 AAAI 2026 录用。

## 复现条件

- 环境与权重：需 Python 3.10+ 并执行 `pip install -r requirements.txt`。Hugging Face 的 `NeoQuasar` 仓库公开了 `Kronos-mini`（4.1M，配 `Kronos-Tokenizer-2k`）、`Kronos-small`（24.7M）和 `Kronos-base`（102.3M，后两者配 `Kronos-Tokenizer-base`）；`Kronos-large`（499.2M）未开源。
- 微调与回测：A 股日线示例依赖微软 Qlib（`pip install pyqlib`）和本地 Qlib 数据，修改 `finetune/config.py` 后依次跑数据预处理、多卡 `torchrun` 微调分词器与预测器，最后运行 `python finetune/qlib_test.py --device cuda:0` 做简易 Top-K（按预测排名选前 K 只标的）回测。
- 限制：README 未写明显存需求和 CPU/Mac 本地运行支持，也未说明根目录 `finetune_csv/` 和 `webui/` 的用法；作者还提醒 `finetune/` 里许多注释由 Gemini 2.5 Pro 生成，可能有误，需以源码为准。

## 第一次用

先打开在线演示页看 BTC/USDT 未来 24 小时的预测曲线。想本地试跑推理，装好依赖后运行 `examples/prediction_example.py`（无成交量版看 `examples/prediction_wo_vol_example.py`），它会用 `Kronos-small` 输出预测与真实行情的对比图。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：搭配。用 OpenBB 拉取整理好的历史行情表，再按四价列格式喂给 Kronos 做预测实验。

## 资料入口

- [GitHub 仓库](https://github.com/shiyu-coder/Kronos)：推理代码、示例与微调脚本
- [arXiv 论文](https://arxiv.org/abs/2508.02739)：完整方法与实验评测
- [Hugging Face 模型库（NeoQuasar）](https://huggingface.co/NeoQuasar)：开源权重与分词器
- [在线预测演示](https://shiyu-coder.github.io/Kronos-demo/)：BTC/USDT 24 小时预测展示

## 我的笔记
