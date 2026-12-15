This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// toString (main)
var {sol} = require("../mixin/sol");
var parent = {
		type: "root",
		is() {
			return true;
		},
	},
	SolToken, token, previous;
class S {
	str = "test";
	toString() {
		const [,, sep, prefix, suffix, post,, out] = this.pushToString([]),
			joined = prefix
				+ (typeof sep === "string" ? out.join(sep) : sep(out))
				+ suffix;
		return post ? post(joined) : joined;
	}

	pushToString() {
		return [this, false, "", "", "", undefined, 0, [this.str]];
	}

	getPreviousVisibleSibling() {
		return previous;
	}
}
SolToken = sol()(S);
token = new SolToken();
assert.strictEqual(token.toString(), "\ntest");
token.parentNode = parent;
assert.strictEqual(token.toString(), "test");
token.type = "list";
parent.type = "ext-inner";
assert.strictEqual(token.toString(), "test");
token.type = "";
parent.name = "poem";
assert.strictEqual(token.toString(), "test");
previous = new S();
assert.strictEqual(token.toString(), "\ntest");
previous.str = "\n";
assert.strictEqual(token.toString(), "test");
SolToken = sol(true)(S);
token = new SolToken();
assert.strictEqual(token.toString(), "test");
```

```js
// getPadding (main)
var {sol} = require("../mixin/sol");
var parent = {
		type: "root",
		is() {
			return true;
		},
	},
	SolToken, token, previous;
class S {
	str = "test";
	toString() {
		const [,, sep, prefix, suffix, post,, out] = this.pushToString([]),
			joined = prefix
				+ (typeof sep === "string" ? out.join(sep) : sep(out))
				+ suffix;
		return post ? post(joined) : joined;
	}

	pushToString() {
		return [this, false, "", "", "", undefined, 0, [this.str]];
	}

	getPadding() {
		return 0;
	}

	getPreviousVisibleSibling() {
		return previous;
	}
}
SolToken = sol()(S);
token = new SolToken();
assert.strictEqual(token.getPadding(), 1);
token.parentNode = parent;
assert.strictEqual(token.getPadding(), 0);
token.type = "list";
parent.type = "ext-inner";
assert.strictEqual(token.getPadding(), 0);
token.type = "";
parent.name = "poem";
assert.strictEqual(token.getPadding(), 0);
previous = new S();
assert.strictEqual(token.getPadding(), 1);
previous.str = "\n";
assert.strictEqual(token.getPadding(), 0);
SolToken = sol(true)(S);
token = new SolToken();
assert.strictEqual(token.getPadding(), 0);
```

```js
// text (main)
var {sol} = require("../mixin/sol");
var parent = {
		type: "root",
		is() {
			return true;
		},
	},
	SolToken, token, previous;
class S {
	str = "test";
	toString() {
		const [,, sep, prefix, suffix, post,, out] = this.pushToString([]),
			joined = prefix
				+ (typeof sep === "string" ? out.join(sep) : sep(out))
				+ suffix;
		return post ? post(joined) : joined;
	}

	pushToString() {
		return [this, false, "", "", "", undefined, 0, [this.str]];
	}

	text() {
		return "test";
	}

	getPreviousVisibleSibling() {
		return previous;
	}
}
SolToken = sol()(S);
token = new SolToken();
assert.strictEqual(token.toString(), "\ntest");
token.parentNode = parent;
assert.strictEqual(token.toString(), "test");
token.type = "list";
parent.type = "ext-inner";
assert.strictEqual(token.toString(), "test");
token.type = "";
parent.name = "poem";
assert.strictEqual(token.toString(), "test");
previous = new S();
assert.strictEqual(token.toString(), "\ntest");
previous.str = "\n";
assert.strictEqual(token.toString(), "test");
SolToken = sol(true)(S);
token = new SolToken();
assert.strictEqual(token.toString(), "test");
```
