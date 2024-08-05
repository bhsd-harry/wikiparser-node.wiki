<details>
	<summary>目录</summary>

- [简介](#简介)
- [type ✅](#type)
- [name](#name)
- [属性](#属性)
- [组合器](#组合器)
	- [后代选择器](#后代选择器)
	- [子代选择器](#子代选择器)
	- [通用兄弟选择器](#通用兄弟选择器)
	- [邻接兄弟选择器](#邻接兄弟选择器)
- [伪选择器](#伪选择器)
	- [:root](#root)
	- [:first-child](#first-child)
	- [:first-of-type](#first-of-type)
	- [:last-child](#last-child)
	- [:last-of-type](#last-of-type)
	- [:only-child](#only-child)
	- [:only-of-type](#only-of-type)
	- [:empty](#empty)
	- [:parent](#parent)
	- [:header](#header)
	- [:hidden](#hidden)
	- [:visible](#visible)
	- [:only-whitespace](#only-whitespace)
	- [:any-link](#any-link)
	- [:local-link](#local-link)
	- [:invalid](#invalid)
	- [:required](#required)
	- [:optional](#optional)
	- [:is](#is)
	- [:not](#not)
	- [:nth-child](#nth-child)
	- [:nth-of-type](#nth-of-type)
	- [:nth-last-child](#nth-last-child)
	- [:nth-last-of-type](#nth-last-of-type)
	- [:contains](#contains)
	- [:has](#has)
	- [:lang](#lang)
- [正则选择器](#正则选择器)

</details>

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
var {firstChild} = Parser.parse('<p id="ab-c" class="c1 c2" style="top:0"/>');
assert.equal(firstChild, '<p id="ab-c" class="c1 c2" style="top:0"/>');
assert(firstChild.matches('[selfClosing]'));
assert(firstChild.matches('[id^=A i]'));
assert(firstChild.matches('[id$=C i]'));
assert(firstChild.matches('[style*=TOP i]'));
assert(firstChild.matches('[name!=P]'));
assert(firstChild.matches('[name=P i]'));
assert(firstChild.matches('[id|=AB i]'));
assert(firstChild.matches('[class~=C1 i]'));
```

</details>

# 组合器

类比 CSS 组合器。

## 后代选择器

<details>
	<summary>展开</summary>

```js
// descendant combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('root template'));
```

</details>

## 子代选择器

<details>
	<summary>展开</summary>

```js
// child combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('root > ext > ext-inner > template'));
```

</details>

## 通用兄弟选择器

<details>
	<summary>展开</summary>

```js
// subsequent-sibling combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('link ~ template'));
```

</details>

## 邻接兄弟选择器

<details>
	<summary>展开</summary>

```js
// next-sibling combinator (main)
var template = Parser.parse('<poem>[[a]]{{{b}}}{{c}}</poem>')
	.querySelector('template');
assert.equal(template, '{{c}}');
assert(template.matches('link + arg + template'));
```

</details>

# 伪选择器

类比 CSS 和 jQuery 伪选择器。

## root

<details>
	<summary>展开</summary>

```js
// root (main)
var root = Parser.parse('');
assert(root.matches(':root'));
```

</details>

## first-child

<details>
	<summary>展开</summary>

```js
// first-child (main)
var {lastChild} = Parser.parse('a<ref/>');
assert(lastChild.matches(':first-child'));
```

</details>

## first-of-type

<details>
	<summary>展开</summary>

```js
// first-of-type (main)
var {lastChild} = Parser.parse('[[a]]<ref/>');
assert(lastChild.matches(':first-of-type'));
```

</details>

## last-child

<details>
	<summary>展开</summary>

```js
// last-child (main)
var {firstChild} = Parser.parse('<ref/>a');
assert(firstChild.matches(':last-child'));
```

</details>

## last-of-type

<details>
	<summary>展开</summary>

```js
// last-of-type (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':last-of-type'));
```

</details>

## only-child

<details>
	<summary>展开</summary>

```js
// only-child (main)
var {firstChild} = Parser.parse('<ref/>a');
assert(firstChild.matches(':only-child'));
```

</details>

## only-of-type

<details>
	<summary>展开</summary>

```js
// only-of-type (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':only-of-type'));
```

</details>

## empty

<details>
	<summary>展开</summary>

```js
// empty (main)
var {firstChild} = Parser.parse('<!---->');
assert(firstChild.matches(':empty'));
```

</details>

## parent

<details>
	<summary>展开</summary>

```js
// parent (main)
var {firstChild} = Parser.parse('<!-- -->');
assert(firstChild.matches(':parent'));
```

</details>

## header

<details>
	<summary>展开</summary>

```js
// header (main)
var {firstChild} = Parser.parse('==a==');
assert(firstChild.matches(':header'));
```

</details>

## hidden

<details>
	<summary>展开</summary>

```js
// hidden (main)
var root = Parser.parse('<!-- -->__nocc__');
assert(root.matches(':hidden'));
```

</details>

## visible

<details>
	<summary>展开</summary>

```js
// visible (main)
var root = Parser.parse(' ');
assert(root.matches(':visible'));
```

</details>

## only-whitespace

<details>
	<summary>展开</summary>

```js
// only-whitespace (main)
var root = Parser.parse(' ');
assert(root.matches(':only-whitespace'));
```

</details>

## any-link

<details>
	<summary>展开</summary>

```js
// any-link (main)
var [
	{lastChild: a},
	b,
	c,
	d,
	e,
] = Parser.parse('#redirect [[a]]ftp://b PMID 0[//d][[file:e]]')
	.children;
assert.equal(a, '[[a]]');
assert.equal(b, 'ftp://b');
assert.equal(c, 'PMID 0');
assert.equal(d, '[//d]');
assert.equal(e, '[[file:e]]');
assert(a.matches(':any-link'));
assert(b.matches(':any-link'));
assert(c.matches(':any-link'));
assert(d.matches(':any-link'));
assert(e.matches(':any-link'));
```

</details>

## local-link

<details>
	<summary>展开</summary>

```js
// local-link (main)
var [a, b] = Parser.parse('[[#a]][[file:b|link=#b]]').childNodes;
assert.equal(a, '[[#a]]');
assert.equal(b, '[[file:b|link=#b]]');
assert(a.matches(':local-link'));
assert(b.matches(':local-link'));
```

</details>

## invalid

<details>
	<summary>展开</summary>

```js
// invalid (main)
var root = Parser.parse('{|\na\n|}<gallery>b|1px</gallery>'),
	a = root.querySelector('table-inter'),
	b = root.querySelector('image-parameter');
assert.equal(a, '\na');
assert.equal(b, '1px');
assert(a.matches(':invalid'));
assert(b.matches(':invalid'));
```

</details>

## required

<details>
	<summary>展开</summary>

```js
// required (main)
var a = Parser.parse('{{{a}}}').querySelector('arg-name');
assert.equal(a, 'a');
assert(a.matches(':required'));
```

</details>

## optional

<details>
	<summary>展开</summary>

```js
// optional (main)
var a = Parser.parse('{{{|a}}}').querySelector('arg-default');
assert.equal(a, 'a');
assert(a.matches(':optional'));
```

</details>

## is

<details>
	<summary>展开</summary>

```js
// is (main)
var root = Parser.parse('');
assert(root.matches(':is(:root, * + *)'));
```

</details>

## not

<details>
	<summary>展开</summary>

```js
// not (main)
var root = Parser.parse('');
assert(root.matches(':not(arg, * + *)'));
```

</details>

## nth-child

<details>
	<summary>展开</summary>

```js
// nth-child (main)
var {lastChild} = Parser.parse('[[a]]<ref/>');
assert(lastChild.matches(':nth-child(2)'));
assert(lastChild.matches(':nth-child(even)'));
assert(lastChild.matches(':nth-child(2n)'));
assert(lastChild.matches(':nth-child(:4:2)'));
```

</details>

## nth-of-type

<details>
	<summary>展开</summary>

```js
// nth-of-type (main)
var {lastChild} = Parser.parse('[[a]]<ref/>');
assert(lastChild.matches(':nth-of-type(1)'));
assert(lastChild.matches(':nth-of-type(odd)'));
assert(lastChild.matches(':nth-of-type(-2n+3)'));
assert(lastChild.matches(':nth-of-type(1:)'));
```

</details>

## nth-last-child

<details>
	<summary>展开</summary>

```js
// nth-last-child (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':nth-last-child(2)'));
assert(firstChild.matches(':nth-last-child(even)'));
assert(firstChild.matches(':nth-last-child(2n-2)'));
assert(firstChild.matches(':nth-last-child(:3)'));
```

</details>

## nth-last-of-type

<details>
	<summary>展开</summary>

```js
// nth-last-of-type (main)
var {firstChild} = Parser.parse('<ref/>[[a]]');
assert(firstChild.matches(':nth-last-of-type(1)'));
assert(firstChild.matches(':nth-last-of-type(odd)'));
assert(firstChild.matches(':nth-last-of-type(3n+1)'));
assert(firstChild.matches(':nth-last-of-type(:)'));
```

</details>

## contains

<details>
	<summary>展开</summary>

```js
// contains (main)
var root = Parser.parse('[[a]]');
assert(root.matches(':contains([[)'));
```

</details>

## has

<details>
	<summary>展开</summary>

```js
// has (main)
var root = Parser.parse('<ref>[[a]]</ref>');
assert(root.matches(':has(#A, #B)'));
```

</details>

## lang

<details>
	<summary>展开</summary>

```js
// lang (main)
var [p, b] = Parser.parse('<poem lang="en"><p lang="zh-cn"><b></poem>')
	.querySelectorAll('html');
assert.equal(p, '<p lang="zh-cn">');
assert.equal(b, '<b>');
assert(p.matches(':lang(zh)'));
assert(p.matches(':lang(zh-CN)'));
assert(!p.matches(':lang(en)'));
assert(b.matches(':lang(en)'));
```

</details>

# 正则选择器

<details>
	<summary>展开</summary>

格式类似伪选择器。

```js
// regex (main)
var {firstChild, lastChild} = Parser.parse('[[aa]]<p id=段落>');
assert.equal(firstChild, '[[aa]]');
assert.equal(lastChild, '<p id=段落>');
assert(firstChild.matches(':regex("name, /^A{2,}$/i")#Aa'));
assert(lastChild.matches(String.raw`:regex("id, /\p{L}/u")`));
```

</details>
