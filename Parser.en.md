- [Introduction](#introduction)
- [Properties](#properties)
	- [config](#config)
	- [i18n](#i18n)
	- [conversionTable](#conversiontable)
	- [redirects](#redirects)
- [Methods](#methods)
	- [normalizeTitle](#normalizetitle)
	- [parse](#parse)
	- [isInterwiki](#isinterwiki)

## Other Languages

- [简体中文](./Parser)

# Introduction

The main entry point of the program is an object called `Parser`. Typically, the first step in all operations is to generate a complete syntax tree via the [Parser.parse](#parse) method, then query and modify the syntax tree to output the wikitext.

✅ Available in the [Mini](./Home.en#mini) and [Browser](./Home.en#browser) versions.

```javascript
const Parser = require('wikiparser-node'); // CommonJS
```

or

```javascript
import Parser from 'wikiparser-node'; // ES module
```

# Properties

## config

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The absolute path or relative path to the parsing configurations. The default configurations include [Chinese Wikipedia](https://zh.wikipedia.org) (`zhwiki`), [Moegirlpedia](https://zh.moegirl.org.cn) (`moegirl`) and [LLWiki](https://llwiki.org) (`llwiki`). To customize the parsing configuration of a MediaWiki site, please refer to [`.schema.json`](../blob/main/config/.schema.json) for the relevant content.

```js
// config
Parser.config = 'zhwiki'; // Use the default configuration of Chinese Wikipedia
assert.strictEqual(Parser.normalizeTitle('WP:首页').ns, 4); // WP is the alias of the Project namespace
var {firstChild} = Parser.parse('<img>');
assert.equal(firstChild, '<img>');
assert.strictEqual(firstChild.type, 'text'); // Chinese Wikipedia does not support the <img> tag
```
</details>

## i18n

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The absolute path or relative path to the language file used to specify the linting message. The default language is English, and other preset languages include [Simplified Chinese](../blob/main/i18n/zh-hans.json) and [Traditional Chinese](../blob/main/i18n/zh-hant.json).

```js
// i18n
Parser.i18n = './i18n/zh-hans';
var [error] = Parser.parse('<!--').lint();
assert.strictEqual(error.message, '未闭合的HTML注释');
```
</details>

## conversionTable

<details>
	<summary>Expand</summary>

**type**: `Map<string, string>`  
Used to define unidirectional [language variant conversion](https://zh.wikipedia.org/wiki/Help:AC).

```js
// conversionTable
Parser.conversionTable.set('頁', '页');
assert.strictEqual(Parser.normalizeTitle('首頁').title, '首页');
```
</details>

## redirects

<details>
	<summary>Expand</summary>

**type**: `Map<string, string>`  
Used to define [redirects](https://www.mediawiki.org/wiki/Help:Redirects). Note that the page name must be capitalized and spaces must be replaced with underscores.

```js
// redirects
Parser.redirects.set('Main_page', '首页');
assert.strictEqual(Parser.normalizeTitle('main page').title, '首页');
```
</details>

# Methods

## normalizeTitle

<details>
	<summary>✅ Expand</summary>

**param**: `string` Title (with or without namespace prefix)  
**param**: `number` Namespace, default to `0`  
**returns**: [`Title`](./Title.en)   
Normalize the page title. Note that when using the default parsing configurations, no interwiki information will be included.

```js
// normalizeTitle
Parser.config = 'moegirl'; // Interwiki prefixes depend on the specific settings of each MediaWiki site
var title = Parser.normalizeTitle('zhwp:模板:lang#參考資料');
assert.deepStrictEqual({...title}, {
		ns: 10,
		interwiki: 'zhwp',
		fragment: '參考資料',
		valid: true,
		encoded: false,
		conversionTable: new Map(),
		redirects: new Map(),
	},
);
assert.strictEqual(title.title, 'zhwp:Template:Lang');
```
</details>

## parse

<details>
	<summary>✅ Expand</summary>

**param**: `string` Wikitext  
**param**: `boolean` Whether to be transcluded  
**returns**: [`Token`](./Token.en)  
Parse wikitext.

```js
// parse
var wikitext = '<includeonly>i</includeonly><noinclude>n</noinclude>';
assert.strictEqual(Parser.parse(wikitext).text(), 'n');
assert.strictEqual(Parser.parse(wikitext, true).text(), 'i');
```
</details>

## isInterwiki

<details>
	<summary>Expand</summary>

**param**: `string` Interwiki link  
**returns**: `RegExpExecArray | null`  
Determine whether it is an [interwiki link](https://www.mediawiki.org/wiki/Manual:Interwiki). Note that when using the default parsing configurations, no interwiki information will be included.

```js
// isInterwiki
Parser.config = 'moegirl'; // Interwiki prefixes depend on the specific settings of each MediaWiki site
assert.deepStrictEqual(
	Parser.isInterwiki('zhwp:首页'),
	Object.assign(['zhwp:', 'zhwp'], {
		index: 0, input: 'zhwp:首页', groups: undefined,
	}),
);
```
</details>
