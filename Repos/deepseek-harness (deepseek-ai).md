---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
  - "电脑操作自动化"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "DeepSeek"
  - "dsh"
  - "智能体外壳"
  - "插件架构"
  - "网页界面"
  - "Cordis"
  - "桌面操控"
aliases:
  - "deepseek-harness"
summary: "DeepSeek 开源的插件化智能体外壳预览版，提供网页界面、终端与桌面操控能力。"
repo: "deepseek-ai/deepseek-harness"
repo_id: "R_kgDOT3T1gw"
url: "https://github.com/deepseek-ai/deepseek-harness"
language: "TypeScript"
stars: 298475
license: "MIT"
last_push: 2026-12-17
archived: false
starred: 2026-08-14
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# deepseek-ai/deepseek-harness

## 用途与边界

DeepSeek 推出的免费开源智能体外壳，提供网页界面、命令行与 Python SDK，兼顾编码和桌面操控。它还在开发者预览期，接口会有不兼容变动。

安全说明写明项目未经安全审计，可跑模型生成的命令和第三方插件。内置桌面操控默认开启，按应用弹窗审批。网页版和桌面版默认上报使用分析，界面里没有开关，启动前设 `DSH_TELEMETRY_DISABLED=1` 才能关。对话会发往所配模型。会话记录只在你主动提交反馈时，才另外传给官方。需 Node 24.22.3+ 或 26.13.1+，跑 `npx @deepseek-ai/dsh web` 后在设置填密钥并选工作区。

## 相关项目

- [[pi (earendil-works)|pi]]：替代，同为可扩展智能体外壳；本工具还在预览期，带网页和桌面界面，只要终端助手选 Pi。
- [[k-graph-saas (KrisWuli006)|k-graph-saas]]：搭配，那套团队图谱平台自带 `dsh` 插件，已部署时可把知识图谱嵌进本工具界面。

## 资料入口

- [GitHub 仓库](https://github.com/deepseek-ai/deepseek-harness)：源码、安全说明与插件架构文档
- [在线文档](https://deepseek-harness.github.io/deepseek-harness/)：网页界面、模型配置、桌面操控与插件开发指南

GitHub 上没有正式发布，采用 `MIT` 协议。

## 我的笔记
