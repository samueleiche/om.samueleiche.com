<template>
	<button class="back-button" type="button">
		<svg class="back-button-icon" viewBox="0 0 32 24" aria-hidden="true">
			<path d="M29 12H5m6-6-6 6 6 6" />
		</svg>
		Back
	</button>
</template>

<style lang="scss" scoped>
.back-button {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	font-size: 14px;
	line-height: 32px;
	-webkit-tap-highlight-color: transparent;
	user-select: none;

	&:hover {
		opacity: 0.7;
	}
}

.back-button-icon {
	width: 21px;
	height: 16px;
	fill: none;
	stroke: currentColor;
	stroke-width: 2;
	stroke-linecap: round;
	stroke-linejoin: round;
}
</style>
