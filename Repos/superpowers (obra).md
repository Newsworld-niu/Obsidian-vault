---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "AI 编程实践"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Git]]"
keywords:
  - "Superpowers"
  - "TDD"
  - "工作树"
  - "Claude Code"
  - "Codex"
  - "Antigravity"
  - "Agent Skills"
aliases:
  - "superpowers"
summary: "给编程助手加上先讨论规格、写计划、TDD、Git 工作树与子代理审查流程的 15 项技能包。"
repo: "obra/superpowers"
repo_id: "R_kgDOP_gcWw"
url: "https://github.com/obra/superpowers"
language: "Shell"
stars: 343189
license: "MIT"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/bkdgiffug/status/2126200347400036376"
created: 2026-12-25
updated: 2026-12-25
---

# obra/superpowers

## 用途与边界

Superpowers 是一套 15 项编程工程技能，支持 Claude Code、Codex、Antigravity、Cursor、Gemini CLI 等十余种工具。装上后助手不会一上来就改代码，而是按头脑风暴、定规格、拆计划、红绿测试驱动开发（TDD）、开 Git 工作树和代码审查的节奏推进，适合搭完整软件项目时约束 AI 少走偏。

缺点是流程很重：平时只写一两百行数学验证脚本或小练习时，这套多轮确认与子代理审查会拖慢节奏、增加 Token 开销。另外 Claude Code 与 Cursor 版会挂 `SessionStart` 钩子自动注入入口指令；可选的可视化伴侣界面默认加载远端图标并带上版本号，设 `SUPERPOWERS_DISABLE_TELEMETRY=1` 或 `DISABLE_TELEMETRY=1` 可关。

需要规范工程流程时按客户端安装即可，例如 Claude Code 跑 `/plugin install superpowers@claude-plugins-official`，Antigravity 跑 `agy plugin install https://github.com/obra/superpowers`。

## 资料入口

- [GitHub 仓库](https://github.com/obra/superpowers)：15 项 `SKILL.md`、多客户端安装说明与钩子脚本

MIT 许可（作者另提供面向企业的付费支持服务）。最新正式发布 v7.1.0（2026-12-12），核对提交 `522986d`。

## 我的笔记
