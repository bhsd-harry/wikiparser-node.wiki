- [简介](#简介)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
	- [getColCount](#getcolcount)
	- [getNextRow](#getnextrow)
	- [getPreviousRow](#getpreviousrow)
	- [getNthCol](#getnthcol)
	- [insertTableCell](#inserttablecell)

# Other Languages

- [English](./TrToken-%28EN%29)

# 简介

表格行。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Methods

## lint

<details>
    <summary>✅ 展开</summary>

**returns**: `LintError[]`  
报告潜在语法错误。

```js
// lint
var tr = Parser.parse('{|\n|-\na\n|}').querySelector('tr');
assert.equal(tr, '\n|-\na');
assert.deepStrictEqual(tr.lint(), [
    {
        severity: 'error',
        message: 'content to be moved out from the table',
        startLine: 2,
        startCol: 0,
        startIndex: 6,
        endLine: 2,
        endCol: 1,
        endIndex: 7,
        excerpt: 'a',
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
// cloneNode
var tr = Parser.parse('{|\n|-\n|a\n|}').querySelector('tr');
assert.equal(tr, '\n|-\n|a');
assert.deepStrictEqual(tr.cloneNode(), tr);
```

</details>

## getColCount

<details>
    <summary>展开</summary>

**returns**: `number`  
获取列数。

```js
// getColCount
var tr = Parser.parse('{|\n|-\n|a\n|}').querySelector('tr');
assert.equal(tr, '\n|-\n|a');
assert.strictEqual(tr.getColCount(), 1);
```

</details>

## getNextRow

<details>
    <summary>展开</summary>

**returns**: `this`  
获取下一行。

```js
// getNextRow
var [a, b] = Parser.parse('{|\n|-\n|a\n|-\n!b\n|}').querySelectorAll('tr');
assert.equal(a, '\n|-\n|a');
assert.equal(b, '\n|-\n!b');
assert.strictEqual(a.getNextRow(), b);
```

</details>

## getPreviousRow

<details>
    <summary>展开</summary>

**returns**: `this`  
获取下一行。

```js
// getPreviousRow
var [a, b] = Parser.parse('{|\n|-\n|a\n|-\n!b\n|}').querySelectorAll('tr');
assert.equal(a, '\n|-\n|a');
assert.equal(b, '\n|-\n!b');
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
// getNthCol
var tr = Parser.parse('{|\n|-\n|a\n|}').querySelector('tr'),
    {lastChild} = tr;
assert.equal(tr, '\n|-\n|a');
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
// insertTableCell
var tr = Parser.parse('{|\n|-\n|a\n|}').querySelector('tr'),
    {lastChild} = tr;
assert.equal(tr, '\n|-\n|a');
tr.insertTableCell('b', {column: 1}, 'th', {rowspan: 2});
assert.equal(tr.toString(), '\n|-\n|a\n!rowspan="2"|b');
```

</details>
