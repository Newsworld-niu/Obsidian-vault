---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[C++ Primer Plus]]"
order: 0
chapter: "数组与基础"
topics:
  - "[[C++]]"
  - "[[Arrays]]"
status: learning
created: 2026-05-20
updated: 2026-05-20
last_reviewed:
---

# 数组
1.c++中，对于数组未填满的时候，会有以下结果
	1.char：补充\0
	2.int: 补充0
	3.double：补充0.0

2.复制数组的方法（不能直接复制）(最好直接使用std::array)
	 1.循环拷贝
	 2.使用std::copy
```
int a[5] = {1,2,3,4,5};
int b[5];
std::copy(a,a+5,b)
```

3.在c++中，多元数组[]的是从左往右读的
```
int arr[3][4][5];
3个4行5列的多元数组
```

4.char类
```
char * str [ArSize];
判断条件 str[i], 当str[i] = '\0' 时，返回0（False）
```

5.循环char 字符串数组的好方法
```
while (*str++)
原因：char 字符串末尾是'\0'
```
# 规范
1.对于数组的容量， 可以使用const， 避免以后修改起来麻烦

2.如果函数不需要修改array，则应当带上const，避免损坏
> [!example]
> ```
> void array_display(const double ar[ ], int n);
> ```

3.顺序问题：

看依赖关系，不是死规定。

如果函数原型里用到了那个常量，那么常量声明必须写在函数原型前面。比如函数原型里的默认参数、数组大小相关写法如果依赖常量，就要先声明常量。

如果两者互不依赖，那么先写哪个都可以。不过在常见的 C++ 代码组织里，通常会这样排：

1. 头文件
2. using 声明
3. 全局常量声明
4. 函数原型
5. main
6. 函数定义

# float
1.对于结构体中的float，在赋值是最好在后面加上f，避免其变为double
> [!example]
> ```
> box box1 = {"Newsworld", 1.4f, 2.6f, 3.9f, 0.0f};
> ```

接下来是codex给的原因：
Without f:
- 1.4 is a double literal
- C++ will convert double -> float when assigning
- it usually still works, but may produce warnings with stricter flags and is slightly less explicit


# std::array
1.优点：方便复制 直接等号赋值即可
   缺点：没法像array一样+1


# 指针
1.指针指向的是地址（相当于数组的第一个了），所以对于char的字符串不需要加字符串有多长
```
const char * Snames[4] =
{"Spring", "Summer", "Fall", "Winter"};

const char * Snames[4][10] =
{"Spring", "Summer", "Fall", "Winter"};     错
这样子的话Snames[0][0]= "Spring",但Snames[0][1]未赋值
```

2.const int *  和 int * const 的区别
|声明|含义                       |可以修改指针指向|可以修改指向的值|
|---|---|---|---|
|`const int *p`|指向常量的指针|✅ 可以|❌ 不可以|
|`int * const p`|常量指针|❌ 不可以|✅ 可以|
|`const int * const p`|指向常量的常量指针|❌ 不可以|❌ 不可以| ^4d3fa5
```
int a = 10, b = 20;
const int *p = &a;  // p 指向常量

// 可以修改指针指向
p = &b;  // ✅ 合法，p 现在指向 b 
*p = 20;

// 不能通过 p 修改指向的值
*p = 30;  // ❌ 非法，不能修改 const int
```

3.指针数组和数组指针
（关键是  [  ] 优先级大于 * ）
```
char * str[ArSize] 指针数组（数组中每个元素都是指针）
char (* str)[ArSize] 数组指针（指向数组的指针）
```

4.声明指针后立即初始化，不要先声明，再初始化

# 函数原型
1.每次写完函数原型后应该加分号
```
void fill(Expenses exp);
```

# 结构
1.命名用分号，赋值用逗号

2.结构体和别的basic type一样，在传递给函数时传递的是副本，要直接修改需要传递指针

