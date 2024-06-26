<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
	- [images](#images)
	- [links](#links)
	- [embeds](#embeds)
- [Methods](#methods)
	- [safeReplaceWith](#safereplacewith)
	- [createComment](#createcomment)
	- [createElement](#createelement)
	- [createTextNode](#createtextnode)
	- [createRange](#createrange)
	- [caretPositionFromIndex](#caretpositionfromindex)
	- [caretPositionFromPoint](#caretpositionfrompoint)
	- [elementFromIndex](#elementfromindex)
	- [elementFromPoint](#elementfrompoint)
	- [elementsFromIndex](#elementsfromindex)
	- [elementsFromPoint](#elementsfrompoint)
	- [isInterwiki](#isinterwiki)
	- [cloneNode](#clonenode)
	- [sections](#sections)
	- [section](#section)
	- [findEnclosingHtml](#findenclosinghtml)
	- [getCategories](#getcategories)
	- [redoQuotes](#redoquotes)
	- [expand](#expand)
	- [solveConst](#solveconst)
	- [flatten](#flatten)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./Token)

# Introduction

This is the parent class of all specific [nodes](./Tokens-%28EN%29) corresponding to different wiki syntax. The parent class of the Token class, [AstElement](./AstElement-%28EN%29), is modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class. This page only describes the unique properties and methods of the Token class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
[The type of the node](./Tokens-%28EN%29).

```js
// type
assert.strictEqual(Parser.parse('').type, 'root');
```

</details>

## images

<details>
	<summary>Expand</summary>

**type**: `Token[]`  
All [image nodes](./FileToken-%28EN%29), read-only.

```js
// images (main)
var root = Parser.parse('[[file:a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[file:a]]');
assert.deepStrictEqual(root.images, [firstChild]);
```

</details>

## links

<details>
	<summary>Expand</summary>

**type**: `Token[]`  
All [internal links](./LinkToken-%28EN%29), [external links](./ExtLinkToken-%28EN%29), [free external links](./MagicLinkToken-%28EN%29) and [image links](./ImageParameterToken-%28EN%29), read-only.

```js
// links (main)
var root = Parser.parse('[[a]][//b]http://c[[file:d|link=e]]'),
	{childNodes: [link, extLink, magicLink, {lastChild}]} = root;
assert.equal(link, '[[a]]');
assert.equal(extLink, '[//b]');
assert.equal(magicLink, 'http://c');
assert.equal(lastChild, 'link=e');
assert.deepStrictEqual(root.links, [
	link,
	extLink,
	magicLink,
	lastChild,
]);
```

</details>

## embeds

<details>
	<summary>Expand</summary>

**type**: `Token[]`  
All embedded [templates and modules](./TranscludeToken-%28EN%29), read-only.

```js
// embeds (main)
var root = Parser.parse('{{a}}{{#invoke:b|c}}'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '{{a}}');
assert.equal(lastChild, '{{#invoke:b|c}}');
assert.deepStrictEqual(root.embeds, [firstChild, lastChild]);
```

</details>

# Methods

## safeReplaceWith

<details>
	<summary>Expand</summary>

**param**: `this` New node  
Some nodes with special syntax can only be replaced by nodes of the same type. Note that the use of this method generally requires the use of the [`AstElement.prototype.destroy`](./AstElement-%28EN%29#destroy) method.

```js
// safeReplaceWith (main)
var {firstChild, lastChild: {lastChild}} = Parser.parse('<p><p lang="zh">'),
	attrs = lastChild.cloneNode();
assert.equal(firstChild, '<p>');
assert.equal(lastChild, ' lang="zh"');
assert.equal(attrs, ' lang="zh"');
try {
	firstChild.lastChild.replaceWith(attrs);
} catch (e) {
	assert(e instanceof Error);
	assert.equal(e.message, 'HtmlToken cannot insert child nodes!');
}
firstChild.lastChild.safeReplaceWith(attrs);
```

</details>

## createComment

<details>
	<summary>Expand</summary>

**param**: `string` Text content of the comment  
**returns**: [`CommentToken`](./CommentToken-%28EN%29)  
Create an HTML comment.

```js
// createComment (main)
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert.deepStrictEqual(firstChild.createComment('a'), firstChild);
```

</details>

## createElement

<details>
	<summary>Expand</summary>

**param**: `string` Tag name  
**param**: `{closing?: boolean, selfClosing?: boolean}` Options  
**returns**: `Token`  
Create an [HTML tag](./HtmlToken-%28EN%29) or [extension tag](./ExtToken-%28EN%29).

```js
// createElement (main)
var root = Parser.parse('</p><ref/>'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '</p>');
assert.equal(lastChild, '<ref/>');
assert.deepStrictEqual(
	root.createElement('p', {closing: true}),
	firstChild,
);
assert.deepStrictEqual(
	root.createElement('ref', {selfClosing: true}),
	lastChild,
);
```

</details>

## createTextNode

<details>
	<summary>Expand</summary>

**param**: `string`  
**returns**: [`AstText`](./AstText-%28EN%29)  
Create a text node.

```js
// createTextNode (main)
var root = Parser.parse('text');
assert.deepStrictEqual(root.createTextNode('text'), root.firstChild);
```

</details>

## createRange

<details>
	<summary>Expand</summary>

**returns**: [`AstRange`](./AstRange-%28EN%29)  
Create an `AstRange` object.

```js
// createRange (main)
var root = Parser.parse('text'),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.strictEqual(range.toString(), 'ex');
```

</details>

## caretPositionFromIndex

<details>
	<summary>Expand</summary>

**param**: `number` Character position  
**returns**: `{offsetNode: AstNode, offset: number}`  
Find the given position.

```js
// caretPositionFromIndex (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.caretPositionFromIndex(1), {
	offsetNode: firstChild,
	offset: 1,
});
```

</details>

## caretPositionFromPoint

<details>
	<summary>Expand</summary>

**param**: `number` Character column  
**param**: `number` Character row  
**returns**: `{offsetNode: AstNode, offset: number}`  
Find the given position.

```js
// caretPositionFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.caretPositionFromPoint(1, 0), {
	offsetNode: firstChild,
	offset: 1,
});
```

</details>

## elementFromIndex

<details>
	<summary>Expand</summary>

**param**: `number` Character position  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Find the outermost node at the given position.

```js
// elementFromIndex (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromIndex(1), firstChild);
```

</details>

## elementFromPoint

<details>
	<summary>Expand</summary>

**param**: `number` Character column  
**param**: `number` Character row  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Find the outermost node at the given position.

```js
// elementFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromPoint(1, 0), firstChild);
```

</details>

## elementsFromIndex

<details>
	<summary>Expand</summary>

**param**: `number` Character position  
**returns**: [`AstNode[]`](./AstNode-%28EN%29)  
Find all nodes at the given position.

```js
// elementsFromIndex (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.elementsFromIndex(1), [root, firstChild]);
```

</details>

## elementsFromPoint

<details>
	<summary>Expand</summary>

**param**: `number` Character column  
**param**: `number` Character row  
**returns**: [`AstNode[]`](./AstNode-%28EN%29)  
Find all nodes at the given position.

```js
// elementsFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.elementsFromPoint(1, 0), [root, firstChild]);
```

</details>

## isInterwiki

<details>
	<summary>Expand</summary>

**param**: `string` Title  
**returns**: `RegExpExecArray | null`  
Similar to [`Parser.isInterwiki`](./Parser-%28EN%29#isinterwiki), but using the same parsing configurations as the current node.
</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node. Different types of nodes use different algorithms.
</details>

## sections

<details>
	<summary>Expand</summary>

**returns**: [`AstRange[]`](./AstRange-%28EN%29)  
Get all sections (including the prelude), each of which is an array. Only available for root nodes.

```js
// sections (main)
var root = Parser.parse('a\n==b==\nc'),
	[s1, s2] = root.sections(),
	{childNodes: [a, b, c]} = root;
assert.equal(a, 'a\n');
assert.equal(b, '==b==');
assert.equal(c, '\nc');
assert.deepStrictEqual(s1.startContainer, root);
assert.deepStrictEqual(s1.endContainer, root);
assert.equal(s1.startOffset, 0);
assert.equal(s1.endOffset, 1);
assert.deepStrictEqual(s2.startContainer, root);
assert.deepStrictEqual(s2.endContainer, root);
assert.equal(s2.startOffset, 1);
assert.equal(s2.endOffset, 3);
```

</details>

## section

<details>
	<summary>Expand</summary>

**param**: `number` Number of the section  
**returns**: [`AstRange`](./AstRange-%28EN%29)  
Get the specified section. Only available for root nodes.

```js
// section (main)
var root = Parser.parse('a\n==b==\nc'),
	section = root.section(1),
	{childNodes: [, b, c]} = root;
assert.equal(b, '==b==');
assert.equal(c, '\nc');
assert.deepStrictEqual(section.startContainer, root);
assert.deepStrictEqual(section.endContainer, root);
assert.equal(section.startOffset, 1);
assert.equal(section.endOffset, 3);
```

</details>

## findEnclosingHtml

<details>
	<summary>Expand</summary>

**param**: `string` Tag name (optional)  
**returns**: `[HtmlToken, HtmlToken]`  
Get the specified outer HTML tag. Note that [text nodes](./AstText-%28EN%29) cannot use this method.

```js
// findEnclosingHtml (main)
var {childNodes: [start, link, end]} = Parser.parse('<p>[[a]]</p>'),
	range = link.createRange();
assert.equal(start, '<p>');
assert.equal(link, '[[a]]');
assert.equal(end, '</p>');
range.setStartBefore(start);
range.setEndAfter(end);
assert.deepStrictEqual(link.findEnclosingHtml(), range);
```

</details>

## getCategories

<details>
	<summary>Expand</summary>

**returns**: `[string, string | undefined][]`  
Get all categories and their sort keys.

```js
// getCategories (main)
assert.deepStrictEqual(
	Parser.parse('[[category:a]][[category:b|c]]').getCategories(),
	[
		['Category:A', undefined],
		['Category:B', 'c'],
	],
);
```

</details>

## redoQuotes

<details>
	<summary>Expand</summary>

Re-parse single quotes.

```js
// redoQuotes (main)
var root = Parser.parse("''[[a]]'''");
assert.deepStrictEqual(root.childNodes.map(String), [
	"''",
	'[[a]]',
	"'",
	"''",
]);
root.append("b''");
root.redoQuotes();
assert.deepStrictEqual(root.childNodes.map(String), [
	"''",
	'[[a]]',
	"'''",
	'b',
	"''",
]);
```

</details>

## expand

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**returns**: `Token`  
Expand templates and some magic words.

```js
// expand (main)
var root, copy;
Parser.templates.set(
	'Template:Link_start',
	`[[{{{1|<noinclude>Template:Link start]]</noinclude>}}}<noinclude>
{{doc}}</noinclude>`,
);
root = Parser.parse('{{link start|a}}b|c]]');
copy = root.expand();
assert.deepStrictEqual(copy.childNodes.map(({type}) => type), ['link']);
assert.equal(copy, '[[ab|c]]');
```

</details>

## solveConst

<details>
	<summary>Expand</summary>

**returns**: `Token`  
Parse template parameters and some magic words.

```js
// solveConst (main)
var root = Parser.parse(
		`{{{null}}}{{{|[[a]]}}}{{#if:||[//b]}}{{#switch:|#default={{c}}}}{{#switch:d|d|e=}}`,
	),
	copy = root.solveConst();
assert.deepStrictEqual(
	copy.childNodes.map(({type}) => type),
	['text', 'link', 'ext-link', 'template'],
);
assert.deepStrictEqual(
	copy.childNodes.map(String),
	['{{{null}}}', '[[a]]', '[//b]', '{{c}}'],
);
```

</details>

## flatten

<details>
	<summary>Expand</summary>

Merge the plain child nodes of the current plain node.

```js
// flatten (main)
var root = Parser.parse(''),
	plain = Parser.parse('a'),
	{firstChild} = plain;
root.append(plain);
root.flatten();
assert.strictEqual(root.lastChild, firstChild);
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**param**: `boolean` Whether to disable line breaks  
**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var root;
Parser.templates.set('Template:Dt', ';');
root = Parser.parse('#{{dt}}*{{dt}}a:b:c');
assert.strictEqual(
	root.toHtml(),
	`<ol><li><dl><dt><ul><li><dl><dt>a</dt></dl><dl><dd>b</dd></dl></li></ul></dt></dl><dl><dd>c</dd></dl></li></ol>`,
);
```

</details>
