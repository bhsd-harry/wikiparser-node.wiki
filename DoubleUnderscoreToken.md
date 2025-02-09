- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./DoubleUnderscoreToken-%28EN%29)

# 简介

状态开关。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## name

**type**: `string`  
小写的状态开关名，只读。

```js
// name (main)
var {firstChild} = Parser.parse('__NOTOC__');
assert.equal(firstChild, '__NOTOC__');
assert.strictEqual(firstChild.name, 'notoc');
```

# Methods

## cloneNode

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('__NOTOC__');
assert.equal(firstChild, '__NOTOC__');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```
