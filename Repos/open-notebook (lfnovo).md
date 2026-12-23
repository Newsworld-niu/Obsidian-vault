---
categories:
  - "[[Repos]]"
repo_groups:
  - "笔记与知识管理"
  - "自托管与数据归档"
repo_type: service
areas:
  - "[[Learning]]"
course: []
topics: []
keywords:
  - "NotebookLM 替代"
  - "研究笔记"
  - "播客生成"
  - "RAG"
  - "Ollama"
  - "SurrealDB"
aliases:
  - "open-notebook"
summary: "可私有部署的开源 NotebookLM 替代品，支持多模型、引用问答与播客生成。"
repo: "lfnovo/open-notebook"
repo_id: "R_kgDONDsQ1w"
url: "https://github.com/lfnovo/open-notebook"
language: "TypeScript"
stars: 43075
license: "MIT"
last_push: 2026-12-20
archived: false
starred: 2026-10-22
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# lfnovo/open-notebook

## 用途与边界

想把论文和课程 PDF 放进类 NotebookLM 的环境提问，又想自选模型，可以考虑这个自托管服务。它接入了 20 多家云端及 Ollama 等本地模型，支持带引用问答、全文检索和播客生成。

默认 Compose 不设密码、暴露全网卡，且加密密钥有公开占位值，存 API Key 前务必改掉。用 Anthropic 或 DeepSeek 时得另配嵌入模型，安装文档建议至少留出 4 GB 内存。按部署文档配好 `.env` 启动，打开 8502 端口就能用。

## 资料入口

- [GitHub 仓库](https://github.com/lfnovo/open-notebook)：源码、Compose 模板与多场景文档
- [项目官网](https://www.open-notebook.ai)：功能说明与演示入口

最近正式发布为 v1.16.0（2026-11-29），采用 `MIT` 协议。

## 我的笔记
