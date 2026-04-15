# Other Languages

- [简体中文](./Examples-%28internal-link%29)

# Setting the sort key of a category

<details>
	<summary>Expand</summary>

You can set the sort key of a category in the content of a page. This example demonstrates the use of [CategoryToken](./CategoryToken-(EN)).

```js
// Setting the sort key of a category (main)
// The content of a page containing `Category:Foo`
var content = `Foo

[[Category:Foo]]`,
	root = Parser.parse(content),
	category = root.querySelector('category#Category:Foo');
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

```js
// Removing blank alt attributes from images (main)
// The content of a page containing images
var content = `[[File:Foo.jpg|alt=]]

<gallery>
Bar.jpg|alt=
</gallery>`,
	root = Parser.parse(content);
for (const parameter of root.querySelectorAll('image-parameter#alt')) {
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
