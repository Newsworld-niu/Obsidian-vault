---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[MIT Missing Semester]]"
order: 12
chapter: "2026 Lecture 2"
topics:
  - "[[Shell]]"
  - "[[CLI]]"
status: learning
created: 2026-05-22
updated: 2026-05-22
last_reviewed:
---

# 参数 (Arguments)
Shell程序在执行时会接受一个参数列表
在Shell中，参数本质上就是纯字符串，由程序决定怎么解析这些字符串
`ls -l folder/` 实际上是在运行 `/bin/ls` 这个程序
并给他传了一组参数 `['-l', 'folder/']` 

在Shell脚本内部，可以通过特殊语法访问这些参数
`$1` 访问第一个参数 `$2` 到 `$9` 以此类推 `$@` 以列表形式访问所有参数
`$#` 获取参数个数     `$0` 是程序本身的名称

对于大多数程序，参数通常由 `选项(flags)` 和 字符串组成
选项的特征是前面带有 `-` 或者 `--` 它们通常是可选的，用于改变程序行为

长名称双横线选项 `--all` 和单字母单横线选项 `-a` 很多情况下两种方式等价
如 `ls -all` 和 `ls -a` 结果相同
单横线选项通常可以合并 `ls -l -a` 和 `ls -la` 也等价 选项顺序通常也无所谓
`ls -la` 和 `ls -al` 效果一样
还有一些常用命令 `--help` `--version` `--verbose`

CLI  程序支持传入不定数量的同类型参数
此时命令会对每个参数执行相同的操作
```
mkdir sors
mkdir docs
mkdir sors docs
```


通配符扩展
最常见的通配模式包括
`*` 匹配零个或多个任意字符
`?` 恰好匹配一个字符
`{}` 将逗号分隔的一组模式展开成多个参数
```
touch folder/{a,b,c}.py
touch folder/a.py folder/b.py folder/c.py

mv *{.py,.sh} folder    移动所有.py .sh 文件
```

# 流(Streams)
当执行下列程序管道时
`cat myfile | grep -P '\d+\' | uniq -c`
可以看到，`grep` 在同时和 `cat` `uniq` 两个程序通信
一个重要的观察是这三个程序是并行启动的
也就是说，Shell 并不是先执行 `cat` 再执行 `grep` 最后执行 `uniq`
而是三个程序会一起启动
Shell 把 `cat` 的输出接到 `grep` 的输入，再把 `grep` 的输出接到 `uniq` 的输入
使用管道运算符 `｜` ，Shell 操作的就是从前一个程序流向后一个程序的数据流
Shell 会先创建所有进程并连接好他们的流
(输入 `ps` 可以查看当前运行的程序)

每个程序都有一个输入流 `stdin(standard input)` 使用管道时，stdin 会自动连接
在脚本中，很多程序还接受 `-` 作为文件名，表示从 stdin 中读取
```
# 当数据从管道传输时，以下是等价的
echo "hello" | grep "hello"
echo "hello" | grep "hello" -
```

类似地，每个程序还有两个输出流 `stdout` 和 `stderr` 
stdout 是最常见的输出，也是默认会通过管道传递给下一个命令的
stderr 是另一条流，程序用它输出警告和其他问题信息
这些内容不会被管道中的下一个命令当作正常数据处理

Shell 提供了专门的语法重定向这些流
```
# 将标准输出(stdout)重定向到文件(覆盖)
echo "hello" > output.txt

# 将标准输出(stdout)重定向到文件(追加)
echo "hellp" >> output.txt

# 将标准错误(stderr)重定向到文件
ls foobar 2> errors.txt

# 将标准输出和标准错误同时重定向到同一个文件
ls foobar &> all_outputs.txt

# 从文件中重定向标准输入(stdin)
grep "pattern" < input.txt

# 通过重定向到 /dev/null 来丢弃输出
cmd > /dev/null 2>&1

2>&1 将标准错误重定向到和标准输出同一个地方
```

# Environment variables
在 bash 里，给变量赋值写成 `foo=bar` ，读取变量值用 `$foo` 
注意 `foo = bar` 是非法的，因为Shell会解析成调用程序 `foo` ，并传入参数 `['=', 'bar']` 
在Shell中，空格的作用就是分隔参数
Shell 变量没有类型，本质上都是字符串
还要注意，单引号和双引号不能互换
`'` 包起来的是字面量字符串，不展开变量，不做命令替换，也不处理转义序列
`"` 包起来的会
```
foo=bar
echo "$foo"
# 打印bar

echo '$foo'
# 打印$foo
```

要把一个命令的输出保存到变量里，我们会用*命令替换* (command substitution)
```
file=$(ls)
echo "$file" | grep README
echo "$file" | grep ".py"
```

