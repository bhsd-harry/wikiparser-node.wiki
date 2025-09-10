# obsolete-tag

⚠️ By default, this rule reports obsolete HTML tags as warnings. See also: [Help:Lint errors/obsolete-tag](https://www.mediawiki.org/wiki/Help:Lint_errors/obsolete-tag).

## Options

### tag name

This rule can be configured for specific HTML tags by providing an object with the tag name as the key and the severity as the value.

Examples of **incorrect** code for `{ "obsolete-tag": [ 0, { "tt": 2 } ] }`:

```wikitext
<tt>Foo</tt>
```

Examples of **correct** code for `{ "obsolete-tag": [ 2, { "tt": 0 } ] }`:

```wikitext
<tt>Foo</tt>
```
