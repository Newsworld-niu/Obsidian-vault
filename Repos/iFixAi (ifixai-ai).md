---
categories:
  - "[[Repos]]"
repo_groups:
  - "模型运行与评估"
  - "技能与插件"
  - "智能体框架与应用"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[CLI]]"
keywords:
  - "智能体评测"
  - "AI 审计"
  - "红队测试"
  - "AI 治理"
  - "命令行"
aliases:
  - "iFixAi"
summary: "通过模拟业务场景与异源裁判模型审计 AI 智能体越权和对齐风险的命令行工具。"
repo: "ifixai-ai/iFixAi"
repo_id: "R_kgDOSN5LZA"
url: "https://github.com/ifixai-ai/iFixAi"
language: "Python"
stars: 47443
license: "Apache-2.0"
last_push: 2026-12-21
archived: false
starred: 2026-10-30
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# ifixai-ai/iFixAi

## 用途与边界

iFixAi 专门审计带对话接口的 AI 智能体，默认跑 10 项红队与权限检查并给 A 到 F 评级。没自己开发上线智能体服务的话，平时学习用不上。

工具开源免费，但交互运行时会推广官方商业 Pro 审计，同意后会向本机助手配置写入远程 MCP。它不控电脑，但本地报告和续跑检查点留存完整未脱敏问答。演示免密钥；实测须另装裁判依赖、写环境配置并自备付费裁判密钥，探针会发真实请求，务必对测试环境跑。源码显示它默认向美国 PostHog 发带持久安装 ID 的遥测（README 未提），可用 `DO_NOT_TRACK=1` 关。上手需 Python 3.10+，建虚拟环境装包后可先跑 `mock` 演示。

## 资料入口

- [GitHub 仓库](https://github.com/ifixai-ai/iFixAi)：源码、检查项清单、助手插件与安全说明
- [项目官网](https://www.ifixai.ai)：产品介绍与审计示例

最近正式发布为 v4.4.0（2026-11-20），采用 `Apache-2.0` 协议。

## 我的笔记
