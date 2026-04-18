- [简介](#简介)
- [Properties](#properties)
	- [从 MultiLineToken 继承的属性](#从-multilinetoken-继承的属性)
	- [name ✅](#name)
- [Methods](#methods)
	- [从 MultiLineToken 继承的方法](#从-multilinetoken-继承的方法)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./ParamTagToken-%28EN%29)

# 简介

逐行指定参数的扩展标签内容，用于 `<dynamicpagelist>` 或 `<inputbox>` 标签。这个类继承了 [MultiLineToken](./MultiLineToken) 类的全部属性和方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [MultiLineToken](./MultiLineToken) 继承的属性

- [type ✅](./MultiLineToken#type)

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
小写的扩展标签名，只读。

```js
// name
var {
	firstChild: {lastChild},
} = Parser.parse("<inputbox>type=create</inputbox>");
assert.equal(lastChild, "type=create");
assert.strictEqual(lastChild.name, "inputbox");
```

</details>

# Methods

## 从 [MultiLineToken](./MultiLineToken) 继承的方法

- [print 🌐](./MultiLineToken#print)

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {
	firstChild: {lastChild},
} = Parser.parse("<dynamicpagelist>category = A</dynamicpagelist>");
assert.equal(lastChild, "category = A");
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>
