---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
repo_type: course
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

北大信科校友发起、社区共建的中英双语计算机公开课索引，在线站点为 `csdiy.wiki`。站内不含课程讲义正文，每页写明难度、预计学时与先修要求，并汇总官网、视频、作业和个人解题仓库。作者主攻系统方向，数学与理论偏少，近年由社区补进了深度学习和生成模型。

眼下已有清晰主线（Stat 110、MIT 6.006、CS61A、Missing Semester 与 CSAPP），不必重排计划，适合拿来挑下阶段进阶课和查实验资料；Web、图形学、编译、网安和操作系统内核课可直接跳过。

## 先修知识

翻查指南零门槛；所收公开课多为全英文讲义与作业，进阶课默认有微积分、线代、概率及 Python 或 C++ 基础。

## 章节

全站分使用指南、学习规划、必学工具、好书推荐及二十余个学科目录，最相关的是五块：

数学与概率收了 MIT 18.06 线代、UCB CS70、UCB CS126（随机过程配开源教材与 Python 编程作业）、MIT 18.330（Julia 数值分析）和 Stanford EE364A（凸优化与 9 个 Python 作业）。算法收了 Java 线的 CS61B 与普林斯顿算法，以及 MIT 6.006、6.046 和 UCB CS170。C++ 收了 Stanford CS106B/X、CS106L（20 小时讲现代 C++ 特性与手写 HashMap）和 AUT AP1400-2（7 个带单测的矩阵、智能指针与标准库作业）。

机器学习涵盖吴恩达 Coursera 入门、Stanford CS229、UCB CS189（公开作业与自动评测）、Data100、CMU 11-785、MIT 6.7960，以及生成模型和 Yao Fu 的贝叶斯/频率双书单对比路线。系统是作者强项，从 CMU 15-213（CSAPP）与 CS110 延伸到 CS61C、MIT 6.1810、CMU 15-445（现代 C++ 数据库实验）和 CS149（多线程与显卡并行 CUDA）。

## 学习路线

对照已学课程，CS70、CS61B、普林斯顿算法、CS106B/X 和 Coursera 入门均可跳过。瞄准量化研究，顺着现有主线往下接：先补笔记库缺少的 MIT 18.06 线代，再看 UCB CS126（随机过程编程）和 EE364A（凸优化建模）；学完 MIT 6.006 按需接 6.046 或 CS170；读完《C++ Primer Plus》上 CS106L 练现代写法；机器学习直接看 CS229 或带公开作业的 CS189；系统先啃完 CSAPP，偏量化开发或低延迟再看 15-445 与 CS149。

使用时注意三件事：

- 把课程页当选课目录，动手前去各校官网核对最新学期。社区维护很不均匀：`CS61A` 已补 2026 春备份、`MIT-Missing-Semester` 补了 2026 视频，但 `6.006` 仍只链 Fall 2011（缺你在学的 Spring 2020），`15445` 停在 Spring 2023 且仍写着等 Fall 2023 修复。
- 别单凭页内一句「作业不公开」或旧外链下结论。`CS229` 仍写作业不对公众开放，但收藏里已有两份公开作业与笔记仓库；`CS106L` 的作业链接指向个人旧仓库，应先回斯坦福主页核对当期版本。
- 别照《CS 学习规划》全盘通刷。规划面向 2–3 年全能 CS 本科且偏系统，全做会挤压量化建模时间；另外个别本地页有局限，如 `翻墙` 页只适用北大邮箱用户。

## 相关课程

已学和在学重合课程对应 [[Harvard Stat 110]]、[[MIT 6.006]]、[[UCB CS61A]]、[[CSAPP]]、[[MIT Missing Semester]] 与 [[C++ Primer Plus]]。

## 第一次用

打开 `csdiy.wiki`，先看「如何使用这本书」的「删繁就简」表定筛选标准，再直奔「数学进阶 → CS126 / EE364A」和「编程入门 → CS106L」。

## 和现有笔记怎么连

- [[00-MOC-课程学习总导航]]：第一部分总表已有概率、6.006、CS61A 与 CSAPP，缺线代、凸优化和现代 C++ 实践，可按本指南补进 MIT 18.06、EE364A 与 CS106L。
- [[MIT6006-00-学习导航与官方资源指南]]：第四节用的 Spring 2020 官方源比指南 `6.006` 页更新；第五节与 [[MIT6006-07-Week12-全课总复习与算法选型]] 2.4 节提到的 6.046 和 CS229 后续方向，可回指南查选课介绍。
- [[CSAPP - Ch01 Information Is Bits + Context]]：目前仅完成第 1 章，后续做 Data、Bomb、Cache 等实验时，可用指南 `CSAPP` 页汇总的实验框架与北大 ICS 八个 Lab 笔记。

## 相关项目

- [[OI-wiki (OI-wiki)|OI-wiki]]：搭配，本指南选公开课与路线，那篇查算法实现细节与边界。
- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：指南 `MIT-Missing-Semester` 页直接推荐的中文站。
- [[Stanford-University-CS229-Machine-Learning (MDz1C)|Stanford-University-CS229-Machine-Learning]]、[[stanford-cs229-summer2026 (hanange39)|stanford-cs229-summer2026]]：补齐指南 `CS229` 页缺少的公开作业与推导笔记。

## 资料入口

- [GitHub 仓库](https://github.com/PKUFlyingPig/cs-self-learning)：全站中英双语源码与目录配置
- [在线阅读（csdiy.wiki）](https://csdiy.wiki)：中文主站与课程搜索
- [英文版站点](https://csdiy.wiki/en/)：同步英文版本

MIT 许可（仅涵盖贡献者编写部分，所引课程、书籍与视频沿用原作者许可）；最近正式发布为 `v1.2.0`（2025-06-08，后续仍有社区提交），核对提交 `ea99fb1`。

## 我的笔记
