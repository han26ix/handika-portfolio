<script lang="ts">
	const currentYear = new Date().getFullYear();

	const socialLinks = [
		{ label: 'GitHub', href: 'https://github.com/han26ix' },
		{ label: 'LinkedIn', href: 'https://linkedin.com/in/han26ix' },
		{ label: 'Email', href: 'mailto:handikasyam.dev@gmail.com' }
	];
</script>

<footer
	class="border-t border-[#1D1D1F]/8 bg-[#FAFAFA] py-12 transition-colors duration-250 md:py-16 dark:border-white/10 dark:bg-[#000000]"
>
	<div class="mx-auto max-w-6xl px-6 md:px-10">
		<div class="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
			<div>
				<a
					href="#home"
					class="text-lg font-semibold tracking-[-0.03em] text-[#1D1D1F] transition-opacity hover:opacity-70 dark:text-[#F5F5F7]"
				>
					Handika<span class="text-[#0071E3] dark:text-[#0A84FF]">.</span>
				</a>
				<p class="mt-2 text-sm text-[#86868B] dark:text-[#A1A1A6]">
					Software Engineer &amp; Data Scientist
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-6">
				{#each socialLinks as link (link.label)}
					<a
						href={link.href}
						target={link.href.startsWith('http') ? '_blank' : undefined}
						rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
						class="text-sm text-[#86868B] transition-colors hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]"
					>
						{link.label}
					</a>
				{/each}
			</div>
		</div>

		<div
			class="mt-10 flex flex-col justify-between gap-2 border-t border-[#1D1D1F]/6 pt-6 text-xs text-[#86868B] sm:flex-row sm:items-center dark:border-white/8 dark:text-[#A1A1A6]"
		>
			<p>&copy; {currentYear} Handika. All rights reserved.</p>
			<p>Built with Svelte, TypeScript, Tailwind CSS, and Bun.</p>
		</div>
	</div>
</footer>
