- [Introduction](#introduction)
- [Other Versions](#other-versions)
	- [Mini](#mini)
	- [Browser-compatible](#browser-compatible)
- [Installation](#installation)
	- [Node.js](#nodejs)
	- [Browser](#browser-compatible)
- [Usage](#usage)
- [Rules](#rules)
- [Tests](#tests)

# Other Languages

- [简体中文](./Home)

# Introduction

WikiParser-Node is an offline [Wikitext](https://www.mediawiki.org/wiki/Wikitext) parser developed by Bhsd for the [Node.js](https://nodejs.org/) environment. It can parse almost all wiki syntax and generate an [Abstract Syntax Tree (AST)](https://en.wikipedia.org/wiki/Abstract_syntax_tree). It also allows for easy querying and modification of the AST, and returns the modified wikitext.

Each node of the AST corresponds to a class [Token](./Tokens-%28EN%29) modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class. This Wiki will introduce the properties and methods available for each type of Token corresponding to different wiki syntax.

# Other Versions

## Mini

See [WikiLint](https://www.npmjs.com/package/wikilint). This version provides a [CLI](https://en.wikipedia.org/wiki/Command-line_interface), but only retains the parsing functionality and linting functionality. The parsed AST cannot be modified. It is used in the [Wikitext LSP](https://www.npmjs.com/package/wikitext-lsp) and the [WikiParser Language Server](https://marketplace.visualstudio.com/items?itemName=Bhsd.vscode-extension-wikiparser) VS Code extension.

## Browser-compatible

A browser-compatible version, which can be used for code highlighting or as a linting plugin in conjunction with editors such as [CodeMirror](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) and [Monaco](https://www.npmjs.com/package/monaco-wiki). ([Usage example](https://bhsd-harry.github.io/wikiparser-node))

# Installation

## Node.js

Please install the corresponding version as needed (`WikiParser-Node` or `WikiLint`), for example:

```sh
npm i wikiparser-node
```

or

```sh
npm i wikilint
```

## Browser

You can download the code via CDN, for example:

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node@browser/bundle/bundle-lsp.min.js"></script>
<!-- Excluding the language services -->
<script src="//cdn.jsdelivr.net/npm/wikiparser-node@browser/bundle/bundle.min.js"></script>
<!-- ECMAScript 2017 (ES8) and excluding the language services -->
<script src="//cdn.jsdelivr.net/npm/wikiparser-node@browser/bundle/bundle-es8.min.js"></script>
```

or

```html
<script src="//unpkg.com/wikiparser-node@browser/bundle/bundle-lsp.min.js"></script>
<!-- Excluding the language services -->
<script src="//unpkg.com/wikiparser-node@browser/bundle/bundle.min.js"></script>
<!-- ECMAScript 2017 (ES8) and excluding the language services -->
<script src="//unpkg.com/wikiparser-node@browser/bundle/bundle-es8.min.js"></script>
```

For more browser extensions, please refer to the corresponding [documentation](./Browser-%28EN%29).

# Usage

Please refer to the document of the [main entry](./Parser-%28EN%29) and the corresponding documents of each type of Token.

# Rules

A full list of linting rules can be found [here](./Rules).

# Tests

A complete test list based on the [MediaWiki PHP parser](https://gerrit.wikimedia.org/r/plugins/gitiles/mediawiki/core/+/refs/heads/master/tests/parser/) is available [here](http://bhsd-harry.github.io/wikiparser-node/tests.html).
