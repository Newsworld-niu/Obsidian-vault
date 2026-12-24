---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
  - "开发环境与基础设施"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "Rust"
  - "智能体框架"
  - "桌面应用"
  - "Token 压缩"
  - "OpenHuman"
aliases:
  - "openhuman"
summary: "Rust 内核的轻量多智能体运行底座与桌面应用，主打低内存占用与上下文压缩。"
repo: "tinyhumansai/openhuman"
repo_id: "R_kgDORTXxrg"
url: "https://github.com/tinyhumansai/openhuman"
language: "Rust"
stars: 43309
license: "GPL-3.0"
last_push: 2026-12-15
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/bkdgiffug/status/2126200347400036376"
created: 2026-12-25
updated: 2026-12-25
---

# tinyhumansai/openhuman

## 用途与边界

OpenHuman 是用 Rust 写的智能体运行底座，既提供 macOS、Windows 和 Linux 桌面应用，也提供可嵌入的 Rust 库，作者自测主打低内存和上下文压缩（标称 10 美元服务器可跑数百个轻量代理）。日常已经用 Claude Code 和 Codex 写作业与代码时，没必要再换一套通用助手壳。

项目 README 明确标注尚处早期测试阶段（early beta），接口和体验都还粗糙。虽然可以接 Ollama、LM Studio、MLX 本地模型，再开 Privacy Mode 在本机运行（语音转写除外，仍会发到外部服务），但默认并非如此：统计与崩溃上报（Sentry、OpenPanel、GA4）在配置里**默认开启**，且 `share_usage_data` 也默认开启——登录后会把每次运行的对话提问、模型回答及截断后的工具调用参数与结果发往 OpenHuman 官方后端，使用前务必先在隐私设置里关掉，并在配置中将 `share_usage_data` 设为 `false`。此外仓库采用 GPL-3.0 协议，闭源二次开发须留意传染性。

以后想研究 Rust 写低开销代理框架，或在服务器批量托管轻量代理时，再从 Releases 下载对应安装包，关掉上报后接入自己的模型密钥或本地 Ollama 试跑。

## 资料入口

- [GitHub 仓库](https://github.com/tinyhumansai/openhuman)：Rust 源码、桌面端工程与安装脚本说明
- [官方文档](https://tinyhumans.gitbook.io/openhuman/)：快速上手、Token 压缩与性能说明

GPL-3.0 许可。最新正式发布 v0.64.15（2026-10-09），核对提交 `737e798`。

## 原推文哪里不准

- 原推文说它「能完全本地部署」，这要自己接本地模型并打开 Privacy Mode，语音转写仍要联网；默认不是全本地，统计上报和登录后的对话内容回传（`share_usage_data`）也都默认开启，须手动关闭。

## 我的笔记
