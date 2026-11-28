---
categories:
  - "[[Concepts]]"
areas:
  - "[[Algorithm]]"
course:
  - "[[MIT 6.006]]"
aliases:
  - "AVL 相关内容"
topics:
  - "[[AVL Tree]]"
  - "[[Sequence AVL]]"
  - "[[Heap]]"
status: learning
created: 2026-11-22
updated: 2026-11-22
---

# 学习笔记：AVL 树、序列 AVL 与 Heap

## 一、AVL 的 Rotation（旋转）

旋转是 AVL 树在插入或删除后恢复平衡的基本操作。

**左旋**：对节点 $x$ 左旋，设其右孩子为 $y$。
1. $y$ 接替 $x$ 的位置
2. $x$ 成为 $y$ 的左孩子
3. $y$ 原来的左子树成为 $x$ 的右子树

**右旋**：对节点 $x$ 右旋，设其左孩子为 $y$。
1. $y$ 接替 $x$ 的位置
2. $x$ 成为 $y$ 的右孩子
3. $y$ 原来的右子树成为 $x$ 的左子树

> 补充：AVL 的平衡条件是任意节点左右子树高度差不超过 1：
>
> $$|h(\text{left}) - h(\text{right})| \le 1$$
>
> 旋转只改变常数个指针，所以单次旋转是 $O(1)$。旋转后需要自底向上更新受影响节点的高度（以及 size）。

---

## 二、Sequence AVL Tree（序列 AVL 树）

### 1. 核心思想
节点按元素在序列中的位置组织，不要求节点之间有大小关系。

- 普通 BST 要求：

$$\text{node.left} \le \text{node} \le \text{node.right}$$

- Sequence AVL **不要求**上述性质，只要求：**中序遍历的顺序必须和原序列的位置一致**。

### 2. 维护 size
每个节点维护以它为根的子树大小：

$$\text{size}(node) = 1 + \text{size}(node.left) + \text{size}(node.right)$$

### 3. 按索引查找第 $k$ 个元素
把 $k$ 与左子树的 size 比较即可。设 $s = \text{size}(node.left)$：

$$
\begin{cases}
k < s, & \text{去左子树找第 } k \text{ 个}\\
k = s, & \text{当前节点就是答案}\\
k > s, & \text{去右子树找第 } k - s - 1 \text{ 个}
\end{cases}
$$

（三种情况的具体写法是在笔记基础上的展开。）每次下降一层，树高为 $O(\log n)$，所以总时间复杂度为：

$$O(\log n)$$

### 4. 为什么用 size 而不用索引当 key
- 若以索引为 key，每次插入都可能要改变后面所有元素的索引，代价很高。
- 用 size 则只需改变路径上祖先节点的 size。

**插入流程**：
1. 找到插入位置
2. 插入，并更新 parent（祖先）的 size
3. 通过 Rotation 维持 AVL 平衡

---

## 三、AVL 与 Heap 的辨析 

| | AVL | Heap |
|---|---|---|
| 逻辑结构 | 高度平衡的 BST | 满足堆序性质的完全二叉树 |
| 典型物理存储 | 节点 + 指针 | 数组 |
| 节点关系 | `node.left`、`node.right` | `left(i)`、`right(i)` |
| 构建时的调整 | 需满足 BST 和平衡条件 | 需满足堆序性质 |
| 是否必须创建新节点 | 通常会 | 不需要 |

**关键区别**：
- AVL 查找数据一般依赖 key，通过比较 key 的大小来查找。
- Heap 查找数据只需要数组索引。

> 补充：数组从 0 开始存储时，Heap 的下标关系为：
>
> $$\text{left}(i) = 2i + 1,\qquad \text{right}(i) = 2i + 2,\qquad \text{parent}(i) = \left\lfloor \frac{i-1}{2} \right\rfloor$$
>
> 最大堆的堆序性质为：
>
> $$A[\text{parent}(i)] \ge A[i]$$

---

## 四、总结

1. **Rotation** 是 AVL 维持平衡的基本操作，只改动常数个指针。
2. **Sequence AVL** 把 AVL 的“按 key 排序”换成“按序列位置排序”，靠维护 $\text{size}$ 实现 $O(\log n)$ 的按索引查找、插入和删除。
3. **AVL vs Heap**：二者都是二叉树，但 AVL 是指针结构、靠 key 比较查找；Heap 是数组结构、靠下标计算访问。