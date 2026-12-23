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
  - "Wi-Fi 感知"
  - "CSI"
  - "ESP32"
  - "存在检测"
  - "呼吸监测"
  - "Home Assistant"
  - "DensePose"
aliases:
  - "RuView"
summary: "基于 ESP32 采集 Wi-Fi 信道状态信息进行存在、呼吸与姿态感知的实验平台。"
repo: "ruvnet/RuView"
repo_id: "R_kgDOO3hF2A"
url: "https://github.com/ruvnet/RuView"
language: "Rust"
stars: 108859
license: "MIT"
last_push: 2026-12-22
archived: false
starred: 2026-09-29
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# ruvnet/RuView

## 用途与边界

用 Wi-Fi 信道状态信息（CSI）感应人的存在、呼吸和姿态，是这个实验平台的主线。实采 CSI 需配 ESP32-S3/C6 节点或研究网卡，普通笔记本只能看粗略信号强度。

项目处于 Beta 阶段，实测与宣传落差明显。旧版「100% 存在检测」已撤回。现在写的 82.3% 只衡量编码器能否把相近时刻的信号归到一起，模型卡写明它不代表存在检测的准确率。单块 ESP32 姿态模型关键点落入容许误差的比例（PCK@20）仅 3.0%，也不给每帧可信度。高分来自离线 MM-Fi。多项模块仍是合成数据或未经硬件验证，仓库还推广作者的 Cognitum 硬件与 25% 返佣。穿墙监测他人活动与呼吸有隐私与合规风险，也不具医疗或安防认证。

## 资料入口

- [GitHub 仓库](https://github.com/ruvnet/RuView)：源码、能力成熟度披露与基准文档
- [Hugging Face 预训练权重](https://huggingface.co/ruvnet/wifi-densepose-pretrained)：README 列出的对比编码器与存在检测模型

最近正式发布为 ruview-harness-v0.9.2（2026-10-12，工具包版本，非硬件验证版），采用 `MIT` 协议。

## 我的笔记
