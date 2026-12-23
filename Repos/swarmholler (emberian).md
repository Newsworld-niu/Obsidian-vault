---
categories:
  - "[[Repos]]"
repo_groups:
  - "资讯与资源导航"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "电子书检索"
  - "论文检索"
  - "DOI"
  - "开放获取"
  - "BitTorrent"
  - "SQLite"
  - "Anna's Archive"
  - "OpenAlex"
  - "离线目录"
aliases:
  - "swarmholler"
summary: "把公开文献与影子图书馆目录建成本地索引的图书论文检索工具。"
repo: "emberian/swarmholler"
repo_id: "R_kgDOWWV8dw"
url: "https://github.com/emberian/swarmholler"
language: "Python"
stars: 2319
license:
last_push: 2026-12-17
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# emberian/swarmholler

## 用途与边界

这个 Python 工具把公开文献和多类第三方影子图书馆元数据建成 SQLite 本地索引。它既支持借 OpenAlex 查开放获取论文，也能配合 BitTorrent 按哈希取回单个文件。只有需要研究离线文献索引或核对开放获取论文时才会接触它。

项目涉及未授权图书与论文副本的目录索引和获取，存在明确的版权与合规风险。BitTorrent 同步和取件会向公开节点暴露本机 IP 并上传分片，MD5 校验也不保证文件安全。离线建库占数 GB 到数百 GB 磁盘，可选在线搜索还需 Scry 密钥并外发查询词。

## 资料入口

- [GitHub 仓库](https://github.com/emberian/swarmholler)：项目源码与索引架构说明

GitHub 上没有正式发布。在素材里没有看到项目级许可声明，复用代码前需要问作者。

## 我的笔记
