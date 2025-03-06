- [简介](#简介)
- [Properties](#properties)
	- [hidden](#hidden)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./NoincludeToken-%28EN%29)

# 简介

非嵌入时为`<noinclude>`，嵌入时为`<includeonly>`或`<onlyinclude>`。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## hidden

**type**: `true`  
NoincludeToken 不可见，只读。

```js
// hidden (main)
var {firstChild} = Parser.parse('<noinclude>');
assert.equal(firstChild, '<noinclude>');
assert.ok(firstChild.hidden);
```

# Methods

## cloneNode

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('</noinclude>'),
	cloned = firstChild.cloneNode();
assert.equal(firstChild, '</noinclude>');
assert.equal(cloned, '</noinclude>');
assert.deepStrictEqual(firstChild, cloned);
```
