- [简介](#简介)
- [Properties](#properties)
	- [noConvert](#noconvert)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

# Other Languages

- [English](./ConverterToken-%28EN%29)

# 简介

转换。这个类混合了 [ConverterFlagsToken](./ConverterFlagsToken) 的属性和方法，且继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

以下所有属性和方法在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## noConvert

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否不转换，只读。

```js
// noConvert (main)
var {firstChild} = Parser.parse("-{x}-");
assert.ok(firstChild.noConvert);
```

</details>

# Methods

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse("-{}-");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**param**: `boolean` 是否禁用换行  
**returns**: `string`  
转换为 HTML。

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
