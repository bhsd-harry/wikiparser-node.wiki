<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [closed ✅](#closed)
	- [rowCount](#rowcount)
	- [colCount](#colcount)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [getAllRows ✅](#getallrows)
	- [getNthRow ✅](#getnthrow)
	- [getRowCount ✅](#getrowcount)
	- [json 🌐](#json)
	- [getNthCol](#getnthcol)
	- [close](#close)
	- [cloneNode](#clonenode)
	- [escape](#escape)
	- [getColCount](#getcolcount)
	- [getNextRow](#getnextrow)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./TableToken)

# Introduction

Table. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## closed

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the table is closed. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// closed
var {firstChild} = Parser.parse("{|\n!a");
assert.equal(firstChild, "{|\n!a");
assert.ok(!firstChild.closed);
```

```js
// closed (main)
var {firstChild} = Parser.parse("{|\n!a");
firstChild.closed = true;
assert.equal(firstChild, "{|\n!a\n|}");
```

</details>

## rowCount

<details>
	<summary>Expand</summary>

*version added: 2.4.0*

**type**: `number`  
Number of rows.

```js
// rowCount (main)
var {firstChild} = Parser.parse("{|\n|a\n|-\n|}");
assert.equal(firstChild, "{|\n|a\n|-\n|}");
// The first row can be the table itself. Empty rows are not counted.
assert.strictEqual(firstChild.rowCount, 1);
```

</details>

## colCount

<details>
	<summary>Expand</summary>

*version added: 2.4.0*

**type**: `number`  
Number of columns. Only for `TableToken` itself when used as a row.

```js
// colCount (main)
var {firstChild} = Parser.parse("{|\n|a\n|}");
assert.equal(firstChild, "{|\n|a\n|}");
assert.strictEqual(firstChild.colCount, 1);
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
assert.deepStrictEqual(
	Parser.parse("{|\na\n|a\n|-\n|b||c").firstChild.lint(),
	[
		{
			rule: "fostered-content",
			severity: "warning",
			message: "content to be moved outside the table",
			startLine: 1,
			startCol: 0,
			startIndex: 3,
			endLine: 1,
			endCol: 1,
			endIndex: 4,
		},
		{
			rule: "unclosed-table",
			severity: "error",
			message: "unclosed table",
			startLine: 0,
			startCol: 0,
			startIndex: 0,
			endLine: 0,
			endCol: 2,
			endIndex: 2,
		},
		{
			rule: "table-layout",
			severity: "warning",
			message: "inconsistent table layout",
			startLine: 3,
			startCol: 0,
			startIndex: 8,
			endLine: 4,
			endCol: 5,
			endIndex: 16,
		},
	],
);
assert.deepStrictEqual(
	Parser.parse("{|\n{{#switch:|1=!|2={{!}}|3={{!-}}|4=<td></td>}}\n|}")
		.firstChild
		.lint(),
	[],
);
assert.deepStrictEqual(
	Parser.parse("{|\n{{{a|a}}}\n|-\n{{{b|!}}}\n|-\n{{{c}}}|\n|}", true)
		.firstChild
		.lint(),
	[
		{
			rule: "fostered-content",
			severity: "warning",
			message: "content to be moved outside the table",
			startLine: 1,
			startCol: 0,
			startIndex: 3,
			endLine: 1,
			endCol: 9,
			endIndex: 12,
		},
	],
);
assert.deepStrictEqual(
	Parser.parse("{|\n{{#if:|{{x}}|{{#invoke:y|y}}}}\n|}").firstChild.lint(),
	[
		{
			rule: "fostered-content",
			severity: "warning",
			message: "content to be moved outside the table",
			startLine: 1,
			startCol: 0,
			startIndex: 3,
			endLine: 1,
			endCol: 30,
			endIndex: 33,
		},
	],
);
assert.deepStrictEqual(Parser.parse("{|\n{{#if:|x}}\n|}").firstChild.lint(), [
	{
		rule: "fostered-content",
		severity: "warning",
		message: "content to be moved outside the table",
		startLine: 1,
		startCol: 0,
		startIndex: 3,
		endLine: 1,
		endCol: 10,
		endIndex: 13,
	},
]);
```

</details>

## getAllRows

<details>
	<summary>✅ Expand</summary>

**returns**: [`TdToken[]`](./TdToken-%28EN%29)  
Get all rows.

```js
// getAllRows
var {firstChild} = Parser.parse("{|\n!a\n|-\n|b\n|}"),
	tr = firstChild.querySelector("tr");
assert.equal(firstChild, "{|\n!a\n|-\n|b\n|}");
assert.deepStrictEqual(firstChild.getAllRows(), [firstChild, tr]);
```

</details>

## getNthRow

<details>
	<summary>✅ Expand</summary>

**param**: `number` Row number  
**returns**: [`TrToken`](./TrToken-%28EN%29)  
Get the `n`th row.

```js
// getNthRow
var {firstChild} = Parser.parse("{|\n!a\n|-\n|b\n|}"),
	tr = firstChild.querySelector("tr");
assert.equal(firstChild, "{|\n!a\n|-\n|b\n|}");
assert.strictEqual(firstChild.getNthRow(0), firstChild);
assert.strictEqual(firstChild.getNthRow(1), tr);
```

</details>

## getRowCount

<details>
	<summary>✅ Expand</summary>

**returns**: `number`  
Get the number of rows.

```js
// getRowCount
var {firstChild} = Parser.parse("{|\n|a\n|-\n|}");
assert.equal(firstChild, "{|\n|a\n|-\n|}");
// The first row can be the table itself. Empty rows are not counted.
assert.strictEqual(firstChild.getRowCount(), 1);
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var {lastChild} = Parser.parse(" {|");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 3],
	type: "table",
	closed: false,
	childNodes: [
		{
			range: [1, 3],
			type: "table-syntax",
			childNodes: [
				{
					range: [1, 3],
					data: "{|",
				},
			],
		},
		{
			range: [3, 3],
			type: "table-attrs",
			name: "table",
			childNodes: [],
		},
	],
});
```

</details>

## getNthCol

<details>
	<summary>Expand</summary>

**param**: `number` Column number  
**returns**: [`TdToken`](./TdToken-%28EN%29)  
Get the `n`th column. Only for `TableToken` itself when used as a row.

```js
// getNthCol (main)
var {firstChild} = Parser.parse("{|\n!a\n|}"),
	td = firstChild.querySelector("td");
assert.equal(firstChild, "{|\n!a\n|}");
assert.strictEqual(firstChild.getNthCol(0), td);
```

</details>

## close

<details>
	<summary>Expand</summary>

Close the table.

```js
// close (main)
var {firstChild} = Parser.parse("{|\n!a");
assert.equal(firstChild, "{|\n!a");
firstChild.close();
assert.equal(firstChild, "{|\n!a\n|}");
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse("{|\n!a");
assert.equal(firstChild, "{|\n!a");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## escape

<details>
	<summary>Expand</summary>

Escape table syntax.

```js
// escape (main)
var {firstChild} = Parser.parse("{|\n|-\n|a\n|}");
assert.equal(firstChild, "{|\n|-\n|a\n|}");
firstChild.escape();
assert.equal(firstChild, "{{{!}}\n{{!}}-\n{{!}}a\n{{!}}}");
```

</details>

## getColCount

<details>
	<summary>Expand</summary>

**returns**: `number`  
Get the number of columns. Only for `TableToken` itself when used as a row.

```js
// getColCount (main)
var {firstChild} = Parser.parse("{|\n|a\n|}");
assert.equal(firstChild, "{|\n|a\n|}");
assert.strictEqual(firstChild.getColCount(), 1);
```

</details>

## getNextRow

<details>
	<summary>Expand</summary>

**returns**: [`TrToken`](./TrToken-%28EN%29)  
Get the next row (the row directly after the table itself).

```js
// getNextRow (main)
var {firstChild} = Parser.parse("{|\n|-\n|a\n|}"),
	tr = firstChild.querySelector("tr");
assert.equal(firstChild, "{|\n|-\n|a\n|}");
assert.strictEqual(firstChild.getNextRow(), tr);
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
var {firstChild} = Parser.parse("{|id=t\na\nb\n|c\n|-\nd\ne\n|-\n|f\n|}");
assert.strictEqual(
	firstChild.toHtml(),
	`a b d e<table id="t">
<tbody><tr>
<td>c
</td></tr>

<tr>
<td>f
</td></tr></tbody></table>`,
);
```

</details>
