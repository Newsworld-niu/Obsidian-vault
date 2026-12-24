---
categories:
  - "[[Repos]]"
repo_groups:
  - "网络与远程访问"
repo_type: app
areas: []
course: []
topics:
  - "[[Linux]]"
keywords:
  - "DPI 绕过"
  - "流量干扰"
  - "已停止功能开发"
  - "C"
  - "iptables"
aliases:
  - "zapret"
summary: "已进入生命周期终止的本地 DPI 流量干扰工具（现已转向 zapret2），不提供加密代理。"
repo: "bol-van/zapret"
repo_id: "MDEwOlJlcG9zaXRvcnk1MTc1NzQ1OA=="
url: "https://github.com/bol-van/zapret"
language: "C"
stars: 17888
license:
last_push: 2026-12-06
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/0xbawan/status/2124157391411556667"
created: 2026-12-25
updated: 2026-12-25
---

# bol-van/zapret

## 用途与边界

官方英文与俄文文档开头已明确宣布，本仓库（zapret 1）已**进入生命周期终止**（EOL），不再接受新功能与特性 PR，后续开发已迁至 `bol-van/zapret2`。它是一款用 C 编写的本地抗深度包检测（DPI）工具，通过在发包环节切分 TCP 分段、改写 TLS 特征等方式干扰部分运营商级内容过滤，不依赖远端中转服务器。

其局限与风险都很明确：第一，它**不是**加密代理或 VPN，不隐藏本机真实 IP 与访问目标，对直接的 IP 封锁也无效；第二，运行涉及底层防火墙规则与高权限发包拦截，误操作易导致本机或路由器网络异常；第三，作者特别警示市面上冒充官方的钓鱼站和收费渠道；第四，绕过网络管控存在所在地区法规与校园网使用规范风险。

## 资料入口

- [GitHub 仓库](https://github.com/bol-van/zapret)：历史源码、文档与停更说明

文档声明采用 MIT 协议（许可文本在 `docs/LICENSE.txt`，GitHub 根路径未自动识别）。最新正式发布 v72.13（2026-07-21），核对提交 `5fa754d`。

## 原推文哪里不准

- 原推文把它当现役主力方案推荐，未提本仓库已宣布 EOL 停止功能开发（现已转向 `bol-van/zapret2`），也未说明它不加密流量且无法绕过纯 IP 封锁。

## 我的笔记
