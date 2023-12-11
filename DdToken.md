- [简介](#简介)
- [Properties](#properties)
	- [indent](#indent)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./DdToken-%28EN%29)

# 简介

与`;`位于同一行的`:`。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## indent

<details>
	<summary>展开</summary>

**type**: `number`  
缩进数。

```js
// indent
var {lastElementChild} = Parser.parse(';;a::b');
assert.equal(lastElementChild, '::');
assert.strictEqual(lastElementChild.indent, 2);
lastElementChild.indent = 1;
assert.equal(lastElementChild, ':');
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
var {lastElementChild} = Parser.parse(';a::');
assert.equal(lastElementChild, ':');
assert.deepStrictEqual(lastElementChild.cloneNode(), lastElementChild);
```

</details>
