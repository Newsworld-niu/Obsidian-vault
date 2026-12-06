---
categories:
  - "[[Problems]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
source: "CS61A 3. Trees"
topics:
  - "[[Trees]]"
  - "[[Python]]"
status: review
created: 2026-08-15
updated: 2026-08-15
error_types:
  - 状态管理出错
mastery: 3
last_reviewed:
---

> [!question] Question
> ### Q6: Repeated
> implement `repeated`, which takes in an iterator `t` and an integer `k` greater than 1. It returns the first value in `t` that appears `k` times in a row. You may assume that there is an element of `t` repeated at least `k` times in a row.

```
def repeated(t, k): 
"""Return the first value in iterator t that appears k times in a row, calling next on t as few times as possible. 
>>> s = iter([10, 9, 10, 9, 9, 10, 8, 8, 8, 7]) 
>>> repeated(s, 2) 
9 
>>> t = iter([10, 9, 10, 9, 9, 10, 8, 8, 8, 7]) 
>>> repeated(t, 3) 
8 
>>> u = iter([3, 2, 2, 2, 1, 2, 1, 4, 4, 5, 5, 5]) 
>>> repeated(u, 3) 
2 
>>> repeated(u, 3) 
5 
>>> v = iter([4, 1, 6, 6, 7, 7, 8, 8, 2, 2, 2, 5]) 
>>> repeated(v, 3) 
2 """ 
assert k > 1
```

```
important:
1. the position of the next(t)    -> cant calling `next` too many times
2. how to count the continuous number(how to restart count)
3. to solve 2, how to record the last number
```

```
count = 0
last_val = None
while True:
	val = next(t)                      (* only next once)
	if last_val == val:
		count += 1
	else:
		last_val = val
		count = 1                      (* restart)
	if count == k:
	return val 
```

# Swap Elements
```
while start < end:
	s[start], s[end] = s[end], s[start]
	start += 1
	end -= 1
	
```



