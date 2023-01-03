# DoubleUnderscoreToken
状态开关。

## 实例属性<a id="doubleunderscoretoken.instance.properties"></a>

**name**: string<a id="doubleunderscoretoken.name"></a>  
- 小写的状态开关名。

```js
var root = Parser.parse('__NOTOC__'),
    doubleUnderscore = root.firstChild;
assert.strictEqual(doubleUnderscore.name, 'notoc');
```