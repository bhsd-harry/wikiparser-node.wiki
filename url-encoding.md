# url-encoding

⚠️ By default, this rule reports URL encoding in internal links which are unnecessary as warnings.

## Examples

Examples of **incorrect** code for `{ "url-encoding": 2 }`:

```wikitext
[[Foo%20Bar]]
```

```wikitext
[[Foo#%3B]]
```

Examples of **correct** code for `{ "url-encoding": 2 }`:

```wikitext
[[Foo#%3C]]
```

## Options

### file

This option can be configured to specify the severity of URL encoding in file links.

Examples of **incorrect** code for `{ "url-encoding": [ 0, { "file": 2 } ] }`:

```wikitext
[[File:Example.jpg|link=Foo%20Bar]]
```

```wikitext
[[File:Example.jpg|link=Foo#%3B]]
```

Examples of **correct** code for `{ "url-encoding": [ 2, { "file": 0 } ] }`:

```wikitext
[[File:Example.jpg|link=Foo%20Bar]]
```

```wikitext
[[File:Example.jpg|link=Foo#%3B]]
```
