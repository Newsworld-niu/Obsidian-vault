---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
  - "笔记与知识管理"
repo_type: app
areas:
  - "[[CS]]"
  - "[[Learning]]"
course: []
topics: []
keywords:
  - "AI 辅导"
  - "个性化学习"
  - "知识库"
  - "测验"
  - "RAG"
  - "DeepTutor"
  - "Obsidian"
  - "EduHub"
  - "CLI"
aliases:
  - "DeepTutor"
summary: "港大团队开源的 AI 学习工作台，整合多引擎知识库、测验与可见记忆。"
repo: "HKUDS/DeepTutor"
repo_id: "R_kgDOQwI8Aw"
url: "https://github.com/HKUDS/DeepTutor"
language: "Python"
stars: 68637
license: "Apache-2.0"
last_push: 2026-12-21
archived: false
starred: 2026-10-22
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# HKUDS/DeepTutor

## 用途与边界

想把整本教材、PDF 或本地 Obsidian 笔记库喂给 AI 做持续问答、出题和路径规划时，可以看看这套开源学习软件。它由香港大学数据智能实验室维护，兼顾网页端、桌面预览包和命令行接口，还附带 `SKILL.md` 方便给 Codex 或 Claude Code 调用，但如果你平时已经习惯直接在 Obsidian 配编码助手学习，另开一套独立工作台会多出一份模型配置和维护成本。源码把检索增强（RAG）和功能拆得很细，直接 `pip install deeptutor` 只装最小核心与命令行，完整网页端需要 `deeptutor[full]` 并满足 Python 3.11–3.14 及 Node.js 环境，且模型都要自备密钥或账号登录。想省事试用，先去 Release 下桌面包，或用 Docker 启动后填一个模型提供商体验。

## 资料入口

- [GitHub 仓库](https://github.com/HKUDS/DeepTutor)：源码、模块说明、CLI 技能文档与桌面安装包发布页
- [官方文档](https://deeptutor.info)：安装教程、知识库引擎与配置说明
- [arXiv 预印本](https://arxiv.org/abs/2604.26962)：系统设计论文

Apache-2.0 许可，最近正式发布 `v1.7.7`（2026-12-13）。

## 我的笔记
