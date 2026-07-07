<details>
	<summary>Table of Contents</summary>

- [Introduction](#introduction)
- [Properties](#properties)
	- [modifier ✅](#modifier)
	- [name ✅](#name)
	- [module ✅](#module)
	- [function ✅](#function)
	- [anonCount](#anoncount)
	- [duplication](#duplication)
- [Methods](#methods)
	- [setModifier ✅](#setmodifier)
	- [isTemplate ✅](#istemplate)
	- [lint ✅](#lint)
	- [getAllArgs](#getallargs)
	- [getAnonArgs](#getanonargs)
	- [getArgs ✅](#getargs)
	- [getDuplicatedArgs ✅](#getduplicatedargs)
	- [getPossibleValues ✅](#getpossiblevalues)
	- [getModule](#getmodule)
	- [getFrame](#getframe)
	- [cloneNode](#clonenode)
	- [subst](#subst)
	- [safesubst](#safesubst)
	- [hasArg](#hasarg)
	- [getArg](#getarg)
	- [removeArg](#removearg)
	- [getKeys](#getkeys)
	- [getValues](#getvalues)
	- [getValue](#getvalue)
	- [newAnonArg](#newanonarg)
	- [setValue](#setvalue)
	- [anonToNamed](#anontonamed)
	- [replaceTemplate](#replacetemplate)
	- [replaceModule](#replacemodule)
	- [replaceFunction](#replacefunction)
	- [hasDuplicatedArgs](#hasduplicatedargs)
	- [fixDuplication](#fixduplication)
	- [escapeTables](#escapetables)

</details>

# Other Languages

- [简体中文](./TranscludeToken)

# Introduction

Template or magic word. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## modifier

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Modifier of magic word, such as `subst` and `safesubst`, containing `:`, read-only.

```js
// modifier
var magicWord = Parser
	.parse("<includeonly>{{subst:REVISIONUSER}}</includeonly>", true)
	.querySelector("magic-word");
assert.equal(magicWord, "{{subst:REVISIONUSER}}");
assert.strictEqual(magicWord.modifier, "subst:");
```

</details>

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Name of template (with namespace) or magic word, read-only.

```js
// name
var {firstChild, lastChild} = Parser.parse("{{a}}{{!}}");
assert.equal(firstChild, "{{a}}");
assert.equal(lastChild, "{{!}}");
assert.strictEqual(firstChild.name, "Template:A");
assert.strictEqual(lastChild.name, "!");
```

```js
// name (main)
var {firstChild} = Parser.parse("{{a}}");
firstChild.firstChild.setText("b", 0);
assert.strictEqual(firstChild.name, "Template:B");
```

</details>

## module

<details>
	<summary>✅ Expand</summary>

*version added: 1.21.0*

**type**: `string | undefined`  
Name of module (with namespace), read-only.

```js
// module
var {firstChild, lastChild} = Parser.parse("{{#invoke:a|b}}{{c}}");
assert.equal(firstChild, "{{#invoke:a|b}}");
assert.equal(lastChild, "{{c}}");
assert.strictEqual(firstChild.module, "Module:A");
assert.strictEqual(lastChild.module, undefined);
firstChild.childNodes[1].setText("b", 0);
assert.strictEqual(firstChild.module, "Module:B");
```

</details>

## function

<details>
	<summary>✅ Expand</summary>

*version added: 1.21.2*

**type**: `string | undefined`  
Name of module function, read-only.

```js
// function
var {firstChild, lastChild} = Parser.parse("{{#invoke:a|b}}{{c}}");
assert.equal(firstChild, "{{#invoke:a|b}}");
assert.equal(lastChild, "{{c}}");
assert.strictEqual(firstChild.function, "b");
assert.strictEqual(lastChild.function, undefined);
firstChild.childNodes[2].setText("a", 0);
assert.strictEqual(firstChild.function, "a");
```

</details>

## anonCount

<details>
	<summary>Expand</summary>

*version added: 1.36.0*

**type**: `number`  
Number of anonymous parameters, read-only.

```js
// anonCount (main)
var {firstChild} = Parser.parse("{{a|b|1=b}}");
assert.equal(firstChild, "{{a|b|1=b}}");
assert.strictEqual(firstChild.anonCount, 1);
```

</details>

## duplication

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether there are duplicate parameters, read-only.

```js
// duplication (main)
var {firstChild} = Parser.parse("{{a|b|1=b}}");
assert.equal(firstChild, "{{a|b|1=b}}");
assert.ok(firstChild.duplication);
```

</details>

# Methods

## setModifier

<details>
	<summary>✅ Expand</summary>

**param**: `string` Modifier of transclusion  
Set modifier of transclusion.

```js
// setModifier
var {firstChild} = Parser.parse("{{a}}");
assert.equal(firstChild, "{{a}}");
firstChild.setModifier("subst:");
assert.equal(firstChild, "{{subst:a}}");
```

</details>

## isTemplate

<details>
	<summary>✅ Expand</summary>

**returns**: `boolean`  
Whether is template / module or not.

```js
// isTemplate
var {firstChild, lastChild} = Parser.parse("{{a}}{{!}}");
assert.equal(firstChild, "{{a}}");
assert.equal(lastChild, "{{!}}");
assert.ok(firstChild.isTemplate());
assert.ok(!lastChild.isTemplate());
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var [a, b] = Parser.parse("{{#invoke:[a]}}{{#invoke:b#b|b|b=1|b=2}}")
	.querySelectorAll("magic-word");
assert.equal(a, "{{#invoke:[a]}}");
assert.equal(b, "{{#invoke:b#b|b|b=1|b=2}}");
assert.deepStrictEqual(a.lint(), [
	{
		rule: "invalid-invoke",
		severity: "error",
		message: "invalid Scribunto module name",
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 13,
		endIndex: 13,
	},
	{
		rule: "invalid-invoke",
		severity: "error",
		message: "missing Scribunto module function name",
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 15,
		endIndex: 15,
	},
]);
assert.deepStrictEqual(b.lint(), [
	{
		rule: "no-ignored",
		severity: "warning",
		message: "useless fragment",
		startLine: 0,
		startCol: 25,
		startIndex: 25,
		endLine: 0,
		endCol: 28,
		endIndex: 28,
		suggestions: [
			{
				range: [26, 28],
				text: "",
				desc: "remove",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "duplicate template parameter",
		startLine: 0,
		startCol: 31,
		startIndex: 31,
		endLine: 0,
		endCol: 34,
		endIndex: 34,
		suggestions: [
			{
				desc: "remove",
				range: [30, 34],
				text: "",
			},
		],
	},
	{
		rule: "no-duplicate",
		severity: "error",
		message: "duplicate template parameter",
		startLine: 0,
		startCol: 35,
		startIndex: 35,
		endLine: 0,
		endCol: 38,
		endIndex: 38,
		suggestions: [
			{
				desc: "remove",
				range: [34, 38],
				text: "",
			},
		],
	},
]);
```

</details>

## getAllArgs

<details>
	<summary>Expand</summary>

**returns**: [`ParameterToken[]`](./ParameterToken-%28EN%29)  
Get all parameters.

```js
// getAllArgs (main)
var {firstChild} = Parser.parse("{{a|b|c=1}}");
assert.equal(firstChild, "{{a|b|c=1}}");
assert.deepStrictEqual(
	firstChild.getAllArgs(),
	firstChild.querySelectorAll("parameter"),
);
```

</details>

## getAnonArgs

<details>
	<summary>Expand</summary>

**returns**: [`ParameterToken[]`](./ParameterToken-%28EN%29)  
Get all anonymous parameters.

```js
// getAnonArgs (main)
var {firstChild} = Parser.parse("{{a|b|c=1}}");
assert.equal(firstChild, "{{a|b|c=1}}");
assert.deepStrictEqual(
	firstChild.getAnonArgs(),
	[firstChild.querySelector("parameter")],
);
```

</details>

## getArgs

<details>
	<summary>✅ Expand</summary>

**param**: `string | number` Name of parameter  
**returns**: [`Set<ParameterToken>`](./ParameterToken-%28EN%29)  
Get specified parameters.

```js
// getArgs
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.deepStrictEqual(
	firstChild.getArgs(1),
	new Set(firstChild.querySelectorAll("parameter")),
);
```

</details>

## getDuplicatedArgs

<details>
	<summary>✅ Expand</summary>

**returns**: [`[string, ParameterToken[]][]`](./ParameterToken-%28EN%29)  
Get duplicate parameters.

```js
// getDuplicatedArgs
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.deepStrictEqual(
	firstChild.getDuplicatedArgs(),
	[["1", firstChild.querySelectorAll("parameter")]],
);
```

</details>

## getPossibleValues

<details>
	<summary>✅ Expand</summary>

**returns**: [`Token[]`](./Token-%28EN%29)  
Get possible values for specific magic word.

```js
// getPossibleValues
var {firstChild} = Parser.parse("{{#if:a|b|c}}"),
	{childNodes: [, a, b, c]} = firstChild;
assert.equal(firstChild, "{{#if:a|b|c}}");
assert.equal(a, "a");
assert.equal(b, "b");
assert.equal(c, "c");
assert.deepStrictEqual(
	firstChild.getPossibleValues(),
	[b.lastChild, c.lastChild],
);
```

</details>

## getModule

<details>
	<summary>Expand</summary>

*version added: 1.16.4*

**returns**: `[string, string]`  
Get the module name and the function name.

```js
// getModule (main)
var {firstChild} = Parser.parse("{{#invoke:a|b}}");
assert.equal(firstChild, "{{#invoke:a|b}}");
assert.deepStrictEqual(
	firstChild.getModule(),
	["Module:A", "b"],
);
```

</details>

## getFrame

<details>
	<summary>Expand</summary>

*version added: 1.22.0*

**returns**: [`Frame`](./types-%28EN%29#frame)  
Get a basic JSON [frame object](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#frame-object) for the `#invoke` parser function.

```js
// getFrame (main)
var {firstChild} = Parser.parse("{{#invoke:a a|b|c|1=d}}");
assert.equal(firstChild, "{{#invoke:a a|b|c|1=d}}");
assert.deepStrictEqual(
	firstChild.getFrame(),
	{
		args: {1: "d"},
		parent: undefined,
		title: "Module:A a",
	},
);
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild, lastChild} = Parser.parse("{{a}}{{!}}");
assert.equal(firstChild, "{{a}}");
assert.equal(lastChild, "{{!}}");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>

## subst

<details>
	<summary>Expand</summary>

Substitution.

```js
// subst (main)
var {firstChild} = Parser.parse("{{a}}");
assert.equal(firstChild, "{{a}}");
firstChild.subst();
assert.equal(firstChild, "{{subst:a}}");
```

</details>

## safesubst

<details>
	<summary>Expand</summary>

Safe substitution.

```js
// safesubst (main)
var {firstChild} = Parser.parse("{{a}}");
assert.equal(firstChild, "{{a}}");
firstChild.safesubst();
assert.equal(firstChild, "{{safesubst:a}}");
```

</details>

## hasArg

<details>
	<summary>Expand</summary>

**param**: `string | number` Name of parameter  
**returns**: `boolean`  
Whether the node has specified parameter.

```js
// hasArg (main)
var {firstChild} = Parser.parse("{{a|b}}");
assert.equal(firstChild, "{{a|b}}");
assert.ok(firstChild.hasArg(1));
```

</details>

## getArg

<details>
	<summary>Expand</summary>

**param**: `string | number` Name of parameter  
**returns**: [`ParameterToken`](./ParameterToken-%28EN%29)  
Get specified parameter.

```js
// getArg (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.strictEqual(firstChild.getArg(1), firstChild.lastChild);
```

</details>

## removeArg

<details>
	<summary>Expand</summary>

**param**: `string | number` Name of parameter  
Remove specified parameter.

```js
// removeArg (main)
var {firstChild} = Parser.parse("{{a|b|c}}");
assert.equal(firstChild, "{{a|b|c}}");
firstChild.removeArg(1);
assert.equal(firstChild, "{{a|2=c}}");
```

</details>

## getKeys

<details>
	<summary>Expand</summary>

**returns**: `string[]`  
Get all parameter names.

```js
// getKeys (main)
var {firstChild} = Parser.parse("{{a|b|c=1}}");
assert.equal(firstChild, "{{a|b|c=1}}");
assert.deepStrictEqual(firstChild.getKeys(), ["1", "c"]);
firstChild.lastChild.firstChild.setText("d", 0);
assert.deepStrictEqual(firstChild.getKeys(), ["1", "d"]);
```

</details>

## getValues

<details>
	<summary>Expand</summary>

**param**: `string | number` Name of parameter  
**returns**: `string[]`  
Get specified parameter values.

```js
// getValues (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.deepStrictEqual(firstChild.getValues(1), ["b", "c"]);
```

</details>

## getValue

<details>
	<summary>Expand</summary>

**param**: `string | number` Name of parameter  
**returns**: `string`  
Get effective value of the specified parameter.

```js
// getValue (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.deepStrictEqual(firstChild.getValue(1), "c");
```

</details>

## newAnonArg

<details>
	<summary>Expand</summary>

**param**: `string` Parameter value  
**param**: `boolean` Whether to append the new parameter on a new line  
Insert anonymous parameter.

```js
// newAnonArg (main)
var {firstChild} = Parser.parse("{{a}}");
assert.equal(firstChild, "{{a}}");
firstChild.newAnonArg("b");
firstChild.newAnonArg("c", true);
firstChild.setValue("d", "");
firstChild.newAnonArg("e", true);
assert.equal(firstChild, "{{a|b|c|d=\n|e}}");
({firstChild} = Parser.parse("{{#if:x}}"));
assert.equal(firstChild, "{{#if:x}}");
firstChild.newAnonArg("y", true);
assert.equal(firstChild, "{{#if:x\n|y}}");
```

</details>

## setValue

<details>
	<summary>Expand</summary>

**param**: `string` Name of parameter  
**param**: `string` Parameter value  
**param**: `boolean` Whether to append the new parameter on a new line  
Set specified parameter value.

```js
// setValue (main)
var {firstChild} = Parser.parse("{{a|b}}");
assert.equal(firstChild, "{{a|b}}");
firstChild.setValue("1", "c");
firstChild.setValue("2", "d", true);
firstChild.setValue("e", "", true);
assert.equal(firstChild, "{{a|c|2=d\n|e=}}");
```

</details>

## anonToNamed

<details>
	<summary>Expand</summary>

Convert anonymous parameters to named parameters.

```js
// anonToNamed (main)
var {firstChild} = Parser.parse("{{a|b|c}}");
assert.equal(firstChild, "{{a|b|c}}");
firstChild.anonToNamed();
assert.equal(firstChild, "{{a|1=b|2=c}}");
```

</details>

## replaceTemplate

<details>
	<summary>Expand</summary>

**param**: `string` Template name  
Rename template.

```js
// replaceTemplate (main)
var {firstChild} = Parser.parse("{{a}}");
assert.equal(firstChild, "{{a}}");
firstChild.replaceTemplate("b");
assert.equal(firstChild, "{{b}}");
```

</details>

## replaceModule

<details>
	<summary>Expand</summary>

**param**: `string` Module name  
Rename module.

```js
// replaceModule (main)
var {firstChild} = Parser.parse("{{#invoke:a|b}}");
assert.equal(firstChild, "{{#invoke:a|b}}");
firstChild.replaceModule("c");
assert.equal(firstChild, "{{#invoke:c|b}}");
```

</details>

## replaceFunction

<details>
	<summary>Expand</summary>

**param**: `string` Function name  
Rename module function.

```js
// replaceFunction (main)
var {firstChild} = Parser.parse("{{#invoke:a|b}}");
assert.equal(firstChild, "{{#invoke:a|b}}");
firstChild.replaceFunction("c");
assert.equal(firstChild, "{{#invoke:a|c}}");
```

</details>

## hasDuplicatedArgs

<details>
	<summary>Expand</summary>

**returns**: `number`  
Get the number of duplicate parameters.

```js
// hasDuplicatedArgs (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.strictEqual(firstChild.hasDuplicatedArgs(), 1);
```

</details>

## fixDuplication

<details>
	<summary>Expand</summary>

**returns**: `string[]`  
Fix duplicate parameters.

```js
// fixDuplication (main)
var {firstChild} = Parser.parse("{{a|b|1=b|1=}}");
assert.equal(firstChild, "{{a|b|1=b|1=}}");
firstChild.fixDuplication();
assert.equal(firstChild, "{{a|b}}");
```

</details>

## escapeTables

<details>
	<summary>Expand</summary>

**returns**: `this`  
Escape tables in template.

```js
// escapeTables (main)
var root = Parser.parse("{{a|\n{|\n|-\n|rowspan=2|d\n|}\n}}"),
	{firstChild} = root;
assert.equal(firstChild, "{{a|\n{|\n|-\n|rowspan=2|d\n|}\n}}");
assert.strictEqual(firstChild.length, 7);
firstChild.escapeTables();
assert.equal(
	root,
	"{{a|\n{{{!}}\n{{!}}-\n{{!}}rowspan{{=}}2{{!}}d\n{{!}}}\n}}",
);
assert.strictEqual(root.firstChild.length, 2);
```

</details>
