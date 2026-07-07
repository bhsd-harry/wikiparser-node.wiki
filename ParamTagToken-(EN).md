- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from MultiLineToken](#inherited-properties-from-multilinetoken)
	- [name ✅](#name)
- [Methods](#methods)
	- [Inherited methods from MultiLineToken](#inherited-methods-from-multilinetoken)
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

- [简体中文](./ParamTagToken)

# Introduction

Content of extension tags that specify parameters line by line, used for the `<dynamicpagelist>` or `<inputbox>` tag. This class inherits all the properties and methods of the [MultiLineToken](./MultiLineToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## Inherited properties from [MultiLineToken](./MultiLineToken-%28EN%29)

- [type ✅](./MultiLineToken-%28EN%29#type)

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Name of the extension tag in lowercase, read-only.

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

## Inherited methods from [MultiLineToken](./MultiLineToken-%28EN%29)

- [print 🌐](./MultiLineToken-%28EN%29#print)

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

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
	<summary>✅ Expand</summary>

*version added: 1.45.0*

**returns**: [`[string, ParamLineToken[]][]`](./ParamLineToken-%28EN%29)  
Get duplicate parameters.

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
	<summary>✅ Expand</summary>

*version added: 1.45.0*

**returns**: `Set<string>`  
Get all parameter keys.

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
	<summary>✅ Expand</summary>

*version added: 1.45.0*

**param**: `string` parameter key  
**returns**: [`ParamLineToken[]`](./ParamLineToken-%28EN%29)  
Get specified parameters.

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
	<summary>Expand</summary>

*version added: 1.45.0*

**param**: `string` parameter key  
**returns**: `string[]`  
Get specified parameter values.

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
	<summary>Expand</summary>

*version added: 1.45.0*

**returns**: `number`  
Get the number of duplicate parameters.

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
	<summary>Expand</summary>

*version added: 1.45.0*

**param**: `string` parameter key  
**returns**: `boolean`  
Whether the node has specified parameter.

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
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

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
	<summary>Expand</summary>

*version added: 1.45.0*

**param**: `string` parameter key  
**param**: `string` parameter value  
Insert a new parameter.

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
	<summary>Expand</summary>

*version added: 1.45.0*

**param**: `string` parameter key  
Remove specified parameter.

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
	<summary>Expand</summary>

*version added: 1.45.0*

**param**: `string` parameter key  
**param**: `string` parameter value  
Set specified parameter value.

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
