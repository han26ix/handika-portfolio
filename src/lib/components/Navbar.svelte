<script lang="ts">
	import { onMount } from 'svelte';
	import { Menu, Moon, Sun, X } from '@lucide/svelte';
	import { getTheme, toggleTheme } from '#lib/theme.svelte';

	const navLinks = [
		{ label: 'Home', href: '#home' },
		{ label: 'About', href: '#about' },
		{ label: 'Skills', href: '#skills' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Contact', href: '#contact' }
	];

	let scrolled = $state(false);
	let mobileOpen = $state(false);
	let activeSection = $state('home');

	onMount(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 16;
		};

		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });

		const sectionIds = navLinks.map((link) => link.href.slice(1));
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeSection = entry.target.id;
					}
				}
			},
			{
				rootMargin: '-35% 0px -55% 0px',
				threshold: 0
			}
		);

		for (const id of sectionIds) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}

		return () => {
			window.removeEventListener('scroll', handleScroll);
			observer.disconnect();
		};
	});

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<header
	class="fixed inset-x-0 top-0 z-50 transition-all duration-300 {scrolled || mobileOpen
		? 'border-b border-[#1D1D1F]/8 bg-[#FAFAFA]/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#000000]/80'
		: 'border-b border-transparent bg-transparent'}"
>
	<nav
		aria-label="Primary navigation"
		class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
	>
		<a
			href="#home"
			onclick={closeMobile}
			class="text-[19px] font-semibold tracking-[-0.03em] text-[#1D1D1F] transition-opacity hover:opacity-75 dark:text-[#F5F5F7]"
		>
			Handika<span class="text-[#0071E3] dark:text-[#0A84FF]">.</span>
		</a>

		<!-- Desktop Links + Theme Toggle -->
		<div class="hidden items-center gap-7 md:flex">
			<ul class="flex items-center gap-8">
				{#each navLinks as link (link.href)}
					<li>
						<a
							href={link.href}
							class="text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 {activeSection ===
							link.href.slice(1)
								? 'text-[#1D1D1F] dark:text-[#F5F5F7]'
								: 'text-[#86868B] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]'}"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>

			<button
				type="button"
				onclick={toggleTheme}
				aria-label={getTheme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
				aria-pressed={getTheme() === 'dark'}
				title={getTheme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
				class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1D1D1F]/10 bg-white/70 text-[#1D1D1F] transition-colors duration-200 hover:bg-[#1D1D1F]/5 dark:border-white/15 dark:bg-white/10 dark:text-[#F5F5F7] dark:hover:bg-white/15"
			>
				{#if getTheme() === 'dark'}
					<Sun size={15} strokeWidth={1.8} />
				{:else}
					<Moon size={15} strokeWidth={1.8} />
				{/if}
			</button>
		</div>

		<!-- Mobile Controls -->
		<div class="flex items-center gap-1.5 md:hidden">
			<button
				type="button"
				onclick={toggleTheme}
				aria-label={getTheme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
				aria-pressed={getTheme() === 'dark'}
				class="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F]/5 dark:text-[#F5F5F7] dark:hover:bg-white/10"
			>
				{#if getTheme() === 'dark'}
					<Sun size={18} strokeWidth={1.75} />
				{:else}
					<Moon size={18} strokeWidth={1.75} />
				{/if}
			</button>

			<button
				type="button"
				aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
				aria-expanded={mobileOpen}
				onclick={() => (mobileOpen = !mobileOpen)}
				class="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F]/5 dark:text-[#F5F5F7] dark:hover:bg-white/10"
			>
				{#if mobileOpen}
					<X size={20} strokeWidth={1.75} />
				{:else}
					<Menu size={20} strokeWidth={1.75} />
				{/if}
			</button>
		</div>
	</nav>

	<!-- Mobile Navigation Panel -->
	{#if mobileOpen}
		<div
			class="border-t border-[#1D1D1F]/8 bg-[#FAFAFA]/95 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#0B0B0C]/95"
		>
			<ul class="mx-auto flex max-w-6xl flex-col px-6 py-4">
				{#each navLinks as link (link.href)}
					<li>
						<a
							href={link.href}
							onclick={closeMobile}
							class="block border-b border-[#1D1D1F]/6 py-3.5 text-base font-medium transition-colors last:border-b-0 dark:border-white/8 {activeSection ===
							link.href.slice(1)
								? 'text-[#0071E3] dark:text-[#0A84FF]'
								: 'text-[#1D1D1F] hover:text-[#0071E3] dark:text-[#F5F5F7] dark:hover:text-[#0A84FF]'}"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</header>
