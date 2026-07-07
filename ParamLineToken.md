- [简介](#简介)
- [Properties](#properties)
	- [key](#key)
	- [name ✅](#name)
	- [type ✅](#type)
	- [value](#value)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [getKey](#getkey)
	- [getValue](#getvalue)
	- [lint ✅](#lint)
	- [print 🌐](#print)
	- [setKey](#setkey)
	- [setValue](#setvalue)

# Other Languages

- [English](./ParamLineToken-%28EN%29)

# 简介

`<dynamicpagelist>` 或 `<inputbox>` 标签内的一行参数。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## key

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**type**: `string | undefined`  
合理的参数名。如果无法获取合理的参数名，则返回 `undefined`。

```js
// key (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.key, "type");
line.key = "placeholder";
assert.equal(line, "placeholder= create ");
```

</details>

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
小写的扩展标签名，只读。

```js
// name
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.strictEqual(line.name, "inputbox");
```

</details>

## type

<details>
	<summary>✅ 展开</summary>

**type**: `'param-line'`  

```js
// type
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.strictEqual(line.type, "param-line");
```

</details>

## value

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**type**: `string | undefined`  
参数值。

```js
// value (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.value, "create");
line.value = "search";
assert.equal(line, " Type =search");
```

</details>

# Methods

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.deepStrictEqual(line.cloneNode(), line);
```

</details>

## getKey

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**returns**: `string | undefined`  
获取合理的参数名。如果无法获取合理的参数名，则返回 `undefined`。

```js
// getKey (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.getKey(), "type");
```

</details>

## getValue

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**returns**: `string | undefined`  
获取参数值。

```js
// getValue (main)
var line = Parser.parse("<inputbox> Type = create </inputbox>")
	.querySelector("param-line");
assert.equal(line, " Type = create ");
assert.strictEqual(line.getValue(), "create");
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var [, line] = Parser.parse(`<inputbox>
<nowiki>type</nowiki>=create
</inputbox>`).querySelectorAll("param-line");
assert.equal(line, "<nowiki>type</nowiki>=create");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <inputbox>",
		startLine: 1,
		startCol: 0,
		startIndex: 11,
		endLine: 1,
		endCol: 28,
		endIndex: 39,
		suggestions: [
			{
				desc: "remove",
				range: [10, 39],
				text: "",
			},
		],
	},
]);

line = Parser.parse("<dynamicpagelist>category</dynamicpagelist>")
	.querySelector("param-line");
assert.equal(line, "category");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <dynamicpagelist>",
		startLine: 0,
		startCol: 17,
		startIndex: 17,
		endLine: 0,
		endCol: 25,
		endIndex: 25,
		suggestions: [
			{
				desc: "remove",
				range: [17, 25],
				text: "",
			},
		],
	},
]);

line = Parser.parse("<inputbox># {{template}}</inputbox>")
	.querySelector("param-line");
assert.equal(line, "# {{template}}");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <inputbox>",
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 24,
		endIndex: 24,
		suggestions: [
			{
				desc: "remove",
				range: [10, 24],
				text: "",
			},
		],
	},
]);

[, line] = Parser.parse("<seo>|Title=A</seo>")
	.querySelectorAll("param-line");
assert.equal(line, "Title=A");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invalid parameter of <seo>",
		startLine: 0,
		startCol: 6,
		startIndex: 6,
		endLine: 0,
		endCol: 13,
		endIndex: 13,
		suggestions: [
			{
				desc: "remove",
				range: [5, 13],
				text: "",
			},
		],
	},
]);

line = Parser.parse("<inputbox>{{{1}}}</inputbox>", true)
	.querySelector("param-line");
assert.equal(line, "{{{1}}}");
assert.deepStrictEqual(line.lint(), [
	{
		rule: "arg-in-ext",
		severity: "warning",
		message: "template argument inside an extension tag",
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 17,
		endIndex: 17,
	},
]);
```

</details>

## print

<details>
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出。

```js
// print (print)
var line = Parser.parse("<inputbox>type=create</inputbox>")
	.querySelector("param-line");
assert.equal(line, "type=create");
assert.strictEqual(
	line.print(),
	`<span class="wpb-param-line"><span class="wpb-param-line-key">type</span>=<span class="wpb-param-line-value">create</span></span>`,
);
```

</details>

## setKey

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**param**: `string` 参数名  
设置参数名。

```js
// setKey (main)
var [first, last] = Parser.parse(`<inputbox> Type = create 
 Foo </inputbox>`).querySelectorAll("param-line");
assert.equal(first, " Type = create ");
assert.equal(last, " Foo ");
first.setKey("placeholder");
assert.equal(first, "placeholder= create ");
last.setKey("preload");
assert.equal(last, "preload= Foo ");
```

</details>

## setValue

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**param**: `string` 参数值  
设置参数值。

```js
// setValue (main)
var [first, last] = Parser.parse(`<inputbox> Type = create 
 placeholder </inputbox>`).querySelectorAll("param-line");
assert.equal(first, " Type = create ");
assert.equal(last, " placeholder ");
first.setValue("search");
assert.equal(first, " Type =search");
last.setValue("Foo");
assert.equal(last, " placeholder =Foo");
```

</details>
