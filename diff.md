This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// cmd (Node.js)
var {cmd} = require('../util/diff');
(async () => {
	assert.strictEqual(await cmd('ls', ['-a', 'index.ts']), 'index.ts\n');
	assert.strictEqual(await cmd('index.ts', []), undefined);
})();
```
