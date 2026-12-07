---
title: "vscode ssh 远程开发免密登录设置"
pubDatetime: 2022-11-24T11:34:00+08:00
modDatetime: 2022-11-24T15:34:10+08:00
description: "我们都知道 vscode 能以 SSH 的方式登录远程服务器进行开发，本文便介绍了如何实现这一目标，同时还通过配置 vscode 实现免密登录远程服务器的操作。大致可以分为以下两个步骤："
tags:
  - "开发工具"
  - "VS Code"
draft: true
---

我们都知道 vscode 能以 SSH 的方式登录远程服务器进行开发，本文便介绍了如何实现这一目标，同时还通过配置 vscode 实现免密登录远程服务器的操作。大致可以分为以下两个步骤：



1. 配置 vscode 以 ssh 方式远程开发；

2. 实现免密登录远程服务器。



<!--more-->



## 配置 vscode 远程开发



第一步便是安装由 Microsoft 编写的远程开发插件 `Remote - SSH`，安装后打开【命令面板】并输入 `remote ssh`，在列表中选择 `Remote SSH: Connect to host...` 选项。在弹出框中点击 `+ Add New SSH Host` 并输入 `[user]@[Domain/IP] -A`。这里的 `user` 表示远程服务器上的用户，`Domain/IP` 表示远程服务器的域名或其 IP 地址。如 `ssh root@hi-ruofei.com -A`，意思通过 ssh 的方式以用户名为 root 的身份登录到远程服务器 hi-ruofei.com 上。



输入完成后按键盘上的回车键，vscode 会让我们选择一个位置保存这份配置文件，一般选择保存在用户目录下 `.ssh` 文件夹中的 `config` 文件即可。现在我们可以看一下这个 `config` 文件中的内容，如下：



```

Host hi-ruofei.com

  HostName hi-ruofei.com

  User root

  ForwardAgend yes

```



这里的 HostName 表示我们要登录的远程主机名，即 `hi-ruofei.com`，该主机的登录用户为 `root` 身份。



接下来我们登录到远程服务器，此时 vscode 会要求我们输入 `root` 用户的登录密码，示例如下：



```

root@hi-ruofei.com's password:

```



输入 `root` 用户登录密码即可成功登录到远程服务器。



## 配置 vscode 免密登录远程服务器



当我们以后需要登录到远程服务器进行开发时，总会一次次的输入登录密码，次数多了总是觉得有些繁琐。这里提供一个可以实现免密登录的方法。



首先在宿主机配置一对密钥对：



```shell

$ ssh-keygen -t rsa -b 4096

```



输入以上命令，一路回车，之后将宿主机的公钥写入到远程服务器的 `authorized_keys` 文件中即可实现密码登录。



宿主机的公钥一般存放在用户目录下 `.ssh` 文件夹中的 `id_rsa.pub` 文件中。服务器上的 `authorized_keys` 文件通常也存放在用户目录下 `.ssh` 文件夹中，如果服务器上没有这个文件，可以手动创建一个。



当我们将 `id_rsa.pub` 的文件内容复制到服务器的 `authorized_keys` 文件中后，以后我们再登录到服务器进行开发时就不用再输入登录用户的密码了。



以上，希望对你有所帮助哦 ^_^