ls 的输出会被存进变量 `$file` , 后面可以继续使用
`$file` 中保留了 ls 输出的换行符，所以 `grep`等程序能把每一项当成独立的行来处理

进程替换(process substitution)
`<(CMD)` 会执行 `CMD` ，把输出存入一个临时文件，再用临时文件名替换掉 `<()` 
当某个命令要求通过文件而不是 stdin 传值时，就很有用了
`diff <(ls src) <(ls docs)`

每当Shell程序调用另一个程序时，它会顺带传过去一组变量，这些就是环境变量
可以通过 `printenv` 查看当前环境变量
想显式给某个命令传环境变量，可以在命令前面直接加赋值
(按约定，环境变量一般写成全大写 `HOME` `PATH` 。方便与通常小写的本地Shell变量区分开来)
```
TZ=Asia/Tokyo date
echo $TZ     # 这将为空，因为TZ仅为子命令设置
```

另一种方式是用内建命令 `export` 它会修改Shell当前的环境，之后启动的所有子进程都会继承这个变量
```
export DEBUG=1
# 从此时起，所有程序的环境中都将具有 DEBUG=1
bash -c 'echo $DEBUG'
# 打印 1
```

要想删除一个变量, 可以使用内建命令 `unset`, 例如 `unset DEBUG`

环境变量也是Shell约定的一部分. 他们可以隐式的修改程序的行为, 而不必显式传参
比如, Shell把当前用户的家目录路径放进 `$HOME`, 程序直接读这个变量即可
不用额外传 `--home /home/alice` 
另一个常见例子是 `$TZ` 很多程序会根据它所指定的时区来格式化日期和时间

# 返回码(Return codes)
`&&` 只有前一条命令成功才会运行后面一条
`||` 只有前一条命令失败才会运行后面一条

前面已经看到, Shell程序的主要输出通常通过 stdout/stderr 流和对文件系统的操作实现
默认情况下, Shell脚本返回退出码0. 按惯例, 0 表示一切正常, 非0表示执行中遇到了问题
要主动返回非0退出码, 需使用内建命令 `exit NUM`  
上一条命令的返回码可以通过 `$?` 实现

```
# echo 仅当 grep 成功时才会运行（找到匹配项）
grep -q "pattern" file.txt && echo "Pattern found"

# echo 仅在 grep 失败（不匹配）时运行
grep -q "pattern" file.txt || echo "Pattern not found"

# true 是一个总是成功的 shell 程序
true && echo "This will always print"

# false 是一个总是失败的 shell 程序
false || echo "This will always print"
```

同样的原则也适用于 `if` 和 `while` ,它们也是根据返回码来判断
```
# if 使用条件命令的返回码（0 = true，非零 = false）
if grep -q "pattern" file.txt; then
    echo "Found"
fi

# 只要命令返回 0，while 循环就会继续
while read line; do
    echo "$line"
done < file.txt
```

# 信号(Signals)
信号是一种特殊的通信机制. 当进程收到信号时, 它会暂停当前执行来处理信号
并根据信号携带的信息来决定是否改变后续执行流程
所以信号本质上是一种软件中断(software interrupt)

发送 `Ctrl-C`会让Shell给相应进程发送一个 `SIGINT` 信号
下面这个例子会捕获 `SIGINT` 并忽略它, 因此他不会因为 `Ctrl-C` 而停止
此时如果要kill这个程序,可以改用 `SIGQUIT` 信号 也就是 `Ctrl-\`
```
#!/usr/bin/env python
import signal, time

def handler(signum, time):
    print("\nI got a SIGINT, but I am not stopping")

signal.signal(signal.SIGINT, handler)
i = 0
while True:
    time.sleep(.1)
    print("\r{}".format(i), end="")
    i += 1
