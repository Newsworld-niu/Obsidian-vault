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
  - "[[Shell]]"
  - "[[CLI]]"
keywords:
  - "cd"
  - "目录跳转"
  - "终端"
  - "Shell"
  - "Python"
  - "zsh"
aliases:
  - "autojump"
summary: "按访问频次记录常用路径、用 j 关键词快速跳转目录的命令行工具。"
repo: "wting/autojump"
repo_id: "MDEwOlJlcG9zaXRvcnkxMDcyNTg="
url: "https://github.com/wting/autojump"
language: "Python"
stars: 16975
license: "NOASSERTION"
last_push: 2025-02-27
archived: false
starred: 2026-05-06
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# wting/autojump

## 用途与边界

总在深层目录间反复切路径很费事，autojump 会按访问权重记路，敲 `j` 加片段就能直达。它原生支持 Linux 与 macOS 的 bash 和 zsh，还附带 `jo` 命令打开图形文件管理器。

目录必须先访问过才能跳，也不支持横杠开头，bash 下覆盖 `PROMPT_COMMAND` 会失效。README 仍写兼容 Python 2.6，但源码脚本头实际已写死调用 `python3`。装完按仓库说明把初始化脚本写进终端配置就能用。

## 相关项目

- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：前置，2020 L02 讲义提到用它按访问频次跳转目录，补完命令行基础后可配进终端。

## 资料入口

- [GitHub 仓库](https://github.com/wting/autojump)：源码、各系统安装与 shell 接入说明

README 没有给出单独官网。GitHub 上没有正式发布（`CHANGES.md` 记至 v22.4.0）。许可标识为 `NOASSERTION`，`LICENSE.txt` 与 README 声明采用 `GNU GPLv3+`。

## 我的笔记
