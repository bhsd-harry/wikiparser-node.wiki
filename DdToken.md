- [简介](#简介)
- [Properties](#properties)
	- [indent 🌐](#indent)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./DdToken-%28EN%29)

# 简介

与`;`位于同一行的`:`。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## indent

<details>
	<summary>🌐 展开</summary>

**type**: `number`  
缩进数。在 [Browser](./Home#browser-compatible) 版本中为只读属性。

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

# Methods

## cloneNode

<details>
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {lastElementChild} = Parser.parse(';a::');
assert.equal(lastElementChild, ':');
assert.deepStrictEqual(lastElementChild.cloneNode(), lastElementChild);
```

</details>
