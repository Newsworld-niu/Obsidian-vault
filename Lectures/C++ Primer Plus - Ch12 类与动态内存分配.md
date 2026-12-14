---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
order: 12
chapter: "Chapter 12"
topics:
  - "[[C++]]"
  - "[[Dynamic Memory]]"
status: learning
created: 2026-05-19
updated: 2026-05-19
last_reviewed:
---

# Classes and Dynamic Memory Allocation
## Dynamic Memory and Classes
让程序在运行时决定内存，而不是在编译时决定

在类里声明的static变量对所有的类对象都有用
```
class StringBad
{
	static int num_strings;
}
```
![[Pasted image 20260429193655.png]]

不能在类声明里初始化一个静态成员变量
因为声明是用来描述内存是怎么被分配的，而不是分配内存
只能使用类的格式来创建对象来分配和初始化内存

对于静态成员变量，我们独立地用语句来初始化它在类声明之外
这是因为它是单独地被存储而不是作为对象的一部分被存储
```
static int num_strings;    // declaration

int StringBad::num_strings = 0;    // initialization
```

例外： ^f47720[[C++ Primer Plus - Ch10 对象与类 (OOP)#^93b694]]
```
class Bakery
{
	static const int Months = 12;       // 有const
	double costs[Months];
}
```

```
class Bakery
{
	enum {Months = 12};
	double costs[Months];
}
```

使用new分配内存，也一定要使用delete释放内存
使用new[ ],    也要使用delete[ ]

copy constructor（复制构造函数）
在初始化一个对象给另一个对象时，编译器会自动产生复制构造函数，因为它复制一个对象
![[Pasted image 20260430174250.png]]

## Special Member Functions
被自动定义的成员函数
![[Pasted image 20260430175032.png]]
![[Pasted image 20260430175053.png]]
编译器产生后三个的定义如果一个程序使用的对象需要他们
例如，如果你把一个对象赋值给另一个，程序会提供赋值运算符的定义
隐式地址运算符返回调用对象的地址（this指针的值）

### Default Constructors
有参数的构造函数也可以是默认构造函数，如果所有的它的参数都有默认值
```
Klunk(int n = 0) { klunk_ct = n;}   // inline constructor
```
但是默认的构造函数只能有一个

### Copy Constructors
prototype
```
Class_name(const Class_name &);
```

   每当一个新的对象被创建并且被初始化给一个同类的已经存在的对象时就会调用
   1.显式初始化一个新对象给一个已经存在的对象
   ```
   motto StringBad object
   StringBad ditto(motto);   // calls StringBad(const StringBad &)
   StringBad metoo = motto;   // calls
   StringBad also = StringBad(motto);  // calls
   StringBad * pStringBad = new StringBad(motto)  // calls
   ```

2.当程序创建一个对象的副本时
特别地，当一个函数传递对象的值或者返回一个对象时，也会调用

3.创建临时对象

### What a Default Copy Constructor Does
默认拷贝构造函数是逐成员复制的
```
StringBad sailor = sports;
等价于
StringBad sailor;
sailor.str = sports.str;
sailor.len = sports.len;
（虽然对私有成员的访问是不被允许的）
```
静态变量不受影响，因为它是属于整个类的，而不是单个的对象
（创建临时变量也不会改变静态变量的值）
但是析构函数会改变
eg：有一个记录创建多少个变量的静态变量，虽然默认拷贝构造函数不会改变它的值，但是当析构函数消灭临时对象时，会改变它的值
解决方法：提供一个可以更新值的显式拷贝构造函数
![[Pasted image 20260505152226.png]]
![[Pasted image 20260505152307.png]]

在复制字符串的时候复制的是地址，用默认拷贝构造函数赋值后，两个对象的指针指向了同一个地方，这时，如果一个对象被析构函数清理掉，这时，会导致无法确定的后果

### Explicit Copy Constructor
以上问题都可以通过定义显式拷贝构造函数来解决
关键是通过new来新分配空间
![[Pasted image 20260505153718.png]]
![[Pasted image 20260505153806.png]]

### When an Assignment Operator Is Used and What It Does
当你将一个对象赋值给另一个已经存在的对象时，就会重载赋值运算符
```
StringBad headline1("Celery")
...
StringBad knot;
knot = headline1;    // assignment operator invoked
```
但是当初始化一个对象时他不是必须被使用的
```
StringBad metoo = knot; // use copy constructor, possibly assignment,too
```

### Fixing Assignment
![[Pasted image 20260506215334.png]]
有返回值是为了能够像内置类型一样
```
s0 = s1 = s2
s0.operator=(s1.operator=(s2))
```

=只能作为类成员函数重载
赋值不会创建一个新对象

对于[  ] 来说
city[2]   city是第一个操作数，2是第二个操作数，[ ]是操作符
```
char & String::operator[] (int i)
{
	return str[i]
}
将返回值的类型声明为char & 也允许赋值特定的元素(引用是必须的)
String means("might");
means[0] = 'r';

但是这样对于const String对象，没法使用[]
// for use with const String objects
const char & String::operator[](int i) const
{
	return str[i]
}
```

### Static Class Member Functions
1.static 应该出现在函数声明而不是函数定义里

2.静态成员函数不一定要被对象调用，甚至，他都没有this指针
```
static int HowMany() { return num_strings;}
int count = String::HowMany();  // invoking a static member function
```

3.因为静态成员函数没有和任何一个对象关联起来，所以他能使用的数据对象只有静态数据成员

### Using new in Constructors
![[截屏2026-05-08 10.20.43.png]]

对于copy constructor 和 assignment operator 一定要深度复制
同时，赋值运算符还要检查是否是自己，同时还要返回调用对象的引用

### Don't and Dos
```
String::String()
{
	str = "default string";       // oops, no new
	len = std::strlen(str);
}

String::String(const char * s)
{
	len = std::strlen(s);
	str = new char;              // oops, no [ ]
	std::strcpy(str, s);         // oops, no room
}

String::String(const String & st)
{
	len = st.len;
	str = new char [len + 1];
	std::strcpy(str, st.str);
}
```

### Memberwise Copying for Classes with Class Members
```
class Magazine
{
private:
	String title;
	string publisher;
...
}

String 和 string 都使用了动态内存分配
这是否意味着还要为Magazine类写复制构造函数和赋值运算符呢？
答案是不用
当你复制或赋值一个Magazine对象给另一个时，逐成员地复制
会使用为成员类型定义地复制构造函数和赋值运算符
```

## Observations About Returning Objects
返回 对象的引用？对象的const引用？对象？const对象？

### Returning a Reference to a *const* Object
使用const 引用的一个关键原因是更有效率，但他也有限制
首先：返回对象调用了复制构造函数，然而返回引用不会
其次：引用的对象必须在调用函数的时候已经存在
第三：当函数的参数都是const 引用时，返回的类型也应该是const来匹配

### Returning a Reference to a Non-const Object
一个常见的返回非const对象的例子是
重载赋值运算符和 << 运算符
前者是为了效率，后者是必须，但基本都是为了链式使用
同时，后者必须是引用，因为ostream类没有公共的复制构造函数

### Returning an Object
当返回的对象是在被调用的函数内时，就不应该返回引用，而是返回值
一般的算数符（+，····）返回的就是值

### Returning a const Object
为了避免一些奇怪的错误，能返回const就返回const
```
net = force1 + force2      // ok
force1 + force2 = net      // ok
force1 + force2 产生了一个新的临时的对象，net的值被赋给了这个临时对象
```
![[Pasted image 20260508110926.png]]

## Using Pointers to Objects
```
String * favorite = new String(sayings[choice]);
调用了copy constructor(const String &)
```

用new 初始化对象
```
Class_name * pclass = new Class_name(value);
这会调用构造函数
Class_name(Type_name);
或者(平凡的转换)
Class_name(const Type_name &);
```

## Looking Again at new and delete
析构函数被调用的情形：
![[Pasted image 20260514221225.png]]
![[Pasted image 20260514222043.png]]

## Pointers and Objects Summary
使用指向对象的指针需要注意的几点
![[Pasted image 20260514222442.png]]
![[Pasted image 20260514222556.png]]

使用new创建对象的过程
![[Pasted image 20260514222857.png]]

## Looking Again at Placement new
```
const int BUF = 512; 
char * buffer = new char[BUF];        // 分配了512个字节

现代C++
std::byte * buffer = new std::byte [BUF];    // 更直接(明说是字节)

int * buffer = new int [100];     //    可能分配400个字节的内存 
```

```
placement  new在创建第二个对象的时候，会简单地把原来分配给第一个对象的位置
用新对象重写

其次，假设pc1是用buffer空间分配的，那么使用delete [] buffer并不会为该对象调用析构函数

要想使用两个不同的在buffer里面的位置，需要提供在buffer里面的两个不同的位置，确保
两者的位置没有覆盖

pc1 = new (buffer) JustTesting;
pc3 = new (buffer + sizeof(JustTesting)) JustTesting("Better Idea", 6);

如果使用placement new 来存储对象。你需要安排来调用他们的析构函数
对于在heap上定义的
delete pc2;     // delete object pointed to by pc2

注意！delete 和 new 一起工作，但不和placement new
而且 delete [] buffer;     // free buffer
但它并没有为被placement new 创建的对象调用析构函数
此时，只能显式调用析构函数
pc3->~JustTesting();     // destroy object pointed to by pc3
pc1->~JustTesting();     // destroy object pointed to by pc1

千万注意：先删后创建的，再删前创建的
```

## Reviewing Techniques
### Overloading the  << Operator
定义友元操作函数
```
ostream & operator << (ostream & os, const c_name & obj)
{
	os << ... ;      // display object contents
	return os;
}
```

### Conversion Functions
```
类构造函数(将别的type转换成类)
c_name(type_name value);

类成员函数(将类转换成函数)
operator type_name();
尽管这个函数没有声明返回值，他应该返回想要类型的值

当声明构造函数时可以使用关键词 explicit 来避免他被隐式的转换
```

### Classes Whose Constructors Use new
当使用 new 操作符来分配内存给类成员时，需谨慎
![[Pasted image 20260515233414.png]]
![[Pasted image 20260515234213.png]]
换句话说，真复制而不是假复制

### A Queue Simulation
a singly linked list
![[Pasted image 20260517224810.png]]
一般来说，最后一个指向nullptr
并且想要利用链表，就必须知道第一个node的地址

在C++11 里面，可以在类里面声明结构体，这样，结构体具有类作用域，不用
担心与全局作用域的同名结构体冲突
(同时，这样的结构体也只能在类成员和类方法中使用)
(只有在private里面声明的结构体具有这种性质)
(在public里面声明的结构体能够在外应用     Queue::Node)

```
class Queue
{
private:
	const int qsize;
}

Queue::Queue(int qs)
{
	qsize = qs;      // not acceptable!
}

因为调用构造函数是在块代码运行前创建一个对象
因此，调用上述构造函数会首先为成员变量分配位置，接着程序流进入代码块
并且使用赋值来把值放入被分配的空间
因此，如果想要初始化一个const数据对象，就需要在对象创建之后，代码块运行之前
把const初始化，因为const对象没法被赋值

在C++里，提供了一种特殊的语法，叫做成员初始化列表
Queue::Queue(int qs) : qsize(qs) // initialize qsize to qs 
同时，这种语法不只限于const 但只限于构造函数

这种语法主要用来 const 类成员
和 作为引用声明的类成员
这是因为引用和const一样，都只能在被创造的时候初始化

static const 不同
```
![[Pasted image 20260517232211.png]]

同样的，普通的初始化也能使用这种语法
```
int games = 162;
double talk = 2.71828;

int games(162);
double talk(2.71828);
```
![[Pasted image 20260517234827.png]]
注意这里面的rear只是一个指针
第一个rear将它指向的对象的next的地址改为add
第二个rear将它指向的对象改为add，但是第一个rear指向的对象还是存在
指针是一个变量，存有它指向的地址
delete 一个指针 就是释放它指向的内存

要想禁用copy构造函数和=运算符
```
class Queue
{
private:
	Queue(const Queue & q) : qsize(0) {}
	Queue & operator=(const Queue & q) { return *this;}
}
```
尽管这样会导致对象不能通过值传递，但我们可以传递引用

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
