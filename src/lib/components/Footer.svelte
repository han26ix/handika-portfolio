<script lang="ts">
	const currentYear = new Date().getFullYear();

	const socialLinks = [
		{ label: 'GitHub', href: 'https://github.com/han26ix' },
		{ label: 'LinkedIn', href: 'https://linkedin.com/in/han26ix' },
		{ label: 'Email', href: 'mailto:handikasyam.dev@gmail.com' }
	];
</script>

<footer class="border-t border-[#1D1D1F]/8 bg-[#FAFAFA] py-12 md:py-16">
	<div class="mx-auto max-w-6xl px-6 md:px-10">
		<div class="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
			<div>
				<a
					href="#home"
					class="text-lg font-semibold tracking-[-0.03em] text-[#1D1D1F] transition-opacity hover:opacity-70"
				>
					Handika<span class="text-[#0071E3]">.</span>
				</a>
				<p class="mt-2 text-sm text-[#86868B]">Software Engineer &amp; Data Scientist</p>
			</div>

			<div class="flex flex-wrap items-center gap-6">
				{#each socialLinks as link (link.label)}
					<a
						href={link.href}
						target={link.href.startsWith('http') ? '_blank' : undefined}
						rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
						class="text-sm text-[#86868B] transition-colors hover:text-[#1D1D1F]"
					>
						{link.label}
					</a>
				{/each}
			</div>
		</div>

		<div
			class="mt-10 flex flex-col justify-between gap-2 border-t border-[#1D1D1F]/6 pt-6 text-xs text-[#86868B] sm:flex-row sm:items-center"
		>
			<p>&copy; {currentYear} Handika. All rights reserved.</p>
			<p>Built with Svelte, TypeScript, Tailwind CSS, and Bun.</p>
		</div>
	</div>
</footer>
