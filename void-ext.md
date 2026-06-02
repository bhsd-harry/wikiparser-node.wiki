❌ By default, this rule reports void extension tags (e.g., [`<templatestyles>`](https://www.mediawiki.org/wiki/Extension:TemplateStyles) and [`<section>`](https://www.mediawiki.org/wiki/Extension:Labeled_Section_Transclusion)) containing content or empty extension tags that should contain content (e.g., [`<dynamicpagelist>`](https://www.mediawiki.org/wiki/Extension:DynamicPageList) and [`<templatedata>`](https://www.mediawiki.org/wiki/Extension:TemplateData)) as errors.

# Examples

Examples of **incorrect** code for `{ "void-ext": 2 }`:

```wikitext
<languages>Foo</languages>
```

```wikitext
<templatedata/>
```

```wikitext
<dynamicpagelist></dynamicpagelist>
```

Examples of **correct** code for `{ "void-ext": 2 }`:

```wikitext
<languages></languages>
```

# Options

## Extension tag name

This rule can be configured for specific extension tags by providing an object with the tag name as the key and the severity as the value.

Examples of **incorrect** code for `{ "void-ext": [ 0, { "templatestyles": 2 } ] }`:

```wikitext
<templatestyles>Foo</templatestyles>
```

Examples of **correct** code for `{ "void-ext": { "templatestyles": 0 } }`:

```wikitext
<templatestyles>Foo</templatestyles>
```
