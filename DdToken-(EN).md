- [Introduction](#introduction)
- [Properties](#properties)
	- [indent 🌐](#indent)

# Other Languages

- [简体中文](./DdToken)

# Introduction

`:` which is at the same line with `;`. This class inherits all the properties and methods of the [Token](./Token-%28EN%29) class which are not repeated here.

🌐 Available in the [Browser](./Home-%28EN%29#browser-compatible) version.  

# Properties

## indent

<details>
	<summary>🌐 Expand</summary>

**type**: `number`  
Indentation. Read-only in the [Browser](./Home-%28EN%29#browser-compatible) version.

```js
// indent (print)
var {lastChild} = Parser.parse(';;a::');
assert.equal(lastChild, '::');
assert.strictEqual(lastChild.indent, 2);
```

```js
// indent (main)
var {lastChild} = Parser.parse(';;a::');
lastChild.indent = 1;
assert.equal(lastChild, ':');
```

</details>
