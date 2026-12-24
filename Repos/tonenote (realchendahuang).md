---
categories:
  - "[[Repos]]"
repo_groups:
  - "界面设计与网站优化"
  - "技能与插件"
repo_type: library
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "Tone UI"
  - "设计系统"
  - "设计原则"
  - "前端规范"
  - "无障碍"
  - "Agent Skills"
aliases:
  - "tonenote"
summary: "面向人与编程助手的克制风设计系统 Tone UI，含 11 条设计原则、组件与视觉审查。"
repo: "realchendahuang/tonenote"
repo_id: "R_kgDOV3hm8Q"
url: "https://github.com/realchendahuang/tonenote"
language: "TypeScript"
stars: 377
license: "MIT"
last_push: 2026-12-20
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/realchendahuang/status/2134677260791935092"
  - "https://x.com/realchendahuang/status/2132561135174082924"
created: 2026-12-25
updated: 2026-12-25
---

# realchendahuang/tonenote

## 用途与边界

Tone UI 是专为纠偏 AI 生成网页「紫渐变、红点、套娃边框、凑数副标题」而做的克制风设计系统，包含组件注册表、真实浏览器视觉检查（需 Node.js 22+ 与本机 Chrome/Chromium/Edge）与智能体技能。平时学数理用不到，让 AI 帮你做回测看板或小工具页面时，装上后它会按这套规则检查并修改页面。

作者把规范浓缩成 11 条原则，不装包也能直接摘进提示词，最实用的几条包括：
- **奥卡姆剃刀与渐进披露**：删掉不影响理解的元素，低频设置收进次级面板；
- **层次分明与单一焦点**：靠留白和字阶分层、不堆套娃边框，一页只留一个主按钮，配色守住 90% 中性底、9% 单色字、1% 以内强调色；
- **即时反馈与容错可逆**：常规动效压在 250ms 内且页面不乱跳，可撤回操作直接执行并给撤销退路；
- **人人可用**：明暗对比度达标、字号不小于 12px、中文输入法选词回车不误提交（其余覆盖关注点分离、直觉优先、清晰可辨与习惯一致）。

上手可跑 `npx skills add realchendahuang/tonenote` 装技能，或直接去官网「给 AI 用」页面复制规范提示词。

## 资料入口

- [GitHub 仓库](https://github.com/realchendahuang/tonenote)：Tone UI 组件源码、中文说明与技能文件
- [Tone UI 官网](https://tonenote.chendahuang.com/zh)：11 条设计原则详解、组件预览与 `/zh/ai` 提示词页

MIT 许可。最新正式发布 v1.3.0（2026-12-19），核对提交 `95cdb92`。

## 我的笔记
