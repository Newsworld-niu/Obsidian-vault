---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "笔记与知识管理"
repo_type: library
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "量化论文"
  - "知识抽取"
  - "RAG"
  - "arXiv"
  - "LlamaIndex"
  - "SQLite"
  - "NeurIPS"
aliases:
  - "quant-mind"
summary: "把金融论文与新闻抽取成带时间戳和页码引用的结构化知识并做本地检索的 Python 库。"
repo: "LLMQuant/quant-mind"
repo_id: "R_kgDOOIVfUg"
url: "https://github.com/LLMQuant/quant-mind"
language: "Python"
stars: 3314
license: "MIT"
last_push: 2026-08-15
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/quantscience_/status/2126303816266002503"
  - "https://x.com/quantscience_/status/2086481663865876616"
created: 2026-12-25
updated: 2026-12-25
---

# LLMQuant/quant-mind

## 用途与边界

QuantMind 是 NeurIPS 2025 金融生成式 AI 研讨会论文（arXiv:2509.21507）对应的开源 Python 框架。它把 PDF 论文和新闻清洗后，用大模型抽取成带出处页码和 `as_of` 时间戳的结构化卡片，存进本地 SQLite 再配 BM25 与向量检索，不带行情界面或回测引擎。

项目还很早期（v0.2.0），README 明确写着目前真正交付的只有 `PaperFlow`（抓 arXiv 或本地 PDF）和 `collect_news`（仅公开 PR Newswire 源），源码里尚未实现 SEC 文件抓取。运行抽取流程需要自备 OpenAI 或 LiteLLM 付费接口，`pyproject.toml` 默认把 `uv` 源指到了清华镜像；另留意作者基于本库运营托管产品 LLMQuant Data。

现在读教材和打数学底子用不上它；等以后攒了几十篇量化论文需要按时间戳做批量结构化检索时，再按 `uv venv`、`uv pip install -e .` 安装并配好模型密钥试跑 `examples/flows/paper.py`。

## 资料入口

- [GitHub 仓库](https://github.com/LLMQuant/quant-mind)：Python 源码、`contexts/` 设计文档与运行示例

MIT 许可，README 徽章标 Python 3.8+，实际 `pyproject.toml` 要求 Python 3.10+。GitHub 上没有正式发布，核对提交 `10e9dbd`。

## 原推文哪里不准

- 两条原推文把它比作免费版彭博终端，称能读取全部量化论文、金融博客、SEC 文件与 arXiv 预印本；实际它是早期 Python 知识抽取库，无终端行情界面，源码里尚未实现 SEC 采集器，且抽取步骤需自付模型接口费。

## 我的笔记
