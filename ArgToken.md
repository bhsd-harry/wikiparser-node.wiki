<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [default 🌐](#default)
	- [name ✅](#name)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [removeRedundant](#removeredundant)
	- [setName](#setname)
	- [setDefault](#setdefault)

</details>

# Other Languages

- [English](./ArgToken-%28EN%29)

# 简介

被 `{{{}}}` 包裹的模板参数。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## default

<details>
	<summary>🌐 展开</summary>

**type**: `string | false`  
预设值。在 [Browser](./Home#browser-compatible) 版本中为只读属性。

```js
// default (print)
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
assert.strictEqual(firstChild.default, false);
```

```js
// default (main)
var {firstChild} = Parser.parse("{{{a}}}");
firstChild.default = "b";
assert.equal(firstChild, "{{{a|b}}}");
```

</details>

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
参数名，只读。

```js
// name
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
assert.strictEqual(firstChild.name, "a");
```

```js
// name (main)
var {firstChild} = Parser.parse("{{{a}}}"),
	argName = firstChild.firstChild;
argName.replaceChildren("b");
assert.strictEqual(firstChild.name, "b");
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
var noinclude = Parser.parse("<ref>{{{a|b}}}</ref>").querySelector("arg"),
	include = Parser.parse("{{{a|b|c}}}", true).firstChild;
assert.equal(noinclude, "{{{a|b}}}");
assert.deepStrictEqual(noinclude.lint(), [
	{
		rule: "no-arg",
		severity: "warning",
		message: "unexpected template argument",
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		suggestions: [
			{
				desc: "expand",
				range: [5, 14],
				text: "b",
			},
		],
	},
	{
		rule: "arg-in-ext",
		severity: "warning",
		message: "template argument inside an extension tag",
		startLine: 0,
		startCol: 5,
		startIndex: 5,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
	},
]);
assert.equal(include, "{{{a|b|c}}}");
assert.deepStrictEqual(include.lint(), [
	{
		rule: "no-ignored",
		severity: "error",
		message: "invisible content inside triple braces",
		startLine: 0,
		startCol: 6,
		startIndex: 6,
		endLine: 0,
		endCol: 8,
		endIndex: 8,
		suggestions: [
			{
				desc: "remove",
				range: [6, 8],
				text: "",
			},
			{
				desc: "escape",
				range: [6, 7],
				text: "{{!}}",
			},
		],
	},
]);
```

</details>

## json

<details>
	<summary>🌐 展开</summary>

将语法树保存为 JSON。

```js
// json (print)
var {lastChild} = Parser.parse(" {{{a}}}");
assert.deepStrictEqual(lastChild.json(), {
	range: [1, 8],
	type: "arg",
	name: "a",
	default: false,
	childNodes: [
		{
			range: [4, 5],
			type: "arg-name",
			childNodes: [
				{
					range: [4, 5],
					data: "a",
				},
			],
		},
	],
});
```

</details>

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## removeRedundant

<details>
	<summary>展开</summary>

移除无效部分。

```js
// removeRedundant (main)
var {firstChild} = Parser.parse("{{{a|b|c}}}");
assert.equal(firstChild, "{{{a|b|c}}}");
firstChild.removeRedundant();
assert.equal(firstChild, "{{{a|b}}}");
```

</details>

## setName

<details>
	<summary>展开</summary>

**param**: `string` 新参数名  
设置参数名。

```js
// setName (main)
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
firstChild.setName("b");
assert.equal(firstChild, "{{{b}}}");
```

</details>

## setDefault

<details>
	<summary>展开</summary>

**param**: `string` 新预设值  
设置预设值预设值。

```js
// setDefault (main)
var {firstChild} = Parser.parse("{{{a}}}");
assert.equal(firstChild, "{{{a}}}");
firstChild.setDefault("b");
assert.equal(firstChild, "{{{a|b}}}");
```

</details>
