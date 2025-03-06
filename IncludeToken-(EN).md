<details>
	<summary>Table of Contents</summary>

- [IncludeToken](#includetoken)
- [Properties](#properties)
	- [name ✅](#name)
	- [closed ✅](#closed)
	- [selfClosing ✅](#selfclosing)
	- [innerText ✅](#innertext)
	- [hidden](#hidden)
- [Methods](#methods)
	- [lint ✅](#lint)
	- [cloneNode](#clonenode)
	- [removeAttr](#removeattr)

</details>

# Other Languages

- [简体中文](./IncludeToken)

# IncludeToken

Content wrapped in `<includeonly>` and `</includeonly>` when not transcluded, and content wrapped in `<noinclude>` and `</noinclude>` when transcluded. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The name of the tag in lowercase, read-only.

```js
// name
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.name, 'includeonly');
```

</details>

## closed

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the tag is closed.

```js
// closed
var {firstChild} = Parser.parse('<includeonly>a');
assert.equal(firstChild, '<includeonly>a');
assert.ok(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, '<includeonly>a</includeonly>');
```

</details>

## selfClosing

<details>
	<summary>✅ Expand</summary>

**type**: `boolean`  
Whether the tag is self-closing.

```js
// selfClosing
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.ok(!firstChild.selfClosing);
firstChild.selfClosing = true;
assert.equal(firstChild, '<includeonly/>');
```

</details>

## innerText

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The text content of the tag.

```js
// innerText
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.innerText, 'a');
```

```js
// innerText (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
firstChild.innerText = 'b';
assert.equal(firstChild, '<includeonly>b</includeonly>');
```

</details>

## hidden

<details>
	<summary>Expand</summary>

**type**: `true`  
IncludeToken is invisible, read-only.

```js
// hidden (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.ok(firstChild.hidden);
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

*version added: 1.3.2*

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var include = Parser.parse('<includeonly name=a>a');
assert.equal(include, '<includeonly name=a>a');
assert.deepStrictEqual(include.lint(), [
	{
		rule: 'no-ignored',
		severity: 'warning',
		message: 'useless attribute',
		startLine: 0,
		startCol: 12,
		startIndex: 12,
		endLine: 0,
		endCol: 19,
		endIndex: 19,
		suggestions: [
			{
				desc: 'remove',
				range: [12, 19],
				text: '',
			},
		],
	},
	{
		rule: 'unclosed-comment',
		severity: 'error',
		message: 'unclosed <includeonly>',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 21,
		endIndex: 21,
		suggestions: [
			{
				desc: 'close',
				range: [21, 21],
				text: '</includeonly>',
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
var {
	childNodes: [closed, selfClosing, open],
} = Parser.parse('<includeonly>a</includeonly><includeonly/><includeonly>b');
assert.equal(closed, '<includeonly>a</includeonly>');
assert.equal(selfClosing, '<includeonly/>');
assert.equal(open, '<includeonly>b');
assert.deepStrictEqual(closed.cloneNode(), closed);
assert.deepStrictEqual(selfClosing.cloneNode(), selfClosing);
assert.deepStrictEqual(open.cloneNode(), open);
```

</details>

## removeAttr

<details>
	<summary>Expand</summary>

Remove attributes. The attributes of the `<includeonly>` tag have no effect.

```js
// removeAttr (main)
var {firstChild} = Parser.parse('<includeonly name="a">a</includeonly>');
assert.equal(firstChild, '<includeonly name="a">a</includeonly>');
firstChild.removeAttr();
assert.equal(firstChild, '<includeonly>a</includeonly>');
```

</details>
