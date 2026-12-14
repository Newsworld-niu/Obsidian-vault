---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[MIT Missing Semester]]"
order: 4
chapter: "2020 Lecture 4"
topics:
  - "[[Regex]]"
  - "[[Shell]]"
status: learning
created: 2026-05-20
updated: 2026-05-20
last_reviewed:
---

# 正则表达式
```
.              除换行符之外的“任意单个字符”
*              匹配前面字符零次或多次
+              匹配前面字符一次或多次
[abc]          匹配a，b，c中的任意一个
(RX1|RX2)      任何能够匹配RX1或RX2的结果
^              行首
$              行尾
```

例子：
`echo 'abcabbc' | sed -E 's/(ab)*//g'` 
输出结果 `cbc`

1.sed  (stream editor) 流编辑器
常用于
	替换
	删除
	文本处理

2.-E    开启扩展正则表达式
这样，可以直接使用 `()` , `?`
`a?` 匹配零次或一次

3.sed的替换语法
`s/原模式/替换内容/选项`
在这里，替换的内容是 ` `
g 代表全局替换(global), 即替换掉每一个出现的字符
如果没有g 则默认替换每一行中的第一个匹配
(就算有g，也只是当前行中的所有匹配)
(因为，sed默认一次处理一行)

4.`*` 意为匹配前面字符零次或多次
例如
`df`和`(ab)` 就匹配了零次

在上述例子中，有无`*`皆可，但运行模式不一样
```
echo 'abababc' | sed -E 's/(ab)//g'
echo 'abababc' | sed -E 's/(ab)*//g'

第一个找到ab 然后删除，再找到下一个ab，继续删
第二个找到ababab，全部删除
```

5.Vim中的全局替换
```
:%s/old/new/g

%  整个文件
s  substitude 替换
g  一行中的全部匹配
```

6.注意 `*` 和 `+` 是贪婪的，也就是说，他们会匹配尽可能多的文本
```
sed 's/.*Disconnected from //'
如果这句话里面有两个Disconnected from，他们会匹配后面一个，导致第二个以前的所有内容都被 替代
```

7.`[^ ]` 取反字符集
```
[abc] 意为匹配a，b，c中的任意一个
[^abc] 意为匹配除了a, b, c 以外的任意字符

[^ ]  意为匹配非空字符
[^ ]+ 意为匹配连续的非空字符

特别注意
^abc      表示以abc开头
```

8.capturing group  (捕获组)
```
意指用 () 围起来的内容
不仅会参与匹配
还会记住匹配的内容

group有两个作用
一个是分组：(ab)*
一个是捕获：(注意： 第零个捕获组是整行内容)

例子
sed -E 's/([0-9]+)-([0-9]+)/\2-\1/'
输入123-456
输出456-123
```

9.转义字符 `\`
```
\ 改变后面字符原本的含义

例子
3.14   ->   3014, 3a14, 3x14 (. 代表任意字符)
想要原本的3.14
3\.14
\\     原本的 \

\ 还有另外一个作用：引入特殊功能
\d+   等价于 [0-9]+
\s+   空格/tab/换行符等空白字符

\ 另一个作用：反向引用
([a-z])\1
\1 表示第一个捕获组的内容

双重转义
"\\n"
第一个\ 代表字符串
第二个\ 代表正则
```

10.\w alphanumeric
```
\w 
[A-Za-z0-9_]
```

11.重复
```
\w{3} 匹配3次
\w{1,3} 匹配至少一次，至多三次
[wxy]{5}
.{2,6}
```

12.特殊字符
```
\s    space
\t    tab
\n    new line
\r    return
\S    非space字符
\D    非digit字符
\W    非alphanumeric字符
```

13.nested groups
```
(IMG(\d+))\.png
```

14.condition
`|` 或者
`(?=.*A)(?=.*B).*` 同时出现A和B，但不知道顺序
`(?=.*A)` 表示后面某处要有A

15.单词边界
```
\b      要求一边是“单词字符”，一边是“非单词字符”或字符串开头/结尾
		单词字符指\w

