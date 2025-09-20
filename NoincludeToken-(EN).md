- [Introduction](#introduction)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./NoincludeToken)

# Introduction

`<noinclude>` when not transcluded, and `<includeonly>` or `<onlyinclude>` when transcluded. This class inherits all the properties and methods of the [NowikiBaseToken](./NowikiBaseToken-%28EN%29) class which are not repeated here.

All of the following properties and methods are not available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# Methods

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
