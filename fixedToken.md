This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// fixed (main)
var {fixedToken} = require('../mixin/fixed');
var FixedToken, token;
class S {}
FixedToken = fixedToken(S);
token = new FixedToken();
assert.strictEqual(token.fixed, true);
```

```js
// removeAt (main)
var {fixedToken} = require('../mixin/fixed');
var FixedToken, token, error;
class S {
	constructorError() {
		throw new Error('test');
	}
}
FixedToken = fixedToken(S);
token = new FixedToken();
try {
	token.removeAt();
} catch (e) {
	error = e;
}
assert.strictEqual(error.message, 'test');
```

```js
// insertAt (main)
var {fixedToken} = require('../mixin/fixed');
var FixedToken, token, error;
class S {
	constructorError() {
		throw new Error('test');
	}
}
FixedToken = fixedToken(S);
token = new FixedToken();
try {
	token.insertAt();
} catch (e) {
	error = e;
}
assert.strictEqual(error.message, 'test');
```
