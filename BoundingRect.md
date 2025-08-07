This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// BoundingRect (Node.js)
var {BoundingRect} = require('../lib/rect');
var token = Parser.parse('{{a\n|b=1\n}}').querySelector('parameter'),
	rect = new BoundingRect(token, 5);
assert.equal(token, 'b=1\n');
assert.strictEqual(rect.start, 5);
assert.strictEqual(rect.top, 1);
assert.strictEqual(rect.left, 1);
```
