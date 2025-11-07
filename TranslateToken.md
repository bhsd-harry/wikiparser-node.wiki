<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [从 TagPairToken 继承的属性](#从-tagpairtoken-继承的属性)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [getAttr](#getattr)
	- [hasAttr](#hasattr)
	- [print 🌐](#print)
	- [removeAttr](#removeattr)
	- [setAttr](#setattr)
	- [toggleAttr](#toggleattr)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [English](./TranslateToken-%28EN%29)

# 简介

[扩展:Translate](https://www.mediawiki.org/wiki/Extension:Translate) 中的 `<translate>` 标签。这个类继承了 [TagPairToken](./TagPairToken) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [TagPairToken](./TagPairToken) 继承的属性

- [innerText ✅](./TagPairToken#innertext)
- [name ✅](./TagPairToken#name)

## type

<details>
	<summary>✅ 展开</summary>

**type**: `string`  

```js
// type
var {firstChild} = Parser.parse('<translate></translate>');
assert.equal(firstChild, '<translate></translate>');
assert.strictEqual(firstChild.type, 'translate');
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
var {firstChild} = Parser.parse('<translate>a</translate>');
assert.equal(firstChild, '<translate>a</translate>');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
({firstChild} = Parser.parse('<translate nowrap>a</translate>'));
assert.equal(firstChild, '<translate nowrap>a</translate>');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## getAttr

<details>
	<summary>展开</summary>

**param**: `string` 属性键  
**returns**: `string | true`  
获取 `nowrap` 属性。

```js
// getAttr (main)
var {firstChild} = Parser.parse('<translate nowrap></translate>');
assert.equal(firstChild, '<translate nowrap></translate>');
assert.strictEqual(firstChild.getAttr('nowrap'), true);
assert.strictEqual(firstChild.getAttr('x'), undefined);
```

</details>

## hasAttr

<details>
	<summary>展开</summary>

**param**: `string` 属性键  
**returns**: `boolean`  
标签是否具有 `nowrap` 属性。

```js
// hasAttr (main)
var {firstChild} = Parser.parse('<translate nowrap></translate>');
assert.equal(firstChild, '<translate nowrap></translate>');
assert.ok(firstChild.hasAttr('nowrap'));
assert.ok(!firstChild.hasAttr('x'));
```

</details>

## print

<details>
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出。

```js
// print (print)
var {firstChild} = Parser.parse('<translate nowrap>\n</translate>');
assert.equal(firstChild, '<translate nowrap>\n</translate>');
assert.strictEqual(
	firstChild.print(),
	`<span class="wpb-ext">&lt;translate<span class="wpb-ext-attrs"> <span class="wpb-ext-attr"><span class="wpb-attr-key">nowrap</span></span></span>&gt;<span class="wpb-ext-inner">
</span>&lt;/translate&gt;</span>`,
);
```

</details>

## removeAttr

<details>
	<summary>展开</summary>

**param**: `string` 属性键  
移除 `nowrap` 属性。

```js
// removeAttr (main)
var {firstChild} = Parser.parse('<translate nowrap></translate>');
assert.equal(firstChild, '<translate nowrap></translate>');
firstChild.removeAttr('nowrap');
assert.equal(firstChild, '<translate></translate>');
```

</details>

## setAttr

<details>
	<summary>展开</summary>

**param**: `string | Record<string, boolean>` 属性键或属性对象  
**param**: `boolean` 属性值  
设置 `nowrap` 属性。

```js
// setAttr (main)
var {firstChild} = Parser.parse('<translate></translate>');
assert.equal(firstChild, '<translate></translate>');
firstChild.setAttr('nowrap', true);
assert.equal(firstChild, '<translate nowrap></translate>');
firstChild.setAttr({nowrap: false});
assert.equal(firstChild, '<translate></translate>');
```

</details>

## toggleAttr

<details>
	<summary>展开</summary>

**param**: `string` 属性键  
开关 `nowrap` 属性。

```js
// toggleAttr (main)
var {firstChild} = Parser.parse('<translate nowrap></translate>');
assert.equal(firstChild, '<translate nowrap></translate>');
firstChild.toggleAttr('nowrap');
assert.equal(firstChild, '<translate></translate>');
```

</details>

## toHtml

<details>
	<summary>展开</summary>

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var {firstChild} = Parser.parse('<translate><!--T:1--> a</translate>');
assert.equal(firstChild, '<translate><!--T:1--> a</translate>');
assert.strictEqual(firstChild.toHtml(), 'a');
({firstChild} = Parser.parse(`<translate>
== b == <!--T:1-->
</translate>`));
assert.strictEqual(
	firstChild.toHtml(),
	'<div class="mw-heading mw-heading2"><h2 id="b">b</h2></div>',
);
```

</details>
