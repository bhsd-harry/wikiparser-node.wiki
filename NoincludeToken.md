# 简介
`<noinclude>`。会影响解析时的可见部分。

```js
var root = Parser.parse('a<noinclude>b</noinclude>');
assert.strictEqual(root.text(), 'ab');
```
