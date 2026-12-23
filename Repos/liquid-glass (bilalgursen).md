---
categories:
  - "[[Repos]]"
repo_groups:
  - "界面设计与网站优化"
repo_type: library
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "React"
  - "UI 组件"
  - "WebGL"
  - "玻璃效果"
  - "Tailwind CSS"
  - "shadcn"
  - "WebGL2"
  - "UI SDK"
aliases:
  - "liquid-glass"
summary: "基于 WebGL2 折射与弹簧物理效果的 React 玻璃质感前端组件源码集。"
repo: "bilalgursen/liquid-glass"
repo_id: "R_kgDOVcakMQ"
url: "https://github.com/bilalgursen/liquid-glass"
language: "TypeScript"
stars: 7626
license: "MIT"
last_push: 2026-12-15
archived: false
starred: 2026-12-06
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# bilalgursen/liquid-glass

## 用途与边界

用常规 CSS 很难做出逼真的玻璃折射和弹簧阻尼，这套 React 源码组件库改用 WebGL2 补上了这类质感控件。它主体是前端代码组件，另附可选 AI 技能。

组件直接写进项目代码，但要求 React 19、Tailwind CSS v4 和 `@/` 别名。多数交互组件还依赖处于 beta 版的 UI SDK。备好前端环境后，跑 `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json`，切记别改成 `@latest`。拉进本地后再从组件目录 `import` 即可渲染。

## 资料入口

- [GitHub 仓库](https://github.com/bilalgursen/liquid-glass)：组件源码、WebGL2 渲染引擎与可选 AI 技能
- [官方文档站](https://liquidglass.onemorethink.dev)：组件交互演示、参数说明与 `llms.txt`

GitHub 上没有正式发布，采用 `MIT` 协议。

## 我的笔记
