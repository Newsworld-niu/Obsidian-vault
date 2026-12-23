---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
  - "智能体框架与应用"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "编程助手"
  - "并行工作树"
  - "代码审查"
  - "手机端"
  - "Claude Code"
  - "Codex"
  - "桌面应用"
aliases:
  - "orca"
summary: "用并行工作树同时运行多个终端编程助手的跨平台桌面 IDE，支持手机联动。"
repo: "stablyai/orca"
repo_id: "R_kgDORpCz1g"
url: "https://github.com/stablyai/orca"
language: "TypeScript"
stars: 202874
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-10-21
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# stablyai/orca

## 用途与边界

同时开几个终端助手写代码容易切乱，Orca 提供免费的跨平台桌面界面，用独立 Git 工作树并行管理它们。需要多线改代码、审差异或手机远程接管会话时值得试试。

它不自带模型额度，复用本机已装并登录的终端助手，会直接读写代码并跑命令。授权辅助功能后，测试版还能操控其他桌面软件。默认对话权限是 `Full access`，改文件和跑命令不先确认，接外部消息前应改审批模式。代码发往所选模型商，手机和机器人联动经官方 Orca Cloud。打包版默认向 PostHog 发遥测，可用 `DO_NOT_TRACK=1` 关闭。上手须先装好终端助手，再去官网下包（Homebrew 写 `stablyai/orca/orca`）。

## 资料入口

- [GitHub 仓库](https://github.com/stablyai/orca)：源码、桌面与移动端发布包及安全隐私文档
- [项目官网](https://orca.dev)：客户端下载与使用文档

最近正式发布为 v1.4.318（2026-12-22），采用 `MIT` 协议。

## 我的笔记
