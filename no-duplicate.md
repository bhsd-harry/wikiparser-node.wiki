❌ By default, this rule reports duplicate attributes, categories, templates parameters, etc. as errors.

# Examples

Examples of **correct** code for `{ "no-duplicate": 2 }`:

```wikitext
<span id="mw-customcollapsible-foo">1</span>
<span id="mw-customcollapsible-foo">2</span>
```

```wikitext
{{Foo|bar=<ref name="1">1</ref>|bar=<ref name="2">2</ref>}}
```

# Options

## Extension tag name

This rule can be configured for specific extension tags (e.g., [`<indicator>`](https://www.mediawiki.org/wiki/Help:Page_status_indicators), [`<dynamicpagelist>`](https://www.mediawiki.org/wiki/Extension:DynamicPageList), [`<inputbox>`](https://www.mediawiki.org/wiki/Extension:InputBox) and [`<seo>`](https://www.mediawiki.org/wiki/Extension:WikiSEO)) by providing an object with the tag name as the key and the severity as the value.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "indicator": 2 } ] }`:

```wikitext
<indicator name=x/>
<indicator name=x/>
```

Examples of **correct** code for `{ "no-duplicate": { "indicator": 0 } }`:

```wikitext
<indicator name=x/>
<indicator name=x/>
```

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "dynamicpagelist": 2 } ] }`:

```wikitext
<dynamicpagelist>
count = 5
count = 10
</dynamicpagelist>
```

Examples of **correct** code for `{ "no-duplicate": { "dynamicpagelist": 0 } }`:

```wikitext
<dynamicpagelist>
count = 5
count = 10
</dynamicpagelist>
```

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "inputbox": 2 } ] }`:

```wikitext
<inputbox>
type = create
TYPE = search
</inputbox>
```

Examples of **correct** code for `{ "no-duplicate": { "inputbox": 0 } }`:

```wikitext
<inputbox>
type = create
TYPE = search
</inputbox>
```

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "seo": 2 } ] }`:

```wikitext
<seo>
|title = Foo
|title = Bar
</seo>
```

Examples of **correct** code for `{ "no-duplicate": { "seo": 0 } }`:

```wikitext
<seo>
|title = Foo
|title = Bar
</seo>
```

## attribute

This option can be configured to specify the severity of duplicate attributes.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "attribute": 2 } ] }`:

```wikitext
<br id=foo id=bar>
```

Examples of **correct** code for `{ "no-duplicate": { "attribute": 0 } }`:

```wikitext
<br id=foo id=bar>
```

## category

⚠️ By default, this rule reports duplicate categories as warnings. This can be configured by providing a `category` option with a severity value.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "category": 2 } ] }`:

```wikitext
[[Category:Foo]]
[[Category:Foo]]
```

Examples of **correct** code for `{ "no-duplicate": { "category": 0 } }`:

```wikitext
[[Category:Foo]]
[[Category:Foo]]
```

## id

⚠️ By default, this rule reports duplicate HTML ids as warnings. This can be configured by providing a `id` option with a severity value. See also: [Help:Lint errors/duplicate-ids](https://www.mediawiki.org/wiki/Help:Lint_errors/duplicate-ids).

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "id": 2 } ] }`:

```wikitext
<br id="foo"><br id="foo">
```

Examples of **correct** code for `{ "no-duplicate": { "id": 0 } }`:

```wikitext
<br id="foo"><br id="foo">
```

## imageParameter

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

Examples of **correct** code for `{ "no-duplicate": { "imageParameter": 0 } }`:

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

## parameter

This option can be configured to specify the severity of duplicate template parameters.

Examples of **incorrect** code for `{ "no-duplicate": [ 0, { "parameter": 2 } ] }`:

```wikitext
{{Foo|bar=1|bar=2}}
```

Examples of **correct** code for `{ "no-duplicate": { "parameter": 0 } }`:

```wikitext
{{Foo|bar=1|bar=2}}
```

## unknownImageParameter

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

Examples of **correct** code for `{ "no-duplicate": { "unknownImageParameter": 0 } }`:

```wikitext
[[File:Foo.ogg|muted|loop]]
```

```wikitext
[[File:Foo.jpg|{{Bar}}|Baz]]
```

```wikitext
[[File:Foo.jpg|link=//{{Bar}}|Baz]]
```
