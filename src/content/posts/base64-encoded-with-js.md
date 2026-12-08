---
title: "JavaScript 实现 Base-64 编码解码"
pubDatetime: 2021-01-04T13:58:00+08:00
modDatetime: 2026-12-08T12:00:00+08:00
description: "目前绝大多数浏览器已原生支持 Base-64 的编码解码（最低支持到 IE10），详细的浏览器兼容性列表请参考这里。"
tags:
  - "JavaScript"
---

目前绝大多数浏览器已原生支持 Base-64 的编码解码（最低支持到 IE10），详细的浏览器兼容性列表请参考[这里](https://developer.mozilla.org/zh-CN/docs/Web/API/WindowBase64/btoa#%E6%B5%8F%E8%A7%88%E5%99%A8%E5%85%BC%E5%AE%B9%E6%80%A7)。



## 使用场景



最常见的是对 Image 对象进行 Base-64 的编码解码。其次，我们也可以用于传输数据时的 Base-64 编码解码，比如浏览器地址栏中的参数可能在传输数据过程中出现的问题。



## 前置知识



- `window.btoa()`

- `window.atob()`





<!--more-->





`window.btoa()` 从 `String` 对象中创建一个 Base-64 编码的 ASCII 字符串，其中字符串中的每个字符都被视为一个二进制数据字节。`atob()` 方法可以将通过 `window.btoa()` 编码的字符串数据解码。



## 语法



```javascript 

// window.btoa()

const encodedData = window.btoa(stringToEncode); // 对数据进行编码

// window.atob()

const decodedData = window.atob(encodedData); // 对数据进行解码

```



### 参数



- `window.btoa(stringToEncode)`



  `stringToEncode`：一个字符串，其字符分别表示要编码为 ASCII 的二进制数据的单个字节。



- `window.atob(encodedData)`



  `encodedData`：一个 Base-64 表示的字符串。



### 返回值



- `window.btoa(stringToEncode)`



  一个包含 `stringToEncode` 的 Base-64 表示的字符串。



- `window.atob(encodedData)`



  对 Base-64 字符串解码后的 `String` 对象。



## Unicode 字符串



在多数浏览器中，使用 `btoa()` 对 Unicode 字符串进行编码都会触发 `InvalidCharacterError` 异常。可以考虑下面这个例子，代码来自[Johan Sundström](http://ecmanaut.blogspot.com/2006/07/encoding-decoding-utf8-in-javascript.html)。



```javascript

// ucs-2 string to base64 encoded ascii

function utoa(str) {

  return window.btoa(unescape(encodeURIComponent(str)));

}

// base64 encoded ascii to ucs-2 string

function atou(str) {

  return decodeURIComponent(escape(window.atob(str)));

}

// Usage:

utoa("✓ à la mode"); // 4pyTIMOgIGxhIG1vZGU=

atou("4pyTIMOgIGxhIG1vZGU="); // "✓ à la mode"



utoa("I \u2661 Unicode!"); // SSDimaEgVW5pY29kZSE=

atou("SSDimaEgVW5pY29kZSE="); // "I ♡ Unicode!"

```



## 根据图片 URL 转 base64

另一个常见需求是拿到图片地址后转成 base64 再提交给后端。浏览器里可以用 canvas 做：

```javascript
function url2base64(url, callback) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = `${url}?v=${Date.now()}`;

  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    canvas.getContext("2d").drawImage(img, 0, 0);
    callback(canvas.toDataURL("image/jpeg"));
  };
}
```

三个注意点：

- 跨域图片必须由服务端返回允许跨域的响应头，并且设置 `crossOrigin`，否则 canvas 会被标记为「被污染」，`toDataURL()` 直接抛 `SecurityError`。
- `toDataURL()` 会把图片重新编码一次，输出的是有损的 JPEG；需要无损就用 `image/png`，体积会大不少。
- 图片越大，canvas 占用的内存越多，几 MB 的图在移动端容易卡，最好先压缩再转。

## 几个容易忽略的点

- `btoa()` 只能处理 Latin-1 范围内的字符，中文、emoji 会直接抛 `InvalidCharacterError`，所以才有上面 `utoa()` 那层 `encodeURIComponent`。
- Base64 是编码，不是加密。它只是把二进制换成可打印字符，任何人都能解回来；要传敏感数据，该用的是加密而不是 Base64。
- 图片转成 data URL 时会比原文件大约三分之一。小图标、头像可以这么嵌，大图还是走 URL 更合适。

```javascript
// 小图可以直接内联成 data URL
const dataUrl = `data:image/png;base64,${base64}`;
```

## 参考



- [浏览器原生支持 JS Base64 编码解码](https://blog.csdn.net/sunwork888/article/details/89436947?utm_medium=distribute.pc_relevant.none-task-blog-baidujs_title-6&spm=1001.2101.3001.4242)

- [WindowOrWorkerGlobalScope.btoa()](https://developer.mozilla.org/zh-CN/docs/Web/API/WindowBase64/btoa)

- [WindowOrWorkerGlobalScope.atob()](https://developer.mozilla.org/zh-CN/docs/Web/API/WindowBase64/atob)
