---
categories:
  - "[[Repos]]"
repo_groups:
  - "硬件与无线实验"
repo_type: research
areas:
  - "[[CS]]"
course: []
topics: []
keywords:
  - "ESP32-S3"
  - "LTE"
  - "软件定义无线电"
  - "SoftSIM"
  - "嵌入式"
  - "ESP-IDF"
aliases:
  - "NoModem"
summary: "把 ESP32-S3 射频改作软件定义 4G LTE 终端与扫描器的实验项目。"
repo: "jonathanmuller/NoModem"
repo_id: "R_kgDOWW5Ibw"
url: "https://github.com/jonathanmuller/NoModem"
language: "C"
stars: 9819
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

# jonathanmuller/NoModem

## 用途与边界

ESP32-S3 原本只做 Wi-Fi 与蓝牙，这里直接拿它的射频用软件实现 4G LTE 协议栈。它偏向软件定义无线电与蜂窝底层实验，与日常软件开发距离较远。

完整连网需 ESP32-S3、SoftSIM 和屏蔽实验室测试基站。作者在实验室 10 MHz 下测得 24 次全通。但项目仍属原型，连接约一分钟断开，会自动重连，MTU 仅 80 字节。LTE 属授权频段，代码默认关闭发射。未经许可发射在几乎所有地区都违法，还可能干扰他人手机。扫描结果能推出所在位置，不要直接公开，实验也须遵守当地无线电法规。

## 资料入口

- [GitHub 仓库](https://github.com/jonathanmuller/NoModem)：源码、架构原理与已知限制说明

README 没有给出独立官网。GitHub 上没有正式发布，采用 `AGPL-3.0` 协议（部分组件源自 srsRAN 与 `GPL-3.0` 的 esp-sdr）。

## 我的笔记
