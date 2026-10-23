- [Introduction](#introduction)
- [Properties](#properties)
	- [indent ✅](#indent)

# Other Languages

- [简体中文](./DdToken)

# Introduction

`:` which is at the same line with `;`. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

✅ Available in the [Mini](./Home-%28EN%29#wikilint) and [Browser](./Home-%28EN%29#browser-compatible) versions.  

# Properties

## indent

<details>
	<summary>✅ Expand</summary>

**type**: `number`  
Indentation. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

```js
// indent
var dd = Parser.parse(";;a::").querySelector("dd");
assert.equal(dd, "::");
assert.strictEqual(dd.indent, 2);
```

```js
// indent (main)
var dd = Parser.parse(";;a::").querySelector("dd");
dd.indent = 1;
assert.equal(dd, ":");
```

</details>
