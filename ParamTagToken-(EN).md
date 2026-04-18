- [Introduction](#introduction)
- [Properties](#properties)
	- [Inherited properties from MultiLineToken](#inherited-properties-from-multilinetoken)
	- [name ✅](#name)
- [Methods](#methods)
	- [Inherited methods from MultiLineToken](#inherited-methods-from-multilinetoken)
	- [cloneNode](#clonenode)

# Other Languages

- [简体中文](./ParamTagToken)

# Introduction

Content of extension tags that specify parameters line by line, used for the `<dynamicpagelist>` or `<inputbox>` tag. This class inherits all the properties and methods of the [MultiLineToken](./MultiLineToken-%28EN%29) class.

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## Inherited properties from [MultiLineToken](./MultiLineToken-%28EN%29)

- [type ✅](./MultiLineToken-%28EN%29#type)

## name

<details>
	<summary>✅ Expand</summary>

**type**: `string`  
Name of the extension tag in lowercase, read-only.

```js
// name
var {
	firstChild: {lastChild},
} = Parser.parse("<inputbox>type=create</inputbox>");
assert.equal(lastChild, "type=create");
assert.strictEqual(lastChild.name, "inputbox");
```

</details>

# Methods

## Inherited methods from [MultiLineToken](./MultiLineToken-%28EN%29)

- [print 🌐](./MultiLineToken-%28EN%29#print)

## cloneNode

<details>
	<summary>Expand</summary>

**returns**: `this`  
Deep clone the node.

```js
// cloneNode (main)
var {
	firstChild: {lastChild},
} = Parser.parse("<dynamicpagelist>category = A</dynamicpagelist>");
assert.equal(lastChild, "category = A");
assert.deepStrictEqual(lastChild.cloneNode(), lastChild);
```

</details>
