- [简介](#简介)
- [Properties](#properties)
	- [indent](#indent)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./DdToken-%28EN%29)

# 简介

与`;`位于同一行的`:`。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## indent

**type**: `number`  
缩进数。

```js
// indent (main)
var {lastElementChild} = Parser.parse(';;a::b');
assert.equal(lastElementChild, '::');
assert.strictEqual(lastElementChild.indent, 2);
lastElementChild.indent = 1;
assert.equal(lastElementChild, ':');
```

# Methods

## cloneNode

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {lastElementChild} = Parser.parse(';a::');
assert.equal(lastElementChild, ':');
assert.deepStrictEqual(lastElementChild.cloneNode(), lastElementChild);
```
