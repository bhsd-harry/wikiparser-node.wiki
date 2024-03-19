- [Introduction](#introduction)
- [type ✅](#type)
- [name](#name)
- [attribute](#attribute)
- [combinator](#combinator)
- [pseudo selector](#pseudo-selector)
- [regex selector](#regex-selector)

# Other Languages

- [简体中文](./Selector)

# Introduction

The design of [Token](./Token-%28EN%29) selector is inspired by [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors) and [jQuery](https://api.jquery.com/category/selectors/).

✅ Available in the [Mini](./Home-%28EN%29#mini) and [Browser](./Home-%28EN%29#browser-compatible) versions.

# type

<details>
	<summary>✅ Expand</summary>

Similar to CSS tag name selector.

```js
// type
var root = Parser.parse('[[a]]{{{b}}}');
assert.strictEqual(root.querySelectorAll('link, arg').length, 2);
```

</details>

# name

<details>
	<summary>Expand</summary>

Similar to CSS id selector.

```js
// name (main)
var {firstChild} = Parser.parse('<ref/>');
assert(firstChild.matches('ext#ref'));
```

</details>

# attribute

<details>
	<summary>Expand</summary>

Similar to CSS attribute selector.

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

# combinator

<details>
	<summary>Expand</summary>

Similar to CSS combinator.

```js
// combinator (main)
var param = Parser.parse('<gallery>a\nb\nc|link=d</gallery>')
	.querySelector('image-parameter');
assert.equal(param, 'link=d');
assert(param.matches(':root gallery-image + * ~ [link=D] > #link'));
```

</details>

# pseudo selector

<details>
	<summary>Expand</summary>

Similar to CSS and jQuery pseudo selector.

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
// regarded as empty if it only contains whitespace
assert(comment.matches(':only-child:empty:hidden'));
// ignore all invisible childNodes
assert(extInner.matches(':only-whitespace:required'));
assert(parameter.matches(':invalid:contains("th"):nth-last-of-type(odd)'));
```

</details>

# regex selector

<details>
	<summary>Expand</summary>

The format is similar to pseudo selector.

```js
// regex (main)
var {firstChild} = Parser.parse('[[aa]]');
assert(firstChild.matches('link:regex("name, /^A+$/i")#Aa'));
```

</details>
