- [Introduction](#introduction)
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

- [简体中文](./HtmlToken)

# Introduction

HTML tags, not matched. This class also includes the methods of the [AttributesToken](./AttributesToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## name

<details>
    <summary>✅ Expand</summary>

**type**: `string`  
The name of the tag in lowercase, read-only.

```js
// name
var {firstChild} = Parser.parse('<b>');
assert.equal(firstChild, '<b>');
assert.strictEqual(firstChild.name, 'b');
```

</details>

## closing

<details>
    <summary>✅ Expand</summary>

**type**: `boolean`  
Whether the tag is a closing tag.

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
    <summary>Expand</summary>

**type**: `boolean`  
Whether the tag is self-closing.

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
	<summary>✅ Expand</summary>

**returns**: `LintError[]`  
Report potential grammar errors.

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
	<summary>✅ Expand</summary>

**returns**: `this`  
Find the matching tag.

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
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode
var {firstChild} = Parser.parse('<p>');
assert.equal(firstChild, '<p>');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## replaceTag

<details>
	<summary>Expand</summary>

**param**: `string` new tag name  
Change the tag name.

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
	<summary>Expand</summary>

Fix invalid self-closing tags.

```js
// fix
var {lastChild} = Parser.parse('<b><b/>');
assert.equal(lastChild, '<b/>');
lastChild.fix();
assert.equal(lastChild, '</b>');
```

</details>
