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

同时开几个终端助手写代码容易切乱，Orca 提供免费的跨平台桌面界面，用独立 Git 工作树并行管理它们。需要多线改代码、审差异或手机远程接管会话时可以试试。

从 Orca 启动的 Claude Code 和 Codex 默认免确认，先在 Settings → Agents 把权限改成 `Manual`。它默认会往助手配置里写状态钩子，可用 `orca agent hooks off` 关闭。在 macOS 和 Linux 上还会空闲自动升级 Claude Code，也可在设置里关。它不自带模型额度，代码发往所选模型商。机器人联动经官方 Orca Cloud，手机可走中继也可局域网直连。打包版默认向 PostHog 发遥测，设 `DO_NOT_TRACK=1` 可关。上手须先装好并登录终端助手，再去官网下包（Homebrew 写 `stablyai/orca/orca`）。

## 相关项目

- [[openrig (mvschwarz)|openrig]]：替代，两者都编排多线编程助手，本工具用桌面管独立工作树，那边靠 tmux 跑常驻团队。
- [[LoopForge (Tencent)|LoopForge]]：替代，个人本机并行改代码用本工具，团队要 Docker 自托管审批和脚本流水线时换那边。
- [[magpie (yetone)|magpie]]：搭配，本工具不带模型额度，可用它把多家 API 密钥聚成本地网关；转用订阅有封号风险。

## 资料入口

- [GitHub 仓库](https://github.com/stablyai/orca)：源码、桌面与移动端发布包及安全隐私文档
- [项目官网](https://orca.dev)：客户端下载与使用文档

最近正式发布为 v1.4.318（2026-12-22），采用 `MIT` 协议。

## 我的笔记
