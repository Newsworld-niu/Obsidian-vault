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

服务器上跑着一堆 Docker 容器时，Arcane 提供了一套自托管网页管理面板。它用 Go 和 SvelteKit 构建，默认 SQLite 存储并监听 3552 端口。本机偶尔启一两个容器，用命令行就够。

源码默认会向官方站点上报匿名心跳，并开启更新检查与镜像轮询。挂载 Docker Socket 权限极高，上线前须换默认密钥，对外访问建议套代理。部署需备好 Docker 并按官网文档启动。首次运行生成的管理员密码写在数据目录 `initial-admin-password`。

## 资料入口

- [GitHub 仓库](https://github.com/getarcaneapp/arcane)：面板源码、环境变量模板与 CLI 模块
- [官方文档](https://getarcane.app)：安装步骤、配置说明与插件开发指南
- [社区插件库](https://github.com/getarcaneapp/plugins)：第三方扩展插件集合

最近正式发布为 v3.4.2（2026-12-20），采用 `BSD-3-Clause` 协议。

## 我的笔记
