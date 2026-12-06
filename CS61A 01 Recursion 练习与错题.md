---
categories:
  - "[[Problems]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
source: "CS61A 1. Recursion"
topics:
  - "[[Recursion]]"
  - "[[Python]]"
status: review
created: 2026-08-01
updated: 2026-08-01
error_types:
  - 代码骨架写不出
  - 语言语义不清
mastery: 3
last_reviewed:
---

## Basic Error

```
None can be arguments but need to notice the conditions
x is None (right)
x == None (error)
```

---

## Exercise

> [!question]
> Q6: Karel the Robot
>
> [Karel the robot](https://compedu.stanford.edu/karel-reader/docs/python/en/chapter1.html) starts in the corner of an `n` by `n` square for some unknown number `n`. Karel responds to only four functions:
>
> - `move()` moves Karel one square forward if there is no wall in front of Karel and errors if there is.
> - `turn_left()` turns Karel 90 degrees to the left.
> - `front_is_blocked()` returns whether there is a wall in front of Karel.
> - `front_is_clear()` returns whether there is no wall in front of Karel.
>
> Implement a `main()` function that will leave Karel stopped halfway in the middle of the bottom row. For example, if the square is 7 x 7 and Karel starts in position (1, 1), the bottom left, then Karel should end in position (1, 4) (three steps from either side on the bottom row). Karel can be facing in any direction at the end. If the bottom row length is even, Karel can stop in either position (1, `n // 2`) or (1, `n // 2 + 1`).
>
> **Important** You can only write `if` or `if`/`else` statements and function calls in the body of `main()`. You may not write assignment statements, def statements, lambda expressions, or while/for statements.

> [!note]
> 只能用 if  or if / else, 说明最好往递归的角度去思考这个问题
> 剩下的关键是怎么运用递归(这道题也告诉我们递归不一定需要有递降或递增的元素)
> 递归真正的关键点是有一个能够停下来的地方

```
def main():
	if front_is_clear():
		move()
	
		if front_is_clear():
			move()
			main()
			move()
		else:
			turn_left()
			turn_left()
	
	else:
		turn_left()
		turn_left()
```

> [!note]
> 在这里运用的关键一步是: 走两步就返回一步
> 同时告诉我们递归最关键的一点是有能停下来的地方


下面一道题和上面的题有类似的解法(走二返一)
> [!question]
> ### Q1: Swipe
> Implement `swipe`, which prints the digits of argument `n`, one per line, **first backward then forward**. The left-most digit is printed only once. **Do not use `while` or `for` or `str`.** (Use recursion, of course!)

```
def swipe(n): 
"""Print the digits of n, one per line, first backward then forward.

 >>> swipe(2837) 
 7 
 3 
 8 
 2
 8 
 3 
 7 
 """ 
 if n < 10: 
	 print(n) 
 else: 
	 print(n % 10) 
	 swipe(n // 10) 
	 print(n % 10)
```


![[Pasted image 20260801214610.png]]
solution:
![[Pasted image 20260801214717.png]]
![[Pasted image 20260801214731.png]]

```
在做的过程中联想到count_partitions的问题, 但其中也有部分不同
1. 没有给出最大的分割大小, 所以我们需要一个辅助函数来接受两个参数
   当前总额和纸币面额
2. 纸币总额并不是线性变化, 所以需要为了得到下一个分割, 需要next_smaller_dollar
```

这是从大往小了进行分割, 考虑的是是否有最大的那个分割, 并往下递推
但同时也可以从小往大进行分割, 不过这却卡住了我很长一段时间, 明明逻辑应该是一样的

![[Pasted image 20260801215510.png]]
![[Pasted image 20260801215530.png]]

```
原因可能在于
1. 还是用一开始的逻辑来尝试反推
2. 尝试改进并换个方法后还是思路不对, 发现还是必须要用一开始的逻辑
   
改进:
1. 一开始的逻辑还是有可取之处的
2. 只不过逻辑上需要倒过来, 从最小的开始考虑有没有
```

```
Eg:
1
12
123
12
1

123
12
1
12
123

这两者也有相似之处, 只是在实现的过程中有细微的差别, 与上面的题类似
```

最后是用lambda实现的无名函数的递推, 稍微学习一下即可
![[Pasted image 20260801221851.png]]
