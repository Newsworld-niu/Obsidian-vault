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

这是 `zapret` 的现役二代项目（推文里的旧仓库 `bol-van/zapret` 即 zapret 1 已停止功能开发），用 C 引擎（Linux `nfqws2`、BSD `dvtws2`、Windows `winws2`）截获内核数据包，再把干扰与混淆策略拆到 Lua 脚本层（需 LuaJIT 2.1+ 或 Lua 5.3+）。主要面向 OpenWrt 18+ 路由器与常规 Linux，支持 FreeBSD、OpenBSD 与 Windows，官方明写不支持 macOS（内核无 `ipdivert`）。

局限与风险主要在四点：
- 它**不是**加密代理或 VPN，不隐藏本机 IP，也绕不过纯 IP 或端口封锁；作者明言它面向懂网络协议的折腾者，并非一键工具。
- Windows 端依赖的 `WinDivert` 驱动已停更，常被杀软误报且可能与防火墙冲突引发蓝屏，ARM64 驱动未签名须开测试签名。
- Linux 端初始化后虽降权并开 seccomp，但 1.1.0 起（尚未正式发布，v1.0.9 无此项）若启用按进程名过滤（`applist`）会赋予 `CAP_DAC_READ_SEARCH`，手册警示一旦脚本或程序有漏洞可读取 SSH 私钥与 `/etc/shadow`。
- 绕过网络管控存在所在地区法规与网络使用规范风险。

## 资料入口

- [GitHub 仓库](https://github.com/bol-van/zapret2)：源码、英文/俄文手册与版本变更记录

`docs/LICENSE.txt` 声明采用 MIT 协议（GitHub 根路径未自动识别）。最新正式发布 v1.0.9（2026-12-13，主分支已有未发布的 1.1.0 变更），核对提交 `1e20cbc`。

## 原推文哪里不准

- 原推文推荐的旧仓库 `bol-van/zapret`（zapret 1）早于 2026 年 5 月已在文档宣布转向二代，现已停止功能开发，应直接看本仓库 `bol-van/zapret2`。

## 我的笔记
