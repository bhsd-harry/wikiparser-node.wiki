<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [childElementCount](#childelementcount)
	- [children](#children)
	- [clientHeight](#clientheight)
	- [clientWidth](#clientwidth)
	- [embeds](#embeds)
	- [firstElementChild](#firstelementchild)
	- [hidden](#hidden)
	- [images](#images)
	- [lastElementChild](#lastelementchild)
	- [length ✅](#length)
	- [links](#links)
	- [outerText](#outertext)
	- [parentElement](#parentelement)
- [Methods](#methods)
	- [append ✅](#append)
	- [caretPositionFromIndex ✅](#caretpositionfromindex)
	- [caretPositionFromPoint](#caretpositionfrompoint)
	- [closest ✅](#closest)
	- [elementFromIndex ✅](#elementfromindex)
	- [elementFromPoint ✅](#elementfrompoint)
	- [elementsFromIndex](#elementsfromindex)
	- [elementsFromPoint](#elementsfrompoint)
	- [getElementById](#getelementbyid)
	- [getElementByTypes](#getelementbytypes)
	- [getElementsByClassName](#getelementsbyclassname)
	- [getElementsByTagName](#getelementsbytagname)
	- [insertAt ✅](#insertat)
	- [insertBefore](#insertbefore)
	- [json 🌐](#json)
	- [lint ✅](#lint)
	- [matches](#matches)
	- [normalize](#normalize)
	- [prepend](#prepend)
	- [print 🌐](#print)
	- [querySelector ✅](#queryselector)
	- [querySelectorAll ✅](#queryselectorall)
	- [removeAt ✅](#removeat)
	- [removeChild](#removechild)
	- [replaceChildren](#replacechildren)
	- [setText ✅](#settext)
	- [text ✅](#text)

</details>

# Other Languages

- [简体中文](./AstElement)

# Introduction

AstElement is the parent class of [non-text nodes](./Token-%28EN%29). It is modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class, and has properties and methods very similar to the HTMLElement class. This class inherits all the properties and methods of the [AstNode](./AstNode-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## childElementCount

<details>
	<summary>Expand</summary>

**type**: `number`  
Total number of non-text child nodes, read-only.

```js
// childElementCount (main)
assert.strictEqual(Parser.parse("[[a]]b").childElementCount, 1);
```

</details>

## children

<details>
	<summary>Expand</summary>

**type**: [`Token[]`](./Token-%28EN%29)  
Total number of non-text child nodes, read-only.

```js
// children (main)
var root = Parser.parse("[[a]]b"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.deepStrictEqual(root.children, [firstChild]);
```

</details>

## clientHeight

<details>
	<summary>Expand</summary>

**type**: `number`  
Inner height, only exists when the `innerText` property is defined, read-only.

```js
// clientHeight (main)
var root = Parser.parse("<pre>a\nb</pre>"),
	{firstChild} = root;
assert.equal(firstChild, "<pre>a\nb</pre>");
assert.strictEqual(firstChild.innerText, "a\nb");
assert.strictEqual(root.innerText, undefined);
assert.strictEqual(firstChild.clientHeight, 2);
assert.strictEqual(root.clientHeight, undefined);
```

</details>

## clientWidth

<details>
	<summary>Expand</summary>

**type**: `number`  
Inner width, only exists when the `innerText` property is defined, read-only.

```js
// clientWidth (main)
var root = Parser.parse("<pre>ab\nc</pre>"),
	{firstChild} = root;
assert.equal(firstChild, "<pre>ab\nc</pre>");
assert.strictEqual(firstChild.innerText, "ab\nc");
assert.strictEqual(root.innerText, undefined);
assert.strictEqual(firstChild.clientWidth, 1);
assert.strictEqual(root.clientWidth, undefined);
```

</details>

## embeds

<details>
	<summary>Expand</summary>

**type**: [`Token[]`](./Token-%28EN%29)  
All embedded [templates and modules](./TranscludeToken-%28EN%29), read-only.

```js
// embeds (main)
var root = Parser.parse("{{a}}{{#invoke:b|c}}"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "{{a}}");
assert.equal(lastChild, "{{#invoke:b|c}}");
assert.deepStrictEqual(root.embeds, [firstChild, lastChild]);
```

</details>

## firstElementChild

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
First non-text child node, read-only.

```js
// firstElementChild (main)
var root = Parser.parse("b[[a]]"),
	{lastChild} = root;
assert.equal(lastChild, "[[a]]");
assert.strictEqual(root.firstElementChild, lastChild);
```

</details>

## hidden

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the node is invisible, read-only.

```js
// hidden (main)
var root = Parser.parse("<!--a-->__nocc__"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "<!--a-->");
assert.equal(lastChild, "__nocc__");
assert.ok(firstChild.hidden);
assert.ok(lastChild.hidden);
assert.ok(root.hidden);
```

</details>

## images

<details>
	<summary>Expand</summary>

**type**: [`Token[]`](./Token-%28EN%29)  
All [image nodes](./FileToken-%28EN%29), read-only.

```js
// images (main)
var root = Parser.parse(
		"[[file:a]]<gallery>b</gallery><imagemap>file:c</imagemap>",
	),
	{
		childNodes: [
			file,
			{lastChild: {firstChild: gallery}},
			{lastChild: {firstChild: imagemap}},
		],
	} = root;
assert.equal(file, "[[file:a]]");
assert.equal(gallery, "b");
assert.equal(imagemap, "file:c");
assert.deepStrictEqual(root.images, [file, gallery, imagemap]);
```

</details>

## lastElementChild

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Last non-text child node, read-only.

```js
// lastElementChild (main)
var root = Parser.parse("[[a]]b"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.strictEqual(root.lastElementChild, firstChild);
```

</details>

## length

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Total number of child nodes. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// length
assert.strictEqual(Parser.parse("[[a]]b").length, 2);
```

```js
// length (main)
var root = Parser.parse("[[a]]b");
root.length = 1;
assert.equal(root, "[[a]]");
```

</details>

## links

<details>
	<summary>Expand</summary>

**type**: [`Token[]`](./Token-%28EN%29)  
All [internal links](./LinkToken-%28EN%29), [external links](./ExtLinkToken-%28EN%29), [free external links](./MagicLinkToken-%28EN%29) and [image links](./ImageParameterToken-%28EN%29), read-only.

```js
// links (main)
var root = Parser.parse(
		"#redirect [[x]]\n[[a]][//b]http://c PMID 1[[file:d|link=[[e]]]]",
	),
	{
		childNodes: [
			{lastChild: redirect},
			link,
			extLink,
			freeExtLink,,
			magicLink,
			{lastChild: imageLink},
		],
	} = root;
assert.equal(redirect, "[[x]]");
assert.equal(link, "[[a]]");
assert.equal(extLink, "[//b]");
assert.equal(freeExtLink, "http://c");
assert.equal(magicLink, "PMID 1");
assert.equal(imageLink, "link=[[e]]");
assert.deepStrictEqual(root.links, [
	redirect,
	link,
	extLink,
	freeExtLink,
	magicLink,
	imageLink,
]);
```

</details>

## outerText

<details>
	<summary>Expand</summary>

**type**: `string`  
Equivalent to the [`text`](#text) method, read-only.

```js
// outerText (main)
assert.strictEqual(
	Parser.parse("<!--a-->b{{c|__nocc__}}").outerText,
	"b{{c|}}",
);
```

</details>

## parentElement

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Parent node, alias of the [`parentNode`](./AstNode-%28EN%29#parentnode) property, read-only.

```js
// parentElement (main)
var root = Parser.parse("[[a]]"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.strictEqual(firstChild.parentElement, root);
assert.strictEqual(root.parentElement, undefined);
```

</details>

# Methods

## append

<details>
	<summary>✅ Expand</summary>

**param**: `AstNode | string` Child node to be inserted  
Batch insert child nodes at the end.

```js
// append
var root = Parser.parse("a");
root.append("b", "c");
assert.equal(root, "abc");
```

</details>

## caretPositionFromIndex

<details>
	<summary>✅ Expand</summary>

**param**: `number` Character position  
**returns**: `{offsetNode: AstNode, offset: number}`  
Find the given position.

```js
// caretPositionFromIndex
var root = Parser.parse("[[a]]bb[[c]]"),
	{firstChild, lastChild} = root,
	{nextSibling, firstChild: {firstChild: target}} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(nextSibling, "bb");
assert.equal(lastChild, "[[c]]");
assert.deepStrictEqual(root.caretPositionFromIndex(1), {
	offsetNode: firstChild,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromIndex(2), {
	offsetNode: target,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromIndex(5), {
	offsetNode: firstChild,
	offset: 5,
});
assert.deepStrictEqual(root.caretPositionFromIndex(6), {
	offsetNode: nextSibling,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromIndex(7), {
	offsetNode: lastChild,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromIndex(-1), {
	offsetNode: lastChild,
	offset: 4,
});
assert.deepStrictEqual(root.caretPositionFromIndex(13), undefined);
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
var root = Parser.parse("[[a]]\nb[[c]]"),
	{firstChild, lastChild} = root,
	{nextSibling, firstChild: {firstChild: target}} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(nextSibling, "\nb");
assert.equal(lastChild, "[[c]]");
assert.deepStrictEqual(root.caretPositionFromPoint(1, 0), {
	offsetNode: firstChild,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromPoint(2, 0), {
	offsetNode: target,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromPoint(5, 0), {
	offsetNode: firstChild,
	offset: 5,
});
assert.deepStrictEqual(root.caretPositionFromPoint(0, 1), {
	offsetNode: nextSibling,
	offset: 1,
});
assert.deepStrictEqual(root.caretPositionFromPoint(1, 1), {
	offsetNode: lastChild,
	offset: 0,
});
assert.deepStrictEqual(root.caretPositionFromPoint(0, 2), undefined);
```

</details>

## closest

<details>
	<summary>✅ Expand</summary>

**param**: `string` [Selector](./Selector-%28EN%29)  
Closest ancestor node. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {LinkToken} from "wikiparser-node";
const {firstElementChild: link} = Parser.parse("[[a]]"),
	{firstElementChild} = link!;
firstElementChild!.closest<LinkToken>("link") satisfies LinkToken | undefined;
```

JavaScript example:

```js
// closest
var root = Parser.parse("[[a]]"),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, "[[a]]");
assert.strictEqual(firstChild.closest("root"), root);
assert.strictEqual(firstChild.closest("root, link"), link);
```

```js
// closest (main)
var root = Parser.parse("[[a]]"),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, "[[a]]");
assert.strictEqual(firstChild.closest("link#A"), link);
assert.strictEqual(firstChild.closest("root, link#B"), root);
```

</details>

## elementFromIndex

<details>
	<summary>✅ Expand</summary>

**param**: `number` Character position  
**returns**: [`Token`](./Token-%28EN%29)  
Find the outermost node at the given position.

```js
// elementFromIndex
var root = Parser.parse("[[a]]bb"),
	{firstChild, lastChild} = root,
	{firstChild: target} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(lastChild, "bb");
assert.strictEqual(root.elementFromIndex(1), firstChild);
assert.strictEqual(root.elementFromIndex(2), target);
assert.strictEqual(root.elementFromIndex(6), root);
```

</details>

## elementFromPoint

<details>
	<summary>✅ Expand</summary>

**param**: `number` Character column  
**param**: `number` Character row  
**returns**: [`Token`](./Token-%28EN%29)  
Find the outermost node at the given position.

```js
// elementFromPoint
var root = Parser.parse("[[a]]\nb"),
	{firstChild, lastChild} = root,
	{firstChild: target} = firstChild;
assert.equal(firstChild, "[[a]]");
assert.equal(target, "a");
assert.equal(lastChild, "\nb");
assert.strictEqual(root.elementFromPoint(1, 0), firstChild);
assert.strictEqual(root.elementFromPoint(2, 0), target);
assert.strictEqual(root.elementFromPoint(0, 1), root);
```

</details>

## elementsFromIndex

<details>
	<summary>Expand</summary>

**param**: `number` Character position  
**returns**: [`Token[]`](./Token-%28EN%29)  
Find all nodes at the given position.

```js
// elementsFromIndex (main)
var root = Parser.parse("[[a]]bb"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "bb");
assert.deepStrictEqual(root.elementsFromIndex(1), [root, firstChild]);
assert.deepStrictEqual(root.elementsFromIndex(6), [root]);
assert.deepStrictEqual(root.elementsFromIndex(8), []);
```

</details>

## elementsFromPoint

<details>
	<summary>Expand</summary>

**param**: `number` Character column  
**param**: `number` Character row  
**returns**: [`Token[]`](./Token-%28EN%29)  
Find all nodes at the given position.

```js
// elementsFromPoint (main)
var root = Parser.parse("[[a]]\nb"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "[[a]]");
assert.equal(lastChild, "\nb");
assert.deepStrictEqual(root.elementsFromPoint(1, 0), [root, firstChild]);
assert.deepStrictEqual(root.elementsFromPoint(0, 1), [root]);
```

</details>

## getElementById

<details>
	<summary>Expand</summary>

**param**: `string` id  
**returns**: [`Token`](./Token-%28EN%29)  
Select by `id`.

```js
// getElementById (main)
var root = Parser.parse("<p id=a><b id=a>"),
	{firstChild} = root;
assert.equal(firstChild, "<p id=a>");
assert.strictEqual(root.getElementById("a"), firstChild);
```

</details>

## getElementByTypes

<details>
	<summary>Expand</summary>

**param**: `string` [Token types](./Tokens-%28EN%29) delimited by `,`  
**returns**: [`Token`](./Token-%28EN%29)  
Select by token type. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {LinkToken, HtmlToken} from "wikiparser-node";
const root = Parser.parse("[[a]]<i>");
root.getElementByTypes<LinkToken | HtmlToken>(
	"html, link",
) satisfies LinkToken | HtmlToken | undefined;
```

JavaScript example:

```js
// getElementByTypes (main)
var root = Parser.parse("[[a]]<i>"),
	{firstChild} = root;
assert.equal(firstChild, "[[a]]");
assert.strictEqual(root.getElementByTypes("html, link"), firstChild);
```

</details>

## getElementsByClassName

<details>
	<summary>Expand</summary>

**param**: `string` Class name  
**returns**: [`Token[]`](./Token-%28EN%29)  
Select by class name.

```js
// getElementsByClassName (main)
var root = Parser.parse(`{|class="a b"
|}<p class="a c"><pre class="a d"></pre>`),
	{childNodes: [table, html, ext]} = root;
assert.equal(table, '{|class="a b"\n|}');
assert.equal(table.childNodes[1], 'class="a b"');
assert.equal(html, '<p class="a c">');
assert.equal(html.firstChild, ' class="a c"');
assert.equal(ext, '<pre class="a d"></pre>');
assert.equal(ext.firstChild, ' class="a d"');
assert.deepStrictEqual(root.getElementsByClassName("a"), [
	table,
	table.childNodes[1],
	html,
	html.firstChild,
	ext,
	ext.firstChild,
]);
```

</details>

## getElementsByTagName

<details>
	<summary>Expand</summary>

**param**: `string` Tag name  
**returns**: [`Token[]`](./Token-%28EN%29)  
Select by tag name. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {ExtToken} from "wikiparser-node";
const root = Parser.parse("<pre></pre>");
root.getElementsByTagName<ExtToken>("pre") satisfies ExtToken[];
```

JavaScript example:

```js
// getElementsByTagName (main)
var root = Parser.parse("<pre></pre></pre>"),
	{firstChild, lastChild} = root;
assert.equal(firstChild, "<pre></pre>");
assert.equal(lastChild, "</pre>");
assert.deepStrictEqual(root.getElementsByTagName("pre"), [
	firstChild,
	lastChild,
]);
```

</details>

## insertAt

<details>
	<summary>✅ Expand</summary>

**param**: `AstNode | string` Child node to be inserted  
**param**: `number` Position of the child node to be inserted  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Insert a child node at the specified position.

```js
// insertAt
var root = Parser.parse("a");
root.insertAt("b", 0);
assert.equal(root, "ba");
root = Parser.parse("a");
root.insertAt("c", -1);
assert.equal(root, "ca");
```

```js
// insertAt (main)
var a = Parser.parse("a"),
	b = Parser.parse("b");
a.insertAt(b.firstChild);
assert.equal(a, "ab");
assert.equal(b, "");
```

</details>

## insertBefore

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Child node to be inserted  
**param**: [`AstNode`](./AstNode-%28EN%29) Reference node  
Insert a child node before the specified position.

```js
// insertBefore (main)
var root = Parser.parse("a");
root.insertBefore("b");
assert.equal(root, "ab");
root.insertBefore("c", root.lastChild);
assert.equal(root, "acb");
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

**param**: `string` file name  
**param**: `number` search depth  
Save the syntax tree as JSON. The saved JSON files are in the `printed/` path of WikiParser-Node.

```js
// json (print)
var root = Parser.parse("<!-- a -->");
assert.deepStrictEqual(root.json(), {
	range: [0, 10],
	type: "root",
	childNodes: [
		{
			range: [0, 10],
			type: "comment",
			closed: true,
			childNodes: [
				{
					range: [4, 7],
					data: " a ",
				},
			],
		},
	],
});
assert.deepStrictEqual(root.json(undefined, 1), {
	range: [0, 10],
	type: "root",
	childNodes: [
		{
			range: [0, 10],
			type: "comment",
			closed: true,
			childNodes: [],
		},
	],
});
assert.deepStrictEqual(root.json(undefined, 0), {
	range: [0, 10],
	type: "root",
	childNodes: [],
});
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[] & {output?: string}`](./types-%28EN%29#linterror)  
Report potential grammar errors. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

</details>

## matches

<details>
	<summary>Expand</summary>

**param**: `string` Selector  
**returns**: `boolean`  
Check if it matches the [selector](./Selector-%28EN%29). This is a TypeScript [type predicate](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates).

TypeScript example:

```typescript
import type {HtmlToken} from "wikiparser-node";
const {firstElementChild} = Parser.parse("<br/>");
if (firstElementChild!.matches<HtmlToken>("html")) {
	firstElementChild satisfies HtmlToken;
}
```

JavaScript example:

```js
// matches (main)
var {firstChild} = Parser.parse("<br/>");
assert.ok(firstChild.matches("root > :is(#br[selfClosing])"));
```

</details>

## normalize

<details>
	<summary>Expand</summary>

Merge adjacent text child nodes.

```js
// normalize (main)
var root = Parser.parse("[[a]]");
root.append("");
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);

root = Parser.parse("a");
root.prepend("b");
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);
```

</details>

## prepend

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Child nodes to be inserted  
Batch insert child nodes at the beginning.

```js
// prepend (main)
var root = Parser.parse("a");
root.prepend("b", "c");
assert.equal(root, "bca");
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

```js
// print (print)
var {firstChild} = Parser.parse("<!-- a -->");
assert.equal(firstChild, "<!-- a -->");
assert.strictEqual(
	firstChild.print(),
	'<span class="wpb-comment">&lt;!-- a --&gt;</span>',
);
```

</details>

## querySelector

<details>
	<summary>✅ Expand</summary>

**param**: `string` [Selector](./Selector-%28EN%29)  
**returns**: [`Token`](./Token-%28EN%29)  
First descendant node that matches the selector. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {HtmlToken} from "wikiparser-node";
const root = Parser.parse("<p>");
root.querySelector<HtmlToken>("html") satisfies HtmlToken | undefined;
```

JavaScript example:

```js
// querySelector
var root = Parser.parse("a<p><i>"),
	[, p] = root.childNodes;
assert.equal(p, "<p>");
assert.strictEqual(root.querySelector("html"), p);
```

</details>

## querySelectorAll

<details>
	<summary>✅ Expand</summary>

**param**: `string` [Selector](./Selector-%28EN%29)  
**returns**: [`Token[]`](./Token-%28EN%29)  
All descendant nodes that match the selector. This is a TypeScript [generic function](https://www.typescriptlang.org/docs/handbook/2/generics.html).

TypeScript example:

```typescript
import type {HtmlToken} from "wikiparser-node";
const root = Parser.parse("<p><i>");
root.querySelectorAll<HtmlToken>("html") satisfies HtmlToken[];
```

JavaScript example:

```js
// querySelectorAll
var root = Parser.parse("{{{|<p>}}}a<i>"),
	{firstChild: {lastChild: {firstChild}}, lastChild} = root;
assert.equal(firstChild, "<p>");
assert.equal(lastChild, "<i>");
assert.deepStrictEqual(root.querySelectorAll("html"), [
	firstChild,
	lastChild,
]);
```

</details>

## removeAt

<details>
	<summary>✅ Expand</summary>

**param**: `number` Position of the child node to be removed  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Remove a child node at the specified position.

```js
// removeAt
var root = Parser.parse("[[a]]b");
assert.equal(root.removeAt(1), "b");
assert.equal(root, "[[a]]");
```

</details>

## removeChild

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Child node to be removed  
Remove a child node.

```js
// removeChild (main)
var root = Parser.parse("a[[b]]");
assert.equal(root.removeChild(root.firstChild), "a");
assert.equal(root, "[[b]]");
```

</details>

## replaceChildren

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` New child nodes  
Replace all child nodes.

```js
// replaceChildren (main)
var root = Parser.parse("a[[b]]");
root.replaceChildren("c", "d");
assert.equal(root, "cd");
```

</details>

## setText

<details>
	<summary>✅ Expand</summary>

**param**: `string` New text  
**param**: `number` Position of the text child node to be modified  
**returns**: `string`  
Modify the text child node.

```js
// setText
var root = Parser.parse("[[a]]b");
root.setText("c", -1);
assert.equal(root, "[[a]]c");
```

</details>

## text

<details>
	<summary>✅ Expand</summary>

**returns**: `string`  
Visible text. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

```js
// text
assert.strictEqual(Parser.parse("<!--a-->b{{c|__nocc__}}").text(), "b{{c|}}");
```

</details>
