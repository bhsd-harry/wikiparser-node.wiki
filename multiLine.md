This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// toString (Node.js)
var {multiLine} = require('../mixin/multiLine');
var MultiLineToken, token;
class S {
	toString(skip, sep) {
		return ['a', 'b', 'c'].join(sep);
	}
}
MultiLineToken = multiLine(S);
token = new MultiLineToken();
assert.strictEqual(token.toString(), 'a\nb\nc');
```

```js
// text (Node.js)
var {multiLine} = require('../mixin/multiLine');
var MultiLineToken, token;
class S {
	text(sep) {
		return ['a', '\n \n', 'c'].join(sep);
	}
}
MultiLineToken = multiLine(S);
token = new MultiLineToken();
assert.strictEqual(token.text(), 'a\nc');
```

```js
// getGaps (Node.js)
var {multiLine} = require('../mixin/multiLine');
var MultiLineToken, token;
class S {}
MultiLineToken = multiLine(S);
token = new MultiLineToken();
assert.strictEqual(token.getGaps(), 1);
```

```js
// print (main)
var {multiLine} = require('../mixin/multiLine');
var MultiLineToken, token;
class S {
	print({sep}) {
		return ['a', 'b', 'c'].join(sep);
	}
}
MultiLineToken = multiLine(S);
token = new MultiLineToken();
assert.strictEqual(token.print(), 'a\nb\nc');
```
