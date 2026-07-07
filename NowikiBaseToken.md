- [简介](#简介)
- [Properties](#properties)
	- [innerText ✅](#innertext)
- [Methods](#methods)
	- [cloneNode](#clonenode)

# Other Languages

- [English](./NowikiBaseToken-%28EN%29)

# 简介

[CommentToken](./CommentToken)、[DoubleUnderscoreToken](./DoubleUnderscoreToken)、[HrToken](./HrToken)、[ListBaseToken](./LinkBaseToken)、[NoincludeToken](./NoincludeToken)、[QuoteToken](./QuoteToken) 等的父类。这个类继承了 [Token](./Token) 类的全部属性和方法，这里不再列出。

✅ 在 [Mini](./Home#wikilint) 和 [Browser](./Home#browser-compatible) 版本中可用。  

# Properties

## innerText

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
文本内容。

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
	<summary>展开</summary>

**returns**: `this`  
深拷贝节点。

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