3.指向结构的指针写法
> [!example]
> ```
> // 方式1：先声明变量，再取地址
> Person person;
> Person * ptr = &person;
> // 方式2:使用new动态分布
> Person * ptr = new Preson;
> // 方式3:声明指针但不初始化
> Person * ptr;
> 1 , 2 > 3
> ```

4.结构体的名字代表的是整个结构体对象，而不是地址（数组是第一个元素地址）
且对结构体取地址，得到的数值与第一个成员的地址数值相同
但两者不是同一个类型

# 循环
1.for循环创造的 i 是局部变量，不能直接使用

2.在外部创建的 i 不会在循环结束时被消掉
![[Pasted image 20260404155006.png]]

# cin
1.cin.getline()的行为
cin.getline(char [ ], size, 结束符)
`std::cin.getline()` 的工作机制：

1. 读取字符直到遇到换行符 `'\n'`
    
2. 将换行符**从输入流中提取并丢弃**
    
3. 在字符串末尾添加空字符 `'\0'`
    

**如果第一个字符就是换行符**：

- 读取到换行符，立即停止
    
- 不复制任何实际字符到数组
    
- 在数组的第一个位置放入 `'\0'`
    
- 结果字符串为空

2.连续读取
```
cin >> x >> y;
```

3.getline(cin, str)
```
与cin.getline()的对象不同
```

4.cin.get(input, Arsize)
```
无Arsize就是读取单个数据
尝试读取空行时会返回错误
读取最多Arsize-1个字符，留一个给'\0'
不会读取换行符（但会把它留在输入流内）
```

5.cin.clear()
```
清除cin的错误状态；
当输入操作失败后，cin会进入错误状态，忽略此后所有输入操作
```

6.在一个if 条件句里，istream 对象的值会被计算成错误如果输入因为某些原因失败
像碰到了一个文件的末尾，或者get(char *, int) 读取到了一个空行
# Cout
1.setf( ) method
	1.setf(std::ios_base::fixed) 
		places an object in the mode of using fixed decimal-point notation
	2.setf(std::ios_base::showpoint)
	      places an object in the mode of showing a trailing
	      decimal point,even if the following digits are zeros

The setf( ) method returns a copy of all the formatting settings in effect before the call was made.
std::ios_base::fmtflags is a fancy name for the type needed to store this information
```
std::ios_base::fmtflags initial;
initial = os.sef(std::ios_base::fixed);
···
os.setf(initial);
```

std::cout.setf(std::ios_base::fixed,  std::ios_base::floatfield)
```
这个函数在cout对象里设置了一个flag，使cout使用固定小数点的表示
```



2.precision( ) method
	the number of figures to be shown to the right of the decimal (provided that the object is in fixed mode)

3.width( )
	set the field width to be used for the next output action

# Integer
1.整数除法和浮点数除法不同
	整数除法相当于取商

2.整数类型不能被隐式地转换为指针类型（但可以显式地转换）
```
char * may(const char *);
may('B') ❌，原因如上
```

3.如果要为整数四舍五入
```
int (pounds + 0.5);
if pounds < 115.5, return 115;
if pounds >= 115.5, return 116;
```
# 逻辑语句
1.条件 ?  表达式1  :  表达式2
	真为1，错为2
```
int a = 10, b = 20;
int max = (a > b) ? a : b;
```

# 引用
1.引用可以对数组，但有规则
```
int & ra[5]    ❌
因为引用不是对象，不能占用存储空间，也无法形成数组元素

int (& ra)[5]
对"包含5个int的数组"的引用
```

# C标准库函数
1.cstring
(1)strncpy
```
strncpy(str1, str2, n)
str1 和 str2 是char * 数组, n是最多复制字符数
关键:
如果str2的长度(不包括结尾的'\0') 小于n，则复制完str2后，在str1后补充'\0',直到总共写入n个字符
如果str2的长度大于n，则复制前n个字符到str1，但不会在str1后自动补充'\0'
```

