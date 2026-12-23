---
categories:
  - "[[Repos]]"
repo_groups:
  - "命令行与版本控制"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Vim]]"
keywords:
  - "Vim 插件"
  - "模糊查找"
  - "文件跳转"
  - "Vimscript"
  - "MRU"
aliases:
  - "ctrlp.vim"
summary: "纯 Vimscript 编写的 Vim 模糊查找插件，支持文件、缓冲区与最近记录跳转。"
repo: "ctrlpvim/ctrlp.vim"
repo_id: "MDEwOlJlcG9zaXRvcnkyMjUzOTU5Mg=="
url: "https://github.com/ctrlpvim/ctrlp.vim"
language: "Vim Script"
stars: 5640
license: "NOASSERTION"
last_push: 2026-07-25
archived: false
starred: 2026-05-13
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# ctrlpvim/ctrlp.vim

## 用途与边界

在原生 Vim 里按 `Ctrl+P` 模糊查文件、缓冲区和最近打开记录，这款纯脚本插件开箱即用。它完全用 Vimscript 编写且零外部依赖，如果不常用 Vim 写项目，现在不必装。

内置扫描默认上限 10000 个文件，也不会自动读 `.gitignore`，大仓库得换外部命令。配了 `g:ctrlp_user_command` 之后，`wildignore` 和自定义忽略都会失效。Vim 8 及以上直接克隆进原生插件目录就能启用。

## 相关项目

- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：前置，2020 L03 编辑器讲义提到本插件，先按讲义摸熟 Vim 基础操作再装它。

## 资料入口

- [GitHub 仓库](https://github.com/ctrlpvim/ctrlp.vim)：源码、常用配置与 `doc/ctrlp.txt` 文档
- [项目主页](https://ctrlpvim.github.io/ctrlp.vim)：安装说明与快捷键速查

GitHub 上没有正式发布（帮助文档标 v1.80）。许可标识为 `NOASSERTION`，`LICENSE.txt` 与 README 声明采用 `Vim License`。

## 我的笔记
