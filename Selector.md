- [简介](#简介)
- [type ✅](#type)
- [name](#name)
- [属性](#属性)
- [组合器](#组合器)
- [伪选择器](#伪选择器)
- [正则选择器](#正则选择器)

# Other Languages

- [English](./Selector-%28EN%29)

# 简介

[Token](./Token) 选择器的设计仿照了 [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors) 和 [jQuery](https://api.jquery.com/category/selectors/) 的选择器。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# type

<details>
	<summary>✅ 展开</summary>

类比 CSS 元素选择器。

```js
// type
var root = Parser.parse('[[a]]{{{b}}}');
assert.strictEqual(root.querySelectorAll('link, arg').length, 2);
```

</details>

# name

<details>
	<summary>展开</summary>

类比 CSS id 选择器。

```js
// name (main)
var {firstChild} = Parser.parse('<ref/>');
assert(firstChild.matches('ext#ref'));
```

</details>

# 属性

<details>
	<summary>展开</summary>

类比 CSS 属性选择器。

```js
// attribute (main)
var root = Parser.parse('<!-- --><p id="ab-c" class="class1 class2"/>'),
	{firstChild} = root,
	attr = root.querySelector('html-attrs');
assert.equal(firstChild, '<!-- -->');
assert.equal(attr, ' id="ab-c" class="class1 class2"');
assert(firstChild.matches('[closed]'));
assert(attr.matches(
	// eslint-disable-next-line @stylistic/max-len
	'[id^=A i][id$=C i][id*=B i][id!=x i][id=AB-C i][id|=AB i][class~=CLASS1 i]',
));
```

</details>

# 组合器

<details>
	<summary>展开</summary>

类比 CSS 组合器。

```js
// combinator (main)
var param = Parser.parse('<gallery>a\nb\nc|link=d</gallery>')
	.querySelector('image-parameter');
assert.equal(param, 'link=d');
assert(param.matches(':root gallery-image + * ~ [link=D] > #link'));
```

</details>

# 伪选择器

<details>
	<summary>展开</summary>

类比 CSS 和 jQuery 伪选择器。

```js
// pseudo (main)
var wikitext = `=text=
<poem lang="zh">
<!---->
</poem>
<gallery>
file:image|thumb
</gallery>
[[#hash]]`;
var root = Parser.parse(wikitext),
	{children: [header, poem, gallery, link]} = root,
	{lastChild: extInner} = poem,
	{firstElementChild: comment} = extInner,
	parameter = gallery.querySelector('image-parameter');
assert.equal(header, '=text=');
assert.equal(poem, '<poem lang="zh">\n<!---->\n</poem>');
assert.equal(gallery, '<gallery>\nfile:image|thumb\n</gallery>');
assert.equal(link, '[[#hash]]');
assert.equal(extInner, '\n<!---->\n');
assert.equal(comment, '<!---->');
assert.equal(parameter, 'thumb');
assert(root.matches(':root:is(root):has(comment)'));
assert(header.matches(':first-child:only-of-type:header:optional:not(root)'));
assert(poem.matches(':first-of-type:lang(zh):nth-of-type(1::2)'));
assert(link.matches(':last-child:any-link:local-link:nth-child(3, 4)'));
assert(gallery.matches(':last-of-type:parent:visible:nth-last-child(-2n + 2)'));
// childNodes仅包含空字符串也视为':empty'
assert(comment.matches(':only-child:empty:hidden'));
// 忽略所有不可见节点
assert(extInner.matches(':only-whitespace:required'));
assert(parameter.matches(':invalid:contains("th"):nth-last-of-type(odd)'));
```

</details>

# 正则选择器

<details>
	<summary>展开</summary>

格式类似伪选择器。

```js
// regex (main)
var {firstChild} = Parser.parse('[[aa]]');
assert(firstChild.matches('link:regex("name, /^A+$/i")#Aa'));
```

</details>
