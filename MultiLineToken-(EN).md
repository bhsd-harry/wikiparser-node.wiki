- [Introduction](#introduction)
- [Properties](#properties)
	- [type ✅](#type)
- [Methods](#methods)
	- [print 🌐](#print)

# Other Languages

- [简体中文](./MultiLineToken)

# Introduction

The parent class of [GalleryToken](./GalleryToken-%28EN%29), [ImagemapToken](./ImagemapToken-%28EN%29) and [ParamTagToken](./ParamTagToken-%28EN%29). This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  
🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## type

<details>
	<summary>✅ Expand</summary>

**type**: `'ext-inner'`  

```js
// type
var token = Parser.parse("<inputbox>type=create</inputbox>")
	.firstChild.lastChild;
assert.equal(token, "type=create");
assert.strictEqual(token.type, "ext-inner");
```

</details>

# Methods

## print

<details>
	<summary>🌐 Expand</summary>

**returns**: `string`  
Output in HTML format.

```js
// print (print)
var token = Parser.parse("<inputbox>\ntype=create\nbreak=no</inputbox>")
	.firstChild.lastChild;
assert.equal(token, "\ntype=create\nbreak=no");
assert.strictEqual(
	token.print(),
	`<span class="wpb-ext-inner">
<span class="wpb-param-line">type=create</span>
<span class="wpb-param-line">break=no</span></span>`,
);
```

</details>
