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

这套平台基于 Yuxi 二开，用 Neo4j 与 Milvus 支撑团队问答。完整部署要拉起 9 个以上容器，个人记笔记太重，眼下用不上。

README 称数据留本地，但默认模型走硅基流动云端且无 Ollama 接入，照默认用内容会发过去。初始化脚本必须填硅基流动的密钥，`.env.template` 里给的注册地址是邀请链接。离线样例只用固定句式演示多跳核对，不代表平台效果。看结论读 `results.md`，复算需 Git 与 Node.js 22+。

## 相关项目

- [[open-notebook (lfnovo)|open-notebook]]：替代，同样做自托管资料问答，个人读论文和 PDF 用那边更轻，这套多容器图谱偏团队。
- [[deepseek-harness (deepseek-ai)|deepseek-harness]]：搭配，仓库自带 `dsh-plugin` 插件，可直接把知识图谱和大屏嵌进 `dsh` 界面。

## 资料入口

- [GitHub 仓库](https://github.com/KrisWuli006/k-graph-saas)：部署脚本、架构文档与模块截图
- [十分钟离线样例](https://github.com/KrisWuli006/k-graph-saas/blob/main/examples/evidence-walk/README.md)：免 Docker、免密钥核对路径证据链

README 没有给出单独官网。GitHub 上没有正式发布，本体采用 `MIT` 协议，Compose 引入的第三方镜像另按各自协议。

## 我的笔记
