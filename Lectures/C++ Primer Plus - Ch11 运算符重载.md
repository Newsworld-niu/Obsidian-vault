---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
order: 11
chapter: "Chapter 11"
topics:
  - "[[C++]]"
  - "[[Operator Overloading]]"
status: learning
created: 2026-04-27
updated: 2026-04-27
last_reviewed:
---

# Operator Overloading
1.格式
```
operatorop(argument-list)      // op 指的是要重载的操作符
                                  而且必须是C++已有的操作符

operator[]()   // 可以
operator@()    // 不可以

要有返回值类型！
在类里面声明要考虑加不加 const
```

2.使用方法（在类里定义的）
```
district2 = sid + sara;
district2 = sid.operator+(sara);
效果一致
```

3.编译器会根据使用的操作数的种类来指出要怎么做
```
int a, b, c;
Time A, B, C;
c = a + b;       // use int addition
C = A + B;       // use addition as definition for Time objects
```

4.可以加多个元素
```
Time t1, t2, t3, t4;
t4 = t1 + t2 + t3;    // valid
因为加法是从左往右的操作符
第一步：
t4 = t1.operator+(t2 + t3);
第二步：
t4 = t1.operator+(t2.operator+(t3));
```

# Overloading Restrictions
1.除了个别例外，大多数操作符并不需要是成员函数
但也有额外的要求
![[Pasted image 20260422105939.png]]
![[Pasted image 20260422110006.png]]
![[Pasted image 20260422110046.png]]

## 可以重载的操作符
![[Pasted image 20260422110125.png|577]]

# Introducing Friends
1.Friend 有三种变体
	1.友元函数(Friend function)
	2.友元类(Friend classes)
	3.友元成员函数(Friend member function)

2.需要的原因
ex：对类重载一个二元操作符一般会产生对Friend的需要

```
左边的操作数是调用对象
A = B * 2.75;
A = B.operator*(2.75);
但是对于下面情况
A = 2.75 * B; // can not correspond to a member function
```
想要解决的话，最好的想法是使用非成员函数
因为非成员函数不会调用对象

```
A = 2.75 * B;
A = operator*(2.75, B);
prototype:
Time operator*(double m, const Time & t);
这样无论是哪个在前面，都可以进行操作
但是一般非成员函数不能访问private
这时，友元（friend）就诞生了
```

# Creating Friends
1.格式
```
friend Time operator*(double m, const Time & t); //goes into class declaration
```
![[Pasted image 20260422114741.png]]

2.定义
由于它不是成员函数，所以不用加：：，同时，也不需要加friend
正常定义即可

有时候，也可以定义特定的友元函数作为非友元
```
Time operator*(double m, const Time & t)
{
    return t * m;     // use t.operator*(m)
}
```

最好还是把它设为友元函数

3.除非函数定义也是函数头，不然friend只在类声明的函数头里，而不在定义上

# Overloading the  << Operator
1.<< 本身就已经被重载了
它既是位操作符，将一个数的位向左移
同时ostream类将这个操作符重载来把它作为输出工具

cout 是 ostream 类对象
但是直接对 ostream 类作修改是危险的

## First Version
```
void operator<<(ostream & os, const Time & t)
{
	os << t.hours << " hours, " << t.minutes << " minutes";
}
```

## Second Version
```
上述的问题：
cout << trip; ok
cout << "Trip time: " << trip << " (Tuesday)\n";    can't
```

### how cout work
```
cout << x << y;    equivalent to
(cout << x) << y;
```

<< 操作符需要左侧的是ostream 对象
(cout << x) itself a ostream object

```
ostream & operator<<(ostream & os, consy Time & t)
{
    os << t.hours << " hours, " << t.minutes << " minutes";
    return os;
}
```
ok

# Overloading Vector class
1.vector   既有大小又有方向

## State Member
状态成员，描述了一个对象的状态
```
enum mode = {RECT, POL};
友元函数和成员函数可以直接访问enum中的元素，即使他在private里
```

