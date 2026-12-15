<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [level ✅](#level)
	- [innerText](#innertext)
	- [id](#id)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [section](#section)
	- [setLevel](#setlevel)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./HeadingToken)

# Introduction

Header of a section. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## level

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
The level of the header, read-only.

```js
// level
var {firstChild} = Parser.parse("==a==");
assert.equal(firstChild, "==a==");
assert.strictEqual(firstChild.level, 2);
```

</details>

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
The text content of the header.

```js
// innerText (main)
var {firstChild} = Parser.parse("==a==");
assert.equal(firstChild, "==a==");
assert.strictEqual(firstChild.innerText, "a");
firstChild.innerText = "b";
assert.equal(firstChild, "==b==");
```

</details>

## id

<details>
	<summary>Expand</summary>

*version added: 1.12.4*

**type**: `string`  
The id attribute of the header, read-only.

```js
// id (main)
var {firstChild, lastChild} = Parser.parse("==a==\n==a==");
assert.equal(firstChild, "==a==");
assert.equal(lastChild, "==a==");
assert.strictEqual(firstChild.id, "a");
assert.strictEqual(lastChild.id, "a_2");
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
var [h2, h1, h3] = Parser.parse(`<p
=a''==
>
= b =
===== c'' ===`).querySelectorAll("heading");
assert.equal(h2, "=a''==");
assert.equal(h1, "= b =");
assert.equal(h3, "===== c'' ===");
assert.deepStrictEqual(h2.lint(), [
	{
		rule: "h1",
		severity: "warning",
		message: "<h1>",
		startLine: 1,
		startCol: 1,
		startIndex: 4,
		endLine: 1,
		endCol: 5,
		endIndex: 8,
	},
	{
		rule: "unbalanced-header",
		severity: "error",
		message: 'unbalanced "=" in a section header',
		startLine: 1,
		startCol: 1,
		startIndex: 4,
		endLine: 1,
		endCol: 5,
		endIndex: 8,
		suggestions: [
			{
				desc: "h1",
				range: [7, 8],
				text: "",
			},
			{
				desc: "h2",
				range: [4, 4],
				text: "=",
			},
		],
	},
	{
		rule: "parsing-order",
		severity: "error",
		message: "section header in HTML tag attributes",
		startLine: 1,
		startCol: 0,
		startIndex: 3,
		endLine: 1,
		endCol: 6,
		endIndex: 9,
	},
	{
		rule: "format-leakage",
		severity: "warning",
		message: "unbalanced italic apostrophes in a section header",
		startLine: 1,
		startCol: 2,
		startIndex: 5,
		endLine: 1,
		endCol: 4,
		endIndex: 7,
		suggestions: [
			{
				desc: "close",
				range: [8, 8],
				text: "''",
			},
		],
	},
]);
assert.deepStrictEqual(h1.lint(), [
	{
		rule: "h1",
		severity: "warning",
		message: "<h1>",
		startLine: 3,
		startCol: 1,
		startIndex: 13,
		endLine: 3,
		endCol: 4,
		endIndex: 16,
		suggestions: [
			{
				desc: "h2",
				range: [13, 16],
				text: "= b =",
			},
		],
	},
]);
assert.deepStrictEqual(h3.lint(), [
	{
		rule: "unbalanced-header",
		severity: "error",
		message: 'unbalanced "=" in a section header',
		startLine: 4,
		startCol: 3,
		startIndex: 21,
		endLine: 4,
		endCol: 10,
		endIndex: 28,
		suggestions: [
			{
				desc: "h3",
				range: [21, 23],
				text: "",
			},
			{
				desc: "h5",
				range: [28, 28],
				text: "==",
			},
		],
	},
	{
		rule: "format-leakage",
		severity: "warning",
		message: "unbalanced italic apostrophes in a section header",
		startLine: 4,
		startCol: 7,
		startIndex: 25,
		endLine: 4,
		endCol: 9,
		endIndex: 27,
		fix: {
			desc: "remove",
			range: [25, 27],
			text: "",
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
var {lastChild} = Parser.parse("\n=a=");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 4],
	type: "heading",
	level: 1,
	childNodes: [
		{
			range: [2, 3],
			type: "heading-title",
			childNodes: [
				{
					range: [2, 3],
					data: "a",
				},
			],
		},
		{
			range: [4, 4],
			type: "heading-trail",
			childNodes: [
				{
					range: [4, 4],
					data: "",
				},
			],
		},
	],
});
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse("==a==");
assert.equal(firstChild, "==a==");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## section

<details>
	<summary>Expand</summary>

*version added: 1.30.0*

**returns**: [`AstRange`](./AstRange-%28EN%29)  
Get the section led by this heading.

```js
// section (main)
var {firstChild, lastElementChild} = Parser.parse("==a==\nA\n==b==\nB");
assert.equal(firstChild, "==a==");
assert.equal(lastElementChild, "==b==");
assert.equal(firstChild.section(), "==a==\nA\n");
assert.equal(lastElementChild.section(), "==b==\nB");
```

</details>

## setLevel

<details>
	<summary>Expand</summary>

**param**: `number` Level of the header  
Set the level of the header.

```js
// setLevel (main)
var {firstChild} = Parser.parse("==a==");
assert.equal(firstChild, "==a==");
firstChild.setLevel(3);
assert.equal(firstChild, "===a===");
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
var {firstChild} = Parser.parse("= '' a  b '' =");
assert.strictEqual(
	firstChild.toHtml(),
	'<div class="mw-heading mw-heading1"><h1 id="a_b"><i> a  b </i></h1></div>',
);
```

</details>
