---
categories:
  - "[[Repos]]"
repo_groups:
  - "技能与插件"
  - "电脑操作自动化"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
  - "[[Python]]"
keywords:
  - "命令行接口"
  - "软件自动化"
  - "GIMP"
  - "CLI-Hub"
  - "Claude Code"
  - "Codex"
  - "Cursor"
aliases:
  - "CLI-Anything"
summary: "为桌面软件自动生成命令行接口与对应 AI 技能的跨助手插件和工具集。"
repo: "HKUDS/CLI-Anything"
repo_id: "R_kgDORhiEjA"
url: "https://github.com/HKUDS/CLI-Anything"
language: "Python"
stars: 75232
license: "Apache-2.0"
last_push: 2026-11-20
archived: false
starred: 2026-11-23
is_starred: true
status:
trial: "unrecorded"
tweets:
  - "https://x.com/mingzi206/status/2124806740478988552"
  - "https://x.com/bkdgiffug/status/2126200347400036376"
created: 2026-12-23
updated: 2026-12-23
---

# HKUDS/CLI-Anything

## 用途与边界

不想让助手截屏点鼠标操控软件，CLI-Anything 能把软件封装成命令行。生成器支持 Claude Code、Codex、Cursor 等助手。仓内还附带一批现成软件的技能，不做本地软件自动化暂时用不上。

多数脚本装在用户目录，OpenCode 可选项目级。源码不装钩子，但 Qodercli 的安装脚本会改全局 `~/.qoder.json`。README 没提 `cli-hub` 默认向 PostHog 发统计并查父进程。关闭须设 `CLI_HUB_NO_ANALYTICS=1`。起步先装 Python 3.10+ 与原软件。装完 `cli-anything-hub` 后，用 `cli-hub install` 装具体工具。目录里没有的软件，再在助手里装生成器插件。想让助手自己找工具，另装 `cli-hub-meta-skill`。

## 相关项目

- [[DeepTutor (HKUDS)|DeepTutor]]：搭配，同实验室出品，DeepTutor 可在执行沙盒里直接挂载本工具封装的软件命令行。
- [[cua (trycua)|cua]]：替代，cua 靠界面元素树加截图操控图形界面；软件能封装成命令行用本工具，否则换它。

## 资料入口

- [GitHub 仓库](https://github.com/HKUDS/CLI-Anything)：生成器插件、各软件命令行源码与技能目录
- [CLI-Hub 目录网站](https://clianything.cc/)：浏览和检索社区已生成的软件命令行工具

最近正式发布为 v0.4.0（2026-06-25），采用 `Apache-2.0` 协议。

## 我的笔记
