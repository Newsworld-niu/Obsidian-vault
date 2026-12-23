---
categories:
  - "[[Repos]]"
repo_groups:
  - "求职与生活服务"
  - "自托管与数据归档"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "求职"
  - "简历"
  - "求职信"
  - "投递跟踪"
  - "PostgreSQL"
  - "Ollama"
  - "自托管"
  - "MCP"
aliases:
  - "dossier"
summary: "单人自托管求职与简历定制应用，按岗位描述从个人档案生成简历、求职信并跟踪进度。"
repo: "AienTech/dossier"
repo_id: "R_kgDOU6n8IA"
url: "https://github.com/AienTech/dossier"
language: "TypeScript"
stars: 6274
license: "AGPL-3.0"
last_push: 2026-12-13
archived: false
starred: 2026-10-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# AienTech/dossier

## 用途与边界

集中投递多个岗位、每份简历都要微调时，Dossier 能从个人档案里按岗位生成简历和求职信，并跟踪进度。内置搜岗偏欧美和远程职位，只改一两份简历显得重了。

界面只有英文，桌面安装包只编了 Windows 和 Linux，Mac 需要用 Docker 跑。接本地 Ollama 时档案留在自己机器上，换云端 API、开 MCP 或接 Gmail 就会外发履历。它只出草稿、不自动投递，但内置的德国联邦劳动局职位源违反对方条款，别随意勾选启用。每日用量上报默认关闭，但会联网查更新和公告。自托管按 `compose.production.yml` 配好 `DOSSIER_PASSWORD` 与 `DOSSIER_SECRET` 后跑 `docker compose up -d`。打开 `http://localhost:3000` 登录，在 `Settings → AI provider` 配好模型即可出稿。

## 资料入口

- [GitHub 仓库](https://github.com/AienTech/dossier)：源码、Docker Compose 配置、隐私说明（`PRIVACY.md`）与安全文档
- [Dossier 官网](https://dossier.aien.me)：产品简介与功能展示
- [文档 Wiki](https://github.com/AienTech/dossier/wiki)：部署方式、模型配置、职位源与 Gmail/Claude 接入指南

最近正式发布为 v1.16.0（2026-12-13），采用 `AGPL-3.0` 协议。

## 我的笔记
