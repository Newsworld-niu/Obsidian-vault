---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
order: 8
chapter: "Chapter 8.1"
topics:
  - "[[C++]]"
  - "[[References & Pointers]]"
status: learning
created: 2026-04-07
updated: 2026-04-07
last_reviewed:
---

# 1。inline function
1.inline function 和 typical function的区别
	内联函数速度更快，但与普通函数相比更消耗内存（思考原因）
	![[截屏2026-03-31 13.52.28.png]]

2.inline function 不能递归，且最好不要太长

3.注意inline function的写法
```
inline double square(double x) { return x * x;}
```
先写inline，最后跟上函数整体

4.inline function 可以传递表达式
```
b = square(4.5 + 7.5);
```


# 2.Reference Variable
5.reference variable 
	使用引用变量作为参数传递给函数时，会直接修改变量，而不是副本

6.引用变量声明
```
int rats;
int & rodents = rats;    // makes rodents an alias for rats
```
	int & means reference-to-int

7.the typical use for areference,which is as a function parameter,particularly for structure and object arguments.

8.引用变量不能先声明，再赋值（指针可以）（行为类似于const pointer）
```
int & rodents = rats;
```
is, in essence,a disguised notation for something like this
```
int * const pr = &rats;
```
可以在后面对引用变量再赋值，不过会同时更改引用变量和变量
[[C++ Primer Plus - 数组与基础知识点#^4d3fa5|知识]] 类似于 * const pr 可以改变值，却不能改变指向的地方

![[截屏2026-03-31 14.45.56.png]]

> [!danger]
> double z = refcube(x + 3.0)      ❌
> x + 3.0 = 5.0；// 无意义的
> 可以认为x是 reference-to-double , 而3.0是double，两者类型不同

9.函数可以使用引用变量但不赋值的原因是函数调用时会对引用变量赋值

# 3.Temporary Variables
1.When is a temporary variable created?
	the reference parameter is const
			
			1.When the actual argument is the correct type but isn’t an lvalue
			(lvalue: a data object that can be referenced by address) ^603ebb

			2.When the actual argument is of the wrong type,but it’s of a type that can be converted to the correct type

![[截屏2026-03-31 15.29.56.png]]

2.创建的临时变量只会存在于函数调用期间，但函数调用结束，临时变量也会被删除
![[截屏2026-03-31 15.36.55.png]]

3.In essence,a C++function with a *const* reference formal argument and a nonmatching actual argument mimics the traditional passing by value behavior,guaranteeing that the original data is unaltered and using a temporary variable to hold the value.
![[截屏2026-03-31 15.48.44.png]] ^187dda

4.什么时候使用const
Using const protects you against programming errors that inadvertently alter data.
Using const allows a function to process both const and non-const actual argu-ments,whereas a function that omits const in the prototype only can accept non-const data.
Using a const reference allows the function to generate and use a temporary variable appropriately.

5.右值引用
![[截屏2026-03-31 15.57.41.png]]

6.函数返回值是 reference的情形
```
free_throws & accumulate(free_throws & target, const free_throws & source)
return target;
accumulate(team, two)  (target is the original team)

free_throws accumulate(free_throws & target, const free_throws & source)
return target; (without & , return a copy of target)
```
[[C++ Primer Plus - Ch08.1 内联函数与引用#^603ebb]]

7.Why return a Reference
	传统的返回值（与函数参数的传递类似），会被复制到一个临时的location，然后calling program调用这个值
	而 reference 直接调用，更efficient

8.别把reference 指向临时变量（指针同理）
![[截屏2026-04-02 16.48.10.png]]
❌
	1.指向参数
	2.use *new*
```
const free_throws & clone(free_throws & ft)
{
	free_throws *pt;
	*pt = ft;         // copy info
	return *pt;       // return reference to copyreturn reference to copy
}
```
**delete memory**

9.Regular(non reference) return types are rvalues
	reference is lvalue
不想返回值被修改：const free_throws & accumulate(···)
关键：不能将const 量传给非const

![[Pasted image 20260402174647.png|569]]

not allowed，因为accumulate返回的是const free_throws

![[Pasted image 20260402174942.png]]
ok(返回值是const，不意味着本身是const？)

10.临时变量不能作为reference
```
result = version3(input, "@@@")
```
(The program attempts to refer to amemory that is no longer in use)
![[Pasted image 20260404142328.png]]
值得注意的是，s2可以接受char * 类型的值，像" *** "
原因：
1.One is that the string class defines a char * -to-string conversion
2.A property of  const reference formal parameters
	如果实参的种类与引用参数的种类不匹配但能被转换为引用参数的种类，那么程序就会创建一个有正确种类的临时变量，并将转换后的值赋给它，并传递一个引用这个临时变量的引用参数

11.为什么要使用引用参数
	1.允许你在调用函数时修改数据对象
	2.通过传递引用的方式加快程序运行而不是传递整个函数对象
	（这也是为什么要使用指针变量的原因）

12.什么时候用引用？用指针？用值？
![[Pasted image 20260404152210.png]]


# 默认参数
1.跟python一样，默认参数必须在后面
```
int harpo(int n, int m = 4, int j = 5);     // VALID
int chico(int n, int m = 6, int j);         // INVALID
```
原因：
	实参是按照顺序从左到右赋值给函数的形参的

2.默认参数只在函数头上，函数定义和没有默认参数一致

3.默认参数也可以是数组

# Function Overloading

1.reference to a type 和 type itself 被视为同一种类

2.const 和 non-const 之间
![[Pasted image 20260404200721.png]]
可以将非 常值 的量赋给一个常值的变量，反过来却不可以

3.是函数签名而不是函数种类导致函数重载
```
long gronk(int n, float m);      // same signatures
double gronk(int n, float m);    // hence not allowed
```

4.Overloading Reference Parameters
![[Pasted image 20260404201324.png]]
[[C++ Primer Plus - Ch08.1 内联函数与引用#^187dda]]

当你让一个函数重载这三种类型时
![[Pasted image 20260404201607.png]]

5.参数类型顺序不同也可以构成函数重载(本质是参数类型不同)
```
void foo(double m, int n);    // ok
void foo(int m, double n);    // ok

但是如果参数类型之间可以隐形转换，可能会报错
foo(5 ,6)       ❌
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
