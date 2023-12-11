- [Introduction](#introduction)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
	- [getColCount](#getcolcount)
	- [getNextRow](#getnextrow)
	- [getPreviousRow](#getpreviousrow)
	- [getNthCol](#getnthcol)
	- [insertTableCell](#inserttablecell)

# Other Languages

- [简体中文](./TrToken)

# Introduction

Table row.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Methods

## lint

<details>
    <summary>✅ Expand</summary>

**returns**: `LintError[]`  
Report potential grammar errors.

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
    <summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var tr = Parser.parse('{|\n|-\n|a\n|}').querySelector('tr');
assert.equal(tr, '\n|-\n|a');
assert.deepStrictEqual(tr.cloneNode(), tr);
```

</details>

## getColCount

<details>
    <summary>Expand</summary>

**returns**: `number`  
Get the number of columns.

```js
// getColCount
var tr = Parser.parse('{|\n|-\n|a\n|}').querySelector('tr');
assert.equal(tr, '\n|-\n|a');
assert.strictEqual(tr.getColCount(), 1);
```

</details>

## getNextRow

<details>
    <summary>Expand</summary>

**returns**: `this`  
Get the next row.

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
    <summary>Expand</summary>

**returns**: `this`  
Get the previous row.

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
    <summary>Expand</summary>

**param**: `number` Column index  
**returns**: [`TdToken`](./TdToken-%28EN%29)  
Get the `n`th column.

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
    <summary>Expand</summary>

**param**: `string` Text content of the new cell  
**param**: `{column: number}` Coordinates of the new cell  
**param**: `string` Subtype of the new cell  
**param**: `Record<string, string | number>` Attributes of the new cell  
**returns**: [`TdToken`](./TdToken-%28EN%29)  
Insert a new cell.

```js
// insertTableCell
var tr = Parser.parse('{|\n|-\n|a\n|}').querySelector('tr'),
    {lastChild} = tr;
assert.equal(tr, '\n|-\n|a');
tr.insertTableCell('b', {column: 1}, 'th', {rowspan: 2});
assert.equal(tr.toString(), '\n|-\n|a\n!rowspan="2"|b');
```

</details>
