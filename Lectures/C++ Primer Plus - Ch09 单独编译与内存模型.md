---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
order: 9
chapter: "Chapter 9"
topics:
  - "[[C++]]"
  - "[[Memory Model]]"
status: learning
created: 2026-04-14
updated: 2026-04-14
last_reviewed:
---

# Separate Compilation
1.简单分类
![[Pasted image 20260409123627.png]]

在header files：
![[Pasted image 20260409123737.png]]
![[Pasted image 20260409123800.png]]
能在header里面声明结构体是因为它本身并不创造变量
同样的，模版声明也并不是被编译的代码；它们是让编译器创造函数定义的指令
const 和 inline有特殊的linkage属性，允许他们放置在头文件中

2.在导入头文件时，用" "而不是 <>
其中<>使得c++编译器looks at the part of the host system’s file system that holds the standard header files.
“ ”使得c++ looks at the current working directory or at the source code directory (or some such choice,depending on the compiler).
如果没找到，它会looks in the standard location

3.头文件后缀是 .h

4.过程
![[Pasted image 20260409131154.png]]
![[Pasted image 20260409131235.png]]

5.在一个文件中头文件只能包含一次
避免这种错误，可以用
```
#ifndef   (if not defined)
#endif
means "process the statements between the #ifndef and #endif"
only if the name COORDIN_H_ has not been defined previously by the preprocessor #define directive
```

# Storage Duration
1.种类
![[Pasted image 20260409165627.png]]
![[Pasted image 20260409165721.png]]

# Scope and Linkage
1.linkage（链接）包括外部链接和内部链接
外部链接：能够在所有翻译单元内传递
内部链接：在一个翻译单元里通过函数传递

自动变量无链接，因为他们不被传递

2.scope
局部作用域：只在block里被定义
	Recall that a block is a series of statements enclosed in braces.
	e.g. automatic variable have local scope
全局作用域：在被定义后在整个文件里都可行
	全局作用域是命名空间作用域的一种特殊情形

e.g. static variable can have either scope

3.函数可以有类作用域和命名空间作用域，但不能有局部作用域
	原因：函数不能在块里被定义

4.当执行进入块时，变量就已经被分配，但是范围是从声明的时候开始的
![[Pasted image 20260409174448.png]]


# Stack
1.栈
	元素后进先出
	跟踪栈只需要两个指针，一个指向栈的底部（留出的内存使栈开始）
	                    一个指向栈的顶部（下一个空的内存空间）
![[Pasted image 20260409181956.png]]
![[Pasted image 20260409182022.png]]

# Static
1.创建一个外部链接的静态存储期变量，需要在任何block前声明它
   创建一个内部链接的静态存储期变量，需要在任何block前声明它，并使用 static
   创建一个无链接的静态存储期变量， 需要在一个block里声明它，并使用static

2.静态存储期变量从程序开始执行就存在，直到程序停止消失（整个程序！）

3.一个未被初始化的静态变量，他的所有位都会被设置为0，这种变量被称为零初始化的
![[Pasted image 20260409222251.png]]

4.变量存储种类
![[Pasted image 20260409222512.png]]

register： 声明一个变量是automatic的

# Static Initialization
1.分为零初始化(zero-initialization)和常量表达式初始化(const-expression initialization)
这意味着当编译器处理翻译单元时变量就被初始化
动态初始化(Dynamic initialization)意味着变量在之后被初始化

2.所有静态变量都是零初始化的，无论是否初始化被指示
   如果一个变量被一个常量表达式(编译器能从文件内容(包括头文件)单独计算)初始化，它就可以执行常量表达式初始化，不然，就是动态初始化的
![[Pasted image 20260409224925.png]]
首先，x, y, z and pi 是零初始化的，然后编译器再计算；
y，z都是直接被初始化的，但是pi需要调用atan( )，这需要等到这个函数被链接

![[Pasted image 20260409225206.png]]

# odr(one definition rule)
变量的声明只能有一个，但有时外部变量需要在每一个文件中被声明来使用它

1.c++有两种变量声明
一种叫定义声明(defining declaration or definition)，它使得存储被分配给变量
另一种叫引用声明(referencing declaration or declaration)，它不会分配存储，因为它指的是一个已经存在的变量
![[Pasted image 20260409230038.png]]
![[Pasted image 20260409231120.png]]
![[Pasted image 20260409231144.png]]

2.尽管同一个名字的变量可以有多种，但每种的定义也只能有一个(作用域内)

3.scope-resolution
作用域解析( :: ) 当它位于一个变量名的前面时，使用这个变量的全局版本

4.如果一个文件声明了一个external变量，那么别的文件就不能再声明同名external变量了
![[Pasted image 20260411224655.png]]

想要在另一个文件里声明，需要加static
![[Pasted image 20260411224745.png]]

