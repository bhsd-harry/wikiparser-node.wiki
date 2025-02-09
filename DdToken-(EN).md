- [Introduction](#introduction)
- [Properties](#properties)
	- [indent](#indent)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./DdToken)

# Introduction

`:` which is at the same line with `;`. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## indent

**type**: `number`  
Indentation.

```js
// indent (main)
var {lastElementChild} = Parser.parse(';;a::b');
assert.equal(lastElementChild, '::');
assert.strictEqual(lastElementChild.indent, 2);
lastElementChild.indent = 1;
assert.equal(lastElementChild, ':');
```

# Methods

## cloneNode

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {lastElementChild} = Parser.parse(';a::');
assert.equal(lastElementChild, ':');
assert.deepStrictEqual(lastElementChild.cloneNode(), lastElementChild);
```
