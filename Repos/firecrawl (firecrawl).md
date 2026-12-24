---
categories:
  - "[[Repos]]"
repo_groups:
  - "开发环境与基础设施"
  - "自托管与数据归档"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "网页抓取"
  - "Markdown"
  - "爬虫"
  - "MCP"
  - "Playwright"
  - "RAG"
  - "Firecrawl"
aliases:
  - "firecrawl"
summary: "把动态网页转成干净 Markdown 或 JSON 的抓取引擎，提供本地、自部署与云端三模式。"
repo: "firecrawl/firecrawl"
repo_id: "R_kgDOLunVBg"
url: "https://github.com/firecrawl/firecrawl"
language: "TypeScript"
stars: 223662
license: "AGPL-3.0"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/_luckyj888/status/2081546917633470903"
created: 2026-12-25
updated: 2026-12-25
---

# firecrawl/firecrawl

## 用途与边界

Firecrawl 把网页（含 JS 动态渲染页）抓取并清洗成大模型好读的 Markdown 或结构化 JSON，提供单二进制 Firecrawl Local、Docker Compose 自部署服务端和付费云端 Firecrawl Cloud 三种形态，并带 MCP 与 CLI 接入编程助手。以后搭金融文本语料库或批量抓文档站时很有用，平时偶尔读单篇网页不必上这么重的栈。

要分清开源自部署和官方云端的落差：开源 Compose 栈需同时起 API、Worker、Playwright、Redis 和 PostgreSQL，只带基础 Playwright 抓取（不含云端的反爬代理 Fire-engine、内置 Search 与 Alexandria 商业数据源），且默认 `USE_DB_AUTHENTICATION=false` 关闭鉴权，不要裸露公网；AI 抽取功能仍须自配 OpenAI 或 Ollama。代码采用 AGPL-3.0，商用再分发须留意条款。

想给助手快速尝鲜可先注册官方云端免费试用额度配 MCP/CLI，或按 `SELF_HOST.md` 选定固定版本标签在本地跑 Docker Compose。

## 资料入口

- [GitHub 仓库](https://github.com/firecrawl/firecrawl)：服务端源码、`SELF_HOST.md` 与多语言 SDK
- [官方文档](https://docs.firecrawl.dev/contributing/self-host)：自部署、本地 MCP 与 CLI 接入指南

AGPL-3.0 许可。最新正式发布 v2.11.0（2026-06-19），核对提交 `25528c1`。

## 原推文哪里不准

- 原推文把云端付费能力（Search、Agent、Interact、反爬「覆盖 96% 网页」）和开源自部署混为一谈，未说明云端按积分计费，也未提自部署默认只用 Playwright 且不开启接口鉴权。

## 我的笔记
