- [简介](#简介)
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

- [English](./TrToken-%28EN%29)

# 简介

表格行。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中可用。  

# Properties

## colCount

<details>
	<summary>展开</summary>

*加入的版本：2.4.0*

**type**: `number`  
列数。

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
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var tr = Parser.parse("{|\n|-\n|a\n|}").querySelector("tr");
assert.equal(tr, "\n|-\n|a");
assert.deepStrictEqual(tr.cloneNode(), tr);
```

</details>

## getColCount

<details>
	<summary>展开</summary>

**returns**: `number`  
获取列数。

```js
// getColCount (main)
var tr = Parser.parse("{|\n|-\n|a\n|}").querySelector("tr");
assert.equal(tr, "\n|-\n|a");
assert.strictEqual(tr.getColCount(), 1);
```

</details>

## getNextRow

<details>
	<summary>展开</summary>

**returns**: `this`  
获取下一行。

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
	<summary>展开</summary>

**returns**: `this`  
获取下一行。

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
	<summary>展开</summary>

**param**: `number` 列号  
**returns**: [`TdToken`](./TdToken)  
获取第 `n` 列。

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
	<summary>展开</summary>

**param**: `string` 单元格内部wikitext  
**param**: `{column: number}` 单元格坐标  
**param**: `string` 单元格类型  
**param**: `Record<string, string | number>` 单元格属性  
**returns**: [`TdToken`](./TdToken)  
插入新的单元格。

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
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
转换为 HTML。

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
