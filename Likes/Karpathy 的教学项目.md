---
categories:
  - "[[Likes]]"
like_group: AI 用法
summary: "Karpathy 六个开源项目顺序：micrograd、nanoGPT 到 nanochat。"
author:
  - taghi molavi تقی مولوی
topics:
  - "[[Python]]"
  - "[[C++]]"
tweets:
  - "https://x.com/taqimolavi/status/2120627978786709926"
posted: 2026-11-11
created: 2026-12-25
updated: 2026-12-25
---

# Karpathy 的教学项目

想真正搞懂大模型底层怎么跑而不只是调 API，**按这个顺序从简到深读 Andrej Karpathy 的开源项目最顺**：**`micrograd` → `nanoGPT` → `nanochat`**（配 [[AI 自学路线]] 里的 *Zero to Hero* 视频一起敲代码）；学完后再按兴趣看 `llm.c`（偏底层 C/CUDA）或 `autoresearch`（AI 自动做实验）。

## 6 个项目速查（按推荐阅读顺序）

| 项目 | 做什么 | 什么时候看 |
| :--- | :--- | :--- |
| [karpathy/micrograd](https://github.com/karpathy/micrograd) | 几百行 Python 实现标量级自动求导引擎与微型神经网络 | **第一个动手敲**，只需基础 Python 和多元微积分链式法则 |
| [karpathy/nanoGPT](https://github.com/karpathy/nanoGPT) | 极简清晰的 PyTorch 中等规模 GPT 训练与微调代码（README 已标为很旧且不再维护，作者建议改看 `nanochat`） | 当精简教材读源码可以，真要跑训练实验优先用 `nanochat` |
| [karpathy/nanochat](https://github.com/karpathy/nanochat) | 端到端极简聊天模型训练脚手架（项目简介称约 100 美元可训出自有 ChatGPT） | 想看懂预训练之外的对话后训练与全链路时再读 |
| [karpathy/llm.c](https://github.com/karpathy/llm.c) | 用纯 C/CUDA 训练语言模型，不靠大型框架隐藏底层细节 | 学完系统编程或 C/C++ 后，想吃透内存布局与算子优化时再看 |
| [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | 让 AI 代理在单卡 `nanochat` 上彻夜自动做实验、评估并只保留有效改动 | 了解自动化研究闭环思路时当参考（与 [[AI 会怎样改变量化研究]] 里的 Loop 思路相通） |
| [karpathy/llm-wiki（Gist）](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | 一页说明文档，提出用纯 Markdown 让大模型维护个人 Wiki 知识库 | 想折腾 AI 知识库时看，具体搭法见 [[第二大脑怎么搭]] |

## 原推文哪里不准

- 原推文里的 `llm-wiki` 链接被截断成了不完整地址 `gist.github.com/karpathy/442a6`，上表已补全为正确的 Gist 地址。

## 原推文

> [!quote]- taghi molavi تقی مولوی · 2026-11-11
> آندری کارپاتی، یکی از هم‌بنیان‌گذاران OpenAI، تقریباً تمام چیزهایی رو که درباره ساخت هوش مصنوعی می‌دونه، رایگان روی GitHub منتشر کرده!
>
> از ساخت GPT از صفر تا هوش مصنوعی‌ای که خودش آزمایش می‌کنه، تحقیق می‌کنه و از نتایجش یاد می‌گیره.
>
> ۶ پروژه با مجموع بیش از ۳۰۰ هزار ستاره ⭐
>
> ۱. Autoresearch | 92.7K ⭐
> هوش مصنوعی‌ای که شب تا صبح خودش آزمایش انجام می‌ده، نتایج رو بررسی می‌کنه و فقط راهکارهایی رو نگه می‌داره که واقعاً جواب داده‌اند.
> https://github.com/karpathy/autoresearch
>
> ۲. nanoGPT | 64.4K ⭐
> یاد بگیر چطور یک مدل GPT رو از صفر آموزش بدی؛ پروژه‌ای که برای خیلی‌ها نقطه ورود به دنیای LLM بود.
> https://github.com/karpathy/nanoGPT
>
> ۳. nanochat | 60.2K ⭐
> با حدود ۱۰۰ دلار، نسخه شخصی خودت از ChatGPT رو بساز.
> https://github.com/karpathy/nanochat
>
> ۴. LLM Wiki | 50K ⭐
> ایده‌ای ساده اما قدرتمند برای ساخت یک دانشنامه شخصی و قابل توسعه برای هوش مصنوعی؛ چیزی شبیه مغز دوم.
> https://gist.github.com/karpathy/442a6
>
> ۵. llm.c | 31.4K ⭐
> آموزش یک مدل زبانی با زبان C؛ بدون پنهان کردن پیچیدگی‌های فنی پشت فریم‌ورک‌های آماده.
> https://github.com/karpathy/llm.c
>
> ۶. micrograd | 18.7K ⭐
> در چند صد خط کد بفهم شبکه‌های عصبی چطور یاد می‌گیرن و گرادیان‌ها چطور کار می‌کنن.
> https://github.com/karpathy/micrograd
>
> پیشنهاد من:
>
> از micrograd شروع کن.
>
> بعد برو سراغ nanoGPT و nanochat.
>
> این مسیر کمک می‌کنه به‌جای اینکه فقط با ابزارهای AI کار کنی، بفهمی پشت پرده واقعاً چه اتفاقی می‌افته.
>
> تفاوت استفاده‌کننده از هوش مصنوعی با کسی که می‌تونه سیستم‌های هوشمند بسازه، دقیقاً از همین‌جا شروع می‌شه.
>
> این ۶ ریپازیتوری رو ذخیره کن؛ گنجینه‌ای از دانش رایگان‌اند.
>
> 推文链接：https://x.com/taqimolavi/status/2120627978786709926

## 我的笔记