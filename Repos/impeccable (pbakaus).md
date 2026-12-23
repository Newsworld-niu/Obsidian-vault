---
categories:
  - "[[Repos]]"
repo_groups:
  - "界面设计与网站优化"
  - "技能与插件"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "界面评审"
  - "设计指令"
  - "无障碍"
  - "前端"
  - "编程助手"
  - "Claude Code"
  - "Codex"
  - "Rust"
aliases:
  - "impeccable"
summary: "面向编程助手的前端界面评审与微调技能，附带终端静态检测与浏览器扩展。"
repo: "pbakaus/impeccable"
repo_id: "R_kgDOQWgufQ"
url: "https://github.com/pbakaus/impeccable"
language: "Rust"
stars: 129378
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-10-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# pbakaus/impeccable

## 用途与边界

想在已有前端页面上逐块评审和打磨，Impeccable 给编程助手补齐了 24 条设计指令和 63 条检测规则。它还附带独立命令行和 Chrome 扩展，不写前端产品时用不上。

本地技能和检测免账号免密钥，源码另含可选账号模块。安装器会写进助手目录并提示装编辑钩子，且 Claude Code 下的钩子绕过模型审批，首次编辑可能自动下载引擎。新建设计的目录遥测会先询问，每日更新检查则单独运行（设 `IMPECCABLE_OFFLINE=1` 可全关）。项目根目录跑 `npx impeccable install`，重载助手后执行 `/impeccable init` 即可。

## 资料入口

- [GitHub 仓库](https://github.com/pbakaus/impeccable)：多助手技能包、Rust 检测引擎与钩子清单
- [官方文档站](https://impeccable.style/docs)：24 条设计指令、钩子说明与隐私页

最近正式发布为 engine-v0.1.55（2026-12-21），采用 `Apache-2.0` 协议。

## 我的笔记
