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
  - "逆向工程"
  - "Hopper"
  - "Ghidra"
  - "IDA"
  - "MCP"
  - "二进制"
  - "Frida"
  - "Node.js"
aliases:
  - "rea"
summary: "让 AI 编码助手在本机调用反编译与分析工具检查软件实现的 MCP 和命令行框架。"
repo: "morluto/rea"
repo_id: "R_kgDOSB6hVQ"
url: "https://github.com/morluto/rea"
language: "TypeScript"
stars: 507007
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-10-26
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# morluto/rea

## 用途与边界

把 Hopper、Ghidra、IDA 等工具接进编程助手，这就是 REA 做的本地逆向分析框架。它面向安全研究、互操作分析和软件底层学习者，覆盖原生二进制、Electron、网页、Android 与固件。日常不做逆向排查时基本用不上。

`DISCLAIMER.md` 写明它仅限合法研究与授权分析，不得用于绕过 DRM、授权校验或反作弊。调用 IDA Pro、Hopper 等商业反编译工具，仍须另行购买正版授权。REA 不是安全沙盒，分析引擎以当前用户权限运行，动态观测和调试还会附加进程或执行代码。可选的 HTTP MCP 模式走明文且无认证，只宜留在隔离环境。想了解前提和风险边界，先读仓库里的 `DISCLAIMER.md` 和 `SECURITY.md`。

## 资料入口

- [GitHub 仓库](https://github.com/morluto/rea)：源码、免责声明与安全边界文档
- [项目官网](https://rea.tools)：工具概览与常见问题

最近正式发布为 rea-agents v7.2.0（2026-12-17），采用 `MIT` 协议。

## 我的笔记
