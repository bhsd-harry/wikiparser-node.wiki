- [简介](#简介)
- [Properties](#properties)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./OnlyincludeToken-%28EN%29)

# 简介

被`<onlyinclude>`和`</onlyinclude>`包裹的内容。仅在嵌入时（即 `Parser.parse(text, true)`）生效。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## innerText

**type**: `string`  
内部wikitext。

```js
// innerText (main)
var {firstChild} = Parser.parse('<onlyinclude>a</onlyinclude>', true);
assert.equal(firstChild, '<onlyinclude>a</onlyinclude>');
assert.strictEqual(firstChild.innerText, 'a');
firstChild.innerText = '[[a]]';
assert.equal(firstChild, '<onlyinclude>[[a]]</onlyinclude>');
assert.strictEqual(firstChild.firstChild.type, 'link');
```

# Methods

## cloneNode

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse('<onlyinclude>a</onlyinclude>', true),
	cloned = firstChild.cloneNode();
assert.equal(firstChild, '<onlyinclude>a</onlyinclude>');
assert.equal(cloned, '<onlyinclude>a</onlyinclude>');
assert.deepStrictEqual(cloned, firstChild);
```
