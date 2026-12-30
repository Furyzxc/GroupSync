import '@testing-library/jest-dom/vitest'

// @ts-expect-error
global.IS_REACT_ACT_ENVIRONMENT = true

// There should be a single listener which simply prints to the
// console. We will wrap that listener in our own listener.
// @ts-ignore
const listeners = window._virtualConsole.listeners('jsdomError');
const originalListener = listeners && listeners[0];
// @ts-ignore
window._virtualConsole.removeAllListeners('jsdomError');

// Add a new listener to swallow JSDOM errors that originate from clicks on anchor tags.
// @ts-ignore
window._virtualConsole.addListener('jsdomError', (error: Error) => {

	if (
		// @ts-ignore
		error.type !== 'not implemented' &&
		error.message !== 'Not implemented: navigation (except hash changes)' &&
		originalListener
	) {
		originalListener(error);
	}

	// swallow error
});