5.如果在block里面用static定义了一个变量，那么即使这个块停止运行了，这个变量也还存在，但是可以在另一个块里定义同名的static变量，因为static局部变量具有块作用域和无链接性。每个块中的static变量都是独立个体，互不干扰

# Specifiers and Qualifiers
1.存储类说明符(storage class specfiers)
```
auto
register
static
extern
thread_local
mutable

在一个声明里，只能使用其中一个
除了thread_local能够和static, extern连用

在C++11里，auto被用来自动推导type

thread_local说明变量的持续时间和包含它的线程的持续时间一样
A thread_local variable is to a thread much as a regular static variable is to the whole program

mutable被用来声明一个特殊的结构体(或类)的成员能够被修改即使这个结构体(或类)变量是const
```

example：
```
struct data
{
	char name[30];
	mutable int accesses;
};
const data veep = {"Claybourne Clodde", 0};
strcpy(veep.name, "Joye Joux");     // not allowed
veep.accesses++;                    // allowed
```


2.类型限定符(cv-qualifiers)
```
const
violatile

violatile意味着在内存位置的值可以被更改即使没有程序代码修改它的内容

```

const的更多信息
```
虽然一个全局变量默认拥有external linkage
但是 const 全局变量默认拥有 internal linkage
也就是说，C++对待global const definition，就好像前面有static说明符

const int fingers = 10;   // same as static const int fingers = 10

因为const变量可以被放在头文件里，如果一个程序的多个文件都导入了头文件，这就违反了ODR

使用extern 前缀
extern const int states = 50;   //definition with external linkage
```

# Functions and Linkage
1.因为C++不允许你在一个函数里定义另一个函数，所以所有函数都有静态存储期

2.在默认情况下，函数具有external linkage
用static前缀可以给予一个函数internal linkage(函数头和函数定义都要加)
```
static int private(double x);

static int private(double x)
{
...
};
```

3.ODR 对非inline函数也适用
然而，每一个文件都应该包含函数头如果这个文件使用了这个函数(可以从其他文件导入)

4.因为inline函数能够在头文件被定义，所以每个导入头文件的文件都有了它的定义
但是C++要求所有特定函数的inline定义必须是相同的

5.C++现在文件里面查找函数定义，再在库里面查找
也就是说，如果你的函数和库里面的函数重名，它会使用你的函数

# Language Linking
![[Pasted image 20260412211537.png]]
不同的链接器给函数的symbolic name不同，想要调用C里面的函数就要指定C

# Storage Schemes and Dynamic Allocation
1.动态内存(dynamic memory)
动态内存被 new 和 delete 控制，而不是作用域和链接规则

与自动内存不同，动态内存不是 LIFO(Last in, First out)
分配和释放的顺序依赖于new 和 delete 被使用的时机和方式

2.一般来说，编译器使用三个独立的块（chunk）
一个是静态变量(static variable) (这个块可能被进一步细分)
一个是自动变量(automatic variable)
一个是动态存储(dynamic storage)

3.尽管存储方案并不适用于动态内存，但他们适用于用来跟踪动态内存的指针(自动或静态的)
被分配的内存可以被保留直到delete删除它
但是指针会消失当程序的执行离开了包含它的块

# Initialization with the new operator
1.为内置标量初始化存储
```
int *pi = new int (6);  // *pi set to 6
double *pd = new double (99.99) // *pd set to 99.99
也可以用{}
```

2.对于数组和结构体
```
struct where {double x; double y; double z};
where * one = new where {2.5, 5.3, 7.2};  // C++ 11
int * ar = new int [4]  {2, 4, 6, 7};     // C++ 11
```

# new: Operators, Functions, and Replacement Functions

1.分配函数( allocation functions )
```
void * operator new(std::size_t);    // used by new
void * operator new[](std::size_t);  // used by new[]

std::size_t is a typedef for some suitable integer type
```
they are part of the global namespace

内存释放函数( deallocation functions )
```
void operator delete(void *);
void operator delete[](void *);
```

```
int * pi = new int;
--> int * pi = new(sizeof(int))

int * pa = new int[40];
--> int * pa = new(40 * sizeof(int))

同时，也可以提供初始化值给new，所以使用new操作符做的不仅仅是调用new()函数

同理
delete pi;
--> delete (pi);

C++称这些函数是可替换的
也就是说，你可以提供替代new 和 delete的函数，并将它们设计成你要的样子
```

# The Placement new Operator
1.通常情况下，new操作符负责在堆中找到一块足够大的内存块来处理你请求的内存量

