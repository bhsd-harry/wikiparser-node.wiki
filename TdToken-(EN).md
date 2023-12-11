- [Introduction](#introduction)
- [Properties](#properties)
	- [subtype](#subtype)
	- [rowspan](#rowspan)
	- [colspan](#colspan)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint](#lint)
	- [isIndependent](#isindependent)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./TdToken)

# Introduction

Table cell.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## subtype

<details>
    <summary>✅ Expand</summary>

**type**: `'td' | 'th' | 'caption'`  
Subtype of the cell.

```js
// subtype
var [caption, th, td] = Parser.parse('{|\n|+\n!\n|\n|}').querySelectorAll('td');
assert.equal(caption, '\n|+');
assert.equal(th, '\n!');
assert.equal(td, '\n|');
assert.strictEqual(caption.subtype, 'caption');
assert.strictEqual(th.subtype, 'th');
assert.strictEqual(td.subtype, 'td');
th.subtype = 'td';
assert.equal(th, '\n|');
```

</details>

## rowspan

<details>
    <summary>Expand</summary>

**type**: `number`  

```js
// rowspan
var td = Parser.parse('{|\n|\n|}').querySelector('td');
assert.equal(td, '\n|');
assert.strictEqual(td.rowspan, 1);
td.rowspan = 2;
assert.equal(td, '\n|rowspan="2"|');
```

</details>

## colspan

<details>
    <summary>Expand</summary>

**type**: `number`  

```js
// colspan
var td = Parser.parse('{|\n|\n|}').querySelector('td');
assert.equal(td, '\n|');
assert.strictEqual(td.colspan, 1);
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
// innerText
var td = Parser.parse('{|\n|\n|}').querySelector('td');
assert.equal(td, '\n|');
assert.strictEqual(td.innerText, '');
td.innerText = 'a';
assert.equal(td, '\n|a');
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
var td = Parser.parse('{|\n|rowspan=2|a|b\n|}').querySelector('td');
assert.equal(td, '\n|rowspan=2|a|b');
assert.deepEqual(td.lint(), [
    {
        severity: 'warning',
        message: 'additional "|" in a table cell',
        startLine: 1,
        startCol: 11,
        startIndex: 14,
        endLine: 1,
        endCol: 14,
        endIndex: 17,
        excerpt: 'a|b',
    },
]);
```

</details>

## isIndependent

<details>
    <summary>Expand</summary>

**returns**: `boolean`  
Whether the cell is at the start of a line.

```js
// isIndependent
var [a, b] = Parser.parse('{|\n!a||b\n|}').querySelectorAll('td');
assert.equal(a, '\n!a');
assert.equal(b, '||b');
assert(a.isIndependent());
assert(!b.isIndependent());
```

</details>

## cloneNode

<details>
    <summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var th = Parser.parse('{|\n!a\n|}').querySelector('td');
assert.equal(th, '\n!a');
assert.deepStrictEqual(th.cloneNode(), th);
```

</details>
