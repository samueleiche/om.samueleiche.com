const quote = (files) => files.map((file) => `"${file}"`).join(' ')

export default {
	'src/**/*.{ts,vue}': (files) => [
		`prettier --write ${quote(files)}`,
		`eslint --fix ${quote(files)}`,
		'npm run type-check',
	],
	'src/**/*.{js,json,scss}': 'prettier --write',
	'*.html': 'prettier --write',
}
