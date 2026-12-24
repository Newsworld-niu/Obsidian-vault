---
categories:
  - "[[Repos]]"
repo_groups:
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "PDF 阅读器"
  - "EPUB"
  - "3D 书架"
  - "Three.js"
  - "PWA"
  - "离线阅读"
aliases:
  - "folio"
summary: "离线前端 PWA 阅读器，把本地 PDF/EPUB 渲染成 3D 书架与可翻页立体书。"
repo: "proclus381/folio"
repo_id: "R_kgDOV16LkA"
url: "https://github.com/proclus381/folio"
language: "JavaScript"
stars: 104
license:
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/deceitfulmason/status/2135755970588602582"
created: 2026-12-25
updated: 2026-12-25
---

# proclus381/folio

## 用途与边界

Folio 是一个网页版阅读器，装好后断网也能用，内置 Three.js、`pdf.js` 和 `pdf-lib`，能把导入的 PDF、EPUB 和 TXT 渲染成带光照和书脊的 3D 书架与可翻页立体书，附带荧光笔、钢笔批注和本地备份功能，文件完全留在浏览器本机存储中。看长篇教材想换个拟物翻书氛围时可以尝鲜，但真要快速查公式、双栏对比或做大量摘录时，不如常规 PDF 阅读器高效。

项目尚小且文档缺失：仓库根目录没有 `README.md` 也没有许可证文件，依赖静态目录结构与 `manifest.webmanifest` / `index.html` 才能看清定位；数据存在浏览器本地存储里，清缓存前须用内建备份导出，3D 渲染在老设备或大体积扫描版 PDF 上也会更耗电。

不用本地构建，直接打开托管演示网页就能拖入 PDF 试，也可本地起一个静态文件服务打开 `index.html`。

## 资料入口

- [在线网页版](https://proclus381.github.io/folio/)：免安装直接打开试用
- [GitHub 仓库](https://github.com/proclus381/folio)：静态前端源码、`manifest.webmanifest` 与内嵌前端依赖

仓库未见 `README.md` 与项目级许可声明，复用代码前须问作者。GitHub 上没有正式发布，核对提交 `a158af0`。

## 我的笔记
