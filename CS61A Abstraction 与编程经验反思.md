---
categories:
  - "[[Concepts]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
topics:
  - "[[Abstraction]]"
  - "[[Python]]"
status: learning
created: 2026-08-30
updated: 2026-08-30
---

# Abstraction
```
不要从测试并凑代码
而要从规则推导代码, 所有符合要求的输入都应该得到正确的输出
这需要一定的抽象能力, 或者说,
在写代码时, 发现多个代码有共同的需求, 是否应该把这个需求整合到一起?
一个函数是否应该实现所有类似的功能?

Lab 10

可以先用自然语言写出算法 (记得关注边界条件)
抓住数据结构的不变量(利用统一的数据结构和辅助函数)
写的代码是一个独立的语言规则, 还是我没有利用的已有的抽象
```

# Frame
![[Pasted image 20260828162810.png]]

# 解题方法
```
1. 理解题目意思
2. 期望实现什么样的结果, 或者说我希望得到什么
3. 思考解决办法
   (一个方法失败: 找出问题所在
			    move on) 
	(解决方法通常不止一个)

辅助
1. Walk through an example
2. draw it out
3. check your code
4. go through and trace

一定要养成检查代码和 trace 的习惯   
```

# 经验之谈
```
事实证明
明确函数
返回值的类型
参数的类型
每个类型的 representation
是很重要的
```

# 词法作用域 和 动态作用域
```
lexical-scoping 函数去定义他的地方找变量
dynamic-scoping 函数去调用他的地方找变量
```