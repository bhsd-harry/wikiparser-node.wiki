- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from TagPairToken](#inherited-properties-from-tagpairtoken)
	- [innerText ✅](#innertext)
- [Methods](#methods)
	- [Inherited methods from TagPairToken](#inherited-methods-from-tagpairtoken)
	- [cloneNode](#clonenode)
	- [lint ✅](#lint)
	- [removeAttr](#removeattr)
	- [setText](#settext)

# Other Languages

- [简体中文](./IncludeToken)

# Introduction

Content wrapped in `<includeonly>` and `</includeonly>` when not transcluded, and content wrapped in `<noinclude>` and `</noinclude>` when transcluded. This class inherits all the properties and methods of the [TagPairToken](./TagPairToken-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## Inherited properties from [TagPairToken](./TagPairToken-%28EN%29)

- [closed ✅](./TagPairToken-%28EN%29#closed)
- [name ✅](./TagPairToken-%28EN%29#name)
- [selfClosing ✅](./TagPairToken-%28EN%29#selfclosing)

## innerText

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
The text content of the tag.

```js
// innerText (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
firstChild.innerText = 'b';
assert.equal(firstChild, '<includeonly>b</includeonly>');
firstChild.innerText = undefined;
assert.equal(firstChild, '<includeonly/>');
```

</details>

# Methods

## Inherited methods from [TagPairToken](./TagPairToken-%28EN%29)

- [print 🌐](./TagPairToken-%28EN%29#print)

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

## lint

<details>
	<summary>✅ Expand</summary>

**returns**: [`LintError[]`](./types-%28EN%29#linterror)  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse('<includeonly name=a></includeonly>');
assert.equal(firstChild, '<includeonly name=a></includeonly>');
assert.deepStrictEqual(firstChild.lint(), [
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
]);
({firstChild} = Parser.parse('<includeonly>a'));
assert.equal(firstChild, '<includeonly>a');
assert.deepStrictEqual(firstChild.lint(), [
	{
		rule: 'unclosed-comment',
		severity: 'warning',
		message: 'unclosed <includeonly>',
		startLine: 0,
		startCol: 0,
		startIndex: 0,
		endLine: 0,
		endCol: 14,
		endIndex: 14,
		suggestions: [
			{
				desc: 'close',
				range: [14, 14],
				text: '</includeonly>',
			},
		],
	},
]);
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

## setText

<details>
	<summary>Expand</summary>

**param**: `string` New text  
Set the text content of the tag.

```js
// setText (main)
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
firstChild.setText('b');
assert.equal(firstChild, '<includeonly>b</includeonly>');
```

</details>
