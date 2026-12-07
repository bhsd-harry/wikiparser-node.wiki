- [Introduction](#introduction)
- [Used by](#used-by)
- [Other Versions](#other-versions)
	- [WikiLint](#wikilint)
	- [WikiParser-Template](#wikiparser-template)
	- [Browser-compatible](#browser-compatible)
	- [WikiParser-HTML](#wikiparser-html)
- [Installation](#installation)
	- [Node.js](#nodejs)
		- [Optional dependencies](#optional-dependencies)
	- [Browser](#browser-compatible)
- [Usage](#usage)
- [Examples](#examples)
- [Rules](#rules)
- [Tests](#tests)
- [Related packages](#related-packages)

# Other Languages

- [简体中文](./Home)

# Introduction

WikiParser-Node is an offline [Wikitext](https://www.mediawiki.org/wiki/Wikitext) parser developed by [Bhsd](https://github.com/bhsd-harry) for the [Node.js](https://nodejs.org/) environment. It can parse almost all [wiki syntax](https://www.mediawiki.org/wiki/Help:Advanced_editing) and generate an [Abstract Syntax Tree (AST)](https://en.wikipedia.org/wiki/Abstract_syntax_tree). It also allows for easy querying and modification of the AST, and returns the modified Wikitext.

Each node of the AST corresponds to a class [Token](./Tokens-%28EN%29) modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class. This Wiki will introduce the properties and methods available for each type of Token corresponding to different wiki syntax.

# Used by

<div align="center">
<a href="https://helix-editor.com/"><img src="https://helix-editor.com/logo.svg" width="50" height="50" alt="Helix"></a><!-- https://github.com/helix-editor/helix 46.6k stars -->
<a href="http://www.qbittorrent.org/"><img src="https://raw.githubusercontent.com/qbittorrent/qBittorrent/master/src/icons/qbittorrent-tray.svg" width="50" height="50" alt="qBittorrent"></a><!-- https://github.com/qbittorrent/qBittorrent 40.9k stars -->
<a href="https://www.mediawiki.org/"><img src="https://www.mediawiki.org/static/images/icons/mediawikiwiki.svg" width="50" height="50" alt="MediaWiki"></a><!-- https://github.com/wikimedia/mediawiki 5.2k stars -->
<a href="https://euporie.readthedocs.io/en/latest/"><img src="https://raw.githubusercontent.com/joouha/euporie/dev/docs/_static/favicon.svg" width="50" height="50" alt="euporie"></a><!-- https://github.com/joouha/euporie 2.7k stars -->
<a href="https://flow-control.dev/"><img src="https://github.com/neurocyte/flow-website/blob/master/assets/img/flow-control.png?raw=true" width="50" height="50" alt="Flow Control"></a><!-- https://github.com/neurocyte/flow 2.5k stars -->
<a href="https://lsp.sublimetext.io/"><img src="https://raw.githubusercontent.com/sublimelsp/LSP/main/icons/lsp_logo.svg" width="50" height="50" alt="LSP for Sublime Text"></a><!-- https://github.com/sublimelsp/LSP 1.8k stars -->
</div>

# Other Versions

## [WikiLint](https://www.npmjs.com/package/wikilint)

This version provides a [CLI](https://en.wikipedia.org/wiki/Command-line_interface), but only retains the parsing and linting functionality. At the cost of losing AST modification and HTML rendering capabilities, it executes 2.4x faster. Projects can use WikiLint in their CI pipelines to automatically lint wiki content (e.g., [qBittorrent](https://github.com/qbittorrent/wiki/blob/master/.pre-commit-config.yaml)).

It powers the [Wikitext LSP](https://www.npmjs.com/package/wikitext-lsp), which provides multiple language services for editors such as [VS Code](https://marketplace.visualstudio.com/items?itemName=Bhsd.vscode-extension-wikiparser), [Sublime Text](https://lsp.sublimetext.io/language_servers/#mediawiki), and [Helix](https://github.com/helix-editor/helix/wiki/Language-Server-Configurations#wikitext).

A list of available linting rules can be found [here](./Rules).

**Note**: The major version number of WikiLint is always higher than that of WikiParser-Node by 1.

## [WikiParser-Template](https://www.npmjs.com/package/wikiparser-template)

A lightweight version that only supports parsing and manipulation of templates. This version is designed for use cases where only template processing is needed, such as certain types of bots or web tools (e.g., [GANReviewTool](https://en.wikipedia.org/wiki/User:Novem_Linguae/Scripts/GANReviewTool)) that focus on template manipulation.

## [Browser-compatible](./Browser-%28EN%29)

A browser-compatible version, which can be used for code highlighting or as a [LSP](https://microsoft.github.io/language-server-protocol/) plugin in conjunction with editors such as [CodeMirror](https://www.npmjs.com/package/@bhsd/codemirror-mediawiki) and [Monaco](https://www.npmjs.com/package/monaco-wiki) ([Usage example](https://bhsd-harry.github.io/wikiparser-node)). It has been integrated into the MediaWiki official [CodeMirror extension](https://www.mediawiki.org/wiki/Extension:CodeMirror) since MediaWiki Release 1.45.

To ensure maximum responsiveness within browser environments, the parser is optimized for speed and memory usage while AST manipulation and HTML rendering are intentionally excluded to prevent main-thread blocking.

## [WikiParser-HTML](https://www.npmjs.com/package/wikiparser-html)

A version that only supports parsing and HTML rendering for the browser environment. Some extension tags are not supported compared to the Node.js version. You can try it out in the [browser demo](https://bhsd-harry.github.io/wikiparser-node/#renderer).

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

### Optional dependencies

You can install any of the following optional packages to enable advanced features:

| Package | Purpose |
| :-: | --- |
| `mathoid-texvcjs` | Diagnostics and HTML conversion support for `<math>` and `<chem>` extension tags |
| `stylelint-config-recommended` | Diagnostics for `style` attributes |
| `vscode-css-languageservice` | CSS language support for `style` attributes |
| `vscode-html-languageservice` | Language support for HTML tags |
| `vscode-json-languageservice` | JSON language support for `<templatedata>`, `<mapframe>` and `<maplink>` tags |
| `ajv` + `ajv-errors` | HTML conversion support for `<templatedata>` extension tags |
| `katex` | HTML conversion support for `<math>` and `<chem>` extension tags |
| `prismjs` + `prism-wiki` | Syntax highlighting of `<syntaxhighlight>` extension tags |

```sh
# Full LanguageService features for `Parser.createLanguageService()`
npm i mathoid-texvcjs stylelint-config-recommended vscode-css-languageservice vscode-html-languageservice vscode-json-languageservice

# Full HTML conversion support for `Parser.toHtml()`
npm i ajv ajv-errors katex mathoid-texvcjs prismjs prism-wiki
```

## Browser

You can download the code via CDN, for example:

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node"></script>
```

or

```html
<script src="//unpkg.com/wikiparser-node/bundle/bundle-lsp.min.js"></script>
```

For more browser extensions, please refer to the corresponding [documentation](./Browser-%28EN%29).

# Usage

Please refer to the document of the [main entry](./Parser-%28EN%29) and the corresponding documents of each type of [Token](./Tokens-%28EN%29).

# Examples

- [Examples about redirects](./Examples-%28redirect%29-%28EN%29)
- [Examples about templates](./Examples-%28template%29-%28EN%29)
- [Examples about section headers](./Examples-%28section-header%29-%28EN%29)
- [Examples about extension/HTML tags](./Examples-%28tag%29-%28EN%29)
- [Examples about tables](./Examples-%28table%29-%28EN%29)
- [Examples about internal links](./Examples-%28internal-link%29-%28EN%29)
- [Examples about external links](./Examples-%28external-link%29-%28EN%29)
- [Examples about lists](./Examples-%28list%29-%28EN%29)

# Rules

A full list of linting rules can be found [here](./Rules).

# Tests

WikiParser-Node has been extensively tested against the official [MediaWiki PHP parser tests](https://gerrit.wikimedia.org/r/plugins/gitiles/mediawiki/core/+/refs/heads/master/tests/parser/) with ~3,000 test cases, covering various edge cases and peculiarities of Wikitext. These tests are available [here](https://bhsd-harry.github.io/wikiparser-node/tests.html).

# Related packages

|Package|Platform|Description|
|:-:|:-:|-|
|[wikiparser-node](https://www.npmjs.com/package/wikiparser-node)|Node.js<br>browser (excluding renderer)|Full-featured Wikitext parser, language service and renderer|
|[wikilint](https://www.npmjs.com/package/wikilint)|Node.js|Wikitext linter|
|[wikiparser-template](https://www.npmjs.com/package/wikiparser-template)|Node.js<br>browser|Lightweight template parser|
|[wikiparser-html](https://www.npmjs.com/package/wikiparser-html)|browser|Wikitext renderer|
|[wikitext-lsp](https://www.npmjs.com/package/wikitext-lsp)|Node.js|Wikitext Language Server Protocol implementation|
