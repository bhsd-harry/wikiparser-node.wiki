- [简介](#简介)
- [其他版本](#其他版本)
	- [Mini](#mini)
	- [Browser-compatible](#browser-compatible)
- [安装方法](#安装方法)
	- [Node.js](#nodejs)
	- [浏览器](#浏览器)
- [使用方法](#使用方法)
- [规则](#规则)
- [测试](#测试)

# Other Languages

- [English](./Home-%28EN%29)

# 简介

WikiParser-Node 是一款由 Bhsd 开发的基于 [Node.js](https://nodejs.org/) 环境的离线[维基文本](https://www.mediawiki.org/wiki/Wikitext)语法解析器，可以解析几乎全部的维基语法并生成[语法树](https://en.wikipedia.org/wiki/Abstract_syntax_tree)，还可以很方便地对语法树进行查询和修改，最后返回修改后的维基文本。

语法树的每个节点对应一个仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的类 [Token](./Tokens)。本 Wiki 将依次介绍不同维基语法对应的各类 Token 可用的属性和方法。

# 其他版本

## Mini

参见 [WikiLint](https://www.npmjs.com/package/wikilint)。这个轻量版本提供了 [CLI](https://en.wikipedia.org/wiki/Command-line_interface)，但仅保留了解析功能和语法错误分析功能，解析生成的语法树不能修改。这个版本被应用于 [Wikitext 语言服务器协议](https://www.npmjs.com/package/wikitext-lsp)和 [WikiParser Language Server](https://marketplace.visualstudio.com/items?itemName=Bhsd.vscode-extension-wikiparser) VS Code 扩展。

## Browser-compatible

兼容浏览器的版本，可用于代码高亮或是搭配 [CodeMirror](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) 和 [Monaco](https://www.npmjs.com/package/monaco-wiki) 等编辑器作为语法分析插件。（[使用实例展示](https://bhsd-harry.github.io/wikiparser-node)）

# 安装方法

## Node.js

请根据需要需要安装对应的版本（`WikiParser-Node` 或 `WikiLint`），如：

```sh
npm i wikiparser-node
```

或

```sh
npm i wikilint
```

## 浏览器

可以通过 CDN 下载代码，如：

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node@browser/bundle/bundle-lsp.min.js"></script>
<!-- 不含 Language Service 功能 -->
<script src="//cdn.jsdelivr.net/npm/wikiparser-node@browser/bundle/bundle.min.js"></script>
<!-- ECMAScript 2017 (ES8) 版本且不含 Language Service 功能 -->
<script src="//cdn.jsdelivr.net/npm/wikiparser-node@browser/bundle/bundle-es8.min.js"></script>
```

或

```html
<script src="//unpkg.com/wikiparser-node@browser/bundle/bundle-lsp.min.js"></script>
<!-- 不含 Language Service 功能 -->
<script src="//unpkg.com/wikiparser-node@browser/bundle/bundle.min.js"></script>
<!-- ECMAScript 2017 (ES8) 版本且不含 Language Service 功能 -->
<script src="//unpkg.com/wikiparser-node@browser/bundle/bundle-es8.min.js"></script>
```

更多浏览器端可用的插件请查阅对应[文档](./Browser)。

# 使用方法

请查阅[主入口](./Parser)文档和各类 Token 对应的文档。

# 规则

一份完整的语法检查规则列表请见[这里](./Rules)。

# 测试

一份基于 [MediaWiki PHP 解析器](https://gerrit.wikimedia.org/r/plugins/gitiles/mediawiki/core/+/refs/heads/master/tests/parser/)的完整测试列表请见[这里](http://bhsd-harry.github.io/wikiparser-node/tests.html)。
