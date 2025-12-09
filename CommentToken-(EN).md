- [Introduction](#introduction)
- [Properties](#properties)
	- [closed ✅](#closed)
	- [innerText ✅](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [lint ✅](#lint)
	- [print 🌐](#print)

# Other Languages

- [简体中文](./CommentToken)

# Introduction

HTML comment. This class inherits all the properties and methods of the [NowikiBaseToken](./NowikiBaseToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## closed

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the comment is closed.

```js
// closed
var {firstChild} = Parser.parse('<!-- a');
assert.equal(firstChild, '<!-- a');
assert.ok(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, '<!-- a-->');
```

</details>

## innerText

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The text content of the comment. Read-only in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

```js
// innerText
var {firstChild} = Parser.parse('<!-- a -->');
assert.equal(firstChild, '<!-- a -->');
assert.strictEqual(firstChild.innerText, ' a ');
```

```js
// innerText (main)
var {firstChild} = Parser.parse('<!--a-->');
firstChild.innerText = 'b';
assert.equal(firstChild, '<!--b-->');
```

</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild, lastChild} = Parser.parse('<!--a--><!--b');
assert.equal(firstChild, '<!--a-->');
assert.equal(lastChild, '<!--b');
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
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

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

```js
// print (print)
var {firstChild, lastChild} = Parser.parse('<!-- a --><!-- b');
assert.equal(firstChild, '<!-- a -->');
assert.equal(lastChild, '<!-- b');
assert.strictEqual(
	firstChild.print(),
	'<span class="wpb-comment">&lt;!-- a --&gt;</span>',
);
assert.strictEqual(
	lastChild.print(),
	'<span class="wpb-comment">&lt;!-- b</span>',
);
```

</details>
