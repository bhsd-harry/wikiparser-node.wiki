# no-duplicate

❌ By default, this rule reports duplicate attributes, categories, templates parameters, etc. as errors.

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

⚠️ By default, this rule reports duplicate HTML ids as warnings. This can be configured by providing a `id` option with a severity value.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "id": 2 } ] }`:

```wikitext
<br id="foo"><br id="foo">
```

Examples of **correct** code for `{ "no-duplicate": [ 2, { "id": 0 } ] }`:

```wikitext
<br id="foo"><br id="foo">
```
