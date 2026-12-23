---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
repo_type: library
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "智能体记忆"
  - "Python SDK"
  - "长期记忆"
  - "MemHub"
  - "知识图谱"
  - "向量检索"
  - "Claude Code"
  - "Codex"
aliases:
  - "Hy-Memory"
summary: "给智能体接入多层长期记忆的 Python 开发库，同库附带记忆应用 MemHub。"
repo: "Tencent-Hunyuan/Hy-Memory"
repo_id: "R_kgDOVK7UKA"
url: "https://github.com/Tencent-Hunyuan/Hy-Memory"
language: "Python"
stars: 2016
license: "NOASSERTION"
last_push: 2026-11-21
archived: false
starred: 2026-10-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Tencent-Hunyuan/Hy-Memory

## 用途与边界

腾讯混元开源的智能体记忆 Python SDK，按聊天、办公和编码分链提取事实与经验。同仓库附带预览版应用 MemHub，能跨 Claude Code 和 Codex 汇总本地记忆。

数据默认落本机，不采屏幕和剪贴板，但抽记忆时会把授权内容发往所配大模型与嵌入接口。README 安装命令仍写 2.0.4，源码已是 2.0.17，且 MemHub 不支持 Windows。需 Python 3.9 以上，用 `pip` 装好后配齐对话与嵌入接口即可调用。

## 相关项目

- [[hermes-agent (NousResearch)|hermes-agent]]：搭配，本仓自带 Hermes 记忆插件，主要经 MemHub 接入，会替换其现用的记忆来源。
- [[openclaw (openclaw)|openclaw]]：搭配，本仓自带 OpenClaw 记忆插件，能自动记录和召回；安装时须手动放行安全拦截。

## 资料入口

- [GitHub 仓库](https://github.com/Tencent-Hunyuan/Hy-Memory)：Python SDK 源码、MemHub 与论文链接
- [Hy Memory 官网](https://memory.hunyuan.tencent.com/)：架构说明与模型发布入口

最近正式发布为 v1.0.8（2026-11-21，对应 MemHub）。GitHub 许可标识为 `NOASSERTION`，`LICENSE` 声明对腾讯公开的代码和权重采用 `Apache-2.0`。

## 我的笔记
