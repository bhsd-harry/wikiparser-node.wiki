<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [version](#version)
	- [codejar](#codejar)
- [Methods](#methods)
	- [setI18N](#seti18n)
	- [setLintConfig](#setlintconfig)
	- [setConfig](#setconfig)
	- [getConfig](#getconfig)
	- [lint](#lint)
	- [json](#json)
	- [lineNumbers](#linenumbers)
	- [highlight](#highlight)
	- [edit](#edit)
	- [parse](#parse)
- [Constructors](#constructors)
	- [Linter](#linter)
	- [LanguageService](#languageservice)

</details>

# Other Languages

- [简体中文](./wikiparse)

# Introduction

This is a global variable added by the browser [extension](./Browser#base), which can perform various operations such as highlighting static code or text boxes, reporting potential grammar errors, etc.

# Properties

## version

<details>
	<summary>Expand</summary>

**type**: `string`  
The version of WikiParser-Node.

</details>

## codejar

<details>
	<summary>Expand</summary>

Requires [CodeJar](./Browser-%28EN%29#codejar) extension.

**type**: [`Promise<(textbox: HTMLTextAreaElement, include?: boolean, linenums?: boolean) => CodeJar>`](https://www.npmjs.com/package/codejar-async)  
Highlight text box.

```mjs
(await wikiparse.codejar)(document.getElementsByTagName('textarea')[0]);
```

</details>

# Methods

## setI18N

<details>
	<summary>Expand</summary>

**param**: `Record<string, string>` messages  
Set the language. The default language is English, and other preset languages include [Simplified Chinese](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hans.json) and [Traditional Chinese](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hant.json).

```javascript
(async () => {
	const wikitext = "{{";
	assert.strictEqual(
		(await wikiparse.lint(wikitext))[0].message,
		'lonely "{"',
	);
	const i18n = await (await fetch(
		"https://cdn.jsdelivr.net/npm/wikiparser-node/i18n/zh-hans.json",
	)).json();
	wikiparse.setI18N(i18n);
	assert.strictEqual(
		(await wikiparse.lint(wikitext))[0].message,
		'孤立的"{"',
	);
})();
```

</details>

## setLintConfig

<details>
	<summary>Expand</summary>

**param**: [`LintConfig | undefined`](./types-%28EN%29#lintconfig)  
Set the linter configuration.

```js
// setLintConfig (browser)
(async () => {
	const wikitext = "{{";
	assert.strictEqual(
		(await wikiparse.lint(wikitext))[0].message,
		'lonely "{"',
	);
	wikiparse.setLintConfig({"lonely-bracket": 0});
	assert.strictEqual(
		(await wikiparse.lint(wikitext)).length,
		0,
	);
})();
```

</details>

## setConfig

<details>
	<summary>Expand</summary>

**param**: [`Config`](./types-%28EN%29#config)  
Set the parsing configuration. Preset configurations include [English Wikipedia](https://en.wikipedia.org) (`enwiki`), [Chinese Wikipedia](https://zh.wikipedia.org) (`zhwiki`), [Japanese Wikipedia](https://ja.wikipedia.org) (`jawiki`), [Moegirlpedia](https://zh.moegirl.org.cn) (`moegirl`) and [LLWiki](https://llwiki.org) (`llwiki`). To customize the parsing configuration of a MediaWiki site, please refer to [`.schema.json`](https://github.com/bhsd-harry/wikiparser-node/blob/main/config/.schema.json) for the relevant content.

```mjs
const config = await (await fetch(
	'https://cdn.jsdelivr.net/npm/wikiparser-node/config/zhwiki.json',
)).json();
wikiparse.setConfig(config);
```

</details>

## getConfig

<details>
	<summary>Expand</summary>

**returns**: [`Promise<Config>`](./types-%28EN%29#config)  
Get the parsing configuration.

```mjs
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

```js
// lint (browser)
(async () => {
	assert.deepStrictEqual(
		await wikiparse.lint("[[a]"),
		[
			{
				rule: "lonely-bracket",
				message: 'lonely "["',
				severity: "warning",
				startIndex: 0,
				startLine: 0,
				startCol: 0,
				endIndex: 2,
				endLine: 0,
				endCol: 2,
			},
		],
	);
})();
```

</details>

## json

<details>
	<summary>Expand</summary>

**param**: `string` Wikitext  
**param**: `boolean` Whether to be transcluded, default to `false`  
**returns**: [`Promise<AST>`](./types-%28EN%29#ast)  
Produce an abstract syntax tree in JSON format.

```js
// json (browser)
(async () => {
	assert.deepStrictEqual(
		await wikiparse.json("[[a]]"),
		{
			range: [0, 5],
			type: "root",
			childNodes: [
				{
					range: [0, 5],
					type: "link",
					name: "A",
					childNodes: [
						{
							range: [2, 3],
							type: "link-target",
							childNodes: [
								{
									range: [2, 3],
									data: "a",
								},
							],
						},
					],
				},
			],
		},
	);
})();
```

</details>

## lineNumbers

<details>
	<summary>Expand</summary>

**param**: `HTMLElement` The HTML element for the static code  
**param**: `number` The starting value of line numbers, optional  
**param**: `number` The top padding, optional  
**returns**: `Promise<void>`  
Add line numbers to the code block.

```mjs
wikiparse.lineNumbers(document.getElementsByTagName('pre')[0]);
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

```mjs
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

```mjs
wikiparse.edit(document.getElementsByTagName('textarea')[0]);
```

</details>

## parse

<details>
	<summary>Expand</summary>

Requires [Parse](./Browser-%28EN%29#parse) extension.

**param**: `string` Wikitext  
**param**: `boolean` Whether to be transcluded, default to `false`  
**returns**: [`Promise<ExtendedAST>`](./types-%28EN%29#extendedast)  
Produce a navigable abstract syntax tree.

```js
// parse (browser)
(async () => {
	const root = await wikiparse.parse("[[a]]{{b}}"),
		{firstChild, lastChild, childNodes, length} = root;
	assert.strictEqual(firstChild.parentNode, root);
	assert.strictEqual(lastChild.parentNode, root);
	assert.strictEqual(firstChild.nextSibling, lastChild);
	assert.strictEqual(lastChild.previousSibling, firstChild);
	assert.deepStrictEqual(childNodes, [firstChild, lastChild]);
	assert.strictEqual(length, 2);
	assert.strictEqual(firstChild.getRootNode(), root);
	assert.ok(root.is("root"));
	assert.ok(firstChild.is("link"));
	assert.ok(lastChild.is("template"));
	assert.strictEqual(firstChild.closest("root"), root);
	assert.strictEqual(root.querySelector("link"), firstChild);
	assert.deepStrictEqual(root.querySelectorAll("template"), [lastChild]);
})();
```

</details>

# Constructors

## Linter

See [Linter](./wikiparse.Linter-%28EN%29).

## LanguageService

See [LanguageService](./wikiparse.LanguageService-%28EN%29).