在对一个类里的成员进行多种表述时
1.在一个对象里设置多种呈现形式
2.使用成员函数（当你为一个呈现形式赋值后，自动为其他形式赋值）

> [!note]
> 当在一个成员函数里直接声明一个对象时，后续再对这个对象的某些数据进行赋值时一定要注意是否对所有数据都进行了赋值（避免有的值包含不确定的垃圾值）
> 此时，直接调用构造函数会更好（对所有数据都进行了对应的赋值）

每当一个方法需要计算一个新的类对象时，都应该考虑能否用构造函数来执行这个工作

# Automatic Conversions and Type Casts for classes
1.built-in type
```
对于内置类型，当你声明赋值时，C++会自动把值的种类转换成接受值的变量的种类
int side = 3.33;     // double value 3.33 converted to type int
long count = 8;      // int value 8 converted to type long

两个种类一定要兼容
int * p = 10;     // type clash
```

```
虽然自动转换失败了，但是还可以使用类型转换
int * p = (int *) 10;  // ok, p and (int *) 10 both pointers
This sets a pointer to the address 10 by type casting 10 to type   pointer-to-int
```

2.任何一个以单个参数的构造函数都作为一个蓝图将值从参数的种类转换到类种类(implicit conversion)
```
Stonewt(double lbs);  // template for double-to-Stonewt conversion
Stonewt myCat;     // create a Stonewt object
myCat = 19.6;      // use Stonewt(double) to convert 19.6 to Stonewt
只有一个参数的构造函数能用！（有默认值不算）
```

```
explicit Stonewt(double lbs);  // no implicit conversions allowed
Stonewt myCat;     // create a Stonewt object
myCat = 19.6;      // not valid if Stonewt(double) is declared as explicit
mycat = Stonewt(19.6);   // ok, an explicit conversion
mycat = (Stonewt) 19.6;  // ok, old form for explicit typecast

Stonewt Jumbo(7000); // use Stonewt(double), convert int to double
```
![[Pasted image 20260426205149.png]]


# Conversion Function
```
Stonewt wolfe(285.7);
double host = double (wolfe);     // syntax #1
double thinker = (double) wolfe;  // syntax #2

Stonewt wells(20, 3);
double star = wells;    // implicit use of conversion function
```
![[Pasted image 20260427203322.png]]

```
long gone = (double) poppins;    ok
long gone = int (poppins);      ok
long gone = poppins;     no
compiler doesn't know which to choose
unless eliminate one of the two functions
```

```
explicit operator int() const;  only explicit
```
or
```
replace
Stonewt::operator int() { return int (pounds + 0.5); }
with
int Stonewt::Stone_to_Int() {return int (pounds + 0.5); }
这禁止了
int plb = poppins;
允许
int plb = poppins.Stone_to_Int();
```
![[Pasted image 20260427210035.png]]

# Conversions and Friends
将加法定义为友元会将程序变得更加简单当你调整自动类型转换时
```
* both member function and friend function *
Stonewt jennySt(9, 12);
double kennyD = 176.0;
Stonewt total;
total = jennySt + kennyD;

total = jennySt.operator+(kennyD);   // member function
if having operator double() member function
那么到底是把kennyD变成Stonewt再运行Stonewt的加法
还是把jennySt变成double进行double之间的加法？
```
```
* only friend function *
Stonewt jennySt(9, 12);
double pennyD = 146.0;
Stonewt total;
total = pennyD + jennySt;

调用Stonewt(double)后
operator+(pennyD, jennySt) 的两个参数都是double，正常

total = pennyD.opertor+(jennySt);    // not meaningful
只有类对象能调用成员函数
类型的转换也只会发生在成员函数的参数里面，而不是成员函数调用者
```

## Choices in Implementing Addition
*first*
```
1.have Stonewt(double) constructor
2.operator+(const Stonewt &, const Stonewt &)
```
*Second*
```
Stonewt operator+(double x);    // member function
friend Stonewt operator+(double x, Stonewt & s);
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
