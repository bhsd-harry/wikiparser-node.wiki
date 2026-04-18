This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// getCommon (Node.js)
var {getCommon} = require("../util/html");
assert.strictEqual(getCommon("##", "##"), 2);
assert.strictEqual(getCommon("##", "#"), 1);
assert.strictEqual(getCommon("#*", "##"), 1);
```

```js
// getId (main)
var {getId} = require("../util/html");
var root = Parser.parse("_ -{}-<br> &lt;__");
assert.strictEqual(getId(root), "-{}-_<");
assert.strictEqual(getId(root.childNodes), "-{}-_<");
```
