# 简介
`<includeonly>`。会影响解析时的可见部分。

```js
var root = Parser.parse('a<includeonly>b</includeonly>');
assert.strictEqual(root.text(), 'a');
```

## 实例属性<a id="includetoken.instance.properties"></a>

**closed**: boolean<a id="includetoken.closed"></a>  
- 是否闭合。

```js
var root = Parser.parse('<includeonly>a'),
    include = root.firstChild;
assert(include.closed === false);
```

**selfClosed**: boolean<a id="includetoken.selfclosed"></a>  
- 是否自闭合。

```js
var root = Parser.parse('<includeonly/>'),
    include = root.firstChild;
assert(include.selfClosing === true);
```

## 原型属性<a id="includetoken.prototype.properties"></a>  

**innerText**: string<a id="includetoken.innertext"></a>  
- 标签内部文本（总是不可见）。

```js
var root = Parser.parse('<includeonly>a</includeonly>'),
    include = root.firstChild;
assert.strictEqual(include.innerText, 'a');
```

**clientHeight**: number<a id="includetoken.clientheight"></a>  
**clientWidth**: number<a id="includetoken.clientWidth"></a>  
- 标签内部文本的行高和最后一行的列宽。

```js
var root = Parser.parse('<includeonly>ab\nc</includeonly>'),
    include = root.firstChild;
assert.strictEqual(include.clientHeight, 2);
assert.strictEqual(include.clientWidth, 1);
```