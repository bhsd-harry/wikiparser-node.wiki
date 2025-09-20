<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./AttributesToken-%28EN%29)

# 简介

扩展和 HTML 标签及表格的属性。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
小写的标签名，只读。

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
	<summary>展开</summary>

**type**: `Record<string, string | true>`  
见 [`getAttrs`](#getattr) 方法，只读。

</details>

## className

<details>
	<summary>展开</summary>

**type**: `string`  
以字符串表示的 `class` 属性。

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
	<summary>展开</summary>

**type**: `Set<string>`  
以 Set 表示的 `class` 属性，只读。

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
	<summary>展开</summary>

**type**: `string`  
`id` 属性。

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
	<summary>展开</summary>

**type**: `boolean`  
是否含有无效属性，只读。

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
	<summary>✅ 展开</summary>

**param**: `string` 属性名  
**returns**: [`AttributeToken[]`](./AttributeToken)  
所有指定属性名的 AttributeToken。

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
	<summary>✅ 展开</summary>

**param**: `string` 属性名  
**returns**: [`AttributeToken`](./AttributeToken)  
指定属性名的最后一个 AttributeToken。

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
	<summary>✅ 展开</summary>

**param**: `string` 属性键  
**returns**: `boolean`  
标签是否具有某属性。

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
	<summary>✅ 展开</summary>

**param**: `string` 属性键  
**returns**: `string | true`  
获取指定属性。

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
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>展开</summary>

清理无效属性。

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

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
	<summary>展开</summary>

**param**: `string | Record<string, string | boolean>` 属性键或属性对象  
**param**: `string | boolean` 属性值  
设置指定属性。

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
	<summary>展开</summary>

**returns**(): `Set<string>`  
获取全部的属性名。

```js
// getAttrNames (main)
var attrs = Parser.parse('<p id=a title=b>').querySelector('html-attrs');
assert.equal(attrs, ' id=a title=b');
assert.deepStrictEqual(attrs.getAttrNames(), new Set(['id', 'title']));
```

</details>

## getAttrs

<details>
	<summary>展开</summary>

**returns**: `Record<string, string | true>`  
获取全部属性。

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
	<summary>展开</summary>

**param**: `string` 属性键  
移除指定属性。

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
	<summary>展开</summary>

**param**: `string` 属性键  
开关指定属性。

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
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var {firstChild: {firstChild}} = Parser.parse('<p / class=a\nclass=b>');
assert.equal(firstChild, ' / class=a\nclass=b');
assert.strictEqual(firstChild.toHtml(), ' class="b"');
```

</details>
