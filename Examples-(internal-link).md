# Other Languages

- [English](./Examples-%28internal-link%29-%28EN%29)

# 设置分类的排序关键字

<details>
	<summary>展开</summary>

您可以在页面中设置分类的排序关键字。此示例演示了 [CategoryToken](./CategoryToken) 的用法。

```ts
// Setting the sort key of a category (main)
// 包含 `Category:Foo` 的页面内容
import type {CategoryToken} from "wikiparser-node";
const content = `Foo

[[Category:Foo]]`,
	root = Parser.parse(content),
	category = root.querySelector<CategoryToken>("category#Category:Foo");
if (category) {
	category.setSortkey("*");
}
assert.equal(
	root,
	`Foo

[[Category:Foo|*]]`,
);
```

</details>

# 移除图片空白的 alt 属性

<details>
	<summary>展开</summary>

您可以在页面中移除图片空白的 alt 属性，以提升无障碍性。此示例演示了 [ImageParameterToken](./ImageParameterToken) 的用法。

```ts
// Removing blank alt attributes from images (main)
// 包含图片的页面内容
import type {ImageParameterToken} from "wikiparser-node";
const content = `[[File:Foo.jpg|alt=]]

<gallery>
Bar.jpg|alt=
</gallery>`,
	root = Parser.parse(content),
	parameters = root.querySelectorAll<ImageParameterToken>(
		"image-parameter#alt",
	);
for (const parameter of parameters) {
	if (parameter.value === "") {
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
