# Other Languages

- [简体中文](./Examples-%28template%29)

# Replacing deprecated template parameters

<details>
	<summary>Expand</summary>

Given a template `Template:Foo` with an anonymouse parameter `1` which is deprecated in favor of a named parameter `bar`, you can replace the deprecated parameter with the new one in the content of a page. This example demonstrates the use of [TranscludeToken](./TranscludeToken-(EN)).

```ts
// Replacing deprecated template parameters (main)
// The content of a page containing `Template:Foo`
import type {TranscludeToken} from "wikiparser-node";
const content = "{{Foo|Baz|Baz}}",
	root = Parser.parse(content),
	templates = root.querySelectorAll<TranscludeToken>("template#Template:Foo");
for (const template of templates) {
	if (template.hasArg(1)) {
		template.setValue("bar", template.getValue(1)!);
		template.removeArg(1);
	}
}
assert.equal(
	root,
	"{{Foo|2=Baz|bar=Baz}}",
);
```

</details>

# Replacing deprecated templates

<details>
	<summary>Expand</summary>

Given a template `Template:Foo` which is deprecated in favor of `Template:Bar` with the same parameters, you can replace the deprecated template with the new one in the content of a page. This example demonstrates the use of [TranscludeToken](./TranscludeToken-(EN)).

```ts
// Replacing deprecated templates (main)
// The content of a page containing `Template:Foo`
import type {TranscludeToken} from "wikiparser-node";
const content = "{{Foo|Bar|Baz}}",
	root = Parser.parse(content),
	templates = root.querySelectorAll<TranscludeToken>("template#Template:Foo");
for (const template of templates) {
	template.replaceTemplate("Bar");
}
assert.equal(
	root,
	"{{Bar|Bar|Baz}}",
);
```

</details>

# Substituting templates

<details>
	<summary>Expand</summary>

You can substitute a template in the content of a page if the template is not too complex. This example demonstrates the use of [`Token.prototype.expand`](./Token-(EN)#expand).

```ts
// Substituting templates (main)
// The content of `Template:Foo`
import type {TranscludeToken} from "wikiparser-node";
Parser.templates.set("Template:Foo", "{{Bar|{{{a|}}}|{{{b|}}}|true}}");
// The content of `Template:Bar`
Parser.templates.set("Template:Bar", "{{#if:{{{3|}}}|{{{1|}}}\n{{{2|}}}\n}}");
// The content of a page containing `Template:Foo`
const content = "{{Foo|a=Bar|b=Baz}}",
	root = Parser.parse(content),
	templates = root.querySelectorAll<TranscludeToken>("template#Template:Foo");
for (const template of templates) {
	template.replaceWith(template.expand());
}
assert.equal(
	root,
	`Bar
Baz`,
);
```

</details>
