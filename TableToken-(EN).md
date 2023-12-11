<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [closed](#closed)
- [Methods](#methods)
	- [lint](#lint)
	- [close](#close)
	- [cloneNode](#clonenode)
	- [escape](#escape)
	- [getRowCount](#getrowcount)
	- [getColCount](#getcolcount)
	- [getNextRow](#getnextrow)
	- [getNthRow](#getnthrow)
	- [getNthCol](#getnthcol)
	- [getAllRows](#getallrows)

</details>

# Other Languages

- [简体中文](./TableToken)

# Introduction

Table.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## closed

<details>
    <summary>✅ Expand</summary>

**type**: `boolean`  
Whether the table is closed.

```js
// closed
var {firstChild} = Parser.parse('{|\n!a');
assert.equal(firstChild, '{|\n!a');
assert(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, '{|\n!a\n|}');
```

</details>

# Methods

## lint

<details>
    <summary>✅ Expand</summary>

**returns**: `LintError[]`  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse('{|\na');
assert.equal(firstChild, '{|\na');
assert.deepStrictEqual(firstChild.lint(), [
    {
        severity: 'error',
        message: 'content to be moved out from the table',
        startLine: 1,
        startCol: 0,
        startIndex: 3,
        endLine: 1,
        endCol: 1,
        endIndex: 4,
        excerpt: 'a',
    },
    {
        severity: 'error',
        message: 'unclosed table',
        startLine: 0,
        startCol: 0,
        startIndex: 0,
        endLine: 0,
        endCol: 2,
        endIndex: 2,
        excerpt: '\na',
    },
]);
```

</details>

## close

<details>
    <summary>✅ Expand</summary>

Close the table.

```js
// close
var {firstChild} = Parser.parse('{|\n!a');
assert.equal(firstChild, '{|\n!a');
firstChild.close();
assert.equal(firstChild, '{|\n!a\n|}');
```

</details>

## cloneNode

<details>
    <summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var {firstChild} = Parser.parse('{|\n!a');
assert.equal(firstChild, '{|\n!a');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## escape

<details>
    <summary>Expand</summary>

Escape table syntax.

```js
// escape
var {firstChild} = Parser.parse('{|\n|-\n|a\n|}');
assert.equal(firstChild, '{|\n|-\n|a\n|}');
firstChild.escape();
assert.equal(firstChild, '{{{!}}\n{{!}}-\n{{!}}a\n{{!}}}');
```

</details>

## getRowCount

<details>
    <summary>Expand</summary>

**returns**: `number`  
Get the number of rows.

```js
// getRowCount
var {firstChild} = Parser.parse('{|\n|a\n|-\n|}');
assert.equal(firstChild, '{|\n|a\n|-\n|}');
assert.strictEqual(firstChild.getRowCount(), 1); // The first row can be the table itself. Empty rows are not counted.
```

</details>

## getColCount

<details>
    <summary>Expand</summary>

**returns**: `number`  
Get the number of columns. Only for `TableToken` itself when used as a row.

```js
// getColCount
var {firstChild} = Parser.parse('{|\n|a\n|}');
assert.equal(firstChild, '{|\n|a\n|}');
assert.strictEqual(firstChild.getColCount(), 1);
```

</details>

## getNextRow

<details>
    <summary>Expand</summary>

**returns**: [`TrToken`](./TrToken-%28EN%29)  
Get the next row (the row directly after the table itself).

```js
// getNextRow
var {firstChild} = Parser.parse('{|\n|-\n|a\n|}'),
    tr = firstChild.querySelector('tr');
assert.equal(firstChild, '{|\n|-\n|a\n|}');
assert.strictEqual(firstChild.getNextRow(), tr);
```

</details>

## getNthRow

<details>
    <summary>Expand</summary>

**param**: `number` Row number  
**returns**: [`TrToken`](./TrToken-%28EN%29)  
Get the `n`th row.

```js
// getNthRow
var {firstChild} = Parser.parse('{|\n!a\n|-\n|b\n|}'),
    tr = firstChild.querySelector('tr');
assert.equal(firstChild, '{|\n!a\n|-\n|b\n|}');
assert.strictEqual(firstChild.getNthRow(0), firstChild);
assert.strictEqual(firstChild.getNthRow(1), tr);
```

</details>

## getNthCol

<details>
    <summary>Expand</summary>

**param**: `number` Column number  
**returns**: [`TdToken`](./TdToken-%28EN%29)  
Get the `n`th column. Only for `TableToken` itself when used as a row.

```js
// getNthCol
var {firstChild} = Parser.parse('{|\n!a\n|}'),
    td = firstChild.querySelector('td');
assert.equal(firstChild, '{|\n!a\n|}');
assert.strictEqual(firstChild.getNthCol(0), td);
```

</details>

## getAllRows

<details>
    <summary>Expand</summary>

**returns**: `TdToken[]`  
Get all rows.

```js
// getAllRows
var {firstChild} = Parser.parse('{|\n!a\n|-\n|b\n|}'),
    tr = firstChild.querySelector('tr');
assert.equal(firstChild, '{|\n!a\n|-\n|b\n|}');
assert.deepStrictEqual(firstChild.getAllRows(), [firstChild, tr]);
```

</details>
