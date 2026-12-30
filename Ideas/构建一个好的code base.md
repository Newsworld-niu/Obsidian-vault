---
categories:
  - "[[Ideas]]"
project:
  - "[[paseo]]"
status: idea
created: 2026-12-29
updated: 2026-12-29
---

构建一个好的code base
1.agent-friendly architecture, 严格的, 构建功能的方式
e.g. 对功能分类, 这样agent不需要到处grep?(feature map)
有约定俗成的好方式, 就不要照搬现有的模式?
编译器强制约束(Rust)
2.agent喜欢走捷径 -> 把捷径就做成最好的方式(第一条)

3.static analysis
1.对观察到的坏模式做lint

4.rules/bugbot
5.style guide
事实上, 只有3, 4, 5 -> 还是会写出垃圾
agent 会forget
投入更多时间到强制执行的区域(1, 2)

与其每次在PR上读到同样的错误
为什么不写成lint, 或者干脆强制约束?



## 现在的问题

## 可能的做法
