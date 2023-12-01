- [Introduction](#introduction)
- [Properties](#properties)
	- [name](#name)
	- [link](#link)
	- [sortkey](#sortkey)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [setSortkey](#setsortkey)

# Other Languages

- [简体中文](./CategoryToken)

# Introduction

Category.

✅ Available in the [Mini](./Home.en#mini) and [Browser](./Home.en#browser) versions.

# Properties

## name

<details>
    <summary>Expand</summary>

**type**: `string`  
Name of the category, read-only.

```js
// name
var {firstChild} = Parser.parse('[[category:a]]');
assert.strictEqual(firstChild.name, 'Category:A');
```
</details>

## link

<details>
    <summary>Expand</summary>

**type**: `string`  
Full link.

```js
// link
var {firstChild} = Parser.parse('[[category:a]]');
assert.deepStrictEqual({...firstChild.link}, {
    valid: true,
    ns: 14,
    encoded: false,
    fragment: undefined,
    interwiki: '',
    conversionTable: new Map(),
    redirects: new Map(),
});
firstChild.link = 'category:b';
assert.equal(firstChild, '[[category:b]]');
```
</details>

## sortkey
<details>
    <summary>Expand</summary>

**type**: `string`  
Sort key.

```js
// sortkey
var {firstChild} = Parser.parse('[[category:a|*]]');
assert.strictEqual(firstChild.sortkey, '*');
firstChild.sortkey = 'b';
assert.equal(firstChild, '[[category:a|b]]');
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
var {firstChild} = Parser.parse('[[category:a#]]');
assert.deepStrictEqual(firstChild.lint(), [
    {
        severity: 'error',
        message: 'useless fragment',
        startLine: 0,
        startCol: 2,
        startIndex: 2,
        endLine: 0,
        endCol: 13,
        endIndex: 13,
        excerpt: 'category:a#',
    }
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
var {firstChild} = Parser.parse('[[category:a#]]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```
</details>

## setTarget
<details>
    <summary>Expand</summary>

**param**: `string` category target  
Set the category target.

```js
// setTarget
var {firstChild} = Parser.parse('[[category:a]]');
firstChild.setTarget('category:b');
assert.equal(firstChild, '[[category:b]]');
```
</details>

## setSortkey
<details>
    <summary>Expand</summary>

**param**: `string` sort key  
Set the sort key.

```js
// setSortkeyvar
var {firstChild} = Parser.parse('[[category:a]]');
firstChild.setSortkey('b');
assert.equal(firstChild, '[[category:a|b]]');
```
</details>
