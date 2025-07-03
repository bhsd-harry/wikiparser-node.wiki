# no-ignored

❌ By default, this rule reports content ignored by the Wikitext parser as errors.

## Options

### Extension tag name

This rule can be configured for specific extension tags (e.g., [`<references>`](https://www.mediawiki.org/wiki/Extension:Cite) and [`<inpubox>`](https://www.mediawiki.org/wiki/Extension:InputBox)) by providing an object with the tag name as the key and the severity as the value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "inputbox": 2 } ] }`:

```wikitext
<inputbox><nowiki/></inputbox>
```

Examples of **correct** code for `{ "no-ignored": [ 2, { "inputbox": 0 } ] }`:

```wikitext
<inputbox><nowiki/></inputbox>
```

### conversionFlag

This option can be configured to specify the severity of invalid language conversion flags.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "conversionFlag": 2 } ] }`:

```wikitext
-{a|Foo}-
```

Examples of **correct** code for `{ "no-ignored": [ 2, { "conversionFlag": 0 } ] }`:

```wikitext
-{a|Foo}-
```

### include

⚠️ By default, this rule reports attributes of `<includeonly>` as warnings. This can be configured by providing a `include` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "include": 2 } ] }`:

```wikitext
<includeonly foo/>
```

Examples of **correct** code for `{ "no-ignored": [ 2, { "include": 0 } ] }`:

```wikitext
<includeonly foo/>
```

### redirect

⚠️ By default, this rule reports link text of redirects as warnings. This can be configured by providing a `redirect` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "redirect": 2 } ] }`:

```wikitext
#REDIRECT [[Foo|Bar]]
```

Examples of **correct** code for `{ "no-ignored": [ 2, { "redirect": 0 } ] }`:

```wikitext
#REDIRECT [[Foo|Bar]]
```
