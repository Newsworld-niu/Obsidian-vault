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

学算法、C++ 和后续做量化研究都离不开这套基本功，值得花几个周末推进。你已有 2020 前四讲和 2026 L02 的笔记，但都还标着 `learning`、还没复习过，先闭卷自测，过关的再跳过；2019 旧版和 2020 的大杂烩、问答可略过。

## 先修知识

会基础编程，有一台带类 Unix Shell（macOS/Linux 终端或 Windows WSL）的电脑即可动手。本地预览网站需要 Ruby 和 Jekyll，只看讲义直接读中文站或源码 Markdown。

## 章节

仓库收录三个年份：2019 版（前身 Hacker Tools）17 篇短专题，全英文；2020 版 11 讲，全部译完，含安全密码学和独立数据整理。2026 版删去这两块，重构为 9 讲（译完 6 讲，L04–L06 仍为英文）：

- L01–L02：合并 Shell 入门与命令行环境（已译）
- L03《开发环境与工具》：Vim、IDE、语言服务器与 AI 补全（已译）
- L04《Debugging and Profiling》：AddressSanitizer、`rr`（仅 Linux 且需硬件性能计数器）与 AI 排错（英文）
- L05《Version Control and Git》：Git 数据模型、命令与 `git worktree`（英文）
- L06《Packaging and Shipping Code》：Python 依赖锁、容器与打包发布（英文）
- L07《智能体编程》：上下文压缩、`AGENTS.md`、Skills 与子智能体（已译）
- L08《不止于代码》：注释、提交信息、代码评审与 AI 礼仪（已译）
- L09《代码质量》：格式化、Lint、测试、CI 与正则（已译）

## 学习路线

先闭卷自测已有笔记的 2020 L01–L04 和 2026 L02，补完 L02 末尾「Shell 中的 AI」与剩余练习，再读 L03 中文稿的语言服务器与 AI 开发两节。接着消化库里已存的 L04–L06：L04 优先练 `gdb`（macOS 上用 `lldb`）、AddressSanitizer 和性能分析（`rr` 在 macOS 和无计数器的虚拟机里跑不了，先略过），L06 的环境隔离与依赖锁直接管研究代码复现。最后读 L07、L09，L08 挑提交信息和代码评审即可；想补密码学再查 2020 L09。

用这个仓库有三处容易踩坑：

- 查 2026 翻译状态别只信 README：状态表把 L04 `debugging-profiling.md` 标为「完成」，打开源码仍是英文，加上标待译的 L05 和 L06，中间三讲都要读英文。L05 Git 基础可暂借 2020 L06 中文稿，L04 和 L06 改动太大，别用旧版替代。
- 找 AI 专题直接看目录，别信首页导语：首页仍写着「没有独立的 AI 讲座」，实际 2026 已独立拆出并译完 L07《智能体编程》。
- 做 2026 练习别找官方题解：课程声明不给标准答案（仅 L02 源码注释藏了少量参考解，网页不渲染）。想对答案可看 2020 各讲外链，2026 题做完后和助手核验。

## 相关课程

直接配套 [[MIT Missing Semester]]；系统与命令基础衔接 [[Linux Foundation]]，L04 调试可配 [[C++ Primer Plus]] 排错，L06 打包与 L09 检查衔接 [[Python 科学计算 (NumPy & Pandas)]]。

## 第一次用

按 2026 L02《命令行环境》「返回码」练习，写脚本循环运行随机失败示例直到报错，把 `stdout` 和 `stderr` 分别保存并统计次数；做完打开 `_2026/command-line-environment.md` 源码对照注释，注意参考写法用了 `&> out.txt` 合并两路输出，与题干「分别保存」不同。

## 和现有笔记怎么连

- [[Missing Semester 2026 - L02 Exercise]] 与 [[Missing Semester 2026 - L02 Command-Line Environment]]：练习里的 `--`、`./-myfile` 和 `marco`/`polo` 对应 L02「参数与 Globs」「环境变量」两节；讲义停在「AI in the Shell」且未复习，补齐后可继续练返回码与信号。
- [[Missing Semester 2026 - L03 Development Environment]] 与 [[Missing Semester 2026 - L04 Debugging and Profiling]]：库里 L03–L06 存的是英文原文，L03 在本仓库已有中文稿；L04「Debuggers」下留着 `gdb` 的未解标记，2020 L07 只教 Python 的 `pdb` 帮不上忙，直接读 2026 L04 的 `gdb` 命令表和 AddressSanitizer 练习。
- [[Missing Semester 2020 - L04 Data Wrangling]]：2026 把正则缩并进 L09 末尾，复盘 `sed`/`awk` 管道仍看这篇笔记更全。

## 相关项目

- [[cs-self-learning (PKUFlyingPig)|cs-self-learning]]：互补，它在「编程入门」和「必学工具」里推荐本课，并补充了偏零基础的 Linux DeCal。
- [[shellcheck (koalaman)|shellcheck]]：搭配，2026 L01 直接推荐，写完 Shell 脚本顺手拿它静态排查引号与拆参隐患。
- [[tldr (tldr-pages)|tldr]]：搭配，2026 L01 直接推荐，练命令时用简明常用示例替代通读长篇 `man` 手册。
- [[the-art-of-command-line (jlevy)|the-art-of-command-line]]：进阶，学完前两讲 Shell 基础后，拿这份单页中文速查一次补齐命令行实战技巧。
- [[computer-science (ossu)|computer-science]]：搭配，OSSU 课表 CS Tools 环节直接收了本课，想看英文完整 CS 路线接过去。

## 资料入口

- [GitHub 仓库](https://github.com/missing-semester-cn/missing-semester-cn.github.io)：三版讲义源码与站点配置
- [中文课程站](https://missing-semester-cn.github.io/)：在线阅读 2020 全 11 讲与 2026 已译 6 讲
- [MIT 英文原课](https://missing.csail.mit.edu/)：2026 未译三讲与视频入口
- [2026 L02《命令行环境》](https://github.com/missing-semester-cn/missing-semester-cn.github.io/blob/master/_2026/command-line-environment.md) · [2026 L07《智能体编程》](https://github.com/missing-semester-cn/missing-semester-cn.github.io/blob/master/_2026/agentic-coding.md)：当前进度与 AI 专题源码页

GitHub API 返回许可标识为 `NOASSERTION`（未匹配标准协议），README 第 22 行与 `license.md` 声明全部课程内容采用 CC BY-NC-SA 4.0。GitHub 上没有正式发布，核对提交 `fa994fa`。

## 我的笔记
