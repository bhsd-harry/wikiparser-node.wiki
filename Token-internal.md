This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// insertAt (main)
var {getAcceptable} = require("../lib/ranges");
var root = Parser.parse("");
root.setAttribute("acceptable", getAcceptable({AstText: 0}));
try {
	root.insertAt("");
} catch (e) {
	assert.strictEqual(
		e.message,
		"Token cannot insert a AstText at position 1!",
	);
}
try {
	root.insertAt("", -1);
} catch (e) {
	assert.strictEqual(
		e.message,
		`Token violates the order of acceptable nodes by inserting a child node at position 0!`,
	);
}
```

```js
// removeAt (main)
var {getAcceptable, Ranges} = require("../lib/ranges");
var root = Parser.parse("a<b>");
root.protectChildren(new Ranges(1));
try {
	root.removeAt(-1);
} catch (e) {
	assert.strictEqual(
		e.message,
		"Token cannot remove the child node at position 1!",
	);
}
root.setAttribute("acceptable", getAcceptable({AstText: 0, HtmlToken: 1}));
try {
	root.removeAt(0);
} catch (e) {
	assert.strictEqual(
		e.message,
		`Token violates the order of acceptable nodes by removing the child node at position 0!`,
	);
}
```
