---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
  - "AI 编程实践"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[CLI]]"
keywords:
  - "编程智能体"
  - "终端界面"
  - "TypeScript SDK"
  - "RPC"
  - "扩展"
  - "智能体外壳"
  - "Node.js"
aliases:
  - "pi"
summary: "极简可扩展的终端编程智能体外壳，同时拆出统一模型接口与 TypeScript 开发套件。"
repo: "earendil-works/pi"
repo_id: "R_kgDOPbFNkw"
url: "https://github.com/earendil-works/pi"
language: "TypeScript"
stars: 128154
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-10-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# earendil-works/pi

## 用途与边界

Pi 既是极简终端编程助手，也是 TypeScript 智能体套件，OpenClaw 有部分代码改自它。它故意不内置规划模式和子智能体，主要适合想自己写扩展或做二次开发的人。

它没有内置权限隔离，读写文件和执行 Shell 前都不逐条询问，高风险任务应放进容器。对话发往所配模型方，运行时会从 `pi.dev` 同步模型目录，也可改配本地模型。需 Node 22.19+，跑官网脚本装完在项目目录启动 `pi`，再用 `/login` 绑定密钥或订阅。

## 相关项目

- [[openclaw (openclaw)|openclaw]]：衍生项目，OpenClaw 部分代码改自本仓，想要常驻网关并接二十多款聊天软件时选那边。
- [[magpie (yetone)|magpie]]：搭配，magpie 已适配 Pi，可把多家 API 密钥聚成本地网关；转用订阅有封号风险。
- [[deepseek-harness (deepseek-ai)|deepseek-harness]]：替代，同为可扩展智能体外壳；本工具只做极简终端，要网页界面和桌面操控看它（预览版）。

## 资料入口

- [GitHub 仓库](https://github.com/earendil-works/pi)：各子包源码、隔离文档与扩展开发说明
- [Pi 官网与文档](https://pi.dev)：安装指南、模型目录与演示

最近正式发布为 v1.11.0（2026-12-21），采用 `MIT` 协议（二次分发不可沿用官方 Google OAuth 客户端）。

## 我的笔记
