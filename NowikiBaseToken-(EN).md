- [Introduction](#introduction)
- [Properties](#properties)
	- [innerText ✅](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./NowikiBaseToken)

# Introduction

The parent class of [CommentToken](./CommentToken-%28EN%29), [DoubleUnderscoreToken](./DoubleUnderscoreToken-%28EN%29), [HrToken](./HrToken-%28EN%29), [ListBaseToken](./LinkBaseToken-%28EN%29), [NoincludeToken](./NoincludeToken-%28EN%29), [QuoteToken](./QuoteToken-%28EN%29) and the rest. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## innerText

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Text content.

```js
// innerText
var {firstChild} = Parser.parse("<!-- a -->");
assert.equal(firstChild, "<!-- a -->");
assert.strictEqual(firstChild.innerText, " a ");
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
var nowiki = Parser.parse("<nowiki>a</nowiki>").firstChild.lastChild;
assert.equal(nowiki, "a");
assert.deepStrictEqual(nowiki.cloneNode(), nowiki);

nowiki = Parser.parse("----").firstChild;
assert.deepStrictEqual(nowiki.cloneNode(), nowiki);

nowiki = Parser.parse("* a").firstChild;
assert.equal(nowiki, "* ");
assert.deepStrictEqual(nowiki.cloneNode(), nowiki);
```

</details>
