---
categories:
  - "[[Repos]]"
repo_groups:
  - "硬件与无线实验"
repo_type: research
areas:
  - "[[Physics]]"
  - "[[CS]]"
course: []
topics: []
keywords:
  - "相控阵雷达"
  - "10.5 GHz"
  - "FPGA"
  - "信号处理"
  - "开源硬件"
  - "PLFM"
  - "STM32"
aliases:
  - "PLFM_RADAR"
summary: "10.5 GHz 脉冲线性调频相控阵雷达的开源硬件、FPGA 固件与控制界面设计。"
repo: "NawfalMotii79/PLFM_RADAR"
repo_id: "R_kgDORh2H-Q"
url: "https://github.com/NawfalMotii79/PLFM_RADAR"
language: "PLSQL"
stars: 27720
license: "NOASSERTION"
last_push: 2026-12-09
archived: false
starred: 2026-04-20
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# NawfalMotii79/PLFM_RADAR

## 用途与边界

从原理图、PCB 到 FPGA 固件，AERIS-10 公开了 10.5 GHz 相控阵雷达全套设计。复现需要自制多块高频板卡、天线阵列以及 FPGA 与 STM32 硬件，只适合射频与雷达工程研究参考。

项目仍处 Alpha 阶段，尚未提供独立装配指南。文档与最新发布均停在实板上电前的审计与仿真。仓库文档里没有看到 3 km 和 20 km 测距的外场实测。仓库底部有 PCBWay 赞助位。10.5 GHz 高功率雷达发射受各国频谱许可与射频安全法规严管，探测他人或公共区域亦有隐私合规风险。

## 资料入口

- [GitHub 仓库](https://github.com/NawfalMotii79/PLFM_RADAR)：硬件设计文件、仿真脚本与固件源码
- [项目文档站](https://NawfalMotii79.github.io/PLFM_RADAR/docs/)：系统架构、时序报告与上电前审计日志

最近正式发布为 v2.0.2-p0-audit（2026-04-20）。API 许可返回 `NOASSERTION`，README 与 `LICENSE` 写明硬件采用 `CERN-OHL-P v2`，软件和固件采用 `MIT` 协议。

## 我的笔记
