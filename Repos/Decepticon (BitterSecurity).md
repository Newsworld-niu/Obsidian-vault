---
categories:
  - "[[Repos]]"
repo_groups:
  - "安全与逆向分析"
  - "智能体框架与应用"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "红队"
  - "渗透测试"
  - "自主智能体"
  - "Docker"
  - "LangGraph"
  - "安全测试"
  - "MCP"
aliases:
  - "Decepticon"
summary: "面向授权红队演练的自主渗透测试智能体平台，基于终端 CLI 与 Docker 套件。"
repo: "BitterSecurity/Decepticon"
repo_id: "R_kgDOO3L3cg"
url: "https://github.com/BitterSecurity/Decepticon"
language: "Python"
stars: 22049
license: "Apache-2.0"
last_push: 2026-12-21
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# BitterSecurity/Decepticon

## 用途与边界

Decepticon 是面向安全团队的自主红队渗透智能体，支持 macOS、Linux 和 Windows。当前开源版只提供终端 CLI 与 Docker Compose 套件，桌面端和移动端尚未发布。平时学数学、算法或做常规开发基本用不上。

它属于进攻性安全工具，仓库声明仅限获得目标所有者明确书面授权的演练，越界使用涉嫌违法。运行需自备模型密钥，CLI 容器会挂载宿主机 Docker Socket，沙盒隔离并非绝对边界。启动器新装默认开 `research` 级遥测，上报脱敏后的推理轨迹且暂无自助删除入口。官方也写明脱敏不等于匿名，目标的描述仍可能留在数据里。想了解架构与边界，先读仓库里的 `SECURITY.md` 和 `TELEMETRY.md`。

## 资料入口

- [GitHub 仓库](https://github.com/BitterSecurity/Decepticon)：源码、安全政策与遥测说明

最近正式发布为 v2.2.2（2026-10-28），采用 `Apache-2.0` 协议。

## 我的笔记
