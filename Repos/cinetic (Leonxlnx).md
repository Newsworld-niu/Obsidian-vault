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
  - "产品发布视频"
  - "动态图形"
  - "Remotion"
  - "Claude Code"
  - "Codex"
  - "FFmpeg"
  - "Skia"
aliases:
  - "cinetic"
summary: "指导编程助手用代码创作产品发布短片与动态图形的本地渲染技能。"
repo: "Leonxlnx/cinetic"
repo_id: "R_kgDOUxXGPw"
url: "https://github.com/Leonxlnx/cinetic"
language: "TypeScript"
stars: 9287
license: "MIT"
last_push: 2026-12-19
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Leonxlnx/cinetic

## 用途与边界

给软件或开源项目做发布短片和界面动效，Cinetic v3 能让编程助手直接产出可改代码的成片。新版主力 `cinetic-studio` 已脱离旧版 Remotion 套件。

成片靠本机 Python 3.10+、Skia、OpenCV 和 FFmpeg 渲染，不挑独显。内置配乐目录只索引第三方音频链接，商用前要逐条核对 CC 协议并署名。先跑 `npx skills add Leonxlnx/cinetic --skill cinetic-studio` 装技能。系统里需装好带 libx264 的 FFmpeg。再到影片项目的 Python 环境里执行 `python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless`。最后在助手里调用 `$cinetic-studio` 提需求即可出片。

## 相关项目

- [[explainer-video (doorlessai)|explainer-video]]：替代，同为助手视频技能，本仓偏软件发布与界面动效，做带旁白科普短片看那边。
- [[hyperframes (heygen-com)|hyperframes]]：替代，同为免独显代码视频工具，习惯直接写 HTML 工程并批量渲染 MP4 时换那边。

## 资料入口

- [GitHub 仓库](https://github.com/Leonxlnx/cinetic)：v3 技能源码、特效参考、示例与旧版套件

README 没有给出独立官网或文档站。最近正式发布为 v3.0.0（2026-12-16），采用 `MIT` 协议。

## 我的笔记
