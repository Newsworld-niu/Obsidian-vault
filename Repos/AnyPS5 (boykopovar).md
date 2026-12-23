---
categories:
  - "[[Repos]]"
repo_groups:
  - "游戏与媒体"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "PS5"
  - "游戏移植"
  - "Vulkan"
  - "Linux"
  - "Windows"
  - "C++"
  - "重链接"
  - "SPIR-V"
aliases:
  - "AnyPS5"
summary: "把 PS5 可执行程序重链接为 Linux 与 Windows 原生程序的工具。"
repo: "boykopovar/AnyPS5"
repo_id: "R_kgDOTs_xqg"
url: "https://github.com/boykopovar/AnyPS5"
language: "C++"
stars: 63993
license: "GPL-2.0"
last_push: 2026-12-22
archived: false
starred: 2026-10-12
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# boykopovar/AnyPS5

## 用途与边界

不同于传统模拟器，AnyPS5 把 PS5 可执行程序重链接为原生程序，再靠自实现系统库和 Vulkan 着色器重编译器运行。它面向 x86-64 的 Linux 与 Windows，macOS 只能构建重链接器，发行版没有附 macOS 用的系统库。系统库目前只实现部分已声明函数，遇到未支持调用会直接异常退出。

项目本身不提供游戏镜像、固件或密钥，也不做解包和解密。它是独立项目且未获索尼授权，使用未获授权的游戏文件有版权风险。

## 资料入口

- [GitHub 仓库](https://github.com/boykopovar/AnyPS5)：源码、进度说明与免责声明

最近正式发布为 v0.1.6（2026-12-12），采用 `GPL-2.0` 协议（README 注明仅限 GPL v2）。

## 我的笔记
