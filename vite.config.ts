import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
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
			const params = JSON.stringify({ app_name: 'om', app_version: env.VITE_APP_VERSION })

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

// https://vitejs.dev/config/
export default defineConfig({
	server: {
		host: '0.0.0.0',
	},
	plugins: [
		mkcert(),
		gtag(),
		// https://vite-pwa-org.netlify.app/guide/development.html#development
		// https://vite-pwa-org.netlify.app/frameworks/vue.html
		VitePWA({
			devOptions: {
				enabled: true,
				suppressWarnings: true,
			},
			manifest: {
				id: '/',
				name: 'OM',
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
						urlPattern: /^https:\/\/assets\.samueleiche\.com\/.*/i,
						handler: 'CacheFirst',
						options: {
							cacheName: 'audio',
							expiration: {
								maxEntries: 10,
								maxAgeSeconds: 60 * 60 * 24 * 365, // <== 365 days
							},
							cacheableResponse: {
								statuses: [0, 200],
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
