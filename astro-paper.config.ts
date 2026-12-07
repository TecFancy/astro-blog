import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://hi-ruofei.com/",
    title: "蓝豆豆",
    description: "蓝豆豆的个人技术博客，主要写前端开发、React、TypeScript 与工程化，也写开发工具、效率工具、自托管服务、NAS 和家庭实验室。文章从真实使用与折腾过程出发，保留问题背景、排查步骤、方案取舍和最终效果，方便遇到同类问题时参考。",
    author: "蓝豆豆",
    profile: "https://www.hi-ruofei.com",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/TecFancy" },
    { name: "rss", url: "/rss.xml" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});