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

这套插件专门跑网站 SEO 和 AI 搜索审计，不做网站引流目前用不上。它面向 Claude Code 全局安装，仓内 Codex 清单未经测试，子代理与钩子都会失效。

装上后，所有项目里每次读写文件都会先过它的钩子，且依赖 `node` 运行。完整审计最多并发 18 个子代理，会多耗 Claude 额度。审计数据发给 Claude，作者也在仓库推广自家付费社群。主安装不改全局设置。装付费扩展会写 `~/.claude.json`，卸载插件不会清掉。起步需备好 Node.js 和 Python 3.11–3.14。添加市场装完插件后跑 `/seo setup`。

## 相关项目

- [[agentic-awesome-skills (sickn33)|agentic-awesome-skills]]：衍生收录，那份大库收了本仓 14 项 SEO 技能，不带钩子，也没附子代理和配套脚本。

## 资料入口

- [GitHub 仓库](https://github.com/AgriciDaniel/claude-seo)：子技能、子代理、钩子脚本与各扩展安装说明
- [项目演示站](https://claude-seo.md)：作者用该插件优化的示范网站

最近正式发布为 v3.0.0（2026-12-14），采用 `MIT` 协议。

## 我的笔记
