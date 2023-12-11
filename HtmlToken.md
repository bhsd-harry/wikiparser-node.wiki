- [简介](#简介)
- [Properties](#properties)
	- [name](#name)
	- [closing](#closing)
	- [selfClosing](#selfclosing)
- [Methods](#methods)
	- [lint](#lint)
	- [findMatchingTag](#findmatchingtag)
	- [cloneNode](#clonenode)
	- [replaceTag](#replacetag)
	- [fix](#fix)

# Other Languages

- [English](./HtmlToken-%28EN%29)

# 简介

HTML标签，未进行匹配。这个类同时混合了 [AttributesToken](./AttributesToken) 类的方法。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## name

<details>
    <summary>✅ 展开</summary>

**type**: `string`  
小写的标签名。

```js
// name
var {firstChild} = Parser.parse('<b>');
assert.equal(firstChild, '<b>');
assert.strictEqual(firstChild.name, 'b');
```

</details>

## closing

<details>
    <summary>✅ 展开</summary>

**type**: `boolean`  
是否是闭合标签。

```js
// closing
var {firstChild} = Parser.parse('<b>');
assert.equal(firstChild, '<b>');
assert(!firstChild.closing);
firstChild.closing = true;
assert.equal(firstChild, '</b>');
```

</details>

## selfClosing

<details>
    <summary>展开</summary>

**type**: `boolean`  
是否自封闭。

```js
// selfClosing
var {firstChild} = Parser.parse('<br/>');
assert.equal(firstChild, '<br/>');
assert(firstChild.selfClosing);
firstChild.selfClosing = false;
assert.equal(firstChild, '<br>');
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: `LintError[]`  
报告潜在语法错误。

```js
// lint
var {childNodes: [h1, br, i, b]} = Parser.parse(`<h1/></br/><i></b>`);
assert.equal(h1, '<h1/>');
assert.equal(br, '</br/>');
assert.equal(i, '<i>');
assert.equal(b, '</b>');
assert.deepStrictEqual(h1.lint(), [
    {
        severity: 'error',
        message: '<h1>',
        startLine: 0,
        startCol: 0,
        startIndex: 0,
        endLine: 0,
        endCol: 5,
        endIndex: 5,
        excerpt: '<h1/></br/><i></b>',
    },
    {
        severity: 'error',
        message: 'invalid self-closing tag',
        startLine: 0,
        startCol: 0,
        startIndex: 0,
        endLine: 0,
        endCol: 5,
        endIndex: 5,
        excerpt: '<h1/>',
    },
]);
assert.deepStrictEqual(br.lint(), [
    {
        severity: 'error',
        message: 'tag that is both closing and self-closing',
        startLine: 0,
        startCol: 5,
        startIndex: 5,
        endLine: 0,
        endCol: 11,
        endIndex: 11,
        excerpt: '</br/>',
    },
]);
assert.deepStrictEqual(i.lint(), [
    {
        severity: 'warning',
        message: 'unclosed tag',
        startLine: 0,
        startCol: 11,
        startIndex: 11,
        endLine: 0,
        endCol: 14,
        endIndex: 14,
        excerpt: '<i></b>',
    },
]);
assert.deepStrictEqual(b.lint(), [
    {
        severity: 'error',
        message: 'unmatched closing tag',
        startLine: 0,
        startCol: 14,
        startIndex: 14,
        endLine: 0,
        endCol: 18,
        endIndex: 18,
        excerpt: '<h1/></br/><i></b>',
    },
]);
```

</details>

## findMatchingTag

<details>
	<summary>✅ 展开</summary>

**returns**: `this`  
搜索匹配的标签。

```js
// findMatchingTag
var {firstChild, lastChild} = Parser.parse('<p></p>');
assert.equal(firstChild, '<p>');
assert.equal(lastChild, '</p>');
assert.strictEqual(firstChild.findMatchingTag(), lastChild);
assert.strictEqual(lastChild.findMatchingTag(), firstChild);
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode
var {firstChild} = Parser.parse('<p>');
assert.equal(firstChild, '<p>');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## replaceTag

<details>
	<summary>展开</summary>

**param**: `string` 标签名  
更换标签名。

```js
// replaceTag
var {firstChild} = Parser.parse('<b>');
assert.equal(firstChild, '<b>');
firstChild.replaceTag('i');
assert.equal(firstChild, '<i>');
```

</details>

## fix

<details>
	<summary>展开</summary>

修复无效自封闭标签。

```js
// fix
var {lastChild} = Parser.parse('<b><b/>');
assert.equal(lastChild, '<b/>');
lastChild.fix();
assert.equal(lastChild, '</b>');
```

</details>
