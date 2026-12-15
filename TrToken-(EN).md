- [Introduction](#introduction)
- [Properties](#properties)
	- [colCount](#colcount)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [getColCount](#getcolcount)
	- [getNextRow](#getnextrow)
	- [getPreviousRow](#getpreviousrow)
	- [getNthCol](#getnthcol)
	- [insertTableCell](#inserttablecell)
	- [toHtml](#tohtml)

# Other Languages

- [简体中文](./TrToken)

# Introduction

Table row. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## colCount

<details>
	<summary>Expand</summary>

*version added: 2.4.0*

**type**: `number`  
Number of columns.

```js
// colCount (main)
var tr = Parser.parse("{|\n|-\n|a\n|}").querySelector("tr");
assert.equal(tr, "\n|-\n|a");
assert.strictEqual(tr.colCount, 1);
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
var tr = Parser.parse("{|\n|-\na\n|}").querySelector("tr");
assert.equal(tr, "\n|-\na");
assert.deepStrictEqual(tr.lint(), [
	{
		rule: "fostered-content",
		severity: "warning",
		message: "content to be moved outside the table",
		startLine: 2,
		startCol: 0,
		startIndex: 6,
		endLine: 2,
		endCol: 1,
		endIndex: 7,
	},
]);
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var tr = Parser.parse("{|\n|-\n|a\n|}").querySelector("tr");
assert.equal(tr, "\n|-\n|a");
assert.deepStrictEqual(tr.cloneNode(), tr);
```

</details>

## getColCount

<details>
	<summary>Expand</summary>

**returns**: `number`  
Get the number of columns.

```js
// getColCount (main)
var tr = Parser.parse("{|\n|-\n|a\n|}").querySelector("tr");
assert.equal(tr, "\n|-\n|a");
assert.strictEqual(tr.getColCount(), 1);
```

</details>

## getNextRow

<details>
	<summary>Expand</summary>

**returns**: `this`  
Get the next row.

```js
// getNextRow (main)
var [a, b] = Parser.parse("{|\n|-\n|a\n|-\n!b\n|}").querySelectorAll("tr");
assert.equal(a, "\n|-\n|a");
assert.equal(b, "\n|-\n!b");
assert.strictEqual(a.getNextRow(), b);
```

</details>

## getPreviousRow

<details>
	<summary>Expand</summary>

**returns**: `this`  
Get the previous row.

```js
// getPreviousRow (main)
var [a, b] = Parser.parse("{|\n|-\n|a\n|-\n!b\n|}").querySelectorAll("tr");
assert.equal(a, "\n|-\n|a");
assert.equal(b, "\n|-\n!b");
assert.strictEqual(b.getPreviousRow(), a);
```

</details>

## getNthCol

<details>
	<summary>Expand</summary>

**param**: `number` Column index  
**returns**: [`TdToken`](./TdToken-%28EN%29)  
Get the `n`th column.

```js
// getNthCol (main)
var tr = Parser.parse("{|\n|-\n|a\n|}").querySelector("tr"),
	{lastChild} = tr;
assert.equal(tr, "\n|-\n|a");
assert.deepStrictEqual(tr.getNthCol(0), lastChild);
```

</details>

## insertTableCell

<details>
	<summary>Expand</summary>

**param**: `string` Text content of the new cell  
**param**: `{column: number}` Coordinates of the new cell  
**param**: `string` Subtype of the new cell  
**param**: `Record<string, string | number>` Attributes of the new cell  
**returns**: [`TdToken`](./TdToken-%28EN%29)  
Insert a new cell.

```js
// insertTableCell (main)
var tr = Parser.parse("{|\n|-\n|a\n|}").querySelector("tr");
assert.equal(tr, "\n|-\n|a");
tr.insertTableCell("b", {column: 1}, "th", {rowspan: 2});
assert.equal(tr, '\n|-\n|a\n!rowspan="2"|b');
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
var [caption, td, empty] = Parser
	.parse("{|\n|-id=a\n|+a\n|-id=b\n|b\n|-id=c\n\n|}")
	.querySelectorAll("tr");
assert.equal(caption, "\n|-id=a\n|+a");
assert.equal(td, "\n|-id=b\n|b");
assert.equal(empty, "\n|-id=c\n");
assert.strictEqual(caption.toHtml(), "\n<caption>a\n</caption>");
assert.strictEqual(td.toHtml(), '<tr id="b">\n<td>b\n</td></tr>');
assert.strictEqual(empty.toHtml(), "");
```

</details>
