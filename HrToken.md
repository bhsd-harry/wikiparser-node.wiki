- [简介](#简介)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

# Other Languages

- [English](./HrToken-%28EN%29)

# 简介

水平线。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Methods

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('----');
assert.equal(firstChild, '----');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var {firstChild} = Parser.parse('----');
assert.strictEqual(firstChild.toHtml(), '<hr>');
```

</details>
