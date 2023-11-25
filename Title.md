- [简介](#简介)
- [Properties](#properties)
	- [valid](#valid)
	- [ns](#ns)
	- [fragment](#fragment)
	- [main](#main)
	- [prefix](#prefix)
	- [interwiki](#interwiki)
	- [title](#title)
- [Methods](#methods)
	- [autoConvert](#autoconvert)

# 简介

Title 对象由 [Parser.normalizeTitle](./Parser#normalizetitle) 方法生成，代表一个页面的标题。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

# Properties

## valid

<details>
	<summary>✅ 展开</summary>

**type**: `boolean`  
标题是否符合 [MediaWiki 规则](https://www.mediawiki.org/wiki/Manual:PAGENAMEE_encoding)。

```js
assert.strictEqual(Parser.normalizeTitle('#').valid, false);
```
</details>

## ns

<details>
	<summary>✅ 展开</summary>

**type**: `number`  
[命名空间](https://www.mediawiki.org/wiki/Help:Namespaces)编号。

```js
assert.strictEqual(Parser.normalizeTitle('File:A.jpg').ns, 6);
```
</details>

## fragment

<details>
	<summary>✅ 展开</summary>

**type**: `string | undefined`  
[URI 片段](https://en.wikipedia.org/wiki/URI_fragment)。

```js
assert.strictEqual(Parser.normalizeTitle('首页').fragment, undefined);
assert.strictEqual(Parser.normalizeTitle('a#注释', 10).fragment, '注释');
```
</details>

## main

<details>
	<summary>展开</summary>

**type**: `string`  
不含命名空间的标题主体部分。注意首字母将大写且下划线被替换为空格。

```js
assert.strictEqual(
	Parser.normalizeTitle('template:birth_date').main,
	'Birth date',
);
```
</details>

## interwiki

<details>
	<summary>展开</summary>

**type**: `string`  
跨维基前缀。注意不含`:`，且使用默认的解析设置时不会包含任何跨维基的信息。

```js
Parser.config = 'moegirl';
assert.strictEqual(Parser.normalizeTitle('zhwp:首页').interwiki, 'zhwp');
```
</details>

## prefix

<details>
	<summary>展开</summary>

**type**: `string`  
命名空间标准前缀，只读。

```js
assert.strictEqual(Parser.normalizeTitle('模板:a').prefix, 'Template:');
```
</details>

## title

<details>
	<summary>展开</summary>

**type**: `string`  
规范的完整标题，只读。注意首字母将大写且空格被替换为下划线。

```js
assert.strictEqual(
	Parser.normalizeTitle('模板:birth date').title,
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
Parser.conversionTable.set('頁', '页');
var title = Parser.normalizeTitle('首頁');
assert.strictEqual(title.main, '首頁');
title.autoConvert();
assert.strictEqual(title.main, '首页');
```
</details>
