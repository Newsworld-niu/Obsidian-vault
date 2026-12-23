---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "电脑操作自动化"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
  - "[[Python]]"
keywords:
  - "命令行接口"
  - "软件自动化"
  - "GIMP"
  - "CLI-Hub"
  - "Claude Code"
  - "Codex"
  - "Cursor"
aliases:
  - "CLI-Anything"
summary: "为桌面软件自动生成命令行接口与对应 AI 技能的跨助手插件和工具集。"
repo: "HKUDS/CLI-Anything"
repo_id: "R_kgDORhiEjA"
url: "https://github.com/HKUDS/CLI-Anything"
language: "Python"
stars: 75232
license: "Apache-2.0"
last_push: 2026-11-20
archived: false
starred: 2026-11-23
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# HKUDS/CLI-Anything

## 用途与边界

不想让助手截屏点鼠标操控软件，CLI-Anything 能把软件封装成命令行。生成器支持 Claude Code、Codex、Cursor 等助手。仓内还附带一批现成软件的技能，不做本地软件自动化暂时用不上。

多数助手脚本默认装到用户全局目录，OpenCode 也支持项目级目录。核对源码确认它不装钩子，Claude Code 和 Codex 也不改全局设置。但 Cursor 会写路径指针，Qodercli 会改全局 `.qoder.json`。安装生成的工具也会进入 `PATH`。调用桌面后端仍需装好原软件，建议先翻 CLI-Hub 现成目录。

## 资料入口

- [GitHub 仓库](https://github.com/HKUDS/CLI-Anything)：生成器插件、各软件命令行源码与技能目录
- [CLI-Hub 目录网站](https://clianything.cc/)：浏览和检索社区已生成的软件命令行工具

最近正式发布为 v0.4.0（2026-06-25），采用 `Apache-2.0` 协议。

## 我的笔记
