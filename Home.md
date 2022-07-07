# 简介
wikiparser-node 是一款由 Bhsd 开发的基于 [Node.js](https://github.com/nodejs/node) 环境的离线[维基文本](https://www.mediawiki.org/wiki/Wikitext)语法解析器，可以解析绝大部分的维基语法并生成[语法树](https://en.wikipedia.org/wiki/Abstract_syntax_tree)，还可以很方便地对语法树进行查询和修改，最后返回修改后的维基文本。语法树的每个节点对应一个仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的类 Token。本 Wiki 将依次介绍不同维基语法对应的各类 Token 可用的属性和方法。

# 目录
<details>
    <summary>展开</summary>

1. [Parser](#parser)
    1. [方法](#parser.methods)
        1. [parse](#parser.parse)
        2. [isInterwiki](#parser.isinterwiki)
        3. [normalizeTitle](#parser.normalizetitle)
        4. [getTool](#parser.gettool)
    2. [属性](#parser.properties)
        1. [config](#parser.config)
2. [AstElement](#astelement)
3. [Token](#token)
4. [CommentToken](#commenttoken)
5. [ExtToken](#exttoken)
6. [AttributeToken](#attributetoken)
7. [HeadingToken](#headingtoken)
8. [ArgToken](#argtoken)
9. [TranscludeToken](#transcludetoken)
10. [ParameterToken](#parametertoken)
11. [HtmlToken](#htmltoken)
12. [TableToken](#tabletoken)
13. [TdToken](#tdtoken)
14. [DoubleUnderscoreToken](#doubleunderscoretoken)
15. [LinkToken](#linktoken)
16. [CategoryToken](#categorytoken)
17. [FileToken](#filetoken)
18. [ImageParameterToken](#imageparametertoken)
19. [ExtLinkToken](#extlinktoken)
20. [MagicLinkToken](#magiclinktoken)
21. [ConverterToken](#convertertoken)
22. [ConverterRuleToken](#converterruletoken)
23. [选择器](#选择器)
24. [$ (TokenCollection)](#-tokencollection)
</details>

# Parser
首先介绍解析工具的入口。通常情况下，所有操作的第一步都是通过 [Parser.parse](#parser.parse) 方法生成一个完整的语法树，然后再对语法树进行查询和修改，最后输出维基文本。

```js
var Parser = require('wikiparser-node');
```

## 方法<a id="parser.methods"></a>

**parse**(wikitext: string, include?: boolean = false): [Token](#token)<a id="parser.parse"></a>
- 解析维基文本。

```js
var wikitext = '<includeonly>include</includeonly><noinclude>noinclude</noinclude>',
    include = Parser.parse(wikitext, true),
    noinclude = Parser.parse(wikitext);
assert(include.text() === 'include'); // Token.text()方法只保留有效部分，详见后文Token章节
assert(noinclude.text() === 'noinclude');
```

**isInterwiki**(title: string): RegExpMatchArray<a id="parser.isinterwiki"></a>
- 指定的标题是否是跨维基。

```js
assert(Boolean(Parser.isInterwiki('zhwiki:首页')));
```

**normalizeTitle**(title: string, defaultNs?: number = 0): string<a id="parser.normalizetitle"></a>
- 规范化页面标题。

```js
assert(Parser.normalizeTitle('lj', 10) === 'Template:Lj');
```

**getTool**(): typeof [$](#-tokencollection)<a id="parser.gettool"></a>
- 加载[批量操作工具](#-tokencollection)。

## 属性<a id="parser.properties"></a>

**config**: string<a id="parser.config"></a>
- 指定解析设置 JSON 文件的相对或绝对路径。

```js
assert(Parser.config === './config/default'); // 这是默认设置的相对路径
```

[返回目录](#目录)
