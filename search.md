This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// default (Node.js)
var findIndex = require("../vendor/search").default;
assert.strictEqual(
	findIndex([1, 2, 2, 2, 3], 2, (item, needle) => item - needle),
	2,
);
assert.strictEqual(
	findIndex([1, 3, 5, 7, 9], 2, (item, needle) => item - needle),
	1,
);
```
