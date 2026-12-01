<template>
	<Transition name="v-redirect-popup">
		<div v-if="isVisible" class="redirect-popup" role="status">
			<div class="redirect-popup-message">
				Same bell, new home.<br />
				The app is now at <strong>{{ host }}</strong>
			</div>

			<button class="redirect-popup-button" type="button" @click="dismiss">Got it</button>
		</div>
	</Transition>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

// The old domain redirects here with these params, e.g. /?utm_source=old.site.com&utm_medium=redirect
const host = location.host
const isRedirect = new URLSearchParams(location.search).get('utm_medium') === 'redirect'

const isVisible = ref(isRedirect)

function dismiss() {
	isVisible.value = false

	const url = new URL(location.href)
	url.searchParams.delete('utm_source')
	url.searchParams.delete('utm_medium')
	history.replaceState(history.state, '', url)
}
</script>

<style lang="scss" scoped>
.redirect-popup {
	transform: translate3d(-50%, 16px, 0);
	position: fixed;
	top: 0;
	left: 50%;
	padding: 20px 24px;
	width: max-content;
	max-width: calc(100% - 32px);
	border-radius: 16px;
	text-align: center;
	background-color: var(--primary-light);
	box-shadow:
		0 20px 25px -5px rgb(0 0 0 / 10%),
		0 8px 10px -6px rgb(0 0 0 / 10%);
}

.redirect-popup-message {
	color: var(--primary-dark);
	margin-bottom: 12px;
}

.redirect-popup-button {
	padding: 8px 28px;
	border-radius: 12px;
	letter-spacing: 0.02em;
	font-weight: 700;
	font-size: 14px;
	color: var(--primary-dark);
	user-select: none;
	border: 2px solid var(--primary-dark);

	&:focus {
		outline: none;
	}
}

.v-redirect-popup-enter-active {
	animation: redirect-popup-slide-in 300ms var(--ease-out-quint);
}

.v-redirect-popup-leave-active {
	animation: redirect-popup-slide-in 300ms var(--ease-in-quad) reverse;
}

@keyframes redirect-popup-slide-in {
	0% {
		transform: translate3d(-50%, -100%, 0);
	}

	100% {
		transform: translate3d(-50%, 16px, 0);
	}
}
</style>
