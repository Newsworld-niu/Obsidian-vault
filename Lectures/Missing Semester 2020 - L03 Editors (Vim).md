---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[MIT Missing Semester]]"
order: 3
chapter: "2020 Lecture 3"
topics:
  - "[[Vim]]"
status: learning
created: 2026-05-13
updated: 2026-05-13
last_reviewed:
---

## vim：
常态下 normal mode
	在文件之中切换

i     ->    insert mode
	输入文本

R(S-r)     ->    replace mode
	替换文本

v     ->   visual mode     (可视)

S-V(Shift + V)         ->       -line     (可视 行)

C-V      ->    -block      (可视 块)

: (S- ; )        ->      command line mode

(esc)   -> normal mode
```
Ctrl + V
^V
Ctrl-V
<C-V>
```

## vim 命令行指令
```
:q(quit)      退出current window(如果没有window，退出vim)
:qa(quit all)     退出所有window，包括vim
:w(write)      保存文件
:help   +主题     给出帮助文档
	:help :w      打开:w命令的帮助文档
		:前缀表明是一个Ex命令(命令行模式下执行的指令)
	
	:help w       打开w移动的帮助文档
		无冒号，普通模式下的操作
```

## vim 的接口是一种编程语言
Vim的界面本身是一个程序语言
键入操作本身是命令，而这些命令可以自由组合
这使得移动和编辑更加高效

## 移动
```
基本移动：HJKL (左，下，上，右)  箭头的上下左右也可以，但不推荐
词     w：下一个词       b：词头(beginning)    e：移动到词末(end)
行     0：行初          $: 行末    ^: 第一个非空格字符
翻页    ^U: 上翻            ^D: 下翻
文件     gg: 文件头          G: 文件尾
屏幕     L: 屏幕底部     M: 屏幕中间    H: 屏幕顶部
查找     f{字符}    查找在本行的{字符}                   find
		F{字符}    向前查找在本行的字符(以光标位置为准)
		t{字符}    查到在本行的{字符}(前一个)     to (jump to)
		T{字符}    向前查找在本行的字符(跳到该字符后一个)
```

## 编辑
```
i          插入模式
o\O        进入插入模式并在光标下\上插入新行
d{移动命令}    删除{移动命令}       delete
		dw    删除词
		d$    删除到行尾
		d0    删除到行头
		de    删除到词的末尾
		dd    删除行

c{移动命令}     改变{移动命令}        change
		ce     改变到词末尾(删除到词末尾并进入插入模式)
		cc     删除该行并进入插入模式

x     删除字符(dl)
s     替换字符(删除该字符并进入插入模式)(xi)
r{字符}     将光标位置字符替换为{字符}
u       撤销
^r      redo
y     copy 复制
yy      复制这一行
yw      复制单词
p     paste 粘贴

进入visual mode，可以成块的选择文本
v       光标移动选择
V       (可视行)每次都是选择一行(虽然光标可能在那一行里面移动)
^v      (可视块)类鼠标操作
```

## 计数
```
4j       向下移动四行
3e       向后移动3个词
7dw      删除7个单词
```

## 修饰语
```
可以用修饰语改变名词的意义
修饰语有 "i" 表示内部或在内         
"a"表示周围     (around)
ci(      改变当前括号内的内容          删除当前括号内的内容并进入插入模式
ci[      改变当前方括号内的内容
da[     删除方括号内的内容，包括方括号本身
%        将光标移动到左右括号处
```

```
G      文件末尾
gg     文件开头
o      向下打开一个新行
O      向上打开一个新行
/ + 字符     搜索字符
n   下一个符合要求的字符(如果已经是最后一个，回到第一个)
$     行末尾
.     重复上一个打印
```

## 插件
### 模糊文件搜索(ctrlp)
在vim界面^ p

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
