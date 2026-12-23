---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "界面设计与网站优化"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "SEO"
  - "网站审计"
  - "结构化数据"
  - "外链"
  - "Claude Code"
  - "Codex"
  - "GEO"
  - "钩子"
aliases:
  - "claude-seo"
summary: "面向 Claude Code 的全站 SEO 与 AI 搜索审计插件，含子代理和守卫钩子。"
repo: "AgriciDaniel/claude-seo"
repo_id: "R_kgDORKpZAg"
url: "https://github.com/AgriciDaniel/claude-seo"
language: "Python"
stars: 36517
license: "MIT"
last_push: 2026-12-16
archived: false
starred: 2026-10-26
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# AgriciDaniel/claude-seo

## 用途与边界

这套插件专门跑网站 SEO 和 AI 搜索优化审计，不做网站引流目前用不上。它面向 Claude Code 用户全局安装，打包了 30 个子技能和多角色子代理。仓内虽有 Codex 插件清单，但未经测试，子代理与钩子都会失效。

在 Claude Code 插件模式下，它会装工具前后守卫钩子，且需 `node` 才能运行。主安装不改全局设置。装 DataForSEO 等付费扩展会写 `~/.claude.json`，且卸载不清理。审计内容会发给 Claude，作者也在仓库推广自家付费社群。起步需备好 Node.js 和 Python 3.11–3.14。加市场装完插件后跑 `/seo setup`。

## 资料入口

- [GitHub 仓库](https://github.com/AgriciDaniel/claude-seo)：子技能、子代理、钩子脚本与各扩展安装说明
- [项目演示站](https://claude-seo.md)：作者用该插件优化的示范网站

最近正式发布为 v3.0.0（2026-12-14），采用 `MIT` 协议。

## 我的笔记
