- [Introduction](#introduction)
- [type](#type)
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
var root = Parser.parse('');
assert(root.matches('root'));
```

</details>

# name

<details>
	<summary>Expand</summary>

Similar to CSS id selector.

```js
// name
var {firstChild} = Parser.parse('<ref/>');
assert(firstChild.matches('#ref'));
```

</details>

# attribute

<details>
	<summary>Expand</summary>

Similar to CSS attribute selector.

```js
// attribute
var root = Parser.parse('<!-- --><p id="ab-c" class="class1 class2"/>'),
	{firstChild} = root,
	attr = root.querySelector('html-attrs');
assert(firstChild.matches('[closed]'));
assert(attr.matches('[id^=a]'));
assert(attr.matches('[id$=c]'));
assert(attr.matches('[id*=b]'));
assert(attr.matches('[id!=x]'));
assert(attr.matches('[id=ab-c]'));
assert(attr.matches('[id|=ab]'));
assert(attr.matches('[class~=class1]'));
```

</details>

# combinator

<details>
	<summary>Expand</summary>

Similar to CSS combinator.

```js
// combinator
var param = Parser.parse('<gallery>a.jpg\nb.png\nc.gif|link=category:d</gallery>').querySelector('image-parameter');
assert(param.matches(':root gallery-image:first-child ~ [link=Category:D] > #link'));
```

</details>

# pseudo selector

<details>
	<summary>Expand</summary>

Similar to CSS and jQuery pseudo selector.

```js
// pseudo
var root = Parser.parse('=text=\n<poem lang="zh">\n<!---->\n</poem><gallery>\nfile:image|thumb\n</gallery>\n[[file:image|link=#hash]]'),
	{children: [header, poem, ext, file]} = root,
	{lastChild} = poem,
	{firstElementChild: comment} = lastChild,
	{lastChild: gallery} = ext,
	{firstElementChild: galleryImage} = gallery,
	parameter = galleryImage.querySelector('image-parameter');
assert(root.matches(':root'));
assert(header.matches(':first-child'));
assert(poem.matches(':first-of-type'));
assert(file.matches(':last-child'));
assert(ext.matches(':last-of-type'));
assert(comment.matches(':only-child'));
assert(header.matches(':only-of-type'));
assert(comment.matches(':empty')); // regarded as empty if it only contains whitespace
assert(ext.matches(':parent'));
assert(header.matches(':header'));
assert(comment.matches(':hidden'));
assert(ext.matches(':visible'));
assert(lastChild.matches(':only-whitespace')); // ignore all invisible childNodes
assert(file.matches(':any-link'));
assert(file.matches(':local-link'));
assert(parameter.matches(':invalid'));
assert(lastChild.matches(':required'));
assert(header.matches(':optional'));
assert(root.matches(':is(root)'));
assert(header.matches(':not(root)'));
assert(ext.matches(':nth-child(3)'));
assert(ext.matches(':nth-last-child(2)'));
assert(ext.matches(':nth-of-type(2)'));
assert(header.matches(':nth-last-of-type(1)'));
assert(header.matches(':contains("ex")'));
assert(root.matches(':has(comment)'));
assert(poem.matches(':lang(zh)'));
assert(file.matches(':regex("name, /file:+/i")'));
```

</details>

# regex selector

<details>
	<summary>Expand</summary>

The format is similar to pseudo selector.

```js
// regex
var {firstChild} = Parser.parse('[[aa]]');
assert(firstChild.matches(':regex("name, /a+/")'));
```

</details>
