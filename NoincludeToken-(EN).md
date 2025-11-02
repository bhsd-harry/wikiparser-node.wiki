- [Introduction](#introduction)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./NoincludeToken)

# Introduction

`<noinclude>` when not transcluded, and `<includeonly>` or `<onlyinclude>` when transcluded. This class inherits all the properties and methods of the [NowikiBaseToken](./NowikiBaseToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse('<noinclude foo/>');
assert.equal(firstChild, '<noinclude foo/>');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'no-ignored',
		severity: 'warning',
		message: 'useless attribute',
		startLine: 0,
		startCol: 10,
		startIndex: 10,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		suggestions: [
			{
				desc: 'remove',
				range: [10, 14],
				text: '',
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
var {firstChild} = Parser.parse('</noinclude>');
assert.equal(firstChild, '</noinclude>');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>
