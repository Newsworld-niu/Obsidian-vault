---
categories:
  - "[[Repos]]"
repo_groups:
  - "音视频与图像创作"
  - "技能与插件"
repo_type: library
areas: []
course: []
topics: []
keywords:
  - "视频剪辑"
  - "HTML 转视频"
  - "MP4"
  - "动画"
  - "FFmpeg"
  - "GSAP"
  - "HeyGen"
  - "Claude Code"
  - "Codex"
aliases:
  - "hyperframes"
summary: "HeyGen 开源的 HTML 转 MP4 视频框架与命令行，附带编程助手技能。"
repo: "heygen-com/hyperframes"
repo_id: "R_kgDORi26-Q"
url: "https://github.com/heygen-com/hyperframes"
language: "TypeScript"
stars: 111662
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# heygen-com/hyperframes

## 用途与边界

不想为了做条程序化视频去搭 React 工程，HyperFrames 能直接把 HTML 渲染成 MP4。它支持编程助手调用，适合做演示短片或数据动图，没视频需求时用不上。

本地渲染靠无头 Chrome 和 FFmpeg，不要独显且免费，但额外素材沿用各自许可。在欧洲以外，CLI 和 Studio 默认向 PostHog 发遥测（不传视频），可按隐私文档关闭。云端渲染和 Studio Pro 订阅（每月 25 美元）需登 HeyGen 账号并上传工程。装好 Node.js 22.19+ 与 FFmpeg 后，用 `npx hyperframes init` 建项目，再 `render` 出片或给助手装技能。

## 资料入口

- [GitHub 仓库](https://github.com/heygen-com/hyperframes)：框架源码、组件库与技能清单
- [官方文档](https://hyperframes.heygen.com/introduction)：上手指南、渲染配置与隐私说明
- [HyperFrames Studio](https://hyperframes.studio)：HeyGen 托管网页版与桌面端

最近正式发布为 v0.10.60（2026-12-22），采用 `Apache-2.0` 协议。

## 我的笔记
