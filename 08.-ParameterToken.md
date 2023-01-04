# ParameterToken
模板或魔术字的参数。

## 实例属性<a id="parametertoken.instance.properties"></a>

**name**: string<a id="parametertoken.name"></a>  
- 参数名。

```js
var root = Parser.parse('{{a|b| c = 1}}'),
    [anonymous, named] = root.querySelectorAll('parameter');
assert.strictEqual(anonymous.name, '1');
assert.strictEqual(named.name, 'c');
```

**anon**: boolean<a id="parametertoken.anon"></a>  
- 是否是匿名参数。

```js
var root = Parser.parse('{{a|b| c = 1}}'),
    [anonymous, named] = root.querySelectorAll('parameter');
assert(anonymous.anon === true);
assert(named.anon === false);
```

## 原型属性<a id="parametertoken.prototype.properties"></a>

**value**: string<a id="parametertoken.value"></a>  
- 参数值。实际上获得自[getValue](#parametertoken.getvalue)方法。

```js
var root = Parser.parse('{{a| b | c = 1 }}'),
    [anonymous, named] = root.querySelectorAll('parameter');
assert.strictEqual(anonymous.value, ' b '); // 模板的匿名参数保留首尾的空白字符
assert.strictEqual(named.value, '1'); // 模板的命名参数不保留首尾的空白字符
```

## 原型方法<a id="parametertoken.prototype.methods"></a>

**getValue**(): string<a id="parametertoken.getvalue"></a>  
- 获取参数值。

```js
var root = Parser.parse('{{a| b | c = 1 }}'),
    [anonymous, named] = root.querySelectorAll('parameter');
assert.strictEqual(anonymous.getValue(), ' b '); // 模板的匿名参数保留首尾的空白字符
assert.strictEqual(named.getValue(), '1'); // 模板的命名参数不保留首尾的空白字符
```

**setValue**(value: any): void<a id="parametertoken.setvalue"></a>  
- 设置参数值。

```js
var root = Parser.parse('{{a|b=1}}'),
    param = root.querySelector('parameter');
param.setValue(' 2 ');
assert.strictEqual(root.toString(), '{{a|b= 2 }}'); // setValue方法总是保留空白字符，哪怕是无效的
```

**rename**(key: string, force?: boolean = false): void<a id="parametertoken.rename"></a>  
- 重命名参数，可选是否在导致重复参数时抛出错误。

```js
var root = Parser.parse('{{a|b=1|c=2}}'),
    param = root.querySelector('parameter');
try {
    param.rename('c');
    throw new Error();
} catch (e) {
    assert.strictEqual(e.message, '参数更名造成重复参数：c');
}
```