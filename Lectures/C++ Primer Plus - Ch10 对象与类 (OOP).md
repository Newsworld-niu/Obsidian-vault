---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
order: 10
chapter: "Chapter 10"
topics:
  - "[[C++]]"
  - "[[OOP]]"
status: learning
created: 2026-04-29
updated: 2026-04-29
last_reviewed:
---

# OOP(Object-oriented programming)
1.most important feature
![[Pasted image 20260415100536.png]]

# What is a Type？
1.数据类型(data type)是通过能对它进行的操作来定义的，和它是怎么在内存中被存储的
	char 通常占一字节的内存，double通常占八字节的内存
	int 可以加减乘除模
	pointer和int占据同样内存，，甚至在内部可能使用整数来代表，但它不能做乘法

因此，在声明一个变量的类型时，不仅仅是在分配类型，更是指定了能对变量进行的操作

指定一个基础类型需要三件事
![[Pasted image 20260415102744.png]]

# Classes
1.类定义
![[Pasted image 20260415103505.png]]

Typically,C++ programmers place the interface,in the form of a class definition,in a header file and place the implementation,in the form of code for the class methods,in a source code file.

2.虽然在模版参数里class 和 typename 同义，但这里并不一定
```
template <class T> or <typename T>
```

```
class Stock
这里的Stock就是new class 的type name
Stock sally;
Stock solly;
```

3.类里的成员函数可以直接被定义，也可以只写函数头，在后面的implementation flile里定义

# Access Control(访问控制)
1.任何使用一个特定类的对象的程序都能够直接访问public部分

一个程序只有使用public成员函数才能访问对象的private成员

![[Pasted image 20260415110906.png]]
封装：
隐藏内部实现细节，仅暴露必要接口

2.结构体和类的唯一区别就是类默认是private，结构体默认是public
POD structure：plain-old data structure 意指只包含pure data object

# 成员函数
1.两个特殊特征
![[Pasted image 20260415114106.png]]
在类作用域里，可以不使用作用域解析操作符( :: )
ex: 在定义一个成员函数时，再调用函数或者使用变量就不需要加：：

2.任何一个在类声明中被定义的函数都自动成为inline function

# Inline Methods
1.也可以在类声明外定义类里的inline函数
![[Pasted image 20260415120630.png]]
关键：inline函数在每个文件中都需要定义（所以最好把inline函数的定义放在头文件里，再从头文件导入）
在类声明里定义一个函数，相当于用原型替换方法定义，然后在类声明之后立即将定义重写为一个内联inline函数

![[Pasted image 20260415200705.png]]
每一个新对象，都拥有存储空间给他自己的内部变量和类成员
但是同一个类的所有对象都享有共同的类方法

# 设计类
1.声明类
类可以包含数据成员和成员函数
一般private包含数据成员 private-> 封装，数据隐藏
public包含成员函数 public -> 组成了设计的抽象部分，公共接口

2.实现类成员函数
可以在类声明中使用完整函数定义而不是函数头
但一般除了特别简短的函数，还是会分开函数定义
这时，就需要作用域解析操作符来指明成员函数属于哪个类

a class is a user-defined type

# Class Constructors and Destructors
1.如果把数据成员放到public里面，class能像struct一样进行初始化

1.constructor
目的：在构造新对象时为它的数据对象赋值
名字应该和类的名字一样
尽管构造函数没有返回值，也不会声明它的type是void，事实上，他没有type

consturtor的参数名不能和类成员名重合
1.可以在数据成员名前加 m_
2.可以在后面加 _

# Using Constructors
1.C++提供两种方式来使用构造函数初始化对象
显式调用
```
Stock food = Stock("World Cabbage", 250, 1.25);
```

隐式调用
```
Stock garment("Furry Mason", 50, 2.5);
等价于 Stock garment = Stock("Furry Mason", 50, 2.5);
```

每当你创造类对象时，C++都会使用类构造函数
```
Stock *pstock = new Stock("Electroshock Games", 18, 19.0)
```

一般来说，我们可以用一个对象来引用方法
```
stock1.show()
```
然而，不能使用对象来引用构造函数，因为当构造函数结束它创造对象的工作后，就没有对象了。
构造函数是用来创造函数的！

# Default Constructors
1.默认构造函数是用来创建对象的，当你并没有显式提供初始化值时
```
Stock fluffy_the_cat;      // uses the default constructor
```

当你没有提供任何一个构造函数时，C++会自动提供一个默认构造函数
```
对于上面来说
Stock::Stock() {}       // default constructor
```

净结果是 fluffy_the_cat 被创造，同时它的成员是未被初始化的，类似于
```
int x;
```

但当定义了一个构造函数后，提供一个默认构造函数的任务就从程序转移到了程序员身上
1.为已有的构造函数的所有参数提供默认值
```
Stock(const string & co = "Error", int n = 0, double pr = 0.0)
```

2.函数重载
```
Stock();
或
Stock::Stock()     // default constructor(better)
{
	company = "no name";
	shares = 0.0;
	share_val = 0.0;
	total_val = 0.0;
}
```

可以不提供默认构造函数，但会导致必须显式初始化来创建对象

提供默认构造函数后，就可以声明对象的变量而不用显式初始化
```
Stock first;     // calls default constructor implicitly
Stock first = Stock();   // calls it explicitly
Stock *prelief = new Stock;   // calls it implicitly
```

