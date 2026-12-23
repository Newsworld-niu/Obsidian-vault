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

想在 Obsidian 里画数学图又不想手敲坐标，可以试试这个带类 Vim 快捷键的插件。它同时支持自由画布的 `tikzpicture` 和嵌入 `tikzcd-editor` 的交换图网格。笔记里很少插 TikZ 图的话，眼下不必折腾。

README 只给了手动安装，需拷入 `main.js`、`manifest.json` 和 `styles.css`。把它们放进 `.obsidian/plugins/tikz-editor/`，再到社区插件里启用。之后从命令面板运行 `Open TikZ Editor` 即可。弹窗里只是 SVG 加 KaTeX 近似预览，它只管生成代码。想在笔记里看到成图，还得另装 TikZJax 插件。另外按 Esc 关闭会自动写回改动，交换图模式的按键也写死不能重绑。

## 相关项目

- [[tikzcd-editor (JonHu1024)|tikzcd-editor]]：同源，本插件的交换图模式移植自 `yishn/tikzcd-editor`，该仓是上游复刻网页版。

## 资料入口

- [GitHub 仓库](https://github.com/JonHu1024/obsidian-tikz-editor-beta)：构建产物、完整使用指南与 `Dev.md` 架构说明

README 没有给出单独官网。GitHub 上没有正式发布（`manifest.json` 版本 1.0.0），仓库无许可证文件且 README 未作许可声明，仅 `package.json` 标为 MIT，复用前建议问作者。

## 我的笔记