2.new有一个变体， placement new，允许你指定使用的位置
```
#include <new>
struct chaff
{
	char dross[20];
	int slag;
};
char buffer1[50];
char buffer2[500];
int main()
{
	chaff *p1, *p2;
	int *p3, *p4;
// first, the regular forms of new
	p1 = new chaff;      // place structure in heap
	p3 = new int[20];    // place int array in heap
// now, the two forms of placement new
	p2 = new (buffer1) chaff;    // place structure in buffer1
	p4 = new (buffer2) int[20];  // place int array in buffer2
}

注意⚠️
不能使用delete去删除placement new的内存，因为
delete只能删除被regular new指针，这个指针用来分配heap memory
而这里的buffer是static memory
```

# Traditional C++ Namespaces
1.声明区域(declarative region)
意指声明能够被使用的区域
![[Pasted image 20260413190056.png]]


2.潜在范围(potential scope)
意指从变量的声明开始到声明区域的结束
潜在范围比声明区域更有局限性，因为你不能当变量没有被第一次定义时使用它

并不是每个变量在他的潜在范围里都是可见的
他可能被另一个同名的在嵌套的声明区域的变量隐藏起来

范围(scope)指的是变量在程序中能被看见的部分
![[Pasted image 20260413190203.png]]


# New Namespace Features
1.格式
![[Pasted image 20260413185504.png]]

2.命名空间可以定位在全局范围内，也可以在别的命名空间里
但他们不能被放在一个块里
因此，在命名空间里被声明的name默认拥有全局链接，除非它是const的

3.除了用户定义的命名空间，还有一种命名空间叫做全局命名空间，这与file-level
声明区域相呼应，因此之前的全局变量现在是全局命名空间的一部分

4.在命名空间内的声明和定义规则与全局的声明和定义规则一致

5.命名空间是开放的，这意味着你可以在其中加入name
```
namespace Jill{
	char * goose(const char *);
}
向Jill中加入 goose

同样的，一开始的命名空间如果只提供了函数原型，那么也可以在之后提供函数定义
namespace Jack{
	void fetch()
	{
	...
	}
}
```

6.使用作用域解析操作符 :: 来限定命名空间里的name

# using Declarations and using Directives
1.using declaration
```
using Jill::fetch;    // a using declaration
a using declaration 将特定的名字添加到它出现的声明区域内
```
![[Pasted image 20260413192119.png]]

2.using directive
```
using namespace Jack;   // make all the names in Jack available
```

3.两个比较
![[Pasted image 20260413192834.png]]
当你使用 using declaration 就好像name被声明在使用using的地方
如果一个特定的名字在函数内已经被声明了，那么就不能再用using declaration导入name了

当你使用using directive 域名解析(name resolution)发生就好像你声明name在最小的声明区域内，这个区域包括using declaration和namespace他自己
```
A using declaration makes available a single name from a namespace,and it has the
scope corresponding to the declarative region in which the using declaration occurs. 
A using directive makes available all the names in a namespace.When you use a 
using directive,it is as if you have declared the names in the smallest declarative 
region containing both the using declaration and the namespace itself.
```

在这个例子里，就是global namespace

在这个例子里， the name Jill::fetch 被放在 local namespace里，他没有local
scope ，所以他不会override 全局fetch，但还是可以用作用域解析来获取他们

尽管using directive在一个函数内时，namespace name 被视作在函数外声明，这也不意味着这些name 在另一个函数内可用
因此，前面的例子中foom( )函数不能使用未限定的 Hill identifier
![[Pasted image 20260413194324.png]]

# More
1.可以使用嵌套namespace
![[Pasted image 20260413194839.png]]

2.可以在namespace内使用 using directive 和 using declaration
![[Pasted image 20260413194944.png]]
![[Pasted image 20260413195047.png]]

transitive     传递性
![[Pasted image 20260413195138.png]]

alias
```
namespace my_very_favorite_things{ ... };
namespace mvft = my_very_favorite_things;
mvft is an alias

namespace MEF = myth::elements::fire;
using MEF::fire; 
```

# Unnamed Namespaces
```
namespace        // unnamed namespace
{
	int ice;
	int bandycoot;
}
这段代码表现的就好像一个using directive紧跟其后
作用域从定义点到包括这个未命名的命名空间的声明区域的结束(类似全局变量)
```

与static类似
![[Pasted image 20260413200233.png]]


# More
1.如果一个函数是重载的，那么单一的using declaration将会导入所有的版本

2.namespace具有传递性，如果在namespace中使用了using ，那么不管后面导入这个namespace时使用的是declaration 还是directive，都无需再导入别的命名空间了
![[Pasted image 20260413202527.png]]
using debts::getDebt ， 无需再using namespace pers

# Guideline
![[Pasted image 20260413202954.png]]
![[Pasted image 20260413203208.png]]

1.如果头文件中的一个命名空间声明了一个函数，那么在另一个文件中书写函数定义时，应该加上前缀命名空间，不要using namespace ... 直接使用

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
