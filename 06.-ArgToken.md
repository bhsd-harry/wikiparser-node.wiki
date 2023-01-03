# ArgToken
被 `{{{}}}` 包裹的模板参数。

## 实例属性<a id="argtoken.instance.properties"></a>

**name**: string<a id="argtoken.name"></a>  
- 参数名。

```js
var root = Parser.parse('{{{a}}}'),
    arg = root.firstChild;
assert.strictEqual(arg.name, 'a');
```

## 原型方法<a id="argtoken.prototype.methods"></a>

**setName**(name: any): void<a id="argtoken.setname"></a>  
- 修改参数名。

```js
var root = Parser.parse('{{{a}}}'),
    arg = root.firstChild;
arg.setName('b');
assert.strictEqual(root.toString(), '{{{b}}}');
```

**setDefault**(value: any): void<a id="argtoken.setdefault"></a>  
- 设置或修改参数预设值。

```js
var root = Parser.parse('{{{a}}}'),
    arg = root.firstChild;
arg.setDefault('b');
assert.strictEqual(root.toString(), '{{{a|b}}}');
```