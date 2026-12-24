---
categories:
  - "[[Likes]]"
like_group: 工具与资源
summary: "用 google-colab-cli 与托管 MCP 调 Colab 显卡：安装、停机命令与防扣费。"
author:
  - Leaf Yeah!
  - 贝吉塔Again™
  - 陈大黄
  - Janderson - elyra.sh
topics:
  - "[[Python]]"
  - "[[CLI]]"
tweets:
  - "https://x.com/leaf_sanren/status/2124841142252659154"
  - "https://x.com/0xjackkk/status/2123023648013635855"
  - "https://x.com/realchendahuang/status/2133160615141359947"
  - "https://x.com/jandisufg/status/2123530059310850353"
posted: 2026-12-16
created: 2026-12-25
updated: 2026-12-25
---

# 用 Colab 的云端显卡

Google AI Pro / Ultra 会员自带 Google Colab 计算单元（见 [[Google AI 会员有哪些权益]]），现在不必开浏览器手动点按钮就能调用云端 GPU/TPU（截至 2026-12-25 核对官方仓库）：

- **只想选一种接入方式**：本地终端或脚本跑训练/回测/渲染，用官方 **[google-colab-cli](https://github.com/googlecolab/google-colab-cli)**（支持 Linux 与 macOS，暂不支持 Windows）；想让 Claude Code 等支持 MCP 的助手远程调算力，直接接官方托管 MCP 端点 **`https://colaboratory.googleapis.com/mcp`**（或交互式插件 [googlecolab/colab-mcp](https://github.com/googlecolab/colab-mcp)）。

## 一、官方 CLI 安装与必记命令

```bash
# 安装（推荐 uv，也可用 pip）
uv tool install google-colab-cli
# 若用 Google Antigravity，可直接装官方插件（含 colab-operator 技能与 MCP）
agy plugin install https://github.com/googlecolab/google-colab-cli
```

常用命令（`colab run` 跑完自动关机最省心，但**只回传屏幕输出，不会下载脚本存在云端的文件**）：

| 命令 | 作用 |
| :--- | :--- |
| `colab usage` | 查看剩余计算单元（CU）与当前费率 |
| `colab run [--gpu L4] [--timeout 0] script.py` | 开临时实例跑本地脚本、回传屏幕输出并**自动关机**；默认 30 秒无任何输出会判超时并销毁（跑长训练要改大 `--timeout` 或设 `0`） |
| `colab new [--gpu T4\|L4\|A100\|H100] [--high-mem]` | 手动申请常驻 CPU / GPU / TPU 实例 |
| `colab exec` / `colab ssh` / `colab download` | 在实例执行代码、进交互终端、或把云端生成的模型/图片拉回本地 |
| `colab sessions` | 列出后端仍在运行的所有实例 |
| `colab stop` | 手动停机释放资源 |

- **要保留云端产出文件，别指望 `colab run` 自动拉回**：`colab run` 跑完立刻销毁实例，脚本写入云端磁盘的模型权重或图片会一并消失。需要保存文件时，要么在脚本里直接写入 Google Drive / 远端存储，要么走 `colab new` → `colab exec` → `colab download` → `colab stop`（或给 `colab run` 加 `--keep` 保留实例、拉完文件再 `colab stop`）。

## 二、费用参考与两条防扣费铁律

- **算力参考**：官方 Google AI 方案页标注每月配额为 Plus 50 CU、Pro 200 CU、Ultra 5x 1,000 CU、Ultra 20x 2,000 CU（`@0xjackkk` 推文曾写 Ultra 20x 为 2,500 CU，以官方页为准）；参考费率见截图为 L4 1.94 CU/小时，推文文字另提到 T4 约 1.15 CU/小时（实际配额与费率随时变动，以 `colab usage` 实时显示为准）。
- **跑完必查空会话**：只要实例未停，**挂机发呆也持续扣 CU**，且界面扣费刷新有延迟（`@leaf_sanren` 转述日本作者 `@kodama_aiojisan` 的实测：刚停机显示扣 0.03 CU，50 分钟后结算成 0.13 CU）。用完手动实例或 `--keep` 后，务必确认 `colab sessions` 显示无活跃会话。
- **给高峰期留降级方案**：Pro 高峰期不一定稳抢到 A100，准备一份 T4 / L4 也能跑通的脚本参数更稳。
- **其他衍生玩法**：`@jandisufg` 提到可用 Colab 赠额当免费临时 Linux 虚拟机（约 12 GB 内存、8 vCPU，具体步骤见下方原推附带的 X 长文）；`@realchendahuang` 转发的 GeminiDock 是第三方打包复用订阅 Colab GPU 的工具。

## 原推文

> [!quote]- Leaf Yeah! · 2026-11-23
> 卧槽😮，太巧了！！！刚发完我自己用 Google AI Pro 送的 Colab 算力给视频超分的实测，转头就刷到日本老哥这篇近 30 万阅读的长文🤯
>
> 看完直接拍大腿！！我刚才还在让 Antigravity 操控 Chrome 去网页里点点点，人家直接用谷歌官方CLI把这套玩法升级到 2.0 了！！
>
> 日语大家看着可能费劲，直接帮你们把这篇《Antigravity × Colab 高清视频教科书》的核心信息差扒出来，建议先码住：
>
> 1️⃣ 根本不用开浏览器，装个官方 CLI 就行
> 直接跟 Antigravity 说安装谷歌官方的 `google-colab-cli`，敲一次 `colab usage` 登录授权，以后发句话它就能自动借云端显卡、跑任务、把成片拉回本地再还显卡。记住这 3 条保命命令就够了：
> • `colab usage`（查剩余算力和费率）
> • `colab sessions`（查有没有忘关的显卡）
> • `colab stop`（手动停机）
>
> 2️⃣ 算力到底有多便宜、有多快？
> 2026 年 9 月 22 日起，Google AI Pro 每月白送 200 CU（用不完还能滚动存 3 个月），Ultra 送 1000 到 2000 CU。
> 作者实测费率：T4 每小时 1.15 CU，L4 每小时 1.94 CU。他借 L4 拿 Blender 渲染 9.45 万面的 4K 材质狮子 3D 视频（90 帧），跑了 22 分钟只扣 0.77 CU，不到月额度的 0.4%！哪怕用最便宜的 T4 跟本地 Mac（M1 Pro）比，渲染速度快了 3.5 倍（49 秒 vs 2 分 50 秒），还不卡自己电脑。
>
> 3️⃣ 日本推圈已经拿它玩疯了（全用会员白送额度，零加钱）
> 有人借 A100（80G 显存）配 ComfyUI 跑出 10 秒带声音的写实视频、20 秒视频（约 5 CU，算下来一个月能白嫖 40 条），甚至做出了 15 秒 30 个镜头的动漫 OP；用 L4 也能跑带声视频和 Pika H3 Flex。
>
> 4️⃣ 两个必须知道的防坑提醒
> • 只要没关机，挂机发呆也会一直扣算力，而且扣费显示有延迟（作者刚停机显示扣 0.03，50 分钟后结算变成 0.13）。跑完一定让它确认 `colab sessions` 显示 `No active sessions`。
> • 高峰期 Pro 不一定每次都抢得到 A100，有时只分到 16G 显存，手里留一套 T4/L4 能跑的配置最稳。
>
> 看来我账号里躺着的 598 个算力单元有的折腾了，准备今晚就让 Antigravity 装上 `google-colab-cli` 试试跑视频。。
>
> 你们订了 Google 会员的，赶紧去查查自己攒了多少免费显卡算力吧！🤔
> https://colab.research.google.com/
>
> 推文链接：https://x.com/leaf_sanren/status/2124841142252659154

> [!quote]- 贝吉塔Again™ · 2026-11-18
> Google 刚甩出神级更新 🚨 Google Colab 正式支持 Remote MCP 了！
>
> 这意味着什么？云端 Agent 现在可以直接远程调用 Colab 的 GPU 算力！ 🤯
>
> • 彻底解放本地设备：电脑合盖睡觉，后台 Cloud Agent 照样自动连上 Colab 跑模型微调（Training）和推理（Inference），真正的 7×24 全自动炼丹！
>
> • 订阅党史诗级加强：前面刚讲过开 Google AI Pro / Ultra 会白送大额 Colab 计算单元（Ultra 20x 每月直发 2,500 CU），现在配合 Remote MCP 直接把闲置算力喂给 Agent 干活，联动性价比拉满了！
>
> 手头有 Pro / Ultra 算力额度没用完的兄弟，赶紧接进工作流跑起来👇
> #GoogleColab #MCP #AIAgent #GoogleUltra #炼丹
>
> 推文链接：https://x.com/0xjackkk/status/2123023648013635855

> [!quote]- Colaboratory（被引用推文）
> Connect your AI agents directly to Google Colab runtimes! ⚡️  With the new Colab API and MCP endpoint, provisioning runtimes and executing Python headlessly is just a config away.  Learn more:  https://medium.com/google-colab/the-google-colab-api-and-mcp-endpoint-for-developers-and-agents-65cfef497056  #GoogleColab   #MCP   #Python   #AI
>
> 推文链接：https://x.com/GoogleColab/status/2122676129009975544

> [!quote]- 陈大黄 · 2026-12-16
> Vocal，太有实力了。
> 从上个版本的Gemini APP额度利用到这个版本的Colab GPU资源，Google 的Ultra会员真正做到了颗粒归仓，应收尽收！
>
> 推文链接：https://x.com/realchendahuang/status/2133160615141359947

> [!quote]- 何境舟（被引用推文）
> GeminiDock 重大版本更新！现在又可以多薅一个 Colab GPU 了，让我们继续把订阅用满！  很多买了谷歌订阅（尤其是 Google AI Ultra）的朋友可能都没注意，账号里其实默认送了 Colab Pro+ 的大把算力，H100、A100、G4、L4、T4 还有 TPU…
>
> 推文链接：https://x.com/hejingzhouai/status/2133142587418792425

> [!quote]- Janderson - elyra.sh · 2026-11-19
> Você é assinante do Google AI (Plus, Pro ou Ultra) e não tá usando VPS com ~12GB de RAM e ~8 vCPU de graça? Tá deixando dinheiro na mesa.
>
> Nesse post vou explicar como usar o Google Colab com os créditose ter uma VM poderosa de graça por horas. https://x.com/i/article/2123527000061313024
>
> 推文链接：https://x.com/jandisufg/status/2123530059310850353

## 我的笔记