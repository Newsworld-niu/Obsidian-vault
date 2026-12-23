---
categories:
  - "[[Repos]]"
repo_groups:
  - "求职与生活服务"
  - "自托管与数据归档"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "复式记账"
  - "Beancount"
  - "个人财务"
  - "iOS"
  - "Android"
  - "纯文本"
  - "Fava"
  - "MCP"
  - "CLI"
aliases:
  - "beancount-io"
summary: "基于纯文本 Beancount 的复式记账套件，支持网页、手机、命令行与 AI 记账。"
repo: "bex-co/beancount-io"
repo_id: "MDEwOlJlcG9zaXRvcnkzMDA1MjkyMzI="
url: "https://github.com/bex-co/beancount-io"
language: "TypeScript"
stars: 1652
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-11-16
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# bex-co/beancount-io

## 用途与边界

想把个人账本存成能用 Git 管理的纯文本 `.bean` 文件，可以试试这套复式记账工具。它覆盖网页、手机端、`bea` 命令行、MCP 和 16 个 AI 技能，适合平时记账或让助手帮着对账。

README 对比表写着免费，但后端源码显示官方托管版其实分免费和付费档。免费档限 1 个账本、1000 条记录和 100 MB，付费档逐级放宽，自托管不限，首页也推作者自家的 bex PaaS。托管版要把账本存在对方服务器，网页端带 Google Analytics 代码，官方站是否启用没有核实。让 Claude Code 或 Codex 对账时，账本内容会发给对应的模型服务商。纯本地记账先跑 `brew install bex-co/tap/bea` 或 `uv tool install beancount-io`。再跑 `bea init books` 并进入目录，用 `bea add transaction "Coffee" --posting "Expenses:Dining 12.50" --posting "Assets:Checking"` 记第一笔账。

## 资料入口

- [GitHub 仓库](https://github.com/bex-co/beancount-io)：网页、移动端、命令行、自托管配置与 16 个记账技能源码
- [Beancount.io 官网](https://beancount.io)：在线示例账本报表与托管版注册入口

最近正式发布为 `mobile-v1.20261213.51`（2026-12-14，移动端版本）。代码采用 `MIT` 协议，用户技能目录 `skills/` 另用 `MIT-0`。

## 我的笔记
