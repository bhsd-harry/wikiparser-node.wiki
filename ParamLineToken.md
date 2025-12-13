- [简介](#简介)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./ParamLineToken-%28EN%29)

# 简介

`<dynamicpagelist>` 或 `<inputbox>` 标签内的一行参数。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'param-line'`  

```js
// type
var line = Parser.parse('<inputbox>type=create</inputbox>')
	.querySelector('param-line');
assert.equal(line, 'type=create');
assert.strictEqual(line.type, 'param-line');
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
var line = Parser.parse('<inputbox>type=create</inputbox>')
	.querySelector('param-line');
assert.equal(line, 'type=create');
assert.deepStrictEqual(line.cloneNode(), line);
```

</details>
