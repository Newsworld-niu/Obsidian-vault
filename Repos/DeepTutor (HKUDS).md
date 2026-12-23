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

想把教材、PDF 或 Obsidian 笔记库喂给 AI 做问答、出题和规划，可以看看这套开源学习软件。它由香港大学数据智能实验室维护，提供网页端、桌面预览包、命令行和 `SKILL.md` 技能。如果你已经在 Obsidian 里配编码助手学习，另开独立工作台会多出一份维护成本。

直接 `pip install deeptutor` 只装核心与命令行。完整网页端要装 `deeptutor[full]`，依赖 Python 3.11–3.14 和 Node.js。聊天要配一个模型。Obsidian 笔记库可以直接挂接；要给教材或笔记建索引做检索，还得另配向量模型。用在线服务要密钥或账号，本地模型可以不填密钥。试用可先下 Release 桌面包或跑 Docker，启动后先配聊天模型，要建索引再配向量模型。

## 相关项目

- [[open-notebook (lfnovo)|open-notebook]]：替代，同为开源资料问答平台，那边偏摘要和播客，本工具多出题与学习规划。
- [[agent_skills (janestreet)|agent_skills]]：替代，只想要轻量苏格拉底闭卷追问而不另搭整套平台时，直接用这份纯提示词技能更省心。
- [[CLI-Anything (HKUDS)|CLI-Anything]]：搭配，README 支持在沙盒里挂载其封装的软件命令行，需要调外部工具时配它。

## 资料入口

- [GitHub 仓库](https://github.com/HKUDS/DeepTutor)：源码、模块说明、CLI 技能文档与桌面安装包发布页
- [官方文档](https://deeptutor.info)：安装教程、知识库引擎与配置说明
- [arXiv 预印本](https://arxiv.org/abs/2604.26962)：系统设计论文

Apache-2.0 许可，最近正式发布 `v1.7.7`（2026-12-13）。

## 我的笔记
