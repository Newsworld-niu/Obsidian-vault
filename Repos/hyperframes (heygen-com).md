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

不用为了程序化视频搭整套 React 工程，HyperFrames 能直接把 HTML 渲染成 MP4。它适合拿前端代码批量产出产品演示或数据动图视频。

本地渲染靠无头 Chrome 和 FFmpeg，不挑独显，外加字体和影音沿用各自许可。在欧洲以外，CLI 与 Studio 默认向 PostHog 发遥测（不传视频）。CLI 可跑 `npx hyperframes telemetry disable` 或设 `HYPERFRAMES_NO_TELEMETRY=1` 关掉。用它打开的本地编辑器也会一起关。云端渲染要登 HeyGen 账号并上传工程。网页版和桌面版 Studio 也要登账号，有免费档，Pro 每月 25 美元。先装 Node.js 22.19+ 和 FFmpeg，再跑 `npx hyperframes init my-video` 建工程。进目录执行 `npx hyperframes render` 即可出片。`init` 默认还会给本机编程助手装全局技能，终端里会先问，助手代跑时直接装。不想要就加 `--skip-skills`。

## 相关项目

- [[explainer-video (doorlessai)|explainer-video]]：替代，同靠本地 Chrome 与 FFmpeg 出片，不想手写 HTML、想套现成科普画风选那边。
- [[cinetic (Leonxlnx)|cinetic]]：替代，同为程序化视频方案，本工具用 HTML 渲染，那边在助手里用 Python 出发布短片。

## 资料入口

- [GitHub 仓库](https://github.com/heygen-com/hyperframes)：框架源码、组件库与技能清单
- [官方文档](https://hyperframes.heygen.com/introduction)：上手指南、渲染配置与隐私说明
- [HyperFrames Studio](https://hyperframes.studio)：HeyGen 托管网页版与桌面端

最近正式发布为 v0.10.60（2026-12-22），采用 `Apache-2.0` 协议。

## 我的笔记
