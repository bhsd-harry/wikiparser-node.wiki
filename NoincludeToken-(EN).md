- [Introduction](#introduction)
- [Properties](#properties)
	- [hidden](#hidden)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./NoincludeToken)

# Introduction

`<noinclude>` when not transcluded, and `<includeonly>` or `<onlyinclude>` when transcluded. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Properties

## hidden

**type**: `true`  
NoincludeToken is invisible, read-only.

```js
// hidden (main)
var {firstChild} = Parser.parse('<noinclude>');
assert.equal(firstChild, '<noinclude>');
assert.ok(firstChild.hidden);
```

# Methods

## cloneNode

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {firstChild} = Parser.parse('</noinclude>'),
	cloned = firstChild.cloneNode();
assert.equal(firstChild, '</noinclude>');
assert.equal(cloned, '</noinclude>');
assert.deepStrictEqual(firstChild, cloned);
```
