---
categories:
  - "[[Problems]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[CLRS (Introduction to Algorithms)]]"
source: "CLRS Chapter 2.1"
topics:
  - "[[Sorting]]"
  - "[[Algorithms]]"
status: review
created: 2026-04-21
updated: 2026-04-21
error_types:
  - 状态管理出错
  - 边界与细节
mastery: 3
last_reviewed:
---

# Ex 2.1

2.1-1
从第二个数开始，与前面的数进行比较，直到找到第一个比它小的数，插入到它后面，并将它后面的数往后移一位

2.1-2
```
for j = 2 to A.length - 1
	key = A[j]
	i = j - 1
	while i > 0 and A[i] < key
		A[i+1] = A[i]
		i = i - 1
	A[i+1] = key
```
answer:
思路：
从第一个值开始，找到其后的最小值，放到前面来


2.1-3
```
key = v
for j = 1 to A.length
	if A[j] = key
		return j
return NIL
```

2.1-4
问题：A，B各代表一个n位2进制整数，求C，使得C代表的是A和B相加得到的n+1位2进制整数
```

for j = 1 to n
	C[j] = A[j] + B[j]
	if C[j] >= 2
		C[j] = C[j] % 2
		C[j+1] += 1
```

# Ex 2.2
2.2-1
n的三次方

2.2-2
选择排序（selection sort）
```
for j = 1 to length.A - 1
	key = A[j]
	for i = j + 1 to length.A
		if A[i] < key
			key = A[i]
	exchange A[j] with key

评价：依托，后续不方便交换，应该以index作为key
```
![[Pasted image 20260421225917.png]]



