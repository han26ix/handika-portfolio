<script lang="ts">
	import { onMount } from 'svelte';
	import { Menu, X } from '@lucide/svelte';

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
		? 'border-b border-[#1D1D1F]/8 bg-[#FAFAFA]/85 backdrop-blur-xl'
		: 'border-b border-transparent bg-transparent'}"
>
	<nav
		aria-label="Primary navigation"
		class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
	>
		<a
			href="#home"
			onclick={closeMobile}
			class="text-[19px] font-semibold tracking-[-0.03em] text-[#1D1D1F] transition-opacity hover:opacity-75"
		>
			Handika<span class="text-[#0071E3]">.</span>
		</a>

		<!-- Desktop Links -->
		<ul class="hidden items-center gap-8 md:flex">
			{#each navLinks as link (link.href)}
				<li>
					<a
						href={link.href}
						class="text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 {activeSection ===
						link.href.slice(1)
							? 'text-[#1D1D1F]'
							: 'text-[#86868B] hover:text-[#1D1D1F]'}"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>

		<!-- Mobile Menu Toggle -->
		<button
			type="button"
			aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
			aria-expanded={mobileOpen}
			onclick={() => (mobileOpen = !mobileOpen)}
			class="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F]/5 md:hidden"
		>
			{#if mobileOpen}
				<X size={20} strokeWidth={1.75} />
			{:else}
				<Menu size={20} strokeWidth={1.75} />
			{/if}
		</button>
	</nav>

	<!-- Mobile Navigation Panel -->
	{#if mobileOpen}
		<div class="border-t border-[#1D1D1F]/8 bg-[#FAFAFA]/95 backdrop-blur-xl md:hidden">
			<ul class="mx-auto flex max-w-6xl flex-col px-6 py-4">
				{#each navLinks as link (link.href)}
					<li>
						<a
							href={link.href}
							onclick={closeMobile}
							class="block border-b border-[#1D1D1F]/6 py-3.5 text-base font-medium transition-colors last:border-b-0 {activeSection ===
							link.href.slice(1)
								? 'text-[#0071E3]'
								: 'text-[#1D1D1F] hover:text-[#0071E3]'}"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</header>
