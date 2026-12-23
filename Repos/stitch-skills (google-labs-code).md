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
  - "Google Stitch"
  - "MCP"
  - "界面设计"
  - "设计系统"
  - "前端"
  - "Claude Code"
  - "Codex"
  - "Antigravity"
aliases:
  - "stitch-skills"
summary: "连接 Google Stitch MCP 生成界面稿、提取规范并转前端代码的技能包。"
repo: "google-labs-code/stitch-skills"
repo_id: "R_kgDOQ7Opvg"
url: "https://github.com/google-labs-code/stitch-skills"
language: "TypeScript"
stars: 18672
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-11-23
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# google-labs-code/stitch-skills

## 用途与边界

想让助手调 Google Stitch 画界面稿再转前端代码，就要用这套技能包。仓库把 16 个技能分成三组。它支持 Claude Code、Codex、Cursor 和 Antigravity 等助手。要做界面原型时才用得上。

用 `npx skills` 可选全局或项目生效，`npx plugins` 默认装在用户范围。源码不含钩子，也不会自动改全局设置。但使用时会把提示词和上传的网页素材发给 Google Stitch 远端服务。上手需先备好 Node.js，去 Stitch 申请密钥并手动写进助手 MCP 配置，再装插件包。

## 相关项目

- [[awesome-design-md (VoltAgent)|awesome-design-md]]：搭配，那 134 份品牌规范按 Stitch 格式编写，放进项目可配本技能定界面风格。
- [[hallmark (Nutlope)|hallmark]]：替代，同样帮助手生成网页，那边用本地 50 套主题出页，不用申请 Stitch 密钥。

## 资料入口

- [GitHub 仓库](https://github.com/google-labs-code/stitch-skills)：三组插件清单、各助手 MCP 配置与安装命令
- [Stitch MCP 配置文档](https://stitch.withgoogle.com/docs/mcp/setup)：密钥申请与认证说明

最近正式发布为 v1.0（2026-05-18），采用 `Apache-2.0` 协议。

## 我的笔记
