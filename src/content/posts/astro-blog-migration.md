---
title: "把博客从 Typecho 迁到 Astro：备案、静态化和一堆坑"
pubDatetime: 2026-12-08T12:00:00+08:00
description: "从 Typecho 迁到 Astro，中间试过没备案的域名和 GitHub Pages，最后落在 Caddy、GitHub Actions 和 rrsync 组成的静态发布链路上。"
tags:
  - "Astro"
  - "博客"
---

站点迁完刚跑通，趁还记得清楚，把当时的判断、两条没走通的路和几个部署坑记下来。决定迁的原因不复杂：文章本来就是静态的，但旧站要连 PHP 运行时和数据库一起维护，每次想写点东西都得先确认一整套服务是好的。

## 为什么迁

`hi-ruofei.com` 是我的个人技术博客，原来跑在腾讯云北京的一台机器（`49.232.250.16`）上：Typecho 1.2.1 加 Handsome 主题，后端是 PHP-FPM 和 MariaDB。文章本质上是静态内容，但日常维护要把 PHP 运行时和数据库一起考虑。2026 年 12 月，我把站点迁到 Astro + AstroPaper，让 Web 服务只负责提供文件，把构建和搜索索引放进发布流程。

迁移后，主域 apex 由 Caddy 直接服务静态目录 `/opt/docker/astro-blog/dist`，`www` 统一 301 到 apex。旧 Typecho 的两个容器只是执行了 `docker stop`，数据仍然保留，没有把旧站连同数据一起清掉。

## 先试了两条走不通或不合适的路

最初我打算把另一个域名 `20251009.xyz` 指向腾讯云，用它承载 Astro。问题是这个域名没有备案，接入境内 IP 后，80/443 被拦。现象有些误导：TCP 能连上，但 TLS 握手返回 `internal error`，Caddy 也拿不到 Let's Encrypt 证书。到这里结论已经明确：**未备案域名加境内 IP 走不通**，继续在 Caddy 配置里找原因没有意义。

随后我试了 GitHub Pages，自定义域设为 `astro.20251009.xyz`，DNS 使用 CNAME，Cloudflare 保持灰云。站点能够返回 200，链路本身可用，但国内访问慢，因此没有把它留作主站，最后退役。

Pages 还留了一个容易忽略的坑：`CNAME` 文件会留在 `gh-pages` 分支里，只通过 API 清掉自定义域并不够，分支中的文件也要处理。否则看似已经清理，实际配置并没有彻底移除。

## 最终的发布链路

现在的流程是：push 到 `main`，GitHub Actions 执行 checkout、setup-node，再由 npm build 串起 `astro check`、`astro build` 和 `pagefind`，最后通过 rsync over SSH 同步到服务器。服务器不安装 Node，也不参与构建，Caddy 只读构建产物。

站内搜索同样静态化。Pagefind 在构建后生成索引，搜索直接在浏览器本地完成，不需要再接一套搜索服务。AstroPaper 的 `dynamicOgImage` 则被我关掉了，因为它在构建时要拉取 Google Fonts，网络超时会让整个构建卡住。

部署密钥没有获得服务器的完整 Shell 权限。服务器侧的 `authorized_keys` 用 rrsync 把可写范围锁在部署目录：

```ssh
command="/usr/bin/rrsync -wo /opt/docker/astro-blog",restrict
```

对应私钥放在 GitHub secrets 中。这样 CI 能完成同步，但这把钥匙能做的事情被限制在发布所需范围内。

## 部署中踩到的坑

第一个问题是目录权限。`/opt/docker/astro-blog` 最早由 docker 以 root 创建，部署使用的 `ubuntu` 用户写不进去，rsync 报出 `mkdir permission denied`。最后用 `chown -R 1000:1001` 调整属主才解决。这类问题发生在 rsync 真正传文件之前，单看 CI 失败日志，很容易先怀疑网络或密钥。

第二个问题来自 rrsync 的路径约束。客户端必须传相对路径 `dist/`，写绝对路径会被拒绝。这里的相对路径对应 `-wo` 限定的目录，不能按普通 rsync 的习惯直接拼服务器绝对路径。

第三个问题是 `dist` 本身。Astro build 会清空这个目录，所以部署仓库不能放在 `dist` 里面。构建产物目录就是一次构建的临时结果，不适合再承担仓库或其他持久数据的存放职责。

字体也经过了单独处理。英文使用 Google Sans Code，中文使用霞鹜文楷屏幕阅读版。我用 `pyftsubset` 按站内实际用字裁成约 339KB 的单文件，并加上 preload。代价是新增文章后要重新跑子集脚本，否则新字不会进入这份字体；即使字体加载失败，页面也会回退系统字体，不会缺字。

旧链接没有留在迁移清单之外。188 条 Typecho 链接，包括 `/archives/<cid>/`、`/p/*.html` 和 `/<slug>.html`，统一 301 到 `/posts/<slug>/`，规则放在 Caddy 的 `astro-redirects.caddy`。验收时，47 篇发布页全部返回 200，旧链接抽样的 301 正常，草稿则保持 404。

## 这套方案换来了什么

静态站让我省掉了 PHP 和数据库维护，服务器上的攻击面也更小。代价同样具体：每次发布要等 CI，字体子集需要手动重跑，以后需要动态功能时也得另找方案。

现在发一篇文章，不再是后台保存后立即上线，而是 push、构建、同步。对以文章为主的站点，我接受这段等待。相比继续照看一整套动态运行时，维护仓库、CI 和几段明确的部署约束，更符合我现在的使用方式。
