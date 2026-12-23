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

想把论文和 PDF 放进类 NotebookLM 的环境提问，可考虑这个自托管服务。它接入 20 多家云端及 Ollama 等本地模型，支持引用问答和播客生成。

只用本地模型才不出本机，云端模型会把资料发给所选厂商并自担费用。默认不设密码、对所有网卡开放，加密密钥还是公开占位值，存模型密钥前先改掉。配好 `.env`，按安装文档用 Docker Compose 启动并打开 8502 端口。先在 Models 页接上模型厂商，加语言和嵌入模型并设为默认才能提问。Anthropic 和 DeepSeek 没有嵌入模型，得另配一家。

## 相关项目

- [[DeepTutor (HKUDS)|DeepTutor]]：替代，同为开源资料问答工作台，要挂接 Obsidian 笔记库、自动出题和学习规划时换那边。
- [[k-graph-saas (KrisWuli006)|k-graph-saas]]：替代，基于 Neo4j 和 Milvus 的团队图谱平台，部署重得多，个人问答选本工具。

## 资料入口

- [GitHub 仓库](https://github.com/lfnovo/open-notebook)：源码、Compose 模板与多场景文档
- [项目官网](https://www.open-notebook.ai)：功能说明与演示入口

最近正式发布为 v1.16.0（2026-11-29），采用 `MIT` 协议。

## 我的笔记
