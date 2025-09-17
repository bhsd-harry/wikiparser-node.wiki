# invalid-gallery

❌ By default, this rule reports invalid images in `<gallery>` tags or image parameters as errors.

## Examples

Examples of **incorrect** code for `{ "invalid-gallery": 2 }`:

```wikitext
<gallery>Foo.jpg|thumb</gallery>
```

## Options

### image

This option can be configured to specify the severity of invalid images in `<gallery>` tags.

Examples of **incorrect** code for `{ "invalid-gallery": [ 0, { "image": 2 } ] }`:

```wikitext
<gallery>Help:Foo</gallery>
```

Examples of **correct** code for `{ "invalid-gallery": [ 2, { "image": 0 } ] }`:

```wikitext
<gallery>Help:Foo</gallery>
```

### parameter

⚠️ By default, this rule reports invalid image parameters as warnings. This can be configured by providing a `parameter` option with a severity value.

Examples of **incorrect** code for `{ "invalid-gallery": [ 0, { "parameter": 2 } ] }`:

```wikitext
<gallery>
Foo.jpg|100px
</gallery>
```

```wikitext
[[File:Foo.jpg|frame|100px]]
```

Examples of **correct** code for `{ "invalid-gallery": [ 2, { "parameter": 0 } ] }`:

```wikitext
<gallery>
Foo.jpg|100px
</gallery>
```

```wikitext
[[File:Foo.jpg|frame|100px]]
```
