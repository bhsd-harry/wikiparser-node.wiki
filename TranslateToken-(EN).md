<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from TagPairToken](#inherited-properties-from-tagpairtoken)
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

- [简体中文](./TranslateToken)

# Introduction

`<translate>` tags from [Extension:Translate](https://www.mediawiki.org/wiki/Extension:Translate). This class inherits all the properties and methods of the [TagPairToken](./TagPairToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## Inherited properties from [TagPairToken](./TagPairToken-%28EN%29)

- [innerText ✅](./TagPairToken-%28EN%29#innertext)
- [name ✅](./TagPairToken-%28EN%29#name)

## type

<details>
	<summary>✅ Expand</summary>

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
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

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
	<summary>Expand</summary>

**param**: `string` Attribute name  
**returns**: `string | true`  
Get the value of the `nowrap` attribute.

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
	<summary>Expand</summary>

**param**: `string` Attribute name  
**returns**: `boolean`  
Whether the `nowrap` attribute exists.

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
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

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
	<summary>Expand</summary>

**param**: `string` Attribute name  
Remove the `nowrap` attribute.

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
	<summary>Expand</summary>

**param**: `string | Record<string, boolean>` Attribute name or attributes  
**param**: `boolean` Attribute value  
Set the `nowrap` attribute.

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
	<summary>Expand</summary>

**param**: `string` Attribute name  
Toggle the `nowrap` attribute.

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
	<summary>Expand</summary>

**returns**: `string`  
Convert to HTML.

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
