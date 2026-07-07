- [Introduction](#introduction)
- [Properties](#properties)
	- [closing ✅](#closing)
- [Methods](#methods)
	- [findMatchingTag ✅](#findmatchingtag)
	- [getRange](#getrange)
	- [json 🌐](#json)
	- [print 🌐](#print)

# Other Languages

- [简体中文](./TagToken)

# Introduction

The parent class of [TvarToken](./TvarToken-%28EN%29) and [HtmlToken](./HtmlToken-%28EN%29). This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## closing

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the tag is a closing tag.

```js
// closing
var {firstChild} = Parser.parse("</p>");
assert.ok(firstChild.closing);
```

</details>

# Methods

## findMatchingTag

<details>
	<summary>✅ Expand</summary>

**returns**: `this | undefined`  
Find the matching tag.

```js
// findMatchingTag
var {firstChild} = Parser.parse("<li/>"),
	lastChild;
Parser.viewOnly = true;
assert.strictEqual(firstChild.findMatchingTag(), firstChild);
({
	firstChild,
	lastChild,
} = Parser.parse("<li><br><li/></li>"));
assert.strictEqual(firstChild.findMatchingTag(), lastChild);
assert.strictEqual(lastChild.findMatchingTag(), firstChild);
({
	firstChild,
	lastChild,
} = Parser.parse("<div><div></div></div>"));
assert.strictEqual(firstChild.findMatchingTag(), lastChild);
assert.strictEqual(lastChild.findMatchingTag(), firstChild);
({firstChild} = Parser.parse("<p>"));
assert.strictEqual(firstChild.findMatchingTag(), undefined);
```

```js
// findMatchingTag (main)
var {
		firstChild,
		lastChild,
	} = Parser.parse("<translate><tvar name=1><tvar|2></></tvar></translate>")
		.querySelector("translate-inner"),
	root, html;
assert.equal(firstChild, "<tvar name=1>");
assert.equal(lastChild, "</tvar>");
assert.strictEqual(firstChild.findMatchingTag(), lastChild);
assert.strictEqual(lastChild.findMatchingTag(), firstChild);
root = Parser.parse("*<b>\n</b>");
root.buildLists();
({lastChild} = root);
html = root.querySelector("html");
assert.equal(lastChild, "</b>");
assert.equal(html, "<b>");
assert.strictEqual(html.findMatchingTag(), lastChild);
assert.strictEqual(lastChild.findMatchingTag(), html);
```

</details>

## getRange

<details>
	<summary>Expand</summary>

**returns**: [`AstRange | undefined`](./AstRange-%28EN%29)  
Get the range of the tag pair.

```js
// getRange (main)
var {firstChild} = Parser.parse("<p>"),
	lastChild;
assert.strictEqual(firstChild.getRange(), undefined);
({firstChild} = Parser.parse("<br>"));
assert.strictEqual(firstChild.getRange(), undefined);
({firstChild, lastChild} = Parser.parse("<p>a</p>"));
assert.equal(firstChild.getRange(), "a");
assert.deepStrictEqual(firstChild.getRange(), lastChild.getRange());
```

</details>

## json

<details>
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

```js
// json (print)
var [, tvar] = Parser.parse("<translate><tvar|1></></translate>")
	.querySelectorAll("tvar");
assert.equal(tvar, "</>");
assert.deepStrictEqual(tvar.json(), {
	range: [19, 22],
	type: "tvar",
	closing: true,
	childNodes: [
		{
			range: [21, 21],
			type: "tvar-name",
			childNodes: [
				{
					range: [21, 21],
					data: "",
				},
			],
		},
	],
});
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

```js
// print (print)
var {firstChild} = Parser.parse("<p>");
assert.strictEqual(
	firstChild.print(),
	'<span class="wpb-html">&lt;p&gt;</span>',
);
({firstChild} = Parser.parse("</p>"));
assert.strictEqual(
	firstChild.print(),
	'<span class="wpb-html">&lt;/p&gt;</span>',
);
({firstChild} = Parser.parse("<br>"));
assert.strictEqual(
	firstChild.print(),
	'<span class="wpb-html">&lt;br&gt;</span>',
);
```

</details>
