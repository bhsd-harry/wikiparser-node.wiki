# Other Languages

- [简体中文](./Examples-%28internal-link%29)

# Setting the sort key of a category

<details>
	<summary>Expand</summary>

You can set the sort key of a category in the content of a page. This example demonstrates the use of [CategoryToken](./CategoryToken-(EN)).

```ts
// Setting the sort key of a category (main)
// The content of a page containing `Category:Foo`
import type {CategoryToken} from 'wikiparser-node';
const content = `Foo

[[Category:Foo]]`,
	root = Parser.parse(content),
	category = root.querySelector<CategoryToken>('category#Category:Foo');
if (category) {
	category.setSortkey('*');
}
assert.equal(
	root,
	`Foo

[[Category:Foo|*]]`,
);
```

</details>

# Removing blank alt attributes from images

<details>
	<summary>Expand</summary>

You can removing blank alt attributes from images in the content of a page to improve accessibility. This example demonstrates the use of [ImageParameterToken](./ImageParameterToken-(EN)).

```ts
// Removing blank alt attributes from images (main)
// The content of a page containing images
import type {ImageParameterToken} from 'wikiparser-node';
const content = `[[File:Foo.jpg|alt=]]

<gallery>
Bar.jpg|alt=
</gallery>`,
	root = Parser.parse(content),
	parameters = root.querySelectorAll<ImageParameterToken>(
		'image-parameter#alt',
	);
for (const parameter of parameters) {
	if (parameter.value === '') {
		parameter.remove();
	}
}
assert.equal(
	root,
	`[[File:Foo.jpg]]

<gallery>
Bar.jpg
</gallery>`,
);
```

</details>
