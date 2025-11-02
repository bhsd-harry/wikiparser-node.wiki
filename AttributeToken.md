<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name ✅](#name)
	- [tag ✅](#tag)
	- [balanced ✅](#balanced)
	- [value](#value)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [getValue ✅](#getvalue)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [escape](#escape)
	- [close](#close)
	- [setValue](#setvalue)
	- [rename](#rename)
	- [toHtml](#tohtml)
	- [css](#css)

</details>

# Other Languages

- [English](./AttributeToken-%28EN%29)

# 简介

扩展和 HTML 标签及表格的单项属性。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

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
var extAttr = Parser.parse('<REF name=a/>').querySelector('ext-attr'),
	tableAttr = Parser.parse('{|\n!id = "b"|').querySelector('td')
		.querySelector('table-attr');
assert.equal(extAttr, 'name=a');
assert.strictEqual(extAttr.tag, 'ref');
assert.equal(tableAttr, 'id = "b"');
assert.strictEqual(tableAttr.tag, 'th');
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
assert.ok(!attr.balanced);
```

```js
// balanced (main)
var attr = Parser.parse('<p id="a>').querySelector('html-attr');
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
var [lang, tabindex, align, style] = Parser.parse(`<p
xml:lang=zh
tabindex="1"
align=center
style="cursor:url('cursor.png')>`)
		.querySelectorAll('html-attr'),
	attr;
assert.equal(lang, 'xml:lang=zh');
assert.equal(tabindex, 'tabindex="1"');
assert.equal(align, 'align=center');
assert.equal(style, `style="cursor:url('cursor.png')`);
assert.deepStrictEqual(lang.lint(), [
	{
		rule: 'illegal-attr',
		severity: 'error',
		message: 'invalid attribute name',
		startLine: 1,
		startCol: 0,
		startIndex: 3,
		endLine: 1,
		endCol: 8,
		endIndex: 11,
		suggestions: [
			{
				desc: 'remove',
				range: [3, 14],
				text: '',
			},
		],
	},
]);
assert.deepStrictEqual(tabindex.lint(), [
	{
		rule: 'illegal-attr',
		severity: 'error',
		message: 'nonzero tabindex',
		startLine: 2,
		startCol: 10,
		startIndex: 25,
		endLine: 2,
		endCol: 11,
		endIndex: 26,
		suggestions: [
			{
				desc: 'remove',
				range: [15, 27],
				text: '',
			},
			{
				desc: '0 tabindex',
				range: [25, 26],
				text: '0',
			},
		],
	},
]);
assert.deepStrictEqual(align.lint(), [
	{
		rule: 'obsolete-attr',
		severity: 'warning',
		message: 'obsolete attribute',
		startLine: 3,
		startCol: 0,
		startIndex: 28,
		endLine: 3,
		endCol: 5,
		endIndex: 33,
	},
]);
assert.deepStrictEqual(style.lint(), [
	{
		rule: 'unclosed-quote',
		severity: 'warning',
		message: 'unclosed quotes',
		startLine: 4,
		startCol: 6,
		startIndex: 47,
		endLine: 4,
		endCol: 31,
		endIndex: 72,
		suggestions: [
			{
				range: [72, 72],
				text: '"',
				desc: 'close',
			},
		],
	},
	{
		rule: 'insecure-style',
		severity: 'error',
		message: 'insecure style',
		startLine: 4,
		startCol: 7,
		startIndex: 48,
		endLine: 4,
		endCol: 31,
		endIndex: 72,
	},
]);

attr = Parser.parse('<p dir=unknown>').querySelector('html-attr');
assert.equal(attr, 'dir=unknown');
assert.deepStrictEqual(attr.lint(), [
	{
		rule: 'illegal-attr',
		severity: 'error',
		message: 'invalid attribute value',
		startLine: 0,
		startCol: 7,
		startIndex: 7,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
	},
]);
```

```js
// lint (Node.js)
var attr = Parser.parse('<br style="foo">').querySelector('html-attr');
assert.equal(attr, 'style="foo"');
assert.deepStrictEqual(attr.lint(), [
	{
		rule: 'invalid-css',
		code: 'css-semicolonexpected',
		severity: 'error',
		message: 'semi-colon expected',
		startLine: 0,
		startCol: 14,
		startIndex: 14,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
	},
	{
		rule: 'invalid-css',
		code: 'css-colonexpected',
		severity: 'error',
		message: 'colon expected',
		startLine: 0,
		startCol: 14,
		startIndex: 14,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
	},
]);
attr = Parser.parse('<br style="-moz-border-radius: 0">')
	.querySelector('html-attr');
assert.equal(attr, 'style="-moz-border-radius: 0"');
assert.deepStrictEqual(attr.lint(), [
	{
		rule: 'invalid-css',
		code: 'vendorPrefix',
		severity: 'warning',
		message:
		"Also define the standard property 'border-radius' for compatibility",
		startLine: 0,
		startCol: 11,
		startIndex: 11,
		endLine: 0,
		endCol: 29,
		endIndex: 29,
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

## json

<details>
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

```js
// json (print)
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
assert.deepStrictEqual(attr.json(), {
	range: [3, 7],
	type: 'html-attr',
	name: 'id',
	tag: 'p',
	childNodes: [
		{
			range: [3, 5],
			type: 'attr-key',
			childNodes: [
				{
					range: [3, 5],
					data: 'id',
				},
			],
		},
		{
			range: [6, 7],
			type: 'attr-value',
			childNodes: [
				{
					range: [6, 7],
					data: 'a',
				},
			],
		},
	],
});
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
// escape (main)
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
// close (main)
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
// setValue (main)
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
// rename (main)
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.equal(attr, 'id=a');
attr.rename('class');
assert.equal(attr, 'class=a');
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
var root = Parser.parse(
		`<p foo style="cursor:url(a.cur)" tabindex=1 id=" a  b " title='c\n"'>`,
	),
	[foo, style, tabindex, id, title] = root.querySelectorAll('html-attr');
assert.strictEqual(foo.toHtml(), '');
assert.strictEqual(style.toHtml(), '');
assert.strictEqual(tabindex.toHtml(), '');
assert.strictEqual(id.toHtml(), 'id="a_b"');
assert.strictEqual(title.toHtml(), 'title="c &quot;"');
```

</details>

## css

<details>
	<summary>展开</summary>

*加入的版本：1.17.1*

**param**: `string` 属性名  
**param**: `string | undefined` 属性值（可选）  
**returns**: `string | undefined`  
获取某一样式属性的值。

```js
// css (main)
var root = Parser.parse('<p style=margin:0;padding:0>'),
	style = root.querySelector('html-attr');
assert.equal(style, 'style=margin:0;padding:0');
assert.strictEqual(style.css('margin'), '0');
style.css('margin', '0 0');
assert.equal(style, 'style="margin:0 0;padding:0"');
style.css('margin', '');
assert.equal(style, 'style="padding:0"');
style.css('left', '0');
assert.equal(style, 'style="padding:0; left: 0"');
```

</details>
