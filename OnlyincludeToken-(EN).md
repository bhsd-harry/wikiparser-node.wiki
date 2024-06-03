- [Introduction](#introduction)
- [Properties](#properties)
	- [innerText](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./OnlyincludeToken)

# Introduction

Content wrapped in `<onlyinclude>` and `</onlyinclude>`. Only available when transcluded (i.e. `Parser.parse(text, true)`).

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## innerText

**type**: `string`  
The text content of the tag.

```js
// innerText (main)
var {firstChild} = Parser.parse('<onlyinclude>a</onlyinclude>', true);
assert.equal(firstChild, '<onlyinclude>a</onlyinclude>');
assert.strictEqual(firstChild.innerText, 'a');
firstChild.innerText = '[[a]]';
assert.equal(firstChild, '<onlyinclude>[[a]]</onlyinclude>');
assert.strictEqual(firstChild.firstChild.type, 'link');
```

# Methods

## cloneNode

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse('<onlyinclude>a</onlyinclude>', true),
	cloned = firstChild.cloneNode();
assert.equal(firstChild, '<onlyinclude>a</onlyinclude>');
assert.equal(cloned, '<onlyinclude>a</onlyinclude>');
assert.deepStrictEqual(cloned, firstChild);
```
