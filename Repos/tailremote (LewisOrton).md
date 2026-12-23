---
categories:
  - "[[Repos]]"
repo_groups:
  - "网络与远程访问"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "远程桌面"
  - "Tailscale"
  - "低延迟"
  - "HEVC"
  - "局域网"
  - "WebRTC"
  - "macOS"
  - "Wayland"
aliases:
  - "tailremote"
summary: "轻量原生远程桌面宿主，走 Tailscale 或局域网，用浏览器低延迟控屏。"
repo: "LewisOrton/tailremote"
repo_id: "R_kgDOWEDUzw"
url: "https://github.com/LewisOrton/tailremote"
language: "C"
stars: 13104
license: "AGPL-3.0"
last_push: 2026-12-21
archived: false
starred: 2026-12-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# LewisOrton/tailremote

## 用途与边界

出门想用 iPad 或浏览器连回 Mac，TailRemote 是个不到 1 MB 的原生远程桌面宿主。被控端支持 macOS 13+（Apple 芯片）、Windows 和 Wayland 桌面 Linux。它不支持 X11，也管不了无图形界面的 Linux 服务器。

默认走 Tailscale 点对点加密，宿主机只监听 `127.0.0.1`。使用前需自备账号并开 HTTPS 证书。访问权限直接交给 tailnet 控制，不再弹窗确认。局域网模式会监听 `0.0.0.0` 且信令走明文 HTTP，只宜在受信任内网用。它会定期连 `updates.tailremote.com` 查更新。Mac 端要授录屏和辅助功能权限。装好 DMG 并配完证书后，在同 tailnet 设备上打开浏览器。访问 `https://<机器名>.ts.net:7443` 即可连。

## 相关项目

- [[TwinDesk (InukaAsith)|TwinDesk]]：替代，出门经 Tailscale 用浏览器远控用本工具，局域网多设备共享键鼠和剪贴板换那边。

## 资料入口

- [GitHub 仓库](https://github.com/LewisOrton/tailremote)：源码、各平台安装包与安全说明
- [官方文档](https://tailremote.com/docs)：安装指引与网络防火墙设置

最近正式发布为 v2.4.0（2026-12-21），采用 `AGPL-3.0` 协议。

## 我的笔记
