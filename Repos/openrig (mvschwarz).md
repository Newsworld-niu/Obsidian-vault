---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
  - "AI 编程实践"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "多智能体"
  - "团队协作"
  - "YAML"
  - "Claude Code"
  - "Codex"
  - "tmux"
  - "Studio"
  - "编排"
aliases:
  - "openrig"
summary: "用 YAML 将 Claude Code 与 Codex 编成常驻团队的本地编排工具。"
repo: "mvschwarz/openrig"
repo_id: "R_kgDOR2ntBw"
url: "https://github.com/mvschwarz/openrig"
language: "TypeScript"
stars: 9158
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-09-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# mvschwarz/openrig

## 用途与边界

OpenRig 架在 Claude Code 和 Codex 之上，用本地守护进程把它们编成常驻团队。它靠 tmux 和本机看板协同多角色，单人做小任务太重，且不支持原生 Windows。

它会改写 `~/.tmux.conf`、`~/.claude.json` 和 `~/.codex/config.toml` 且不保证回滚，首次使用前先备份。启动团队还会改项目里的 `AGENTS.md` 或 `CLAUDE.md`。内置 kernel 角色默认权限可越出项目目录，内容走原账号外发，本地看板默认不设登录。起步需 Node 22/24 和 tmux，自带 `starter` 团队要求 Claude Code 与 Codex 都已登录。装 `@openrig/cli`，跑 `rig setup`，再到项目目录跑 `rig up starter --cwd .`。

## 相关项目

- [[orca (stablyai)|orca]]：替代，个人只想用桌面界面并行开几个独立工作树会话，选那边比搭常驻 tmux 团队更轻。
- [[LoopForge (Tencent)|LoopForge]]：替代，同为多助手编排，本工具跑在本机终端，团队需要 Docker 自托管和审批流时换那边。

## 资料入口

- [GitHub 仓库](https://github.com/mvschwarz/openrig)：源码、权限说明与团队模板
- [OpenRig 官网与文档](https://openrig.dev/docs)：快速上手、配置规范与集成清单

最近正式发布为 v0.8.1（2026-12-20），采用 `Apache-2.0` 协议。

## 我的笔记
