---
categories:
  - "[[Problems]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
source: "CS61A 6. Efficiency"
topics:
  - "[[Closures]]"
  - "[[Python]]"
status: review
created: 2026-08-25
updated: 2026-08-25
error_types:
  - 语言语义不清
mastery: 3
last_reviewed:
---

# 局部变量, 赋值/对象, 闭包
```
def f(s):
	...
x = Link(1)
f(x)

调用 f(x) 时, Python 建立了一个新的函数 frame, 然后让参数名 s 指向 x 当前指向的同一个对象
s 是局部变量, 但开始和 x 指向同一个对象

def f(s):
    s.first = 100

x = Link(1)
f(x)

与

def f(s):
    s = Link(100)

结果完全不同
```

```
赋值
a = b
本身不会复制, 也不会创建新的 b 对象
例如
a = [1, 2]
b = a
那就只有一个列表
a is b    True

真正创建对象的是右边的表达式
b = Link(1)

= 只是让左边的名字指向右边产生的对象

```