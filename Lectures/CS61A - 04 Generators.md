---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[UCB CS61A]]"
order: 4
chapter: "4. Generators"
topics:
  - "[[Python]]"
  - "[[Generators]]"
status: learning
created: 2026-08-16
updated: 2026-08-16
last_reviewed:
---

# Generator (difference)
```
def differences(t):      t -> iterator
	last_val = next(t)
	for x in t:
		yield x - last_val
		last_val = x
```


