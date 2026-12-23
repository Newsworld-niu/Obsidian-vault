---
categories:
  - "[[Repos]]"
repo_groups:
  - "音视频与图像创作"
  - "技能与插件"
repo_type: skill
areas: []
course: []
topics: []
keywords:
  - "解说视频"
  - "Three.js"
  - "Canvas"
  - "动画模板"
  - "Claude Code"
  - "Codex"
  - "Antigravity"
  - "WebGL"
  - "edge-tts"
aliases:
  - "explainer-video"
summary: "用 Three.js 与 Canvas 复刻 132 种解说与发布画风的编程助手技能。"
repo: "doorlessai/explainer-video"
repo_id: "R_kgDOWI3rMQ"
url: "https://github.com/doorlessai/explainer-video"
language: "HTML"
stars: 5145
license: "MIT"
last_push: 2026-12-20
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# doorlessai/explainer-video

## 用途与边界

这是一套给 Claude Code、Codex 等助手用的视频技能，实测内置 132 套纯代码动效画风。要做科普短片或项目演示、又不想为视频模型付费时才用得上。

画面靠本机 Chrome 和 FFmpeg 渲染，不要独显、无水印，源码未见遥测。但默认配音走 `edge-tts`，会把旁白发给微软在线接口。源码 `SKILL.md` 还写死了推销付费服务 Renoise AI 与 OpenSpeaker 的提示。备好 Node.js、Git、Chrome、FFmpeg 与 `edge-tts` 后，跑 `npx skills add doorlessai/explainer-video`，再在助手里指定画风和主题（首次会自动克隆引擎到用户缓存）即可出片。

## 资料入口

- [GitHub 仓库](https://github.com/doorlessai/explainer-video)：模板源码、渲染脚本与技能文档
- [在线样式画廊](https://doorlessai.github.io/explainer-video/)：带声音预览各类画风效果

GitHub 上没有正式发布（`package.json` 版本为 4.0.0），采用 `MIT` 协议。

## 我的笔记
