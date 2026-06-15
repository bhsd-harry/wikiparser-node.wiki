❌ By default, this rule reports invalid images or links in `<imagemap>` tags as errors.

# Examples

Examples of **incorrect** code for `{ "invalid-imagemap": 2 }`:

```wikitext
<imagemap>Foo</imagemap>
```

# Options

## coord

This option can be configured to specify the severity of invalid coordinates in `<imagemap>` tags.

Examples of **incorrect** code for `{ "invalid-imagemap": [ 0, { "coord": 2 } ] }`:

```wikitext
<imagemap>
File:Foo.png
rect x [[Bar]]
</imagemap>
```

```wikitext
<imagemap>
File:Foo.png
circle 0 [[Bar]]
</imagemap>
```

```wikitext
<imagemap>
File:Foo.png
poly 0 0 100 [[Bar]]
</imagemap>
```

Examples of **correct** code for `{ "invalid-imagemap": { "coord": 0 } }`:

```wikitext
<imagemap>
File:Foo.png
rect x [[Bar]]
</imagemap>
```

```wikitext
<imagemap>
File:Foo.png
circle 0 [[Bar]]
</imagemap>
```

```wikitext
<imagemap>
File:Foo.png
poly 0 0 100 [[Bar]]
</imagemap>
```

## image

This option can be configured to specify the severity of missing images in `<imagemap>` tags.

Examples of **incorrect** code for `{ "invalid-imagemap": [ 0, { "image": 2 } ] }`:

```wikitext
<imagemap>
default [[Foo]]
</imagemap>
```

Examples of **correct** code for `{ "invalid-imagemap": { "image": 0 } }`:

```wikitext
<imagemap>
default [[Foo]]
</imagemap>
```

## link

This option can be configured to specify the severity of invalid links in `<imagemap>` tags.

Examples of **incorrect** code for `{ "invalid-imagemap": [ 0, { "link": 2 } ] }`:

```wikitext
<imagemap>
File:Foo.png
default Bar
</imagemap>
```

Examples of **correct** code for `{ "invalid-imagemap": { "link": 0 } }`:

```wikitext
<imagemap>
File:Foo.png
default Bar
</imagemap>
```

## shape

This option can be configured to specify the severity of invalid shapes in `<imagemap>` tags.

Examples of **incorrect** code for `{ "invalid-imagemap": [ 0, { "shape": 2 } ] }`:

```wikitext
<imagemap>
File:Foo.png
foo 0 0 [[Bar]]
</imagemap>
```

Examples of **correct** code for `{ "invalid-imagemap": { "shape": 0 } }`:

```wikitext
<imagemap>
File:Foo.png
foo 0 0 [[Bar]]
</imagemap>
```
