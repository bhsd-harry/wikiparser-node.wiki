This is an internal document. For visitors, you can now go back to the [home page](./Home).

```js
// debug (main)
var {firstChild} = Parser.parse('__toc__'),
	token, cloned;
assert.equal(firstChild.type, 'double-underscore');
try {
	firstChild.setText('');
} catch {}
// assert.equal(firstChild, '__toc__');

token = Parser.parse('{{{!}}').firstChild;
({firstChild} = token);
assert.equal(firstChild.type, 'table-syntax');
try {
	firstChild.length = 1;
} catch {}
assert.equal(firstChild, '{{{!}}');

({firstChild: {firstChild}} = Parser.parse('[[a]]'));
assert.equal(firstChild.type, 'link-target');
try {
	firstChild.append('<');
} catch {}
assert.equal(firstChild, 'a');

token = Parser.parse('-{zh-cn:a}-')
	.querySelector('converter-rule');
({firstChild} = token);
assert.equal(firstChild.type, 'converter-rule-variant');
cloned = firstChild.cloneNode();
cloned.setText('!');
try {
	firstChild.safeReplaceWith(cloned);
} catch {}
assert.equal(token, 'zh-cn:a');
```
