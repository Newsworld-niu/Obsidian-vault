---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[MIT Missing Semester]]"
order: 1
chapter: "2020 Lecture 1"
topics:
  - "[[Shell]]"
status: learning
created: 2026-05-05
updated: 2026-05-05
last_reviewed:
---

1.在shell里空格分隔开不同的参数
```
echo
```

2.环境变量
就好像我们在编程中使用的变量一样
Shell 和 Bash 就像一个编程语言
环境变量会在你每次打开shell的时候重新设置

2.2 $PATH变量

3.绝对路径(Absolute Path)

4.相对路径(Relative Path)
```
pwd         (present working directory)
```

```
cd          (changing directory)
```

```
dot means the current directory
dot dot means the parent directory
父目录，包含当前目录的上一级目录
/user/bin
bin 是子目录，user 是bin 的父目录，根 / 是user 的父目录

cd ./home 在当前目录下的home directory
```

```
/bin/echo hello 
/bin/echo 是 echo命令的绝对路径，即直接调用位于/bin 目录下的echo程序

虽然shell内置了echo， 但使用绝对路径可以确保调用外部独立程序版本，避免与内置命令冲突
```

```
ls show the files in the current directory
ls ..  展示上级目录的文件
```

```
~ the home directory
cd ~ bring to the home directory
等于 cd /home/User
	cd $HOME
避免 cd ../../..
```

```
cd - 返回前面在的目录
```

```
ls -l    use a long listing format
```

```
missing:~$ ls -l /home
drwxr-xr-x 1 missing  users  4096 Jun 15  2019 missing

这个参数可以更加详细地列出目录下文件或文件夹的信息。首先，本行第一个字符 `d` 表示 `missing` 是一个目录。然后接下来的九个字符，每三个字符构成一组。 （`rwx`）. 它们分别代表了文件所有者（`missing`），用户组（`users`） 以及其他所有人具有的权限。其中 `-` 表示该用户不具备相应的权限。从上面的信息来看，只有文件所有者可以修改（`w`），`missing` 文件夹 （例如，添加或删除文件夹中的文件）。为了进入某个文件夹，用户需要具备该文件夹以及其父文件夹的“搜索”权限（以“可执行”：`x`）权限表示。为了列出它的包含的内容，用户必须对该文件夹具备读权限（`r`）。对于文件来说，权限的意义也是类似的。注意，`/bin` 目录下的程序在最后一组，即表示所有人的用户组中，均包含 `x` 权限，也就是说任何人都可以执行这些程序。

r：能够读取文件
w：能够添加，删除文件
x：可搜索权限,可运行权限

rw- 意味着能够读写文件，但不能运行文件 ，无法直接 ./文件名 运行
chmod +x 文件名      允许搜索，运行文件
```

```
mv:
1.修改文件名，如果目录没变的话
mv dotfiles.md foo.md
mv foo.md dotfiles.md

2.将一个文件移动到另一个目录
mv dotfiles.md /home/user

3.移动并重命名
mv dotfiles.md ../data.md     (移动到上级目录并重命名)

4.移动整个目录
mv my_file /tmp/    (将my_folder 移动到 tmp 内)
```

```
cp 接受两个参数，一个是你想copy的路径，一个是你想copy到的路径
cp dotfiles.md ../food.md
```

```
rm(remove),不能移动目录
rmdir 允许你remove一个空目录
```

```
mkdir    创建新目录
mkdir My Photo    创建一个My，一个Photo目录
mkdir "My Photo"   创建 My Photo 目录
```

```
man (展示manual page)
man ls
```

```
ctrl l 清除终端界面
```

```
< file 对程序输入file的内容


> file 将输出的内容存储在这个file里面
echo hello > hello.txt

重定向是 `< file` 和 `> file`。这两个命令可以将程序的输入输出流分别重定向到文件：

```

```
cat 打印文件的内容
cat hello.txt
cat < hello.txt
cat < hello.txt > hello2.txt 与cp类似
```

```
>>    追加内容
cat hello2.txt     -> hello
cat < hello.txt > hello2.txt          -> hello

cat < hello.txt >> hello2.txt
->hello
->hello
```

```
|      pipe character 将左边的内容作为右边内容的输入
tail -n1      输出最后一行
tail -n2      输出倒数两行

ls -l | tail -n1

ls -l | tail -n1 > ls.txt
```

```
sudo      (do as super)
根用户
sudo su     作为根用户运行接下来的程序

sudo echo 500 > brightness         报错
echo 500 | sudo tee brightness     正常
```

```
echo #!/bin/sh > file         错 #代表注释，！即使被双引号包裹也有特殊含义

echo '#!/bin/sh' > file      right
```

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
