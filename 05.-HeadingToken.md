# HeadingToken
章节标题。

## 实例属性<a id="headingtoken.instance.properties"></a>

**name**: string<a id="headingtoken.name"></a>  
- 字符串格式的标题层级。

```js
var root = Parser.parse('==a=='),
    header = root.firstChild;
assert.strictEqual(header.name, '2');
```

## 原型属性<a id="headingtoken.prototype.properties"></a>

**innerText**: string<a id="headingtoken.innertext"></a>  
- 标题内部可见文本。

```js
var root = Parser.parse('==<noinclude>a</noinclude><includeonly>b</includeonly>=='),
    header = root.firstChild;
assert.strictEqual(header.innerText, 'a');
```

## 原型方法<a id="headingtoken.prototype.methods"></a>

**setLevel**(n: number): void<a id="headingtoken.setlevel"></a>  
- 修改标题层级。

```js
var root = Parser.parse('==a=='),
    header = root.firstChild;
header.setLevel(3);
assert.strictEqual(root.toString(), '===a===');
```