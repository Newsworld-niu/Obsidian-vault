---
categories:
  - "[[Repos]]"
repo_groups:
  - "网络与远程访问"
  - "模型运行与评估"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "iOS"
  - "Siri"
  - "MITM"
  - "Surge"
  - "Loon"
  - "Shadowrocket"
  - "代理重写"
aliases:
  - "siri-llm"
summary: "通过 iOS 代理本地 MITM 接管国行 Siri 请求并转接外部大模型的脚本集。"
repo: "SirilLM/siri-llm"
repo_id: "R_kgDOWV3MhQ"
url: "https://github.com/SirilLM/siri-llm"
language: "JavaScript"
stars: 2749
license: "MIT"
last_push: 2026-12-20
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/linlin454136/status/2133121200486523104"
created: 2026-12-25
updated: 2026-12-25
---

# SirilLM/siri-llm

## 用途与边界

这是面向国行 iOS（支持 Surge、Loon、Egern、Quantumult X、Stash 5.0+ 与 Shadowrocket 2.2.78+）的本地网络重写脚本集，通过拦截系统发往千问的请求，将 Siri 问答、写作工具、视觉智能与生图请求改道转发给用户自配的 Claude、GPT、Gemini、Grok 或 DeepSeek 等外部接口。该方式属于绕过系统默认服务路由的非常规方案，不建议在主力敏感设备上随意启用。

主要风险与局限集中在三处：第一，依赖在代理工具中开启 HTTPS 中间人解密（MITM）并安装受信任根证书，会扩大本机流量解密面；第二，拦截并改写系统与第三方 AI 服务接口随时可能随 iOS 或服务端升级失效，也存在服务条款风险，且 README 明确注明 Quantumult X 后续运行、Stash 及新版设置面板尚未全部在真机验证；第三，你问 Siri 的话、发去的照片与自填 API 密钥均经本地脚本转交所选第三方模型或中转站并产生接口费用。

## 资料入口

- [GitHub 仓库](https://github.com/SirilLM/siri-llm)：项目说明与重写脚本源码

MIT 许可（打包的 `@nsnanocat/util` 为 Apache-2.0）。GitHub 上没有正式发布，核对提交 `a4e7673`。

## 原推文哪里不准

- 推文发于 2026 年 12 月 16 日（v1.6.2），当时所贴旧路径与「不支持小火箭」均属实，但已过时：项目于当天 14:02 UTC 搬迁至 `SirilLM/siri-llm`，16:21 UTC 的 1.7.0 起新增 Shadowrocket（需 2.2.78+）支持。

## 我的笔记
