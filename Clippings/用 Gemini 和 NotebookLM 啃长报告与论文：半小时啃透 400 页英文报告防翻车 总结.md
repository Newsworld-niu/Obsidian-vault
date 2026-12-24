---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
  - "[[Learning]]"
author:
  - 阿文 · Shiwen
topics:
  - "[[Prompt Engineering]]"
  - "[[Study System]]"
url: "https://x.com/heyshiwen/status/2130120997563171122"
tweets:
  - "https://x.com/heyshiwen/status/2130120997563171122"
published: 2026-12-07
status: done
created: 2026-12-25
updated: 2026-12-25
---

# 用 Gemini 和 NotebookLM 啃长报告与论文：《半小时啃透 400 页英文报告防翻车》总结

> [!tldr] 📌 核心流程
> 用 AI 啃几百页英文 PDF（研报、教材或论文）防编造、防读串图的四步法：**① 陌生主题先用 Gemini Deep Research 改计划限死官方一手源（已有 PDF 直接跳过）；② 只把原版 PDF 放进 NotebookLM / Gemini Notebook 并锁死对话规则；③ 凡要引用或上结论的图表/复杂排版页，切 220-DPI PNG 走「盲测读图」；④ 可用脚本或本地 Agent 接力整理输出。**

> [!info] 本篇定位
> - 原文：阿文 · Shiwen，[Gemini 4 + NotebookLM：半小时啃透 400 页英文报告防翻车（附指令与核图脚本）](https://x.com/heyshiwen/status/2130120997563171122)（X 长文，2026-12-07；文内产品容量上限与对话保存机制已截至 2026-12-25 核对 Google 官方帮助页）。
> - 使用前提：作者全程使用 **Google AI Ultra** 账号测试，未在免费版上重跑；文中「半小时」「4 分 41 秒」的耗时不能直接套到免费版。
> - 相关：[[Google AI 会员有哪些权益]]、[[5 个科研 AI 工具]]。

## 一、改界面也不过时的 3 条铁律

1. **绝不拿 AI 写的简报去喂下一个 AI**：把 Deep Research 导出的简报拖进 NotebookLM 当来源，等于「左手造谣、右手盖章」——只要初稿错一个数，NotebookLM 下轮会打着角标 `[1]` 告诉你原文就是这么写的。左侧来源栏**只放原版 PDF 和一手原文**。
2. **别问「总结一下」，逼它找原件里的反差，以及各家统计方式哪里不同**：泛泛总结只会吐出公关腔废话；追问「两篇论文评测分母哪里不同」「定理假设弱化了哪一条」「普及率和真实收益为何反差」才能挖出真东西。
3. **正文信蓝底跳转，核心图表必须切 PNG 看原图**：PDF 柱状图/折线图的标签与数值常分散在不同图层，抽纯文本必然出现读串行、脚注粘连（原文拿 425 页斯坦福 2026 AI 指数报告实测，100% 官网源初稿仍把 Europe 91% 读成 Greater China 91%、把 `Figure 2.5.1²¹` 粘成 `Fig. 2.5.12`）。**核图时绝不能把初稿错数喂给 AI 问「对不对」**，必须单传原图做盲读。

## 二、改成读英文教材与学术论文怎么用

| 场景 | 怎么套这套流程 |
| :--- | :--- |
| **啃英文数学 / CS 教材**（如实分析、概率论、量化教材） | 已有单本 PDF，**直接跳过 Deep Research**，把原版 PDF 传进 NotebookLM，用自定义指令锁死「只认教材原件、保留英文术语与定理/引理编号、不靠常识补步骤」 |
| **精读单篇或一组学术论文**（如量化因子、机器学习综述） | 从零搜一手论文时，用 Deep Research 改计划限死 `arxiv.org` 与顶会官网；贴 arXiv 链接时把 `/abs/` 改成 **`/pdf/`** 防止只读摘要；多篇论文同库对比时，重点逼它核对**评测指标定义与实验分母**（原文实测 DeepSeek-R1 论文时，NotebookLM 点 `[1]` 跳回 Table 3 主动把问错的 `Pass@1` 纠回 `Resolved`） |

**实操防坑提醒**：
- **纯图片扫描版 PDF**：建议先传一两页试试，读不出来再做本地 OCR 生成可选文字层（作者经验是直接传纯扫描版容易出错）。
- **复杂图表与公式页**：交换图、大矩阵或密集公式页切 220-DPI PNG 让视觉模型盲读核对。
- **保存重要产出**：NotebookLM 聊天记录现在会自动保存，但挖出的关键对比表或推导仍建议顺手点「**保存到笔记**」方便日后查找。
- **Studio 面板取舍**：优先用「思维导图」和「报告」，播客和信息图别直接当严肃依据。

## 三、完整保留的 4 段核心指令与核图脚本

### 1. Gemini Deep Research「修改方案」4 条指令（从零扒一手源时用）

发出研究需求、弹出研究计划卡片后点「修改方案」粘贴（按主题替换第 1 条域名）：

```text
开始研究前请按以下 4 条修改计划：

1. 只优先采用斯坦福 HAI 官网（hai.stanford.edu）原报告与一手机构原始页面，排除二手转载媒体与中文营销号；

2. 严禁把 2024 或 2025 年旧报告数据混进 2026 年结论，所有核心数字必须标明具体统计年份与章节页码；

3. 如果某项数据无法打开一手原始页面核实，必须直接写「原页未核实」，严禁靠记忆补全或编造 URL；

4. 文末单独附一张「待人工核对清单」，列出所有关键数字与对应原始链接，方便我导进 NotebookLM 逐条溯源。
```

### 2. NotebookLM / Gemini Notebook「配置对话 → 自定义」3 条底线

右上角 `⋮` →「配置对话」→「自定义」（最多可填 10,000 字），回答长度选「较长」：

```text
1. 只认左侧勾选的原件，找不到直接回「原文无」，严禁靠常识补全。

2. 关键数字和结论后面，除了自带角标，请写清所在章节、页码或图表号，防止我复制到外部文档后丢出处。

3. 遇到英文评测指标或财务统计口径（如 Resolved vs Pass@1、GMV vs 净营收），保留英文原词和统计分母，再翻成大白话。
```

### 3. 切出原图后的「视觉盲测」提示词（逐张单传，别附初稿数字）

不会写代码时，在浏览器按 `Ctrl+F` 搜图号截图后单张拖进 Gemini 新对话窗即可（清晰度不低于 200 DPI）：

```text
只看这张原图里的 [填入图号，如 Figure 4.3.2]，按柱子从长到短（或从上到下）逐行输出 Markdown 表格：完整英文标签 | 对应年份 | 精确数值 | 图表角落（右下或左上）的完整图号。
看不清的小字直接写「看不清」，不要猜。
```

### 4. 本地自动切图脚本 `pdf_chart_radar.py`（依赖 `pymupdf`）

自动互认 `Fig.`/`Figure` 与 `Tab.`/`Table`、按字号剥离小号数字上标脚注、按严格数字边界匹配避免 `Table 3` 撞上 `Table 32`，并输出 220-DPI PNG：

```python
import os, re, sys, time
import pymupdf

def clean_page_lines(page) -> list[str]:
    """抽取每行文本，并剥离紧跟在图号后的小字号数字上标脚注（如 Figure 2.5.1²¹ -> Figure 2.5.1）。"""
    out = []
    for block in page.get_text("dict").get("blocks", []):
        for line in block.get("lines", []):
            spans = line.get("spans", [])
            parts, prev_size = [], None
            for sp in spans:
                txt, sz = sp.get("text", ""), sp.get("size", 0)
                if prev_size and re.fullmatch(r"\s*\d{1,2}\s*", txt) and sz <= prev_size - 1.5:
                    continue  # 剥离字号小 >=1.5pt 的纯数字上标脚注
                parts.append(txt)
                if txt.strip():
                    prev_size = sz
            joined = "".join(parts).strip()
            if joined:
                out.append(joined)
    return out

def build_pattern(kw: str) -> re.Pattern:
    q = kw.strip()
    m = re.match(r"^(fig(?:ure)?|tab(?:le)?)\.?\s+(.+)$", q, re.IGNORECASE)
    if m:
        prefix = r"Fig(?:ure)?\.?\s+" if m.group(1).lower().startswith("fig") else r"Tab(?:le)?\.?\s+"
        rest = m.group(2)
    else:
        prefix, rest = "", q
    body = r"\s+".join(re.escape(tok) for tok in rest.split())
    if re.search(r"\d$", rest):
        body += r"(?![0-9.])"  # 严格边界：搜 Table 3 不撞 32，搜 Fig. 2.5.1 不撞 2.5.10/12
    return re.compile(prefix + body, re.IGNORECASE)

def rank_pages(doc, kw: str):
    pat = build_pattern(kw)
    rough = re.compile(pat.pattern.replace("(?![0-9.])", ""), re.IGNORECASE)
    hits = []
    for i, page in enumerate(doc):
        if not rough.search(page.get_text("text")):
            continue  # 先走纯文本快筛，仅对候选页做上标剥离
        lines = clean_page_lines(page)
        if not any(pat.search(ln) for ln in lines):
            continue
        is_cap = any(pat.match(ln) or (pat.search(ln) and len(ln) <= 95) for ln in lines)
        score = (120 if is_cap else 0) + min(len(page.get_drawings()), 60)
        hits.append((score, i))
    hits.sort(key=lambda x: (-x[0], x[1]))
    return [i for _, i in hits[:2]]

def main():
    if len(sys.argv) < 3:
        print('用法: python pdf_chart_radar.py <pdf路径> "<图号1>" "<图号2>" ...')
        sys.exit(1)
    pdf_path, targets = sys.argv[1], sys.argv[2:]
    out_dir = os.path.join(os.path.dirname(os.path.abspath(pdf_path)), "chart_crops")
    os.makedirs(out_dir, exist_ok=True)
    t0 = time.perf_counter()
    doc = pymupdf.open(pdf_path)
    print(f"已加载: {os.path.basename(pdf_path)} ({len(doc)} 页)")
    saved = 0
    for kw in targets:
        pages = rank_pages(doc, kw)
        if not pages:
            print(f"[未命中] {kw}")
            continue
        safe = re.sub(r"[^\w.-]+", "_", kw).strip("_")
        for idx in pages:
            out_png = os.path.join(out_dir, f"{safe}_pdfp{idx + 1}.png")
            doc[idx].get_pixmap(dpi=220).save(out_png)
            saved += 1
            print(f"[已切图] {kw} -> PDF 第 {idx + 1} 页 -> {os.path.basename(out_png)}")
    print(f"完成: 共切出 {saved} 张 220-DPI 高清图，耗时 {time.perf_counter() - t0:.2f} 秒")

if __name__ == "__main__":
    main()
```

用法示例（含空格的图号需加双引号）：`python pdf_chart_radar.py report.pdf "Fig. 4.3.2" "Table 3"`。

### 5. 本地 Agent 托管工作流规则（完整保留）

```text
把这套「一手调研防翻车流程」记成我的固定工作流。以后我发你「深拆 + 行业主题或本地 PDF 路径」，按 4 步走：
Step 1（抓一手源）：若给的是主题，先输出「修改方案」4 条白名单指令给我去 Gemini 4 跑出官方 .pdf 直链，下载原件存进 ./sources/；已有单份 PDF 则跳这步。绝不把二手博客或 AI 简报当底稿。
Step 2（抽硬数与高危图）：对照 ./sources/ 原件，不写通用总结，提取 3 组反常识反差数据（附页码/图号）以及涉及柱状图/折线图的高危图号清单。
Step 3（自动切图盲测）：安装 pymupdf 运行 pdf_chart_radar.py 把高危图号切 220-DPI PNG 存进 ./sources/chart_crops/；逐张走视觉能力盲读（绝不参考初稿数字），与初稿比对纠错后写入 ./verified_facts.md。
Step 4（收口交差）：只用 ./verified_facts.md 里的验真数字，问我要出「早会 1 页纸汇报版（1 句总判断 + 3 组核心表 + 原图插位 + 老板最可能追问的 2 个刁钻问题应答）」还是「深度长文/资料包大纲」。
```

## 四、容量上限与适用边界（截至 2026-12-25 核对官方帮助页）

- **全档位统一单来源上限**：每个来源最多 **50 万字**或 **200 MB**（先到为准），超 200 MB 的大部头 PDF 需先按章拆分；加密/禁止复制的 PDF 会导入失败。
- **单本笔记本来源数**（官方现称 Gemini Notebook / NotebookLM）：免费版 50 个｜Google AI Plus 100 个｜Pro 300 个｜Ultra（20 TB 档）500 个｜Ultra（30 TB 档）600 个。免费版即可用「配置对话」和基础 Studio，单为读论文/教材没必要开 Ultra。
- **明确不适合的三类材料**：未公开机密/涉密文件（勿传个人免费版）、需付费或登录的闭源数据库（需自行下原件再上传）、分钟级实时行情或动态数据库。

## 原文已过时之处

- **「网页刷新会清空右侧聊天记录」已过时**：按 Google 官方帮助页（2026-12-25 核对），NotebookLM / Gemini Notebook 的聊天记录会自动保留（Google 于 2025 年 10 月底开始推送，12 月全部上线），除非手动删除，刷新页面不会清空。重要结论仍建议点「保存到笔记」便于集中查找。
