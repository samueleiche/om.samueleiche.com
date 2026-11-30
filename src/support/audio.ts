export const audio: Record<string, HTMLAudioElement> = {}

// must match the cacheName of the audio route in vite.config.ts
const AUDIO_CACHE_NAME = 'audio'

/**
 * Stores full copies of the audio files in the cache the service worker serves audio from.
 * Media elements request byte ranges, and partial responses can't be cached as they come in,
 * so the cache has to be filled explicitly for audio to play offline.
 */
export async function cacheAudio(sources: string[]): Promise<void> {
	if (!('caches' in window)) {
		return
	}

	try {
		const cache = await caches.open(AUDIO_CACHE_NAME)
		const urls = sources.map((source) => new URL(source, location.href).href)

		for (const request of await cache.keys()) {
			if (!urls.includes(request.url)) {
				await cache.delete(request)
			}
		}

		for (const url of urls) {
			if (!(await cache.match(url))) {
				await cache.add(url)
			}
		}
	} catch (err) {
		console.warn('[cacheAudio]: Failed to cache audio: ', err)
	}
}

export function loadAudio(data: { [key: string]: string }): Promise<void> {
	// call this in an event handler to load audio on user interaction
	// and store it to play later (required for playing on demand on iOS)
	return new Promise((resolve, reject) => {
		try {
			for (const sourceName in data) {
				if (!audio[sourceName]) {
					const source = data[sourceName]
					const audioElement = new Audio(source)
					audio[sourceName] = audioElement
				}

				audio[sourceName].load()
			}

			resolve()
		} catch (error) {
			reject(error)
		}
	})
}

export function playAudio(audioElement?: HTMLAudioElement): Promise<void> {
	if (!audioElement) {
		console.error('[playAudio] audioElement not found')
		return Promise.reject()
	}

	return audioElement.play()
}

export function pauseAudio(audioElement?: HTMLAudioElement): Promise<void> {
	if (!audioElement) {
		console.error('[pauseAudio] audioElement not found')
		return Promise.reject()
	}

	return new Promise((resolve) => {
		audioElement.pause()
		resolve()
	})
}
