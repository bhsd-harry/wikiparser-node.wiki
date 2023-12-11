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

**returns**: `LintError[]`  
报告潜在语法错误。

```js
// lint
var [lang, tabindex, style] = Parser.parse('<p xml:lang=zh tabindex=1 style="filter:blur(5px)>')
    .querySelectorAll('html-attr');
assert.equal(lang, 'xml:lang=zh');
assert.equal(tabindex, 'tabindex=1');
assert.equal(style, 'style="filter:blur(5px)');
assert.deepStrictEqual(lang.lint(), [
    {
        severity: 'error',
        message: 'illegal attribute name',
        startLine: 0,
        startCol: 3,
        startIndex: 3,
        endLine: 0,
        endCol: 11,
        endIndex: 11,
        excerpt: 'xml:lang',
    },
]);
assert.deepStrictEqual(tabindex.lint(), [
    {
        severity: 'error',
        message: 'nonzero tabindex',
        startLine: 0,
        startCol: 24,
        startIndex: 24,
        endLine: 0,
        endCol: 25,
        endIndex: 25,
        excerpt: '1',
    },
]);
assert.deepStrictEqual(style.lint(), [
    {
        severity: 'warning',
        message: 'unclosed quotes',
        startLine: 0,
        startCol: 32,
        startIndex: 32,
        endLine: 0,
        endCol: 49,
        endIndex: 49,
        excerpt: '"filter:blur(5px)>',
    },
    {
        severity: 'error',
        message: 'insecure style',
        startLine: 0,
        startCol: 33,
        startIndex: 33,
        endLine: 0,
        endCol: 49,
        endIndex: 49,
        excerpt: 'filter:blur(5px)',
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
