- [简介](#简介)
- [Properties](#properties)
	- [从 MultiLineToken 继承的属性](#从-multilinetoken-继承的属性)
	- [name ✅](#name)
- [Methods](#methods)
	- [从 MultiLineToken 继承的方法](#从-multilinetoken-继承的方法)
	- [cloneNode](#clonenode)
	- [getDuplicatedParams ✅](#getduplicatedparams)
	- [getKeys ✅](#getkeys)
	- [getParams ✅](#getparams)
	- [getValues](#getvalues)
	- [hasDuplicatedParams](#hasduplicatedparams)
	- [hasParam](#hasparam)
	- [lint ✅](#lint)
	- [newParam](#newparam)
	- [removeParams](#removeparams)
	- [setValue](#setvalue)

# Other Languages

- [English](./ParamTagToken-%28EN%29)

# 简介

逐行指定参数的扩展标签内容，用于 `<dynamicpagelist>` 或 `<inputbox>` 标签。这个类继承了 [MultiLineToken](./MultiLineToken) 类的全部属性和方法。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## 从 [MultiLineToken](./MultiLineToken) 继承的属性

- [type ✅](./MultiLineToken#type)

## name

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
小写的扩展标签名，只读。

```js
// name
var {
	firstChild: {lastChild},
} = Parser.parse("<inputbox>type=create</inputbox>");
assert.equal(lastChild, "type=create");
assert.strictEqual(lastChild.name, "inputbox");
```

</details>

# Methods

## 从 [MultiLineToken](./MultiLineToken) 继承的方法

- [print 🌐](./MultiLineToken#print)

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {
	firstChild: {lastChild},
} = Parser.parse("<dynamicpagelist>category = A</dynamicpagelist>");
assert.equal(lastChild, "category = A");
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>

## getDuplicatedParams

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.45.0*

**returns**: [`[string, ParamLineToken[]][]`](./ParamLineToken)  
获取重复参数。

```js
// getDuplicatedParams
var {
	firstChild: {lastChild},
} = Parser.parse(`<inputbox>type=create
TYPE = search</inputbox>`);
assert.equal(lastChild, "type=create\nTYPE = search");
assert.deepStrictEqual(
	lastChild.getDuplicatedParams(),
	[["type", lastChild.childNodes]],
);
```

</details>

## getKeys

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.45.0*

**returns**: `Set<string>`  
获取所有参数键。

```js
// getKeys
var {
	firstChild: {lastChild},
} = Parser.parse(`<inputbox>
TYPE        = create
buttonlabel = Create
</inputbox>`);
assert.equal(
	lastChild,
	`
TYPE        = create
buttonlabel = Create
`,
);
assert.deepStrictEqual(lastChild.getKeys(), new Set(["type", "buttonlabel"]));
```

</details>

## getParams

<details>
	<summary>✅ 展开</summary>

*加入的版本：1.45.0*

**param**: `string` 参数键  
**returns**: [`ParamLineToken[]`](./ParamLineToken)  
获取指定参数。

```js
// getParams
var {
		firstChild: {lastChild: inputbox},
	} = Parser.parse(`<inputbox>type=create
TYPE = search</inputbox>`),
	{firstChild, lastChild} = inputbox;
assert.equal(firstChild, "type=create");
assert.equal(lastChild, "TYPE = search");
assert.deepStrictEqual(inputbox.getParams("type"), [firstChild, lastChild]);
```

</details>

## getValues

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**param**: `string` 参数键  
**returns**: `string[]`  
获取参数值。

```js
// getValues (main)
var {
	firstChild: {lastChild},
} = Parser.parse(`<inputbox>type=create
TYPE = search</inputbox>`);
assert.equal(lastChild, "type=create\nTYPE = search");
assert.deepStrictEqual(lastChild.getValues("type"), ["create", "search"]);
```

</details>

## hasDuplicatedParams

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**returns**: `number`  
重复参数计数。

```js
// hasDuplicatedParams (main)
var {
	firstChild: {lastChild},
} = Parser.parse(`<inputbox>type=create
TYPE = search</inputbox>`);
assert.equal(lastChild, "type=create\nTYPE = search");
assert.strictEqual(lastChild.hasDuplicatedParams(), 1);
```

</details>

## hasParam

<details>
	<summary>展开</summary>

**param**: `string` 参数键  
**returns**: `boolean`  
是否具有某参数。

```js
// hasParam (main)
var {
	firstChild: {lastChild},
} = Parser.parse("<inputbox>TYPE = create</inputbox>");
assert.equal(lastChild, "TYPE = create");
assert.ok(lastChild.hasParam("type"));
```

</details>

## lint

<details>
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

```js
// lint
var {
	firstChild: {lastChild},
} = Parser.parse(`<inputbox>type=create
TYPE = search</inputbox>`);
assert.equal(lastChild, "type=create\nTYPE = search");
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: "no-duplicate",
		severity: "error",
		message: "duplicate parameter of <inputbox>",
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 21,
		endIndex: 21,
		suggestions: [
			{
				desc: "remove",
				range: [10, 21],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "duplicate parameter of <inputbox>",
		startLine: 1,
		startCol: 0,
		startIndex: 22,
		endLine: 1,
		endCol: 13,
		endIndex: 35,
		suggestions: [
			{
				desc: "remove",
				range: [21, 35],
				text: "",
			},
		],
	},
]);
```

</details>

## newParam

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**param**: `string` 参数键  
**param**: `string` 参数值  
插入新参数。

```js
// newParam (main)
var {
	firstChild: {lastChild},
} = Parser.parse("<dynamicpagelist>category = A</dynamicpagelist>");
assert.equal(lastChild, "category = A");
lastChild.newParam("count", "5");
assert.equal(lastChild, "category = A\ncount=5");
```

</details>

## removeParams

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**param**: `string` 参数键  
移除指定参数。

```js
// removeParams (main)
var {
	firstChild: {lastChild},
} = Parser.parse(`<inputbox>type=create
TYPE = search</inputbox>`);
assert.equal(lastChild, "type=create\nTYPE = search");
lastChild.removeParams("type");
assert.equal(lastChild, "");
```

</details>

## setValue

<details>
	<summary>展开</summary>

*加入的版本：1.45.0*

**param**: `string` 参数键  
**param**: `string` 参数值  
设置参数值。

```js
// setValue (main)
var {
	firstChild: {lastChild},
} = Parser.parse("<inputbox>TYPE = create</inputbox>");
assert.equal(lastChild, "TYPE = create");
lastChild.setValue("type", "search");
assert.equal(lastChild, "TYPE =search");
lastChild.setValue("buttonlabel", "Search");
assert.equal(lastChild, "TYPE =search\nbuttonlabel=Search");
```

</details>
