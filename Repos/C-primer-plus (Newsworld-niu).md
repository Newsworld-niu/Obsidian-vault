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

这是你自己存的《C++ Primer Plus》第 2–12 章练习代码库，没有 README，以下内容按目录和源文件整理。仓库名写作 `C-primer-plus`，顶层目录实为 `C++ Primer Plus/`，里面全部是 C++。

适合复查第 8–12 章的模板、单独编译、类与动态内存代码；不构成完整教程，也未收第 13 章以后的继承与标准库代码。第 2–7 章基础代码不必通读，查具体写法时再搜。

## 先修知识

配原书和章节笔记看，重编译只需本机装 `g++` 或 `clang++`。仓库无构建脚本，第 9 章起同目录混放多个含 `main` 的程序，只编译同一题的源文件。

## 章节

源码按章放在 `Chapter 2` 到 `Chapter 12`（无第 1 章及第 13–18 章），含随书例题、复习题与练习，练习子目录在不同章节间陆续用过单文件 `exercise.cpp`、`exercise 4/`、`exercise/`、`ex/` 以及第 12 章的 `formal/` + `ex/exercise/`。仓库未配 `.gitignore`，`a.out`、`output/` 可执行文件、`.dSYM` 和 `.DS_Store` 已提交进历史，继续写之前应先清理忽略。

与笔记库对照：第 8–12 章既有代码也有章节笔记；第 2–4 章有代码，笔记以截图为主；第 5–7 章有代码无独立笔记，仅零散收在汇总笔记里；第 1 章只在 [[C++ Primer Plus 英文词汇表]] 有词条、无代码。

## 学习路线

先按下面清单修掉已确认的错误，再按原书目录继续往继承、STL 容器与现代 C++ 章节推进。注意 `Chapter 12/formal/12.1–12.3` 的 `StringBad` 是书里故意写坏的反面例子，运行会因重复释放崩溃，别当成自己的错去查。以下七项改法在 Linux 的 g++ 14.2 上编译验证过（未在 macOS 的 clang 上试过）：

- `Chapter 9/9.2file1.cpp`：L10 `>120 >` 导致编译不过，改 `std::cin >> rplace.x >> rplace.y`；L16 `"Bye!/n"` 改 `"Bye!\n"`。
- `Chapter 9/exercise/ex2.cpp`：L14 `input == " "` 令空行退不出、Ctrl-D 死循环，改 `while (std::cin && !input.empty())`。
- `Chapter 11` 的 `11.2mytime0.cpp`（L25）、`11.5mytime1.cpp`（L25）、`11.8mytime2.cpp`（L25）、`11.11mytime3.cpp`（L24）：`AddHr` 错写成覆盖赋值 `hours = h;`，只把这四处改为 `hours += h;`（构造和 `Reset` 保持不变）。
- `Chapter 11/ex/ex2.2.cpp`：L37–38、62–63 极坐标未将角度换弧度（连带影响 `ex1.cpp`、`ex3.cpp`），四处改成 `n2 / Rad_to_deg`。
- `Chapter 12/ex/exercise/ex1.2.cpp`：开头补 `#include <cstring>`（否则 `g++` 编译失败）；L13 `strcpy(name, nm)` 在名字达到 20 个字符就会越界，改 `strncpy(name, nm, 19); name[19] = '\0';`；L29 改 `delete [] hobby;`；`operator=` 补自赋值检查并先 `delete [] hobby;`；默认构造把 `hobby` 改分配空串（`new char[1]{'\0'}`）或在拷贝、赋值、打印前判空。
- `Chapter 12/ex/exercise/ex2.2.cpp`：L28 默认构造写 `len = 4; str = new char[1];`，`stringlow()` 等按 `len` 循环会堆越界，改 `len = 0;`。
- `Chapter 12/ex/exercise/ex3.3.cpp`：L26 `std::cout << top;` 打印的是地址，改 `std::cout << *top;`。

另三处顺手可补：`Chapter 12/formal/12.5string1.cpp` 第 28 行同样写了 `len = 4`，很可能是照抄书上清单（未能核对原书），那里不会越界，只会让空串的 `length()` 返回 4，可一并改 `len = 0;`；`Chapter 9/exercise/ex4.2.cpp` 第 51 行 `max = 0` 在全负数时错报为 0，把第 61 行条件改成 `if (i == 0 || s.sales[i] > max)`；`Chapter 11/ex/ex3.cpp` 第 19–20 行读入 `trials` 后未写循环，该题尚未完成。

## 相关课程

直接配套 [[C++ Primer Plus]]；多文件编译、`.gitignore` 与 `gdb`/AddressSanitizer 衔接 [[MIT Missing Semester]]，底层内存模型衔接 [[CSAPP]]。

## 第一次用

在 `Chapter 9/` 目录内复制一份 `9.2file1.cpp`（留在同目录才能找到 `9.1coordin.h`），修好第 10 行和第 16 行后与 `9.3file2.cpp` 一起编译运行；输入 `3 4` 会输出距离 `5`、角度 `53.1301` 度。

## 和现有笔记怎么连

- [[C++ Primer Plus - Ch09 单独编译与内存模型]]：「Separate Compilation」讲头文件声明与 `#ifndef` 防重包含，可用 `9.1coordin.h`、`9.2file1.cpp`、`9.3file2.cpp` 对照。
- [[C++ Primer Plus - Ch12 类与动态内存分配]]：「Using new in Constructors」记了 `new[]` 配 `delete[]` 与赋值自检，正可对照修正 `ex1.2.cpp`。
- [[C++ Primer Plus - 数组与基础知识点]]：第 5–7 章无独立笔记，回看循环、`cin` 与函数指针代码可查这篇对应小节。

## 相关项目

- [[missing-semester-cn.github.io (missing-semester-cn)|missing-semester-cn.github.io]]：搭配，其 2026 L04 的 `gdb`、AddressSanitizer 与 L05 的 `.gitignore` 可用于查内存错和规范提交。
- [[cs-self-learning (PKUFlyingPig)|cs-self-learning]]：互补，它在「编程入门」下收有 Stanford CS106L 等 C++ 课，适合后续衔接。
- [[gitignore (github)|gitignore]]：搭配，可取 C++ 和 macOS 模板，`.dSYM` 等自己补；已提交的产物须另行移出跟踪。

## 资料入口

- [GitHub 仓库](https://github.com/Newsworld-niu/C-primer-plus)：第 2–12 章全部代码存档
- [全书章节目录](https://github.com/Newsworld-niu/C-primer-plus/tree/main/C%2B%2B%20Primer%20Plus)：`Chapter 2` 至 `Chapter 12` 源码树
- [第 9 章目录](https://github.com/Newsworld-niu/C-primer-plus/tree/main/C%2B%2B%20Primer%20Plus/Chapter%209) · [第 11 章练习](https://github.com/Newsworld-niu/C-primer-plus/tree/main/C%2B%2B%20Primer%20Plus/Chapter%2011/ex) · [第 12 章练习](https://github.com/Newsworld-niu/C-primer-plus/tree/main/C%2B%2B%20Primer%20Plus/Chapter%2012/ex/exercise)：文中列出的重点位置

仓库没有 README，也没有许可证，想公开给别人用再补。GitHub 上没有正式发布，核对提交 `099ae91`。

## 我的笔记
