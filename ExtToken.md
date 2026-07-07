- [简介](#简介)
- [Properties](#properties)
	- [name ✅](#name)
	- [innerText ✅](#innertext)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [toHtml](#tohtml)

# Other Languages

- [English](./ExtToken-%28EN%29)

# 简介

扩展标签。这个类混合了 [AttributesToken](./AttributesToken) 类的属性和方法，且继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
标签名，只读。

```js
// name
var {firstChild} = Parser.parse("<pre>a</pre>");
assert.equal(firstChild, "<pre>a</pre>");
assert.strictEqual(firstChild.name, "pre");
```

</details>

## innerText

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
内部 Wikitext，只读。

```js
// innerText
var {firstChild} = Parser.parse("<pre>a</pre>");
assert.equal(firstChild, "<pre>a</pre>");
assert.strictEqual(firstChild.innerText, "a");
```

</details>

# Methods

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var root = Parser.parse('<b title="a<ref>aa</ref>">aaa</b>'),
	ref = root.querySelector("ext"),
	firstChild;
assert.equal(ref, "<ref>aa</ref>");
assert.deepStrictEqual(ref.lint(), [
	{
		rule: "parsing-order",
		severity: "error",
		message: "extension tag in HTML tag attributes",
		startLine: 0,
		startCol: 11,
		startIndex: 11,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
	},
]);

({firstChild} = Parser.parse("<dynamicpagelist/>"));
assert.equal(firstChild, "<dynamicpagelist/>");
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: "void-ext",
		severity: "error",
		message: "<dynamicpagelist> should not be empty",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 18,
		endIndex: 18,
	},
]);
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild, lastChild} = Parser
		.parse('<ref name="a">a</ref><ref name="a"/>'),
	closed = firstChild.cloneNode(),
	selfClosing = lastChild.cloneNode();
assert.equal(firstChild, '<ref name="a">a</ref>');
assert.equal(closed, '<ref name="a">a</ref>');
assert.equal(lastChild, '<ref name="a"/>');
assert.equal(selfClosing, '<ref name="a"/>');
assert.deepStrictEqual(closed, firstChild);
assert.deepStrictEqual(selfClosing, lastChild);
```

</details>

## toHtml

<details>
	<summary>展开</summary>

*加入的版本：1.10.0*

**returns**: `string`  
转换为 HTML。

```js
// toHtml (main)
var {firstChild} = Parser.parse("<nowiki>a\nb</nowiki>");
assert.strictEqual(firstChild.toHtml(), "a&#10;b");
({firstChild} = Parser.parse("<pre id=a><nowiki>-{a\nb}-</nowiki></pre>"));
assert.strictEqual(firstChild.toHtml(), '<pre id="a">a&#10;b</pre>');
({firstChild} = Parser.parse("<poem class=b>a\nb</poem>"));
assert.strictEqual(
	firstChild.toHtml(),
	'<div class="b poem">\na<br>\nb\n</div>',
);
```

</details>
