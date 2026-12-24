---
categories:
  - "[[Likes]]"
like_group: 工具与资源
summary: "Oxc 全栈 Rust 前端工具链：Oxlint、Oxfmt、Rolldown 与 Vite 8。"
author:
  - 陈大黄
topics: []
tweets:
  - "https://x.com/realchendahuang/status/2124449485850050756"
posted: 2026-11-22
created: 2026-12-25
updated: 2026-12-25
---

# 前端新工具链 Oxc

新开 TypeScript / React 前端工程（尤其是搭配编程助手频繁自检和改代码）时，可以用尤雨溪主导的 VoidZero / **[Oxc](https://oxc.rs/)** Rust 工具链替代沿用多年的 Babel + ESLint + Prettier + Rollup/Webpack 组合。核心收益是**全链路共享一套 Rust AST 减少重复解析**，让本地与 AI 的 lint、格式化、打包反馈几乎秒回（截至 2026-12-25 核对官网）。

**只想先挑两件装上试手**：先用 **Oxlint + Oxfmt** 替掉 ESLint 和 Prettier（或者新项目直接用打包好整套工具的 **Vite 8 / Vite+**）。

## 新旧前端工具链对照

| 环节 | Oxc / VoidZero 新工具 | 替代的老工具 | 主要变化与成熟度（截至 2026-12-25） |
| :--- | :--- | :--- | :--- |
| 静态检查 | **Oxlint** | ESLint | 官方基准比 ESLint 快 50–100 倍，支持类型感知检查；JS 插件兼容目前标为 **Alpha** |
| 代码格式化 | **Oxfmt**（Beta） | Prettier | 官方首页基准比 Prettier 快约 30 倍，兼容 Prettier 规范，内置 import 与 Tailwind CSS 类名排序；目前标为 **Beta** |
| 语法转换与声明 | **oxc-transform** | Babel + `tsc` 生成 `.d.ts` | 支持 Isolated Declarations，无需跑完整 `tsc` 即可输出 `.d.ts` |
| 语法解析 / 模块解析 / 压缩 | **oxc-parser** / **oxc-resolver** / **oxc-minify**（Alpha） | `@babel/parser` / `enhanced-resolve` / Terser | 全套 Rust 实现，供上层工具共用；官网基准 `oxc-resolver` 比 `enhanced-resolve` 快约 28 倍，`oxc-minify` 目前标为 **Alpha** |
| 打包与开发构建 | **Rolldown + Vite 8（Vite+）** | Rollup / Webpack / 双引擎旧 Vite | Vite 8 底层统一切为 Rolldown + Oxc，降内存并提速 CI；官网另已推出 Rust 类型检查器 `tsrs` |

开新项目时直接把这套清单发给编程助手，让它按 `Vite 8 + Oxlint + Oxfmt` 初始化即可；注意其中 `Oxfmt` 仍处 Beta、`oxc-minify` 与 Oxlint 的 JS 插件兼容仍处 Alpha，生产项目或强依赖小众 ESLint/Prettier 插件的老项目换用前先小范围试跑。

## 原推文

> [!quote]- 陈大黄 · 2026-11-22
> 现在开新的前端工程，完全可以试试尤雨溪主导的 Oxc 工具链：
>
> oxc-parser + oxc-resolver + oxc-transform（含 Isolated Declarations）+ oxc-minify + Oxlint + Oxfmt + Rolldown + Vite 8（Vite+）
>
> 这一套技术栈，你直接复制发给 AI，让它按这个清单帮你搭环境和迁移就行。
>
> 过去我们用了十几年的老工具链：
>
> babel/parser + enhanced-resolve + Babel + tsc 生成 .d.ts + Terser + ESLint + Prettier + Rollup/Webpack + 双引擎 Vite）
>
> 在今天的大项目和 AI 编程节奏下，性能已经明显跟不上了，换完了以后有下面这些好处：
>
> ① 检查和格式化快几十倍：Oxlint 替代 ESLint 快 50~100 倍（支持类型感知检查），Oxfmt 替代 Prettier 冷启动快约 30 倍，还自带 import、Tailwind 类名和 package.json 排序。
>
> ② 底层解析和类型声明大幅提速：oxc-resolver 替代 enhanced-resolve 快约 28 倍，oxc-transform 不需要跑完整 tsc 就能直接吐出 .d.ts 类型声明文件。
>
> ③ 全链路构建快 3~16 倍：Vite 8 底层切换为 Rolldown + Oxc，所有环节共用同一套 Rust 内存池和 AST，同一份代码不用再被反复解析五六遍，内存占用和 CI 耗时同步降下来，AI 写完代码自检、格式化、打包的反馈循环也几乎不用等。
>
> 参考资料：https://oxc.rs/
>
> 推文链接：https://x.com/realchendahuang/status/2124449485850050756

## 我的笔记