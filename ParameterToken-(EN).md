<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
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

- [简体中文](./ParameterToken)

# Introduction

Parameters of a template or magic word. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Name of the parameter, read-only.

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
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the parameter is anonymous. Read-only in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.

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
	<summary>🌐 Expand</summary>

**type**: `boolean`  
Whether the parameter is duplicated. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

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
	<summary>Expand</summary>

**type**: `string`  
Value of the parameter.

```js
// value (main)
var [anonymous, named] = Parser.parse("{{a| b | c = 1 }}")
	.querySelectorAll("parameter");
assert.equal(anonymous, " b ");
assert.equal(named, " c = 1 ");
// anonymous parameters preserve whitespace at the beginning and end
assert.strictEqual(anonymous.value, " b ");
// named parameters do not preserve whitespace at the beginning and end
assert.strictEqual(named.value, "1");
named.value = " 2 ";
// setValue always preserves whitespace, even if it is ignored
assert.equal(named, " c = 2 ");
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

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
	<summary>🌐 Expand</summary>

Save the syntax tree as JSON.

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
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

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
	<summary>Expand</summary>

**returns**: `string`  
Get the value of the parameter.

```js
// getValue (main)
var [anonymous, named] = Parser.parse("{{a| b | c = 1 }}")
	.querySelectorAll("parameter");
assert.equal(anonymous, " b ");
assert.equal(named, " c = 1 ");
// anonymous parameters preserve whitespace at the beginning and end
assert.strictEqual(anonymous.getValue(), " b ");
// named parameters do not preserve whitespace at the beginning and end
assert.strictEqual(named.getValue(), "1");
```

</details>

## setValue

<details>
	<summary>Expand</summary>

**param**: `string` new value  
Set the value of the parameter.

```js
// setValue (main)
var parameter = Parser.parse("{{a|b=1}}").querySelector("parameter");
assert.equal(parameter, "b=1");
parameter.setValue(" 2 ");
// setValue always preserves whitespace, even if it is ignored
assert.equal(parameter, "b= 2 ");
```

</details>

## rename

<details>
	<summary>Expand</summary>

**param**: `string` new name  
Rename the parameter.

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
	<summary>Expand</summary>

*version added: 1.1.4*

Escape `=` in the value of the parameter.

```js
// escape (main)
var parameter = Parser.parse("{{a|1=b=c}}").querySelector("parameter");
assert.equal(parameter, "1=b=c");
parameter.escape();
assert.equal(parameter, "1=b{{=}}c");
```

</details>
