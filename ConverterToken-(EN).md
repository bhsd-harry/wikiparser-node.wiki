- [Introduction](#introduction)
- [Properties](#properties)
	- [noConvert](#noconvert)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

# Other Languages

- [简体中文](./ConverterToken)

# Introduction

Language conversion. This class mixes the properties and methods of [ConverterFlagsToken](./ConverterFlagsToken-%28EN%29), and inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## noConvert

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether it is not converted, read-only.

```js
// noConvert (main)
var {firstChild} = Parser.parse("-{x}-");
assert.ok(firstChild.noConvert);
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
var {firstChild} = Parser.parse("-{}-");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**param**: `boolean` Whether to disable line breaks  
**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var {firstChild} = Parser.parse("-{ a }-");
assert.strictEqual(firstChild.toHtml(), " a ");
({firstChild} = Parser.parse("-{ a ; zh-cn : b }-"));
assert.strictEqual(firstChild.toHtml(), "b");
({firstChild} = Parser.parse("-{R| a ; zh-cn : b }-"));
assert.strictEqual(firstChild.toHtml(), " a ; zh-cn : b ");
({firstChild} = Parser.parse("-{H|a}-"));
assert.strictEqual(firstChild.toHtml(), "");
```

</details>
