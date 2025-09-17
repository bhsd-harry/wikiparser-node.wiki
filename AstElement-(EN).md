<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [length ✅](#length)
	- [children](#children)
	- [firstElementChild](#firstelementchild)
	- [lastElementChild](#lastelementchild)
	- [childElementCount](#childelementcount)
	- [parentElement](#parentelement)
	- [outerText](#outertext)
	- [hidden](#hidden)
	- [clientHeight](#clientheight)
	- [clientWidth](#clientwidth)
	- [images](#images)
	- [links](#links)
	- [embeds](#embeds)
- [Methods](#methods)
	- [text ✅](#text)
	- [closest ✅](#closest)
	- [querySelector ✅](#queryselector)
	- [querySelectorAll ✅](#queryselectorall)
	- [caretPositionFromIndex ✅](#caretpositionfromindex)
	- [elementFromIndex ✅](#elementfromindex)
	- [elementFromPoint ✅](#elementfrompoint)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [json 🌐](#json)
	- [removeAt](#removeat)
	- [insertAt](#insertat)
	- [append](#append)
	- [replaceChildren](#replacechildren)
	- [setText](#settext)
	- [normalize](#normalize)
	- [matches](#matches)
	- [getElementByTypes](#getelementbytypes)
	- [getElementById](#getelementbyid)
	- [getElementsByClassName](#getelementsbyclassname)
	- [getElementsByTagName](#getelementsbytagname)
	- [caretPositionFromPoint](#caretpositionfrompoint)
	- [elementsFromIndex](#elementsfromindex)
	- [elementsFromPoint](#elementsfrompoint)
	- [prepend](#prepend)
	- [removeChild](#removechild)
	- [insertBefore](#insertbefore)

</details>

# Other Languages

- [简体中文](./AstElement)

# Introduction

AstElement is the parent class of [non-text nodes](./Token-%28EN%29). It is modeled after the [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) class, and has properties and methods very similar to the HTMLElement class. This class inherits all the properties and methods of the [AstNode](./AstNode-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.

# Properties

## length

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Total number of child nodes.

```js
// length
assert.strictEqual(Parser.parse('[[a]]b').length, 2);
```

```js
// length (main)
var root = Parser.parse('[[a]]b');
root.length = 1;
assert.equal(root, '[[a]]');
```

</details>

## children

<details>
	<summary>Expand</summary>

**type**: [`Token[]`](./Token-%28EN%29)  
Total number of non-text child nodes, read-only.

```js
// children (main)
var root = Parser.parse('[[a]]b'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.children, [firstChild]);
```

</details>

## firstElementChild

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
First non-text child node, read-only.

```js
// firstElementChild (main)
var root = Parser.parse('b[[a]]'),
	{lastChild} = root;
assert.equal(lastChild, '[[a]]');
assert.strictEqual(root.firstElementChild, lastChild);
```

</details>

## lastElementChild

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Last non-text child node, read-only.

```js
// lastElementChild (main)
var root = Parser.parse('[[a]]b'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.lastElementChild, firstChild);
```

</details>

## childElementCount

<details>
	<summary>Expand</summary>

**type**: `number`  
Total number of non-text child nodes, read-only.

```js
// childElementCount (main)
assert.strictEqual(Parser.parse('[[a]]b').childElementCount, 1);
```

</details>

## parentElement

<details>
	<summary>Expand</summary>

**type**: [`Token`](./Token-%28EN%29)  
Parent node, alias of the [`parentNode`](./AstNode-%28EN%29#parentnode) property, read-only.

```js
// parentElement (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(firstChild.parentElement, root);
assert.strictEqual(root.parentElement, undefined);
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
	Parser.parse('<!--a-->b{{c|__nocc__}}').outerText,
	'b{{c|}}',
);
```

</details>

## hidden

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the node is invisible, read-only.

```js
// hidden (main)
var {firstChild, lastChild} = Parser.parse('<!--a-->__nocc__');
assert.equal(firstChild, '<!--a-->');
assert.equal(lastChild, '__nocc__');
assert.ok(firstChild.hidden);
assert.ok(lastChild.hidden);
```

</details>

## clientHeight

<details>
	<summary>Expand</summary>

**type**: `number`  
Inner height, only exists when the `innerText` property is defined, read-only.

```js
// clientHeight (main)
var root = Parser.parse('<pre>a\nb</pre>'),
	{firstChild} = root;
assert.equal(firstChild, '<pre>a\nb</pre>');
assert.strictEqual(firstChild.innerText, 'a\nb');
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
var root = Parser.parse('<pre>ab\nc</pre>'),
	{firstChild} = root;
assert.equal(firstChild, '<pre>ab\nc</pre>');
assert.strictEqual(firstChild.innerText, 'ab\nc');
assert.strictEqual(firstChild.clientWidth, 1);
assert.strictEqual(root.clientWidth, undefined);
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

## text

<details>
	<summary>✅ Expand</summary>

**returns**: `string`  
Visible text. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

```js
// text
assert.strictEqual(Parser.parse('<!--a-->b{{c|__nocc__}}').text(), 'b{{c|}}');
```

</details>

## closest

<details>
	<summary>✅ Expand</summary>

**param**: `string` [Selector](./Selector-%28EN%29)  
Closest ancestor node.

```js
// closest
var root = Parser.parse('[[a]]'),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, '[[a]]');
assert.strictEqual(firstChild.closest('root'), root);
assert.strictEqual(firstChild.closest('root, link'), link);
```

```js
// closest (main)
var root = Parser.parse('[[a]]'),
	{firstChild: link} = root,
	{firstChild} = link;
assert.equal(link, '[[a]]');
assert.strictEqual(firstChild.closest('link#A'), link);
assert.strictEqual(firstChild.closest('root, link#B'), root);
```

</details>

## querySelector

<details>
	<summary>✅ Expand</summary>

**param**: `string` [Selector](./Selector-%28EN%29)  
**returns**: [`Token`](./Token-%28EN%29)  
First descendant node that matches the selector.

```js
// querySelector
var root = Parser.parse('<p><i>'),
	{firstChild} = root;
assert.equal(firstChild, '<p>');
assert.strictEqual(root.querySelector('html'), firstChild);
```

</details>

## querySelectorAll

<details>
	<summary>✅ Expand</summary>

**param**: `string` [Selector](./Selector-%28EN%29)  
**returns**: [`Token[]`](./Token-%28EN%29)  
All descendant nodes that match the selector.

```js
// querySelectorAll
var root = Parser.parse('<p><i>'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '<p>');
assert.equal(lastChild, '<i>');
assert.deepStrictEqual(root.querySelectorAll('html'), [
	firstChild,
	lastChild,
]);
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
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.caretPositionFromIndex(1), {
	offsetNode: firstChild,
	offset: 1,
});
```

</details>

## elementFromIndex

<details>
	<summary>✅ Expand</summary>

**param**: `number` Character position  
**returns**: `Token`  
Find the outermost node at the given position.

```js
// elementFromIndex
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromIndex(1), firstChild);
```

</details>

## elementFromPoint

<details>
	<summary>✅ Expand</summary>

**param**: `number` Character column  
**param**: `number` Character row  
**returns**: `Token`  
Find the outermost node at the given position.

```js
// elementFromPoint
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.elementFromPoint(1, 0), firstChild);
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[] & {output?: string}`](./types-%28EN%29#linterror)  
Report potential grammar errors. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

</details>

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format. See the documentation for each type of [nodes](./Tokens-%28EN%29) for details.

</details>

## json

<details>
	<summary>🌐 Expand</summary>

**param**: `string` file name  
Save the syntax tree as JSON. The saved JSON files are in the `printed/` path of WikiParser-Node.

```js
// json
assert.deepStrictEqual(Parser.parse('<!-- a -->').json(), {
	range: [0, 10],
	type: 'root',
	childNodes: [
		{
			range: [0, 10],
			type: 'comment',
			closed: true,
			childNodes: [
				{
					range: [4, 7],
					data: ' a ',
				},
			],
		},
	],
});
```

</details>

## removeAt

<details>
	<summary>Expand</summary>

**param**: `number` Position of the child node to be removed  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Remove a child node at the specified position.

```js
// removeAt
var root = Parser.parse('[[a]]b');
root.removeAt(1);
assert.equal(root, '[[a]]');
```

</details>

## insertAt

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Child node to be inserted  
**param**: `number` Position of the child node to be inserted  
**returns**: [`AstNode`](./AstNode-%28EN%29)  
Insert a child node at the specified position.

```js
// insertAt
var root = Parser.parse('a');
root.insertAt('b', 0);
assert.equal(root, 'ba');
```

</details>

## append

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Child node to be inserted  
Batch insert child nodes at the end.

```js
// append
var root = Parser.parse('a');
root.append('b', 'c');
assert.equal(root, 'abc');
```

</details>

## replaceChildren

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` New child nodes  
Replace all child nodes.

```js
// replaceChildren (main)
var root = Parser.parse('a[[b]]');
root.replaceChildren('c', 'd');
assert.equal(root, 'cd');
```

</details>

## setText

<details>
	<summary>Expand</summary>

**param**: `string` New text  
**param**: `number` Position of the text child node to be modified  
**returns**: `string`  
Modify the text child node.

```js
// setText
var root = Parser.parse('[[a]]b');
root.setText('c', -1);
assert.equal(root, '[[a]]c');
```

</details>

## normalize

<details>
	<summary>Expand</summary>

Merge adjacent text child nodes.

```js
// normalize
var root = Parser.parse('[[a]]');
root.append('');
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);
```

```js
// normalize (main)
var root = Parser.parse('a');
root.prepend('b');
assert.strictEqual(root.length, 2);
root.normalize();
assert.strictEqual(root.length, 1);
```

</details>

## matches

<details>
	<summary>Expand</summary>

**param**: `string` Selector  
**returns**: `boolean`  
Check if it matches the [selector](./Selector-%28EN%29).

```js
// matches (main)
var {firstChild} = Parser.parse('<br/>');
assert.ok(firstChild.matches('root > :is(#br[selfClosing])'));
```

</details>

## getElementByTypes

<details>
	<summary>Expand</summary>

**param**: `string` [Token types](./Tokens-%28EN%29) delimited by `,`  
**returns**: [`Token`](./Token-%28EN%29)  
Select by token type.

```js
// getElementByTypes (main)
var root = Parser.parse('[[a]]<i>'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.strictEqual(root.getElementByTypes('html, link'), firstChild);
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
var root = Parser.parse('<p id=a>'),
	{firstChild} = root;
assert.equal(firstChild, '<p id=a>');
assert.strictEqual(root.getElementById('a'), firstChild);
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
assert.deepStrictEqual(root.getElementsByClassName('a'), [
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
Select by tag name.

```js
// getElementsByTagName (main)
var root = Parser.parse('<i></i>'),
	{firstChild, lastChild} = root;
assert.equal(firstChild, '<i>');
assert.equal(lastChild, '</i>');
assert.deepStrictEqual(root.getElementsByTagName('i'), [
	firstChild,
	lastChild,
]);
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

## elementsFromIndex

<details>
	<summary>Expand</summary>

**param**: `number` Character position  
**returns**: `Token[]`  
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
**returns**: `Token[]`  
Find all nodes at the given position.

```js
// elementsFromPoint (main)
var root = Parser.parse('[[a]]'),
	{firstChild} = root;
assert.equal(firstChild, '[[a]]');
assert.deepStrictEqual(root.elementsFromPoint(1, 0), [root, firstChild]);
```

</details>

## prepend

<details>
	<summary>Expand</summary>

**param**: `AstNode | string` Child nodes to be inserted  
Batch insert child nodes at the beginning.

```js
// prepend (main)
var root = Parser.parse('a');
root.prepend('b', 'c');
assert.equal(root, 'bca');
```

</details>

## removeChild

<details>
	<summary>Expand</summary>

**param**: [`AstNode`](./AstNode-%28EN%29) Child node to be removed  
Remove a child node.

```js
// removeChild (main)
var root = Parser.parse('a[[b]]');
root.removeChild(root.firstChild);
assert.equal(root, '[[b]]');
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
var root = Parser.parse('a');
root.insertBefore('b', root.firstChild);
assert.equal(root, 'ba');
```

</details>
