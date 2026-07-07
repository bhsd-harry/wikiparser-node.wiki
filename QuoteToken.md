<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [bold ✅](#bold)
	- [italic ✅](#italic)
	- [closing](#closing)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [findMatchingQuote](#findmatchingquote)
	- [getRange](#getrange)

</details>

# Other Languages

- [English](./QuoteToken-%28EN%29)

# 简介

单引号（斜体或粗体）。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## bold

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.3.9*

**type**: `boolean`  
是否粗体。

```js
// bold
var {firstChild} = Parser.parse("'''");
assert.ok(firstChild.bold);
```

</details>

## italic

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.3.9*

**type**: `boolean`  
是否斜体。

```js
// italic
var {firstChild} = Parser.parse("''");
assert.ok(firstChild.italic);
```

</details>

## closing

<details>
	<summary>展开</summary>

*加入的版本：1.16.5*

**type**: `{bold?: boolean, italic?: boolean}`  
是否是闭合的 `<b>`/`<i>` 标签。

```js
// closing (main)
var {firstChild} = Parser.parse("''");
assert.deepStrictEqual(firstChild.closing, {italic: false});
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var {firstChild: {firstChild: {lastChild}}} = Parser.parse("==''''==");
assert.equal(lastChild, "'''");
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: "lonely-apos",
		severity: "warning",
		message: `lonely "'"`,
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 3,
		endIndex: 3,
		suggestions: [
			{
				desc: "escape",
				range: [2, 3],
				text: "&apos;",
			},
			{
				desc: "remove",
				range: [2, 3],
				text: "",
			},
		],
	},
	{
		rule: "bold-header",
		severity: "warning",
		message: "bold text in a section header",
		startLine: 0,
		startCol: 3,
		startIndex: 3,
		endLine: 0,
		endCol: 6,
		endIndex: 6,
		suggestions: [
			{
				desc: "remove",
				range: [3, 6],
				text: "",
			},
		],
	},
]);
```

</details>

## json

<details>
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

```js
// json (print)
var {lastChild} = Parser.parse(" ''");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 3],
	type: "quote",
	bold: false,
	italic: true,
	childNodes: [
		{
			range: [1, 3],
			data: "''",
		},
	],
});
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse("''");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## findMatchingQuote

<details>
	<summary>展开</summary>

*加入的版本：1.30.0*

**param** `'bold' | 'italic'` 直引号类型  
**returns**: `this | undefined`  
搜索给定类型的匹配直引号。

```js
// findMatchingQuote (self)
var {firstChild, lastChild} = Parser.parse("'''''a'''");
assert.equal(firstChild, "'''''");
assert.equal(lastChild, "'''");
assert.strictEqual(firstChild.findMatchingQuote("bold"), lastChild);
assert.strictEqual(firstChild.findMatchingQuote("italic"), undefined);
assert.strictEqual(lastChild.findMatchingQuote(), firstChild);
```

</details>

## getRange

<details>
	<summary>展开</summary>

*加入的版本：1.30.0*

**param** `'bold' | 'italic'` 直引号类型  
**returns**: [`AstRange | undefined`](./AstRange)  
尝试获取粗体/斜体文本的范围。

```js
// getRange (self)
var {firstChild, lastChild} = Parser.parse("'''''a'''");
assert.equal(firstChild, "'''''");
assert.equal(lastChild, "'''");
assert.equal(firstChild.getRange("bold"), "a");
assert.strictEqual(firstChild.getRange("italic"), undefined);
assert.equal(lastChild.getRange(), "a");
```

</details>
