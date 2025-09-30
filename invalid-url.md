# invalid-isbn

⚠️ By default, this rule reports invalid URLs as warnings.

## Examples

Examples of **incorrect** code for `{ "invalid-url": 2 }`:

```wikitext
http://%20example.com
```

```wikitext
[//example%7C.com]

```wikitext
[[File:example.jpg|link=http://example%5B.com]]
```

Examples of **correct** code for `{ "invalid-url": 2 }`:

```wikitext
[{{server}}/Foo]

```wikitext
[[File:example.jpg|link={{fullurl:Example}}]]
```
