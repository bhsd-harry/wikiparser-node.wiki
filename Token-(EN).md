<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from AstElement](#inherited-properties-from-astelement)
	- [Inherited properties from AstNode](#inherited-properties-from-astnode)
	- [pageName ✅](#pagename)
	- [type ✅](#type)
- [Methods](#methods)
	- [Inherited methods from AstElement](#inherited-methods-from-astelement)
	- [Inherited methods from AstNode](#inherited-methods-from-astnode)
	- [safeReplaceWith](#safereplacewith)
	- [createComment](#createcomment)
	- [createElement](#createelement)
	- [createTextNode](#createtextnode)
	- [createRange](#createrange)
	- [isInterwiki](#isinterwiki)
	- [cloneNode](#clonenode)
	- [sections](#sections)
	- [section](#section)
	- [findEnclosingHtml](#findenclosinghtml)
	- [getCategories](#getcategories)
	- [expand](#expand)
	- [solveConst](#solveconst)
	- [flatten](#flatten)
	- [toHtml](#tohtml)
	- [buildLists](#buildlists)

</details>

# Other Languages

- [简体中文](./Token)

# Introduction

This is the parent class of all specific [nodes](./Tokens-%28EN%29) corresponding to different wiki syntax. The parent class of the Token class, [AstElement](./AstElement-%28EN%29), is modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class. This page only describes the unique properties and methods of the Token class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## Inherited properties from [AstElement](./AstElement-%28EN%29)

- [childElementCount](./AstElement-%28EN%29#childelementcount)
- [children](./AstElement-%28EN%29#children)
- [clientHeight](./AstElement-%28EN%29#clientheight)
- [clientWidth](./AstElement-%28EN%29#clientwidth)
- [embeds](./AstElement-%28EN%29#embeds)
- [firstElementChild](./AstElement-%28EN%29#firstelementchild)
- [hidden](./AstElement-%28EN%29#hidden)
- [images](./AstElement-%28EN%29#images)
- [lastElementChild](./AstElement-%28EN%29#lastelementchild)
- [length ✅](./AstElement-%28EN%29#length)
- [links](./AstElement-%28EN%29#links)
- [outerText](./AstElement-%28EN%29#outertext)
- [parentElement](./AstElement-%28EN%29#parentelement)

## Inherited properties from [AstNode](./AstNode-%28EN%29)

- [bold](./AstNode-%28EN%29#bold)
- [childNodes ✅](./AstNode-%28EN%29#childnodes)
- [eof](./AstNode-%28EN%29#eof)
- [firstChild ✅](./AstNode-%28EN%29#firstchild)
- [font](./AstNode-%28EN%29#font)
- [isConnected](./AstNode-%28EN%29#isconnected)
- [italic](./AstNode-%28EN%29#italic)
- [lastChild ✅](./AstNode-%28EN%29#lastchild)
- [nextElementSibling](./AstNode-%28EN%29#nextelementsibling)
- [nextSibling ✅](./AstNode-%28EN%29#nextsibling)
- [nextVisibleSibling](./AstNode-%28EN%29#nextvisiblesibling)
- [offsetHeight ✅](./AstNode-%28EN%29#offsetheight)
- [offsetLeft](./AstNode-%28EN%29#offsetleft)
- [offsetTop](./AstNode-%28EN%29#offsettop)
- [offsetWidth ✅](./AstNode-%28EN%29#offsetwidth)
- [parentNode ✅](./AstNode-%28EN%29#parentnode)
- [previousElementSibling](./AstNode-%28EN%29#previouselementsibling)
- [previousSibling ✅](./AstNode-%28EN%29#previoussibling)
- [previousVisibleSibling](./AstNode-%28EN%29#previousvisiblesibling)
- [style](./AstNode-%28EN%29#style)

## pageName

<details>
	<summary>✅ Expand</summary>

*version added: 1.29.0*

**type**: `string | undefined`  
The page name associated with this token. It is `undefined` if no page name is set.

```js
// pageName
var root = Parser.parse('');
assert.strictEqual(root.pageName, undefined);
root.pageName = 'wikiParser#';
assert.strictEqual(root.pageName, 'WikiParser');
root.pageName = '|';
assert.strictEqual(root.pageName, undefined);
```

</details>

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

# Methods

## Inherited methods from [AstElement](./AstElement-%28EN%29)

- [append ✅](./AstElement-%28EN%29#append)
- [caretPositionFromIndex ✅](./AstElement-%28EN%29#caretpositionfromindex)
- [caretPositionFromPoint](./AstElement-%28EN%29#caretpositionfrompoint)
- [closest ✅](./AstElement-%28EN%29#closest)
- [elementFromIndex ✅](./AstElement-%28EN%29#elementfromindex)
- [elementFromPoint ✅](./AstElement-%28EN%29#elementfrompoint)
- [elementsFromIndex](./AstElement-%28EN%29#elementsfromindex)
- [elementsFromPoint](./AstElement-%28EN%29#elementsfrompoint)
- [getElementById](./AstElement-%28EN%29#getelementbyid)
- [getElementByTypes](./AstElement-%28EN%29#getelementbytypes)
- [getElementsByClassName](./AstElement-%28EN%29#getelementsbyclassname)
- [getElementsByTagName](./AstElement-%28EN%29#getelementsbytagname)
- [insertAt ✅](./AstElement-%28EN%29#insertat)
- [insertBefore](./AstElement-%28EN%29#insertbefore)
- [json 🌐](./AstElement-%28EN%29#json)
- [lint ✅](./AstElement-%28EN%29#lint)
- [matches](./AstElement-%28EN%29#matches)
- [normalize](./AstElement-%28EN%29#normalize)
- [prepend](./AstElement-%28EN%29#prepend)
- [print 🌐](./AstElement-%28EN%29#print)
- [querySelector ✅](./AstElement-%28EN%29#queryselector)
- [querySelectorAll ✅](./AstElement-%28EN%29#queryselectorall)
- [removeAt ✅](./AstElement-%28EN%29#removeat)
- [removeChild](./AstElement-%28EN%29#removechild)
- [replaceChildren](./AstElement-%28EN%29#replacechildren)
- [setText ✅](./AstElement-%28EN%29#settext)
- [text ✅](./AstElement-%28EN%29#text)

## Inherited methods from [AstNode](./AstNode-%28EN%29)

- [addEventListener](./AstNode-%28EN%29#addeventlistener)
- [after](./AstNode-%28EN%29#after)
- [before](./AstNode-%28EN%29#before)
- [compareDocumentPosition](./AstNode-%28EN%29#comparedocumentposition)
- [contains](./AstNode-%28EN%29#contains)
- [destroy](./AstNode-%28EN%29#destroy)
- [dispatchEvent](./AstNode-%28EN%29#dispatchevent)
- [getAbsoluteIndex ✅](./AstNode-%28EN%29#getabsoluteindex)
- [getAncestors](./AstNode-%28EN%29#getancestors)
- [getLine](./AstNode-%28EN%29#getline)
- [getLines ✅](./AstNode-%28EN%29#getlines)
- [getRelativeIndex ✅](./AstNode-%28EN%29#getrelativeindex)
- [getRootNode ✅](./AstNode-%28EN%29#getrootnode)
- [indexFromPos ✅](./AstNode-%28EN%29#indexfrompos)
- [is ✅](./AstNode-%28EN%29#is)
- [isEqualNode](./AstNode-%28EN%29#isequalnode)
- [listEventListeners](./AstNode-%28EN%29#listeventlisteners)
- [posFromIndex ✅](./AstNode-%28EN%29#posfromindex)
- [remove](./AstNode-%28EN%29#remove)
- [removeAllEventListeners](./AstNode-%28EN%29#removealleventlisteners)
- [removeEventListener](./AstNode-%28EN%29#removeeventlistener)
- [replaceWith](./AstNode-%28EN%29#replacewith)

## safeReplaceWith

<details>
	<summary>Expand</summary>

**param**: `this` New node  
Some nodes with special syntax can only be replaced by nodes of the same type. Note that the use of this method generally requires the use of the [`AstNode.prototype.destroy`](./AstNode-%28EN%29#destroy) method.

```js
// safeReplaceWith (main)
var {firstChild, lastChild: {lastChild}} = Parser.parse('<p><p lang="zh">'),
	attrs = lastChild.cloneNode(),
	error;
assert.equal(firstChild, '<p>');
assert.equal(lastChild, ' lang="zh"');
assert.equal(attrs, ' lang="zh"');
try {
	firstChild.lastChild.replaceWith(attrs);
} catch (e) {
	error = e;
}
assert.ok(error instanceof Error);
assert.equal(error.message, 'HtmlToken cannot insert child nodes!');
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
assert.equal(range, 'ex');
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
root = Parser.parse('{{dt}}{{dt}}a:b');
assert.strictEqual(
	root.toHtml(),
	'<dl><dt></dt>\n<dt>a</dt>\n<dd>b</dd></dl>',
);
```

</details>

## buildLists

<details>
	<summary>Expand</summary>

*version added: 1.17.1*

Build all `list-range` tokens.

```js
// buildLists (main)
var root = Parser.parse(';*#;a:b:c');
root.buildLists();
assert.deepStrictEqual(root.json(), {
	range: [0, 9],
	type: 'root',
	childNodes: [
		{
			range: [0, 3],
			type: 'list',
			childNodes: [
				{
					range: [0, 3],
					data: ';*#',
				},
			],
		},
		{
			range: [3, 7],
			type: 'list-range',
			childNodes: [
				{
					range: [3, 4],
					type: 'list',
					childNodes: [
						{
							range: [3, 4],
							data: ';',
						},
					],
				},
				{
					range: [4, 5],
					type: 'list-range',
					childNodes: [
						{
							range: [4, 5],
							data: 'a',
						},
					],
				},
				{
					range: [5, 6],
					type: 'dd',
					indent: 1,
					childNodes: [
						{
							range: [5, 6],
							data: ':',
						},
					],
				},
				{
					range: [6, 7],
					type: 'list-range',
					childNodes: [
						{
							range: [6, 7],
							data: 'b',
						},
					],
				},
			],
		},
		{
			range: [7, 8],
			type: 'dd',
			indent: 1,
			childNodes: [
				{
					range: [7, 8],
					data: ':',
				},
			],
		},
		{
			range: [8, 9],
			type: 'list-range',
			childNodes: [
				{
					range: [8, 9],
					data: 'c',
				},
			],
		},
	],
});
```

</details>
