This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// trimLc (Node.js)
var {trimLc} = require("../util/string");
assert.strictEqual(trimLc("  A  "), "a");
```

```js
// restore (Node.js)
var {restore} = require("../util/string");
var stack = ["x", "y", "z", "\x000n\x7F\x001n\x7F\x002n\x7F"];
assert.strictEqual(
	restore("\x000\x7F\x001\x7F\x002\x7F", stack),
	"xyz",
);
assert.strictEqual(restore(stack[3], stack, 2), "xyz");
assert.strictEqual(restore("\x003g\x7F", stack, 1), "xyz");
```

```js
// tidy (Node.js)
var {tidy} = require("../util/string");
assert.strictEqual(
	tidy("\x00\x7Fa\r\nb"),
	"a\nb",
);
```

```js
// removeComment (Node.js)
var {removeComment} = require("../util/string");
assert.strictEqual(
	removeComment("\x000c\x7F\x001n\x7F\x002t\x7F"),
	"\x002t\x7F",
);
```

```js
// text (Node.js)
var {text} = require("../util/string");
var child = {
	text() {
		return "test";
	},
};
assert.strictEqual(text(["x", child, "y"], ","), "x,test,y");
```

```js
// decodeHtmlBasic (Node.js)
var {decodeHtmlBasic} = require("../util/string");
assert.strictEqual(decodeHtmlBasic("&#123;"), "{");
assert.strictEqual(decodeHtmlBasic("&#x7B;"), "{");
assert.strictEqual(decodeHtmlBasic("&lt;"), "<");
assert.strictEqual(decodeHtmlBasic("&GT;"), ">");
assert.strictEqual(decodeHtmlBasic("&lbrace;"), "{");
assert.strictEqual(decodeHtmlBasic("&rbrack;"), "]");
assert.strictEqual(decodeHtmlBasic("&nbsp;"), " ");
assert.strictEqual(decodeHtmlBasic("&amp;"), "&");
assert.strictEqual(decodeHtmlBasic("&QUOT;"), '"');
```

```js
// decodeHtml (Node.js)
var {decodeHtml} = require("../util/string");
assert.strictEqual(decodeHtml("&#123;"), "{");
assert.strictEqual(decodeHtml("&#x7B;"), "{");
assert.strictEqual(decodeHtml("&lt;"), "<");
assert.strictEqual(decodeHtml("&GT;"), ">");
assert.strictEqual(decodeHtml("&lbrace;"), "{");
assert.strictEqual(decodeHtml("&rbrack;"), "]");
assert.strictEqual(decodeHtml("&nbsp;"), " ");
assert.strictEqual(decodeHtml("&amp;"), "&");
assert.strictEqual(decodeHtml("&QUOT;"), '"');
assert.strictEqual(decodeHtml("&apos;"), "'");
```

```js
// decodeNumber (Node.js)
var {decodeNumber} = require("../util/string");
assert.strictEqual(decodeNumber("&#123;"), "{");
assert.strictEqual(decodeNumber("&#x7B;"), "{");
```

```js
// replaceEntities (main)
var {replaceEntities} = require("../util/string");
var anchorencode = replaceEntities();
assert.strictEqual(
	anchorencode('&<>"{}[]|'),
	"&amp;&lt;&gt;&quot;&#123;&#125;&#91;&#93;&#124;",
);
```

```js
// escape (main)
var {escape: esc} = require("../util/string");
assert.strictEqual(esc("&<>"), "&amp;&lt;&gt;");
```

```js
// print (main)
var {print} = require("../util/string");
var child = {
	print() {
		return "test";
	},
};
assert.strictEqual(
	print([child, child], {pre: "a", post: "b", sep: ","}),
	"atest,testb",
);
```

```js
// escapeRegExp (main)
var {escapeRegExp} = require("../util/string");
assert.deepStrictEqual(
	new RegExp(escapeRegExp(String.raw`\{}()|.?*+^$[]`), "u"),
	/\\\{\}\(\)\|\.\?\*\+\^\$\[\]/u,
);
```

```js
// noWrap (main)
var {noWrap} = require("../util/string");
assert.strictEqual(noWrap("a\nb"), String.raw`a\nb`);
```

```js
// encode (main)
var {encode} = require("../util/string");
assert.strictEqual(encode("x<x>x[x]x#x|x="), "x%3Cx%3Ex%5Bx%5Dx%23x%7Cx%3D");
```

```js
// normalizeSpace (main)
var {normalizeSpace} = require("../util/string"),
	{Token} = require("../src/index");
var token = new Token("a\n\nb");
normalizeSpace(token);
assert.equal(token, "a b");
```

```js
// sanitize (main)
var {sanitize} = require("../util/string");
assert.strictEqual(sanitize("&<>&amp&amp;"), "&&lt;&gt;&amp;amp&amp;");
```

```js
// sanitizeAttr (main)
var {sanitizeAttr} = require("../util/string");
assert.strictEqual(sanitizeAttr('<>"  &#10;'), "&lt;&gt;&quot;  ");
assert.strictEqual(sanitizeAttr('<>"  &#10;', true), "&lt;&gt;&quot;__");
```

```js
// sanitizeId (main)
var {sanitizeId} = require("../util/string");
assert.strictEqual(sanitizeId('&"'), "&amp;&quot;");
```

```js
// sanitizeAlt (main)
var {sanitizeAlt} = require("../util/string");
assert.strictEqual(sanitizeAlt(`<b> '  " </b>`), "' &quot;");
```

```js
// newline (main)
var {newline} = require("../util/string");
assert.strictEqual(newline("a\nb"), "a&#10;b");
```

```js
// removeCommentLine (main)
var {removeCommentLine} = require("../util/string");
/* eslint-disable unicorn/no-useless-template-literals */
assert.strictEqual(
	removeCommentLine(`a\n${"\0"}0c\x7F `),
	"a\n ",
);
assert.strictEqual(
	removeCommentLine(`a\n${"\0"}0c\x7F `, true),
	"a",
);
assert.strictEqual(
	removeCommentLine(` ${"\0"}0c\x7F \n ${"\0"}1c\x7F `),
	"  \n  ",
);
assert.strictEqual(
	removeCommentLine(` ${"\0"}0c\x7F \n ${"\0"}1c\x7F `, true),
	"",
);
assert.strictEqual(
	removeCommentLine(`a\n \n${"\0"}0c\x7F ${"\0"}1c\x7F\nb`, true),
	"a\n \nb",
);
/* eslint-enable unicorn/no-useless-template-literals */
```

```js
// isInterwiki (main)
var {isInterwiki} = require("../util/string");
assert.strictEqual(isInterwiki("a", {interwiki: ["a"]}), null);
assert.deepStrictEqual(
	[...isInterwiki("_:_a_:_A", {interwiki: ["a"]})],
	["a :", "a"],
);
```
