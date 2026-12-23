---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
  - "技能与插件"
  - "笔记与知识管理"
repo_type: skill
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "代码知识图谱"
  - "tree-sitter"
  - "代码检索"
  - "Claude Code"
  - "Codex"
  - "AST"
  - "MCP"
aliases:
  - "graphify"
summary: "用 tree-sitter 本地解析代码生成知识图谱、供助手查调用链的技能与命令行工具。"
repo: "Graphify-Labs/graphify"
repo_id: "R_kgDOR4-pDw"
url: "https://github.com/Graphify-Labs/graphify"
language: "Python"
stars: 163683
license: "Apache-2.0"
last_push: 2026-12-20
archived: false
starred: 2026-07-17
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Graphify-Labs/graphify

## 用途与边界

接手陌生大项目时靠全文搜索很容易迷路。Graphify 用 tree-sitter 把代码解析成可查询图谱，方便顺着调用链摸清模块边界。配合 Claude Code 或 Codex 读中大型源码很实用。

纯代码模式完全在本地离线运行，不要密钥也不外传源码，只会在目录下生成 `graphify-out/`。解析文档或图片时才会调用模型接口，默认无遥测、不监听端口，也不控制电脑。查询记录默认写进 `~/.cache/graphify-queries.log`，可用环境变量关掉。需要 Python 3.11.5–3.14，官方 PyPI 包名带两个 `y`（`graphifyy`），装完跑 `graphify install` 即可。

## 资料入口

- [GitHub 仓库](https://github.com/Graphify-Labs/graphify)：源码、安全模型与评测说明
- [官方文档](https://docs.graphify.com)：各助手安装、命令参考与配置选项

最近正式发布为 v0.9.132（2026-12-20），采用 `Apache-2.0` 协议。

## 我的笔记
