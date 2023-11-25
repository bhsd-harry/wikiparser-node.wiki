<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
	- [closed](#closed)
	- [fixed](#fixed)
	- [hidden](#hidden)
	- [selfClosing](#selfclosing)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [removeAttr](#removeattr)
</details>

# 简介
非嵌入时为被`<includeonly>`和`</includeonly>`包裹的内容，嵌入时为被`<noinclude>`和`</noinclude>`包裹的内容。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
标签名。

```js
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.name, 'includeonly');
```
</details>

## closed

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
是否闭合。

```js
var {firstChild} = Parser.parse('<includeonly>a');
assert.equal(firstChild, '<includeonly>a');
assert.strictEqual(firstChild.closed, false);
```
</details>

## fixed

<details>
	<summary>展开</summary>

**type**: `true`  
不可增删子节点。

```js
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert(firstChild.fixed);
```
</details>

## hidden

<details>
	<summary>展开</summary>

**type**: `true`  
IncludeToken 不可见。

```js
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert(firstChild.hidden);
```
</details>

## selfClosing

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否自封闭。

```js
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.selfClosing, false);
```
</details>

## innerText

<details>
	<summary>展开</summary>

**type**: `string`  
内部 wikitext。

```js
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.innerText, 'a');
```
</details>

# Methods

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
var {
    childNodes: [closed, selfClosing, open]
} = Parser.parse('<includeonly>a</includeonly><includeonly/><includeonly>b');
assert.equal(closed, '<includeonly>a</includeonly>');
assert.equal(selfClosing, '<includeonly/>');
assert.equal(open, '<includeonly>b');
assert.deepStrictEqual(closed.cloneNode(), closed);
assert.deepStrictEqual(selfClosing.cloneNode(), selfClosing);
assert.deepStrictEqual(open.cloneNode(), open);
```
</details>

## removeAttr

<details>
	<summary>展开</summary>

清除标签属性。`<includeonly>`标签的属性没有任何效果。

```js
var {firstChild} = Parser.parse('<includeonly name="a">a</includeonly>');
assert.equal(firstChild, '<includeonly name="a">a</includeonly>');
firstChild.removeAttr();
assert.equal(firstChild, '<includeonly>a</includeonly>');
```
</details>
