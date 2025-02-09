<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [codejar](#codejar)
- [Methods](#methods)
	- [setI18N](#seti18n)
	- [setConfig](#setconfig)
	- [getConfig](#getconfig)
	- [lint](#lint)
	- [highlight](#highlight)
	- [edit](#edit)
- [Constructors](#constructors)
	- [Linter](#linter)
	- [LanguageService](#languageservice)

</details>

# Other Languages

- [简体中文](./wikiparse)

# Introduction

This is a global variable added by the browser [extension](./Browser#base), which can perform various operations such as highlighting static code or text boxes, reporting potential grammar errors, etc.

# Properties

## codejar

<details>
	<summary>Expand</summary>

Requires [CodeJar](./Browser-%28EN%29#codejar) extension.

**type**: [`Promise<(textbox: HTMLTextAreaElement, include?: boolean, linenums?: boolean) => CodeJar>`](https://npmjs.com/package/codejar-async)  
Highlight text box.

```javascript
(await wikiparse.codejar)(document.getElementsByTagName('textarea')[0]);
```

</details>

# Methods

## setI18N

<details>
	<summary>Expand</summary>

**param**: `Record<string, string>`  
Set the language. The default language is English, and other preset languages include [Simplified Chinese](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hans.json) and [Traditional Chinese](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hant.json).

```javascript
const i18n = await (await fetch('https://bhsd-harry.github.io/wikiparser-node/i18n/zh-hans.json')).json();
wikiparse.setI18N(i18n);
```

</details>

## setConfig

<details>
	<summary>Expand</summary>

**param**: [`Config`](./types-%28EN%29#config)  
Set the parsing configuration. Preset configurations include [English Wikipedia](https://en.wikipedia.org) (`enwiki`), [Chinese Wikipedia](https://zh.wikipedia.org) (`zhwiki`), [Moegirlpedia](https://zh.moegirl.org.cn) (`moegirl`) and [LLWiki](https://llwiki.org) (`llwiki`). To customize the parsing configuration of a MediaWiki site, please refer to [`.schema.json`](https://github.com/bhsd-harry/wikiparser-node/blob/main/config/.schema.json) for the relevant content.

```javascript
const config = await (await fetch('https://bhsd-harry.github.io/wikiparser-node/config/zhwiki.json')).json();
wikiparse.setConfig(config);
```

</details>

## getConfig

<details>
	<summary>Expand</summary>

**returns**: [`Promise<Config>`](./types-%28EN%29#config)  
Get the parsing configuration.

```javascript
const config = await wikiparse.getConfig();
```

</details>

## lint

<details>
	<summary>Expand</summary>

**param**: `string` Wikitext  
**param**: `boolean` Whether to be transcluded, default to `false`  
**returns**: [`Promise<LintError[]>`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```javascript
const errors = await wikiparse.lint('[[a]');
```

</details>

## highlight

<details>
	<summary>Expand</summary>

Requires [Highlight](./Browser-%28EN%29#highlight) extension.

**param**: `HTMLElement` The HTML element for the static code  
**param**: `boolean` Whether to be transcluded, default to `false`  
**param**: `boolean` Whether to add line numbers, default to `false`  
**param**: `number` The starting value of line numbers, optional  
**returns**: `Promise<void>`  
Highlight static code.

```javascript
wikiparse.highlight(document.getElementsByTagName('pre')[0], false, true);
```

</details>

## edit

<details>
	<summary>Expand</summary>

(Deprecated) Requires [Editor](./Browser-%28EN%29#editor) extension.

**param**: `HTMLTextAreaElement` Text box  
**param**: `boolean` Whether to be transcluded, default to `false`  
Highlight text box.

```javascript
wikiparse.edit(document.getElementsByTagName('textarea')[0]);
```

</details>

# Constructors

## Linter

See [Linter](./wikiparse.Linter-%28EN%29).

## LanguageService

See [LanguageService](./wikiparse.LanguageService-%28EN%29).
