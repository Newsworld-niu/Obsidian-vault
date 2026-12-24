---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "技能与插件"
repo_type: skill
areas:
  - "[[Math]]"
course: []
topics:
  - "[[Python]]"
  - "[[Probability]]"
keywords:
  - "MIT 18.S096"
  - "Walk-Forward"
  - "置换检验"
  - "GARCH"
  - "Kelly 公式"
  - "VaR"
  - "Claude Code"
  - "模拟交易"
aliases:
  - "mit-trader-skill"
summary: "把 MIT 18.S096 统计检验、GARCH 止损、Kelly 仓位与 VaR 写成轻量 Python 模拟交易技能。"
repo: "Allencake/mit-trader-skill"
repo_id: "R_kgDOV5gp-A"
url: "https://github.com/Allencake/mit-trader-skill"
language: "Python"
stars: 159
license: "MIT"
last_push: 2026-11-24
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/waveking1314/status/2125067090117931368"
created: 2026-12-25
updated: 2026-12-25
---

# Allencake/mit-trader-skill

## 用途与边界

这是个人开发者照 MIT 18.S096 公开课整理的 Claude Code 技能（非 MIT 官方出品），用约六百行 Python 串起策略检验、模拟出单和概念讲解三条命令。它不接任何真实券商、只写本地 JSON 模拟账本，也不构成投资建议，但很适合学完概率统计和看公开课时当极简代码参考读。

它的统计关卡写得比较扎实：`research.py` 真跑 5 折滚动样本外前推（训练段挑参，信号滞后一日防前视）、20 天分块置换检验配 BH 错误发现率控制、压缩夏普比率（DSR）与双倍交易成本压测，还自带 `--planted` 合成噪声市场自检；`today.py` 用 GARCH(1,1) 算止损、样本外收益蒙特卡洛配四分之一 Kelly 定仓位并查 99% VaR。

局限是默认只含 4 类日线经典策略且默认不做空，行情靠免费 `yfinance` 与 `ccxt`（默认 OKX，部分地区须在 `config.yaml` 换交易所），DSR 试验次数也按候选数而非全部参数网格计。起步可克隆到 `~/.claude/skills/mit-trader`，建 Python 3.10+ 虚拟环境装依赖，先跑 `tests/test_smoke.py` 和 `python -m mit_trader research --planted` 看整条统计管线。

## 资料入口

- [GitHub 仓库](https://github.com/Allencake/mit-trader-skill)：`mit_trader/` 统计与风控源码、`concepts/` 概念卡与配置模板

MIT 许可。GitHub 上没有正式发布（源码标 0.1.0），核对提交 `30f8a82`。

## 原推文哪里不准

- 原推文称装上就能变成「24 小时不停的交易机器人」；实际仓库不含任何定时调度守护进程，也不对接真实券商，仅在手动或另配定时触发后更新本地模拟账本。

## 我的笔记
