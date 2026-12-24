---
categories:
  - "[[Clippings]]"
areas:
  - "[[CS]]"
author:
  - Andrew Chen
  - Ethan Kay
topics:
  - "[[Computer Systems]]"
url: "https://openai.com/index/how-we-built-intelligent-ui/"
tweets:
  - "https://x.com/xiaohu/status/2135025914178420970"
published: 2026-12-18
status: done
created: 2026-12-25
updated: 2026-12-25
---

# ChatGPT 的界面方案：《How we built Intelligent UI in ChatGPT》总结

> [!tldr] 📌 核心结论
> **OpenAI 让 ChatGPT 动态生成交互界面的做法，不是在常规回答里直接吐整段 HTML，而是发明了一套类 MDX 格式（Markdown + 自研原语 JSX + 局部 JavaScript）。** 配合服务端流式编译器、客户端沙盒运行时和移动端原生渲染器，同时保住了聊天速度、平台原生手感和自由排版能力，HTML 只保留作复杂场景的兜底逃生口。

> [!info] 本篇定位
> - 原文：Andrew Chen & Ethan Kay（OpenAI），[How we built Intelligent UI in ChatGPT](https://openai.com/index/how-we-built-intelligent-ui/)（2026-12-18；原推文链接了小互的中文解读）。
> - 用途：理解生成式 UI 的主流工程折中方案，以后自己做带可视化交互的 AI 工具时，用来决定该输出 Markdown、JSX 组件还是整页 HTML。

## 一、为什么纯 Markdown、HTML 和预制卡片都不够

| 方案 | 优点 | 卡点 |
| :--- | :--- | :--- |
| **Markdown** | 省 token、易流式渲染、预训练熟悉 | 只能写字、列表和静态表，做不了交互和图示 |
| **内联 HTML** | 表达自由、浏览器直接画 | 生成慢、样式布局极耗 token；手机端靠 WebView，开多了易崩溃且与原生聊天割裂 |
| **预制回答卡片** | 极省 token、原生好看 | 需求稍变就失效（单城天气卡拼不成双城对比），无法替每天数十亿条消息穷举 |
| **Intelligent UI** | 兼顾表达力、速度、流式可用与移动端原生体验 | 需要专门的编译器、沙盒运行时与各端原生渲染器 |

## 二、新格式为什么选 Markdown + JSX + JS

OpenAI 没有另造私有 DSL，而是直接组合模型在预训练里最熟的三种语法：

```jsx
## Bake sale
const [n, setN] = useState(10)

${n * 2} raised
<button onClick={() => setN(n + 1)}>Sell a cookie</button>
```

四个设计取舍最值得借鉴：

1. **语法熟悉，训练精力全花在判断力上**：模型本来就懂 Markdown、React/JSX 状态和回调，后训练不必教新语法，重点教「什么时候该画图、怎么排版更好懂」。
2. **低层原语 + 强默认样式**：不用 HTML 的 `div`/`span`，改用自带 ChatGPT 统一设计规范的原语组件（如 `box`、`text`、`checkbox`）。不传样式参数也好看，模型单次流式生成时决策更少、省下的 token 全花在内容和交互上。
3. **未写完就能交互**：用特殊分隔符把控件对应的最小 JS 写在控件前面，加上自动闭合标签，用户不必等整条回答结束才能拖动滑块或点按钮。
4. **保留 HTML 当逃生口**：遇到 3D 库、Web Audio API 等超出原语能力的需求时，仍允许内联 HTML，并注入 ChatGPT 公共样式保持视觉统一。

## 三、三层渲染架构、安全与性能压测

```text
模型流式输出（Markdown + JS + JSX）
  ↓
服务端编译器：边收 token 边编成 JS 程序，自动补闭合标签，并提前异步触发搜图等后端任务
  ↓
客户端沙盒运行时：隔离执行模型代码，自定义 reconciler 保持组件身份（流式继续输出时不重置用户刚拖过的滑块）
  ↓
各端原生渲染器：手机端直接映射为系统原生视图、手势与动画，不走 WebView
```

- **安全加固**：模型代码在隔离沙盒里跑，只能通过受限 API 推 UI 更新，不能碰主页面权限；OpenAI 用自家 Daybreak 模型做了大规模自动化红队攻击（尝试把合成数据外传到蜜罐接口），反复修补到最强模型也攻不破。
- **性能压测**：把编译器和运行时塞进每条请求的关键路径后，早期压测让服务端 CPU 翻倍不止；团队让 Codex 并行剖析各环节性能，几天内合入数十处优化，上线时把额外 CPU 开销压到个位数百分比。

## 四、对现阶段的启发

- 自己做个人 AI 工具或课程可视化时，没有必要自研跨端编译器和原生渲染器，但核心思路直接通用：**给模型一套自带默认样式的有限组件原语，远比让它每次手写全套 HTML/CSS 更稳、更快、更省 token**；只有独立小游戏、仿真或一次性演示才直接生成整页 HTML。

## 原推文哪里不准

- 原推文写「不让模型写 HTML，改用 Markdown + JSX」略微绝对；OpenAI 原文保留了内联 HTML 作为逃生口，用于 3D 交互、Web Audio API 等超出组件原语能力的少数场景。
