- [Introduction](#introduction)
- [Methods](#methods)
	- [cloneNode](#clonenode)

## Other Languages

- [简体中文](./HrToken)

# Introduction

Horizontal Rule.

All of the following properties and methods are not available in the [Mini](./Home.en#mini) and [Browser](./Home.en#browser) versions. 

# Methods

## cloneNode

<details>
    <summary>Expand</summary>

**returns**: `this`  
Deep clone of the node.

```js
// cloneNode
var {firstChild} = Parser.parse('----');
assert.equal(firstChild, '----');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```
</details>
