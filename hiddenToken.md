This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// text (Node.js)
var token = Parser.parse('{{{||x}}}').querySelector('hidden');
assert.equal(token, 'x');
assert.strictEqual(token.text(), '');
```

```js
// lint (Node.js)
var token = Parser.parse('{{{||<nowiki>}}}').querySelector('hidden');
assert.equal(token, '<nowiki>');
assert.deepStrictEqual(token.lint(), []);
```

```js
// toHtmlInternal (main)
var token = Parser.parse('{{{||x}}}').querySelector('hidden');
assert.equal(token, 'x');
assert.strictEqual(token.toHtmlInternal(), '');
```
