---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
order: 6
chapter: "6. Efficiency"
topics:
  - "[[Python]]"
  - "[[Efficiency]]"
status: learning
created: 2026-09-17
updated: 2026-09-17
last_reviewed:
---

# 函数对象
```
在 Python 中, 函数也是对象, 可以像普通对象一样添加属性
```

![[Pasted image 20260825125523.png]]

```
count(f) 内部先创建函数对象 counted
然后: counted.call_count = 0
```

![[Pasted image 20260825133311.png]]

```
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

f(n) 调用的是原来的fib 函数
但是 fib(n - 1) 这里的 fib 是一个全局变量名
```

```
执行过程变为
fib(20)
↓
counted(20)
↓
f(20)                  ← 原来的 fib
↓
原 fib 内部调用 fib(19)
↓
但现在 fib 是 counted
↓
counted(19)
↓
f(19)                  ← 原来的 fib
↓
原 fib 内部又调用 fib(18)
↓
counted(18)
...
```

# 无限循环 Linked Lists
```
link = Link(1)
link.rest = link
```

# 小数点
```
f"{x:.2f}"   # 返回字符串
round(x, 2)  # 返回数值
```

# List
```
对一个列表用 list, 是创建一个新列表, 而不是嵌套列表
注意: list 是 浅拷贝
```

# append 和 expend
```
append 把参数整体作为一个元素加到列表末尾
expend 把参数中的元素逐个加到列表末尾 
```

# 拆开参数
```
* 拆开位置参数
val = [1, 2]
func(*val) -> func(1, 2)

** 拆开关键字参数
options = {"color": "red", "linewidth": 2}
ax.plot(x, y, **options)
ax.plot(x, y, color='red', linewidth=2)
```



---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
