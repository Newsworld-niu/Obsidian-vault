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

接手陌生大项目时靠全文搜索很容易迷路。Graphify 用 tree-sitter 把代码解析成可查询图谱，方便顺着调用链理清模块边界。适合需要摸清中大型代码库结构时使用。

工具免费开源，纯代码加 `--code-only` 可离线跑、免密钥不外传。解析文档图片才调模型，默认无遥测不控电脑，但安装时会给助手写提示或钩子。README 多次推广自家商业云服务和付费电子书。上手需 Python 3.11.5–3.14 和 `uv` 或 `pipx`，装 `graphifyy`。再跑 `graphify install`（Codex 加 `--platform codex`），并在助手输入 `/graphify .`（Codex 用 `$graphify .`）生成图谱。

## 资料入口

- [GitHub 仓库](https://github.com/Graphify-Labs/graphify)：源码、安全模型与评测说明
- [官方文档](https://docs.graphify.com)：各助手安装、命令参考与配置选项

最近正式发布为 v0.9.132（2026-12-20），采用 `Apache-2.0` 协议。

## 我的笔记
