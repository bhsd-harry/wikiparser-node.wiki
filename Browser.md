- [简介](#简介)
- [直接使用](#直接使用)
- [插件](#插件)
	- [Base](#base)
	- [CodeJar](#codejar)
	- [Editor](#editor)
	- [Highlight](#highlight)
	- [Lint](#lint)
	- [LSP](#lsp)
	- [Parse](#parse)

# Other Languages

- [English](./Browser-%28EN%29)

# 简介

浏览器端可以使用一个简化版的 API，不支持语法树的修改。一般的使用情形下更推荐利用以下列出的各种[插件](#插件)，而非[直接使用](#直接使用)。

# 直接使用

如果通过[插件](#插件)使用 WikiParser-Node，请跳过这一节。

可以通过 CDN 下载代码，如：

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node"></script>
```

或

```html
<script src="//unpkg.com/wikiparser-node/bundle/bundle-lsp.min.js"></script>
```

这段脚本会添加一个全局变量 [`Parser`](./Parser)。

# 插件

## Base

这是基础插件，也是其他插件的依赖项。可以通过 CDN （推荐使用 [jsDelivr](https://www.jsdelivr.com/) 以方便多个插件打包）下载代码，如：

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node/extensions/dist/base.min.js"></script>
```

或

```html
<script src="//unpkg.com/wikiparser-node/extensions/dist/base.js"></script>
```

这段脚本会添加一个全局变量 `wikiparse`，可用的方法见[文档](./wikiparse)。

## CodeJar

这个插件给全局变量 `wikiparse` 添加了一个 [`codejar`](./wikiparse#codejar) 属性，可以用来高亮文本框。效果可以在[这里](https://bhsd-harry.github.io/wikiparser-node/#editor)测试。可以通过 CDN 下载：

```html
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/wikiparser-node/extensions/ui.css">
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/codejar.min.js"></script>
```

## Editor

这个插件给全局变量 `wikiparse` 添加了一个 [`edit`](./wikiparse#edit) 方法，可以用来高亮文本框。可以通过 CDN 下载：

```html
<link rel="stylesheet" href="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/ui.css,npm/wikiparser-node/extensions/editor.min.css">
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/editor.min.js"></script>
```

## Highlight

这个插件给全局变量 `wikiparse` 添加了一个 [`highlight`](./wikiparse#highlight) 方法，可以用来高亮静态代码。效果可以在[这里](https://bhsd-harry.github.io/wikiparser-node/#highlighter)测试。可以通过 CDN 下载：

```html
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/wikiparser-node/extensions/ui.css">
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/highlight.min.js"></script>
```

## Lint

这个插件给全局变量 `wikiparse` 添加了一个 [`Linter`](./wikiparse.Linter) 构造器，可以用来报告语法错误。效果可以在[这里](https://bhsd-harry.github.io/wikiparser-node/#linter)测试。可以通过 CDN 下载：

```html
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/lint.min.js"></script>
```

## LSP

这个插件给全局变量 `wikiparse` 添加了一个 [`LanguageService`](./wikiparse.LanguageService) 构造器，可以用作语言服务器。可以通过 CDN 下载：

```html
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/lsp.min.js"></script>
```

## Parse

这个插件给全局变量 `wikiparse` 添加了一个 [`parse`](./wikiparse#parse) 方法，可以用来将维基文本解析为可遍历的树。可以通过 CDN 下载：

```html
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/parse.min.js"></script>
```
