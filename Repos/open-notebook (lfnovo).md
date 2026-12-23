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

只用本地模型才不出本机，云端模型会把资料发给所选厂商并自担费用。默认无密码、全网卡开放且密钥为占位值，存密钥前须改掉。配好 `.env` 启动后打开 8502 端口。须先在 Models 页填密钥，加语言和嵌入模型并设默认才能提问。

## 资料入口

- [GitHub 仓库](https://github.com/lfnovo/open-notebook)：源码、Compose 模板与多场景文档
- [项目官网](https://www.open-notebook.ai)：功能说明与演示入口

最近正式发布为 v1.16.0（2026-11-29），采用 `MIT` 协议。

## 我的笔记
