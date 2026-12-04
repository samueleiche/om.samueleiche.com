import { createApp } from 'vue'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-700.css'
import App from './App.vue'
import { useTitle } from './composables/useTitle'

const taglines = [
	'The sound of remembering',
	'Short moments, many times',
	'The notification worth having',
	'An interruption you asked for',
	'A temple bell in a browser tab',
	'Begin again, every bell',
	'Same bell, new moment',
	'Mastery lives in repetition',
	'What you repeat, you become',
	"You're invited, every time",
	'Each pause, more familiar',
]
const documentTagline = taglines[Math.floor(Math.random() * taglines.length)]

useTitle(`${documentTagline} | ${document.title}`)

const app = createApp(App)

app.mount('#app')
