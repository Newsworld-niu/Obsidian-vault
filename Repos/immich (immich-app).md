---
categories:
  - "[[Repos]]"
repo_groups:
  - "自托管与数据归档"
repo_type: service
areas: []
course: []
topics: []
keywords:
  - "相册"
  - "照片备份"
  - "视频备份"
  - "Google Photos 替代"
  - "Docker"
  - "手机自动上传"
  - "Self-hosting"
  - "Photo Management"
aliases:
  - "immich"
summary: "可替代 Google Photos 的自托管相册服务，支持手机自动备份与本地智能搜图。"
repo: "immich-app/immich"
repo_id: "R_kgDOGyI-8A"
url: "https://github.com/immich-app/immich"
language: "TypeScript"
stars: 123475
license: "AGPL-3.0"
last_push: 2026-12-22
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# immich-app/immich

## 用途与边界

想把手机照片和视频收在自家服务器上时，Immich 能替代主流云相册。它用 Docker Compose 部署，支持手机自动备份、人脸聚类和本地搜图，所有功能免费。

官方要求最低 6 GB 内存，媒体默认存在 `./library`。容器默认暴露 2283 端口，示例库密码 `postgres` 须先改。识别模型跑在本地，但版本检查和地图瓦片默认会联网。README 提醒必须另做 3-2-1 备份，官方也不支持降级。试手可先登公开演示站。自建改好发行版 `.env` 跑 `docker compose up -d`，再去网页注册管理员。

## 资料入口

- [GitHub 仓库](https://github.com/immich-app/immich)：源码、功能对照表与发布说明
- [官方文档](https://docs.immich.app/)：硬件要求、Docker Compose 部署与备份升级指南
- [在线演示](https://demo.immich.app)：公开体验环境（账号 `demo@immich.app`，密码 `demo`）

最近正式发布为 v4.0.1（2026-12-21），采用 `AGPL-3.0` 协议。

## 我的笔记
