This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// getPadding (Node.js)
var {padded} = require("../mixin/padded");
var PaddedToken, token;
class S {
	getPadding() {
		return 0;
	}
}
PaddedToken = padded("test")(S);
token = new PaddedToken();
assert.strictEqual(token.getPadding(), 4);
```
