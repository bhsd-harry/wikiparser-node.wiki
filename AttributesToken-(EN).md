<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [name ✅](#name)
	- [attributes](#attributes)
	- [className](#classname)
	- [classList](#classlist)
	- [id](#id)
	- [sanitized](#sanitized)
- [Methods](#methods)
	- [getAttrTokens ✅](#getattrtokens)
	- [getAttrToken ✅](#getattrtoken)
	- [hasAttr ✅](#hasattr)
	- [getAttr ✅](#getattr)
	- [lint ✅](#lint)
	- [sanitize](#sanitize)
	- [cloneNode](#clonenode)
	- [setAttr](#setattr)
	- [getAttrNames](#getattrnames)
	- [getAttrs](#getattrs)
	- [removeAttr](#removeattr)
	- [toggleAttr](#toggleattr)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./AttributesToken)

# Introduction

Attributes of extension tags, HTML tags and tables. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The name of the tag in lowercase, read-only.

```js
// name
var extAttrs = Parser.parse('<REF/>').querySelector('ext-attrs'),
	tableAttrs = Parser.parse('{|\n!').querySelector('td')
		.querySelector('table-attrs');
assert.strictEqual(extAttrs.name, 'ref');
assert.strictEqual(tableAttrs.name, 'th');
```

</details>

## attributes

<details>
	<summary>Expand</summary>

**type**: `Record<string, string | true>`  
See [`getAttrs`](#getattr) method, read-only.

</details>

## className

<details>
	<summary>Expand</summary>

**type**: `string`  
The `class` attribute as a string.

```js
// className (main)
var attrs = Parser.parse('<p class="a b">').querySelector('html-attrs');
assert.equal(attrs, ' class="a b"');
assert.strictEqual(attrs.className, 'a b');
attrs.className = 'a';
assert.equal(attrs, ' class="a"');
```

</details>

## classList

<details>
	<summary>Expand</summary>

**type**: `Set<string>`  
The `class` attribute as a Set, read-only.

```js
// classList (main)
var attrs = Parser.parse('{|class="a b"\n|}').querySelector('table-attrs');
assert.equal(attrs, 'class="a b"');
assert.deepStrictEqual(attrs.classList, new Set(['a', 'b']));
attrs.classList.add('c');
assert.equal(attrs, 'class="a b c"');
```

</details>

## id

<details>
	<summary>Expand</summary>

**type**: `string`  
The `id` attribute.

```js
// id (main)
var attrs = Parser.parse('<p id=a>').querySelector('html-attrs');
assert.equal(attrs, ' id=a');
assert.strictEqual(attrs.id, 'a');
attrs.id = 'b';
assert.equal(attrs, ' id="b"');
```

</details>

## sanitized

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the attributes contain invalid characters, read-only.

```js
// sanitized (main)
var attrs = Parser.parse('{|id=a | class=b\n|}').querySelector('table-attrs');
assert.equal(attrs, 'id=a | class=b');
assert.ok(!attrs.sanitized);
```

</details>

# Methods

## getAttrTokens

<details>
	<summary>✅ Expand</summary>

**param**: `string` Attribute name  
**returns**: [`AttributeToken[]`](./AttributeToken-%28EN%29)  
All AttributeTokens with the specified attribute name.

```js
// getAttrTokens
var attrs = Parser.parse('<p id=a>').querySelector('html-attrs'),
	attr = attrs.querySelector('html-attr');
assert.equal(attrs, ' id=a');
assert.equal(attr, 'id=a');
assert.deepStrictEqual(attrs.getAttrTokens('id'), [attr]);
```

</details>

## getAttrToken

<details>
	<summary>✅ Expand</summary>

**param**: `string` Attribute name  
**returns**: [`AttributeToken`](./AttributeToken-%28EN%29)  
The last AttributeToken with the specified attribute name.

```js
// getAttrToken
var attrs = Parser.parse('<p id=a id=b>').querySelector('html-attrs'),
	[, attr] = attrs.querySelectorAll('html-attr');
assert.equal(attrs, ' id=a id=b');
assert.equal(attr, 'id=b');
assert.deepStrictEqual(attrs.getAttrToken('id'), attr);
```

</details>

## hasAttr

<details>
	<summary>✅ Expand</summary>

**param**: `string` Attribute name  
**returns**: `boolean`  
Whether the tag has a certain attribute.

```js
// hasAttr
var attrs = Parser.parse('<p id=a>').querySelector('html-attrs');
assert.equal(attrs, ' id=a');
assert.ok(attrs.hasAttr('id'));
assert.ok(!attrs.hasAttr('title'));
```

</details>

## getAttr

<details>
	<summary>✅ Expand</summary>

**param**: `string` Attribute name  
**returns**: `string | true`  
Get the value of the specified attribute.

```js
// getAttr
var attrs = Parser.parse('<gallery mode="slideshow" showthumbnails></gallery>')
	.querySelector('ext-attrs');
assert.equal(attrs, ' mode="slideshow" showthumbnails');
assert.strictEqual(attrs.getAttr('mode'), 'slideshow');
assert.strictEqual(attrs.getAttr('showthumbnails'), true);
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var attrs = Parser.parse('</p id=a / id=a>').querySelector('html-attrs');
assert.equal(attrs, ' id=a / id=a');
assert.deepStrictEqual(attrs.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'attributes of a closing tag',
		startLine: 0,
		startCol: 3,
		startIndex: 3,
		endLine: 0,
		endCol: 15,
		endIndex: 15,
		suggestions: [
			{
				desc: 'remove',
				range: [3, 15],
				text: '',
			},
			{
				desc: 'open',
				range: [1, 2],
				text: '',
			},
		],
	},
	{
		rule: 'no-ignored',
		severity: 'warning',
		message: 'element containing an invalid attribute name',
		startLine: 0,
		startCol: 8,
		startIndex: 8,
		endLine: 0,
		endCol: 11,
		endIndex: 11,
		suggestions: [
			{
				desc: 'remove',
				range: [8, 11],
				text: ' ',
			},
		],
	},
	{
		rule: 'no-duplicate',
		severity: 'error',
		message: 'duplicate id attribute',
		startLine: 0,
		startCol: 4,
		startIndex: 4,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
		suggestions: [
			{
				desc: 'remove',
				range: [4, 8],
				text: '',
			},
		],
	},
	{
		rule: 'no-duplicate',
		severity: 'error',
		message: 'duplicate id attribute',
		startLine: 0,
		startCol: 11,
		startIndex: 11,
		endLine: 0,
		endCol: 15,
		endIndex: 15,
		fix: {
			desc: 'remove',
			range: [11, 15],
			text: '',
		},
	},
]);
```

</details>

## sanitize

<details>
	<summary>Expand</summary>

Remove invalid attributes.

```js
// sanitize (main)
var attrs = Parser.parse('<p / id=a>').querySelector('html-attrs');
assert.equal(attrs, ' / id=a');
attrs.sanitize();
assert.equal(attrs, ' id=a');
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var [ext, html, table] = Parser.parse('<ref name=a/><p id=b>\n{|id=c\n|}')
	.querySelectorAll('ext-attrs, html-attrs, table-attrs');
assert.equal(ext, ' name=a');
assert.equal(html, ' id=b');
assert.equal(table, 'id=c');
assert.deepStrictEqual(ext.cloneNode(), ext);
assert.deepStrictEqual(html.cloneNode(), html);
assert.deepStrictEqual(table.cloneNode(), table);
```

</details>

## setAttr

<details>
	<summary>Expand</summary>

**param**: `string | Record<string, string | boolean>` Attribute name or attributes  
**param**: `string | boolean` Attribute value  
Set the specified attribute.

```js
// setAttr (main)
var attrs = Parser.parse('<p id=a>').querySelector('html-attrs');
assert.equal(attrs, ' id=a');
attrs.setAttr('title', 'b');
attrs.setAttr('id', false);
assert.equal(attrs, '  title="b"');
attrs.setAttr({title: false, id: 'a'});
assert.equal(attrs, '  id="a"');
```

</details>

## getAttrNames

<details>
	<summary>Expand</summary>

**returns**(): `Set<string>`  
Get all attribute names.

```js
// getAttrNames (main)
var attrs = Parser.parse('<p id=a title=b>').querySelector('html-attrs');
assert.equal(attrs, ' id=a title=b');
assert.deepStrictEqual(attrs.getAttrNames(), new Set(['id', 'title']));
```

</details>

## getAttrs

<details>
	<summary>Expand</summary>

**returns**: `Record<string, string | true>`  
Get all attributes.

```js
// getAttrs (main)
var attrs = Parser.parse('<gallery mode="slideshow" showthumbnails></gallery>')
	.querySelector('ext-attrs');
assert.equal(attrs, ' mode="slideshow" showthumbnails');
assert.deepStrictEqual(attrs.getAttrs(), {
	mode: 'slideshow',
	showthumbnails: true,
});
```

</details>

## removeAttr

<details>
	<summary>Expand</summary>

**param**: `string` Attribute name  
Remove the specified attribute.

```js
// removeAttr (main)
var attrs = Parser.parse('<p id=a>').querySelector('html-attrs');
assert.equal(attrs, ' id=a');
attrs.removeAttr('id');
assert.equal(attrs, ' ');
```

</details>

## toggleAttr

<details>
	<summary>Expand</summary>

**param**: `string` Attribute name  
Toggle the specified attribute.

```js
// toggleAttr (main)
var attrs = Parser.parse('<gallery mode="slideshow" showthumbnails></gallery>')
	.querySelector('ext-attrs');
assert.equal(attrs, ' mode="slideshow" showthumbnails');
attrs.toggleAttr('showthumbnails');
assert.equal(attrs, ' mode="slideshow" ');
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var {firstChild: {firstChild}} = Parser.parse('<p / class=a\nclass=b>');
assert.equal(firstChild, ' / class=a\nclass=b');
assert.strictEqual(firstChild.toHtml(), ' class="b"');
```

</details>
