---
categories:
  - "[[Repos]]"
repo_groups:
  - "音视频与图像创作"
  - "模型运行与评估"
repo_type: app
areas: []
course: []
topics: []
keywords:
  - "图像生成"
  - "扩散模型"
  - "节点流程"
  - "Stable Diffusion"
  - "显卡"
  - "视频生成"
  - "Flux"
  - "PyTorch"
aliases:
  - "ComfyUI"
summary: "用节点图编排和运行本地扩散模型、生成图像视频与 3D 的模块化引擎。"
repo: "Comfy-Org/ComfyUI"
repo_id: "R_kgDOIygeJg"
url: "https://github.com/Comfy-Org/ComfyUI"
language: "Python"
stars: 152419
license: "GPL-3.0"
last_push: 2026-12-22
archived: false
starred: 2026-10-21
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Comfy-Org/ComfyUI

## 用途与边界

要在本机精细编排图像、视频或 3D 扩散模型推理流程时，ComfyUI 才用得上，它把提示词、采样和后期拆成可复用节点。

核心支持主流显卡和 Apple 芯片，README 称最低 4 GB 显存加 8 GB 内存即可流式运行大模型。但它不自带权重，模型需另下数 GB 到数十 GB，商用许可也独立于软件的 GPL-3.0。核心仓库未见遥测，但默认允许前端联网并加载付费云端 Partner 节点，彻底离线须加 `--offline`。装官方桌面端或在 Python 3.12–3.14 配好 PyTorch 与依赖，把权重放进 `models/` 后跑 `python main.py` 并打开 `127.0.0.1:8188` 即可搭建流程。

## 资料入口

- [GitHub 仓库](https://github.com/Comfy-Org/ComfyUI)：引擎源码、硬件安装指南与工作流蓝图
- [官方文档站](https://docs.comfy.org)：节点手册、启动参数与工作流模板
- [Comfy 官网](https://www.comfy.org/)：桌面安装包、云端托管与企业版

最近正式发布为 v0.49.0（2026-12-15），采用 `GPL-3.0` 协议。

## 我的笔记
