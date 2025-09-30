# no-duplicate

❌ By default, this rule reports duplicate attributes, categories, templates parameters, etc. as errors.

## Examples

Examples of **correct** code for `{ "no-duplicate": 2 }`:

```wikitext
<span id="mw-customcollapsible-foo">1</span>
<span id="mw-customcollapsible-foo">2</span>
```

```wikitext
{{Foo|bar=<ref name="1">1</ref>|bar=<ref name="2">2</ref>}}
```

## Options

### attribute

This option can be configured to specify the severity of duplicate attributes.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "attribute": 2 } ] }`:

```wikitext
<br id=foo id=bar>
```

Examples of **correct** code for `{ "no-duplicate": [ 2, { "attribute": 0 } ] }`:

```wikitext
<br id=foo id=bar>
```

### category

⚠️ By default, this rule reports duplicate categories as warnings. This can be configured by providing a `category` option with a severity value.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "category": 2 } ] }`:

```wikitext
[[Category:Foo]]
[[Category:Foo]]
```

Examples of **correct** code for `{ "no-duplicate": [ 2, { "category": 0 } ] }`:

```wikitext
[[Category:Foo]]
[[Category:Foo]]
```

### id

⚠️ By default, this rule reports duplicate HTML ids as warnings. This can be configured by providing a `id` option with a severity value. See also: [Help:Lint errors/duplicate-ids](https://www.mediawiki.org/wiki/Help:Lint_errors/duplicate-ids).

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "id": 2 } ] }`:

```wikitext
<br id="foo"><br id="foo">
```

Examples of **correct** code for `{ "no-duplicate": [ 2, { "id": 0 } ] }`:

```wikitext
<br id="foo"><br id="foo">
```

### imageParameter

This option can be configured to specify the severity of duplicate image parameters. See also: [Help:Lint errors/bogus-image-options](https://www.mediawiki.org/wiki/Help:Lint_errors/bogus-image-options).

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "imageParameter": 2 } ] }`:

```wikitext
[[File:Foo.jpg|alt=1|alt=2]]
```

```wikitext
[[File:Foo.jpg|Bar|Baz]]
```

```wikitext
[[File:Foo.jpg|frame|thumb]]
```

```wikitext
[[File:Foo.jpg|none|left]]
```

```wikitext
[[File:Foo.jpg|top|middle]]
```

Examples of **correct** code for `{ "no-duplicate": [ 2, { "imageParameter": 0 } ] }`:

```wikitext
[[File:Foo.jpg|alt=1|alt=2]]
```

```wikitext
[[File:Foo.jpg|Bar|Baz]]
```

```wikitext
[[File:Foo.jpg|frame|thumb]]
```

```wikitext
[[File:Foo.jpg|none|left]]
```

```wikitext
[[File:Foo.jpg|top|middle]]
```

### parameter

This option can be configured to specify the severity of duplicate template parameters.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "parameter": 2 } ] }`:

```wikitext
{{Foo|bar=1|bar=2}}
```

Examples of **correct** code for `{ "no-duplicate": [ 2, { "parameter": 0 } ] }`:

```wikitext
{{Foo|bar=1|bar=2}}
```

### unknownImageParameter

⚠️ By default, this rule reports duplicate unknown image parameters as warnings. This can be configured by providing a `unknownImageParameter` option with a severity value.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "unknownImageParameter": 2 } ] }`:

```wikitext
[[File:Foo.ogg|muted|loop]]
```

```wikitext
[[File:Foo.jpg|{{Bar}}|Baz]]
```

```wikitext
[[File:Foo.jpg|link=//{{Bar}}|Baz]]
```

Examples of **correct** code for `{ "no-duplicate": [ 2, { "unknownImageParameter": 0 } ] }`:

```wikitext
[[File:Foo.ogg|muted|loop]]
```

```wikitext
[[File:Foo.jpg|{{Bar}}|Baz]]
```

```wikitext
[[File:Foo.jpg|link=//{{Bar}}|Baz]]
```
