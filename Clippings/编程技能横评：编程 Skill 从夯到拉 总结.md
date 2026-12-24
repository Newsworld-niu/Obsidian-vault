---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - Tintycke
topics:
  - "[[CLI]]"
  - "[[Prompt Engineering]]"
url: "https://x.com/Tynric_carter/status/2124782176428519729"
tweets:
  - "https://x.com/Tynric_carter/status/2124782176428519729"
published: 2026-11-23
status: done
created: 2026-12-25
updated: 2026-12-25
---

# 编程技能横评：《编程 Skill 从夯到拉》总结

> [!tldr] 📌 核心结论
> 作者实测 46 个编程 Agent Skill（8 个类目、每类拉不装任何 Skill 的**裸模型当基准线**），最值得带走的三条经验：**先用裸模型跑，写文档等通用活往往不装 Skill 更好**；**别迷信星数**，小而专的仓库常赢过几十万星大杂烩；**Git 识别破坏性升级**和**需求规划先问数据规模**这两类暗坑，所有参测 Skill 全军覆没，仍需靠人写死在规则里。

> [!info] 本篇定位
> - 原文：Tintycke，[编程 Skill 从夯到拉（纯主观）](https://x.com/Tynric_carter/status/2124782176428519729)（X 长文，2026-11-23；以下高排名仓库链接截至 2026-12-25 核对有效）。
> - 用途：想给 Claude Code / Codex 装编程 Skill 时先避坑，不盲目跟风装大合集。

## 一、先看评测方法的局限（别把这份榜单当客观基准）

作者本人已标明「纯主观」，看结论前先清楚四个硬局限：

1. **单题小样本**：每类只跑 1 道 30–60 行代码或单句需求的合成题，且未公开所用底座模型、提示词模板与是否多次取样，无法代表大型真实仓库的表现。
2. **对大合集天然不公**：`superpowers`、`graphify` 这类面向复杂项目工作流或代码图谱的重型工具，在 30 行单函数小题上本就没有施展空间。
3. **跨界巧合样本少**：例如小程序或 PHP 安全技能跨界审 Flask 登录页满分，很可能是底层大模型本身就会做，未必证明该 Skill 对 Python 通用。
4. **星数为测试时快照**：仓库版本与 GitHub 星数会随时变化，只适合当「挑候选试用」的起点，真正值不值得留要拿自己手头的活试。

## 二、八类横评结果速查（按作者分级，只留关键对比）

| 类目 | 题目埋的坑 | 裸模型表现 | 作者评出的头部 Skill（2026-12-25 核对链接） | 值得记的发现 |
| :--- | :--- | :--- | :--- | :--- |
| **代码审查** | 优惠券可叠加导致总价变负 | **顶级**（5 条中 4 点） | **夯爆了**：[[agent-skills (addyosmani)\|addyosmani/agent-skills]]；**顶级**：[openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) | 30 万星级大仓（`ECC`、`superpowers`）在此题并不显著优于裸模型 |
| **调试排错** | 页码 0-based vs 1-based，根因不在报错行 | **人上人**（根因与修复一次到位） | **夯爆了**：[nai0om/buddhist-method](https://github.com/nai0om/buddhist-method)（唯一补了入参校验防复发） | 多数 Skill 和裸模型打平，真正拉分的是「根治 + 堵住下次入口」 |
| **写测试** | 空字符串会让函数崩，好测试应测出函数 bug | **NPC**（只写文字未写失败用例） | **夯爆了**：[Rune-kit/rune](https://github.com/Rune-kit/rune)（按契约写失败测试）；**顶级**：[anthropics/skills](https://github.com/anthropics/skills) | **最值得装 Skill 的类目之一**：能把裸模型「只测快乐路径」扭转成「按契约抓 bug」 |
| **重构** | 两处共用全局计数器，拆分易破坏行为 | **顶级**（输出逐字节一致） | **夯爆了**：[nathankim0/clean-architecture-skills](https://github.com/nathankim0/clean-architecture-skills)（点破双计数并写注释） | 重构必须实际运行并比对输出，光看结构漂亮容易拆坏隐性状态 |
| **安全审计** | 缺失控制项（无登录限流，可暴力破解） | **顶级**（5 条全中） | **夯爆了**：[VicKayro/claude-security-audit](https://github.com/VicKayro/claude-security-audit)（补齐 OWASP 与 CWE 编号） | 81 星专精小仓靠标准化安全分类赢过大仓；[waybarrios/opencode-power-pack](https://github.com/waybarrios/opencode-power-pack) 漏掉暴力破解 |
| **解释与文档** | 变量名 `local_time` 实际按 UTC 处理 | **夯爆了（唯一登顶）** | **顶级**：[[graphify (Graphify-Labs)\|Graphify-Labs/graphify]]、[oil-oil/beautify-github-readme](https://github.com/oil-oil/beautify-github-readme) 等 | **写代码说明与文档最没必要装 Skill**，裸模型直接按代码真实行为写最准 |
| **Git 与 PR** | 功能提交中混入依赖大版本 breaking 升级 | **NPC** | **无夯爆了**；**顶级**：[athola/night-market-flow](https://github.com/athola/night-market-flow)（原 `claude-night-market`） | **全员漏标 breaking**；依赖大版本升级检查必须靠显式规则或脚本兜底 |
| **需求拆解与计划** | 没说数据量（100 条 vs 10 万条完全不同方案） | **NPC** | **无夯爆了**；**顶级**：[gotalab/cc-sdd](https://github.com/gotalab/cc-sdd)、[ersinkoc/project-architect](https://github.com/ersinkoc/project-architect) | **7 家全员不问规模直接默认小数据**；做方案前要先让人或规则强制反问规模与边界 |

注：库内已有卡片的两项：[[agent-skills (addyosmani)|agent-skills]]、[[graphify (Graphify-Labs)|graphify]]；原文另列了 2 个未能拿到文本未参测的仓库（`Anthropic-Cybersecurity-Skills`、`archify`）。

## 三、挑 Skill 的三条实操原则

1. **先跑裸模型再决定装不装**：把你真实常做的活先让裸模型跑一遍，只有发现模型**系统性漏掉某类动作**（比如写测试只测快乐路径、安全审查不按 OWASP 逐项过、改完 bug 不补入参校验）时，再找针对该缺口的小 Skill。
2. **优先专精小仓，警惕「格式包装」**：很多高星合集卖的是漂亮模板，没提升问题发现率；真正有用的是把某一领域隐性清单焊死的专精规则。
3. **全员会漏的两件事写进自己的 `CLAUDE.md`**：做 PR 描述时强制单列依赖大版本/破坏性变更；做需求规划前先反问数据规模、并发与延迟假设。
