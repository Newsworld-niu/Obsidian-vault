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

做科普短片或项目演示时，不想为视频模型按次付费，这套纯代码动效技能就能派上用场。它供 Claude Code、Codex 等助手调用，实测内置 132 套画风。

画面靠本机 Chrome 和 FFmpeg 渲染，不挑独显。但默认配音走 `edge-tts`，会把旁白发给微软在线接口。没装好或连不上 `edge-tts` 时，非 Mac 系统会悄悄变成无声。源码 `SKILL.md` 还写死了推销付费服务 Renoise AI 与 OpenSpeaker 的提示。使用前先备好 Node.js、Python、Git、Chrome、FFmpeg 和 `edge-tts`。接着跑 `npx skills add doorlessai/explainer-video` 装好技能。之后在助手里指定画风和主题即可出片，首次运行会自动把引擎克隆到用户缓存。

## 相关项目

- [[hyperframes (heygen-com)|hyperframes]]：替代，同靠本地 Chrome 与 FFmpeg 出片，本仓套现成画风，那边用 HTML 自写工程。
- [[cinetic (Leonxlnx)|cinetic]]：替代，同为助手出片技能，本仓偏科普旁白短片，那边用 Python 和 Skia 做发布动效。

## 资料入口

- [GitHub 仓库](https://github.com/doorlessai/explainer-video)：模板源码、渲染脚本与技能文档
- [在线样式画廊](https://doorlessai.github.io/explainer-video/)：带声音预览各类画风效果

GitHub 上没有正式发布（`package.json` 版本为 4.0.0），采用 `MIT` 协议。

## 我的笔记
