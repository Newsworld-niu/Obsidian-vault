---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[MIT Missing Semester]]"
order: 2
chapter: "2020 Lecture 2"
topics:
  - "[[Shell]]"
status: learning
created: 2026-05-07
updated: 2026-05-07
last_reviewed:
---

```
变量赋值：
foo=bar     // not  foo = bar,在shell中使用空格起到分割参数的作用
访问变量数值：
echo $foo

双引号""定义的字符串会将变量值进行替换
单引号''是原义字符串，变量不会被转义

echo '$foo'      -> $foo
echo "$foo"      -> bar
echo "We are in $(pwd)"
```

```
将命令的输出赋值给变量
foo=$(pwd)
echo $foo     -> pwd的目录

foo=pwd
echo $foo      -> pwd
echo foo       -> foo
```

```
$0     正在运行的脚本名
$1
..
$9     脚本的参数，其中$1是第一个参数，以此类推
```

```
$#      参数个数
```

```
$$     当前脚本的进程识别码
```

```
$@     所有参数
```

```
$_    上一条命令的最后一个参数

mkdir     test
cd $_
目录变为test
```

```
!!     完整的上一条指令，包括参数
当权限不够时，可以使用
sudo !! 再试一次
```

```
$?     前一个命令的返回值
echo "hello"
echo $?       ->    0      因为程序正常运行

true
echo $?   -> 0

false
echo $?    -> 1
```

```
||      or
&&      and

同一行的多个命令可以用 ; 分开
false ; echo "this will always print"
```

```
以上是命令替换
下面是进程替换
<(CMD) 执行CMD 并将结果输出到一个临时文件中，并将<(CMD)替换为临时文件名
```

```
grep     在文件中找字符串
grep foobar "$file"
```

```
> 重写，只保留最后一次的写入，会覆盖目标文件
>> 追加， 保留历史写入，新内容接在后面

2>       
2>>      都用于标准错误流，规则同上

grep foobar "$file" > /dev/null 2> /dev/null
# When pattern is not found, grep has exit status
# We redirect STDOUT and STDERR to a null register
```

```
shell 的通配(globbing)
用 ? 和 * 来匹配一个或任意个字符
例如，对于文件foo，foo1，foo2，foo10 和 bar
rm foo?    删除foo1，foo2
rm foo*    删除除了bar之外的所有文件
touch foo{,1,2,10}
```

```
{} 当你有一系列的指令，其中包含一段公共字串时，可以用花括号来自动展开这些命令

convert image.png image.jpg
convert image.{png,jpg}

mkdir foo bar
touch {foo,bar}/{a..j}
```

```
tldr too long didn't read    类似于man
tldr touch      展示主要使用方法(中文，有例子)
```

```
shellcheck    脚本
输出错误在哪
```

```
find 指定目录 -name 文件名  -type d   类型是目录
find . -name src      .代表当前目录
find . -name src -type d
find . -path '**/test/*/py' -type f      f: regular file
find . -mtime -1     前一天修改的文件
find . -name "*.tmp" -exec rm {} \;

rg ripgrep

```

```
ls -R   递归地展示目录结构（别在～内使用）
```

```
查找命令
history
CRTL + R
fzf
```

```
文件夹导航
autojump
tree
```

```
在Bash脚本中，函数变量默认是全局的
```

```
只有命令才需要用()括起来
$(pwd)
MARCO_DIR="$(pwd)"
$MARCO_DIR    不需要括号！

加双引号可以保留变量值中的空格和特殊字符(如*,?)，并防止单词分割和路径名扩展
```

```
if 语句：
if [ condition ]; then
	
fi

fi 是if的“结束符”

while 语句：
while [ 条件 ]; do
	命令
done
```

```
echo "Hello"
这条输出直接写到了标准输出(STDOUT),而没有重定向到任何文件，所以会直接显示在终端上
```

```
>&2 复制文件描述符(将STDOUT指向STDERR)
2> file 将STDERR重定向到文件

command > all.log 2>&1 合并STDOUT和STDERR到同一个文件
先定向STDOUT，再将STDERR指向STDOUT
```

```
find . -type f -name "*.sh" -print0 | xargs -0 tar -cvzf archive.tar.gz
-print0 和 -0必不可少

xargs能将标准输入中的内容作为参数
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
