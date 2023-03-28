# HtmlToken
HTML标签，未进行匹配。这个类同时混合了 [AttributesToken](./04.-attrsibutesToken) 类的方法。

## 实例属性<a id="htmltoken.instance.properties"></a>

**name**: string<a id="htmltoken.name"></a>  
- 小写的标签名。

```js
var root = Parser.parse('<b>'),
    html = root.firstChild;
assert.strictEqual(html.name, 'b');
```

**closing**: boolean<a id="htmltoken.closing"></a>  
- 是否是闭合标签。

```js
var root = Parser.parse('</b>'),
    html = root.firstChild;
assert(html.closing === true);
```

**selfClosing**: boolean<a id="htmltoken.selfclosing"></a>  
- 是否是自闭合标签（可能不符合HTML5规范）。

```js
var root = Parser.parse('<b/>'),
    html = root.firstChild;
assert(html.selfClosing === true);
```

## 原型方法<a id="htmltoken.prototype.methods"></a>

**replaceTag**(tag: string): void<a id="htmltoken.replacetag"></a>  
- 修改标签。

```js
var root = Parser.parse('<b>'),
    html = root.firstChild;
html.replaceTag('i');
assert.strictEqual(root.toString(), '<i>');
```

**findMatchingTag**(): HtmlToken<a id="htmltoken.findmatchingtag"></a>  
- 搜索匹配的另一个标签，找不到或无效自封闭时会抛出不同错误。

```js
var root = Parser.parse('<p><b/></i><u></u><br>'),
    [p, b, i, u, u2, br] = root.children;
try {
    p.findMatchingTag();
    throw new Error();
} catch (e) {
    assert.strictEqual(e.message, 'unclosed tag: <p>');
}
try {
    b.findMatchingTag();
    throw new Error();
} catch (e) {
    assert.strictEqual(e.message, 'invalid self-closing tag: <b/>');
}
try {
    i.findMatchingTag();
    throw new Error();
} catch (e) {
    assert.strictEqual(e.message, 'unmatched closing tag: </i>');
}
assert.strictEqual(u.findMatchingTag(), u2);
assert.strictEqual(br.findMatchingTag(), br);
```

**fix**(): void<a id="htmltoken.fix"></a>  
- 尝试修复无效自封闭标签，无法修复时会抛出错误。

```js
var root = Parser.parse('<b>a<b/><div style="height:1em"/>');
for (const html of root.querySelectorAll('html')) {
    html.fix();
}
assert.strictEqual(root.toString(), '<b>a</b><div style="height:1em"></div>');
```