This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// pattern (main)
var {firstChild} = Parser.parse("''");
assert.deepStrictEqual(firstChild.pattern, /^(?:'{5}|'{2,3})$/u);
```

```js
// afterBuild (main)
var {firstChild} = Parser.parse("''");
try {
	firstChild.setText("'");
} catch (e) {
	assert.strictEqual(
		e.message,
		'QuoteToken cannot modify the syntax pattern!',
	);
}
```
