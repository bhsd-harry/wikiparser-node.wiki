- [Introduction](#introduction)
- [Properties](#properties)
	- [bold ✅](#bold)
	- [italic ✅](#italic)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./QuoteToken)

# Introduction

Single quotes (italic or bold).

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## bold

<details>
	<summary>✅ Expand</summary>

*version added：1.3.9*

**type**: `boolean`  
Whether it is bold.

```js
// bold
var {firstChild} = Parser.parse("'''");
assert(firstChild.bold);
```

</details>

## italic

<details>
	<summary>✅ Expand</summary>

*version added：1.3.9*

**type**: `boolean`  
Whether it is italic.

```js
// italic
var {firstChild} = Parser.parse("''");
assert(firstChild.italic);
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
var {lastChild} = Parser.parse("''''");
assert.equal(lastChild, "'''");
assert.deepStrictEqual(lastChild.lint(), [
	{
		rule: 'lonely-apos',
		severity: 'error',
		message: `lonely "'"`,
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 1,
		endIndex: 1,
		suggestions: [
			{
				desc: 'escape',
				range: [0, 1],
				text: '&apos;',
			},
		],
	},
]);
```

</details>

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse("''");
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>
