- [Introduction](#introduction)
- [Direct use](#direct-use)
- [Extensions](#extensions)
	- [Base](#base)
	- [CodeJar](#codejar)
	- [Editor](#editor)
	- [Highlight](#highlight)
	- [Lint](#lint)
	- [LSP](#lsp)
	- [Parse](#parse)

# Other Languages

- [简体中文](./Browser)

# Introduction

A simplified API is provided for browsers, which does not support modifying the syntax tree. In general, it is recommended to use the various [extensions](#extensions) listed below rather than [direct use](#direct-use).

# Direct use

If you are using WikiParser-Node through [extensions](#extensions), skip this section.

You can download the code through CDN, such as:

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node"></script>
```

or

```html
<script src="//unpkg.com/wikiparser-node/bundle/bundle-lsp.min.js"></script>
```

This script will add a global variable [`Parser`](./Parser-%28EN%29).

# Extensions

## Base

This is the base extension, and is also a dependency of other extensions. You can download the code through CDN (it is recommended to use [jsDelivr](https://www.jsdelivr.com/) to combine multiple extensions), such as:

```html
<script src="//cdn.jsdelivr.net/npm/wikiparser-node/extensions/dist/base.min.js"></script>
```

or

```html
<script src="//unpkg.com/wikiparser-node/extensions/dist/base.js"></script>
```

This script will add a global variable `wikiparse`, and its methods are documented [here](./wikiparse-%28EN%29).

## CodeJar

This extension adds an [`codejar`](./wikiparse-%28EN%29#codejar) property to the global variable `wikiparse`, which can be used to highlight text boxes. You can test the effect [here](https://bhsd-harry.github.io/wikiparser-node/#editor). You can download the code through CDN:

```html
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/wikiparser-node/extensions/ui.css">
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/codejar.min.js"></script>
```

## Editor

This extension adds an [`edit`](./wikiparse-%28EN%29#edit) method to the global variable `wikiparse`, which can be used to highlight text boxes. You can download the code through CDN:

```html
<link rel="stylesheet" href="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/ui.css,npm/wikiparser-node/extensions/editor.min.css">
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/editor.min.js"></script>
```

## Highlight

This extension adds a [`highlight`](./wikiparse-%28EN%29#highlight) method to the global variable `wikiparse`, which can be used to highlight static code. You can test the effect [here](https://bhsd-harry.github.io/wikiparser-node/#highlighter). You can download the code through CDN:

```html
<link rel="stylesheet" href="//cdn.jsdelivr.net/npm/wikiparser-node/extensions/ui.css">
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/highlight.min.js"></script>
```

## Lint

This extension adds a [`Linter`](./wikiparse.Linter-%28EN%29) constructor to the global variable `wikiparse`, which can be used to report grammar errors. You can test the effect [here](https://bhsd-harry.github.io/wikiparser-node/#linter). You can download the code through CDN:

```html
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/lint.min.js"></script>
```

## LSP

This extension adds a [`LanguageService`](./wikiparse.LanguageService-%28EN%29) constructor to the global variable `wikiparse`, which can be used as a language server. You can download the code through CDN:

```html
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/lsp.min.js"></script>
```

## Parse

This extension adds a [`parse`](./wikiparse-%28EN%29#parse) method to the global variable `wikiparse`, which can be used to parse wikitext into a navigable tree. You can download the code through CDN:

```html
<script src="//cdn.jsdelivr.net/combine/npm/wikiparser-node/extensions/dist/base.min.js,npm/wikiparser-node/extensions/dist/parse.min.js"></script>
```
