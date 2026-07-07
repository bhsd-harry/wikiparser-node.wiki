- [简介](#简介)
- [Properties](#properties)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [setLinkText](#setlinktext)
	- [toHtml](#tohtml)

# Other Languages

- [English](./ExtLinkToken-%28EN%29)

# 简介

`[]`内的外部链接。这个类混合了 [MagicLinkToken](./MagicLinkToken) 类的属性和方法，且继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

以下所有属性和方法在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中均不可用。

# Properties

## innerText

<details>
	<summary>展开</summary>

**type**: `string`  
链接显示文字。

```js
// innerText (main)
var {firstChild, lastChild} = Parser.parse("[//a][//b bb]");
assert.equal(firstChild, "[//a]");
assert.equal(lastChild, "[//b bb]");
assert.strictEqual(firstChild.innerText, "[1]");
assert.strictEqual(lastChild.innerText, "bb");
firstChild.innerText = "a";
assert.equal(firstChild, "[//a a]");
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
var {firstChild} = Parser.parse("[//a b]");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## setLinkText

<details>
	<summary>展开</summary>

**param**: `string` 链接显示文字  
设置链接显示文字。

```js
// setLinkText (main)
var {firstChild} = Parser.parse("[//a]");
firstChild.setLinkText("a");
assert.equal(firstChild, "[//a a]");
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
var root = Parser.parse("[//a][news:b b ]");
root.type = "plain";
assert.strictEqual(
	root.toHtml(),
	'<a rel="nofollow" class="external autonumber" href="https://a/">[1]</a>'
	+ '<a rel="nofollow" class="external text" href="news:b">b </a>',
);
root = Parser.parse("[//a [[b]]c]");
root.type = "plain";
assert.strictEqual(
	root.toHtml(),
	`<a rel="nofollow" class="external text" href="https://a/"></a><a href="/wiki/B" title="B">b</a>c`,
);
```

</details>
