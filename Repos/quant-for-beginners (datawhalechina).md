---
categories:
  - "[[Repos]]"
repo_groups:
  - "金融数据与量化"
  - "编程自学与课程"
repo_type: course
areas:
  - "[[Math]]"
  - "[[CS]]"
course: []
topics:
  - "[[Python]]"
  - "[[Probability]]"
  - "[[NumPy]]"
keywords:
  - "量化入门"
  - "Jupyter Notebook"
  - "akshare"
  - "yfinance"
  - "中文教程"
  - "Pandas"
  - "回测"
  - "波动率"
  - "夏普比率"
  - "Beta"
  - "最大回撤"
  - "组合相关性"
  - "凯利公式"
aliases:
  - "quant-for-beginners"
summary: "零基础中文量化入门 Notebook 课程，共 8 章，涵盖取数、均线回测、风险指标与等权组合。"
repo: "datawhalechina/quant-for-beginners"
repo_id: "R_kgDOSs0p-Q"
url: "https://github.com/datawhalechina/quant-for-beginners"
language: "Jupyter Notebook"
stars: 708
license: "MIT"
last_push: 2026-11-11
archived: false
starred: 2026-08-09
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# datawhalechina/quant-for-beginners

## 用途与边界

由 Yibo Cheng 维护、挂在 Datawhale 下的零基础中文量化教程，已上线 8 个 Jupyter Notebook 和 7 个离线交互网页。它只做入门学习材料，不含完整回测框架、因子模型或实盘接口，示例收益不构成投资建议。

已有概率和 Python 基础，不必花几天精读，值得花半天快扫，把数理概念对齐到收益率、年化波动率、夏普比率、Beta、水下回撤和等权组合；第 1–2 章偏科普和 AI 导语的部分可跳过。它比 [[QUANTAXIS (yutiansut)|QUANTAXIS]] 轻得多，只用免密钥的 `yfinance` 和 `akshare`，适合作为进 [[OpenBB (openbq-org)|OpenBB]] 正式研究前的热身。

## 先修知识

定位零金融、零高数基础，会 Python 3.10+、pandas 和 Jupyter 即可。`requirements.txt` 只有 8 个免费包，普通笔记本 CPU 就能跑完（`seaborn` 和 `scikit-learn` 在现有 8 章尚未用到）。

## 章节

第一期四章走通最简闭环：第 1 章讲随机游走、凯利仓位和拉苹果日线；第 2 章讲 OHLCV 与日收益率；第 3 章写 MA5/MA20 金叉死叉；第 4 章用 `signal.shift(1)` 做极简双均线回测并算净值、胜率和最大回撤。第 4 章保存的苹果两年输出里，双均线不含手续费收益 `+2.35%`（胜率 `33.3%`、最大回撤 `-26.46%`），同期买入持有为 `+64.55%`（最大回撤 `-33.36%`）。

第二期四章转向风险和组合：第 5 章讲波动率，5.4 节补了除息复权、无偏方差与 Jensen 偏差等扎实内容；第 6 章算夏普比率与 Beta；第 7 章画水下曲线，对比满仓与半仓；第 8 章用苹果、微软、摩根大通、XLE 和 SPY 做相关性热力图与等权组合。README 规划的第 9–14 章尚未上线。

## 学习路线

有概率基础可直接从第 4 章起，重点读第 5 章 5.4 节和第 6–8 章，顺手给第 4 章补上手续费和滑点。

正文和代码有几处错误要留神。第一，第 1 章把连乘价格终点写成正态分布（实际右偏近似对数正态），凯利实验还给 50% 胜率玩家填了 4% 仓位，而非它自己的凯利比例 0。第二，第 4 章忽略手续费和滑点，且净值按 `signal.shift(1) * ret` 等价于信号日收盘成交，胜率循环却取次日收盘价，错开一天。第三，第 8 章正文称“没有再平衡”且“组合波动不一定低于单票算术平均”，实际代码对日收益取均值再连乘等价于每日等权再平衡，数学上组合波动也恒不超过单票算术平均。

运行也有坑：第 1、2、4、5 章只调 `yfinance`（大陆网络可能受阻），仅第 3 章有 `akshare` A 股备选，第 6–8 章全换成 `akshare` 拉美股；第 3、4 章用了新版 pandas 已弃用的 `df.last()`；第一期硬编码 Windows 字体 `SimHei`（第二期已改跨平台回退）；`src/` 和 `data/` 只有占位文件；README 克隆地址指向 `yibohere/quant-for-beginners`，`docs/ROADMAP.md` 也未更新。

## 相关课程

概率与方差衔接 [[Harvard Stat 110]] 和 [[L2 离散概率论]]，pandas 写法衔接 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

不配环境可先双击打开 `assets/interactive/variance-formulas-demo.html` 和 `sharpe-ratio-demo.html`。想跑代码，装好 `requirements.txt` 启动 `jupyter lab`，先跑走 `akshare` 免密钥的 `notebooks/phase2_intro/02_夏普比率与Beta.ipynb`。

## 和现有笔记怎么连

- [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]：2.1 节 Jensen 不等式的波动率拖累推论，直接解释第 1 章凯利实验里零优势下注 4% 与重仓 25% 为何缩水；第 5 章 5.4 节的 $E(s)<\sigma$ 与样本标准差密度 $f_N(s)$ 也对应本篇 2.1 和 2.4 节卡方抽样推导。
- [[PD-09-概率不等式与协方差相关系数]]：2.3 节多变量和方差公式 (2.13) 补全了第 8 章等权组合压低波动的数学证明。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：进阶取数替代，做美股和 Fama-French 因子研究可切过去。
- [[QUANTAXIS (yutiansut)|QUANTAXIS]]：更重的国内量化框架，需要 A 股本地库和账户模型再看。
- [[Kronos (shiyu-coder)|Kronos]]：预训练 K 线模型，适合学完本课再看深度模型如何评信号。

## 资料入口

- [GitHub 仓库](https://github.com/datawhalechina/quant-for-beginners)：8 章 Notebook、7 个交互 HTML 与路线图

README 没有给出官网或在线文档。MIT 许可；GitHub 上没有正式发布，核对提交 `8fbf894`。

## 我的笔记
