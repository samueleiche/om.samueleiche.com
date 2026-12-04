/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare module 'virtual:about' {
	/** HTML rendered from the marked sections of README.md */
	const html: string
	export default html
}

interface ImportMetaEnv {
	readonly VITE_APP_VERSION: string
	readonly VITE_GTM_ID: string
}

interface ImportMeta {
	readonly env: ImportMetaEnv
}
