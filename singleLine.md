This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// toString (main)
var {singleLine} = require("../mixin/singleLine");
var SingleLineToken, token;
class S {
	type = "comment";
	toString() {
		const [,, sep, prefix, suffix, post,, out] = this.pushToString(),
			joined = prefix
				+ (typeof sep === "string" ? out.join(sep) : sep(out))
				+ suffix;
		return post ? post(joined) : joined;
	}

	pushToString() {
		return [this, false, "", "", "", undefined, 0, ["a\nb\nc"]];
	}
}
SingleLineToken = singleLine(S);
token = new SingleLineToken();
assert.strictEqual(token.toString(), "a b c");
```

```js
// text (main)
var {singleLine} = require("../mixin/singleLine");
var SingleLineToken, token;
class S {
	text() {
		return "a\nb\nc";
	}
}
SingleLineToken = singleLine(S);
token = new SingleLineToken();
assert.strictEqual(token.text(), "a b c");
```
