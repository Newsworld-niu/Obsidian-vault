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
  - "Google Chrome"
  - "MDN"
  - "现代 Web"
  - "CSS"
  - "前端开发"
  - "Agent Skills"
aliases:
  - "modern-web-guidance"
summary: "Chrome 等浏览器团队维护的现代 Web 特性技能，纠偏 AI 写老旧前端。"
repo: "GoogleChrome/modern-web-guidance"
repo_id: "R_kgDORutKXA"
url: "https://github.com/GoogleChrome/modern-web-guidance"
language:
stars: 31500
license: "Apache-2.0"
last_push: 2026-12-14
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/don_tech1/status/2121060480714469728"
created: 2026-12-25
updated: 2026-12-25
---

# GoogleChrome/modern-web-guidance

## 用途与边界

这是由 Chrome、Edge、Firefox 和 MDN 团队共同维护的编程助手技能包，含 `modern-web-guidance` 与 `chrome-extensions` 两项技能，整理了 284 项现代 Web 平台特性（其中 CSS 与布局 150 项，含容器查询、Popover API、锚点定位、View Transitions 与无障碍实践），用来防止 AI 写前端时退回陈旧 JS 垫片写法。不做前端开发时不必装，写网页或浏览器插件时很省事。

运行安装向导和命令行检索要求 Node.js 22 及以上；它只覆盖浏览器原生标准与兼容性回退，不教 React、Next.js 等上层框架，也不会替你做视觉审美设计。

需要时先不安装，可直接用 `npx modern-web-guidance@latest legacy-scan .` 扫描旧代码或 `search` 查特性，确认需要再跑 `npx modern-web-guidance@latest install` 按向导接入 Claude Code、Codex 或 Cursor。

## 资料入口

- [GitHub 仓库](https://github.com/GoogleChrome/modern-web-guidance)：技能指南、284 项特性覆盖表与多客户端插件清单
- [Chrome 开发者文档](https://developer.chrome.com/docs/modern-web-guidance)：官方定位与使用说明

Apache-2.0 许可。最新正式发布 v1.0.5（2026-12-14），核对提交 `f86bda7`。

## 原推文哪里不准

- 原推文（2026 年 11 月 12 日）所写「212个现代Web特性」已过时（截至 2026 年 12 月 14 日 v1.0.5 已覆盖 284 项特性与 212 个开发用例）；推文的 56%→88% 与仓库评测表大致相符，属项目方自测。

## 我的笔记
