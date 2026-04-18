This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// escape (Node.js)
var {noEscape} = require("../mixin/noEscape");
var NoEscapeToken, token;
class S {
	escape() {
		return true;
	}
}
NoEscapeToken = noEscape(S);
token = new NoEscapeToken();
assert.strictEqual(token.escape(), undefined);
```
