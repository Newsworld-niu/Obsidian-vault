---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "数学与机器学习"
repo_type: course
areas:
  - "[[Math]]"
course: []
topics:
  - "[[Probability]]"
keywords:
  - "量化金融"
  - "衍生品定价"
  - "随机微积分"
  - "风险中性定价"
  - "Black-Scholes"
  - "PDF 讲义"
  - "期权"
  - "波动率曲面"
  - "利率模型"
aliases:
  - "Quantitative-Finance-Course"
summary: "5 份英文衍生品定价与随机微积分入门 PDF 幻灯片，重直觉轻严格证明。"
repo: "MarchesiQuant/Quantitative-Finance-Course"
repo_id: "R_kgDOSCoR1g"
url: "https://github.com/MarchesiQuant/Quantitative-Finance-Course"
language:
stars: 143
license:
last_push: 2026-10-19
archived: false
starred:
is_starred: false
status:
trial: "unrecorded"
tweets:
  - "https://x.com/MarchesiQuant/status/2128213864927871052"
created: 2026-12-24
updated: 2026-12-24
---

# MarchesiQuant/Quantitative-Finance-Course

## 用途与边界

Pablo Marchesi 写的 5 份英文衍生品定价 PDF 幻灯片（共 242 页），重直觉、略去测度论与习题，适合啃 Shreve 之前先搭框架。仓库比 README 多一份 `Black-Scholes From Scratch.pdf`，网页下载 PDF 就能直接读。

按当前 L2 概率、多元微积分和 ODE 基础，建议按这个顺序读：

1. `Mathematics for Derivatives Pricing.pdf`（69 页）：现在就能读，用熟悉的概率、泰勒展开和蒙特卡洛补齐金融语境。
2. `Stochastic Calculus.pdf`（35 页）：现在就能读，不靠测度论从随机游走和 CLT 过渡到布朗运动与伊藤引理。
3. `Black-Scholes From Scratch.pdf`（38 页）：现在就能读，接着上份用无套利和正态积分完整推出 BS 公式。
4. `Risk Neutral Pricing.pdf`（44 页）：现在就能读，前 26 页补离散二叉树复制，后半串起连续时间定价（第 41 页把积分下限错印成 `z > d2`，正确应为 `z > -d2`）。
5. `Introduction to Derivatives Pricing.pdf`（56 页）：读完第 1–4 份再当框架地图翻，涵盖波动率微笑、Heston、Dupire 和利率模型，只给结论不推导。

## 资料入口

- [GitHub 仓库](https://github.com/MarchesiQuant/Quantitative-Finance-Course)：5 份讲义 PDF 原件

README 未给出独立官网，GitHub 上没有正式发布。仓库里没有项目级许可声明，复用前须问作者；核对提交 `70a3fda`。

## 我的笔记
