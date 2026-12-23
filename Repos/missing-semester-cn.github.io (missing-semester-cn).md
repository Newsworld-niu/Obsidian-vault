---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
  - "命令行与版本控制"
repo_type: course
areas:
  - "[[CS]]"
course:
  - "[[MIT Missing Semester]]"
topics:
  - "[[Shell]]"
  - "[[Vim]]"
  - "[[Git]]"
keywords:
  - "MIT"
  - "计算机教育中缺失的一课"
  - "命令行"
  - "Shell"
  - "中文讲义"
  - "Vim"
  - "Git"
  - "调试"
  - "智能体编程"
  - "代码质量"
  - "打包发布"
aliases:
  - "missing-semester-cn.github.io"
summary: "MIT《计算机教育中缺失的一课》社区中文站，含 2020 完整译稿与 2026 新版部分讲义。"
repo: "missing-semester-cn/missing-semester-cn.github.io"
repo_id: "MDEwOlJlcG9zaXRvcnkyNjQ0NDEwMzM="
url: "https://github.com/missing-semester-cn/missing-semester-cn.github.io"
language: "Markdown"
stars: 7507
license: "NOASSERTION"
last_push: 2026-11-10
archived: false
starred: 2026-04-23
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# missing-semester-cn/missing-semester-cn.github.io

## 用途与边界

MIT 公开课 *The Missing Semester of Your CS Education* 的简体中文站源码，专讲常规计算机课不教的工程工具：Shell、编辑器、Git、调试、打包和 AI 编程工作流。它只搭工具框架，不替代系统课，也不会把单个工具讲到手册深度。

做算法、C++ 和量化研究都离不开这套基本功，值得花几个周末收尾。你已学完 2020 前四讲和 2026 L02，Shell、Vim 与正则基础不必重看，2019 旧版和 2020 的大杂烩、问答可直接跳过。

## 先修知识

会基础编程，有一台带类 Unix Shell（macOS/Linux 终端或 Windows WSL）的电脑即可动手。本地预览网站需要 Ruby 和 Jekyll，只看讲义直接读中文站或源码 Markdown。

## 章节

仓库收录了三个年份的讲义，定位和译完程度差异很大。2019 版（前身 Hacker Tools）拆成 17 个短专题，全是英文原稿。2020 版整理为 11 讲，已全部译完，覆盖 Shell、Vim、数据整理、命令行环境、Git、调试性能、元编程、安全密码学、大杂烩和问答。

2026 版重构为 9 讲：L01–L02 合并了 Shell 与命令行环境；L03 把 Vim 放进 IDE、语言服务器和 AI 补全里讲；L04 调试性能加入 `rr` 逆向调试和内存消毒器；L05 Git 补进 `git worktree`；L06 转向 Python 依赖锁、容器与打包发布；L07《智能体编程》、L08《不止于代码》和 L09《代码质量》（含测试、CI 与正则）是新主线，删去 2020 的安全密码学和独立数据整理。2026 目前实际译完 6 讲（L01–L03、L07–L09），L04–L06 仍是英文。

## 学习路线

顺着现有进度走 2026 线：先补完 L02 末尾「Shell 中的 AI」和未做习题，快扫 L03 中文稿的语言服务器与 AI 开发两节，再消化 L04–L06——L04 的 `gdb`、内存消毒器和性能分析最配 C++ 排错，L06 的环境隔离与依赖锁直接管研究代码复现。最后读 L07 与 L09，L08 挑提交信息和代码评审即可；想补密码学和 SSH 原理再回查 2020 L09。

使用这个仓库有三处容易踩坑：

- 查 2026 翻译状态别只看 README：状态表把 L04 `debugging-profiling.md` 标为「完成」，打开源码仍是英文，加上标待译的 L05 和 L06，中间三讲都要读英文。L05 Git 基础可暂借 2020 L06 中文稿，L04 和 L06 改动太大，别拿旧版替代。
- 找 AI 专题直接看目录，别信首页导语：首页仍写着「没有独立的 AI 讲座」，实际 2026 已独立拆出并译完 L07《智能体编程》，涵盖上下文压缩、`AGENTS.md`、Skills 与子智能体。
- 做 2026 练习别找官方题解：课程声明不给标准答案（仅 L02 源码注释藏了少量参考解，网页不渲染）。想对答案可看 2020 各讲外链，2026 题做完后和助手核验。

## 相关课程

直接配套 [[MIT Missing Semester]]；系统与命令基础衔接 [[Linux Foundation]]，L04 调试可配 [[C++ Primer Plus]] 排错，L06 打包与 L09 代码检查衔接 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

按 2026 L02《命令行环境》「返回码」练习，写脚本循环运行随机失败示例直到报错，保存输出并统计次数；做完打开 `_2026/command-line-environment.md` 源码，对照题下注释里的参考写法。

## 和现有笔记怎么连

- [[Missing Semester 2026 - L02 Exercise]] 与 [[Missing Semester 2026 - L02 Command-Line Environment]]：练习里的 `--`、`./-myfile` 和 `marco`/`polo` 对应 L02「参数与 Globs」「环境变量」两节；讲义笔记停在「AI in the Shell」，可在中文站补齐并练返回码与信号。
- [[Missing Semester 2026 - L03 Development Environment]] 与 [[Missing Semester 2026 - L04 Debugging and Profiling]]：库里 L03–L06 存的是英文原文，L03 在本仓库已有中文稿；L04「Debuggers」下留着 `gdb` 的未解标记，可先借 2020 L07 中文稿入门，再回 2026 L04 学 `rr` 和 AddressSanitizer。
- [[Missing Semester 2020 - L04 Data Wrangling]]：2026 把正则缩并进 L09 末尾，查 `sed`/`awk` 管道仍看这篇笔记更全。

## 相关项目

- [[cs-self-learning (PKUFlyingPig)|cs-self-learning]]：互补，它在「编程入门」和「必学工具」里推荐本课，并补充了偏零基础的 Linux DeCal。

## 资料入口

- [GitHub 仓库](https://github.com/missing-semester-cn/missing-semester-cn.github.io)：三版讲义源码与站点配置
- [中文课程站](https://missing-semester-cn.github.io/)：在线阅读 2020 全 11 讲与 2026 已译 6 讲
- [MIT 英文原课](https://missing.csail.mit.edu/)：2026 未译三讲与视频入口
- [2026 L02《命令行环境》](https://github.com/missing-semester-cn/missing-semester-cn.github.io/blob/master/_2026/command-line-environment.md) · [2026 L07《智能体编程》](https://github.com/missing-semester-cn/missing-semester-cn.github.io/blob/master/_2026/agentic-coding.md)：当前进度与 AI 专题源码页

GitHub API 返回许可标识为 `NOASSERTION`（未匹配标准协议），README 第 22 行与 `license.md` 声明全部课程内容采用 CC BY-NC-SA 4.0。GitHub 上没有正式发布，核对提交 `fa994fa`。

## 我的笔记
