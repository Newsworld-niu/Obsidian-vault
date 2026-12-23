---
categories:
  - "[[Repos]]"
repo_groups:
  - "开发环境与基础设施"
  - "自托管与数据归档"
repo_type: service
areas:
  - "[[CS]]"
course: []
topics:
  - "[[SQL]]"
keywords:
  - "PostgreSQL"
  - "后端平台"
  - "身份认证"
  - "Firebase 替代"
  - "API"
  - "PostgREST"
  - "Docker Compose"
  - "pgvector"
aliases:
  - "supabase"
summary: "基于 PostgreSQL 的开源后端平台，提供数据库、认证、自动 API 与对象存储。"
repo: "supabase/supabase"
repo_id: "MDEwOlJlcG9zaXRvcnkyMTQ1ODcxOTM="
url: "https://github.com/supabase/supabase"
language: "TypeScript"
stars: 116287
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-09-17
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# supabase/supabase

## 用途与边界

做网页或 AI 应用不想从零搭后端，Supabase 能省掉很多重复活。它围绕 PostgreSQL 提供认证、对象存储、实时推送和向量检索。建好表就能自动出 REST 和 GraphQL 接口，带 Python 和 JS 客户端。纯刷题或写小作业用不上。

官网托管版注册即用，分免费档和付费套餐，部分新特性仅限付费计划。自托管免费但门槛高，需备好 Git 和 Docker，默认 Compose 编排要拉起 11 个服务。默认 `.env` 密钥不可直接上线，还需自配 HTTPS 反向代理。起步建议先试用官网托管免费档。

## 资料入口

- [GitHub 仓库](https://github.com/supabase/supabase)：平台主仓、客户端列表与自托管编排
- [官方文档](https://supabase.com/docs)：托管上手、本地开发与 Docker 自托管指南

GitHub 最近发布为月度更新日志 v1.26.08（2026-08-07），采用 `Apache-2.0` 协议。

## 我的笔记
