---
categories:
  - "[[Repos]]"
repo_groups:
  - "数学与机器学习"
  - "笔记与知识管理"
repo_type: app
areas:
  - "[[Math]]"
course: []
topics: []
keywords:
  - "Obsidian 插件"
  - "TikZ"
  - "交换图"
  - "LaTeX"
  - "Vim 键位"
  - "tikzpicture"
  - "tikzcd"
aliases:
  - "obsidian-tikz-editor-beta"
summary: "在 Obsidian 内可视化绘制 TikZ 图形与交换图的类 Vim 插件。"
repo: "JonHu1024/obsidian-tikz-editor-beta"
repo_id: "R_kgDOT4aC1g"
url: "https://github.com/JonHu1024/obsidian-tikz-editor-beta"
language: "JavaScript"
stars: 2
license:
last_push: 2026-11-01
archived: false
starred: 2026-09-07
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# JonHu1024/obsidian-tikz-editor-beta

## 用途与边界

想在 Obsidian 里画数学示意图又不想手敲坐标，可以试试这个带类 Vim 快捷键的插件，它同时包了自由画布的 `tikzpicture` 和嵌入 `tikzcd-editor` 引擎的交换图网格。如果笔记里很少插 TikZ 图，眼下不必折腾。它还没上架社区商店，得把仓库根目录的 `main.js`、`manifest.json` 和 `styles.css` 手动拷进插件目录，而且交换图模式的按键写死不能重绑。另外弹窗里的实时预览只是 SVG 加 KaTeX 的近似绘制，从 `src/main.ts` 看它不负责在阅读视图里渲染 `tikz` 代码块。装好后从命令面板运行 `Open TikZ Editor` 即可开始。

## 资料入口

- [GitHub 仓库](https://github.com/JonHu1024/obsidian-tikz-editor-beta)：构建产物、完整使用指南与 `Dev.md` 架构说明

README 没有给出单独官网。GitHub 上没有正式发布（`manifest.json` 版本 1.0.0），仓库无许可证文件且 README 未作许可声明，仅 `package.json` 标为 MIT，复用前建议问作者。

## 我的笔记
