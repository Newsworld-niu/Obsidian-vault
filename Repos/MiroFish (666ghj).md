---
categories:
  - "[[Repos]]"
repo_groups:
  - "智能体框架与应用"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "群体智能"
  - "多智能体模拟"
  - "舆情推演"
  - "预测"
  - "知识图谱"
  - "OASIS"
  - "Zep Cloud"
aliases:
  - "MiroFish"
summary: "上传种子材料后模拟多角色社交互动并生成推演报告的群体智能应用。"
repo: "666ghj/MiroFish"
repo_id: "R_kgDOQdLIuw"
url: "https://github.com/666ghj/MiroFish"
language: "Python"
stars: 88601
license: "AGPL-3.0"
last_push: 2026-10-16
archived: false
starred: 2026-09-18
is_starred: true
status:
trial: "unrecorded"
tweets:
  - "https://x.com/crbpite8/status/2100498490912883089"
created: 2026-12-23
updated: 2026-12-23
---

# 666ghj/MiroFish

## 用途与边界

基于 OASIS 框架的多智能体推演应用，喂入新闻、报告或小说后模拟虚拟社群互动并输出预测报告。它主打舆情和事件推演，金融预测目前还只是 README 预告的示例，平时学课程和写代码用不上。

后端默认监听全网卡且无登录，程序不碰本机终端。源码强校验只连 Zep Cloud，上传文档与图谱均发往 Zep 和大模型。多轮推演 Token 消耗快，项目由盛大集团孵化支持。先看在线演示即可。本地试跑需把 `.env.example` 复制成 `.env`，填 LLM 和 Zep 密钥并删末尾三行 `LLM_BOOST_*`，再起 Docker Compose。

## 资料入口

- [GitHub 仓库](https://github.com/666ghj/MiroFish)：前后端源码、Docker Compose 配置与环境变量模板
- [MiroFish 官网](https://mirofish.ai)：项目主页与产品入口
- [在线演示环境](https://666ghj.github.io/mirofish-demo/)：预置舆情案例的交互推演演示

最近正式发布为 v0.1.2（2026-03-07），采用 `AGPL-3.0` 协议。

## 我的笔记
