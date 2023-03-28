# 简介
wikiparser-node 解析生成的语法树的每个节点均为一个 [Token](#token) 对象。Token 类的父类 [AstElement](#astelement) 是仿照 [HTMLElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement) 类设计的，属性和方法也和 HTMLElement 类非常相似。本页面将首先简单列举 AstElement 类与 HTMLElement 类相仿的属性和方法，然后介绍 Token 类的特有属性和方法。

# AstElement
以下仅简单列举 AstElement 类与 HTMLElement 类相仿的属性和方法。比较特殊的一点在于 AstElement 对象的位置由起始字符的行列号代表，高度为对应文本的行数，宽度为最后一行的字数。另外关于 [matches](#astelement.matches) 等依赖选择器的方法，详见[选择器](./20.-选择器)。

## 实例属性<a id="astelement.instance.properties"></a>

**childNodes**: (string\|this)[]<a id="astelement.childnodes"></a>  

## 原型属性<a id="astelement.prototype.properties"></a>

**children**: this[]<a id="astelement.children"></a>  
**firstChild**: string\|this\|undefined<a id="astelement.firstchild"></a>  
**firstElementChild**: this\|undefined<a id="astelement.firstelementchild"></a>  
**lastChild** string\|this\|undefined<a id="astelement.lastchild"></a>  
**lastElementChild**: this\|undefined<a id="astelement.lastelementchild"></a>  
**ownerDocument**: this\|undefined<a id="astelement.ownerdocument"></a>  
**isConnected**: boolean<a id="astelement.isconnected"></a>  
**parentNode**: this\|undefined<a id="astelement.parentnode"></a>  
**parentElement**: this\|undefined<a id="astelement.parentelement"></a>  
**nextSibling**: string\|this\|undefined<a id="astelement.nextsibling"></a>  
**nextElementSibling**: this\|undefined<a id="astelement.nextelementsibling"></a>  
**previousSibling**: string\|this\|undefined<a id="astelement.previoussibling"></a>  
**previousElementSibling**: this\|undefined<a id="astelement.previouselementsibling"></a>  
**outerText**: string<a id="astelement.outertext"></a>  
**hidden**: boolean<a id="astelement.hidden"></a>  
**offsetHeight**: number<a id="astelement.offsetheight"></a>  
**offsetWidth**: number<a id="astelement.offsetwidth"></a>  
**offsetTop**: number<a id="astelement.offsettop"></a>  
**offsetLeft**: number<a id="astelement.offsetleft"></a>  
**style**: {top: number, left: number, height: number, width: number, padding: number}<a id="astelement.style"></a>  
**images**: this[]<a id="astelement.images"></a>  
**links**: this[]<a id="astelement.links"></a>  
**embeds**: this[]<a id="astelement.embeds"></a>  

## 原型方法<a id="astelement.prototype.methods"></a>

**isEqualNode**(node: this): boolean<a id="astelement.isequalnode"></a>  
**cloneNode**(): this<a id="astelement.clonenode"></a>  
**hasAttribute**(key: PropertyKey): boolean<a id="astelement.hasattribute"></a>  
**getAttribute**(key: PropertyKey): string\|undefined<a id="astelement.getattribute"></a>  
**getAttributeNames**(): string[]<a id="astelement.getattributenames"></a>  
**hasAttributes**(): boolean<a id="astelement.hasattributes"></a>  
**setAttribte**(key: PropertyKey, value: any): this<a id="astelement.setattribute"></a>  
**removeAttribute**(key: PropertyKey): void<a id="astelement.removeattribute"></a>  
**toggleAttribute**(key: PropertyKey, force?: boolean): void<a id="astelement.toggleattribute"></a>  
**hasChildNodes**(): boolean<a id="astelement.haschildnodes"></a>  
**contains**(node: this): boolean<a id="astelement.contains"></a>  
**removeChild**(node: this): this<a id="astelement.removechild"></a>  
**appendChild**(node: string\|this): string\|this<a id="astelement.appendchild"></a>  
**append**(...elements: string\|this): void<a id="astelement.append"></a>  
**insertBefore**(node: string\|this, reference: this): string\|this<a id="astelement.insertbefore"></a>  
**prepend**(...elements: string\|this): void<a id="astelement.prepend"></a>  
**replaceChild**(newChild: string\|this, oldChild: this): this<a id="astelement.replacechild"></a>  
**replaceChildren**(...elements: string\|this): void<a id="astelement.replacechildren"></a>  
**after**(...element: string\|this): void<a id="astelement.after"></a>  
**before**(...element: string\|this): void<a id="astelement.before"></a>  
**remove**(): void<a id="astelement.remove"></a>  
**replaceWith**(...elements: string\|this): void<a id="astelement.replacewith"></a>  
**normalize**(): void<a id="astelement.normalize"></a>  
**getRootNode**(): this<a id="astelement.getrootnode"></a>  
**addEventListener**(type: string, listener: (e: event, data: any) => void, options?: {once: boolean}): void<a id="astelement.addeventlistener"></a>  
**removeEventListener**(type: string, listener: (e: event, data: any) => void): void<a id="astelement.removeeventlistener"></a>  
**dispatchEvent**(e: event, data: any): void<a id="astelement.dispatchevent"></a>  
**matches**(selector: string): boolean<a id="astelement.matches"></a>  
**compareDocumentPosition**(other: this): number<a id="astelement.comparedocumentposition"></a>  
**closest**(selector: string): this\|undefined<a id="astelement.closest"></a>  
**querySelector**(selector: string): this\|undefined<a id="astelement.queryselector"></a>  
**querySelectorAll**(selector: string): this[]<a id="astelement.queryselectorall"></a>  
**getElementsByClassName**(className: string): this[]<a id="astelement.getelementsbyclassname"></a>  
**getElementsByTagName**(tagName: string): this[]<a id="astelement.getelementsbytagname"></a>  
**getBoundingClientRect**(): {height: number, width: number, top: number, left: number}<a id="astelement.getboundingclientrect"></a>  
**splitText**(i: number, offset: number): string<a id="astelement.splittext"></a>  

# Token
这是所有特定维基语法对应节点的基础类。

## 实例属性<a id="token.instance.properties"></a>

**type**: string<a id="token.type"></a>  
- 根节点的值为 `root`，下表整理了目前所有定义的 `type` 属性。
<details>
    <summary>展开</summary>

|type|说明|
|:-:|-|
|root|根节点
|plain|普通节点
|onlyinclude|`<onlyinclude>`
|[noinclude](./02.-CommentToken等#noincludetoken)|`<noinclude>`
|[include](./02.-CommentToken等#includetoken)|`<includeonly>`
|[comment](./02.-CommentToken等#commenttoken)|HTML 注释
|[ext](./03.-ExtToken)|扩展标签
|[ext-attrs](./04.-attrsibutesToken)|扩展标签属性
|ext-inner|扩展标签内部
|[arg](./06.-ArgToken)|`{{{}}}`包裹的参数
|arg-name|参数名
|arg-default|参数预设值
|[template](./07.-TranscludeToken)|模板
|template-name|模板名
|[magic-word](./07.-TranscludeToken)|魔术字
|invoke-module|Lua 模块名
|invoke-function|Lua 函数名
|[parameter](./08.-ParameterToken)|模板参数
|parameter-key|模板参数名
|parameter-value|模板参数值
|[heading](./05.-HeadingToken)|章节标题
|heading-title|章节标题文本
|[html](./09.-HtmlToken)|HTML 标签
|[html-attrs](./04.-attrsibutesToken)|HTML 标签属性
|[table](./10.-TableToken)|表格
|tr|表格行
|[td](./11.-TdToken)|表格单元格
|[table-attrs](./04.-attrsibutesToken)|表格属性
|td-inner|表格单元格内的文本
|[double-underscore](./12.-DoubleUnderscoreToken)|状态开关
|hr|水平线
|[link](./13.-LinkToken)|内链
|link-target|内链目标
|link-text|内链文本
|[category](./14.-CategoryToken)|分类
|[file](./15.-FileToken和GalleryImageToken#filetoken)|文件内链
|[gallery-image](./15.-FileToken和GalleryImageToken#galleryimagetoken)|`<gallery>`标签内的图片
|[image-parameter](./16.-ImageParameterToken)|图片内链参数
|quote|单引号（斜体和粗体）
|[ext-link](./17.-ExtLinkToken和MagicLinkToken#extlinktoken)|外链
|ext-link-url|外链网址
|ext-link-text|外链文本
|[free-ext-link](./17.-ExtLinkToken和MagicLinkToken#magiclinktoken)|自由外链
|list|位于行首的各类列表
|dd|不在行首的`:`缩进
|[converter](./18.-ConverterToken)|转换语法
|converter-flags|转换 flag 集
|converter-flag|单个转换 flag
|[converter-rule](./19.-ConverterRuleToken)|单条转换规则
|converter-rule-noconvert|不转换的文本
|converter-rule-variant|单条转换规则对应的语言变体
|converter-rule-to|单条转换规则转换后的结果
|converter-rule-from|单条转换规则转换前的文本
</details>

```js
var root = Parser.parse(wikitext);
assert.strictEqual(root.type, 'root');
```

## 原型属性<a id="token.prototype.properties"></a>

**previousVisibleSibling**: string\|Token\|undefined<a id="token.previousvisiblesibling"></a>  
**nextVisibleSibling**: string\|Token\|undefined<a id="token.nextvisiblesibling"></a>  
- 类似 [previousSibling](#astelement.previoussibling) 和 [nextSibling](#astelement.nextsibling)，但过滤掉了所有不可见的纯文本或 Token 子节点。

```js
var root = Parser.parse(';<!-- -->__notoc__<includeonly></includeonly>:'),
    [dt,,,, dd] = root.children;
assert.strictEqual(dd.previousVisibleSibling, dt);
assert.strictEqual(dt.nextVisibleSibling, dd);
```

**eof**: boolean<a id="token.eof"></a>  
- 从AST的意义上是否位于文档末尾，忽略末尾的空白字符。

```js
var root = Parser.parse('<gallery>a.jpg</gallery>\n'),
    image = root.querySelector('gallery-image');
assert(image.eof === true);
```

## 原型方法<a id="token.prototype.methods"></a>

**destroy**(): void<a id="token.destroy"></a>  
- 销毁节点，只能对根节点使用。

**getAncestors**(): Token[]<a id="token.getancestors"></a>  
- 获取所有祖先节点。

```js
var root = Parser.parse('<ref/>'),
    attr = root.querySelector('ext-attrs');
assert.deepStrictEqual(attr.getAncestors(), [attr.parentElement, root]);
```

**isPlain**(): boolean<a id="token.isplain"></a>  
- 是否是基础类（即无特殊维基语法要求的 Token）。

```js
var root = Parser.parse(wikitext);
assert(root.isPlain() === true); // 根节点总是基础类
```

**toString**(): string<a id="token.tostring"></a>  
- 还原为完整的维基文本。

```js
var root = Parser.parse(wikitext);
assert.strictEqual(root.toString(), wikitext); // 解析是可逆的
```

**setText**(text: string, i: number): void<a id="token.settext"></a>  
- 只能通过这个方法修改指定位置上的纯字符串节点。

```js
var root = Parser.parse('');
root.setText('string', 0);
assert.strictEqual(root.toString(), 'string');
```

**getLine**(n: number): string<a id="token.getline"></a>  
- 获取第 n 行（从 0 开始计数）的文本。

```js
var root = Parser.parse('a\nb');
assert.strictEqual(root.getLine(1), 'b');
```

**safeReplaceWith**(token: Token): void<a id="token.safereplacewith"></a>  
- 将节点替换为一个同类节点，相当于[replaceWith](#astelement.replacewith)，但适用于父节点有规定的子节点顺序时。

**sections**(): Token\[][]<a id="token.sections"></a>  
- 将页面分割为章节，每个章节对应一个 Token 数组。

```js
var root = Parser.parse('a\n==b==\nc\n===d===\n'),
    {childNodes} = root,
    sections = root.sections();
assert.deepStrictEqual(sections, [childNodes.slice(0, 1), childNodes.slice(1), childNodes.slice(3)]);
```

**section**(n: number): Token[]<a id="token.section"></a>  
- 仅获取指定章节。

```js
var root = Parser.parse('a\n==b==\nc\n===d===\n'),
    section = root.section(0); // 序言对应的编号为 0
assert.deepStrictEqual(section, [root.firstChild]);
```

**findEnclosingHtml**(tag?: string): [Token, Token]<a id="token.findenclosinghtml"></a>  
- 搜索包裹当前 Token 的 HTML 标签对，不指定`tag`参数时会搜索任意 HTML 标签。

```js
var root = Parser.parse('<p>{{a}}</p>'),
    template = root.querySelector('template');
assert.deepStrictEqual(template.findEnclosingHtml('p'), [root.firstChild, root.lastChild]);
```

**getCategories**(): [string, string][]<a id="token.getcategories"></a>  
- 获取所有分类和对应的排序关键字。

```js
var root = Parser.parse('[[category:a|*]]');
assert.deepStrictEqual(root.getCategories(), [['Category:A', '*']]);
```

**redoQuotes**(): void<a id="token.redoquotes"></a>  
- 经过一系列编辑操作后，重新局部解析`'`。注意这个方法会忽略所有 Token，只解析当前节点的直接纯文本子节点。

```js
var root = Parser.parse("'''a'''");
root.lastElementChild.setText("''");
assert.strictEqual(root.toString(), "'''a''");
root.redoQuotes();
assert.deepStrictEqual(root.childNodes.map(String), ["'", "''", "a", "''"]);
```

**echo**(): void<a id="token.echo"></a>  
- 以仿照XML的格式在屏幕上打印解析生成的语法树。

**json**(file: string): object<a id="token.json"></a>  
- 将解析生成的语法树保存为JSON文件。

```js
var root = Parser.parse("<ref>{{T|<br>\n----\n[[File:F|thumb|''[//example.net]'']]}}</ref>");
root.echo();
root.json('example'); // JSON格式的输出结果将保存至 /printed/example.json 文件
```