This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// text (Node.js)
var {hiddenToken} = require('../mixin/hidden');
var HiddenToken, token;
class S {}
HiddenToken = hiddenToken()(S);
token = new HiddenToken();
assert.strictEqual(token.text(), '');
```

```js
// lint (Node.js)
var {hiddenToken} = require('../mixin/hidden');
var HiddenToken, token;
class S {}
HiddenToken = hiddenToken()(S);
token = new HiddenToken();
assert.deepStrictEqual(token.lint(), []);
```

```js
// toHtmlInternal (main)
var {hiddenToken} = require('../mixin/hidden');
var HiddenToken, token;
class S {}
HiddenToken = hiddenToken()(S);
token = new HiddenToken();
assert.strictEqual(token.toHtmlInternal(), '');
```

```js
// dispatchEvent (main)
var {hiddenToken} = require('../mixin/hidden');
var event = new Event('test', {bubbles: true}),
	HiddenToken, token,
	stopped = false;
class S {
	dispatchEvent(e) {
		stopped = e.cancelBubble;
	}
}
HiddenToken = hiddenToken()(S);
token = new HiddenToken();
token.dispatchEvent(event);
assert.ok(stopped);
```
