---
categories:
  - "[[Repos]]"
repo_groups:
  - "编程自学与课程"
repo_type: course
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
topics:
  - "[[C++]]"
  - "[[OOP]]"
keywords:
  - "C++"
  - "C++ Primer Plus"
  - "学习代码"
  - "例题"
  - "课后习题"
  - "单独编译"
  - "运算符重载"
  - "动态内存"
aliases:
  - "C-primer-plus"
summary: "自建的《C++ Primer Plus》第 2–12 章书本例题、复习题与课后编程练习存档。"
repo: "Newsworld-niu/C-primer-plus"
repo_id: "R_kgDORfMN_A"
url: "https://github.com/Newsworld-niu/C-primer-plus"
language: "C++"
stars: 4
license:
last_push: 2026-05-25
archived: false
starred: 2026-03-05
is_starred: true
status:
trial: "unrecorded"
created: 2026-12-23
updated: 2026-12-23
---

# Newsworld-niu/C-primer-plus

## 用途与边界

这是你自己保存的《C++ Primer Plus》第 2–12 章学习代码库。仓库没有 README，以下说明全部依据目录结构和源文件整理。仓库名写作 `C-primer-plus`，顶层目录实际叫 `C++ Primer Plus/`，里面全部是 C++ 代码。

它适合作为复习存档，回查第 8–12 章的引用模板、单独编译、类与动态内存代码；不构成完整教程，也尚未覆盖算法和量化开发更常用的第 13 章以后内容（继承、泛型与 STL 标准模板库）。第 2–7 章基础语法例题不必通读，查具体 `cin` 或字符串写法时再搜即可。

## 先修知识

对照原书和章节笔记阅读；重新编译只需本机装有 `g++` 或 `clang++`。仓库不含构建脚本，单文件直接编译，多文件例题手动传入同组源文件。

## 章节

源码按章放在 `C++ Primer Plus/Chapter 2` 到 `Chapter 12`，共 11 章，书本第 1 章与第 13–18 章未收录。各章包含随书例题、复习题文本和编程练习，但子目录命名并不统一：第 2–3 章把练习合在单个 `exercise.cpp`，第 4 章放在带空格的 `exercise 4/`，第 5–10 章用 `exercise/`，第 11 章改为 `ex/`（3 题），第 12 章拆成 `formal/`（12.1–12.12 例题）和 `ex/`（复习题与 `ex/exercise/` 下的 3 题）。

对照现有 C++ 笔记，覆盖范围并不完全一致：第 8–12 章同时有代码和完整笔记；第 2–4 章有代码，但笔记以截图为主；第 5–7 章有全套代码和习题，没有独立章节笔记，仅零散收在汇总笔记里；反过来，第 1 章只在 [[C++ Primer Plus 英文词汇表]] 里有词条，没有代码，且代码和笔记都停在第 12 章。

## 学习路线

继续用 C++ 服务算法或量化工程时，先修掉第 12 章练习里的内存错误、补好 `.gitignore`，然后直接往第 13–16 章（重点看 STL 容器和现代 C++）推进，不必回补前面章节的旧题。

翻查或复用仓库时有三处要注意：

- 编译第 9 章以后代码只传同一题的源文件，并先补 `.gitignore`：同章混放多个含 `main` 的程序，整章编译会入口冲突；仓库也把 `a.out`、macOS `output/` 可执行文件、`.dSYM` 和 `.DS_Store` 提交进了历史，再继续写之前应先忽略清理。
- 运行 `Chapter 9/9.2file1.cpp` 前先修两处笔误：第 10 行循环条件错写成 `std::cin >> rplace.x >120 > rplace.y`，应改为 `std::cin >> rplace.x >> rplace.y`；第 16 行 `"Bye!/n"` 斜杠写反不会换行，应改为 `"Bye!\n"`。
- 复习第 12 章练习时修掉两处内存与指针缺陷：`Chapter 12/ex/exercise/ex1.2.cpp` 的 `Cow` 类里，`~Cow()` 错用 `delete hobby;` 应改 `delete [] hobby;`，`operator=` 缺自赋值检查和释放旧内存，默认构造设 `hobby = nullptr` 却在拷贝、赋值和打印时直接读取（应改分配空串或判空）；同目录 `ex3.3.cpp` 第 26 行 `std::cout << top;` 打印的是指针地址，应改为 `std::cout << *top;`。

## 相关课程

直接配套 [[C++ Primer Plus]]；多文件编译、`.gitignore` 与 `gdb`/内存消毒器衔接 [[MIT Missing Semester]]，底层内存模型衔接 [[CSAPP]]。

## 第一次用

复制一份 `Chapter 9/9.2file1.cpp` 修好第 10 行输入循环和第 16 行换行符，与 `9.3file2.cpp` 一起编译运行；输入 `3 4`，按勾股定理与反正切手算应输出距离 `5`、角度约 `53.13` 度（本文未实际编译验证）。

## 和现有笔记怎么连

- [[C++ Primer Plus - Ch09 单独编译与内存模型]]：「Separate Compilation」讲头文件声明与 `#ifndef` 防重包含，可用 `Chapter 9` 的 `9.1coordin.h`、`9.2file1.cpp`、`9.3file2.cpp` 对照声明、调用与定义如何分文件组织。
- [[C++ Primer Plus - Ch12 类与动态内存分配]]：「Using new in Constructors」记了 `new[]` 配 `delete[]` 与赋值自检，正可对照修正 `Chapter 12/ex/exercise/ex1.2.cpp`。
- [[C++ Primer Plus - 数组与基础知识点]]：第 5–7 章无独立笔记，回看循环、`cin` 与函数指针练习时可查这篇的对应小节。

## 相关项目

- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：搭配，其 2026 L04 的 `gdb`、AddressSanitizer 与 L05 的 `.gitignore` 可直接用于排查本仓库内存错误和规范提交。
- [[cs-self-learning (PKUFlyingPig)|cs-self-learning]]：互补，它在「编程入门」下收有 Stanford CS106L 等现代 C++ 进阶课，适合第 12 章后衔接着学。

## 资料入口

- [GitHub 仓库](https://github.com/Newsworld-niu/C-primer-plus)：第 2–12 章全部代码存档
- [全书章节目录](https://github.com/Newsworld-niu/C-primer-plus/tree/main/C%2B%2B%20Primer%20Plus)：`Chapter 2` 至 `Chapter 12` 源码树
- [第 9 章单独编译目录](https://github.com/Newsworld-niu/C-primer-plus/tree/main/C%2B%2B%20Primer%20Plus/Chapter%209) · [第 12 章练习目录](https://github.com/Newsworld-niu/C-primer-plus/tree/main/C%2B%2B%20Primer%20Plus/Chapter%2012/ex/exercise)：文中提到的重点代码位置

仓库没有 README，在素材里没有看到项目级许可声明，复用代码前需要问作者。GitHub 上没有正式发布，核对提交 `099ae91`。

## 我的笔记
