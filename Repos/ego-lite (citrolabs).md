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

让助手代劳网页任务时，普通驱动常抢窗口或丢登录态。ego lite 用独立空间隔开人和助手的标签页，也能迁移 Chrome 登录信息。配 Claude Code 或 Codex 跑网页任务很顺手。

注意这个 MIT 仓库里实际只有 `ego-browser` 连接层和技能。浏览器本体是官方另发的免费闭源包，仅支持 macOS 和 Windows，安装器还会自动往本机所有助手目录写入技能。它不要额外密钥、不碰浏览器外应用，但页面快照发往宿主模型商，官方称还收集少量产品信号。隐患在共享 Cookie，跑整库清理会清空全部网站登录。上手须先装浏览器本体，再用已有助手调 `/ego-browser`。

## 资料入口

- [GitHub 仓库](https://github.com/citrolabs/ego-lite)：`ego-browser` 源码、助手技能、清理状态警示与安装包入口
- [官方文档](https://lite.ego.app/document/)：工具参考与各助手接入指南

最近正式发布为 v2.3.0（2026-12-08），仓库代码采用 `MIT` 协议，浏览器安装包另行分发。

## 我的笔记
