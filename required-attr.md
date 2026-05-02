❌ By default, this rule reports extension tags without required attributes as errors.

# Examples

Examples of **incorrect** code for `{ "required-attr": 2 }`:

```wikitext
<indicator>Foo</indicator>
```

```wikitext
<langconvert>Bar</langconvert>
```

```wikitext
<mapframe/>
```

```wikitext
<maplink/>
```

```wikitext
<phonos file=""/>
```

```wikitext
<section/>
```

```wikitext
<templatestyles src/>
```

Examples of **correct** code for `{ "required-attr": 2 }`:

```wikitext
<indicator name=foo>Foo</indicator>
```

```wikitext
<langconvert from=en to=en-x-piglatin>Bar</langconvert>
```

```wikitext
<mapframe width=300 height=300/>
```

```wikitext
<maplink width=300 height=300/>
```

```wikitext
<phonos file=Example.ogg/>
```

```wikitext
<section BEGIN=baz/>
```

```wikitext
<templatestyles src=foo.css/>
```

# Options

## Extension tag name

This rule can be configured for specific extension tags by providing an object with the tag name as the key and the severity as the value.

Examples of **incorrect** code for `{ "required-attr": [ 0, { "indicator": 2 } ] }`:

```wikitext
<indicator>Foo</indicator>
```

Examples of **correct** code for `{ "required-attr": [ 2, { "indicator": 0 } ] }`:

```wikitext
<indicator>Foo</indicator>
```
