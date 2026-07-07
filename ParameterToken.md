<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [name ✅](#name)
	- [anon ✅](#anon)
	- [duplicated 🌐](#duplicated)
	- [value](#value)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [json 🌐](#json)
	- [cloneNode](#clonenode)
	- [getValue](#getvalue)
	- [setValue](#setvalue)
	- [rename](#rename)
	- [escape](#escape)

</details>

# Other Languages

- [English](./ParameterToken-%28EN%29)

# 简介

模板或魔术字的参数。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
参数名，只读。

```js
// name
var [anonymous, named] = Parser.parse("{{a|b|c=}}")
	.querySelectorAll("parameter");
assert.equal(anonymous, "b");
assert.equal(named, "c=");
assert.strictEqual(anonymous.name, "1");
assert.strictEqual(named.name, "c");
```

```js
// name (main)
var named = Parser.parse("{{a|b=1}}").querySelector("parameter");
named.firstChild.replaceChildren("c");
assert.strictEqual(named.name, "c");
```

</details>

## anon

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
是否是匿名参数。在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中为只读属性。

```js
// anon
var [anonymous, named] = Parser.parse("{{a|b|c=}}")
	.querySelectorAll("parameter");
assert.equal(anonymous, "b");
assert.equal(named, "c=");
assert.ok(anonymous.anon);
assert.ok(!named.anon);
```

```js
// anon (main)
var [anonymous] = Parser.parse("{{a|b}}").querySelectorAll("parameter");
anonymous.anon = false;
assert.equal(anonymous, "1=b");
```

</details>

## duplicated

<details>
	<summary>🌐 展开</summary>

**type**: `boolean`  
是否是重复参数。在 [Browser](./Home#browser-compatible) 版本中为只读属性。

```js
// duplicated (print)
var root = Parser.parse("{{a|b|1=}}"),
	[anonymous, named] = root.querySelectorAll("parameter");
assert.equal(anonymous, "b");
assert.equal(named, "1=");
assert.ok(anonymous.duplicated);
assert.ok(named.duplicated);
```

```js
// duplicated (main)
var root = Parser.parse("{{a|b|1=}}"),
	[anonymous] = root.querySelectorAll("parameter");
assert.equal(anonymous, "b");
anonymous.duplicated = false;
assert.equal(root, "{{a|b}}");
```

</details>

## value

<details>
	<summary>展开</summary>

**type**: `string`  
参数值。

```js
// value (main)
var [anonymous, named] = Parser.parse("{{a| b | c = 1 }}")
	.querySelectorAll("parameter");
assert.equal(anonymous, " b ");
assert.equal(named, " c = 1 ");
assert.strictEqual(anonymous.value, " b "); // 模板的匿名参数保留首尾的空白字符
assert.strictEqual(named.value, "1"); // 模板的命名参数不保留首尾的空白字符
named.value = " 2 ";
assert.equal(named, " c = 2 "); // setValue方法总是保留空白字符，哪怕会被忽略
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
var parameter = Parser.parse("{{a|http://a.com/index.php?a=1}}")
	.querySelector("parameter");
assert.equal(parameter, "http://a.com/index.php?a=1");
assert.deepStrictEqual(parameter.lint(), [
	{
		rule: "unescaped",
		severity: "error",
		message: "unescaped query string in an anonymous parameter",
		startLine: 0,
		startCol: 28,
		startIndex: 28,
		endLine: 0,
		endCol: 29,
		endIndex: 29,
		fix: {
			range: [28, 29],
			text: "{{=}}",
			desc: "escape",
		},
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
var parameter = Parser.parse("{{a|1=|}}").querySelector("parameter");
assert.equal(parameter, "1=");
assert.deepStrictEqual(parameter.json(), {
	range: [4, 6],
	type: "parameter",
	name: "1",
	anon: false,
	duplicated: true,
	childNodes: [
		{
			range: [4, 5],
			type: "parameter-key",
			childNodes: [
				{
					range: [4, 5],
					data: "1",
				},
			],
		},
		{
			range: [6, 6],
			type: "parameter-value",
			childNodes: [
				{
					range: [6, 6],
					data: "",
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
var [anonymous, named] = Parser.parse("{{a|b|c=}}")
	.querySelectorAll("parameter");
assert.equal(anonymous, "b");
assert.equal(named, "c=");
assert.deepStrictEqual(anonymous.cloneNode(), anonymous);
assert.deepStrictEqual(named.cloneNode(), named);
```

</details>

## getValue

<details>
	<summary>展开</summary>

**returns**: `string`  
获取参数值。

```js
// getValue (main)
var [anonymous, named] = Parser.parse("{{a| b | c = 1 }}")
	.querySelectorAll("parameter");
assert.equal(anonymous, " b ");
assert.equal(named, " c = 1 ");
assert.strictEqual(anonymous.getValue(), " b "); // 模板的匿名参数保留首尾的空白字符
assert.strictEqual(named.getValue(), "1"); // 模板的命名参数不保留首尾的空白字符
```

</details>

## setValue

<details>
	<summary>展开</summary>

**param**: `string` 参数值  
设置参数值。

```js
// setValue (main)
var parameter = Parser.parse("{{a|b=1}}").querySelector("parameter");
assert.equal(parameter, "b=1");
parameter.setValue(" 2 ");
assert.equal(parameter, "b= 2 "); // setValue方法总是保留空白字符，哪怕会被忽略
```

</details>

## rename

<details>
	<summary>展开</summary>

**param**: `string` 新参数名  
修改参数名。

```js
// rename (main)
var parameter = Parser.parse("{{a|b=1}}").querySelector("parameter");
assert.equal(parameter, "b=1");
parameter.rename("c");
assert.equal(parameter, "c=1");
```

</details>

## escape

<details>
	<summary>展开</summary>

*加入的版本：1.1.4*

转义参数值中的 `=`。

```js
// escape (main)
var parameter = Parser.parse("{{a|1=b=c}}").querySelector("parameter");
assert.equal(parameter, "1=b=c");
parameter.escape();
assert.equal(parameter, "1=b{{=}}c");
```

</details>