\bcat\b  cat 前面不能是字母/数字/下划线
		 cat 后面不能是字母/数字/下划线

```

16.限制
```
sed      默认输出所有行，不管有没有匹配成功
-n       不要输出所有行
p        只输出匹配成功的行

sed -En 's/.*a.*a.*a.*([^s])$/\1/p' < words
```
# sort (对输入数据进行排序)
`uniq -c`会把连续出现的行折叠为一行并使用出现次数作为前缀
`sort -n`会按照数字顺序对输入数据进行排序 ( `2` < `10`)
默认情况是按照字典序排序 (逐个字符的比较  `2` > `10`)
`-k1,1`则表示"仅基于以空格分割的第一列进行排序"
`,n` 部分表示"仅排序到第n个部分" 默认情况是到行尾

```
ssh myserver journalctl
 | grep sshd
 | grep "Disconnected from"
 | sed -E 's/.*Disconnected from (invalid |authenticating )?user (.*) [^ ]+ port [0-9]+( \[preauth\])?$/\2/'
 | sort | uniq -c
 | sort -nk1,1 | tail -n10
```

如果希望获得登录次数最少的用户，可以把 `tail` 换成 `head` 或者 使用 `sort -r` 来进行倒序排序
(默认是升序排序)

# awk (另一种编辑器)
awk 其实是一种编程语言
awk 接受一个模式串(可选)和一个代码块，指定当模式匹配是该做什么操作
默认的模式串匹配所有行
在代码块中 `$0` 代表整行内容，`$1` - `'$n` 代表一行中的 `n` 个域
域的分割基于 `awk` 的域分割符(默认是空格，可以通过 `-F`修改)

```
awk '{print $2}'     对每一行文本，打印第二部分内容
awk '$1 == 1 && $2 ~ /^c[^ ]*e$/ {print $2 }' | wc -l
```

{...} 前面的内容是 awk 的匹配模式串
`wc -l` 统计输出结果的行数

# 数据分析
`paste -sd+` 把多行内容合并为一行，并用+连接
`paste` 把多行文本按列或按分隔符拼接起来，默认用Tab连接
`-s` 表示serial，把所有行串起来
`d+` 表示delimiter，用+作分隔符

`bc -l` 是计算机程序
`-l` 表示加载数学库，支持小数，高精度运算以及 `sqrt()` `s()` `c()` 等函数

`paste -sd+ | bc -l` 

# R(一种编程语言，擅长数据分析和绘图)
```
ssh myserver journalctl
 | grep sshd
 | grep "Disconnected from"
 | sed -E 's/.*Disconnected from (invalid |authenticating )?user (.*) [^ ]+ port [0-9]+( \[preauth\])?$/\2/'
 | sort | uniq -c
 | awk '{print $1}' | R --slave -e 'x <- scan(file="stdin", quiet=TRUE); summary(x)'
```

`summary` 可以打印某个向量的统计结果

如果希望绘制一些简单的图标，`gnuplot` 是很好的工具
```
ssh myserver journalctl
 | grep sshd
 | grep "Disconnected from"
 | sed -E 's/.*Disconnected from (invalid |authenticating )?user (.*) [^ ]+ port [0-9]+( \[preauth\])?$/\2/'
 | sort | uniq -c
 | sort -nk1,1 | tail -n10
 | gnuplot -p -e 'set boxwidth 0.5; plot "-" using 1:xtic(2) with boxes'
```

# 利用数据整理来确定参数
`xargs` 把标准输入里面的内容转化为后面命令的参数
```
rustup toolchain list | grep nightly | grep -vE "nightly-x86" | sed 's/-x86.*//' | xargs rustup toolchain uninstall
```

# Wrangling binary data
```
ffmpeg -loglevel panic -i /dev/video0 -frames 1 -f image2 -
 | convert - -colorspace gray -
 | gzip
 | ssh mymachine 'gzip -d | tee copy.jpg | env DISPLAY=:0 feh -'
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
