This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// expandedMagicWords (main)
var {expandedMagicWords} = require("../render/magicWords");
var parserFunction = new Set(
	// eslint-disable-next-line unicorn/no-array-callback-reference
	Parser.getConfig().parserFunction.slice(0, 2).flatMap(Object.values),
);
for (const word of expandedMagicWords) {
	assert.ok(parserFunction.has(word), `"${word}" is not a magic word.`);
}
```
