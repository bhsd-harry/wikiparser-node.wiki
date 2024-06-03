- [简介](#简介)
- [Properties](#properties)
	- [noConvert](#noconvert)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./ConverterToken-%28EN%29)

# 简介

转换。这个类同时混合了 [ConverterFlagsToken](./ConverterFlagsToken) 的属性和方法。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## noConvert

**type**: `boolean`  
是否不转换，只读。

```js
// noConvert (main)
var {firstChild} = Parser.parse('-{x}-');
assert(firstChild.noConvert);
```

# Methods

## cloneNode

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('-{}-');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```
