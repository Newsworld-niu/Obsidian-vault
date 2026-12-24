---
categories:
  - "[[Repos]]"
repo_groups:
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "macOS"
  - "风扇控制"
  - "温度监控"
  - "菜单栏"
  - "Swift"
  - "Apple Silicon"
aliases:
  - "Fanito"
summary: "面向 macOS 15+ 的菜单栏温度监控与风扇曲线控制应用，已签名公证且支持中英界面。"
repo: "Seaony/Fanito"
repo_id: "R_kgDOUEpNLA"
url: "https://github.com/Seaony/Fanito"
language: "Swift"
stars: 170
license: "GPL-3.0"
last_push: 2026-12-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/star_flow_ai/status/2133580800776187959"
created: 2026-12-25
updated: 2026-12-25
---

# Seaony/Fanito

## 用途与边界

Fanito 是用 Swift 写的 macOS 菜单栏散热与系统监控工具，支持 Apple Silicon 和 Intel 机型，除了查看 CPU/GPU/SSD 温度历史曲线、过热降频标记、功耗黑洞动效和应用占用排行外，还支持安静/均衡/强冷、自定义温控曲线与手动转速调节。跑本地大模型、编译大工程或夏天电脑发烫想提前拉高风扇转速时用得上。

安装前留意三个限制：一是系统要求 macOS 15 及以上；二是无风扇机型（如 MacBook Air）只能做监控不能调速，且具体可读传感器因机型而异；三是仅看读数无需提权，若要手动控制风扇须在「设置 → 风扇」安装提权控制服务 `FanitoHelper` 并在系统「登录项」里批准。安装包已完成苹果签名与公证，开箱即可运行。

从 GitHub Releases 下载 DMG 拖入应用程序启动，默认只开监控，确认需要再手动启用风扇控制服务。

## 资料入口

- [GitHub 仓库](https://github.com/Seaony/Fanito)：Swift 源码、中文说明 `README.zh-CN.md`、数据源审计文档与安装包
- [Fanito 官网](https://fanito.mameya.app/zh/)：功能概览与中文介绍页

GPL-3.0 许可。最新正式发布 v1.8.1（2026-12-24），核对提交 `9275e54`。

## 我的笔记
