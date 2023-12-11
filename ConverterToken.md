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

<details>
    <summary>展开</summary>

**type**: `boolean`  
是否不转换，只读。

```js
// noConvert
var {firstChild} = Parser.parse('-{x}-');
assert(firstChild.noConvert);
```

</details>

# Methods

## cloneNode

<details>
    <summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode
var {firstChild} = Parser.parse('-{}-');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>
