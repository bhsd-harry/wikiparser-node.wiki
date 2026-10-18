import {node, extend} from '@bhsd/code-standard';
import markdown from '@eslint/markdown';
import tseslint from '@typescript-eslint/eslint-plugin';

export default extend(
	...node,
	{
		ignores: [
			'**/*.cts',
			'**/*.cjs',
			'**/*.mjs',
		],
	},
	{
		languageOptions: {
			parserOptions: {
				ecmaFeatures: {
					impliedStrict: true,
				},
			},
			globals: {
				assert: 'readonly',
				Parser: 'readonly',
				wikiparse: 'readonly',
			},
		},
		rules: {
			'class-methods-use-this': 0,
			'no-var': 0,
			'vars-on-top': 0,
			'n/no-missing-require': 0,
			'@stylistic/max-len': [
				2,
				{
					ignoreTemplateLiterals: true,
					code: 80,
				},
			],
			'@stylistic/quotes': [
				2,
				'double',
				{
					allowTemplateLiterals: 'always',
					avoidEscape: true,
				},
			],
			'unicorn/no-array-reverse': 0,
			'unicorn/prefer-ternary': 0,
		},
	},
	{
		files: ['**/*.md'],
		processor: markdown.processors.markdown,
	},
	{
		files: ['**/*.ts'],
		languageOptions: {
			parserOptions: {
				projectService: false,
			},
		},
		rules: tseslint.configs['disable-type-checked'].rules,
	},
);
