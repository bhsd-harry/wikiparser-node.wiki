- [Introduction](#introduction)
- [Properties](#properties)
	- [innerText](#innertext)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [print 🌐](#print)

# Other Languages

- [简体中文](./OnlyincludeToken)

# Introduction

Content wrapped in `<onlyinclude>` and `</onlyinclude>`. Only available when transcluded (i.e. `Parser.parse(text, true)`). This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## innerText

<details>
	<summary>Expand</summary>

**type**: `string`  
The text content of the tag.

```js
// innerText (main)
var {firstChild} = Parser.parse("<onlyinclude>a</onlyinclude>", true);
assert.equal(firstChild, "<onlyinclude>a</onlyinclude>");
assert.strictEqual(firstChild.innerText, "a");
firstChild.innerText = "[[a]]";
assert.equal(firstChild, "<onlyinclude>[[a]]</onlyinclude>");
assert.strictEqual(firstChild.firstChild.type, "link");
```

</details>

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'onlyinclude'`  

```js
// type
var {firstChild} = Parser.parse("<onlyinclude>a</onlyinclude>", true);
assert.equal(firstChild, "<onlyinclude>a</onlyinclude>");
assert.strictEqual(firstChild.type, "onlyinclude");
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
var {firstChild} = Parser.parse("<onlyinclude>a</onlyinclude>", true);
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

```js
// print (print)
var {firstChild} = Parser.parse("<onlyinclude>a</onlyinclude>", true);
assert.equal(
	firstChild.print(),
	`<span class="wpb-onlyinclude"><span class="wpb-ext">&lt;onlyinclude&gt;</span>a<span class="wpb-ext">&lt;/onlyinclude&gt;</span></span>`,
);
```

</details>
