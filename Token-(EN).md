<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from AstElement](#inherited-properties-from-astelement)
	- [Inherited properties from AstNode](#inherited-properties-from-astnode)
	- [type ✅](#type)
- [Methods](#methods)
	- [Inherited methods from AstElement](#inherited-methods-from-astelement)
	- [Inherited methods from AstNode](#inherited-methods-from-astnode)
	- [buildLists](#buildlists)
	- [cloneNode](#clonenode)
	- [createComment](#createcomment)
	- [createElement](#createelement)
	- [createRange](#createrange)
	- [createTextNode](#createtextnode)
	- [expand](#expand)
	- [findEnclosingHtml](#findenclosinghtml)
	- [flatten](#flatten)
	- [getCategories](#getcategories)
	- [getPageName ✅](#getpagename)
	- [isInterwiki](#isinterwiki)
	- [lint ✅](#lint)
	- [normalizeTitle ✅](#normalizetitle)
	- [plainText](#plaintext)
	- [safeReplaceWith](#safereplacewith)
	- [section](#section)
	- [sections](#sections)
	- [setPageName ✅](#setpagename)
	- [solveConst](#solveconst)
	- [toHtml](#tohtml)

</details>

# Other Languages

- [简体中文](./Token)

# Introduction

This is the parent class of all specific [nodes](./Tokens-%28EN%29) corresponding to different wiki syntax. The parent class of the Token class, [AstElement](./AstElement-%28EN%29), is modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class. This page only describes the unique properties and methods of the Token class.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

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
- [isConnected](./AstNode-%28EN%29#isconnected)
- [italic](./AstNode-%28EN%29#italic)
- [lastChild ✅](./AstNode-%28EN%29#lastchild)
- [nextElementSibling](./AstNode-%28EN%29#nextelementsibling)
- [nextSibling ✅](./AstNode-%28EN%29#nextsibling)
- [offsetHeight ✅](./AstNode-%28EN%29#offsetheight)
- [offsetLeft](./AstNode-%28EN%29#offsetleft)
- [offsetTop](./AstNode-%28EN%29#offsettop)
- [offsetWidth ✅](./AstNode-%28EN%29#offsetwidth)
- [parentNode ✅](./AstNode-%28EN%29#parentnode)
- [previousElementSibling](./AstNode-%28EN%29#previouselementsibling)
- [previousSibling ✅](./AstNode-%28EN%29#previoussibling)
- [style](./AstNode-%28EN%29#style)

## type

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
[The type of the node](./Tokens-%28EN%29).

```js
// type
var root = Parser.parse("");
assert.strictEqual(root.type, "root");
root.type = "plain";
assert.strictEqual(root.type, "plain");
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
- [getFont](./AstNode-%28EN%29#getfont)
- [getLine](./AstNode-%28EN%29#getline)
- [getLines ✅](./AstNode-%28EN%29#getlines)
- [getNextVisibleSibling](./AstNode-%28EN%29#getnextvisiblesibling)
- [getPreviousVisibleSibling](./AstNode-%28EN%29#getpreviousvisiblesibling)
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

## buildLists

<details>
	<summary>Expand</summary>

*version removed: 2.0.0*

Build all `list-range` tokens.

```js
// buildLists (print)
var root = Parser.parse(";*#;a:b:c");
root.buildLists();
assert.deepStrictEqual(root.json(), {
	range: [0, 9],
	type: "root",
	childNodes: [
		{
			range: [0, 3],
			type: "list",
			childNodes: [
				{
					range: [0, 3],
					data: ";*#",
				},
			],
		},
		{
			range: [3, 7],
			type: "list-range",
			childNodes: [
				{
					range: [3, 4],
					type: "list",
					childNodes: [
						{
							range: [3, 4],
							data: ";",
						},
					],
				},
				{
					range: [4, 5],
					type: "list-range",
					childNodes: [
						{
							range: [4, 5],
							data: "a",
						},
					],
				},
				{
					range: [5, 6],
					type: "dd",
					indent: 1,
					childNodes: [
						{
							range: [5, 6],
							data: ":",
						},
					],
				},
				{
					range: [6, 7],
					type: "list-range",
					childNodes: [
						{
							range: [6, 7],
							data: "b",
						},
					],
				},
			],
		},
		{
			range: [7, 8],
			type: "dd",
			indent: 1,
			childNodes: [
				{
					range: [7, 8],
					data: ":",
				},
			],
		},
		{
			range: [8, 9],
			type: "list-range",
			childNodes: [
				{
					range: [8, 9],
					data: "c",
				},
			],
		},
	],
});
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node. Different types of nodes use different algorithms.

```js
// cloneNode (main)
var root = Parser.parse("<ref>a[[b]]</ref>"),
	token = root.querySelector("ext-inner"),
	cloned;
root.setPageName("A");
cloned = token.cloneNode();
assert.strictEqual(cloned.type, token.type);
assert.strictEqual(cloned.name, token.name);
assert.strictEqual(cloned.getPageName(), token.getPageName());
assert.deepStrictEqual(cloned, token);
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
var root = Parser.parse("");
assert.equal(root.createComment("a-->"), "<!--a--&gt;-->");
assert.equal(root.createComment(), "<!---->");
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
var root = Parser.parse("");
assert.equal(
	root.createElement("includeonly"),
	"<includeonly></includeonly>",
);
assert.equal(
	root.createElement("includeonly", {selfClosing: true}),
	"<includeonly/>",
);
assert.equal(
	root.createElement("REF"),
	"<ref></ref>",
);
assert.equal(
	root.createElement("ref", {selfClosing: true}),
	"<ref/>",
);
assert.equal(
	root.createElement("li"),
	"<li>",
);
assert.equal(
	root.createElement("li", {closing: true}),
	"</li>",
);
assert.equal(
	root.createElement("li", {selfClosing: true}),
	"<li/>",
);
```

</details>

## createRange

<details>
	<summary>Expand</summary>

**returns**: [`AstRange`](./AstRange-%28EN%29)  
Create an `AstRange` object.

```js
// createRange (main)
var root = Parser.parse("text"),
	{firstChild} = root,
	range = root.createRange();
range.setStart(firstChild, 1);
range.setEnd(firstChild, 3);
assert.equal(range, "ex");
```

</details>

## createTextNode

<details>
	<summary>Expand</summary>

**param**: `string` text content  
**returns**: [`AstText`](./AstText-%28EN%29)  
Create a text node.

```js
// createTextNode (main)
var root = Parser.parse(""),
	text = root.createTextNode("a");
assert.strictEqual(text.type, "text");
assert.strictEqual(text.data, "a");
text = root.createTextNode();
assert.strictEqual(text.type, "text");
assert.strictEqual(text.data, "");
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
	"Template:Link_start",
	`[[{{{1|<noinclude>Template:Link start]]</noinclude>}}}<noinclude>
{{doc}}</noinclude>`,
);
root = Parser.parse("{{link start|a}}b|c]]");
copy = root.expand();
assert.deepStrictEqual(copy.childNodes.map(({type}) => type), ["link"]);
assert.equal(copy, "[[ab|c]]");
```

</details>

## findEnclosingHtml

<details>
	<summary>Expand</summary>

**param**: `string` Tag name (optional)  
**returns**: [`AstRange | undefined`](./AstRange-%28EN%29)  
Get the specified outer HTML tag. Note that [text nodes](./AstText-%28EN%29) cannot use this method.

```js
// findEnclosingHtml (main)
var root = Parser.parse("<p><b><li/><br><i>{{{|[[a]]}}}</b></p>"),
	arg = root.querySelector("arg"),
	link = arg.querySelector("link");
assert.equal(arg, "{{{|[[a]]}}}");
assert.equal(link, "[[a]]");
assert.strictEqual(root.findEnclosingHtml(), undefined);
assert.equal(
	arg.findEnclosingHtml(),
	"<b><li/><br><i>{{{|[[a]]}}}</b>",
);
assert.equal(
	arg.findEnclosingHtml("p"),
	"<p><b><li/><br><i>{{{|[[a]]}}}</b></p>",
);
assert.equal(
	link.findEnclosingHtml(),
	"<b><li/><br><i>{{{|[[a]]}}}</b>",
);
assert.equal(
	link.findEnclosingHtml("p"),
	"<p><b><li/><br><i>{{{|[[a]]}}}</b></p>",
);
```

</details>

## flatten

<details>
	<summary>Expand</summary>

Merge the plain child nodes of the current plain node.

```js
// flatten (main)
var root = Parser.parse(""),
	plain = Parser.parse("a"),
	{firstChild} = plain;
root.append(plain);
root.flatten();
assert.strictEqual(root.lastChild, firstChild);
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
	Parser.parse("[[category:a]][[category:b|c]]").getCategories(),
	[
		["Category:A", undefined],
		["Category:B", "c"],
	],
);
```

</details>

## getPageName

<details>
	<summary>✅ Expand</summary>

*version added: 2.4.0*

**returns**: `string | undefined`  
Get the page name associated with this token. It is `undefined` if no page name is set.

```js
// getPageName
var root = Parser.parse("");
assert.strictEqual(root.getPageName(), undefined);
root.setPageName("help:wiki parser#fragment");
assert.strictEqual(root.getPageName(), "Help:Wiki_parser");
```

</details>

## isInterwiki

<details>
	<summary>Expand</summary>

**param**: `string` Title  
**returns**: `RegExpExecArray | null`  
Similar to [`Parser.isInterwiki`](./Parser-%28EN%29#isinterwiki), but using the same parsing configurations as the current node.

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var root = Parser.parse(`<br id=a>
<pre id=a/>
{|id=a
|}`);
assert.deepStrictEqual(root.lint(), [
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate HTML id",
		startLine: 0,
		startCol: 4,
		startIndex: 4,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate HTML id",
		startLine: 1,
		startCol: 5,
		startIndex: 15,
		endLine: 1,
		endCol: 9,
		endIndex: 19,
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate HTML id",
		startLine: 2,
		startCol: 2,
		startIndex: 24,
		endLine: 2,
		endCol: 6,
		endIndex: 28,
	},
]);
root = Parser.parse("[[category:a]][[category:a|b]]");
assert.deepStrictEqual(root.lint(), [
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		suggestions: [
			{
				range: [0, 14],
				text: "",
				desc: "remove",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 14,
		startIndex: 14,
		endLine: 0,
		endCol: 30,
		endIndex: 30,
		suggestions: [
			{
				range: [14, 30],
				text: "",
				desc: "remove",
			},
		],
	},
]);
root = Parser.parse(`<!-- lint-disable no-duplicate -->
[[category:a]][[category:a]]
<!-- lint-enable no-duplicate -->
<a> <!-- lint-disable-line -->
<!-- lint-disable-next-line no-duplicate, tag-like -->
[[category:a]][[category:a]]<a>`);
assert.deepStrictEqual(root.lint(), []);
Parser.lintConfig = {computeEditInfo: false};
root = Parser.parse("[[category:a]][[category:a]]");
assert.deepStrictEqual(root.lint(), [
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
	},
	{
		rule: "no-duplicate",
		severity: "warning",
		message: "duplicate category",
		startLine: 0,
		startCol: 14,
		startIndex: 14,
		endLine: 0,
		endCol: 28,
		endIndex: 28,
	},
]);
Parser.lintConfig = {fix: true};
root = Parser.parse("</br>");
assert.strictEqual(root.lint().output, "<br>");
```

</details>

## normalizeTitle

<details>
	<summary>✅ Expand</summary>

**param**: `string` Title (with or without namespace prefix)  
**param**: `number` Namespace, default to `0`  
**returns**: [`Title`](./Title-%28EN%29)  
Normalize the page title.

```js
// normalizeTitle
var root = Parser.parse(""),
	title;
root.setPageName("Help:A/1");
title = root.normalizeTitle("../2");
assert.strictEqual(title.getTitle(), "Help:A/2");
```

</details>

## plainText

<details>
	<summary>Expand</summary>

*version added: 2.0.0*

**param**: `boolean` Whether to disable line breaks  
**returns**: `string`  
Extract the plain text content of the node. This method only has basic support for whitespace and line breaks, and supports fewer extension tags than [`toHtml`](#tohtml).

```js
// plainText (main)
var root = Parser.parse(`<div id="foo">
[[Bar|baz]]
</div>`);
root.type = "plain";
assert.strictEqual(
	root.plainText(),
	"\nbaz\n",
);
Parser.templates.set("Template:Dt", ";");
root = Parser.parse("a{{dt}}b:c");
assert.strictEqual(
	root.plainText(),
	"a\nb\nc",
);
```

</details>

## safeReplaceWith

<details>
	<summary>Expand</summary>

**param**: `this` New node  
Some nodes with special syntax can only be replaced by nodes of the same type. Note that the use of this method generally requires the use of the [`AstNode#destroy`](./AstNode-%28EN%29#destroy) method.

```js
// safeReplaceWith (main)
var {firstChild, lastChild: {lastChild}} = Parser.parse('<p><p lang="zh">'),
	attrs = lastChild.cloneNode(),
	error;
assert.equal(firstChild, "<p>");
assert.equal(lastChild, ' lang="zh"');
assert.equal(attrs, ' lang="zh"');
try {
	firstChild.lastChild.replaceWith(attrs);
} catch (e) {
	error = e;
}
assert.ok(error instanceof Error);
assert.equal(error.message, "HtmlToken cannot insert child nodes!");
firstChild.lastChild.safeReplaceWith(attrs);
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
var root = Parser.parse("a\n==1==\nb\n===2===\nc\n==3==\nd");
assert.equal(root.section(0), "a\n");
assert.equal(root.section(1), "==1==\nb\n===2===\nc\n");
assert.equal(root.section(2), "===2===\nc\n");
assert.equal(root.section(3), "==3==\nd");

root = Parser.parse("a");
assert.equal(root.section(0), "a");
```

</details>

## sections

<details>
	<summary>Expand</summary>

**returns**: [`AstRange[]`](./AstRange-%28EN%29)  
Get all sections (including the prelude), each of which is an array. Only available for root nodes.

```js
// sections (main)
var root = Parser.parse("a\n==1==\nb\n===2===\nc\n==3==\nd"),
	[s0, s1, s2, s3] = root.sections();
assert.equal(s0, "a\n");
assert.equal(s1, "==1==\nb\n===2===\nc\n");
assert.equal(s2, "===2===\nc\n");
assert.equal(s3, "==3==\nd");

root = Parser.parse("a");
[s0] = root.sections();
assert.equal(s0, "a");
```

</details>

## setPageName

<details>
	<summary>✅ Expand</summary>

*version added: 2.4.0*

**param**: `string | undefined`  
Set the page name associated with this token.

```js
// setPageName
var root = Parser.parse("");
root.setPageName("help:wiki parser#fragment");
assert.strictEqual(root.getPageName(), "Help:Wiki_parser");
root.setPageName("|");
assert.strictEqual(root.getPageName(), undefined);
root.setPageName("");
assert.strictEqual(root.getPageName(), "");
root.setPageName();
assert.strictEqual(root.getPageName(), undefined);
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
	["text", "link", "ext-link", "template"],
);
assert.deepStrictEqual(
	copy.childNodes.map(String),
	["{{{null}}}", "[[a]]", "[//b]", "{{c}}"],
);
```

</details>

## toHtml

<details>
	<summary>Expand</summary>

*version added: 1.10.0*

**param**: `{redirect?: boolean, toc?: boolean, cats?: boolean, indicators?: boolean}` Options to include/exclude certain elements  
**returns**: `string`  
Convert to HTML.

```js
// toHtml (main)
var root = Parser.parse(`a

<!-- -->

b

[[category:1]]

c`);
assert.strictEqual(
	root.toHtml(),
	"<p>a\n</p><p><br>\nb\n</p><p>c\n</p>\n"
	+ `<div id="catlinks" class="catlinks"><div>`
	+ `<a href="/wiki/Special%3ACategories" title="Special:Categories">Categories</a>: `
	+ `<ul><li><a href="/wiki/Category%3A1" title="Category:1">1</a></li></ul>`
	+ "</div></div>",
);
assert.strictEqual(
	root.toHtml({cats: false}),
	"<p>a\n</p><p><br>\nb\n</p><p>c\n</p>",
);
Parser.templates.set("Template:Dt", ";");
root = Parser.parse("a\n\nb{{dt}}{{dt}}c:d");
assert.strictEqual(
	root.toHtml(),
	"<p>a\n</p><p>b\n</p>\n<dl><dt></dt>\n<dt>c</dt>\n<dd>d</dd></dl>",
);
```

</details>
