<template>
	<AppLayout class="about-layout">
		<div class="scroll-area">
			<div class="about-page">
				<BackButton @click="onBackClick" />

				<h1 class="about-title">Sati Bell</h1>
				<p class="about-tagline">The sound of remembering.</p>

				<div class="about-content" v-html="aboutHtml" />

				<BackButton @click="onBackClick" />
			</div>
		</div>
	</AppLayout>
</template>

<script lang="ts" setup>
import aboutHtml from 'virtual:about'

import { updateThemeColorMeta } from '@/support/dom'
import { useViewController } from '@/composables/global/useViewController/useViewController'

import AppLayout from '@/components/app/AppLayout.vue'
import BackButton from './components/BackButton.vue'

updateThemeColorMeta('#f9f9f9')

const { transitionToView, AppView } = useViewController()

function onBackClick(event: MouseEvent) {
	transitionToView(AppView.MENU, event.currentTarget as HTMLElement)
}
</script>

<style lang="scss" scoped>
.about-layout {
	background-color: var(--primary-light);
}

.scroll-area {
	height: 100%;
	overflow-y: auto;
}

.about-page {
	max-width: 640px;
	margin: 0 auto;
	padding: 24px 20px 48px;
}

.about-title {
	margin: 32px 0 0;
	font-size: 24px;
	line-height: 1.2;
	text-align: center;
}

.about-tagline {
	margin: 8px 0 40px;
	text-align: center;
	opacity: 0.7;
}

.about-content {
	margin-bottom: 32px;
	overflow-wrap: break-word;

	:deep(h2) {
		margin: 36px 0 12px;
		font-size: 22px;
		line-height: 1.3;
	}

	:deep(h4) {
		margin: 24px 0 8px;
		font-size: 16px;
	}

	:deep(p),
	:deep(ul),
	:deep(ol) {
		margin: 0 0 16px;
	}

	:deep(ul),
	:deep(ol) {
		padding-left: 24px;
	}

	:deep(li) {
		margin-bottom: 8px;
	}

	:deep(li > ul) {
		margin: 8px 0 0;
	}

	:deep(blockquote) {
		margin: 0 0 16px;
		padding: 4px 0 4px 16px;
		border-left: 3px solid var(--secondary-light);
		font-style: italic;

		p:last-child {
			margin-bottom: 0;
		}
	}

	:deep(a) {
		color: inherit;
	}
}
</style>
