- [简介](#简介)
- [Properties](#properties)
	- [fixed](#fixed)
	- [hidden](#hidden)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# 简介
非嵌入时为`<noinclude>`，嵌入时为`<includeonly>`或`<onlyinclude>`。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中均不可用。

# Properties

## fixed

**type**: `true`  
不可增删子节点，只读。

```js
var {firstChild} = Parser.parse('<noinclude>');
assert.equal(firstChild, '<noinclude>');
assert(firstChild.fixed);
```

## hidden

**type**: `true`  
NoincludeToken 不可见，只读。

```js
var {firstChild} = Parser.parse('<noinclude>');
assert.equal(firstChild, '<noinclude>');
assert(firstChild.hidden);
```

# Methods

## cloneNode

**returns**: `this`  
深拷贝节点。

```js
var {firstChild} = Parser.parse('</noinclude>'),
	cloned = firstChild.cloneNode();
assert.equal(firstChild, '</noinclude>');
assert.equal(cloned, '</noinclude>');
assert.deepStrictEqual(firstChild, cloned);
```
