- [Introduction](#introduction)
- [Properties](#properties)
	- [noConvert](#noconvert)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./ConverterToken)

# Introduction

Language conversion. This class mixes the properties and methods of [ConverterFlagsToken](./ConverterFlagsToken.en).

All of the following properties and methods are not available in the [Mini](./Home.en#mini) and [Browser](./Home.en#browser) versions.  

# Properties

## noConvert

<details>
    <summary>Expand</summary>

**type**: `boolean`  
Whether it is not converted, read-only.

```js
// noConvert
var {firstChild} = Parser.parse('-{x}-');
assert(firstChild.noConvert);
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
var {firstChild} = Parser.parse('-{}-');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```
</details>
