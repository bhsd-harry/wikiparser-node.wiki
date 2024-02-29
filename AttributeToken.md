<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./AttributeToken-%28EN%29)

# 简介

扩展和 HTML 标签及表格的单项属性。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
小写的属性名，只读。

```js
// name
var attr = Parser.parse('<REF name=a/>').querySelector('ext-attr');
assert.equal(attr, 'name=a');
assert.strictEqual(attr.name, 'name');
```

</details>

## tag

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
小写的标签名，只读。

```js
// tag
var attr = Parser.parse('<REF name=a/>').querySelector('ext-attr');
assert.equal(attr, 'name=a');
assert.strictEqual(attr.tag, 'ref');
```

</details>

## balanced

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
引号是否匹配。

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
	<summary>展开</summary>

**type**: `string | true`  
见 [`getValue`](#getvalue) 和 [`setValue`](#setvalue) 方法。

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>✅ 展开</summary>

**returns**: `string | true`  
获取属性值。

```js
// getValue
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
assert.strictEqual(attr.getValue(), 'a');
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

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
	<summary>展开</summary>

转义等号。用于模板内。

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
	<summary>展开</summary>

闭合引号。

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
	<summary>展开</summary>

**param**: `string | boolean` 属性值  
设置属性值。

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
	<summary>展开</summary>

**param**: `string` 新属性名  
修改属性名。

```js
// rename
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
attr.rename('class');
assert.equal(attr, 'class=a');
```

</details>
