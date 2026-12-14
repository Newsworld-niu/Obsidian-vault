---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
order: 8
chapter: "8. Macros"
topics:
  - "[[Scheme]]"
  - "[[Macros]]"
status: learning
created: 2026-08-30
updated: 2026-08-30
last_reviewed:
---

# Macros
```
接受还没有求值的代码, 生成一段新代码, 再对新代码求值

普通函数:
先计算参数, 再计算函数

宏:
先宏展开, 再计算宏体, 最后求值展开结果
(宏只会自动求值一次)

写宏?
我期望什么?
可以先写没有宏的特例, 我期望的宏展开是什么, 再看对不对, 或者再思考怎么改
```

```
L11Q4
关键:
本身是否是一个完整的表达式
Scheme中的括号并不是一个分组括号, 他表示一次函数调用
,expr       ; 插入并执行 expr 本身
(,expr)     ; 执行 expr，然后把结果再次当作函数调用
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
