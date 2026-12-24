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
  - "持久化记忆"
  - "MCP"
  - "Claude Code"
  - "Codex"
  - "Antigravity"
  - "BM25"
aliases:
  - "agentmemory"
summary: "面向多种编程助手的本地优先持久记忆 MCP 服务与自动记录钩子，免配外部数据库。"
repo: "rohitg00/agentmemory"
repo_id: "R_kgDORYX6aQ"
url: "https://github.com/rohitg00/agentmemory"
language: "TypeScript"
stars: 31096
license: "Apache-2.0"
last_push: 2026-12-24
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

# rohitg00/agentmemory

## 用途与边界

AgentMemory 给 Claude Code、Codex、Cursor、Antigravity 等编程助手补跨会话共享记忆，提供 54 个 MCP 工具和自动捕获钩子（Claude Code 为 12 个、Codex 为 6 个），默认不依赖外部数据库，把决策与历史留在本地并用 BM25 检索。长期在一个代码库里频繁切不同助手、老要重复交代上下文时才值得装；平时写独立作业用不到。

要留意隐私、分词与外发边界：安装时会往所选助手写入钩子，自动抓取工具调用记录并做密钥脱敏；若主要用中文记内容，需另装分词包（`npm install @node-rs/jieba tiny-segmenter`），否则整段中文会被当成一个词导致关键词难命中。默认不外发，语义向量检索可设 `EMBEDDING_PROVIDER=local` 在本机免费算（仅首次下载模型联网）。选了 OpenAI、Voyage、Cohere、OpenRouter 等远程向量服务，片段会发给对方；用 `AGENTMEMORY_LLM_PROVIDER` 选了云端大模型，不必打开自动压缩也会外发会话内容做摘要和记忆整理（整理默认开启，设 `CONSOLIDATION_ENABLED=false` 可关）。再开 `AGENTMEMORY_AUTO_COMPRESS=true` 请求会更多；这些都可能产生接口费，大模型也可以改接本机 Ollama。README 里的 HotpotQA 榜单领先属作者自测检索对比。

想试用需 Node.js 20 及以上，执行 `npx -y @agentmemory/agentmemory@latest` 按向导勾选要接入的助手与本地存储模式即可。

## 资料入口

- [GitHub 仓库](https://github.com/rohitg00/agentmemory)：源码、各助手钩子配置与中文说明 `READMEs/README.zh-CN.md`
- [官方文档](https://www.agent-memory.dev/docs)：安装、嵌入模型配置与检索基准说明

Apache-2.0 许可。最新正式发布 v0.9.40（2026-12-23），核对提交 `dab390e`。

## 我的笔记
