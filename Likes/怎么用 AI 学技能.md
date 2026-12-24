---
categories:
  - "[[Likes]]"
like_group: 学习与思维
summary: "把 AI 从搜索框改成私人导师：实证依据、6 条直接可用的学习提示词、防自欺 5 陷阱与每日循环。"
author:
  - Hasan Toor
topics:
  - "[[Study System]]"
  - "[[Retrieval Practice]]"
  - "[[Prompt Engineering]]"
tweets:
  - "https://x.com/hasantoxr/status/2133157908733125089"
posted: 2026-12-16
created: 2026-12-25
updated: 2026-12-25
---

# 怎么用 AI 学技能

大多数人把 AI 当搜索框——提问、看懂、点头、关掉，一周后什么都没留下（答案住在聊天窗口里，不在脑子里）。检索、间隔与费曼复述的底层原理见 [[靠被纠正来学习：Learn Anything So Fast 总结|靠被纠正来学习]]、[[费曼的 8 步学习法]] 与 [[自测、默写等学习方法]]；这篇多出来的是**把 AI 配成引导型导师的实证依据、6 条现成提示词和防自欺边界**（数理深学也可配合 [[硬核数理与CS课程自学提示词工程系统]]）。

## 一、研究怎么说：为什么直接要答案反而有害

原图整理了多篇学习科学与 AI 教学实证（关键结论如下）：

- **一对一辅导为什么强**：Bloom (1984) 提出「2-sigma 问题」（辅导组高约 2 个标准差），VanLehn (2011) 综述修正为真人辅导高约 0.79 SD、分步计算机辅导紧随其后达 0.76 SD。
- **引导型 AI 导师有效**：哈佛大一物理随机对照实验（Kestin 等, *Scientific Reports* 2025, 194 人）发现，定制的引导型 AI 导师带来的学习增益是主动学习课堂的两倍多，而且耗时更短（仅测一门课两主题的短期测验，外推须谨慎）。
- **直接给答案的普通聊天框伤学习**：沃顿牵头的土耳其近千名高中生数学实验（Bastani 等, *PNAS* 2025）显示，练题时用普通 GPT-4 表现大涨，但**撤掉 AI 考试时比从未用 AI 的对照组低 17%**，且学生高估了自己的掌握度；只给提示的 GPT Tutor 考试未掉分。
- **测试效应与固定节奏**：Roediger & Karpicke (2006) 证明 5 分钟后重读组略占优，但一周后自测组回忆率 61% 远胜重读组 40%（重读约 14 遍 vs 测验约 3.4 遍）；世界银行尼日利亚 6 周课后实验（De Simone 等, 2025）显示，**结构化提示 + 固定节奏**带来约 0.3 SD 增益，光有无限 AI 访问权本身不构成计划。

## 二、6 条直接复制的 AI 导师提示词

1. **先切成导师模式（只提示、不给答案）**：
   ```text
   You are my tutor for [skill]. Never give me the full answer. Ask one question at a time, wait for my attempt, then give the smallest hint that helps. Only confirm when I get it right myself.
   ```
2. **先画技能树并定第一个 20 分钟训练**：
   ```text
   Break [skill] into 6–10 sub-skills. Rank them by how much each one unlocks. Give me one 20-minute drill for the first.
   ```
3. **先自己硬写，再让 AI 只指最关键的错（别代改）**：
   ```text
   Here is my attempt. Don't rewrite it. Point to the one mistake that matters most and ask me a question that helps me find the fix.
   ```
4. **逐题混合测验并追踪错题**：
   ```text
   Quiz me on [topic]. One question at a time, mixing easy and hard. Don't show answers until I reply. Track what I get wrong and bring it back later.
   ```
5. **转间隔闪卡（1 / 3 / 7 天回测）**：
   ```text
   Turn what we covered into 10 flashcards. Put the hardest first. Remind me to review them in 1, 3 and 7 days.
   ```
6. **反过来教 AI / 高压角色扮演拿即时反馈**：
   - 教回去：`Act as a curious 12-year-old. I'll explain [concept]. Interrupt with "why?" whenever my explanation has a gap.`
   - 角色扮演（面试、代码评审、口语）：`Play a tough [role]. Stay in character. After 10 minutes, stop and score me 1–10 on three things, with one specific fix for each.`

## 三、防幻觉与自欺的 5 个陷阱

AI 会很自信地胡说。哈佛实验的做法是**提前把正确解法喂给 AI**；推文作者据此建议平时学习也把权威教材发给 AI，并要求只依据该材料教学、逐条标注出处。平时避开 5 个坑：

| 陷阱 | 表现 | 改法 |
| :--- | :--- | :--- |
| 复制粘贴 | 要到答案就走 | 永远先自己试写再问 |
| 流畅错觉 | 看 AI 讲得顺就以为懂了 | 关掉对话闭卷复述 |
| 无休止看总结 | 拿总结再做总结 | 改成做题自测，不重读 |
| 没有节奏 | 偶尔突击一整晚 | 改成短时段间隔回测 |
| 盲信模型 | 把 AI 的错结论背下来 | 贴权威教材/文档要求逐条标出处 |

## 四、每日 6 步学习循环

1. **Map**：今天只挑一个子技能；
2. **Attempt**：提问前先自己动手试；
3. **Tutor**：让 AI 只给最小提示；
4. **Quiz**：答题时间多于读答案时间；
5. **Teach back**：讲给扮新手的 AI 听；
6. **Solo test**：**关掉聊天窗**，完全独立解一题或写一段——这是唯一真检验。

## 原推文

> [!quote]- Hasan Toor · 2026-12-16
> How to use AI to learn any skill 10x faster:
> （原推文正文仅此一句，全部内容在 10 张配图内）
>
> 推文链接：https://x.com/hasantoxr/status/2133157908733125089

## 我的笔记