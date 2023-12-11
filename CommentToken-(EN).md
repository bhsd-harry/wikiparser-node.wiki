- [Introduction](#introduction)
- [Properties](#properties)
	- [closed](#closed)
	- [hidden](#hidden)
	- [innerText](#innertext)
- [Methods](#methods)
	- [lint](#lint)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./CommentToken)

# Introduction

HTML comment.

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
assert(!firstChild.closed);
firstChild.closed = true;
assert.equal(firstChild, '<!---->');
```

</details>

## hidden

<details>
	<summary>Expand</summary>

**type**: `true`  
CommentToken is invisible, read-only.

```js
// hidden
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert(firstChild.hidden);
```

</details>

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
The text content of the comment.

```js
// innerText
var {firstChild} = Parser.parse('<!--a-->');
assert.equal(firstChild, '<!--a-->');
assert.strictEqual(firstChild.innerText, 'a');
firstChild.innerText = 'b';
assert.equal(firstChild, '<!--b-->');
```

</details>

# Methods

## lint

<details>
	<summary>✅ Expand</summary>

**returns** `LintError[]`  
Report potential grammar errors.

```js
// lint
var {firstChild} = Parser.parse('<!--');
assert.equal(firstChild, '<!--');
assert.deepStrictEqual(firstChild.lint(), [
    {
        severity: 'error',
        message: 'unclosed HTML comment',
        startLine: 0,
        startCol: 0,
        startIndex: 0,
        endLine: 0,
        endCol: 4,
        endIndex: 4,
        excerpt: '<!--',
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
// cloneNode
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
