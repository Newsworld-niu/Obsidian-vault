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
  - "Android"
  - "代理客户端"
  - "V2Ray"
  - "Xray"
  - "VLESS"
  - "VPN"
aliases:
  - "v2rayNG"
summary: "基于 Xray 与 v2fly 内核的 Android 开源代理客户端，不自带线路。"
repo: "2dust/v2rayNG"
repo_id: "MDEwOlJlcG9zaXRvcnkxODY3MzMwOTU="
url: "https://github.com/2dust/v2rayNG"
language: "Kotlin"
stars: 68202
license: "GPL-3.0"
last_push: 2026-12-18
archived: false
starred: 2026-07-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# 2dust/v2rayNG

## 用途与边界

v2rayNG 是 Android 平台的开源代理客户端，底层支持 Xray 和 v2fly 内核。它只支持 Android（API 24+）和模拟器，不支持 macOS、iOS 或 Linux 服务器。主力用 Mac 的话，只有手头另有安卓设备才会用到它，目前维护活跃。

它只是客户端，本身不提供任何服务器或线路，代理流量会经过用户自备的远端节点。运行时默认接管系统 VPN 服务，本地入站监听 `127.0.0.1:10808` 且无密码校验。侧边栏内置了一项外部推广链接，下载安装包建议对照仓库里的 GPG 公钥指纹校验。

## 资料入口

- [GitHub 仓库](https://github.com/2dust/v2rayNG)：源码、发布记录与 GPG 公钥指纹
- [项目 Wiki](https://github.com/2dust/v2rayNG/wiki)：客户端模式与规则文件说明

最近正式发布为 2.3.15（2026-11-01），采用 `GPL-3.0` 协议。

## 我的笔记
