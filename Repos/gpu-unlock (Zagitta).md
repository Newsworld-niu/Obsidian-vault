---
categories:
  - "[[Repos]]"
repo_groups:
  - "模型运行与评估"
  - "开发环境与基础设施"
repo_type: app
areas:
  - "[[CS]]"
course: []
topics:
  - "[[Linux]]"
keywords:
  - "NVIDIA"
  - "GeForce"
  - "Tensor Core"
  - "内核模块"
  - "硬件解锁"
  - "Linux"
aliases:
  - "gpu-unlock"
summary: "Linux 专用内核模块，启动时解除 GeForce RTX 20/30/40 半速算力限制。"
repo: "Zagitta/gpu-unlock"
repo_id: "R_kgDOVN7flQ"
url: "https://github.com/Zagitta/gpu-unlock"
language: "C"
stars: 24715
license:
last_push: 2026-12-02
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/gaoyy9/status/2131367796537967044"
created: 2026-12-25
updated: 2026-12-25
---

# Zagitta/gpu-unlock

## 用途与边界

这是一个仅支持 Linux 的内核模块项目，针对 NVIDIA 消费级 GeForce 显卡在 FP16、BF16 和 TF32（FP32 累加）矩阵运算上的半速 Tensor Core 限制，在系统启动早期（`nvidia` 驱动绑定前）借助提取的官方固件改写硬件速率选择位并触发复位，不修改显卡 VBIOS 也不给官方驱动打补丁。目前仅 RTX 30 系标注较稳定，RTX 20/40 系仍属实验性，不支持 RTX 50 系，也不官方支持 Windows。

实效边界必须看清：它只加速重度依赖 FP16/BF16/TF32 矩阵乘法的负载（用户汇报 BF16 预填充约快 25%–55%、微调约快 25%–50%）；对游戏、FP32 CUDA、INT8/FP8/INT4 量化模型及显存带宽受限的 LLM 逐词解码几乎没有提速，RTX 4090 在默认功耗墙下也达不到 2 倍峰值。

风险同样显著：项目以树外内核模块进入启动镜像并运行提取的专有固件，存在启动黑屏、内核崩溃、休眠失效与笔记本独显断电重置问题，还可能触及安全启动、厂商保修或软件许可条款；作者亦警告网上流传的第三方 Windows 安装包极具恶意软件风险。

## 资料入口

- [GitHub 仓库](https://github.com/Zagitta/gpu-unlock)：内核模块 C 源码、支持卡型表与兼容性说明

内核模块源码头标明 GPL-2.0-only（根目录无单独 LICENSE 文件，GitHub 未识别；所提 NVIDIA 固件仍受原厂条款约束）。GitHub 上没有正式发布（`VERSION` 为 2.0.0），核对提交 `7eb51bc`。

## 原推文哪里不准

- 原推文只突出「RTX 3060 +87%、3090 +65%、4090 2 倍算力」，漏掉诸多关键前提：仅限 Linux、RTX 20/40 仍属实验性、须加载内核模块进 initramfs；上述增幅仅对应纯密集 BF16 矩阵乘，实际游戏、量化推理和 LLM 解码基本无变化，4090 默认功耗下也达不到 2 倍实测。

## 我的笔记
