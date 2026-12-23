---
categories:
  - "[[Repos]]"
repo_groups:
  - "界面设计与网站优化"
  - "技能与插件"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "界面评审"
  - "设计指令"
  - "无障碍"
  - "前端"
  - "编程助手"
  - "Claude Code"
  - "Codex"
  - "Rust"
aliases:
  - "impeccable"
summary: "面向编程助手的前端界面评审与微调技能，附带终端静态检测与浏览器扩展。"
repo: "pbakaus/impeccable"
repo_id: "R_kgDOQWgufQ"
url: "https://github.com/pbakaus/impeccable"
language: "Rust"
stars: 129378
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-10-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# pbakaus/impeccable

## 用途与边界

页面搭好之后想逐块做设计评审和打磨，Impeccable 为编程助手补齐了 24 条设计指令与 63 条检测规则。仓库同时附带独立 CLI 和 Chrome 扩展。

本地核心免登录，源码另含可选账号模块。安装器会检测多个助手目录，并询问安装范围与编辑钩子。Claude Code 下命令钩子绕过模型审批，首次编辑可能自动下载引擎到 `~/.impeccable/bin/`。目录遥测须明示同意，但每日更新检查单独运行。设 `IMPECCABLE_OFFLINE=1` 可把这两项都关掉，但拦不住首次下载引擎。先在项目根目录跑 `npx impeccable install`，装完重载助手。接着跑 `/impeccable init`（Codex 用 `$impeccable`）写入配置。最后运行 `/impeccable critique <页面文件或网址>` 即可评审页面。

## 相关项目

- [[claude-code-best-practice (shanraisshan)|claude-code-best-practice]]：搭配，那份 Claude Code 查阅手册的对比表收录了本仓，可对照看同类技能定位。
- [[hallmark (Nutlope)|hallmark]]：搭配，那边用 50 套主题从零生成去模板味初稿，再交给本工具做规则检测与打磨。

## 资料入口

- [GitHub 仓库](https://github.com/pbakaus/impeccable)：多助手技能包、Rust 检测引擎与钩子清单
- [官方文档站](https://impeccable.style/docs)：24 条设计指令、钩子说明与隐私页

最近正式发布为 engine-v0.1.55（2026-12-21），采用 `Apache-2.0` 协议。

## 我的笔记
