---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
  - "智能体框架与应用"
  - "自托管与数据归档"
repo_type: service
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "编程助手编排"
  - "人工审批"
  - "Docker 沙盒"
  - "代码交付"
  - "Codex"
  - "Claude Code"
  - "自托管"
aliases:
  - "LoopForge"
summary: "自托管的编程助手代码交付平台，用 Docker 沙盒与人工审批串联多步流程。"
repo: "Tencent/LoopForge"
repo_id: "R_kgDOTlnVHA"
url: "https://github.com/Tencent/LoopForge"
language: "Go"
stars: 7027
license: "NOASSERTION"
last_push: 2026-12-22
archived: false
starred: 2026-11-16
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Tencent/LoopForge

## 用途与边界

LoopForge 是腾讯开源的免费自托管研发平台，能把 Codex、Claude Code 等助手串成带脚本检查和人工审批的流程。它面向团队交付，要部署 MySQL 和 Docker，个人写作业或小项目用不上。

内置脚本演示免密钥，但真让助手改代码得自备付费模型密钥，代码会发给所选模型商。镜像默认预装腾讯自家 CodeBuddy，也可改用其他 CLI。默认 Compose 监听全网卡 8090 端口、开放注册且挂载 `docker.sock`。官方写明只适用受信任团队，旧本地版已计划下线。试平台须先装 Git、Docker 和 Python 3，克隆跑 `./start.sh` 后建管理员配密钥，对外开放前务必关注册加 HTTPS。

## 资料入口

- [GitHub 仓库](https://github.com/Tencent/LoopForge)：部署脚本、Compose 模板与权限模型文档
- [项目官网](https://loopforge.cn)：产品说明与入口

最近正式发布为 v0.4.6（2026-12-20）。GitHub 许可标识返回 `NOASSERTION`，`LICENSE.txt` 和 README 声明主体采用 `MIT` 协议，第三方组件沿用各自原许可。

## 我的笔记
