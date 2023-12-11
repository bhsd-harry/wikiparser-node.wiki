- [Introduction](#introduction)
- [Properties](#properties)
	- [indent](#indent)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./DdToken)

# Introduction

`:` which is at the same line with `;`.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## indent

<details>
	<summary>Expand</summary>

**type**: `number`  
Indentation.

```js
// indent
var {lastElementChild} = Parser.parse(';;a::b');
assert.equal(lastElementChild, '::');
assert.strictEqual(lastElementChild.indent, 2);
lastElementChild.indent = 1;
assert.equal(lastElementChild, ':');
```

</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var {lastElementChild} = Parser.parse(';a::');
assert.equal(lastElementChild, ':');
assert.deepStrictEqual(lastElementChild.cloneNode(), lastElementChild);
```

</details>
