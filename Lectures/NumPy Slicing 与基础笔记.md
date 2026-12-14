---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
  - "[[Math]]"
course:
  - "[[Python 科学计算 (NumPy & Pandas)]]"
order: 1
chapter: "NumPy"
topics:
  - "[[NumPy]]"
  - "[[Python]]"
status: learning
created: 2026-08-31
updated: 2026-08-31
last_reviewed:
---

# Slicing
``` 
list   复制新列表                     return copy
array  切片后的 array 中的元素指向原列表 return view
a[0:3, 1] 用逗号分隔 表示 matrix 的 raw 和 column
```

# Array Attributes
```
ndim        shape         size       dtype(arrays are homogeneous)
```

# Create Basic Array
```
zeros         ones     empty(填入随机数, 而不是空)       arange(类range)       linspace(spaced linearly)

默认都是float, 除非指定dtype
np.arange(2, 9, 2)
np.linspace(0, 10, num = 5) [0, 2.5, 5, 7.5, 10]

```

# Adding, Removing, Sorting
```
sort
concatenate
```

# Reshape
```
reshape()
arr.
np.
```

# Adding a newaxis
```
np.newaxis
a = np.arange(1, 7)
row_vector = a[np.newaxis, :]
column_vector = a[:, np.newaxis]

在 Numpy 中
最后一个数字代表 column
倒数第二个数字代表 raw

np.expand_dims
np.expand_dims(a, axis=1) column    (6, 1)
np.expand_dims(a, axis=0) raw       (1, 6)
```

# Indexing
```
a = np.array([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])
print(a[a < 5])
five_up = a[a >= 5]
print(a[five_up])
& and
| or
```

# Create array from data
```
np.vstack()        np.hstack()
a1 = np.array([[1, 1],
               [2, 2]])

a2 = np.array([[3, 3],
               [4, 4]])

np.vstack(a1, a2)   (stack vertically)     (4, 2)
np.hstack(a1, a2)   (stack horizonally)    (2, 4)
```

```
np.hsplit() (竖着切)
x = np.arange(1, 25).reshape(2, 12)
np.hsplit(x, 3)     切成三份
[array([[ 1,  2,  3,  4],
         [13, 14, 15, 16]]), array([[ 5,  6,  7,  8],
         [17, 18, 19, 20]]), array([[ 9, 10, 11, 12],
         [21, 22, 23, 24]])]

np.hsplit(x, (3, 4))        在 third 和 fourth column 处切
  [array([[ 1,  2,  3],
         [13, 14, 15]]), array([[ 4],
         [16]]), array([[ 5,  6,  7,  8,  9, 10, 11, 12],
         [17, 18, 19, 20, 21, 22, 23, 24]])]

```

```
.view()     copy()
b1 = a.view() (shallow copy)     在numpy中, 函数和操作(切片等) 会尽可能返回view
b2 = a.copy() (deep copy)
```

# Basic Operations
```
array 的 * 和 / 都是对应元素的乘法和除法 而不是 matrix

.sum() (可以指定 axis)
b = np.array([[1, 1], [2, 2]])
b.sum(axis=0)
array([3, 3])

```

# Broadcasting
```
data = np.array([1.0, 2.0])
data * 1.6
array([1.6, 3.2])
```

# Operations
```
min max sum mean prod(product) std(标准差) cumsum(累积和)

data = np.array([[1, 2], [5, 3], [4, 6]])
data
array([[1, 2],
       [5, 3],
       [4, 6]])
data.max(axis=0)
array([5, 6])
data.max(axis=1)
array([2, 5, 6])

cumsum(b)[-1] may not equal to sum(b)
```

# Generate new array
```
ones zeros random

rng = np.random.default_rng()
rng.random(3)
rng.integers(5, size=(2, 4))    random integers between 0 and 4
rng.normal(np.random.normal)()     服从高斯正态分布
seed(随机种子): 确定伪随机数生成器的起点, 让随机结果能够重复出现
```

# Unique and Count
```
np.unique() (return_index=True return_counts=True axis=)
```

# Transposing and Reshaping
```
arr.reshape()
arr.transpose()
arr.T
```

# Reverse
```
np.flip() (axis= 或者指定某一列,行 参见 indexing)
```

# Reshaping and Flattening
```
.flatten()  copy
.ravel()    view
```

# Docstring
```
help(max)
不只是函数
arr = np.arange(6)
help(arr)
```

# Save and Load NumPy objects
```
np.save()       .npy file extension
np.savez()      save more than one ndarray
np.savetxt()    textfiles (.csv or .txt)
np.load()       .npy file extension
np.loadtxt()    textfiles

np.save('filename', a)
b = np.load('filename.npy')
```

# Quantile
```
np.quantile(a, q)
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
