---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
repo_type: collection
areas:
  - "[[CS]]"
  - "[[Math]]"
course: []
topics:
  - "[[Probability]]"
  - "[[Algorithms]]"
  - "[[Computer Systems]]"
keywords:
  - "自学指南"
  - "公开课推荐"
  - "学习规划"
  - "北大"
  - "csdiy.wiki"
  - "CSAPP"
  - "CS229"
  - "CS106L"
  - "EE364A"
  - "UCB CS126"
  - "MIT 6.006"
  - "机器学习"
aliases:
  - "cs-self-learning"
summary: "北大校友整理的开源 CS 公开课索引与自学规划，覆盖数学、编程、算法、系统与机器学习。"
repo: "PKUFlyingPig/cs-self-learning"
repo_id: "R_kgDOGP67ng"
url: "https://github.com/PKUFlyingPig/cs-self-learning"
language: "HTML"
stars: 77125
license: "MIT"
last_push: 2026-12-09
archived: false
starred: 2026-04-22
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# PKUFlyingPig/cs-self-learning

## 用途与边界

北大校友发起、社区共建的中英双语计算机公开课索引，在线站点 `csdiy.wiki`。站内不含讲义正文，每页写难度、预计学时与先修要求，汇总官网、视频、作业和解题仓库。作者主攻系统方向，数学与理论偏少，近年由社区补进深度学习和生成模型。

眼下在学主线清晰（Stat 110、MIT 6.006、CS61A、Missing Semester 与 CSAPP 均有笔记），不必重排计划，适合用来挑后续进阶课和查实验资料；Web、图形学、编译、网安和内核课可跳过。

## 先修知识

翻查指南零门槛；所收课程多为全英文讲义与作业，进阶课默认有微积分、线代、概率及 Python 或 C++ 基础。

## 章节

全站含使用指南、学习规划、必学工具、好书推荐及二十余个学科目录，最相关的是五块。数学与概率收 MIT 18.06、UCB CS70、UCB CS126（随机过程配开源书与 Python 作业）、MIT 18.330（Julia 数值分析）和 Stanford EE364A（凸优化与 Python 作业）。算法收 CS61B、普林斯顿算法（均用 Java）及 MIT 6.006、6.046、UCB CS170。

C++ 收 CS106B/X、CS106L（20 小时讲现代 C++ 与手写 HashMap）和 AUT AP1400-2（7 个带单测作业）。机器学习收 Coursera 入门、CS229、UCB CS189（公开作业与自动评测）、Data100、CMU 11-785、MIT 6.7960 及生成模型与 Yao Fu 概率书单。系统是强项，从 CSAPP、CS110 到 CS61C、MIT 6.1810、CMU 15-445（现代 C++ 数据库）和 CS149（多线程与 CUDA）。

## 学习路线

CS70、CS61B、普林斯顿算法、CS106B/X 和 Coursera 入门因与在学内容重合，均可跳过。大一（L1）学过对角化与 Jordan / Dunford 分解，18.06 仅在奇异值分解、最小二乘、伪逆或正定矩阵不熟时回查。

瞄准量化研究按序往下接（指南无专门统计页，规划只留一个 MIT 18.650 链接，也缺时间序列，这两块另找）：

1. 概率与优化：学完 Stat 110（含马尔可夫链）后上 UCB CS126，再接 EE364A，中间不必先补 18.06。
2. 机器学习与算法：看 CS229 或带公开作业的 CS189；6.006 推进后按需接 6.046 或 CS170。
3. 工程与系统：在学《C++ Primer Plus》之余看 CS106L；系统继续推进 CSAPP，偏低延迟再看 15-445 与 CS149。

使用时注意三件事：

- 把课程页当目录，动手前去各校官网核对最新学期。维护不均：`CS61A` 已补 2026 春备份、`MIT-Missing-Semester` 补了 2026 视频，但 `6.006` 只链 Fall 2011（缺在学的 Spring 2020），`15445` 停在 Spring 2023 且仍写等 Fall 2023 修复。
- 别单凭页内「作业不公开」或旧外链下结论。`CS229` 仍写作业不公开，但收藏里讲义看 MDz1C、作业题面与学生解答看 hanange39（未逐题验算）；`CS106L` 作业链到 2022 年的旧版仓库，应回官网核对当期作业。
- 别照《CS 学习规划》全刷。规划面向 2–3 年全能 CS 本科且偏系统，会挤压量化时间；个别本地页也有局限，如 `翻墙` 页只适用北大邮箱用户。

## 相关课程

在学及已有笔记的重合课程对应 [[Harvard Stat 110]]、[[MIT 6.006]]、[[UCB CS61A]]、[[CSAPP]]、[[MIT Missing Semester]] 与 [[C++ Primer Plus]]。

## 第一次用

打开 `csdiy.wiki`，先看「如何使用这本书」的「删繁就简」表，再直奔「数学进阶 → CS126 / EE364A」和「编程入门 → CS106L」。

## 和现有笔记怎么连

- [[00-MOC-课程学习总导航]]：第一部分总表已有在学的概率、6.006、CS61A 与 CSAPP，尚无单独的凸优化和现代 C++ 课程页，待 Stat 110 学完可按序接进 CS126 与 EE364A，C++ 侧可接 CS106L；L1 线代基础见 [[EDO-00-MOC-常微分方程导学与全局脉络]] 第二节，18.06 仅按需回查。
- [[MIT6006-00-学习导航与官方资源指南]]：第四节 Spring 2020 官方源比指南 `6.006` 页更新；第二、三节与 [[MIT6006-07-Week12-全课总复习与算法选型]] 2.4 节指出的 6.046 和 CS229 后续方向，可回指南查介绍。
- [[CSAPP - Ch01 Information Is Bits + Context]]：目前只记到第 1 章开头，后续做实验可直接用指南 `CSAPP` 页的框架链接与北大 ICS 八个 Lab 笔记。

## 相关项目

- [[OI-wiki (OI-wiki)|OI-wiki]]：搭配，这里选公开课，那篇查算法代码骨架。
- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：`MIT-Missing-Semester` 页直接推荐的中文站。
- [[Stanford-University-CS229-Machine-Learning (MDz1C)|Stanford-University-CS229-Machine-Learning]]：补 CS229 官方讲义（该仓作业未完、别用）。
- [[stanford-cs229-summer2026 (hanange39)|stanford-cs229-summer2026]]：补 CS229 作业题面与学生解答（未逐题验算）。
- [[computer-science (ossu)|computer-science]]：替代，英文社区按 CS 2013 排好的本科课表，查漏补缺或看 OSTEP 拆解时用。

## 资料入口

- [GitHub 仓库](https://github.com/PKUFlyingPig/cs-self-learning)：中英双语源码与目录配置
- [在线阅读（csdiy.wiki）](https://csdiy.wiki)：中文主站与搜索
- [英文版站点](https://csdiy.wiki/en/)：同步英文版

MIT 许可（仅涵盖贡献者编写部分，外部课程、书籍与视频沿用原许可）；最近正式发布 `v1.2.0`（2025-06-08，后续仍有社区提交），核对提交 `ea99fb1`。

## 我的笔记
