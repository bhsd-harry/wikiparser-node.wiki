- [简介](#简介)
- [type](#type)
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
var root = Parser.parse('');
assert(root.matches('root'));
```

</details>

# name

<details>
    <summary>展开</summary>

类比 CSS id 选择器。

```js
// name
var {firstChild} = Parser.parse('<ref/>');
assert(firstChild.matches('#ref'));
```

</details>

# 属性

<details>
    <summary>展开</summary>

类比 CSS 属性选择器。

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

# 组合器

<details>
    <summary>展开</summary>

类比 CSS 组合器。

```js
// combinator
var param = Parser.parse('<gallery>a.jpg\nb.png\nc.gif|link=category:d</gallery>').querySelector('image-parameter');
assert(param.matches(':root gallery-image:first-child ~ [link=Category:D] > #link'));
```

</details>

# 伪选择器

<details>
    <summary>展开</summary>

类比 CSS 和 jQuery 伪选择器。

```js
// pseudo
var root = Parser.parse('=text=\n<poem lang="zh">\n<!---->\n</poem>\n[[file:image|link=#hash]]'),
    {children: [header, poem, file]} = root,
    {lastChild} = poem,
    {firstElementChild} = lastChild;
assert(root.matches(':root'));
assert(root.matches(':is(root)'));
assert(header.matches(':not(root)'));
assert(poem.matches(':nth-child(2)'));
assert(header.matches(':nth-last-of-type(1)'));
assert(lastChild.matches(':last-child'));
assert(poem.matches(':first-of-type'));
assert(firstElementChild.matches(':only-child'));
assert(header.matches(':only-of-type'));
assert(header.matches(':contains("ex")'));
assert(root.matches(':has(comment)'));
assert(poem.matches(':parent'));
assert(firstElementChild.matches(':empty')); // childNodes仅包含空字符串也视为':empty'
assert(firstElementChild.matches(':hidden'));
assert(poem.matches(':visible'));
assert(header.matches(':header'));
assert(firstElementChild.matches(':lang(zh)'));
assert(lastChild.matches(':only-whitespace')) // 忽略所有不可见节点
assert(file.matches(':any-link'));
assert(file.matches(':local-link'));
```

</details>

# 正则选择器

<details>
    <summary>展开</summary>

格式类似伪选择器。

```js
// regex
var {firstChild} = Parser.parse('[[aa]]');
assert(firstChild.matches(':regex("name, /a+/")'));
```

</details>
