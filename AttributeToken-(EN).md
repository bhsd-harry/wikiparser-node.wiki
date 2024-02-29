<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [name](#name)
	- [tag](#tag)
	- [balanced](#balanced)
	- [value](#value)
- [Methods](#methods)
	- [lint](#lint)
	- [getValue](#getvalue)
	- [cloneNode](#clonenode)
	- [escape](#escape)
	- [close](#close)
	- [setValue](#setvalue)
	- [rename](#rename)

</details>

# Other Languages

- [简体中文](./AttributeToken)

# Introduction

A single attribute of extension tags, HTML tags and tables.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The name of the attribute in lowercase, read-only.

```js
// name
var attr = Parser.parse('<REF name=a/>').querySelector('ext-attr');
assert.equal(attr, 'name=a');
assert.strictEqual(attr.name, 'name');
```

</details>

## tag

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The name of the tag in lowercase, read-only.

```js
// tag
var attr = Parser.parse('<REF name=a/>').querySelector('ext-attr');
assert.equal(attr, 'name=a');
assert.strictEqual(attr.tag, 'ref');
```

</details>

## balanced

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the quotes are matched.

```js
// balanced
var attr = Parser.parse('<p id="a>').querySelector('html-attr');
assert.equal(attr, 'id="a');
assert(!attr.balanced);
attr.balanced = true;
assert.equal(attr, 'id="a"');
```

</details>

## value

<details>
	<summary>Expand</summary>

**type**: `string | true`  
See [`getValue`](#getvalue) and [`setValue`](#setvalue) methods.

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var [lang, tabindex, align, style] = Parser.parse(`<p xml:lang=zh tabindex=1 align=center style="cursor:url('cursor.png')>`)
	.querySelectorAll('html-attr');
assert.equal(lang, 'xml:lang=zh');
assert.equal(tabindex, 'tabindex=1');
assert.equal(align, 'align=center');
assert.equal(style, `style="cursor:url('cursor.png')`);
assert.deepStrictEqual(lang.lint(), [
	{
		rule: 'illegal-attr',
		severity: 'error',
		message: 'illegal attribute name',
		startLine: 0,
		startCol: 3,
		startIndex: 3,
		endLine: 0,
		endCol: 11,
		endIndex: 11,
	},
]);
assert.deepStrictEqual(tabindex.lint(), [
	{
		rule: 'illegal-attr',
		severity: 'error',
		message: 'nonzero tabindex',
		startLine: 0,
		startCol: 24,
		startIndex: 24,
		endLine: 0,
		endCol: 25,
		endIndex: 25,
		suggestions: [
			{
				desc: 'remove',
				range: [15, 25],
				text: '',
			},
			{
				desc: '0 tabindex',
				range: [24, 25],
				text: '0',
			}
		],
	},
]);
assert.deepStrictEqual(align.lint(), [
	{
		rule: 'obsolete-attr',
		severity: 'warning',
		message: 'obsolete attribute',
		startLine: 0,
		startCol: 26,
		startIndex: 26,
		endLine: 0,
		endCol: 31,
		endIndex: 31,
	},
]);
assert.deepStrictEqual(style.lint(), [
	{
		rule: 'unclosed-quote',
		severity: 'warning',
		message: 'unclosed quotes',
		startLine: 0,
		startCol: 45,
		startIndex: 45,
		endLine: 0,
		endCol: 70,
		endIndex: 70,
		fix: {
			range: [70, 70],
			text: '"',
		},
	},
	{
		rule: 'insecure-style',
		severity: 'error',
		message: 'insecure style',
		startLine: 0,
		startCol: 46,
		startIndex: 46,
		endLine: 0,
		endCol: 70,
		endIndex: 70,
	},
]);
```

</details>

## getValue

<details>
	<summary>✅ Expand</summary>

**returns**: `string | true`  
Get the value of the attribute.

```js
// getValue
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
assert.strictEqual(attr.getValue(), 'a');
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var [ext, html, table] = Parser.parse('<ref name=a/><p id=b>\n{|id=c\n|}')
	.querySelectorAll('ext-attr, html-attr, table-attr');
assert.equal(ext, 'name=a');
assert.equal(html, 'id=b');
assert.equal(table, 'id=c');
assert.deepStrictEqual(ext.cloneNode(), ext);
assert.deepStrictEqual(html.cloneNode(), html);
assert.deepStrictEqual(table.cloneNode(), table);
```

</details>

## escape

<details>
	<summary>Expand</summary>

Escape equal signs. Used inside templates.

```js
// escape
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
attr.escape();
assert.equal(attr, 'id{{=}}a');
```

</details>

## close

<details>
	<summary>Expand</summary>

Close the quotes.

```js
// close
var attr = Parser.parse('<p id="a>').querySelector('html-attr');
assert.equal(attr, 'id="a');
attr.close();
assert.equal(attr, 'id="a"');
```

</details>

## setValue

<details>
	<summary>Expand</summary>

**param**: `string | boolean` Attribute value  
Set the value of the attribute.

```js
// setValue
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
attr.setValue('b');
assert.equal(attr, 'id="b"');
attr.setValue(false);
assert.strictEqual(attr.parentNode, undefined);
```

</details>

## rename

<details>
	<summary>Expand</summary>

**param**: `string` Attribute name  
Rename the attribute.

```js
// rename
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
attr.rename('class');
assert.equal(attr, 'class=a');
```

</details>
