- [简介](#简介)
- [Properties](#properties)
	- [closing ✅](#closing)
- [Methods](#methods)
	- [findMatchingTag ✅](#findmatchingtag)
	- [getRange](#getrange)
	- [json 🌐](#json)
	- [print 🌐](#print)

# Other Languages

- [English](./TagToken-%28EN%29)

# 简介

[TvarToken](./TvarToken) 和 [HtmlToken](./HtmlToken) 的父类。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## closing

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
标签是否为闭合标签。

```js
// closing
var {firstChild} = Parser.parse("</p>");
assert.ok(firstChild.closing);
```

</details>

# Methods

## findMatchingTag

<details>
	<summary>✅ 展开</summary>

**returns**: `this | undefined`  
查找匹配的标签。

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
	<summary>展开</summary>

**returns**: [`AstRange | undefined`](./AstRange)  
获取标签对包含的范围。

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
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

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
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出。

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
