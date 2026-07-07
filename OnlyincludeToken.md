- [简介](#简介)
- [Properties](#properties)
	- [innerText](#innertext)
	- [type ✅](#type)
- [Methods](#methods)
	- [cloneNode](#clonenode)
	- [print 🌐](#print)

# Other Languages

- [English](./OnlyincludeToken-%28EN%29)

# 简介

被`<onlyinclude>`和`</onlyinclude>`包裹的内容。仅在嵌入时（即 `Parser.parse(text, true)`）生效。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  
🌐 在 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## innerText

<details>
	<summary>展开</summary>

**type**: `string`  
内部wikitext。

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
	<summary>✅ 展开</summary>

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

```js
// cloneNode (main)
var {firstChild} = Parser.parse("<onlyinclude>a</onlyinclude>", true);
assert.deepStrictEqual(firstChild.cloneNode(), firstChild);
```

</details>

## print

<details>
	<summary>🌐 展开</summary>

**returns**: `string`  
以HTML格式输出。

```js
// print (print)
var {firstChild} = Parser.parse("<onlyinclude>a</onlyinclude>", true);
assert.equal(
	firstChild.print(),
	`<span class="wpb-onlyinclude"><span class="wpb-ext">&lt;onlyinclude&gt;</span>a<span class="wpb-ext">&lt;/onlyinclude&gt;</span></span>`,
);
```

</details>
