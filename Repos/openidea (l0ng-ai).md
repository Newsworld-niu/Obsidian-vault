---
categories:
  - "[[Repos]]"
repo_groups:
  - "开发环境与基础设施"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "IDE"
  - "IntelliJ IDEA"
  - "代码编辑器"
  - "调试器"
  - "Rust"
  - "Tauri"
  - "CodeMirror"
  - "WebAssembly"
aliases:
  - "openidea"
summary: "沿用 IntelliJ IDEA 键位和布局的轻量跨平台开源集成开发环境。"
repo: "l0ng-ai/openidea"
repo_id: "R_kgDOVSLamg"
url: "https://github.com/l0ng-ai/openidea"
language: "TypeScript"
stars: 16256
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

# l0ng-ai/openidea

## 用途与边界

习惯 IntelliJ IDEA 键位又嫌它太重，可以看看这款开源替代品。它内置编辑、调试、Git、终端和数据库客户端，支持数十种语言。作者自测打开中型 Python 项目内存占 169 MB，平时只用轻编辑器就不必折腾。

README 强调 Rust 原生核心，源码实际是 Tauri 2 前端配 Rust 后端。它内置自动更新检查，中文系统默认走 CNB 镜像，README 也挂了算力赞助广告。版本还在 0.1，插件接口仍是预览版，分析深度也弱于 IDEA。试用可去 Releases 下载，macOS 支持 Homebrew。

## 相关项目

- [[rscode (rokartur)|rscode]]：替代，同为轻量开源编辑器，习惯 IDEA 键位用本工具，想沿用 VS Code 扩展换那边。

## 资料入口

- [GitHub 仓库](https://github.com/l0ng-ai/openidea)：源码、基准测试脚本与三端安装包
- [官方文档](https://openidea.sh/en/introduction)：入门说明与插件开发文档

最近正式发布为 v0.1.62（2026-12-21），采用 `Apache-2.0` 协议。

## 我的笔记
