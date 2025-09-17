# invalid-imagemap

❌ By default, this rule reports invalid images or links in `<imagemap>` tags as errors.

## Examples

Examples of **incorrect** code for `{ "invalid-imagemap": 2 }`:

```wikitext
<imagemap>Foo</imagemap>
```

## Options

### image

This option can be configured to specify the severity of missing images in `<imagemap>` tags.

Examples of **incorrect** code for `{ "invalid-imagemap": [ 0, { "image": 2 } ] }`:

```wikitext
<imagemap>
default [[Foo]]
</imagemap>
```

Examples of **correct** code for `{ "invalid-imagemap": [ 2, { "image": 0 } ] }`:

```wikitext
<imagemap>
default [[Foo]]
</imagemap>
```

### link

This option can be configured to specify the severity of invalid links in `<imagemap>` tags.

Examples of **incorrect** code for `{ "invalid-imagemap": [ 0, { "link": 2 } ] }`:

```wikitext
<imagemap>
File:Foo.png
default Bar
</imagemap>
```

Examples of **correct** code for `{ "invalid-imagemap": [ 2, { "link": 0 } ] }`:

```wikitext
<imagemap>
File:Foo.png
default Bar
</imagemap>
```
