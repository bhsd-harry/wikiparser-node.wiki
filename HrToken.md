- [简介](#简介)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./HrToken-%28EN%29)

# 简介

水平线。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Methods

## cloneNode

<details>
    <summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode
var {firstChild} = Parser.parse('----');
assert.equal(firstChild, '----');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>
