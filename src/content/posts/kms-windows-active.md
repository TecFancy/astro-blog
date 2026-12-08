---
title: "KMS 激活微软 Windows 操作系统"
pubDatetime: 2024-08-03T00:42:00+08:00
modDatetime: 2024-08-15T16:32:50+08:00
description: "当我们安装新的 Windows 系统之后，第一步要先激活操作系统。在以前，大家都用小马等激活工具来激活，但是网络上下载的这些激活工具有很多风险："
draft: true
tags:
  - "KMS"
---

当我们安装新的 Windows 系统之后，第一步要先激活操作系统。在以前，大家都用小马等激活工具来激活，但是网络上下载的这些激活工具有很多风险：



1. 下载的激活工具可能是病毒，在不知不觉中个人信息就被窃取了；

2. 大部分激活工具都不是真正的激活，而是无限期试用以达到看似激活的假象。



今天这里介绍一个超简单的纯净方法，可以让你放心的激活 Windows 操作系统和对应的 Office 办公套件。





<!--more-->





## 1. 卸载当前秘钥



首先卸载当前即将过期或已经过期的秘钥。以管理员身份打开 `cmd` 工具：



![管理员身份运行 cmd 工具](/images/oss/2024/08/03/cmd_admin_exec.png)



输入以下命令：



```

slmgr /upk

```



如果成功卸载了秘钥，会有弹框提示：



![卸载秘钥](/images/oss/2024/08/03/upk.png)



## 2. 安装新的秘钥



安装新的秘钥时，要根据自己当前操作系统的版本在微软官网找到对应的秘钥。要查看当前操作系统的版本，可通过 `系统信息` 查看，如下所示：



![系统信息](/images/oss/2024/08/03/sys_info.png)



这里就以 Windows 11 为例，我们到微软官网找到对应的秘钥：



![Windows 11 系统秘钥](/images/oss/2024/08/03/win11_key.png)



可以在这里找到 Windows 和 Office 套件的秘钥：[适用于 KMS 的 Windows 和 Office 秘钥](https://learn.microsoft.com/en-us/windows-server/get-started/kms-client-activation-keys?tabs=server2022%2Cwindows10ltsc%2Cversion1803%2Cwindows81)。



我们将这个秘钥复制一下，在 `cmd` 工具中安装该秘钥：



```

slmgr /ipk 6TP4R-GNPTD-KYYHQ-7B7DP-J447Y

```



秘钥安装成功后，系统会弹出提示弹框，如下所示：



![安装 Windows 11 系统秘钥](/images/oss/2024/08/03/ipk.png)



## 3. 设置 KMS 激活服务器



建议自己搭建 KMS 激活服务器，可以在本机部署，在自己的云服务器上部署更好。不过对于没有技术背景的同学来说，自己搞一个 KMS 服务器太难了。



这里我已经搞好了 KMS 服务器，你也可以在网络上找找其他人分享的 KMS 服务。下面在 `cmd` 中设置 KSM 激活服务器：



```

slmgr /skms kms.tecfancy.com

```



设置成功之后，系统会弹出提示框，如下图所示：



![设置 KMS 激活服务器](/images/oss/2024/08/03/skms.png)



## 4. 激活操作系统



设置好 KMS 激活服务器之后，我们就可以激活 Windows 系统了。在 `cmd` 中输入下面的命令即可：



```

slmgr /ato

```



激活成功后，系统弹出激活成功的提示弹框：



![激活 Windows 11 操作系统](/images/oss/2024/08/03/ato.png)



你可以在系统设置中查看激活状态：



![检查系统激活状态](/images/oss/2024/08/03/sys_active_info.png)



至此，Windows 操作系统已激活 ;-)