(2)strcpy
```
strcpy(str1, str2)
必须str1的大小 大于等于 strlen(str2) + 1
str2 必须以'\0' 结尾，不然会一直读取内存直到为'\0'
```

(3)strcmp
```
strcmp(str1,str2)
如果第一个参数在字母顺序上先于第二个参数，返回负值
等于，返回0
第一个参数在字母顺序上后于第二个参数，返回正值
```

2.toupper( ) function
```
只能接受单个元素(int -> int)
不能直接输出，输出的是int, 必须赋值
小写字母返回大写字母
其它返回原样
```

3.cstdlib
```
1.rand()     returns a random integer in the range from () to
			 some implementation-dependent value(要想在某个范围里 %)

The rand()function works by applying an algorithm to an initial seed value to get a random value.That value is used as the seed for the next function call,and so on.
这是伪随机的因为十次连续的调用一般会产生相同的一组10个随机数

2.srand()允许你override默认种子值，并且初始化一个不同序列的随机数
ex：srand(time(0))
time(0) 返回现在的日历时间
一般来说，time() 接受一个time_t种类的变量的地址，并且把时间输入到这个变量里并返回他
```

# Std::string
1.错误事例
```
std::string s;
s[0] = 'a';   // 未定义行为：s 长度为 0，索引 0 无效
```
改进:
```
s.pushback('a')
在末尾添加元素
或者
s += 'a'
```

2.strlen( ) 可以对char字符串数组使用
# char
1.char 数组字符串可以不声明长度
```
char testing[] = "Reality isn't what it used to be."
自动在末尾添加'\0'
```

# Separate compilation
1.一般包含三个文件
	头文件
	source code
	函数定义
编译时
```
g++ file1.cpp file2.cpp
./a.out
```

# 获取数组长度
1.字符串数组
```
strlen()
```

2.string
```
.size()
.length()
```

# Referance
1.数组引用
```
int (& ref)[5];
int & ref[5]; ❌
int & ref = arr[0]; 对数组元素的引用，而不是对数组的引用
```

# Switch
1.在 switch 语句中，break的作用是立即跳出整个switch结构

2.switch具有贯穿特性，一旦匹配到某个case，程序会从该case按顺序执行后面的所有语句
直到遇见break或者switch结束

# 单引号与双引号
1.' ' 表示字符字面量，类型是char 例如 '\n', 'a'

2." "表示字符串字面量，类型是 char[ ] ，包含结尾的空字符'\0'
```
'a' 通常占用一个字节
"a" 占用两个字节，包含'a'和'\0'
```

# 函数指针
1.将函数作为参数传递给另一个函数(函数不一定要真实存在)
```
void visit(void (*pf) (Item &))
其中visit是一个成员函数
pf是任意一个以Item & 为参数的函数
```

2.格式
```
返回值类型(*指针变量名)(参数类型列表)
(*pf) 与 pf 的作用效果一样
```

# 函数返回值
1.返回值一般不是引用，或者说，不能返回对局部变量的引用
如果返回的是函数内声明的变量的引用，那么这个变量会在函数调用后被消除，导致引用指向一个不存在的对象

如果返回的是函数内声明的变量，那么程序会创建一个变量的副本来返回在这个变量被消除之前

# ostream
1.object
包括 cout cerr等

2.重载 << 
```
如果需要访问类的private成员，要将重载函数设为friend
如果没有friend，即认为他是成员函数
则需要 s << cout 
而不是 cout << s
```
# New and Delete
```
str = new char [1];
str = new char;
两者的效果相同，但是前者能够
delete [] str;
(delete [] 兼容被 new [] 分配的指针和空指针)

str = new char[1];
str[0] = '\0';
<==>
str = 0;   // sets str to the null pointer
str = nullptr;     // C++11 null pointer notation
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
