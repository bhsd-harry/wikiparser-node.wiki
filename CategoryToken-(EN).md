<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [name](#name)
	- [link](#link)
	- [sortkey](#sortkey)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [setTarget](#settarget)
	- [setSortkey](#setsortkey)

</details>

# Other Languages

- [简体中文](./CategoryToken)

# Introduction

Category.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## name

<details>
	<summary>Expand</summary>

**type**: `string`  
Name of the category, read-only.

```js
// name (main)
var {firstChild} = Parser.parse('[[category:a]]');
assert.strictEqual(firstChild.name, 'Category:A');
firstChild.firstChild.setText('category:b', 0);
assert.strictEqual(firstChild.name, 'Category:B');
```

</details>

## link

<details>
	<summary>Expand</summary>

**type**: `string`  
Full link.

```js
// link (main)
var {firstChild} = Parser.parse('[[category:a]]');
assert.deepStrictEqual({...firstChild.link}, {
	valid: true,
	ns: 14,
	fragment: undefined,
	interwiki: '',
});
firstChild.link = 'category:b';
assert.equal(firstChild, '[[category:b]]');
assert.strictEqual(firstChild.name, 'Category:B');
```

</details>

## sortkey

<details>
	<summary>Expand</summary>

**type**: `string`  
Sort key.

```js
// sortkey (main)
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

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse('[[category:a#]]');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'useless fragment',
		startLine: 0,
		startCol: 2,
		startIndex: 2,
		endLine: 0,
		endCol: 13,
		endIndex: 13,
		fix: {
			range: [12, 13],
			text: '',
		},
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
// setTarget (main)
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
// setSortkey (main)
var {firstChild} = Parser.parse('[[category:a]]');
firstChild.setSortkey('b');
assert.equal(firstChild, '[[category:a|b]]');
```

</details>
