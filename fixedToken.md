This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// fixed (main)
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
assert.strictEqual(attr.fixed, true);
```

```js
// removeAt (main)
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
try {
	attr.removeAt(1);
} catch (e) {
	assert.strictEqual(e.message, 'AttributeToken cannot remove child nodes!');
}
assert.equal(attr, 'id=a');
```

```js
// insertAt (main)
var attr = Parser.parse('<p id=a>').querySelector('html-attr');
try {
	attr.insertAt('');
} catch (e) {
	assert.strictEqual(e.message, 'AttributeToken cannot insert child nodes!');
}
assert.equal(attr, 'id=a');
```
