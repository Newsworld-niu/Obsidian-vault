---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
  - "技能与插件"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "YAGNI"
  - "精简代码"
  - "代码审查"
  - "Claude Code"
  - "Cursor"
  - "Codex"
aliases:
  - "ponytail"
summary: "约束编程助手少写多余代码、优先复用现有实现并附带审查与提 PR 命令的技能包。"
repo: "DietrichGebert/ponytail"
repo_id: "R_kgDOS4HNrw"
url: "https://github.com/DietrichGebert/ponytail"
language: "JavaScript"
stars: 217897
license: "MIT"
last_push: 2026-12-14
archived: false
starred: 2026-12-12
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# DietrichGebert/ponytail

## 用途与边界

编程助手常爱堆砌多余抽象，Ponytail 用一套提示词逼它优先复用已有代码和标准库。你平时用 Claude Code 和 Codex，改代码或做差异审查时装上很实用。

插件免费开源且不要额外密钥，不控制电脑，模型费用和代码权限仍走宿主助手。装插件会挂本地钩子，默认往 `~/.config/ponytail/band/` 记用量。Webhook 默认留空不外发，README 含赞助与新品候补推广。上手需在 Claude Code 里先加市场再装插件，Codex 装完还要去 `/hooks` 信任钩子。只要基础规则可直接拷 `AGENTS.md`。

## 资料入口

- [GitHub 仓库](https://github.com/DietrichGebert/ponytail)：核心提示词、20 余种助手安装步骤与评测记录
- [项目官网](https://ponytail.dev)：功能介绍与使用案例

最近正式发布为 v5.4.0（2026-12-12），采用 `MIT` 协议。

## 我的笔记
