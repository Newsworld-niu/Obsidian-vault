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
summary: "把 MIT 18.S096 滚动检验、GARCH、Kelly 与 VaR 写成模拟技能。"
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

这是个人开发者照 MIT 18.S096 公开课整理的 Claude Code 技能（非 MIT 官方出品），用八百多行 Python 串起策略检验、模拟出单和概念讲解三条命令。它不接真实券商、只写本地 JSON 模拟账本（每笔都须你回 `yes` 才记账，24 小时定时跑需按 README 示例自配 crontab），不构成投资建议，但很适合学概率统计和看公开课时当极简代码参考读。

它的统计关卡写得比较扎实：`research.py` 跑 5 折滚动样本外前推（只在训练段挑参、信号滞后一日防偷看未来）、20 天分块置换检验与多重检验校正（防大量尝试后靠运气撞出好曲线），再加双倍交易成本压测与 `--planted` 合成噪声市场自检（作者自述拿真实数据试跑时 36 个候选全部被拒、一单未出）；`today.py` 用波动率模型（GARCH）定止损宽度，并结合蒙特卡洛、四分之一 Kelly（保守控仓比例）与 99% VaR 校核仓位风险。

局限是默认只含 4 类日线经典策略且默认不做空，行情靠免费 `yfinance` 与 `ccxt`（默认 OKX，部分地区须在 `config.yaml` 换交易所），多重检验次数也按候选策略数而非全部参数网格计。起步可克隆到 `~/.claude/skills/mit-trader`，建 Python 3.10+ 虚拟环境装依赖，用 `.venv/bin/python tests/test_smoke.py` 和 `.venv/bin/python -m mit_trader research --planted` 看整条统计管线。

## 资料入口

- [GitHub 仓库](https://github.com/Allencake/mit-trader-skill)：`mit_trader/` 统计与风控源码、`concepts/` 概念卡与配置模板

MIT 许可。GitHub 上没有正式发布（源码标 0.1.0），核对提交 `30f8a82`。

## 我的笔记
