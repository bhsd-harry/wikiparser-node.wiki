- [简介](#简介)
- [使用者](#使用者)
- [其他版本](#其他版本)
	- [WikiLint](#wikilint)
	- [WikiParser-Template](#wikiparser-template)
	- [浏览器版本](#浏览器版本)
	- [WikiParser-HTML](#wikiparser-html)
- [安装方法](#安装方法)
	- [Node.js](#nodejs)
		- [可选依赖](#可选依赖)
	- [浏览器](#浏览器)
- [使用方法](#使用方法)
- [示例](#示例)
- [规则](#规则)
- [测试](#测试)
- [相关软件包](#相关软件包)

# Other Languages

- [English](./Home-%28EN%29)

# 简介

WikiParser-Node 是一款由 [Bhsd](https://github.com/bhsd-harry) 开发的基于 [Node.js](https://nodejs.org/) 环境的离线[维基文本](https://www.mediawiki.org/wiki/Wikitext)语法解析器，可以解析几乎全部的[维基语法](https://www.mediawiki.org/wiki/Help:Advanced_editing)并生成[语法树](https://en.wikipedia.org/wiki/Abstract_syntax_tree)，还可以很方便地对语法树进行查询和修改，最后返回修改后的维基文本。

语法树的每个节点对应一个仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的类 [Token](./Tokens)。本 Wiki 将依次介绍不同维基语法对应的各类 Token 可用的属性和方法。

# 使用者

<div align="center">
<a href="https://helix-editor.com/"><img src="https://helix-editor.com/logo.svg" width="50" height="50" alt="Helix"></a><!-- https://github.com/helix-editor/helix 46.6k stars -->
<a href="http://www.qbittorrent.org/"><img src="https://raw.githubusercontent.com/qbittorrent/qBittorrent/master/src/icons/qbittorrent-tray.svg" width="50" height="50" alt="qBittorrent"></a><!-- https://github.com/qbittorrent/qBittorrent 40.9k stars -->
<a href="https://www.mediawiki.org/"><img src="https://www.mediawiki.org/static/images/icons/mediawikiwiki.svg" width="50" height="50" alt="MediaWiki"></a><!-- https://github.com/wikimedia/mediawiki 5.2k stars -->
<a href="https://euporie.readthedocs.io/en/latest/"><img src="https://raw.githubusercontent.com/joouha/euporie/dev/docs/_static/favicon.svg" width="50" height="50" alt="euporie"></a><!-- https://github.com/joouha/euporie 2.7k stars -->
<a href="https://flow-control.dev/"><img src="https://github.com/neurocyte/flow-website/blob/master/assets/img/flow-control.png?raw=true" width="50" height="50" alt="Flow Control"></a><!-- https://github.com/neurocyte/flow 2.5k stars -->
<a href="https://lsp.sublimetext.io/"><img src="https://raw.githubusercontent.com/sublimelsp/LSP/main/icons/lsp_logo.svg" width="50" height="50" alt="LSP for Sublime Text"></a><!-- https://github.com/sublimelsp/LSP 1.8k stars -->
</div>

# 其他版本

## [WikiLint](https://www.npmjs.com/package/wikilint)

这个轻量版本提供了 [CLI](https://en.wikipedia.org/wiki/Command-line_interface)，但仅保留了解析和语法错误分析功能。虽然牺牲了语法树修改和 HTML 渲染的能力，但换来了 2.4 倍的执行速度提升。可以在 CI 流水线中集成 WikiLint 以自动检查维基内容（例如 [qBittorrent](https://github.com/qbittorrent/wiki/blob/master/.pre-commit-config.yaml)）。

这个版本为 [Wikitext 语言服务器协议](https://www.npmjs.com/package/wikitext-lsp)提供支持，可为 [VS Code](https://marketplace.visualstudio.com/items?itemName=Bhsd.vscode-extension-wikiparser)、[Sublime Text](https://lsp.sublimetext.io/language_servers/#mediawiki) 和 [Helix](https://github.com/helix-editor/helix/wiki/Language-Server-Configurations#wikitext) 等编辑器提供多种语言服务。

可用的语法检查规则列表请见[这里](./Rules)。

**注意**: WikiLint 的主版本号始终比 WikiParser-Node 的主版本号高 1。

## [WikiParser-Template](https://www.npmjs.com/package/wikiparser-template)

一个轻量级版本，仅支持模板的解析和操作。这个版本适用于仅需要处理模板的使用场景，例如某些专注于模板操作的的机器人或网络工具（例如 [GANReviewTool](https://en.wikipedia.org/wiki/User:Novem_Linguae/Scripts/GANReviewTool)）。

## [浏览器版本](./Browser)

兼容浏览器的版本，可用于代码高亮或是搭配 [CodeMirror](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) 和 [Monaco](https://www.npmjs.com/package/monaco-wiki) 等编辑器作为[语言服务器协议（LSP）](https://microsoft.github.io/language-server-protocol/)插件（[使用实例展示](https://bhsd-harry.github.io/wikiparser-node)）。自 MediaWiki 1.45 版本起已集成到 MediaWiki 官方 [CodeMirror 扩展](https://www.mediawiki.org/wiki/Extension:CodeMirror)中。

为了确保在浏览器环境中获得最大的响应速度，解析器经过了速度和内存使用的优化，同时有意排除了语法树修改和 HTML 渲染功能，以防止阻塞主线程。

## [WikiParser-HTML](https://www.npmjs.com/package/wikiparser-html)

一个仅支持浏览器环境下的解析和 HTML 渲染的版本。与 Node.js 版本相比，一些扩展标签不被支持。您可以在这个[演示网页](https://bhsd-harry.github.io/wikiparser-node/#renderer)中试用。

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

### 可选依赖

您可以安装以下任意可选库来启用高级功能：

| 库 | 功能 |
| :-: | --- |
| `mathoid-texvcjs` | 诊断和渲染 `<math>` 和 `<chem>` 扩展标签 |
| `stylelint-config-recommended` | 诊断 `style` 属性 |
| `vscode-css-languageservice` | `style` 属性的 CSS 语言服务 |
| `vscode-html-languageservice` | HTML 标签的语言服务 |
| `vscode-json-languageservice` | `<templatedata>`、`<mapframe>` 和 `<maplink>` 标签的 JSON 语言服务 |
| `ajv` + `ajv-errors` | 渲染 `<templatedata>` 扩展标签时的 JSON Schema 验证 |
| `katex` | 渲染 `<math>` 和 `<chem>` 扩展标签 |
| `prismjs` + `prism-wiki` | 渲染 `<syntaxhighlight>` 扩展标签时的语法高亮 |

```sh
# 完整的语言服务特性（用于 `Parser.createLanguageService()`）
npm i mathoid-texvcjs stylelint-config-recommended vscode-css-languageservice vscode-html-languageservice vscode-json-languageservice

# 完整的 HTML 渲染特性（用于 `Parser.toHtml()`）
npm i ajv ajv-errors katex mathoid-texvcjs prismjs prism-wiki
```

## 浏览器

可以通过 CDN 下载代码，如：

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node"></script>
```

或

```html
<script src="//unpkg.com/wikiparser-node/bundle/bundle-lsp.min.js"></script>
```

更多浏览器端可用的插件请查阅对应[文档](./Browser)。

# 使用方法

请查阅[主入口](./Parser)文档和各类 [Token](./Tokens) 对应的文档。

# 示例

- [关于重定向的示例](./Examples-%28redirect%29)
- [关于模板的示例](./Examples-%28template%29)
- [关于章节标题的示例](./Examples-%28section-header%29)
- [关于扩展标签/HTML 标签的示例](./Examples-%28tag%29)
- [关于表格的示例](./Examples-%28table%29)
- [关于内部链接的示例](./Examples-%28internal-link%29)
- [关于外部链接的示例](./Examples-%28external-link%29)
- [关于列表的示例](./Examples-%28list%29)

# 规则

一份完整的语法检查规则列表请见[这里](./Rules)。

# 测试

WikiParser-Node 已使用包含约 3,000 个测试用例的官方 [MediaWiki PHP 解析器测试集](https://gerrit.wikimedia.org/r/plugins/gitiles/mediawiki/core/+/refs/heads/master/tests/parser/)进行了广泛的测试，这些测试用例涵盖了维基文本的各种边缘情况和特殊情况。测试结果可在[这里](https://bhsd-harry.github.io/wikiparser-node/tests.html)查看。

# 相关软件包

|软件包|平台|描述|
|:-:|:-:|-|
|[wikiparser-node](https://www.npmjs.com/package/wikiparser-node)|Node.js<br>浏览器（除渲染功能）|功能齐全的维基文本解析器、语言服务和渲染器|
|[wikilint](https://www.npmjs.com/package/wikilint)|Node.js|维基文本语法检查器|
|[wikiparser-template](https://www.npmjs.com/package/wikiparser-template)|Node.js<br>browser|轻量级模板解析器|
|[wikiparser-html](https://www.npmjs.com/package/wikiparser-html)|browser|维基文本渲染器|
|[wikitext-lsp](https://www.npmjs.com/package/wikitext-lsp)|Node.js|维基文本语言服务器协议实现|
