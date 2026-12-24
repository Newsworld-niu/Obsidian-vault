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
  - "Lua"
  - "C"
  - "OpenWrt"
  - "nftables"
  - "WinDivert"
aliases:
  - "zapret2"
  - "nfqws2"
summary: "C+Lua 可编程本地 DPI 流量干扰工具（zapret 二代），不提供加密代理。"
repo: "bol-van/zapret2"
repo_id: "R_kgDOQXpLVg"
url: "https://github.com/bol-van/zapret2"
language: "C"
stars: 7068
license:
last_push: 2026-12-24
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

# bol-van/zapret2

## 用途与边界

这是 `zapret` 的现役二代项目（推文里的旧仓库 `bol-van/zapret` 即 zapret 1 已停止功能开发）。它是一款不依赖外部服务器的本地抗深度包检测（DPI）与可编程数据包操作工具：核心 C 引擎（Linux 下为 `nfqws2`、BSD 下为 `dvtws2`、Windows 下为 `winws2`）负责内核级流量截获、协议解析、连接跟踪与原始发包，原本硬编码在 C 里的干扰与混淆策略全部拆出到 Lua 脚本层（依赖 LuaJIT 2.1+ 或 Lua 5.3+，附带 `zapret-antidpi.lua`、`zapret-auto.lua`、`zapret-obfs.lua` 与探测脚本 `blockcheck2`）。

平台支持上，项目主要面向 OpenWrt 18+ 路由器与常规 Linux（`iptables`/`nftables`，支持 systemd 与 OpenRC），同时支持 FreeBSD（`ipfw`）、OpenBSD（`pf`）与 Windows（`winws2` 内置 `WinDivert` 驱动）；官方文档明确写明不支持 macOS，因为 macOS 内核移除了 `ipdivert`。

局限与风险需要重点留意：第一，它**不是**加密代理或 VPN，不隐藏本机真实 IP 与访问目标，对直接的 IP 或端口封锁无效，作者亦明确表示它面向熟悉网络协议的折腾者，并非开箱即用的一键工具；第二，Windows 端依赖的 `WinDivert` 驱动已停止活跃维护，常被杀软误报且可能与防火墙/杀软冲突引发蓝屏，ARM64 驱动未签名须开启测试签名模式；第三，Linux 端虽在初始化后降权并启用 seccomp，但官方手册专门警示开启按进程名过滤（`applist`）时会赋予 `CAP_DAC_READ_SEARCH` 放宽沙盒，一旦 Lua 脚本或程序出现漏洞可读取任意系统文件（含 SSH 私钥与 `/etc/shadow`）；第四，绕过网络管控存在所在地区法规与网络使用规范风险。

## 资料入口

- [GitHub 仓库](https://github.com/bol-van/zapret2)：源码、英文/俄文手册与版本变更记录

`docs/LICENSE.txt` 声明采用 MIT 协议（GitHub 根路径未自动识别）。最新正式发布 v1.0.9（2026-12-13，主分支已有未发布的 1.1.0 变更），核对提交 `1e20cbc`。

## 原推文哪里不准

- 原推文推荐的是已停止功能开发的旧仓库 `bol-van/zapret`（zapret 1），现役开发已转至本仓库 `bol-van/zapret2`；推文也未说明它不是加密代理、不支持 macOS、无法绕过纯 IP 封锁，且不提供傻瓜式一键方案。

## 我的笔记
