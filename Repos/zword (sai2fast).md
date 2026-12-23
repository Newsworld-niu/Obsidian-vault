---
categories:
  - "[[Repos]]"
repo_groups:
  - "安全与逆向分析"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Computer Systems]]"
keywords:
  - "反编译"
  - "二进制分析"
  - "MCP"
  - "逆向工程"
  - "命令行"
  - "Rust"
  - "ELF"
  - "Mach-O"
aliases:
  - "zword"
summary: "用 Rust 编写的本地二进制反编译引擎，面向 AI 智能体提供命令行与 MCP 接口。"
repo: "sai2fast/zword"
repo_id: "R_kgDOWJy3pA"
url: "https://github.com/sai2fast/zword"
language: "Rust"
stars: 4879
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# sai2fast/zword

## 用途与边界

想让编码助手直接分析编译后的程序，Zword 是个用 Rust 写的独立二进制反编译引擎。它面向安全研究和底层分析人员，支持 macOS、Linux 与 Windows，不依赖 JVM。平时不做可执行文件或固件分析时用不上。

逆向分析须限于自有程序或获合法授权的目标，遵守相关法律与许可协议。静态解析本身不运行目标程序，但 `SECURITY.md` 提醒解析不可信样本仍有解析器漏洞风险。此外，命令行模式不受 MCP 目录白名单限制，预编译包目前也尚未代码签名。想了解支持格式和安全边界，先读仓库里的 `docs/quickstart.md` 和 `SECURITY.md`。

## 相关项目

- [[rea (morluto)|rea]]：替代，本工具独立静态反编译，已有 Hopper/IDA 或需动态调试与网页逆向换那边。

## 资料入口

- [GitHub 仓库](https://github.com/sai2fast/zword)：源码、快速上手与安全边界文档

最近正式发布为 v0.2.4（2026-12-22），采用 `Apache-2.0` 协议。

## 我的笔记
