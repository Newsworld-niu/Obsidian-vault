---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
order: 5
chapter: "5. Inheritance"
topics:
  - "[[Python]]"
  - "[[OOP]]"
status: learning
created: 2026-08-26
updated: 2026-08-26
last_reviewed:
---

# Inheritance(属性)
```
1.定义在类中, 属于类属性
class Account:
	transactions = []

多个实例默认访问同一列表
a = Account()
b = Account()

a.transaction.append("付款")         (列表是可变对象, a 修改, 会影响b)
print(b.transaction)  # ['付款']

但如果重新赋值
a.transaction = ["退款"]

print(a.transaction)  # ['退款']
print(b.transaction)  # []

给 a 创建了一个同名实例属性, 不会影响类属性
(Python 对 读取属性 和 给属性赋值 的处理规则不同)
(读取逐步往上找, 赋值时默认写入实例)

🏆: append 先读取, 再修改列表本身
```

# Str and Repr
```
str    -> people
repr   -> python

calling str    -> print the expression

s = 'Hello World'
str(s) ->  Hello World
repr(s) -> "'Hello World'"
```

```
repr(x)    近似于    type(x).__repr__(x)   而不是 x.__repr__()
直接调用类方法不会绑定self
平时的实例调用会将实例自动绑定到self
```

# F-string
```
f'{}'
'{0}'.format(...)
```

# Copy a List(浅拷贝)
```
>>> s = [1,2,3,4]
>>> s[:] 
[1, 2, 3, 4] 
>>> list(s) 
[1, 2, 3, 4] 
>>> (s[:] is not s) and (list(s) is not s) 
True

但是其中的元素仍然引用原来的对象

a = [[1, 2], [3, 4]]
b = a[:]

b[0].append(100)

print(a)
[[1, 2, 100], [3, 4]]

注意: 直接替换元素不会影响 a
b[0] = [9, 9]
则 a 不变
```
![[Pasted image 20260826140725.png]]

创建新的外层列表, 但不会递归复制其中的可变对象

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
