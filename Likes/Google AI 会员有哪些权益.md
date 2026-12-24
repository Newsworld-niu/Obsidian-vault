---
categories:
  - "[[Likes]]"
like_group: 工具与资源
summary: "Google AI Pro / Ultra 易漏权益：API 赠金、独立池、Colab 与共享。"
author:
  - Leaf Yeah!
  - AI 产品普洱
  - 果汁仙人
topics: []
tweets:
  - "https://x.com/leaf_sanren/status/2133925251033727077"
  - "https://x.com/linlin454136/status/2122893225606238525"
  - "https://x.com/mxllkm/status/2123353655579738166"
posted: 2026-12-18
created: 2026-12-25
updated: 2026-12-25
---

# Google AI 会员有哪些权益

开了 Google AI Pro 或 Ultra 会员如果只拿来跑 Antigravity 写代码，很容易漏掉真金白银的配套额度。**最优先去领的两项**（以下权益随国家/地区与档位变动，截至 2026-12-25 核对 [Google One AI 方案页](https://one.google.com/about/google-ai-plans/)，以账号后台显示为准）：

1. **AI Studio / Google Cloud 每月 API 赠金**：
   - **多少钱**：Google AI Pro 每月送 **10 美元**，Ultra 5x 每月送 **40 美元**，Ultra 20x 每月送 **100 美元**（仅主号可领，家庭组成员没有独立现金赠金）。
   - **怎么领**：主号登录 [aistudio.google.com](https://aistudio.google.com/) 点左侧领取月度赠金；按推文与配图说明，激活时需绑定结算卡并**最低预存 5 美元**。
   - **领完做什么**：立刻打开 [aistudio.google.com/spend](https://aistudio.google.com/spend) 把支出上限设为极低数额（如 1 美元，赠金消耗不计入该上限），防止 API Key 泄露被扣实付金额。
2. **Google Colab 每月算力单元（CU）**：官方配额为 **Plus 50 CU、Pro 200 CU、Ultra 5x 1,000 CU、Ultra 20x 2,000 CU**，可直接用来跑云端 GPU/TPU，CLI/MCP 用法与防扣费见 [[用 Colab 的云端显卡]]。

## 同一张会员卡里的其他主要权益

| 权益 | 入口 | 怎么用更划算 |
| :--- | :--- | :--- |
| **Antigravity / Gemini / Flow 独立额度池** | [antigravity.google](https://antigravity.google/) / [gemini.google.com](https://gemini.google.com/) / [flow.google.com](https://flow.google.com/) | 原推文提醒三者额度分开算：写代码撞限额可切 Gemini；生图/视频去 Flow 用独立月积分，别在 Gemini 里硬烧主额度 |
| **YouTube Premium** | 随订阅自动生效（按国家提供） | **Ultra 含 YouTube Premium 家庭版**（含 YouTube Music，可同住家庭共享）；**Pro 含 YouTube Premium Lite 个人版**（仅主号可用、不含 YouTube Music，且若已有原版 YouTube Premium 不会重复生效） |
| **Gemini Notebook / NotebookLM 高配** | [notebooklm.google.com](https://notebooklm.google.com/) | 更高笔记本与文献源上限（Pro 300 源 / Ultra 500–600 源）、音视频概览与测验 |
| **Google Workspace AI** | Gmail / Docs / Sheets / Slides / Vids | 同主号生效，原生侧栏直接调用 |
| **Google One 云存储（最多 5 人共享）** | [one.google.com](https://one.google.com/) | 官方标准档位为 **Pro 5 TB**（部分方案 10 TB）、**Ultra 5x 20 TB**、**Ultra 20x 30 TB**；共享成员文件彼此不可见 |
| **生态扩展功能** | 见账号页（`me.developers.google.com/benefits`） | Google Flow Music、Chrome 自动浏览（目前限美国和印度）、Google 财经深度搜索（目前限美国）在 Plus / Pro / Ultra 均有提供，Ultra 只是额度更高；Ultra 另含 Project Genie 等高阶试验功能 |

- **家庭组共享说明**：`@linlin454136` 称 Ultra 家庭组 6 个账号里 Gemini Web / Notebook / AI Studio 免费额度独立、云存储与 Flow / Antigravity 为共享池；AI Studio 每月现金赠金与 Pro 的 YouTube Premium Lite 均**仅主号可用、不共享**。
- **风险提示**：`@linlin454136` 提到「拿家庭组小号 OAuth 反代 Antigravity 到第三方工具挡封号」，这属于违反服务条款的高风险操作，可能连带触发风控封号，**不建议尝试**。

## 原推文哪里不准

- `@leaf_sanren` 标题里的「送的是 2000 刀的权益」是推主自行折算的估值，不是官方直接发放的现金补贴。
- `@linlin454136` 写 Ultra 20x 每月给「2500 个计算单元（CU）」，截至 2026-12-25 官方页面标注为 **2,000 CU/月**。
- **已过时（截至 2026-12-25）**：`@linlin454136` 2026 年 11 月截图里的 Ultra 包含「YouTube Premium 个人方案」，官方现已调整为 Ultra 含 **YouTube Premium 家庭版**、Pro 含 **YouTube Premium Lite 个人版**。

## 原推文

> [!quote]- Leaf Yeah! · 2026-12-18
> 😮再说一遍！！Google AI 会员送的是2000刀的权益！！不要只用antigravity跑代码任务，其他90%的真金白银就白白浪费掉💸
>
> 顺着 @xiaomovps 这篇零基础实操，直接帮大家把同一张会员卡里真正值钱的 8 项权益和领法全扒齐做成了这张图：
> Antigravity / Gemini / Flow 三池独立额度、
> AI Studio 每月白送的 $10 API 赠金（光这项就回本一半）、NotebookLM 高配版、
> Workspace AI、
> 超大云存储（可 5 人共享）
>
> 全标了直达入口。
>
> 新手先看原帖装好 Gemini 桌面端，老玩家直接存图去把漏领的羊毛薅干净👇
>
> 推文链接：https://x.com/leaf_sanren/status/2133925251033727077

> [!quote]- AI 产品普洱 · 2026-11-17
> 拿下 Google AI Ultra（20x 顶配）后，怎么把它彻底榨干到极致？整理了一份硬核保姆级白嫖/回本指南，建议所有上车的兄弟直接收藏！🤯👇
>
> 1️⃣ 家庭组「额度 ×6」裂变大法（核心必看！）
> Ultra 最多可拉 5 人进家庭组（共 6 个号），千万别随便拉外人，强烈建议全拉自己的小号！
> • 独立翻倍（×6）：Gemini Web（20倍额度，含 Gemini 4 Carbon）、Gemini Notebook（神级资料提取转PPT）、AI Studio 免费额度，每个家庭成员完全独立互不影响，拉满小号直接吃 6 倍额度！
> • 共享池（共用）：30TB 网盘配额（文件隐私互相不可见）、Google Flow（20x 每月 25000 点生视频）、Antigravity 额度为全组共用。
>
> 2️⃣ Google Cloud & AI Studio：每月白送 $100 API 赠金 💸
> • 真金白银：20x 每月送 \$100 Cloud/AI Studio 赠金（5x 送 \$40）！首次绑结算卡还额外送 \$300 新人赠金！
> • 防反薅必做：绑外卡激活（AI Studio 需最低预存 \$5），去 https://aistudio.google.com/spend 把支出上限设为 \$1（赠金消耗不计入上限），彻底杜绝 Key 泄露被反薅！不仅能调满血无甲的 Vertex API，甚至能拿赠金去 GCP 开云主机！
>
> 3️⃣ Google Antigravity：小号挡刀反代神技 🛡️
> 里面能以最高速率跑 Gemini 4 Carbon 和 Opus 5.5，还出了自带 2C8G 云主机的官方 Remote！嫌弃官方 IDE 难用想反代到 Claude Code / Codex 里爽用？
> ⚠️ 避坑绝招：反代必有封号风险！利用「家庭组共享反重力额度」机制，只拿家庭组里的小号去 OAuth 反代！就算触发风控也只封小号的反重力权限，主号稳如泰山，换个小号继续爽！
>
> 4️⃣ Google Colab Pro+：最猛回本利器 🖥️
> Ultra 直接白送 Colab Pro+！20x 每月给 2500 个计算单元（CU）（5x 给 1000 CU，有效期 3 个月）。
> • T4 实例每小时才耗 ~1.15 CU，相当于能跑 2173 小时（一个月才 720 小时）！
> • 直接开 H100 / A100 (80G) / L4 跑 Unsloth 微调开源大模型，算力自由直接回本！
>
> 5️⃣ 隐藏生态全家桶全拉满 🎁
> • Gemini Web「任务」模式：后台临时给你开带浏览器的云主机自动干活
> • 30TB Google Drive：海外 VPS 用 rclone + tailscale 挂载做私人无限流媒体库
> • 附赠高价值权益：YouTube Premium 个人会员、Project Genie（Genie 3 世界模型）、Google Flow Music、搜索/Chrome 自动浏览最高权限全解锁！
>
> 大家最馋里面哪项权益？评论区聊聊👇#GoogleUltra #Gemini4 #AI #羊毛攻略 #ClaudeCode
>
> 推文链接：https://x.com/linlin454136/status/2122893225606238525

> [!quote]- 果汁仙人 · 2026-11-19
> 订了 Google AI Pro 的赶紧去翻一下 AI Studio 后台
>
> 每月白送的 \$10 API 赠金居然能攒一年，Ultra 更是每月 \$40 到 \$100
>
> 包括jio的pro！！！
>
> 包括jio的pro！！！
>
> 包括jio的pro！！！
>
> 推文链接：https://x.com/mxllkm/status/2123353655579738166

## 我的笔记
