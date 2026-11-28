---
categories:
  - "[[References]]"
areas:
  - "[[CS]]"
  - "[[Math]]"
topics:
  - "[[Markdown]]"
  - "[[LaTeX]]"
status: done
created: 2026-11-29
updated: 2026-11-29
---

# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6

**Bold**

*Italic*

- Bullet Item 1
- Bullet Item 2
	- Nested Item
	- 
- Bullet Item 3

1. Number one
2. Number two
3. Number three

`[[My First Note]]`

[Link Text](https://creadevlabs.com)

==Highlight Text==

~~Strikethrough~~

- [x] Checkbox
- [ ] Checkbox 2

Some text


> [!note]

> [!abstract] abstract, summary, tldr

> [!info] info

> [!todo]

> [!tip] tip, hint, important

> [!check] success, check, done

> [!question] question, help, faq

> [!warning] warning, caution, attention

> [!failure] failure, fail, missing

> [!danger] danger, error

> [!bug]

> [!example]

> [!quote] quote, cite

---

## 自定义 LaTeX 常用模板片段

### 分块矩阵

```latex
$\left(\begin{array}{cccc}A&B\\C&D\\ \end{array}\right)$
```

渲染效果：

$\left(\begin{array}{cccc}A&B\\C&D\\ \end{array}\right)$

### 分段函数

```latex
$|x| = \left\{\begin{array}{rl}-x & \text{if }x <0,\\ 0&  \text{if }x=0,\\ x& \text{if }x>0.\end{array}\right.$
```

渲染效果：

$|x| = \left\{\begin{array}{rl}-x & \text{if }x <0,\\ 0&  \text{if }x=0,\\ x& \text{if }x>0.\end{array}\right.$

### 普通矩阵

```latex
$\left(\begin{array}{cccc}x_{11}&x_{12}&\ldots&x_{1n}\\x_{21}&x_{22}&\ldots&x_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ x_{n1}&x_{n2}&\ldots&x_{nn}\\ \end{array}\right)$
```

渲染效果：

$\left(\begin{array}{cccc}x_{11}&x_{12}&\ldots&x_{1n}\\x_{21}&x_{22}&\ldots&x_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ x_{n1}&x_{n2}&\ldots&x_{nn}\\ \end{array}\right)$

### 求和符号(有上下标)

```latex
$$\sum_{k=0}^{n}{u_k}$$
```

渲染效果：

$$\sum_{k=0}^{n}{u_k}$$

### 求和符号（无上下标）

```latex
$\sum{M_n}$
```

渲染效果：

$\sum{M_n}$

### 行列式(普通矩阵)

```latex
$\begin{vmatrix}x_{11}&x_{12}&\ldots&x_{1n}\\x_{21}&x_{22}&\ldots&x_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ x_{n1}&x_{n2}&\ldots&x_{nn}\\ \end{vmatrix}$
```

渲染效果：

$\begin{vmatrix}x_{11}&x_{12}&\ldots&x_{1n}\\x_{21}&x_{22}&\ldots&x_{2n}\\ \vdots&\vdots&\ddots&\vdots\\ x_{n1}&x_{n2}&\ldots&x_{nn}\\ \end{vmatrix}$

### 行列式（分块矩阵）

```latex
$\begin{vmatrix}A&B\\C&D\\ \end{vmatrix}$
```

渲染效果：

$\begin{vmatrix}A&B\\C&D\\ \end{vmatrix}$
