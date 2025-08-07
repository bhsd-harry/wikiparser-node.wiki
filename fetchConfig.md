This is an internal document. For visitors, you can now go back to the [home page](./Home-%28EN%29).

```js
// fetchConfig (Node.js)
var fetchConfig = require('../bin/config').default;
(async () => {
	await fetchConfig(
		'enwiki',
		'https://en.wikipedia.org/w',
		'git',
		false,
		true,
	);
	await fetchConfig(
		'llwiki',
		'https://llwiki.org/mediawiki',
		'git',
		false,
		true,
	);
})();
```
