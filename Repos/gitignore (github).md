---
categories:
  - "[[Repos]]"
repo_groups:
  - "命令行与版本控制"
repo_type: collection
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Git]]"
keywords:
  - "Git"
  - "忽略规则"
  - "模板"
  - "版本控制"
  - "gitignore"
  - "Obsidian"
aliases:
  - "gitignore"
summary: "GitHub 官方维护的多语言、编辑器与工具 .gitignore 规则模板库。"
repo: "github/gitignore"
repo_id: "MDEwOlJlcG9zaXRvcnkxMDYyODk3"
url: "https://github.com/github/gitignore"
language:
stars: 176648
license: "CC0-1.0"
last_push: 2026-12-11
archived: false
starred: 2026-05-25
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# github/gitignore

## 用途与边界

GitHub 建库下拉菜单里的忽略规则，就来自这份官方维护的模板库。根目录放主流语言规则，Global 收系统和编辑器配置，community 还带 Obsidian 模板。

单个语言模板往往不够用，通常要把 Global 里的系统规则拼进去，或者单独设成全局忽略。照抄前最好先看一遍，像 `C++.gitignore` 连 `Makefile` 都会忽略，手写脚本容易踩坑。用的时候进仓库按目录挑文件拼进项目根目录就行。

## 相关项目

- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：搭配，先看 2026 L05（英文）弄懂 Git 追踪，再从本仓挑语言和系统模板拼接。

## 资料入口

- [GitHub 仓库](https://github.com/github/gitignore)：根目录、`Global` 与 `community` 三类模板
- [GitHub 忽略文件说明](https://docs.github.com/en/get-started/git-basics/ignoring-files)：全局与项目级 `.gitignore` 配置文档

GitHub 上没有正式发布，采用 `CC0-1.0` 协议。

## 我的笔记
