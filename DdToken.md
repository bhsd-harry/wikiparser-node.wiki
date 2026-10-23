- [简介](#简介)
- [Properties](#properties)
	- [indent ✅](#indent)

# Other Languages

- [English](./DdToken-%28EN%29)

# 简介

与`;`位于同一行的`:`。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#浏览器版本) 版本中可用。  

# Properties

## indent

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
缩进数。在 [Browser](./Home#浏览器版本) 版本中为只读属性。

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
