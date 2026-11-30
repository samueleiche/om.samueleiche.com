import { globalIgnores } from 'eslint/config'
import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfigWithVueTs(
	{
		name: 'app/files-to-lint',
		files: ['**/*.{ts,mts,tsx,vue}'],
	},
	globalIgnores(['**/dist/**', '**/dev-dist/**']),
	pluginVue.configs['flat/recommended'],
	vueTsConfigs.recommended,
	skipFormatting,
	{
		rules: {
			'@typescript-eslint/no-non-null-assertion': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
			'vue/require-default-prop': 'off',
			'vue/v-on-event-hyphenation': ['error', 'never'],
			'vue/attribute-hyphenation': ['error', 'never'],
		},
	},
)
