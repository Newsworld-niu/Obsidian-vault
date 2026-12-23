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

由 Yibo Cheng 维护、挂在 Datawhale 下的零基础中文量化教程，已上线 8 个 Jupyter Notebook 和 7 个离线交互网页。它只做入门练习，不含完整回测框架、因子模型或实盘接口，示例收益不构成投资建议。

已有概率和 Python 基础，不必花几天精读，花半天快扫就够。重点是把概率统计对齐到量化常用的收益、风险和组合指标，第 1–2 章偏科普和 AI 导语的部分可以直接跳过。

## 先修知识

定位零金融、零高数基础，会 Python 3.10+、pandas 和 Jupyter 就能上手。依赖只有 `requirements.txt` 里的 8 个免费包，无需密钥，普通笔记本 CPU 就能跑完。

## 章节

第一期四章从随机游走、凯利仓位和日收益率起步，第 3–4 章实现 MA5/MA20 双均线回测。第 4 章已保存的苹果两年输出里，不计手续费和滑点时双均线收益 `+2.35%`、胜率 `33.3%`、最大回撤 `-26.46%`，同期买入持有为 `+64.55%`、最大回撤 `-33.36%`。

第二期四章转向风险与组合，明显更扎实。第 5 章讲波动率，5.4 节补了除息复权、无偏方差和 Jensen 偏差。第 6–7 章算夏普比率、Beta 与水下回撤，第 8 章用四只美股标的对比 SPY，演示相关性与等权分散。README 规划的第 9–14 章尚未上线。

## 学习路线

有概率基础可直接从第 4 章起，重点读第 5 章 5.4 节和第 6–8 章，顺手给第 4 章补上手续费和滑点。

教材和代码有几处容易把人带偏的错误：

- 第 1 章把连乘出的终值价格说成正态分布，其实它右偏、近似对数正态；同章凯利实验还把 4% 仓位套给了 50% 胜率的零优势玩家，按公式零优势应押 0，照看容易误解凯利策略。
- 第 4 章收益曲线按信号当天收盘算入场，胜率统计却取次日收盘价，两套数字对不上同一笔交易。
- 第 8 章正文称没做再平衡、组合波动也不一定低于单票平均，但代码实际天天按等权再平衡，数学上等权组合波动也恒不超过单票算术平均。

动手跑代码有两处坑。第 1、2、4、5 章只调 `yfinance`，国内网络可能受阻；第 3 章带了 A 股备选源，第 6–8 章已改用 `akshare` 拉美股。另外 pandas 3 已删除 `df.last()`，用 Python 3.11 以上新装默认会装到 pandas 3，第 3、4 章会报错，改成 `df.loc[df.index >= df.index[-1] - pd.DateOffset(months=12)]` 这类日期切片即可，月数按原代码填。

## 相关课程

概率与方差衔接 [[Harvard Stat 110]] 和 [[L2 离散概率论]]，pandas 写法衔接 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

不想配环境，可以直接双击 `assets/interactive/` 里的 `variance-formulas-demo.html` 和 `sharpe-ratio-demo.html`。想跑代码，装好 `requirements.txt` 启动 `jupyter lab`，先试走 `akshare` 的 `notebooks/phase2_intro/02_夏普比率与Beta.ipynb`。

## 和现有笔记怎么连

- [[Stat110-05-Ch10-概率不等式极限定理与抽样分布]]：2.1 节 Jensen 不等式的波动率拖累推论，直接解释第 1 章凯利实验里的本金缩水；第 5 章 5.4 节的样本标准差偏差和密度推导，也衔接本篇 2.1 与 2.4 节。
- [[PD-09-概率不等式与协方差相关系数]]：2.3 节多变量和方差公式 (2.13) 补全了第 8 章等权组合压低波动的数学证明。

## 相关项目

- [[OpenBB (openbq-org)|OpenBB]]：进阶取数工具，做正式美股或因子研究可切过去。
- [[QUANTAXIS (yutiansut)|QUANTAXIS]]：更重的国内量化框架，覆盖行情入库、回测与账户，但当前版本问题较多，暂不建议直接用。
- [[Kronos (shiyu-coder)|Kronos]]：预训练 K 线模型，学完回测基础再看深度模型怎么评信号。
- [[awesome-chatgpt-trading (51bodila)|awesome-chatgpt-trading]]：替代，同为量化入门，那边是英文美股策略卡片和回测陷阱清单，适合补策略思路。
- [[awesome-quant (wilsonfreitas)|awesome-quant]]：进阶，学完基础指标后，想按语言和场景挑正式回测框架或数据源时去翻这份目录。

## 资料入口

- [GitHub 仓库](https://github.com/datawhalechina/quant-for-beginners)：8 章 Notebook、7 个交互 HTML 与路线图

README 没有给出官网或在线文档。MIT 许可；GitHub 上没有正式发布，核对提交 `8fbf894`。

## 我的笔记
