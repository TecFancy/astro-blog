---
title: "ParallelsDesktop 18.1.0 (53311) 最佳 Mac 虚拟机解决方案"
pubDatetime: 2022-11-25T18:05:00+08:00
modDatetime: 2023-02-12T00:31:37+08:00
description: "Parallels Desktop 是功能最强大、灵活度最高的虚拟化方案，无需重启即可在同一台电脑上随时访问 Windows 和 Mac 两个系统上的众多应用程序。从仅限于 PC 的游戏到生产力软件，Parallels Desktop 都能…"
tags:
  - "资源分享"
  - "Mac App"
draft: true
---

[album type="photos"]

![Welcome](/images/uploads/2022/11/3930199069.jpg)

![Run Windows](/images/uploads/2022/11/1522312982.jpg)



![Use Any OS](/images/uploads/2022/11/1910640248.jpg)



[/album]



## 简介（App Introductions）



Parallels Desktop 是功能最强大、灵活度最高的虚拟化方案，无需重启即可在同一台电脑上随时访问 Windows 和 Mac 两个系统上的众多应用程序。从仅限于 PC 的游戏到生产力软件，Parallels Desktop 都能帮您实现便捷使用。



* Windows和Mac同时运行

  Parallels Desktop 可以同时运行Windows和MacOS应用程序，直接从Mac dock启动Windows应用程序，无需重启。

* 双系统文件随意拖动

  在Mac与Windows应用程序之间随意拖放文件快捷使用，无需本地拷贝文件即可存储，深度整合，手势共用，云端共享。

* 操作简单 无缝对接

  安全便捷的新建向导自动查找操作系统，融合模式(Coherence)不使用Windows界面也可轻松切换各个应用程序，无缝对接。

* 3D效果 更酷更炫

  支持7.1环绕立体声与加速的3D图形，能够以最快的速度运行高要求密集型的Windows程序与跨平台的Windows开发工具。

* 支持 Windows 10 并随时可供 El Capitan 使用！

  轻松运行Windows® 10和OS X® El Capitan。在您的Mac上使用Microsoft Cortana®虚拟助手。

* Windows 打印更简单！

  无需在Windows中安装打印驱动程序；从虚拟机进行打印将打开本机OS X打印机对话框，以打印到OS X配置的打印机。



## 安装指南（Installation Instructions）



1. PC 访问该页面下载安装文件；

2. 解压下载的 zip 压缩包；

3. 如果正在运行 Parallel Desktop，请先退出；

4. 解压文件后，进入 Crack 文件夹，在终端中执行 install.sh 文件

   ```

   chmod +x ./install.sh && sudo ./install.sh

   ```

5. 运行 Parallel Desktop 即可。



注意：安装后关闭自动更新，自动更新会破坏激活状态。



## 修复网络错误（Netword error fix）



1. 打开终端工具如 iTerm2，键入以下代码：

   ```

   sudo nano /Library/Preferences/Parallels/network.desktop.xml

   ```

2. 在文件中找到 `<UseKextless>`1 `</UseKextless>`（通常在第 5 行或第 6 行，值有可能是 -1）；

3. 将 `<UseKextless>`1 `</UseKextless>` 修改为 `<UseKextless>`0 `</UseKextless>`；

4. 如果找不到这行代码，就手动添加，如下图：

   ![](https://app.hi-ruofei.com/wp-content/uploads/2022/10/1666838974-92ae8a1e1592818.png)

5. 保存文件并关闭终端（Ctrl+O  -> 回车 -> Ctrl+X）



也可以用另一种方法，在终端执行以下命令：



```

sudo -b /Applications/Parallels\ Desktop.app/Contents/MacOS/prl_client_app

```



## 修复 USB 错误（USB error fix）



1. 终端执行以下命令：

   ```

   sudo nano /Library/Preferences/Parallels/dispatcher.desktop.xml

   ```

2. 找到 `<Usb>`0 `</Usb>`，并将其修改为 `<Usb>`1 `</Usb>`；

3. 保存文件并关闭终端（Ctrl+O  -> 回车 -> Ctrl+X）

4. 启动或重启 Parallels Desktop。



---



| 版本号 | 更新时间   | 文件大小 | 访问密码 | 解压密码  | 下载                                                                                                      |

| ------ | ---------- | -------- | -------- | --------- | --------------------------------------------------------------------------------------------------------- |

| 18.1.0 | 2022-11-05 | 343.7 MB | 6262     | afsrc.com | [button color="dark" icon="" url="https://www.afsrc.com/parallels-desktop.html" type=""]立即下载[/button] |
