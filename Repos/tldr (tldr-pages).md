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
  - "[[Shell]]"
  - "[[CLI]]"
keywords:
  - "命令速查"
  - "终端"
  - "示例"
  - "man 手册"
  - "Linux"
  - "cheatsheet"
aliases:
  - "tldr"
summary: "社区维护的命令行常用示例速查库，主打比 man 手册更短的实战用法。"
repo: "tldr-pages/tldr"
repo_id: "MDEwOlJlcG9zaXRvcnkxNTAxOTk2Mg=="
url: "https://github.com/tldr-pages/tldr"
language: "Markdown"
stars: 64481
license: "NOASSERTION"
last_push: 2026-12-22
archived: false
starred: 2026-05-06
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# tldr-pages/tldr

## 用途与边界

`man` 手册动辄几百行，tldr 把每个命令浓缩成几条常见用法，查 `tar` 或 `lsof` 参数快得多。仓库收了 7700 多份英文示例页，覆盖常见系统，也包含一部分中文译页。

它不讲完整参数细节，排查冷门选项还得回看 `man`，且中文页数量远少于英文。部分客户端首次查询要先联网拉缓存。日常装官方 Rust 客户端 `tlrc` 后敲 `tldr` 命令即可，也能用网页端直接查。

## 相关项目

- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：搭配，课程 2026 L01 直接推荐，学命令行时拿它替代长篇 `man` 手册查常见参数。
- [[the-art-of-command-line (jlevy)|the-art-of-command-line]]：搭配，`tldr` 管单个命令速查，想一次补齐管道、文本处理与排障技巧看那页笔记。
- [[the-book-of-secret-knowledge (trimstray)|the-book-of-secret-knowledge]]：搭配，其清单收录了 `tldr`，查运维和网络排查单行脚本时可对照翻看。

## 资料入口

- [GitHub 仓库](https://github.com/tldr-pages/tldr)：多平台、多语言命令示例 Markdown 源码
- [项目主页](https://tldr.sh)：项目说明与客户端入口
- [在线网页客户端](https://tldr.inbrowser.app)：免安装查询，支持 PWA 离线缓存

最近正式发布为客户端规范 v2.3（2025-03-07），不代表示例页更新时间。许可标识为 `NOASSERTION`，`LICENSE.txt` 声明示例页采用 `CC BY 4.0`，`scripts/` 采用 `MIT`。

## 我的笔记
