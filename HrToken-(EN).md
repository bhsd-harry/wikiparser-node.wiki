- [Introduction](#introduction)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./HrToken)

# Introduction

Horizontal Rule.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Methods

## cloneNode

<details>
    <summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var {firstChild} = Parser.parse('----');
assert.equal(firstChild, '----');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>
