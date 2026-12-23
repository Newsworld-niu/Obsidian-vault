---
categories:
  - "[[Repos]]"
repo_groups:
  - "笔记与知识管理"
  - "自托管与数据归档"
repo_type: service
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "知识图谱"
  - "GraphRAG"
  - "Neo4j"
  - "Milvus"
  - "Docker Compose"
  - "企业知识库"
  - "多租户"
aliases:
  - "k-graph-saas"
summary: "基于 Yuxi 二开的多租户自托管知识图谱与 GraphRAG 团队平台。"
repo: "KrisWuli006/k-graph-saas"
repo_id: "R_kgDOWNk2mg"
url: "https://github.com/KrisWuli006/k-graph-saas"
language: "Python"
stars: 944
license: "MIT"
last_push: 2026-12-20
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# KrisWuli006/k-graph-saas

## 用途与边界

这套自托管平台基于 Yuxi 二开，把文档抽成 Neo4j 图谱与 Milvus 向量库做追问。它面向团队多租户知识中台，平时个人记 Obsidian 笔记太重了，眼下用不上。

从 `docker-compose.yml` 看，完整部署要拉起 9 个以上容器，运维和内存开销很高。初始化脚本目前无条件要求填 SiliconFlow 密钥，图谱抽取也需手动触发。想先看效果，按 README 跑离线样例就行，不用 Docker 和密钥。

## 资料入口

- [GitHub 仓库](https://github.com/KrisWuli006/k-graph-saas)：部署脚本、架构文档与模块截图
- [十分钟离线样例](https://github.com/KrisWuli006/k-graph-saas/blob/main/examples/evidence-walk/README.md)：免 Docker、免密钥核对路径证据链

README 没有给出单独官网。GitHub 上没有正式发布，本体采用 `MIT` 协议，Compose 引入的第三方镜像另按各自协议。

## 我的笔记
