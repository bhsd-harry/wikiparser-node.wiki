- [Introduction](#introduction)
- [Properties](#properties)
	- [name](#name)
	- [level](#level)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
	- [setLevel](#setlevel)

# Other Languages

- [简体中文](./HeadingToken)

# Introduction

Header of a section.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## name

<details>
    <summary>✅ Expand</summary>

**type**: `string`  
The level of the header as a string, read-only.

```js
// name
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.strictEqual(firstChild.name, '2');
```

</details>

## level

<details>
    <summary>✅ Expand</summary>

**type**: `number`  
The level of the header, read-only.

```js
// name
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.strictEqual(firstChild.level, 2);
```

</details>

## innerText

<details>
    <summary>Expand</summary>

**type**: `string`  
The text content of the header.

```js
// innerText
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.strictEqual(firstChild.innerText, 'a');
firstChild.innerText = 'b';
assert.equal(firstChild, '==b==');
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
var header = Parser.parse(`<p
=a==
>`).querySelector('heading');
assert.equal(header, '=a==');
assert.deepStrictEqual(header.lint(), [
    {
        severity: 'error',
        message: '<h1>',
        startLine: 1,
        startCol: 0,
        startIndex: 3,
        endLine: 1,
        endCol: 4,
        endIndex: 7,
        excerpt: '=a==',
    },
    {
        severity: 'error',
        message: 'unbalanced "=" in a section header',
        startLine: 1,
        startCol: 0,
        startIndex: 3,
        endLine: 1,
        endCol: 4,
        endIndex: 7,
        excerpt: '=a==',
    },
    {
        severity: 'error',
        message: 'section header in a HTML tag',
        startLine: 1,
        startCol: 0,
        startIndex: 3,
        endLine: 1,
        endCol: 4,
        endIndex: 7,
        excerpt: '=a==',
    },
])
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLevel

<details>
	<summary>Expand</summary>

**param**: `number` Level of the header  
Set the level of the header.

```js
// setLevel
var {firstChild} = Parser.parse('==a==');
assert.equal(firstChild, '==a==');
firstChild.setLevel(3);
assert.equal(firstChild, '===a===');
```

</details>
