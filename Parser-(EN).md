<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [config ✅](#config)
	- [configPaths ✅](#configpaths)
	- [conversionTable](#conversiontable)
	- [debugging](#debugging)
	- [i18n ✅](#i18n)
	- [lintConfig ✅](#lintconfig)
	- [redirects](#redirects)
	- [rules ✅](#rules)
	- [templateDir](#templatedir)
	- [templates](#templates)
	- [viewOnly](#viewonly)
	- [warning](#warning)
- [Methods](#methods)
	- [callParserFunction](#callparserfunction)
	- [createLanguageService ✅](#createlanguageservice)
	- [fetchConfig](#fetchconfig)
	- [getConfig ✅](#getconfig)
	- [getWMFSite](#getwmfsite)
	- [isInterwiki](#isinterwiki)
	- [lint ✅](#lint)
	- [normalizeTitle ✅](#normalizetitle)
	- [parse ✅](#parse)
	- [print 🌐](#print)
	- [setFunctionHook](#setfunctionhook)
	- [setHook](#sethook)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./Parser)

# Introduction

The main entry point of the program is an object called `Parser`. Typically, the first step in all operations is to generate a complete syntax tree via the [Parser.parse](#parse) method, then query and modify the syntax tree to output the Wikitext.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

```cjs
const Parser = require('wikiparser-node'); // CommonJS
```

or

```mjs
import Parser from 'wikiparser-node'; // ES module
```

or

```cts
import Parser = require('wikiparser-node'); // TypeScript
```

# Properties

## config

<details>
	<summary>✅ Expand</summary>

**type**: [`Config | string`](./types-%28EN%29#config)  
The absolute path or relative path to the parsing configurations, or a complete configuration object. The default configurations include [English Wikipedia](https://en.wikipedia.org) (`enwiki`), [Chinese Wikipedia](https://zh.wikipedia.org) (`zhwiki`), [Japanese Wikipedia](https://ja.wikipedia.org) (`jawiki`), [Moegirlpedia](https://zh.moegirl.org.cn) (`moegirl`) and [LLWiki](https://llwiki.org) (`llwiki`). To customize the parsing configuration of a MediaWiki site, please refer to [`.schema.json`](https://github.com/bhsd-harry/wikiparser-node/blob/main/config/.schema.json) for the relevant content.

For MediaWiki sites with [Extension:CodeMirror](https://mediawiki.org/wiki/Extension:CodeMirror) installed, you can use the [`Parser.fetchConfig`](#fetchconfig) method to fetch the parsing configurations automatically.

```js
// config (Node.js)
var config;
// Use the default configuration of Chinese Wikipedia
Parser.config = "zhwiki";
config = Parser.getConfig();
// Equivalent to the above using relative paths
Parser.config = "./config/zhwiki";
assert.deepStrictEqual(Parser.getConfig(), config);
```

</details>

## configPaths

<details>
	<summary>✅ Expand</summary>

*version added: 1.25.1*

**type**: `string[]`  
Additional paths to search for parsing configurations. The default value is an empty array. The paths in this array will be searched before the default configuration path.

```js
// configPaths (Node.js)
Parser.configPaths.push("config");
Parser.config = "./enwiki";
assert.strictEqual(Parser.getConfig().articlePath, "/wiki/$1");
```

</details>

## conversionTable

<details>
	<summary>Expand</summary>

**type**: `Map<string, string>`  
Used to define unidirectional [language variant conversion](https://zh.wikipedia.org/wiki/Help:AC).

```js
// conversionTable (main)
Parser.conversionTable.set("頁", "页");
assert.strictEqual(Parser.normalizeTitle("首頁").title, "首页");
```

</details>

## debugging

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether to output debugging messages, defaults to `false`.

</details>

## i18n

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The absolute path or relative path to the language file used to specify the linting message. The default language is English, and other preset languages include [Simplified Chinese](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hans.json) and [Traditional Chinese](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hant.json).

```js
// i18n (Node.js)
var message;
Parser.i18n = "zh-hans";
[{message}] = Parser.parse("<!--").lint();
assert.strictEqual(message, "未闭合的HTML注释");
Parser.i18n = "./i18n/zh-hans"; // Equivalent to the above using relative paths
[{message}] = Parser.parse("<!--").lint();
assert.strictEqual(message, "未闭合的HTML注释");
Parser.i18n = {"unclosed-comment": "unclosed HTML comment"};
[{message}] = Parser.parse("<!--").lint();
assert.strictEqual(message, "unclosed HTML comment");
```

</details>

## lintConfig

<details>
	<summary>✅ Expand</summary>

*version added: 1.22.0*

**type**: [`LintConfig`](./types-%28EN%29#lintconfig)  
See [Rules](./Rules#configuration) for instructions on how to configure linting rules.

</details>

## redirects

<details>
	<summary>Expand</summary>

**type**: `Map<string, string>`  
Used to define [redirects](https://www.mediawiki.org/wiki/Help:Redirects). Note that the page name must be capitalized and spaces must be replaced with underscores.

```js
// redirects (main)
var title;
Parser.redirects.set("main_page", "project : 首页#EN");
title = Parser.normalizeTitle("main page");
assert.strictEqual(title.title, "Project:首页");
assert.equal(title, "Project:首页#EN");
```

</details>

## rules

<details>
	<summary>✅ Expand</summary>

*version added: 1.5.1*

**type**: [`LintError.Rule[]`](./types-%28EN%29#linterror)  
All linting rules.

```js
// rules (Node.js)
assert.deepStrictEqual(
	Parser.rules,
	[
		"arg-in-ext",
		"blank-alt",
		"bold-header",
		"format-leakage",
		"fostered-content",
		"h1",
		"illegal-attr",
		"insecure-style",
		"invalid-gallery",
		"invalid-imagemap",
		"invalid-invoke",
		"invalid-isbn",
		"invalid-json",
		"invalid-ref",
		"invalid-url",
		"lonely-apos",
		"lonely-bracket",
		"lonely-http",
		"nested-link",
		"no-arg",
		"no-duplicate",
		"no-ignored",
		"obsolete-attr",
		"obsolete-tag",
		"parsing-order",
		"pipe-like",
		"required-attr",
		"syntax-like",
		"table-layout",
		"tag-like",
		"unbalanced-header",
		"unclosed-comment",
		"unclosed-quote",
		"unclosed-table",
		"unescaped",
		"unknown-page",
		"unmatched-tag",
		"unterminated-url",
		"url-encoding",
		"var-anchor",
		"void-ext",
		"invalid-css",
		"invalid-math",
	],
);
```

</details>

## templateDir

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**type**: `string`  
The absolute path or relative path to the directory of templates used by [`Token#expand`](./Token-%28EN%29#expand). In a Windows file system, the colon (`:`) in the page title needs to be replaced with a [modifier letter colon](https://en.wikipedia.org/wiki/Colon_%28letter%29) (`꞉`).

</details>

## templates

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**type**: `Map<string, string>`  
Instead of [`Parser.templateDir`](#templatedir), the templates can also be manually added to this map. The key is the title of the template, and the value is the Wikitext of the template.

```js
// templates (main)
Parser.templates.set("template:a", "1");
assert.equal(Parser.parse("{{a}}").expand(), "1");
```

</details>

## viewOnly

<details>
	<summary>Expand</summary>

*version added: 1.9.0*

**type**: `boolean`  
Whether to parse the content without changing, defaults to `false`. When set to `true`, the parser's performance will be improved.

</details>

## warning

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether to output warning messages, defaults to `true`.

</details>

# Methods

## callParserFunction

<details>
	<summary>Expand</summary>

*version added: 1.31.0*

**param**: `string` The parser function name  
**param**: `string | string[] | Record<string, string>` Arguments of the parser function, optional  
**returns**: `string`  
Call a parser function.

```js
// callParserFunction (main)
assert.strictEqual(Parser.callParserFunction("articlepath"), "/wiki/$1");
assert.strictEqual(Parser.callParserFunction("lcfirst", "HELLO"), "hELLO");
assert.strictEqual(Parser.callParserFunction("ns", ["3"]), "User talk");
assert.strictEqual(
	Parser.callParserFunction("localurl", {1: "Hello World", action: "edit"}),
	"/wiki/Hello_World?action=edit",
);
Parser.setFunctionHook("invoke", () => "LuaModule");
assert.strictEqual(Parser.callParserFunction("invoke"), "LuaModule");
```

</details>

## createLanguageService

<details>
	<summary>✅ Expand</summary>

*version added: 1.16.1*

**param**: `object` The document object, optional  
**returns**: [`LanguageService`](./LanguageService-%28EN%29)  
Create a language service task. Note that calling this method will automatically set [`viewOnly`](#viewonly) to `true`.

</details>

## fetchConfig

<details>
	<summary>Expand</summary>

*version added: 1.18.4*

**param**: `string` The site nickname  
**param**: `string` The script path  
**param**: `string` The URI for a wiki userpage or the email address of the user, optional  
**returns**: [`Promise<Config>`](./types-%28EN%29#config)  
Fetch the parsing configurations for the specified MediaWiki site with [Extension:CodeMirror](https://mediawiki.org/wiki/Extension:CodeMirror) installed.

```javascript
Parser.fetchConfig("frwiki", "https://fr.wikipedia.org/w/", "user@example.net");
```

</details>

## getConfig

<details>
	<summary>✅ Expand</summary>

**returns**: [`Config`](./types-%28EN%29#config)  
Get the parsing configurations.

</details>

## getWMFSite

<details>
	<summary>Expand</summary>

*version added: 1.22.0*

**param**: `string` The script path  
**returns**: `[string, string]`  
Get the nickname and hostname of a WMF site.

```js
// getWMFSite (Node.js)
assert.deepStrictEqual(
	Parser.getWMFSite("https://en.wikipedia.org/w/"),
	["enwiki", "https://en.wikipedia.org"],
);
assert.deepStrictEqual(
	Parser.getWMFSite("https://zh.wiktionary.org/w/"),
	["zhwiktionary", "https://zh.wiktionary.org"],
);
```

</details>

## isInterwiki

<details>
	<summary>Expand</summary>

**param**: `string` Interwiki link  
**returns**: `RegExpExecArray | null`  
Determine whether it is an [interwiki link](https://www.mediawiki.org/wiki/Manual:Interwiki). Note that when using the default parsing configurations, no interwiki information will be included.

```js
// isInterwiki (main)
Parser.getConfig();
Parser.config.interwiki = ["mw"];
assert.deepStrictEqual(
	Parser.isInterwiki("mw :Main_Page"),
	Object.assign(["mw :", "mw"], {
		index: 0,
		input: "mw :Main Page",
		groups: undefined,
		indices: Object.assign([[0, 4], [0, 2]], {groups: undefined}),
	}),
);
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

*version added: 1.32.0*

**param**: `string` Wikitext  
**param**: `string` Page title, optional  
**param**: `boolean` Whether to be transcluded  
**returns**: [`LintError[] & {output?: string}`](./types-%28EN%29#linterror)  
Report potential grammar errors. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

</details>

## normalizeTitle

<details>
	<summary>✅ Expand</summary>

**param**: `string` Title (with or without namespace prefix)  
**param**: `number` Namespace, default to `0`  
**returns**: [`Title`](./Title-%28EN%29)  
Normalize the page title. Note that when using the default parsing configurations, no interwiki information will be included.

```js
// normalizeTitle
var title = Parser.normalizeTitle("lang#參考資料", 10);
assert.strictEqual(title.title, "Template:Lang");
assert.strictEqual(title.fragment, "參考資料");
title = Parser.normalizeTitle("File:<");
assert.ok(!title.valid);
```

```js
// normalizeTitle (main)
var title;
Parser.getConfig();
Parser.config.interwiki = ["zhwp"];
title = Parser.normalizeTitle("zhwp : 模板 : lang#參考資料");
assert.equal(title, "zhwp:Template:Lang#參考資料");
```

</details>

## parse

<details>
	<summary>✅ Expand</summary>

**param**: `string` Wikitext  
**param**: `string` Page title, optional  
**param**: `boolean` Whether to be transcluded  
**param**: `number | string | string[]` Maximum stage of parsing  
**returns**: [`Token`](./Token-%28EN%29)  
Parse Wikitext. Note that the list elements (`ul`, `ol`, `dl`) will not be fully parsed, which needs [`Token#buildLists`](./Token-%28EN%29#buildlists) to be called.

```js
// parse
var wikitext = "<includeonly>i</includeonly><noinclude>n</noinclude>";
assert.strictEqual(Parser.parse(wikitext).text(), "n");
assert.strictEqual(Parser.parse(wikitext, true).text(), "i");
wikitext = "{{a}} [[b]] ";
assert.equal(Parser.parse(wikitext, false, "template").lastChild, " [[b]] ");
// When there is an unknown stage, the text will be parsed to the last stage
assert.equal(Parser.parse(wikitext, false, ["ext", "unknown"]).lastChild, " ");
```

By default, the content of a list item will not be [grouped into a single `list-range` token](./Token-%28EN%29#buildlists). However, this behavior can be changed by setting the maximum stage of parsing to `Infinity` or `'list-range'`.

```js
// parse (main)
var wikitext = "*a";
assert.strictEqual(Parser.parse(wikitext).lastChild.type, "text");
assert.strictEqual(
	Parser.parse(wikitext, false, Infinity).lastChild.type,
	"list-range",
);
assert.strictEqual(
	Parser.parse(wikitext, false, "list-range").lastChild.type,
	"list-range",
);
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

*version added: 1.32.0*

**param**: `string` Wikitext  
**param**: `string` Page title, optional  
**param**: `boolean` Whether to be transcluded  
**returns**: `string`  
Output in HTML format. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

```js
// print (print)
assert.strictEqual(
	Parser.print("<!-- a -->"),
	`<span class="wpb-root"><span class="wpb-comment">&lt;!-- a --&gt;</span></span>`,
);
```

</details>

## setFunctionHook

<details>
	<summary>Expand</summary>

*version added: 1.22.0*

**param**: `string` The name of the parser function  
**param**: [`(token: TranscludeToken, context?: TranscludeToken) => string`](./TranscludeToken-%28EN%29) The handler function  
Define a custom parser function hook. The handler function will be called during [expansion](./Token-%28EN%29#expand) of the parser function, and the return value will be used as the result of expansion.

```js
// setFunctionHook (main)
Parser.setFunctionHook("invoke", token => `[[${token.module}]]`);
assert.equal(
	Parser.parse("{{#invoke:Foo|Bar}}").expand(),
	"[[Module:Foo]]",
);
```

</details>

## setHook

<details>
	<summary>Expand</summary>

*version added: 1.22.0*

**param**: `string` The name of the extension tag  
**param**: [`(token: ExtToken) => string`](./ExtToken-%28EN%29) The handler function  
Define a custom extension tag hook. The handler function will be called during [HTML conversion](./Token-%28EN%29#tohtml) of the extension tag, and the return value will be used as the result of expansion.

```js
// setHook (main)
Parser.setHook("img", token => `<img src="${token.getAttr("src")}">`);
assert.strictEqual(
	Parser.parse('<img src="http://example.com/Foo.jpg"/>').toHtml(),
	'<p><img src="http://example.com/Foo.jpg">\n</p>',
);
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.32.0*

**param**: `string` Wikitext  
**param**: `string` Page title, optional  
**param**: `boolean` Whether to be transcluded  
**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
Parser.templates.set("Template:Dt", ";");
assert.strictEqual(
	Parser.toHtml("{{dt}}{{dt}}a:b"),
	"<dl><dt></dt>\n<dt>a</dt>\n<dd>b</dd></dl>",
);
assert.strictEqual(
	Parser.toHtml("[[/a]]", "Page"),
	'<p><a href="/wiki/Page%2Fa" title="Page/a">/a</a>\n</p>',
);
```

</details>