```

`SIGINT` 和 `SIGQUIT` 通常和终端交互操作有关,如果想更通用的请求进程\[优雅退出] 
可以使用 `SIGTERM` 发送这个信号可以使用 kill 命令
`kill -TERM <PID>` 

信号除了杀进程, 还能做别的事. 比如 `SIGSTOP` 可以暂停进程
`Ctrl-z` 会让Shell发送 `SIGTSTP` 信号 (终端版本的 `SIGSTOP`)

之后, 可以分别用 `fg` 和 `bg` 来让这个暂停的任务在前台或者后台运行

`jobs` 可以列出在当前终端会话中尚未结束的任务, 可以通过这些任务的PID来识别它们(可以使用 `pgrep` 来获取pid)( `ps aux | grep 'cmd'`)
更直观的做法是,可以使用 `%` 后跟任务编号来引用某个进程(任务编号由 `jobs` 显示)
若要引用最后一个在后台运行的任务, 可以使用特殊编号 `$!`

还有一点, 命令末尾加上 `&` 就会让它在后台运行, 并立即把提示符还给你
不过它仍然会使用当前Shell 的 STDOUT (这种情况下可以配合Shell重定向)
类似地, 如果一个程序已经在前台运行了, 可以先按 `Ctrl-Z` ,再按 `bg` 将它转到后台运行

要注意, 放到后台的进程仍然是当前终端的子进程, 所以如果把终端关掉, 它们也会消失
(这时还会收到另一个信号 `SIGHUP(hangup)` )
如果不想这样, 可以用 `nohup` 来运行程序, 它本质上是一个忽略 `SIGHUP` 的包装命令
如果进程已经启动了, 可以使用 `disown` 或者也可以使用终端复用器(terminal multiplexer)

还有一类特殊信号 `SIGKILL` 他无法被进程捕获. 总会立刻停止进程. 
但也有副作用, 但也可能留下孤儿子进程

在Shell脚本中, 也可以使用内建命令 `trap` 让脚本在收到信号时执行特定命令
这在执行清理工作时很常用
```
#!/usr/bin/env bash
cleanup() {
    echo "Cleaning up temporary files..."
    rm -f /tmp/mytemp.*
}
trap cleanup EXIT  # 当脚本退出时执行清理
trap cleanup SIGINT SIGTERM  # 也可以按 Ctrl-C 或 Kill
```

# 用户, 文件与权限
```
$ ls -l notes.txt
-rw-r--r--  1 alice  users  12693 Jan 11 23:05 notes.txt
```
这里 `ls`展示了文件的所有者, 也就是用户 `alice` 以及所属用户组 `users` 
第一个字符 `-`代表这是普通文件 如果是目录, 会显示 `d` 
`rw-r--r--` 三个一组
第一组表示文件所有者 `alice`的权限 `r-read` `w-write` `x-execute`
第二组表示所属组 `users` 的权限
第三组表示其他人的权限
`1` 表示硬链接数量
12693 表示文件大小(字节)

一个文件想要执行, 就必须设置可执行权限 这时就需要 `chmod(change mode)`
`tldr chmod`

# 远程机器(Remote Machines)
SSH(Secure Shell) 帮助我们连接到一个远程的服务器并且提供一个熟悉的Shell接口
`ssh alice@server.mit.edu` 
以用户 `alice` 的身份登陆服务器 `server.mit.edu`

`ssh` 有一个被低估的能力就是它能非交互式的执行命令
`ssh` 能够正确发送标准输入 `stdin` 并且接受命令的标准输出 `stdout` 
```
# here ls runs in the remote, and wc runs locally
ssh alice@server ls | wc -l

# here both ls and wc run in the remote
ssh alice@server 'ls| wc -l'
```

要让 `ssh` 允许在远程服务器上运行命令, 你需要证明你具有这个权限
这可以通过密码或者 ssh 密钥实现
基于密钥的认证使用公钥密码学, 在不泄露私钥的前提下向服务器证明客户端具有私钥
密钥认证更方便也更安全
私钥(过去常见 `~/.ssh/id_rsa` 现在常用 `~/.ssh/id_ed25519`)

要生成一对密钥, 可以使用 `ssh-keygen`
```
ssh-keygen -a 100 -t ed25519 -f ~/.ssh/id_ed25519
```

要检查是否设置了密钥短语, 可以使用 `ssh -keygen -y -f /path/to/key`

在服务器端, ssh 查看 `.ssh/authorized_keys` 来决定允许哪些客户端登录
复制公钥
```
cat .ssh/id_ed25519.pub | ssh alice@remote 'cat >> ~/.ssh/authorized_keys'

# 或者更简单一点（如果系统提供了 ssh-copy-id）

ssh-copy-id -i .ssh/id_ed25519 alice@remote
```

除了执行命令, SSH还可以安全地在本地和服务器之间传输文件
`scp` 是最传统的工具, 语法是 `scp path/to/local_file remote_host:path/to/remote_file`

`rsync` 在 `scp` 的基础上作了改进, 会检测本地和远程是否已有相同文件来避免重复复制
还对符号链接, 权限等细节提供了更细颗粒度的控制
也支持 `--partial` 等额外特性来从中断处继续传输
`rsync` 和 `scp` 语法接近

SSH 客户端配置文件位于 `~/.ssh/config` , 可以在里面设置主机别名, 并为它们设置默认参数
这个配置文件不止 `ssh` 会读取, `scp` `rsync` `mosh` 都会读取
```
Host vm
    User alice
    HostName 172.16.174.141
    Port 2222
    IdentityFile ~/.ssh/id_ed25519

# 配置也可以使用通配符
Host *.mit.edu
    User alice
