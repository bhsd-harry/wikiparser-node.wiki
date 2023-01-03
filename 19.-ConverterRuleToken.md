# ConverterRuleToken
单条转换规则。

## 实例属性<a id="converterruletoken.instance.properties"></a>

**variant**: string<a id="converterruletoken.variant"></a>  
- 规则对应的语言变体。

```js
var root = Parser.parse('-{繁體=>zh-hans:繁体}-'),
    converterRule = root.querySelector('converter-rule');
assert.strictEqual(converterRule.variant, 'zh-hans');
```

**unidirectional**: boolean<a id="converterruletoken.unidirectional"></a>  
- 是否是单向转换。

```js
var root = Parser.parse('-{繁體=>zh-hans:繁体}-'),
    converterRule = root.querySelector('converter-rule');
assert(converterRule.unidirectional === true);
```

**bidirectional**: boolean<a id="converterruletoken.bidirectional"></a>  
- 是否是双向转换。

```js
var root = Parser.parse('-{zh-hans:繁体}-'),
    converterRule = root.querySelector('converter-rule');
assert(converterRule.bidirectional === true);
```

## 原型方法<a id="converterruletoken.prototype.methods"></a>

**noConvert**(): void<a id="converterruletoken.noconvert"></a>  
- 更改规则使得内容不会转换。

```js
var root = Parser.parse('-{繁體=>zh-hans:繁體}-'),
    converterRule = root.querySelector('converter-rule');
converterRule.noConvert();
assert.strictEqual(root.toString(), '-{繁體}-');
```

**setTo**(to: string): void<a id="converterruletoken.setto"></a>  
- 修改转换结果。

```js
var root = Parser.parse('-{繁體=>zh-hans:繁體}-'),
    converterRule = root.querySelector('converter-rule');
converterRule.setTo('繁体');
assert.strictEqual(root.toString(), '-{繁體=>zh-hans:繁体}-');
```

**setVariant**(variant: string): void<a id="converterruletoken.setvariant"></a>  
- 修改转换规则对应的语言变体。

```js
var root = Parser.parse('-{繁體=>zh-hans:繁體}-'),
    converterRule = root.querySelector('converter-rule');
converterRule.setVariant('zh-cn');
assert.strictEqual(root.toString(), '-{繁體=>zh-cn:繁體}-');
```

**setFrom**(from: string): void<a id="converterruletoken.setfrom"></a>  
- 对单项转换规则，修改待转换的内容。

```js
var root = Parser.parse('-{繁體=>zh-hans:繁体}-'),
    converterRule = root.querySelector('converter-rule');
converterRule.setFrom('正體');
assert.strictEqual(root.toString(), '-{正體=>zh-hans:繁体}-');
```

**makeUnidirectional**(from: string): void<a id="converterruletoken.makeunidirectional"></a>  
- [setFrom](#converterruletoken.setfrom) 方法的別名，但这里再提供一个将双向转换规则改为单向转换的例子。

```js
var root = Parser.parse('-{zh-hant:繁體;zh-hans:繁体}-'),
    [hantRule, hansRule] = root.querySelectorAll('converter-rule');
hantRule.setFrom('正體');
hansRule.setFrom('正體');
assert.strictEqual(root.toString(), '-{正體=>zh-hant:繁體;正體=>zh-hans:繁体}-');
```

**makeBidirectional**(): void<a id="converterruletoken.makebidirectional"></a>  
- 将规则改为双向转换。

```js
var root = Parser.parse('-{繁體=>zh-hans:繁体}-'),
    converterRule = root.querySelector('converter-rule');
converterRule.makeBidirectional();
assert.strictEqual(root.toString(), '-{zh-hans:繁体}-');
```