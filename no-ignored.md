❌ By default, this rule reports content ignored by the Wikitext parser as errors.

# Examples

Examples of **correct** code for `{ "no-ignored": 2 }`:

```wikitext
-{ {{{Foo}}} | Bar }-
```

```wikitext
<gallery>
<!-- This is a comment -->
</gallery>
```

```wikitext
<references>
{{Foo}}
<!-- This is a comment -->
</references>
```

```wikitext
<seo>
|title=Foo
</seo>
```

# Options

## Extension tag name

This rule can be configured for specific extension tags (e.g., [`<categorytree>`](https://www.mediawiki.org/wiki/Extension:CategoryTree), [`<references>`](https://www.mediawiki.org/wiki/Extension:Cite) and [`<inpubox>`](https://www.mediawiki.org/wiki/Extension:InputBox)) by providing an object with the tag name as the key and the severity as the value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "categorytree": 2 } ] }`:

```wikitext
<categorytree>A<!-- --></categorytree>
```

Examples of **correct** code for `{ "no-ignored": { "categorytree": 0 } }`:

```wikitext
<categorytree>A<!-- --></categorytree>
```

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "inputbox": 2 } ] }`:

```wikitext
<inputbox><nowiki/></inputbox>
```

```wikitext
<inputbox>[[Foo]]</inputbox>
```

Examples of **correct** code for `{ "no-ignored": { "inputbox": 0 } }`:

```wikitext
<inputbox><nowiki/></inputbox>
```

```wikitext
<inputbox>[[Foo]]</inputbox>
```

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "seo": 2 } ] }`:

```wikitext
<seo>
|title
</seo>
```

Examples of **correct** code for `{ "no-ignored": { "seo": 0 } }`:

```wikitext
<seo>
|title
</seo>
```

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "charinsert": 2 } ] }`:

```wikitext
<charinsert>
a 
 
 b
</charinsert>
```

```wikitext
<charinsert>a+b+c</charinsert>
```

```wikitext
<charinsert>+a</charinsert>
```

Examples of **correct** code for `{ "no-ignored": { "charinsert": 0 } }`:

```wikitext
<charinsert>
a 
 
 b
</charinsert>
```

```wikitext
<charinsert>a+b+c</charinsert>
```

```wikitext
<charinsert>+a</charinsert>
```

## arg

This option can be configured to specify the severity of ignored content in template arguments.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "arg": 2 } ] }`:

```wikitext
{{{Foo|Bar|Baz}}}
```

Examples of **correct** code for `{ "no-ignored": { "arg": 0 } }`:

```wikitext
{{{Foo|Bar|Baz}}}
```

## closingTag

This option can be configured to specify the severity of ignored attributes of a closing tag.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "closingTag": 2 } ] }`:

```wikitext
<p></p id=foo>
```

Examples of **correct** code for `{ "no-ignored": { "closingTag": 0 } }`:

```wikitext
<p></p id=foo>
```

## conversionFlag

This option can be configured to specify the severity of invalid language conversion flags.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "conversionFlag": 2 } ] }`:

```wikitext
-{a|Foo}-
```

```wikitext
-{ {{a}}|Foo}-
```

Examples of **correct** code for `{ "no-ignored": { "conversionFlag": 0 } }`:

```wikitext
-{a|Foo}-
```

```wikitext
-{ {{a}}|Foo}-
```

## fragment

⚠️ By default, this rule reports useless fragments in category links, file links and templates as warnings. This can be configured by providing a `fragment` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "fragment": 2 } ] }`:

```wikitext
{{Foo#Bar}}
```

```wikitext
[[Category:Foo#Bar]]
```

Examples of **correct** code for `{ "no-ignored": { "fragment": 0 } }`:

```wikitext
{{Foo#Bar}}
```

```wikitext
[[Category:Foo#Bar]]
```

## galleryComment

⚠️ By default, this rule reports multi-line HTML comments inside `<gallery>` as warnings. This can be configured by providing a `galleryComment` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "galleryComment": 2 } ] }`:

```wikitext
<gallery>
<!--
-->
</gallery>
```

Examples of **correct** code for `{ "no-ignored": { "galleryComment": 0 } }`:

```wikitext
<gallery>
<!--
-->
</gallery>
```

## galleryImage

This option can be configured to specify the severity of lines with invalid images inside `<gallery>`.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "galleryImage": 2 } ] }`:

```wikitext
<gallery>
{{Foo}}
</gallery>
```

Examples of **correct** code for `{ "no-ignored": { "galleryImage": 0 } }`:

```wikitext
<gallery>
{{Foo}}
</gallery>
```

## galleryNoImage

⚠️ By default, this rule reports lines with image missing inside `<gallery>` as warnings. This can be configured by providing a `galleryNoImage` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "galleryNoImage": 2 } ] }`:

```wikitext
<gallery>
|image missing
</gallery>
```

Examples of **correct** code for `{ "no-ignored": { "galleryNoImage": 0 } }`:

```wikitext
<gallery>
|image missing
</gallery>
```

## include

⚠️ By default, this rule reports attributes of `<includeonly>` as warnings. This can be configured by providing a `include` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "include": 2 } ] }`:

```wikitext
<includeonly foo/>
```

```wikitext
<noinclude bar>
```

Examples of **correct** code for `{ "no-ignored": { "include": 0 } }`:

```wikitext
<includeonly foo/>
```

```wikitext
<noinclude bar>
```

## invalidAttributes

This option can be configured to specify the severity of invalid tag attributes.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "invalidAttributes": 2 } ] }`:

```wikitext
{|
!!id=foo|foo
|}
```

Examples of **correct** code for `{ "no-ignored": { "invalidAttributes": 0 } }`:

```wikitext
{|
!!id=foo|foo
|}
```

## nonWordAttributes

⚠️ By default, this rule reports non-word tag attributes as warnings. This can be configured by providing a `nonWordAttribute` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "nonWordAttributes": 2 } ] }`:

```wikitext
<br |>
```

Examples of **correct** code for `{ "no-ignored": { "nonWordAttributes": 0 } }`:

```wikitext
<br |>
```

## redirect

⚠️ By default, this rule reports link text of redirects as warnings. This can be configured by providing a `redirect` option with a severity value.

Examples of **incorrect** code for `{ "no-ignored": [ 0, { "redirect": 2 } ] }`:

```wikitext
#REDIRECT [[Foo|Bar]]
```

Examples of **correct** code for `{ "no-ignored": { "redirect": 0 } }`:

```wikitext
#REDIRECT [[Foo|Bar]]
```
