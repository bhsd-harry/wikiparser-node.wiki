- [Introduction](#introduction)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

# Other Languages

- [简体中文](./HrToken)

# Introduction

Horizontal Rule. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse('----');
assert.equal(firstChild, '----');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var {firstChild} = Parser.parse('----');
assert.strictEqual(firstChild.toHtml(), '<hr>');
```

</details>
