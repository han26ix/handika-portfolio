export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

let current = $state<Theme>('light');

function applyTheme(next: Theme) {
	current = next;
	if (typeof document === 'undefined') return;

	const isDark = next === 'dark';
	document.documentElement.classList.toggle('dark', isDark);

	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) {
		meta.setAttribute('content', isDark ? '#000000' : '#FAFAFA');
	}
}

export function getTheme(): Theme {
	return current;
}

export function setTheme(next: Theme) {
	applyTheme(next);
	try {
		localStorage.setItem(STORAGE_KEY, next);
	} catch {
		// Ignore storage access errors (e.g. restricted browsing modes)
	}
}

export function toggleTheme() {
	setTheme(current === 'dark' ? 'light' : 'dark');
}

export function initTheme() {
	if (typeof window === 'undefined') return () => {};

	let stored: string | null = null;
	try {
		stored = localStorage.getItem(STORAGE_KEY);
	} catch {
		stored = null;
	}

	const media = window.matchMedia('(prefers-color-scheme: dark)');
	const initial: Theme =
		stored === 'dark' || stored === 'light' ? stored : media.matches ? 'dark' : 'light';

	applyTheme(initial);

	const handleSystemChange = (event: MediaQueryListEvent) => {
		let override: string | null = null;
		try {
			override = localStorage.getItem(STORAGE_KEY);
		} catch {
			override = null;
		}
		if (override !== 'dark' && override !== 'light') {
			applyTheme(event.matches ? 'dark' : 'light');
		}
	};

	media.addEventListener('change', handleSystemChange);
	return () => media.removeEventListener('change', handleSystemChange);
}
