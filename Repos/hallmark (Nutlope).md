---
categories:
  - "[[Repos]]"
repo_groups:
  - "界面设计与网站优化"
  - "技能与插件"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "网页设计"
  - "主题"
  - "反模板感"
  - "Claude Code"
  - "Codex"
  - "Cursor"
  - "OpenCode"
  - "Together AI"
aliases:
  - "hallmark"
summary: "Together AI 出品的防 AI 模板感网页设计技能，内置 50 套主题与审查脚本。"
repo: "Nutlope/hallmark"
repo_id: "R_kgDOSOQ9xw"
url: "https://github.com/Nutlope/hallmark"
language: "CSS"
stars: 71953
license: "MIT"
last_push: 2026-11-11
archived: false
starred: 2026-10-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Nutlope/hallmark

## 用途与边界

想让 Claude Code、Codex、Cursor 或 OpenCode 从零做网页并避开 AI 模板感时，Together AI 做的 Hallmark 才用得上，它内置 50 套主题与审查脚本。

核心建页免账号免密钥、脚本未见遥测，但可选生图脚本需配 `TOGETHER_API_KEY`。安装器会自动写入本机检测到的助手目录（如 `~/.claude/skills/`、`~/.agents/skills/`）。默认不装钩子，只有另跑 `install-hook.mjs` 才改写 Claude Code 钩子。备好 Node 18+ 后跑 `npx skills add nutlope/hallmark -g`，再在助手用 `/hallmark`（Codex 用 `$hallmark`）提需求，做浏览器截图审查须另装 `puppeteer-core` 和 Chrome。

## 资料入口

- [GitHub 仓库](https://github.com/Nutlope/hallmark)：技能说明、50 套主题文件与 `sloplint` 审查脚本
- [Hallmark 官网](https://www.usehallmark.com/)：主题成片展示与前后对比

GitHub 上没有正式发布（`package.json` 版本为 2.0.0），采用 `MIT` 协议。

## 我的笔记
