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
topics: []
keywords:
  - "Docker"
  - "Docker Compose"
  - "容器管理"
  - "服务器面板"
  - "Go"
  - "SvelteKit"
  - "自托管"
aliases:
  - "arcane"
summary: "基于 Go 和 SvelteKit 的自托管 Docker 网页管理面板。"
repo: "getarcaneapp/arcane"
repo_id: "R_kgDOOcBTVQ"
url: "https://github.com/getarcaneapp/arcane"
language: "Go"
stars: 11203
license: "BSD-3-Clause"
last_push: 2026-12-22
archived: false
starred: 2026-11-19
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# getarcaneapp/arcane

## 用途与边界

服务器上跑着一堆 Docker 容器时，Arcane 提供了一套自托管网页管理面板。后端用 Go，前端是 SvelteKit，默认以 SQLite 存数据并监听 3552 端口。它适合集中管容器和 Compose 编排，本机偶尔启一两个容器用命令行就够。

仓库 README 很简略，完整部署步骤得去官网文档查。上线前要换掉 `.env.example` 里的默认加密密钥。直接挂载 Docker Socket 权限极高，对外开放前建议套一层代理。主分支已是 v3 且默认禁止数据库降级，可按官网部署或搭配仓库自带 CLI。

## 资料入口

- [GitHub 仓库](https://github.com/getarcaneapp/arcane)：面板源码、环境变量模板与 CLI 模块
- [官方文档](https://getarcane.app)：安装步骤、配置说明与插件开发指南
- [社区插件库](https://github.com/getarcaneapp/plugins)：第三方扩展插件集合

最近正式发布为 v3.4.2（2026-12-20），采用 `BSD-3-Clause` 协议。

## 我的笔记
