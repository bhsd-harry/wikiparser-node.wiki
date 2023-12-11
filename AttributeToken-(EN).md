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

**returns**: `LintError[]`  
Report potential grammar errors.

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
