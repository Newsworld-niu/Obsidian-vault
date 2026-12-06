---
categories:
  - "[[Problems]]"
areas:
  - "[[CS]]"
course:
  - "[[MIT Missing Semester]]"
source: "Missing Semester 2026 L02"
topics:
  - "[[Shell]]"
  - "[[CLI]]"
status: review
created: 2026-05-23
updated: 2026-05-23
error_types:
  - 语言语义不清
  - 边界与细节
mastery: 4
last_reviewed:
---

1.特殊命令 `--` 告诉命令: 后面的内容不要再当作选项解析了, 都当作普通参数
`touch -- -myfile` 
加 `--` 的原因是文件名 `-myfile` 是以 `-` 开头的
而很多命令会把以 `-` 开头的东西当成选项
想要在不使用 `--` 的情况下把它删掉, 加路径前缀
`rm ./-myfile` 这里的 `./-myfile` 表示当前目录下的文件
因为它不是直接以`-` 开头, 而是以 `./` 开头,所以不会被当作选项

2.
在 `.sh` 文件中, 开头一般写`#! /bin/bash`
这叫 `shebang` ,它告诉系统用哪个解释器运行这个脚本

使用文件时, 如果文件不在本目录下, 一定要加路径

`source` 能把函数加载到当前shell
`source ~/marco.sh` 能把 `marco.sh` 里面的函数加载到当前Shell

改进:
`echo $(pwd) > ~/road.txt`
1.`echo "$(pwd)" > ~/road.txt`  `$(pwd) 最好加引号, 避免路径里有空格时出问题`
2.`pwd > "$HOME/road.txt"` 这样写最好

cd ~/road.txt
`road.txt 是一个文件, 不是目录. cd 只能进入目录`

应该读取 `road.txt` 里面保存的路径, 然后 `cd` 到那个路径 
1.`cd "$(cat "$HOME/road.txt")"`
