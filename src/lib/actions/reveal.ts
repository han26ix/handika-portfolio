import type { Attachment } from 'svelte/attachments';

export interface RevealOptions {
	threshold?: number;
	rootMargin?: string;
}

/**
 * Svelte 5 attachment that reveals an element smoothly when it enters the viewport.
 * Automatically respects prefers-reduced-motion.
 */
export function reveal(options: RevealOptions = {}): Attachment<HTMLElement> {
	return (node) => {
		const prefersReduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (prefersReduced || typeof IntersectionObserver === 'undefined') {
			node.classList.add('is-visible');
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.classList.add('is-visible');
						observer.unobserve(node);
					}
				}
			},
			{
				threshold: options.threshold ?? 0.12,
				rootMargin: options.rootMargin ?? '0px 0px -40px 0px'
			}
		);

		observer.observe(node);

		return () => {
			observer.disconnect();
		};
	};
}
