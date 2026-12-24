---
categories:
  - "[[Repos]]"
repo_groups:
  - "开发环境与基础设施"
  - "AI 编程实践"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "Rust"
  - "性能优化"
  - "代码迁移"
  - "行为录制"
  - "回放验证"
  - "MCP"
aliases:
  - "rust-anything"
summary: "录制原程序真实行为并对 Rust 改写版做等价回放与提速上限评估的本地命令行工具。"
repo: "erkamyaman/rust-anything"
repo_id: "R_kgDOVwVmZA"
url: "https://github.com/erkamyaman/rust-anything"
language: "Rust"
stars: 18249
license: "MIT"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/goan999999/status/2124662463618580858"
created: 2026-12-25
updated: 2026-12-25
---

# erkamyaman/rust-anything

## 用途与边界

Rust Anything 是本地运行的 Rust 迁移验证命令行工具（免账号、无遥测）：先用 `worth-it` 剖析原程序算出单函数提速天花板，再录制原实现的真实输入输出，对迁移后的 Rust 实现逐条回放比对行为是否一致，支持配合 Claude Code、Codex、Cursor 或 MCP 使用。以后把 Python 回测热点逐步迁成 Rust 又怕算错数时，这套回归护栏很有价值；平时日常学习用不上。

别误以为它能一键自动翻译代码：README 明确说明 Rust 代码仍须你自己或你的编程助手写，本工具只负责评估、录制与对照验证，且每个函数的代理迁移开销不低（作者示例估算单函数约 0.3M–3.9M Token）。另留意商业分层：命令行开源免费，作者还配套卖 Rust Anything Pro（含 52 项迁移技能与更细成本估算）和 Mac 端 Rustify。

装好 Rust 工具链后运行 `cargo install rust-anything`，先在项目里跑 `rust-anything doctor` 和 `rust-anything worth-it . -- <运行命令>` 看值不值得迁；确定值得迁再按 `docs/how-it-works.md` 走录制、回放和 `gate` 验收。

## 资料入口

- [GitHub 仓库](https://github.com/erkamyaman/rust-anything)：Rust 源码、安装文档 `docs/install.md` 与迁移原理
- [项目官网 rustanything.ai](https://rustanything.ai/)：文档与 Pro 版说明

MIT 许可。最新正式发布 v6.4.0（2026-12-23），核对提交 `54160af`。

## 原推文哪里不准

- 原推文开头写「一行命令直接给程序提速 32 倍」有夸大：实际代码改写仍靠 AI 或人完成（推文后文也写了），32 倍是 Fuse.js 在 5 万条字符串上用满多核的结果（单核为 5.3 倍），且 README 里也有改写后反而变慢的例子（Maskito 的两个函数）。

## 我的笔记
