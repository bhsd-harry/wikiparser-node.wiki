- [简介](#简介)
- [Properties](#properties)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [setLinkText](#setlinktext)

# Other Languages

- [English](./ExtLinkToken-%28EN%29)

# 简介

`[]`内的外部链接。这个类同时混合了 [MagicLinkToken](./MagicLinkToken) 类的属性和方法。

以下所有属性和方法在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## innerText

<details>
    <summary>展开</summary>

**type**: `string`  
链接显示文字。

```js
// innerText
var {firstChild, lastChild} = Parser.parse('[//a][//b bb]');
assert.equal(firstChild, '[//a]');
assert.equal(lastChild, '[//b bb]');
assert.strictEqual(firstChild.innerText, '[1]');
assert.strictEqual(lastChild.innerText, 'bb');
firstChild.innerText = 'a';
assert.equal(firstChild, '[//a a]');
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
var {firstChild} = Parser.parse('[//a b]');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLinkText

<details>
    <summary>展开</summary>

**param**: `string` 链接显示文字  
设置链接显示文字。

```js
// setLinkText
var {firstChild} = Parser.parse('[//a]');
firstChild.setLinkText('a');
assert.equal(firstChild, '[//a a]');
```

</details>
