---
categories:
  - "[[Repos]]"
repo_groups:
  - "开发环境与基础设施"
repo_type: research
areas:
  - "[[CS]]"
  - "[[Math]]"
course: []
topics:
  - "[[Computer Systems]]"
keywords:
  - "编程语言"
  - "依赖类型"
  - "形式化验证"
  - "编译器"
  - "Lean"
  - "Rust"
  - "AnTT"
  - "x86-64"
aliases:
  - "rattle"
summary: "Anthropic 开源的带形式化验证的实验性系统编程语言、证明器与 x86 模型。"
repo: "anthropics/rattle"
repo_id: "R_kgDOWXTwag"
url: "https://github.com/anthropics/rattle"
language: "Rust"
stars: 30209
license: "Apache-2.0"
last_push: 2026-12-17
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
tweets:
  - "https://x.com/greco_dev/status/2134014680871977138"
created: 2026-12-23
updated: 2026-12-23
---

# anthropics/rattle

## 用途与边界

这是 Anthropic 放出的研究预览，已明确不再维护，不适合日常开发。仓库含依赖类型语言 Rattle、证明助手 AnTT，以及 x86 与 Linux 形式模型。只有对形式化验证或编译器证明感兴趣时，才值得翻看。

它的运行门槛很高，只支持带 AVX2 的 x86-64 Linux。从源码自举构建需要 32 GiB 内存，还得跑上数小时。项目未经安全审计，前端和证明器本身也有已知漏洞。了解设计直接读仓库里的语言指南就行，不必本地编译。

## 资料入口

- [GitHub 仓库](https://github.com/anthropics/rattle)：语言、证明器源码与示例目录
- [Rattle 语言指南](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md)：语法、契约与缺失特性说明

README 没有给出单独官网。GitHub 上没有正式发布，采用 `Apache-2.0` 协议（第三方许可见根目录 `NOTICE`）。

## 我的笔记