# Destructors
1.与构造函数类似，函数名~class name
同时，它也可以没有返回值和声明类型
但是不像构造函数，析构函数必须没有参数

2.编译器会决定什么时候使用析构函数
当你创建一个静态存储类对象时，析构函数会被自动调用当程序终止
当你创建一个自动存储类对象时，当程序退出对象被定义的块时，析构函数会被调用
当你用new来创造对象时，它在堆内存或者自由存储里，此时析构函数会被自动调用当你使用delete来释放内存
最后，程序能创建临时对象来执行特定操作，在这种情况下，析构函数会被调用当程序结束使用这个对象

因为当类对象expire时，析构函数会被自动调用，所以应该有析构函数存在
如果你没有提供，编译器会隐式声明一个默认析构函数
如果它检测到导致对象销毁的代码，它将提供一个析构函数的定义

# 补充
1.C++ 标准为赋值类成员提供了两种方法
	第一种直接赋值
	第二种先创建一个临时对象，再把这个对象复制给要初始化的对象

2.可以把一个类对象赋值给另一个类对象
```
Stock stock1("Nanosmart", 12, 20.0);
Stock stock2 = Stock("Boffo Objects", 2, 2.0);
stock2 = stock 1;    // object assignment

与结构体赋值类似，类对象赋值，默认情况下是把对象的成员复制给另一个
在这种情况下，原来stock2的值被重写了
```

3.构造函数不仅仅可以用来初始化新对象
```
stock1 = Stock("Nifty Foods", 10, 50.0);
由于stock1已经存在，所以这个声明将新的值赋值给对象而不是初始化stock1
这是通过让构造函数创建一个新的临时对象，并将临时对象的值复制给对象实现的
然后程序会消除这个临时对象(析构函数)
```

4.自动变量被放在栈上，LIFO，后进先出

# C++11 List Initialization
1.只要括号里面内容与构造函数的参数列表相匹配，就可以使用列表初始化的语法
包括构造函数和默认构造函数，有默认值的参数可以不提供

# const Member Functions
```
const Stock land = Stock("Kludgehorn Properties");
land.show()
函数show()隐式访问了land对象
编辑器将会拒绝执行第二条指令，因为show()并不能保证不会修改调用对象
之前是通过对参数进行const 引用或者指向const的指针来规避这个问题的
但是show()没有参数
```

解决方法：
```
void show() const;     // promises not to change invoking object
void Stock::show() const // 同上
```
这种函数被称为const成员函数
就像应该在只要合适的时候使用const引用或者指针来作为函数形参
也应该使用const类方法只要他们不修改调用对象

# this 指针
问题：
![[Pasted image 20260417223333.png]]
该如何返回nero

1.this pointer指向调用成员函数的对象(一般来说，this被传递给方法作为一个隐藏参数)
总的来说，每一个类方法都有this指针用来指向调用方法的对象的地址(包括构造函数和析构函数)
在函数参数的括号后使用const限定符限定了this是一个指向const的指针，在这种情况下，不能使用this 来改变对象的值

在函数定义里的类成员指示一种缩写
```
total_val
this->total_val
```

与结构体类似，在类中也使用->来访问类成员
![[Pasted image 20260417223919.png]]

# Class scope
1.在类里面被定义的name， 包括类数据对象，类成员函数

2.拥有类作用域的东西只在类里面被知晓，在类外面是不知道

3.不能从外面直接访问类成员，即使是公共的成员函数(必须使用对象)

4.定义函数时也必须使用作用域解析操作符 ：：

5.只有在类声明和成员函数的定义时可以使用未限定的名字

6.直接成员运算符( . ), 间接成员运算符( ->), 作用域解析操作符( :: )
![[Pasted image 20260419223712.png]]

# Class Scope Constants

^93b694

[[C++ Primer Plus - Ch12 类与动态内存分配#^f47720]]

```
class Bakery
{
private:
	const int Months = 12;    // declare a constant? fails
}
```

1.声明枚举
```
class Bakery
{
private:
	enum {Months = 12};
	double costs[Months];
}
```
因为Bakery类仅仅使用枚举来创造一个象征性的常数，而不是创建一个枚举类的变量，所以不需要提供enumeration标签

2.使用 static
```
class Bakery
{
private:
	static const int Months = 12;
	double costs[Months];
}
```
Months和其它静态变量存储在一起而不是在对象里面

# Scoped Enumerations
```
enum egg {Small, Medium, Large, Jumbo};
enum t_shirt {Small, Medium, Large, Xlarge};
冲突！egg Small 和 t_shirt Small 在同一个范围里面
```

解决方法：
```
enum class egg {Small, Medium, Large, Jumbo};
enum class t_shirt {Small, Medium, Large, Xlarge};
他们拥有类作用域
也可以用 struct 替代 class

egg choice = egg::Large;      // the Large enumerator of the egg enum

t_shirt Floyd = t_shirt::Large; // the Large enumerator of the t_shirt enum
```

与一般的枚举（有时会自动转换为整数类型，像给一个int变量赋值或者比大小）不同
受限枚举(scoped enumeration)不可以隐式的转换为整数类型
但可以显式转换
![[Pasted image 20260420192648.png]]

默认受限枚举的种类是int
```
// underlying type for pizza is short
enum class : short pizza {Small, Medium, Large, XLarge};
```

# ADTs(Abstract Data Types)
1.stack
![[Pasted image 20260420193803.png]]

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
