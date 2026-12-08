---
title: "在 Ubuntu 系统上编译安装 TaskWarrior"
pubDatetime: 2023-03-20T15:34:00+08:00
modDatetime: 2026-12-08T12:00:00+08:00
description: "- 安装 TaskWarrior 编译时依赖的第三方库：cmake、build-essential、libgnutls28-dev、libuuid。"
tags:
  - "TaskWarrior"
---

本文整理了在 Ubuntu 系统上编译安装 TaskWarrior 的方法。为什么不直接 `apt install`：发行版仓库里的版本通常会落后几个小版本，而 TaskWarrior 的同步协议和扩展对版本比较敏感，干脆从源码编一个干净的。

在编译安装前有以下前置条件：



- 操作系统为 Ubuntu 最新稳定版；

- 安装 TaskWarrior 编译时依赖的第三方库：cmake、build-essential、libgnutls28-dev、libuuid。





<!--more-->





## 安装第三方依赖库



```bash

$ sudo apt-get install cmake build-essential libgnutls28-dev libuuid

```



## 克隆 TaskWarrior 源码



```bash

$ git clone https://github.com/GothenburgBitFactory/taskwarrior.git

$ cd taskwarrior

```



## 生成 Makefile



```bash

cmake -DCMAKE_BUILD_TYPE=release .

-- Configuring C++17

-- System: Linux

-- Looking for libshared

-- Found libshared

-- Looking for SHA1 references

-- Found SHA1 reference: 7400e6ed6

-- Looking for GnuTLS

-- Looking for libuuid

-- Looking for uuid_unparse_lower

-- Looking for uuid_unparse_lower - found

-- Found libuuid

-- Configuring cmake.h

-- Configuring man pages

-- Configuring done

-- Generating done

-- Build files have been written to: </path/to/taskwarrior>

```



## 构建编译



``` bash

$ make

Scanning dependencies of target columns

[  0%] Building CXX object src/columns/CMakeFiles/columns.dir/Column.cpp.o

[  1%] Building CXX object src/columns/CMakeFiles/columns.dir/ColDepends.cpp.o

[  1%] Building CXX object src/columns/CMakeFiles/columns.dir/ColDescription.cpp.o

[  3%] Building CXX object src/columns/CMakeFiles/columns.dir/ColDue.cpp.o

...

```



## 将已编译好的软件安装到系统



```bash

$ sudo make install

```



安装成功后，执行 `task --version` 验证：



```bash

$ task --version

2.6.2

```

## 两个容易踩的点

- 依赖缺一个就会在 cmake 阶段失败：`libgnutls28-dev` 对应同步用的 TLS，`libuuid` 对应任务 ID，`build-essential` 提供编译器。报错通常只指向某个 `Find*.cmake`，不容易一眼看出是缺包。
- `make install` 默认装到 `/usr/local`。如果 `task --version` 还是旧版本，先确认 `PATH` 里 `/usr/local/bin` 排在 `/usr/bin` 前面。

## 升级

这个版本的 TaskWarrior 把任务数据放在 `~/.task` 和 `~/.taskrc`，升级时重新拉源码、cmake、make、`sudo make install` 覆盖二进制即可，不需要迁移数据。稳妥起见，升级前先备份一份：

```bash
cp -a ~/.task ~/.task.bak
```
