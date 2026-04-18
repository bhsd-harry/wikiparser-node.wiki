This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// getGaps (Node.js)
var {gapped} = require("../mixin/gapped");
var GappedToken, token;
class S {}
GappedToken = gapped()(S);
token = new GappedToken();
assert.strictEqual(token.getGaps(), 1);
```