```

# 终端复用器(Terminal Multiplexers)
像 `tmux` 这样的复用器, 允许通过窗格(pane)和标签页(tab)来复用终端窗口
还支持把当前会话分离(detach)出去, 并重新附着(attach)回来
因此, 它在远程机器上尤为方便, 一般不需要 `nohup` 之类的技巧

`tmux` 快捷键通常写成 `<C-b> x` 即先按 `Ctrl-b` ,再松开, 再按 `x`
`tmux` 对象层级
```
# Sessions(会话) -一个session是一个独立的工作区,里面可以包含一个或多个window
`tmux` 会启动一个新的session
`tmux new -s name` 会以指定名称启动一个session
`tmux ls` 列出当前所有session
在 `tmux` 里按 `<C-b> d` 可以分离(detach)当前session
`tmux a` 会附着(attach)到最近的一个session, 也可以 `-t` 指定具体是哪一个

# Windows(窗口) -相当于编辑器或浏览器里的tab, 它们是同一个session视觉上彼此分开的部分
`<C-b> c` 创建一个新window. 想关闭它的话, 直接在里面的Shell按 `<C-d>` 退出
`<C-b> N` 跳转到第N个window.    注意window是有编号的
`<C-b> p` 跳转到前一个window
`<C-b> n` 切换到后一个window
`<C-b> ,` 重命名当前window
`<C-b> w` 列出当前所有window

# Panes(窗格) -类似 vim 的 split, pane 允许你在同一个可视区域里放多个 shell
`<C-b> "` 水平拆分当前 pane
`<C-b> %` 竖直拆分当前 pane
`<C-b> <direction>` 切换到指定 direction 方向的 pane 这里的direction指方向键
`<C-b> [` 进入滚动回看模式, 之后可以按 space 进行选择, 再按 enter 复制选中内容
`<C-b> space` 在不同pane布局之间轮换
```

# 定制Shell(Customizing the Shell)
很多命令行程序通过纯文本配置来配置, 这类文件通常被称为 `dotfiles`因为文件名
通常以 `.`开头, 默认在 `ls` 列表中隐藏

对于 `bash` 来说, 大多数系统里编辑 `.bashrc` 或 `.bash_profile` 即可
其它一些也常通过 `dotfiles` 配置的工具
- `bash` - `~/.bashrc` `~/.bash_profile`
- git - `~/.gitconfig`
- `vim` - `~/.vimrc` and the `~/.vim` folder
- `ssh` - `~/.ssh/config`
- `tmux` - `~/.tmux.conf`

一种常见的配置修改是为Shell增加额外的程序搜索路径
`export PATH="$PATH:path/to/append"` 
意为把 `$PATH` 设为当前值加上新路径, 并让所有子进程继承
但是当你退出这个会话, 会发现 $PATH 并没有被修改
实际上持久化该配置的方法是将其添加到Shell的配置文件中
那将完全取决于你在运行那个Shell

有时不需要一个全新程序, 只是想给某个命令配上一组固定参数
写成更顺手的快捷形式, 此时 `alias` 有大用处
可以用 Shell 内建的 `alias` 定义自定义别名
`alias alias_name="command_to_alias arg1 arg2"`
注意等号两边不能有空格. 因为 `alias` 是一个 Shell 命令, 它接收的是单个参数

```
# 为常用选项制作简写
alias ll="ls -lh"

# 节省大量输入常用命令的时间
alias gs="git status"
alias gc="git commit"

# 避免输入错误
alias sl=ls

# 覆盖现有命令以获得更好的默认值
alias mv="mv -i"           # -i 覆盖前提示
alias mkdir="mkdir -p"     # -p 根据需要创建父目录
alias df="df -h"           # -h 打印人类可读的格式

# 可以组成别名
alias la="ls -A"
alias lla="la -l"

# 要忽略别名，请运行它并在其前面加上 \
\ls
# 或者使用 unalias 完全禁用别名
unalias la

# 要获取别名定义，只需使用 alias 调用它
alias ll
# 将打印 ll='ls -lh'
```

不过 alias 也有局限, 不能在命令中间接受参数

`Ctrl-R` 反向历史搜索.
按下 `Ctrl-R`之后开始输入, 就可以在之前执行过的命令里查找

dotfiles 应该怎么组织？推荐的做法是：放在一个单独的目录里，纳入版本控制，再用脚本通过**符号链接（symlink）** 链接到实际位置。好处如下：

- **安装方便**：登录到一台新机器时，应用这些配置只需要一分钟。
- **可移植性**：无论在哪台机器上，工具的行为都尽量保持一致。
- **便于同步**：你可以在任何地方更新 dotfiles，并让它们始终保持同步。
- **变更可追踪**：你大概率会在整个职业生涯中一直维护这些 dotfiles，而长期项目保留版本历史总是件好事。

# AI in the Shell
**命令生成(Command generation)** 

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
