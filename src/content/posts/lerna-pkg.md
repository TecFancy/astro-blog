---
title: "修改 Lerna.js 默认软件包的位置"
pubDatetime: 2022-11-25T13:34:00+08:00
modDatetime: 2022-11-25T14:06:37+08:00
description: "当我们执行 lerna init 初始化一个 Lerna 项目后，其默认软件包的位置存放在项目更目录下的 packages 文件夹内。有时我们希望按照业务需求要调整软件包的位置，比如模型层的软件包统一放在 models 文件夹中，各种组件包…"
tags:
  - "Lerna.js"
draft: true
---

当我们执行 `lerna init` 初始化一个 Lerna 项目后，其默认软件包的位置存放在项目更目录下的 `packages` 文件夹内。有时我们希望按照业务需求要调整软件包的位置，比如模型层的软件包统一放在 `models` 文件夹中，各种组件包放在 `components` 文件夹下。



下面我们通过修改两个配置来达到我们的目的。



<!--more-->



## `workspaces`



`workspaces` 配置项在项目根目录的 `package.json` 文件中，它的值是一个数组，默认为：



```json

{

  "workspaces": [

    "packages/*"

  ]

}

```



该配置的意思是所有软件包都会存放在 `packages` 文件夹中来管理。假如我们希望将来的软件包按照功能来重新规划：



```

core/*   # 核心软件包

models/* # 模型软件包

utils/*  # 功能支持软件包

```



类似于上面的方式划分软件包，那么 `workspaces` 就可以修改为：



```json

{

  "workspaces": [

    "core/*",

    "models/*",

    "utils/*"

  ]

}



```



## `useWorkspaces`



当项目初始化后，在 `lerna.json` 配置文件中应该已经将 `useWorkspaces` 的设置成 `true` 了，如果没有，就手动加上这个属性，值为 `true`。



之后创建 2 个软件包来验证一下：



```bash

$ lerna create add utils

$ lerna create count utils

```



这两行命令表示要在 `utils` 目录下分别创建 `add` 软件包和 `count` 软件包，之后在我们项目的 `utils` 文件夹下会生成这两个软件包目录。



还可以通过 `lerna list` 来验证刚刚创建的软件包：



```bash

$ lerna list

info cli using local version of lerna

lerna notice cli v6.0.3

add

count

lerna success found 2 packages

```
