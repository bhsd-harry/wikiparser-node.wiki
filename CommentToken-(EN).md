- [Introduction](#introduction)
- [Properties](#properties)
	- [closed ✅](#closed)
	- [innerText ✅](#innertext)
	- [hidden](#hidden)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./CommentToken)

# Introduction

HTML comment. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## closed

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the comment is closed.

```js
// closed
var {firstChild} = Parser.parse('<!--');
assert.equal(firstChild, '<!--');
assert.ok(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, '<!---->');
```

</details>

## innerText

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The text content of the comment.

```js
// innerText
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert.strictEqual(firstChild.innerText, 'a');
```

```js
// innerText (main)
var {firstChild} = Parser.parse('<!--a-->');
firstChild.innerText = 'b';
assert.equal(firstChild, '<!--b-->');
```

</details>

## hidden

<details>
	<summary>Expand</summary>

**type**: `true`  
CommentToken is invisible, read-only.

```js
// hidden (main)
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert.ok(firstChild.hidden);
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
var {firstChild} = Parser.parse('<!--');
assert.equal(firstChild, '<!--');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'unclosed-comment',
		severity: 'warning',
		message: 'unclosed HTML comment',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 4,
		endIndex: 4,
		suggestions: [
			{
				range: [4, 4],
				text: '-->',
				desc: 'close',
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
var {firstChild, lastChild} = Parser.parse('<!--a--><!--b'),
	closed = firstChild.cloneNode(),
	open = lastChild.cloneNode();
assert.equal(firstChild, '<!--a-->');
assert.equal(closed, '<!--a-->');
assert.equal(lastChild, '<!--b');
assert.equal(open, '<!--b');
assert.deepStrictEqual(closed, firstChild);
assert.deepStrictEqual(open, lastChild);
```

</details>
