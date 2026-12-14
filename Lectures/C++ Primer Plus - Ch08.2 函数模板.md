---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
order: 8.2
chapter: "Chapter 8.2"
topics:
  - "[[C++]]"
  - "[[Templates]]"
status: learning
created: 2026-04-07
updated: 2026-04-07
last_reviewed:
---

# Function Templates

1.template 和 typename必不可少
```
template <typename AnyType>    // typename 可以换成 class
void swap(AnyType & a, AnyType & b)
{
	AnyType temp;
	temp = a;
	a = b;
	b = temp;
}
```

2.在函数头和函数定义都要写
	template 
	或者说，应该将这两个视为一个函数整体

3.Overloading Templates
	与函数重载类似

4.Explicit Specialization
![[截屏2026-04-04 21.47.23_副本.png]]
格式：(example)
```
template <>
返回类型 函数名<特化类型>(参数列表) {
    // 函数体
}（特化类型也可以指返回值，不一定和参数同type）
(但同type时可省略特化类型)

struct job;
template <> void Swap<job>(job &j1, job & j2);
```

5.显式实例化和显式特化的区别
显式实例化(explicit instantiation)
```
template void Swap<int>(int, int)
不改变模版定义，只是生成代码
```

显式特化(explicit specialization)
```
template<> void Swap<int>(int &, int &)
提供全新定义
```

6.函数重载，函数模版和函数模版重载        P446
![[Pasted image 20260406205142.png]]

选拔规则（除去不符合规则的）
![[截屏2026-04-06 21.02.52.png]]

这些从实参到形参的转换也是exact match
![[Pasted image 20260406210918.png]]
(Type (argument-list) 是函数名)

const 和 non-const
![[Pasted image 20260406211305.png]]
```
struct blot {int a; char b[10];};
blot ink = {25, "spots"};
···
recycle(ink);

只有 #3 和 #4 ，那么 #3 > #4
只有 #1 和 #2 , 那么 报错
即对非 常值的指针和引用更偏向于非 常值的指针和引用参数
pointers and references to non-const data are preferentially matched to non-const pointer and reference parameters.
```

template 和 non-template
```
non-template > template(包括显式特化)
```

对于template
```
the function that is the more specialized is the better function
(即需要更少的转换次数的优先)

template <class Type> void recycle (Type t); #1
template <class Type> void recycle (Type * t); #2

struct blot;
blot ink;
recycle(&ink);
(both #1 and #2 are ok,but #2 > #1)
for #1 Type -> blot *
for #2 Type -> blot
```

7.强制使用模版函数
```
template<class T> T lesser (T a, T b);
int lesser (int a, int b);
int n = 20, m = -30;
lesser<>(n, m)   使用模版函数而不是其它
```

8.模版函数的一些变化
![[Pasted image 20260406221853.png]]
xpy的类型是无法确定的，所以没法赋值
但在C++11里面，给出了解决办法
```
int x;
decltype(x) y;   // make y the same type as x

decltype(x + y) xpy;   // make xpy the same type  as x + y
xpy = x + y;

或者
decltype(x + y) xpy = x + y;
```

如下是decltype的一些运行逻辑
![[Pasted image 20260406222448.png]]
![[Pasted image 20260406222546.png]]
![[Pasted image 20260406222752.png]]
![[Pasted image 20260406222854.png]]

上面的问题引发了一个新的问题，函数的返回值如果是(x+y)，他的type是什么
![[Pasted image 20260406223055.png]]

```
double h(int x, float y)
auto h (int x, float y) -> double; # 成功将返回值类型放到参数声明后

template<class T1, class T2>
auto gt(T1 x, T2 y) -> decltype(x + y)
{
   ...
   return x + y
}
```

9.可以对模版函数使用const
```
template <class T>
void foo(const T &a, const T &b)
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
