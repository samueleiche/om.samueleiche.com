import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import MarkdownIt from 'markdown-it'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import mkcert from 'vite-plugin-mkcert'

// injects the Google Analytics tag into index.html, in production mode only
function gtag(): Plugin {
	let mode = ''
	let env: Record<string, string> = {}

	return {
		name: 'gtag',
		configResolved(config) {
			mode = config.mode
			env = config.env
		},
		transformIndexHtml() {
			if (mode !== 'production') {
				return
			}

			const id = env.VITE_GTM_ID ?? ''
			const params = JSON.stringify({ app_name: 'sati-bell', app_version: env.VITE_APP_VERSION })

			return [
				{
					tag: 'script',
					attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${id}` },
					injectTo: 'head',
				},
				{
					tag: 'script',
					// the config call sends a page view and configures default params
					children: `
						window.dataLayer = window.dataLayer || []
						function gtag() {
							dataLayer.push(arguments)
						}
						gtag('js', new Date())
						gtag('config', '${id}', ${params})
					`,
					injectTo: 'head',
				},
			]
		},
	}
}

// exposes the parts of README.md between `<!-- about:start -->` and `<!-- about:end -->`
// as an HTML string, importable from 'virtual:about'
function about(): Plugin {
	const virtualId = 'virtual:about'
	const resolvedId = '\0' + virtualId
	const readmePath = fileURLToPath(new URL('./README.md', import.meta.url))
	const markers = /<!--\s*about:start\s*-->([\s\S]*?)<!--\s*about:end\s*-->/g

	return {
		name: 'about',
		resolveId(id) {
			return id === virtualId ? resolvedId : undefined
		},
		load(id) {
			if (id !== resolvedId) {
				return
			}

			this.addWatchFile(readmePath)

			const readme = readFileSync(readmePath, 'utf-8')
			const sections = [...readme.matchAll(markers)].map((match) => match[1]!.trim())

			if (!sections.length) {
				this.error('No about:start / about:end markers found in README.md')
			}

			const md = new MarkdownIt()

			md.renderer.rules.link_open = (tokens, idx, options, _env, self) => {
				tokens[idx]!.attrSet('target', '_blank')
				tokens[idx]!.attrSet('rel', 'noopener')

				return self.renderToken(tokens, idx, options)
			}

			const html = md.render(sections.join('\n\n'))

			return `export default ${JSON.stringify(html)}`
		},
	}
}

// https://vitejs.dev/config/
export default defineConfig({
	server: {
		host: '0.0.0.0',
	},
	plugins: [
		mkcert(),
		gtag(),
		about(),
		// https://vite-pwa-org.netlify.app/guide/development.html#development
		// https://vite-pwa-org.netlify.app/frameworks/vue.html
		VitePWA({
			devOptions: {
				enabled: true,
				suppressWarnings: true,
			},
			manifest: {
				id: '/',
				name: 'Sati Bell',
				short_name: 'Bell',
				description: 'A helpful web app to encourage regular mindful breaks',
				theme_color: '#ffffff',
				background_color: '#ffffff',
				icons: [
					{ src: 'android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
					{ src: 'android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
					{ src: 'android-chrome-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
				],
			},
			workbox: {
				globPatterns: ['**/*.{js,css,html,ico,png,jpg,webp,avif,woff2}'],
				runtimeCaching: [
					{
						// the cache is filled by cacheAudio() in src/support/audio.ts
						urlPattern: /\.mp3$/i,
						handler: 'CacheFirst',
						options: {
							cacheName: 'audio',
							rangeRequests: true,
							cacheableResponse: {
								statuses: [200],
							},
						},
					},
				],
			},
		}),
		vue(),
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
})
