---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
order: 2
chapter: "2. Sequence"
topics:
  - "[[Python]]"
  - "[[Sequences]]"
status: learning
created: 2026-08-10
updated: 2026-08-10
last_reviewed:
---

# 序列解包(sequence unpacking)
```
pairs = [[1,2], [3, 4], [5, 6]]
for x, y in pairs:
	if x == y:
		
等价于
for pair in pairs:
	x = pair[0]
	y = pair[1]
	if x == y
```

要求:
1. 外层必须可迭代
2. 外层中每个元素必须可解包
3. 每个元素通常必须恰好有两个值


# Ranges
```
range(-2, 2) -> -2, -1, 0, 1

length: ending value - starting value 
Element selection: starting value + index
```

注意⚠️: range 不是 list
```
list constructor
list(range(-2, 2)) -> [-2, -1, 0, 1]
range(4) -> starting value is 0

list(range(-2)) -> [] 空列表
```

Convention
```
def cheer():
	for _ in range(3):
		print("hello")
```

```
r = range(3, 6)
[r[0], r[2]]
[3, 5]
```

# 列表推导式(list comprehensions)
```
odds = [1, 3, 5, 7, 9]
[x + 1 for x in odds] 与 lambda 有类似之处
[x for x in odds if 25 % x == 0]

Remember list(range(1, -2)) -> []
```

# Slice
```
s[1:] slice from index 1 to the end
odds = [3, 5, 7, 9, 11]
s[1:3] = [5, 7] = [odds[i] for i in list(range(1, 3))]     切片和range的范围有同样的规则

```

# Round
```
x is perfect square
sqrt(x) == round(sqrt(x))
```

# Performing Container Values (bulit-in functions)
## sum
```
sum(iterable[, start])     start 默认是 0

sum([2, 3, 4]) = 9
sum(['2', '3', '4'])    -> error
sum([2, 3, 4], 5) = 9 + 5
sum([[2, 3], [4]], []) = [2, 3, 4]
```

## max
```
max(iterable[, key=function]) 
max(a, b, c, ...[, key=function])

max(range(5)) = 4
```

## all
```
all(iterable)  -> bool

bool(x) True(all)              -> True 
empty                          -> True
bool('hello')                  -> True
bool('')                       -> False
```

# Strings
```
String is Sequence

city = 'Berkeley'
len(city)           -> 8
city[3]             -> 'k'   (String!)
'here' in 'Where's John'      -> True
[2, 3, 4] in [2, 3, 4, 5]     -> False
```

# Dictionaries
## Basic
```
numerals = {'I': 1, 'V': 5, 'X': 7}

numerals['V']
```

```
Dictionaries are sequences

numeral.values()      -> not list but sequences
sum(numeral.values())
list(numeral.values())

key cant be list or dictionaries
```

## Comprehensions
```
{<key exp>: <value exp> for <name> in <iter exp> if <filter exp>}


```


# Int and Floating

```
Int 不会近似
Floating 会做近似(有限截断)

两个 Int 相除 -> Floating
>>> 1 / 3
0.3333333333333333

>>> 1 / 3 == 0.333333333333333312345
True
```

# Knowledge
## any
```
any: 判断一组条件是否至少有一个为真
any([False, False, True])
any(word in words for word in subject)       (word in words -> bool)
```

## zip
```
zip: 将多个序列中相同位置的元素配对(zip 会在较短序列结束时停止)

typed_words = ['I', 'like', 'cats', 'today']
source_words = ['I', 'like', 'cats']
list(zip(typed_words, source_words))
[
    ('I', 'I'),
    ('like', 'like'),
    ('cats', 'cats')
]
```

## sum
```
sum(condition for ...)

Python中, bool值也可以当作整数
True -> 1
False -> 0

correct = sum(
    typed_word == source_word
    for typed_word, source_word
    in zip(typed_words, source_words)
)
```

```
sum(iterable, start)
```
## min
```
min(items, key=function)

min(words, key=len)

平局时, 返回第一个出现的元素

closest = min(
    word_list,
    key=lambda word:
        diff_function(typed_word, word, limit)
)
```

## enumerate
```
在遍历序列时, 同时返回元素索引和元素本身
for word_index, word in enumerate(words): 

list(enumerate(words))
[
    (0, 'Just'),
    (1, 'have'),
    (2, 'fun')
]

默认从0开始
enumerate(words, start=1)   -> 1 开始
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
