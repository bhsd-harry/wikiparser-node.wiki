This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// getAttribute (Node.js)
var {padded} = require("../mixin/padded");
var PaddedToken, token;
class S {
	getAttribute(key) {
		return key;
	}
}
PaddedToken = padded("test")(S);
token = new PaddedToken();
assert.strictEqual(token.getAttribute("test"), "test");
assert.strictEqual(token.getAttribute("padding"), 4);
```
