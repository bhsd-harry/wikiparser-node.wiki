- [Parser 简介](#parser-简介)
- [Properties](#properties)
	- [config](#config)
	- [i18n](#i18n)
	- [conversionTable](#conversiontable)
	- [redirects](#redirects)
- [Methods](#methods)
	- [normalizeTitle](#normalizetitle)
	- [parse](#parse)
	- [isInterwiki](#isinterwiki)

# Parser 简介

程序的主入口是个名为 Parser 的对象。通常情况下，所有操作的第一步都是通过 [Parser.parse](#parse) 方法生成一个完整的语法树，然后再对语法树进行查询和修改，最后输出维基文本。

✅ 在 [Mini](./Home#mini) 和 [Browser](./Home#browser) 版本中可用。

```javascript
const Parser = require('wikiparser-node'); // CommonJS
```

或

```javascript
import Parser from 'wikiparser-node'; // ES module
```

# Properties

## config

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
指定解析设置的绝对路径或相对于 wikiparser-node 的路径。预设的解析设置包含[中文维基百科](https://zh.wikipedia.org)（`zhwiki`）、[萌娘百科](https://zh.moegirl.org.cn)（`moegirl`）和 [LLWiki](https://llwiki.org)（`llwiki`）。如需定制一个 MediaWiki 站点的解析设置，请参考 [`.schema.json`](../blob/main/config/.schema.json) 填入相关内容。

```js
Parser.config = 'zhwiki'; // 使用中文维基百科的设置
assert.strictEqual(Parser.normalizeTitle('WP:首页').ns, 4); // WP是Project空间的别名
```
</details>

## i18n

<details>
	<summary>✅ 展开</summary>

**type**: `string`  
指定[语法错误信息](./AstNode#lint)需要用到的语言文件的绝对路径或相对于 wikiparser-node 的路径。默认语言为英文，其他预设的语言包含[简体中文](../blob/main/i18n/zh-hans.json)和[繁体中文](../blob/main/i18n/zh-hant.json)。

```js
Parser.i18n = './i18n/zh-hans';
var [error] = Parser.parse('<!--').lint();
assert.strictEqual(error.message, '未闭合的HTML注释');
```
</details>

## conversionTable

<details>
	<summary>展开</summary>

**type**: `Map<string, string>`  
用于设置单向[语言变体转换](https://zh.wikipedia.org/wiki/Help:AC)。

```js
Parser.conversionTable.set('頁', '页');
assert.strictEqual(Parser.normalizeTitle('首頁').title, '首页');
```
</details>

## redirects

<details>
	<summary>展开</summary>

**type**: `Map<string, string>`  
用于设置[重定向](https://www.mediawiki.org/wiki/Help:Redirects)。注意页面名称必须首字母大写且空格需替换为下划线。

```js
Parser.redirects.set('Main_page', '首页');
assert.strictEqual(Parser.normalizeTitle('Main page').title, '首页');
```
</details>

# Methods

## normalizeTitle

<details>
	<summary>✅ 展开</summary>

**param**: `string` 标题（含或不含命名空间前缀）  
**param**: `number` 命名空间，默认为 `0`  
**returns**: [`Title`](./Title)   
规范化页面标题。注意使用默认的解析设置时不会包含任何跨维基的信息。

```js
Parser.config = 'moegirl'; // 跨维基前缀依赖每个MediaWiki站点具体的设定
assert.deepStrictEqual({...Parser.normalizeTitle('lang#注释', 10)}, {
    main: 'Lang',
    prefix: 'Template:',
    ns: 10,
    interwiki: '',
    fragment: '注释',
    valid: true,
    encoded: false,
    conversionTable: new Map(),
    redirects: new Map(),
});
assert.deepStrictEqual({...Parser.normalizeTitle('zhwp:首页')}, {
    main: '首页',
    prefix: '',
    ns: 0,
    interwiki: 'zhwp',
    fragment: undefined,
    valid: true,
    encoded: false,
    conversionTable: new Map(),
    redirects: new Map(),
});
```
</details>

## parse

<details>
	<summary>✅ 展开</summary>

**param**: `string` 维基文本  
**param**: `boolean` 是否嵌入  
**returns**: [`Token`](./Token)  
解析维基文本。

```js
assert.strictEqual(Parser.parse('<includeonly>a</includeonly><noinclude>b</noinclude>').text(), 'b');
assert.strictEqual(Parser.parse('<includeonly>a</includeonly><noinclude>b</noinclude>', true).text(), 'a');
```
</details>

## isInterwiki

<details>
	<summary>展开</summary>

**param**: `string` 链接标题  
**returns**: `RegExpExecArray | null`  
是否是[跨维基链接](https://www.mediawiki.org/wiki/Manual:Interwiki)。注意使用默认的解析设置时不会包含任何跨维基的信息。

```js
Parser.config = 'moegirl'; // 跨维基前缀依赖每个MediaWiki站点具体的设定
assert.deepStrictEqual(Parser.isInterwiki('zhwp:首页'), Object.assign(['zhwp:', 'zhwp'], {
    index: 0, input: 'zhwp:首页', groups: undefined,
}));
```
</details>
