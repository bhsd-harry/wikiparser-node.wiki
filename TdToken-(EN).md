<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [subtype ✅](#subtype)
	- [rowspan ✅](#rowspan)
	- [colspan ✅](#colspan)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [isIndependent](#isindependent)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./TdToken)

# Introduction

Table cell. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## subtype

<details>
	<summary>✅ Expand</summary>

**type**: `'td' | 'th' | 'caption'`  
Subtype of the cell. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// subtype
var [caption, th, td] = Parser.parse("{|\n|+\n!\n|\n|}").querySelectorAll("td");
assert.equal(caption, "\n|+");
assert.equal(th, "\n!");
assert.equal(td, "\n|");
assert.strictEqual(caption.subtype, "caption");
assert.strictEqual(th.subtype, "th");
assert.strictEqual(td.subtype, "td");
```

```js
// subtype (main)
var [, th] = Parser.parse("{|\n|+\n!\n|\n|}").querySelectorAll("td");
th.subtype = "td";
assert.equal(th, "\n|");
```

</details>

## rowspan

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Row span of the cell. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// rowspan
var td = Parser.parse("{|\n|\n|}").querySelector("td");
assert.equal(td, "\n|");
assert.strictEqual(td.rowspan, 1);
```

```js
// rowspan (main)
var td = Parser.parse("{|\n|\n|}").querySelector("td");
td.rowspan = 2;
assert.equal(td, '\n|rowspan="2"|');
```

</details>

## colspan

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Column span of the cell. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// colspan
var td = Parser.parse("{|\n|\n|}").querySelector("td");
assert.equal(td, "\n|");
assert.strictEqual(td.colspan, 1);
```

```js
// colspan (main)
var td = Parser.parse("{|\n|\n|}").querySelector("td");
td.colspan = 2;
assert.equal(td, '\n|colspan="2"|');
```

</details>

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
Text content of the cell.

```js
// innerText (main)
var td = Parser.parse("{|\n|\n|}").querySelector("td");
assert.equal(td, "\n|");
assert.strictEqual(td.innerText, "");
td.innerText = "a";
assert.equal(td, "\n|a");
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var td = Parser.parse("{|\n|\na||b\n|}").querySelector("td");
assert.equal(td, "\n|\na||b");
assert.deepStrictEqual(td.lint(), [
	{
		rule: "pipe-like",
		severity: "error",
		message: 'additional "|" in a table cell',
		startLine: 1,
		startCol: 1,
		startIndex: 4,
		endLine: 2,
		endCol: 4,
		endIndex: 9,
		fix: {
			range: [4, 9],
			text: "\na\n|b",
			desc: "newline",
		},
	},
]);
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var th = Parser.parse("{|\n!rowspan=2|").querySelector("td");
assert.deepStrictEqual(th.json(), {
	range: [2, 14],
	type: "td",
	subtype: "th",
	rowspan: 2,
	childNodes: [
		{
			range: [2, 4],
			type: "table-syntax",
			childNodes: [
				{
					range: [2, 4],
					data: "\n!",
				},
			],
		},
		{
			range: [4, 13],
			type: "table-attrs",
			name: "th",
			childNodes: [
				{
					range: [4, 13],
					type: "table-attr",
					name: "rowspan",
					tag: "th",
					childNodes: [
						{
							range: [4, 11],
							type: "attr-key",
							childNodes: [
								{
									range: [4, 11],
									data: "rowspan",
								},
							],
						},
						{
							range: [12, 13],
							type: "attr-value",
							childNodes: [
								{
									range: [12, 13],
									data: "2",
								},
							],
						},
					],
				},
			],
		},
		{
			range: [14, 14],
			type: "td-inner",
			childNodes: [
				{
					range: [14, 14],
					data: "",
				},
			],
		},
	],
});
```

</details>

## isIndependent

<details>
	<summary>Expand</summary>

**returns**: `boolean`  
Whether the cell is at the start of a line.

```js
// isIndependent (main)
var [a, b] = Parser.parse("{|\n!a||b\n|}").querySelectorAll("td");
assert.equal(a, "\n!a");
assert.equal(b, "||b");
assert.ok(a.isIndependent());
assert.ok(!b.isIndependent());
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var th = Parser.parse("{|\n!a\n|}").querySelector("td");
assert.equal(th, "\n!a");
assert.deepStrictEqual(th.cloneNode(), th);
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var [caption, th, td] = Parser.parse("{|\n|+id=a|a\nb\n!id=c|c\n|id=d|d\n|}")
	.querySelectorAll("td");
assert.equal(caption, "\n|+id=a|a\nb");
assert.equal(th, "\n!id=c|c");
assert.equal(td, "\n|id=d|d");
assert.strictEqual(caption.toHtml(), '\n<caption id="a">a&#10;b\n</caption>');
assert.strictEqual(th.toHtml(), '\n<th id="c">c\n</th>');
assert.strictEqual(td.toHtml(), '\n<td id="d">d\n</td>');
```

</details>
