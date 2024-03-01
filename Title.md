<details>
	<summary>目录</summary>

- [简介](#简介)
- [Properties](#properties)
	- [valid](#valid)
	- [ns](#ns)
	- [fragment](#fragment)
	- [main](#main)
	- [extension](#extension)
	- [interwiki](#interwiki)
	- [prefix](#prefix)
	- [title](#title)
- [Methods](#methods)
	- [autoConvert](#autoconvert)
	- [toSubjectPage](#tosubjectpage)
	- [toTalkPage](#totalkpage)
	- [isTalkPage](#istalkpage)
	- [toBasePage](#tobasepage)
	- [toRootPage](#torootpage)

</details>

# Other Languages

- [English](./Title-%28EN%29)

# 简介

Title 对象由 [Parser.normalizeTitle](./Parser#normalizetitle) 方法生成，代表一个页面的标题。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser-compatible) 版本中可用。

# Properties

## valid

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
标题是否符合 [MediaWiki 规则](https://www.mediawiki.org/wiki/Manual:PAGENAMEE_encoding)。

```js
// valid
Parser.config = 'zhwiki';
assert(!Parser.normalizeTitle('<').valid);
assert(!Parser.normalizeTitle('#a').valid);
assert(Parser.normalizeTitle('mw:').valid);
```

</details>

## ns

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
[命名空间](https://www.mediawiki.org/wiki/Help:Namespaces)编号。

```js
// ns
var title = Parser.normalizeTitle('A', 10);
assert.equal(title, 'Template:A');
assert.strictEqual(title.ns, 10);
title.ns = 0;
assert.equal(title, 'A');
```

</details>

## fragment

<details>
	<summary>✅ 展开</summary>

**type**: `string | undefined`  
[URI 片段](https://en.wikipedia.org/wiki/URI_fragment)。

```js
// fragment
var title = Parser.normalizeTitle('Wikitext');
assert.strictEqual(title.fragment, undefined);
title.fragment = 'Notes';
assert.equal(title, 'Wikitext#Notes');
```

</details>

## main

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
不含命名空间的标题主体部分。注意首字母将大写且下划线被替换为空格。

```js
// main
var title = Parser.normalizeTitle('template:birth_date');
assert.strictEqual(title.main, 'Birth date');
title.main = 'birth_month';
assert.strictEqual(title.main, 'Birth month');
```

</details>

## extension

<details>
	<summary>✅ 展开</summary>

*加入的版本: 1.1.0*

**type**: `string | undefined`  
小写的扩展名。

```js
// extension
var title = Parser.normalizeTitle('A.CSS');
assert.strictEqual(title.extension, 'css');
title.extension = 'js';
assert.equal(title, 'A.js');
```

</details>

## interwiki

<details>
	<summary>展开</summary>

**type**: `string`  
跨维基前缀。注意不含`:`，且使用默认的解析设置时不会包含任何跨维基的信息。

```js
// interwiki
Parser.config = 'zhwiki';
var title = Parser.normalizeTitle('mw:Main Page');
assert.strictEqual(title.interwiki, 'mw');
title.interwiki = 'metawiki';
assert.equal(title, 'metawiki:Main_Page');
```

</details>

## prefix

<details>
	<summary>展开</summary>

**type**: `string`  
命名空间标准前缀，只读。

```js
// prefix
assert.strictEqual(Parser.normalizeTitle('Wikipedia:A').prefix, 'Project:');
```

</details>

## title

<details>
	<summary>展开</summary>

**type**: `string`  
规范的完整标题，只读。注意首字母将大写且空格被替换为下划线。

```js
// title
assert.strictEqual(
	Parser.normalizeTitle('template:birth date').title,
	'Template:Birth_date',
);
```

</details>

# Methods

## autoConvert

<details>
	<summary>展开</summary>

执行单向转换。这会修改 [`main`](#main) 属性。

```js
// autoConvert
Parser.conversionTable.set('頁', '页');
var title = Parser.normalizeTitle('首頁');
assert.strictEqual(title.main, '首頁');
title.autoConvert();
assert.strictEqual(title.main, '首页');
```

</details>

## toSubjectPage

<details>
	<summary>展开</summary>

*加入的版本: 1.1.0*

切换为主页面。

```js
// toSubjectPage
var title = Parser.normalizeTitle('file talk:a.jpg');
title.toSubjectPage();
assert.equal(title, 'File:A.jpg');
```

</details>

## toTalkPage

<details>
	<summary>展开</summary>

*加入的版本: 1.1.0*

切换为讨论页面。

```js
// toTalkPage
var title = Parser.normalizeTitle('file:a.jpg');
title.toTalkPage();
assert.equal(title, 'File_talk:A.jpg');
```

</details>

## isTalkPage

<details>
	<summary>展开</summary>

*加入的版本: 1.1.0*

是否是讨论页面。

```js
// isTalkPage
var title = Parser.normalizeTitle('file talk:a.jpg');
assert(title.isTalkPage());
```

</details>

## toBasePage

<details>
	<summary>展开</summary>

*加入的版本: 1.1.0*

切换为上一级页面。

```js
// toBasePage
var title = Parser.normalizeTitle('A/AA/AAA');
title.toBasePage();
assert.equal(title, 'A/AA');
title.toBasePage();
assert.equal(title, 'A');
```

</details>

## toRootPage

<details>
	<summary>展开</summary>

*加入的版本: 1.1.0*

切换为根页面。

```js
// toRootPage
var title = Parser.normalizeTitle('A/AA/AAA');
title.toRootPage();
assert.equal(title, 'A');
```

</details>
