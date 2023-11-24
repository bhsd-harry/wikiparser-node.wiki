# TdToken
表格单元格。

## 原型属性<a id="tdtoken.prototype.properties"></a>

**subtype**: 'td'\|'th'\|'caption'<a id="tdtoken.subtype"></a>  
- 单元格类型。

```js
var root = Parser.parse('{|\n|+\n!\n|\n|}'),
    [caption, th, td] = root.querySelectorAll('td');
assert.strictEqual(caption.subtype, 'caption');
assert.strictEqual(th.subtype, 'th');
assert.strictEqual(td.subtype, 'td');
```

**rowspan**: number<a id="tdtoken.rowspan"></a>  

```js
var root = Parser.parse('{|\n|\n|}'),
    td = root.querySelector('td');
assert.strictEqual(td.rowspan, 1);
```

**colspan**: number<a id="tdtoken.colspan"></a>  

```js
var root = Parser.parse('{|\n|\n|}'),
    td = root.querySelector('td');
assert.strictEqual(td.colspan, 1);
```

**innerText**: string<a id="tdtoken.innertext"></a>  
- 内部可见文本。

```js
var root = Parser.parse('{|\n|<!-- -->\na\n|}'),
    td = root.querySelector('td');
assert.strictEqual(td.innerText, '\na');
```