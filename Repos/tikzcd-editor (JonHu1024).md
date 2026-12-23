---
categories:
  - "[[Repos]]"
repo_groups:
  - "数学与机器学习"
repo_type: app
areas:
  - "[[Math]]"
course: []
topics: []
keywords:
  - "TikZ"
  - "交换图"
  - "LaTeX"
  - "可视化编辑器"
  - "范畴论"
  - "tikzcd"
aliases:
  - "tikzcd-editor"
summary: "在网格画布上拖拽绘制数学交换图并导出 tikzcd LaTeX 代码的网页工具。"
repo: "JonHu1024/tikzcd-editor"
repo_id: "R_kgDOTu1d9g"
url: "https://github.com/JonHu1024/tikzcd-editor"
language:
stars: 1
license: "MIT"
last_push: 2020-10-31
archived: false
starred: 2026-09-07
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# JonHu1024/tikzcd-editor

## 用途与边界

这是上游 `yishn/tikzcd-editor` 的复刻仓库，本身是个轻量网页工具。在网格里点选节点和箭头就能画数学交换图（commutative diagram）。画完可直接导出 LaTeX 的 `tikzcd` 代码，或生成压缩分享链接。平时不画交换图，或直接用内嵌同款引擎的 Obsidian 插件，就用不上它。

这份复刻的最近推送停在 2020 年，构建依赖陈旧，README 里的发布页和克隆地址仍指向上游。它只管交换图，不能画函数图像或一般几何图。想用不必本地编译，直接打开原作者托管的在线版就行。

## 相关项目

- [[obsidian-tikz-editor-beta (JonHu1024)|obsidian-tikz-editor-beta]]：替代，内嵌本工具的交换图网格引擎，在 Obsidian 记笔记时直接用它免切网页。

## 资料入口

- [GitHub 仓库](https://github.com/JonHu1024/tikzcd-editor)：复刻源码与构建说明
- [在线编辑器](https://tikzcd.yichuanshen.de/)：浏览器直接绘制并导出 `tikzcd` 代码
- [上游发布页](https://github.com/yishn/tikzcd-editor/releases)：原作者打包的离线静态文件

GitHub 上没有正式发布（`package.json` 标注 0.9.0），采用 `MIT` 许可。

## 我的笔记
