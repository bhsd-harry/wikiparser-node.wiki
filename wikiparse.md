<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./wikiparse-%28EN%29)

# 简介

这是浏览器端的[插件](./Browser#base)添加的全局变量，可以执行高亮静态代码或文本框、报告潜在的语法错误等多种操作。

# Properties

## version

<details>
	<summary>展开</summary>

**type**: `string`  
WikiParser-Node 的版本号。

</details>

## codejar

<details>
	<summary>展开</summary>

需要加载 [CodeJar](./Browser#codejar) 插件。

**type**: [`Promise<(textbox: HTMLTextAreaElement, include?: boolean, linenums?: boolean) => CodeJar>`](https://www.npmjs.com/package/codejar-async)  
高亮文本框。

```mjs
(await wikiparse.codejar)(document.getElementsByTagName('textarea')[0]);
```

</details>

# Methods

## setI18N

<details>
	<summary>展开</summary>

**param**: `Record<string, string>` 语言信息  
设置语言。默认语言为英文，其他预设的语言包含[简体中文](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hans.json)和[繁体中文](https://github.com/bhsd-harry/wikiparser-node/blob/main/i18n/zh-hant.json)。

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
	<summary>展开</summary>

**param**: [`LintConfig | undefined`](./types#lintconfig)  
添加 Linter 设置。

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
	<summary>展开</summary>

**param**: [`Config`](./types#config)  
添加解析设置。预设的解析设置包含[英文维基百科](https://en.wikipedia.org)（`enwiki`）、[中文维基百科](https://zh.wikipedia.org)（`zhwiki`）、[日文维基百科](https://ja.wikipedia.org)（`jawiki`）、[萌娘百科](https://zh.moegirl.org.cn)（`moegirl`）和 [LLWiki](https://llwiki.org)（`llwiki`）。如需定制一个 MediaWiki 站点的解析设置，请参考 [`.schema.json`](https://github.com/bhsd-harry/wikiparser-node/blob/main/config/.schema.json) 填入相关内容。

```mjs
const config = await (await fetch(
	'https://cdn.jsdelivr.net/npm/wikiparser-node/config/zhwiki.json',
)).json();
wikiparse.setConfig(config);
```

</details>

## getConfig

<details>
	<summary>展开</summary>

**returns**: [`Promise<Config>`](./types#config)  
获取解析设置。

```mjs
const config = await wikiparse.getConfig();
```

</details>

## lint

<details>
	<summary>展开</summary>

**param**: `string` 维基文本  
**param**: `boolean` 是否嵌入，默认为 `false`  
**returns**: [`Promise<LintError[]>`](./types#linterror)  
报告潜在语法错误。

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
	<summary>展开</summary>

**param**: `string` 维基文本  
**param**: `boolean` 是否嵌入，默认为 `false`  
**returns**: [`Promise<AST>`](./types#ast)  
生成 JSON 格式的 AST。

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
	<summary>展开</summary>

**param**: `HTMLElement` 静态代码所在的网页元素  
**param**: `number` 行号起始值，可选  
**param**: `number` 上方内边距，可选  
**returns**: `Promise<void>`  
给代码块添加行号。

```mjs
wikiparse.lineNumbers(document.getElementsByTagName('pre')[0]);
```

</details>

## highlight

<details>
	<summary>展开</summary>

需要加载 [Highlight](./Browser#highlight) 插件。

**param**: `HTMLElement` 静态代码所在的网页元素  
**param**: `boolean` 是否嵌入，默认为 `false`  
**param**: `boolean` 是否加注行号，默认为 `false`  
**param**: `number` 行号起始值，可选  
**returns**: `Promise<void>`  
高亮静态代码。

```mjs
wikiparse.highlight(document.getElementsByTagName('pre')[0], false, true);
```

</details>

## edit

<details>
	<summary>展开</summary>

（已弃用）需要加载 [Editor](./Browser#editor) 插件。

**param**: `HTMLTextAreaElement` 文本框  
**param**: `boolean` 是否嵌入，默认为 `false`  
高亮文本框。

```mjs
wikiparse.edit(document.getElementsByTagName('textarea')[0]);
```

</details>

## parse

<details>
	<summary>Expand</summary>

需要加载 [Parse](./Browser#parse) 插件。

**param**: `string` 维基文本  
**param**: `boolean` 是否嵌入，默认为 `false`  
**returns**: [`Promise<ExtendedAST>`](./types#extendedast)  
生成可遍历的 AST。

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

参见 [Linter](./wikiparse.Linter)。

## LanguageService

参见 [LanguageService](./wikiparse.LanguageService)。
