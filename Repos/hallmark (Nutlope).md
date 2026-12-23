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

AI 从零生成的网页常带着浓重模板味，Together AI 做的 Hallmark 正是用来改善这个问题的设计技能。它内置 50 套主题与审查脚本，供 Claude Code、Codex、Cursor 和 OpenCode 调用。

核心建页不用配密钥，但调用可选生图脚本须配 `TOGETHER_API_KEY`。安装器会自动写入本机检测到的助手目录（如 `~/.claude/skills/`、`~/.agents/skills/`）。钩子只在另跑 `install-hook.mjs` 时才改写 Claude Code 配置。备好 Node 18+ 后，跑 `npx skills add nutlope/hallmark -g` 安装。随后在助手里用 `/hallmark`（Codex 用 `$hallmark`）提需求即可建页。要做浏览器截图审查，还须另装 `puppeteer-core` 和 Chrome。

## 相关项目

- [[stitch-skills (google-labs-code)|stitch-skills]]：替代，同为助手网页设计技能，本技能靠本地主题出页，要调 Google Stitch 换那边。
- [[impeccable (pbakaus)|impeccable]]：搭配，本技能主打从零建页去模板味，页面搭好后要做逐块设计评审与打磨接那边。

## 资料入口

- [GitHub 仓库](https://github.com/Nutlope/hallmark)：技能说明、50 套主题文件与 `sloplint` 审查脚本
- [Hallmark 官网](https://www.usehallmark.com/)：主题成片展示与前后对比

GitHub 上没有正式发布（`package.json` 版本为 2.0.0），采用 `MIT` 协议。

## 我的笔记
