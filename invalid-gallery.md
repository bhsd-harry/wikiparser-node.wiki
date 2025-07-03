# invalid-gallery

❌ By default, this rule reports invalid images or image parameters in `<gallery>` tags as errors.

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

This option can be configured to specify the severity of invalid image parameters in `<gallery>` tags.

Examples of **incorrect** code for `{ "invalid-gallery": [ 0, { "parameter": 2 } ] }`:

```wikitext
<gallery>
Foo.jpg|100px
</gallery>
```

Examples of **correct** code for `{ "invalid-gallery": [ 2, { "parameter": 0 } ] }`:

```wikitext
<gallery>
Foo.jpg|100px
</gallery>
```
