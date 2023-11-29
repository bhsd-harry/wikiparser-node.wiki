- [IncludeToken](#includetoken)
- [Properties](#properties)
	- [name](#name)
	- [closed](#closed)
	- [hidden](#hidden)
	- [selfClosing](#selfclosing)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [removeAttr](#removeattr)

## Other Languages

- [简体中文](./IncludeToken)

# IncludeToken

Content wrapped in `<includeonly>` and `</includeonly>` when not transcluded, and content wrapped in `<noinclude>` and `</noinclude>` when transcluded.

✅ Available in the [Mini](./Home.en#mini) and [Browser](./Home.en#browser) versions.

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
assert.strictEqual(firstChild.closed, false);
firstChild.closed = true;
assert.equal(firstChild, '<includeonly>a</includeonly>');
```
</details>

## hidden

<details>
	<summary>Expand</summary>

**type**: `true`  
IncludeToken is invisible, read-only.

```js
// hidden
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert(firstChild.hidden);
```
</details>

## selfClosing

<details>
	<summary>Expand</summary>

**type**: `boolean`  
Whether the tag is self-closing.

```js
// selfClosing
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.selfClosing, false);
firstChild.selfClosing = true;
assert.equal(firstChild, '<includeonly/>');
```
</details>

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
The text content of the tag.

```js
// innerText
var {firstChild} = Parser.parse('<includeonly>a</includeonly>');
assert.equal(firstChild, '<includeonly>a</includeonly>');
assert.strictEqual(firstChild.innerText, 'a');
firstChild.innerText = 'b';
assert.equal(firstChild, '<includeonly>b</includeonly>');
```
</details>

# Methods

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone of the node.

```js
// cloneNode
var {
    childNodes: [closed, selfClosing, open]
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
// removeAttr
var {firstChild} = Parser.parse('<includeonly name="a">a</includeonly>');
assert.equal(firstChild, '<includeonly name="a">a</includeonly>');
firstChild.removeAttr();
assert.equal(firstChild, '<includeonly>a</includeonly>');
```
</details>
