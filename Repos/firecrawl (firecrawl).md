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
summary: "把动态网页转成干净 Markdown 或 JSON 的抓取引擎，支持本地、自建与云端。"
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

要分清开源自部署和官方云端的落差：开源 Compose 栈默认会同时启动 API（含 Worker）、Playwright、Redis、RabbitMQ、PostgreSQL 和 FoundationDB（FoundationDB 是备选队列，默认用不到，但也会启动）。默认自部署支持基础抓取和网页搜索（搜索默认走 DuckDuckGo，也可接 SearXNG），但不含云端的反爬代理 Fire-engine、Agent、Interact、Alexandria 商业数据源，也默认不支持截图和页面点击动作；AI 抽取功能仍须自配 OpenAI 或 Ollama。安全上默认 `USE_DB_AUTHENTICATION=false` 关闭鉴权，不要裸露公网，且须选 `v2.11.586` 及以上版本以避开已公开的 SSRF 漏洞 `CVE-2026-116066`。代码主体为 AGPL-3.0，SDK 与部分界面组件为 MIT，商用再分发须留意条款。

想快速尝鲜不必注册，直接跑 `npx -y firecrawl-cli@latest scrape <网址>` 即可（按 IP 限每日用量，注册免费云账号每月 1,000 积分）；只想在本机轻用可试 `cargo install firecrawl-local`，要跑完整自部署则按 `SELF_HOST.md` 起 Docker Compose，标签选 `v2.11.586` 以上（官方指南示例里的 `v2.11.162` 要换掉）。

## 资料入口

- [GitHub 仓库](https://github.com/firecrawl/firecrawl)：服务端源码、`SELF_HOST.md` 与多语言 SDK
- [官方文档](https://docs.firecrawl.dev/contributing/self-host)：自部署、本地 MCP 与 CLI 接入指南

主体 AGPL-3.0 许可（SDK 与部分界面组件为 MIT）。最新正式发布 v2.11.0（2026-06-19，仓库标签已到 `v2.11.987`），核对提交 `25528c1`。

## 原推文哪里不准

- 原推文把云端专属能力（Agent、Interact、反爬代理「覆盖96%的网页」）和开源自部署混写在一起，没有说明这些能力仅限按积分计费的云端版本。

## 我的笔记
