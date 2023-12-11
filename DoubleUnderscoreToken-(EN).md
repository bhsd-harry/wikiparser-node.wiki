- [Introduction](#introduction)
- [Properties](#properties)
	- [name](#name)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./DoubleUnderscoreToken)

# Introduction

Behavior switch.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## name

<details>
    <summary>Expand</summary>

**type**: `string`  
Lowercase name of the behavior switch, read-only.

```js
// name
var {firstChild} = Parser.parse('__NOTOC__');
assert.equal(firstChild, '__NOTOC__');
assert.strictEqual(firstChild.name, 'notoc');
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
var {firstChild} = Parser.parse('__NOTOC__');
assert.equal(firstChild, '__NOTOC__');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>
