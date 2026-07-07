<details>
	<summary>目录</summary>

- [简介](#简介)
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

- [English](./TranscludeToken-%28EN%29)

# 简介

模板或魔术字。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## modifier

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
`subst` 和 `safesubst` 等，包含 `:`，只读。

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
	<summary>✅ 展开</summary>

**type**: `string`  
模板名（含名字空间）或魔术字，只读。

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
	<summary>✅ 展开</summary>

*加入的版本：1.21.0*

**type**: `string | undefined`  
模块名（含名字空间），只读。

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
	<summary>✅ 展开</summary>

*加入的版本：1.21.2*

**type**: `string | undefined`  
模块函数名，只读。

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
	<summary>展开</summary>

*加入的版本：1.36.0*

**type**: `number`  
匿名参数的个数，只读。

```js
// anonCount (main)
var {firstChild} = Parser.parse("{{a|b|1=b}}");
assert.equal(firstChild, "{{a|b|1=b}}");
assert.strictEqual(firstChild.anonCount, 1);
```

</details>

## duplication

<details>
	<summary>展开</summary>

**type**: `boolean`  
是否存在重复参数。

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
	<summary>✅ 展开</summary>

**param**: `string` 引用修饰符  
设置引用修饰符。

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
	<summary>✅ 展开</summary>

**returns**: `boolean`  
是否是模板或模块。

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
	<summary>✅ 展开</summary>

**returns**: [`LintError[]`](./types#linterror)  
报告潜在语法错误。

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
	<summary>展开</summary>

**returns**: [`ParameterToken[]`](./ParameterToken)  
获取所有参数。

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
	<summary>展开</summary>

**returns**: [`ParameterToken[]`](./ParameterToken)  
获取所有匿名参数。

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
	<summary>✅ 展开</summary>

**param**: `string | number` 参数名  
**returns**: [`Set<ParameterToken>`](./ParameterToken)  
获取指定参数。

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
	<summary>✅ 展开</summary>

**returns**: [`[string, ParameterToken[]][]`](./ParameterToken-%28EN%29)  
获取重名参数。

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
	<summary>✅ 展开</summary>

**returns**: [`Token[]`](./Token)  
对特定魔术字获取可能的取值。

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
	<summary>展开</summary>

*加入的版本：1.16.4*

**returns**: `[string, string]`  
获取模块名和函数名。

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
	<summary>展开</summary>

*加入的版本：1.22.0*

**returns**: [`Frame`](./types#frame)  
获取一个用于 `#invoke` 解析器函数的基本的 JSON [frame 对象](https://www.mediawiki.org/wiki/Extension:Scribunto/Lua_reference_manual#frame-object)。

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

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
	<summary>展开</summary>

替换引用。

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
	<summary>展开</summary>

安全的替换引用。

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
	<summary>展开</summary>

**param**: `string | number` 参数名  
**returns**: `boolean`  
是否具有某参数。

```js
// hasArg (main)
var {firstChild} = Parser.parse("{{a|b}}");
assert.equal(firstChild, "{{a|b}}");
assert.ok(firstChild.hasArg(1));
```

</details>

## getArg

<details>
	<summary>展开</summary>

**param**: `string | number` 参数名  
**returns**: [`ParameterToken`](./ParameterToken)  
获取生效的指定参数。

```js
// getArg (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.strictEqual(firstChild.getArg(1), firstChild.lastChild);
```

</details>

## removeArg

<details>
	<summary>展开</summary>

**param**: `string | number` 参数名  
移除指定参数。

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
	<summary>展开</summary>

**returns**: `string[]`  
获取所有参数名。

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
	<summary>展开</summary>

**param**: `string | number` 参数名  
**returns**: `string[]`  
获取参数值。

```js
// getValues (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.deepStrictEqual(firstChild.getValues(1), ["b", "c"]);
```

</details>

## getValue

<details>
	<summary>展开</summary>

**param**: `string | number` 参数名  
**returns**: `string`  
获取生效的指定参数值。

```js
// getValue (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.deepStrictEqual(firstChild.getValue(1), "c");
```

</details>

## newAnonArg

<details>
	<summary>展开</summary>

**param**: `string` 参数值  
**param**: `boolean` 是否在添加参数时另起一行  
插入匿名参数。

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
	<summary>展开</summary>

**param**: `string` 参数名  
**param**: `string` 参数值  
**param**: `boolean` 是否在添加参数时另起一行  
设置参数值。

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
	<summary>展开</summary>

将匿名参数改写为命名参数。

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
	<summary>展开</summary>

**param**: `string` 模板名  
替换模板名。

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
	<summary>展开</summary>

**param**: `string` 模块名  
替换模块名。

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
	<summary>展开</summary>

**param**: `string` 模块函数名  
替换模块函数。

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
	<summary>展开</summary>

**returns**: `number`  
重复参数计数。

```js
// hasDuplicatedArgs (main)
var {firstChild} = Parser.parse("{{a|b|1=c}}");
assert.equal(firstChild, "{{a|b|1=c}}");
assert.strictEqual(firstChild.hasDuplicatedArgs(), 1);
```

</details>

## fixDuplication

<details>
	<summary>展开</summary>

**returns**: `string[]`  
修复重名参数。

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
	<summary>展开</summary>

**returns**: `this`  
转义模板内的表格。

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
