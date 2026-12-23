---
categories:
  - "[[Repos]]"
repo_groups:
  - "电脑操作自动化"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "浏览器自动化"
  - "智能体浏览器"
  - "登录状态"
  - "Codex"
  - "Claude Code"
  - "CDP"
aliases:
  - "ego-lite"
summary: "供人和编程助手并行使用的浏览器连接层与技能，让助手在独立空间里复用登录态。"
repo: "citrolabs/ego-lite"
repo_id: "R_kgDOSEVU0g"
url: "https://github.com/citrolabs/ego-lite"
language: "JavaScript"
stars: 29170
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-11-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# citrolabs/ego-lite

## 用途与边界

让助手代劳网页任务时，普通驱动常抢窗口或丢登录态。ego lite 用独立空间隔开人和助手的标签页，也能迁移 Chrome 登录信息。

助手能直接用你在里面登录的所有账号。首次启动会问要不要迁移 Chrome 数据，里面有重要账号就先别迁移。整库清理也会让所有网站退出登录。注意这个 MIT 仓库只有 `ego-browser` 连接层和技能。浏览器本体是另发的免费安装包，仓库里没有它的源码，目前只支持 macOS 和 Windows。安装器会自动往本机所有助手目录写技能。它不要额外密钥，页面快照发往宿主模型商，官方称还收集少量产品信号。上手须先装浏览器本体，再用已有助手调 `/ego-browser`。

## 资料入口

- [GitHub 仓库](https://github.com/citrolabs/ego-lite)：`ego-browser` 源码、助手技能、清理状态警示与安装包入口
- [官方文档](https://lite.ego.app/document/)：工具参考与各助手接入指南

最近正式发布为 v2.3.0（2026-12-08），仓库代码采用 `MIT` 协议，浏览器安装包另行分发。

## 我的笔记
