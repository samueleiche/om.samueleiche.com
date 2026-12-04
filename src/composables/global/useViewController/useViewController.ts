import { ref, readonly } from 'vue'
import { transitionFromCenter, transitionFromElement } from './viewTransition'

export enum AppView {
	MENU = 'MenuView',
	TIMER = 'TimerView',
	ABOUT = 'AboutView',
}

const activeView = ref(AppView.MENU)

function transitionToView(view: AppView, fromElement?: HTMLElement) {
	if (fromElement) {
		transitionFromElement(fromElement)
	} else {
		transitionFromCenter()
	}

	activeView.value = view
}

export function useViewController() {
	return {
		activeView: readonly(activeView),
		transitionToView,
		AppView,
	}
}
