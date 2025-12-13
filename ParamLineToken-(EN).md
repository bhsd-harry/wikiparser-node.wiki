- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./ParamLineToken)

# Introduction

One-line parameter inside `<dynamicpagelist>` or `<inputbox>`. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'param-line'`  

```js
// type
var line = Parser.parse('<inputbox>type=create</inputbox>')
	.querySelector('param-line');
assert.equal(line, 'type=create');
assert.strictEqual(line.type, 'param-line');
```

</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var line = Parser.parse('<inputbox>type=create</inputbox>')
	.querySelector('param-line');
assert.equal(line, 'type=create');
assert.deepStrictEqual(line.cloneNode(), line);
```

</details>
