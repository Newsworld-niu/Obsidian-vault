---
categories:
  - "[[Repos]]"
repo_groups:
  - "游戏与媒体"
  - "桌面与系统工具"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "Joy-Con"
  - "Switch Pro 手柄"
  - "XInput"
  - "陀螺仪"
  - "蓝牙"
  - "Windows"
  - "ViGEmBus"
  - "DualShock 4"
  - "N64 手柄"
aliases:
  - "BetterJoy"
summary: "将 Switch 手柄在 Windows 映射为 XInput 并支持陀螺仪的工具。"
repo: "Davidobot/BetterJoy"
repo_id: "MDEwOlJlcG9zaXRvcnkxMjMxOTUxNzA="
url: "https://github.com/Davidobot/BetterJoy"
language: "C#"
stars: 4845
license: "NOASSERTION"
last_push: 2024-07-19
archived: false
starred: 2026-09-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Davidobot/BetterJoy

## 用途与边界

在 Windows 上用 Switch 手柄模拟 XInput，或拿陀螺仪控鼠标，可以用 BetterJoy。它仅支持 Windows，兼容 Joy-Con、Pro、SNES 和源码里的 N64 手柄。作者坦言无暇常更，正式版停在 2021 年，仓库未归档，最近推送在 2024-07-19。

使用前必须安装虚拟手柄驱动 ViGEmBus 并重启电脑。README 写的旧版 `.exe` 与源码不符，仓库 `Drivers` 目录实际是 `ViGEmBusSetup_x64/x86.msi`。附带的 `HIDGuardian` 驱动易引起冲突且默认关闭，常规使用不必装。从 Releases 解压，装完对应驱动并重启，再开 `BetterJoyForCemu.exe` 并用蓝牙或 USB 连上手柄。若键鼠映射不生效，改用管理员身份运行。

## 资料入口

- [GitHub 仓库](https://github.com/Davidobot/BetterJoy)：源码、驱动安装包与发布页
- [项目 Wiki](https://github.com/Davidobot/BetterJoy/wiki)：配置项说明、常见问题与 Steam 兼容提示

最近正式发布为 v7.1（2021-11-22）。API 许可返回 `NOASSERTION`，根目录 `LICENSE` 写明本体采用 `MIT` 协议，另附 HIDAPI、ViGEm 等第三方组件许可声明。

## 我的笔记
