- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from MultiLineToken](#inherited-properties-from-multilinetoken)
- [Methods](#methods)
	- [Inherited methods from MultiLineToken](#inherited-methods-from-multilinetoken)
	- [cloneNode](#clonenode)
	- [lint ✅](#lint)

# Other Languages

- [简体中文](./ParamTagToken)

# Introduction

Content of extension tags that specify parameters line by line, used for the `<dynamicpagelist>` tag. This class inherits all the properties and methods of the [MultiLineToken](./MultiLineToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## Inherited properties from [MultiLineToken](./MultiLineToken-%28EN%29)

- [type ✅](./MultiLineToken-%28EN%29#type)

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
} = Parser.parse('<dynamicpagelist>category = A</dynamicpagelist>');
assert.equal(lastChild, 'category = A');
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild: {lastChild}} = Parser.parse(`<dynamicpagelist>
category=<nowiki>a</nowiki>
</dynamicpagelist>`);
assert.equal(lastChild, '\ncategory=<nowiki>a</nowiki>\n');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'invalid parameter of <dynamicpagelist>',
		startLine: 1,
		startCol: 0,
		startIndex: 18,
		endLine: 1,
		endCol: 27,
		endIndex: 45,
	},
]);

({firstChild: {lastChild}} = Parser.parse(`<inputbox>
[type=create]
# {{template}}
</inputbox>`));
assert.equal(lastChild, '\n[type=create]\n# {{template}}\n');
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'invalid parameter of <inputbox>',
		startLine: 1,
		startCol: 0,
		startIndex: 11,
		endLine: 1,
		endCol: 13,
		endIndex: 24,
		suggestions: [
			{
				desc: 'remove',
				range: [11, 24],
				text: '',
			},
		],
	},
	{
		rule: 'no-ignored',
		severity: 'error',
		message: 'invalid parameter of <inputbox>',
		startLine: 2,
		startCol: 0,
		startIndex: 25,
		endLine: 2,
		endCol: 14,
		endIndex: 39,
		suggestions: [
			{
				desc: 'remove',
				range: [25, 39],
				text: '',
			},
		],
	},
]);
```

</details>
