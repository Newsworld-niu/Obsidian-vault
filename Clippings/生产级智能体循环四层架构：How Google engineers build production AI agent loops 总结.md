---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - Google Cloud Tech
  - "@ljhenne007"
  - "@smithakolan"
topics:
  - "[[CLI]]"
  - "[[Prompt Engineering]]"
url: "https://x.com/GoogleCloudTech/status/2129999268446400616"
tweets:
  - "https://x.com/kewangx/status/2130064312752611554"
status: done
created: 2026-12-25
updated: 2026-12-25
---

# 生产级智能体循环四层架构：《How Google engineers build production AI agent loops》总结

> [!tldr] 📌 核心结论
> **作者认为，中等模型 + 顶级 Harness 能稳定打赢顶级模型 + 烂 Harness。** 大模型本身是无状态预测引擎，把模型包进 `while` 循环配工具只能跑出脆弱 Demo；要放进生产，必须在循环外包齐**四层架构**，每一层专门防一种具体故障。

> [!info] 本篇定位
> - 原文：Google Cloud 开发者关系工程师 `@ljhenne007`、`@smithakolan`，[How Google engineers build production AI agent loops](https://x.com/GoogleCloudTech/status/2129999268446400616)（Google Cloud Tech 官方 X 长文，点赞转发自 `@kewangx`）。
> - 相关：[[Harness 工程 5 页笔记]]、[[Claude Code 最佳实践（新版）：Rethinking Claude Code best practices 总结|Claude Code 新版最佳实践]]、[[怎么搭一直运行的智能体：Building always-on agents 总结|怎么搭一直运行的智能体]]。

## 一、四层架构总览：每一层专防哪一种故障

智能体循环（Agent Loop）本质是「模型 + 工具（终端、文件系统、MCP）+ `while` 循环」，核心工程重心已从调单条 Prompt 转向**循环工程（Loop Engineering）**：

| 层级 | 名称 | 专防哪种故障 | 核心组件与动作 |
| :--- | :--- | :--- | :--- |
| **Layer 1 · Learn** | 上下文窗口管理 | **无状态失忆**与**上下文腐烂**（给太少瞎猜参数、全塞进去淹没任务） | 精简导航图（`AGENTS.md`）+ 写入磁盘的持久记忆（Markdown 计划/任务清单）+ 按需加载的模块化 Skills / 插件 |
| **Layer 2 · Guard** | 确定性护栏与 TDD | **作者偏差**与**假绿灯**（能编译不代表做对；自己写完自己宣布胜利） | 沙盒执行环境 + 静态检查（Linter、类型检查、SAST/SCA、架构结构测试）+ 自动化测试集（SDD/TDD），报错自动回灌循环 |
| **Layer 3 · Review** | 语义与多模态审查 | **隐性技术债**与**单测漏掉的 UI/视觉 Bug**（DOM 存在测试通过，但按钮偏出屏幕 50 像素） | 解耦生成与挑刺：全新上下文的**独立审查代理**核对工程规范 + 无头浏览器截屏/录屏做**多模态 UI 检验**，问题回灌循环，通过后才交人工拍板 |
| **Layer 4 · Score** | 给 Harness 本身打分 | **盲目迭代导致的静默回归**（改了提示词或换模型修好 1 个任务，却悄悄弄坏 10 个） | 宏观端到端容器基准（如 Terminal-Bench、DeepSWE）+ 快速 `pytest` 风格行为轨迹评测（查工具调用序列：模糊需求时有没有先问？收尾前有没有真跑测试？） |

## 二、每层落地的三个关键细节

1. **Layer 1 的「按需加载」**：不要把整本 Cloud Run 或 IAM 手册常驻上下文，而是把专项工作流打成磁盘上的 Skill 或插件（原文以 Google Cloud Developer Plugin 接 Developer Knowledge MCP 为例），只有循环真正用到时才动态拉入，避免撑爆窗口。
2. **Layer 2 的「把盲区焊成永久回归」**：测试失败不终止运行，而是把报错直接喂回循环让代理自修；一旦发现代理踩中盲区，**不要只临时微调一句话提示词**，要同步更新对应 Skill 并锁进一条回归测试，杜绝复发。
3. **Layer 3 与 Layer 4 的递进**：第 1–3 层解决的是**单次任务的执行闭环**，第 4 层相当于车库里的诊断台——以后改 `AGENTS.md`、加 MCP 工具或升级模型时，用端到端解题率 + 工具调用轨迹测试双指标验收，才能确认改动是真提升而不是拆东墙补西墙。

## 三、对现阶段学习与个人项目的取舍

- **马上用得上（Layer 1 + Layer 2）**：写作业或量化代码时，维持精简的 `CLAUDE.md` / `AGENTS.md`、把进度写进 Markdown 清单、用 `pytest` / 类型检查把验收标准锁死并让错误回灌自动修（就个人使用而言，这两层投入最小、回报也最直接）。
- **做网页/大项目时补上（Layer 3）**：重要改动开一个干净会话做独立审查；涉及前端界面或图表输出，用截图亲自或让多模态模型核一眼视觉效果，别只信单测全绿。
- **团队级暂不必自建（Layer 4）**：个人平时不必搭 Terminal-Bench 这类重型基准，但可以用轻量版思路——保留 3–5 个自己最常踩坑的代表任务，每次大改工作流或切模型时重跑对照。
