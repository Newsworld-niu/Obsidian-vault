---
categories:
  - "[[Lectures]]"
areas:
  - "[[CS]]"
course:
  - "[[Linux Foundation]]"
order: 3
chapter: "Chapter 3"
topics:
  - "[[Linux]]"
status: learning
created: 2026-08-02
updated: 2026-08-02
last_reviewed:
---

# Linux initialize
![[Pasted image 20260801234143.png]]

![[Pasted image 20260801234421.png]]

![[Pasted image 20260802102550.png]]

![[Pasted image 20260802103636.png]]

![[Pasted image 20260802104244.png]]

![[Pasted image 20260802104739.png]]

# Apache Web Server Status
```
1. Real-Time Service Control
   sudo systemctl start apache2/httpd
   sudo systemctl stop apache2/httpd
   sudo systemctl restart apache2/httpd
   
2. Boot-Time Configuration (launch automatically when power-on)
   sudo systemctl enable apache2/httpd
   sudo systemctl disable apache2/httpd
   
3. Monitoring Service Health
   sudo systemctl status apache2/httpd
```

systemctl   -> system control 
通过 systemd 管理一些后台服务

# Partitions and Filesystems
**Table: Comparison of Storage Concepts Between Windows and Linux**

| Feature                                                       | Windows                    | Linux                     |
| ------------------------------------------------------------- | -------------------------- | ------------------------- |
| **Partition Identifier**                                      | Disk 1                     | _/dev/sda1_               |
| **Filesystem Type**                                           | NTFS / VFAT                | ext4 / XFS / Btrfs        |
| **Mounting Parameters**                                       | Drive Letter (e.g., _D:_ ) | Mount Point (a directory) |
| **Base Folder (Root) - where the operating system is stored** | _C:_\                      | _/_                       |
## The Filesystem Hierarchy Standard
**Table: Key FHS Top-Level Directories**

| Directory               | Purpose                                                                                                                                                                                                                                                                    |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **_/_**                 | The root of the entire filesystem tree. Every file and directory on the system lives beneath this point. This is roughly equivalent to _C:\_ on Windows, though unlike Windows, Linux does not use drive letters.                                                          |
| _/home_                 | Personal directories for each user (e.g., _/home/student_). This is equivalent to _C:\Users\_ on Windows and _/Users/_ on macOS.                                                                                                                                           |
| _/root_                 | The home directory for the system's superuser. It is kept separate from _/home_ for security reasons. Windows and macOS have no direct equivalent.                                                                                                                         |
| _/etc_                  | System-wide configuration files. If an application needs a settings file that affects all users, it lives here. macOS uses the same name, but it is a symbolic link to _/private/etc_. Windows stores equivalent settings in the registry and _C:\Windows\System32\_.      |
| _/bin_ and _/usr/bin_   | Essential user-facing programs and commands (e.g., _ls_, _cp_, _bash_). On most modern distributions, _/bin_ is a symbolic link to _/usr/bin_. Roughly equivalent to _C:\Windows\System32\_ on Windows. macOS uses the same directory names.                               |
| _/sbin_ and _/usr/sbin_ | System administration programs intended for use by the root user. macOS uses the same directory names. Windows stores equivalent utilities in _C:\Windows\System32\_.                                                                                                      |
| _/lib_ and _/usr/lib_   | Shared libraries required by programs in _/bin_ and _/sbin_. Equivalent to _.dll_ files in _C:\Windows\System32\_ on Windows. macOS uses _/usr/lib_ for the same purpose.                                                                                                  |
| _/var_                  | Variable data that changes during normal operation, such as log files (_/var/log_), print queues, and mail spools. macOS uses the same name, implemented as a symbolic link to _/private/var_. Windows spreads equivalent data across _C:\Windows\_ and _C:\ProgramData\_. |
| _/tmp_                  | Temporary files created by applications. These are not guaranteed to survive a reboot. Equivalent to _C:\Windows\Temp\_ on Windows. macOS uses the same name, implemented as a symbolic link to _/private/tmp_.                                                            |
| _/dev_                  | Device files. Linux represents hardware (hard drives, terminals, USB devices) as files in this directory. macOS follows the same convention. Windows handles device access through the Device Manager and kernel drivers, with no user-visible equivalent.                 |
| _/proc_                 | A virtual filesystem that exposes real-time information about running processes and the kernel. Nothing here is stored on disk; it is generated on demand. Neither Windows nor macOS have a direct equivalent.                                                             |
| _/sys_                  | A virtual filesystem providing a structured interface to kernel and hardware information. Neither Windows nor macOS have a direct equivalent.                                                                                                                              |
| _/boot_                 | Files required to start the system, including the Linux kernel itself. Windows manages boot files through the Windows Boot Manager; macOS handles booting through its own firmware. Neither exposes these files in a user-navigable folder in the same way.                |
| _/run_                  | Runtime data for processes started since the last boot, such as process ID files and lock files. Neither Windows nor macOS have a direct equivalent.                                                                                                                       |

## Case Sensitivity
```
Windows and MacOS are case-preserving, but case-insensitive
Linux is case-sensitive

Convention:
stick to lowercase letters for any files and directroies you create yourself
```

##  The _/usr_ Directory (Unix System Resources)
**Table: Key Subdirectories of _/usr_**

| Directory      | Contains                                                                                             |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| **_/usr/bin_** | The vast majority of user-facing commands and programs.                                              |
| _/usr/sbin_    | System administration tools not required at boot.                                                    |
| _/usr/lib_     | Shared libraries for programs in _/usr/bin_ and _/usr/sbin_.                                         |
| _/usr/share_   | Architecture-independent data such as documentation and icons.                                       |
| _/usr/local_   | Software installed manually by the system administrator, outside the distribution's package manager. |
注意⚠️: 对于现在的绝大多数发行版, /bin is symbolic link pointing to /usr/bin

## hello

---

## 复习追踪：本篇未解决误解

![[Review.base#本篇未解决误解]]
