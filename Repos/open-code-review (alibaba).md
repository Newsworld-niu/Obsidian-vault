---
categories:
  - "[[Repos]]"
repo_groups:
  - "AI 编程实践"
  - "技能与插件"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Git]]"
  - "[[CLI]]"
keywords:
  - "代码审查"
  - "Git diff"
  - "静态规则"
  - "命令行"
  - "大模型"
  - "代理模式"
aliases:
  - "open-code-review"
summary: "用确定性规则筛选改动再交大模型审读的命令行代码审查工具，支持免单独密钥的代理模式。"
repo: "alibaba/open-code-review"
repo_id: "R_kgDOSgbPIg"
url: "https://github.com/alibaba/open-code-review"
language: "Go"
stars: 59769
license: "Apache-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-09-17
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# alibaba/open-code-review

## 用途与边界

直接让通用助手审大段改动容易漏文件或报错行号。这个免费开源的命令行工具先按确定性规则筛出 Git 差异，再交大模型给行级意见。提交大作业或开源代码前跑一遍很实用。

它只读仓库文件和差异、不控制电脑，默认跳过 `.ssh` 和私钥等路径，遥测默认关闭。独立模式须自备付费模型密钥（存 `~/.opencodereview/config.json`），改动会发往该接口。没单独密钥可切代理模式，借宿主助手模型审查。前提是 Git 2.41+，装完 `ocr` 须先配模型才能 `ocr review`，代理模式另需装配套技能。

## 资料入口

- [GitHub 仓库](https://github.com/alibaba/open-code-review)：源码、多助手技能与中文说明
- [项目官网与文档](https://open-codereview.ai/docs)：安装、配置、代理模式与规则手册

最近正式发布为 v1.14.17（2026-12-21），采用 `Apache-2.0` 协议。

## 我的笔记
