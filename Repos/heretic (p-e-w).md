---
categories:
  - "[[Repos]]"
repo_groups:
  - "模型运行与评估"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
keywords:
  - "大语言模型"
  - "abliteration"
  - "去审查"
  - "模型修改"
  - "量化"
  - "已归档"
aliases:
  - "heretic"
summary: "已归档的免训练模型权重修改工具，默认用于削弱开源语言模型的拒答限制。"
repo: "p-e-w/heretic"
repo_id: "R_kgDOPz41qA"
url: "https://github.com/p-e-w/heretic"
language: "Python"
stars: 49544
license: "AGPL-3.0"
last_push: 2026-11-28
archived: true
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# p-e-w/heretic

## 用途与边界

该仓库已于 GitHub 归档并停止维护。这是一个免费开源的免训练权重修改工具，用方向消融等方法调整开源语言模型行为。默认配置面向削弱拒答与安全限制。日常学习和写代码用不上，只适合作为了解模型对齐机制的归档资料。

它在本机读写模型权重与检查点，不控制桌面，硬件上依赖 Python 3.10+、PyTorch 和大显存显卡。拉取公开模型免密钥，仅主动上传到 Hugging Face 时才需凭据。核心风险在于去除拒答机制会削弱模型安全边界，可能导致有害或违规输出，也会影响原有能力。项目已归档，后续不再维护修复，对外分发或提供网络服务还须遵守 `AGPL-3.0` 协议。

## 资料入口

- [GitHub 仓库](https://github.com/p-e-w/heretic)：已归档的项目主页、实现说明与原理解析

最近正式发布为 v2.1.0（2026-11-08），采用 `AGPL-3.0` 协议。

## 我的笔记
