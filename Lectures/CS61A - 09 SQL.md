---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
order: 9
chapter: "9. SQL"
topics:
  - "[[SQL]]"
status: learning
created: 2026-08-30
updated: 2026-08-30
last_reviewed:
---

# Convention
```
除法默认是整数除法
```
# 筛选
```
WHERE       先筛选后分组(筛选原始数据行)
HAVING      先分组后筛选(筛选聚合后的组)
```

# 分组
```
GROUP BY (可以有多个参数)
GROUP BY 后，每个不同的分组值对应一组
SELECT 最终通常为每一组输出一行
```

# Aggregate Functions(返回的是一整行?)
```
MIN
MAX
AVG
COUNT: 多少行 (COUNT(*))
		COUNT(distinc column) 不同值
SUM: 
		SUM(distinc column)
```

# DESC and ASC
```
DESC descending 降序
ASC  ascending  升序
ORDER BY fur DESC, height ASC

fur 按照降序排列
fur 相同 height 升序排列
```

---

参考资料：[[CS61A-SQL-BASIC-KNOWLEDGE.pdf]]

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
