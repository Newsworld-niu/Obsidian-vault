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
summary: "Linux 内核模块，启动时解除 RTX 20/30/40 消费卡半速算力限制。"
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

这个仅支持 Linux 的内核模块，用于在开机驱动接管前解除 NVIDIA 消费级 GeForce 显卡在 FP16、BF16 和 TF32（FP32 累加）矩阵运算上的半速 Tensor Core 限制：具体做法是在 `nvidia` 驱动绑定前用提取的官方固件改写硬件速率选择位并触发复位，不改 VBIOS 也不给驱动打补丁。目前仅 RTX 30 系标注较稳定，RTX 20/40 系仍属实验性，不支持 RTX 50 系，也不官方支持 Windows。

实效边界必须看清：它只加速重度依赖 FP16/BF16/TF32 矩阵乘法的负载（README 汇总 FP16/BF16 与 AWQ/GPTQ 预填充约快 25%–55%、微调约快 25%–50%）；GGUF 仅提升 0–15%，对游戏、FP32 CUDA、INT8/FP8/INT4 模型及显存带宽受限的逐词解码基本没有变化，RTX 4090 在默认功耗墙下也达不到 2 倍峰值。

风险同样显著：项目以树外内核模块进入启动镜像并运行提取的专有固件，社区有开机锁死与整机重启报告，还存在休眠到硬盘后不会自动恢复（挂起到内存可自动重解）与笔记本独显断电重置问题，并可能触及安全启动、厂商保修或软件许可条款；作者不维护 Windows 版，并提醒对网上流传的 Windows 安装包要非常小心。

## 资料入口

- [GitHub 仓库](https://github.com/Zagitta/gpu-unlock)：内核模块 C 源码、支持卡型表与兼容性说明

内核模块源码头标明 GPL-2.0-only（根目录无单独 LICENSE 文件，GitHub 未识别；所提 NVIDIA 固件仍受原厂条款约束）。GitHub 上没有正式发布（`VERSION` 为 2.0.0），核对提交 `7eb51bc`。

## 原推文哪里不准

- 原推文把密集 BF16 矩阵乘的峰值增幅（RTX 3060 +87%、3090 +65%、4090 2 倍）渲染成旧显卡「原地变成另一张卡」；实际该提速仅限密集半精度矩阵运算，游戏、INT8/FP8/INT4 模型和逐词解码基本无变化（GGUF 仅 0–15%），4090 在默认功耗下也达不到 2 倍实测。

## 我的笔记
