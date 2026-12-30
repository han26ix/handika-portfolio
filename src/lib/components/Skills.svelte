<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
	import { skillCategories } from '#lib/data/skills';
	import { BrainCircuit, Code2, Server, Wrench } from '@lucide/svelte';

	const iconMap = {
		frontend: Code2,
		backend: Server,
		'data-ai': BrainCircuit,
		tools: Wrench
	} as const;
</script>

<section
	id="skills"
	class="bg-[#F5F5F7] py-24 transition-colors duration-250 md:py-36 dark:bg-[#000000]"
>
	<div class="mx-auto max-w-6xl px-6 md:px-10">
		<!-- Section Header -->
		<div class="max-w-2xl">
			<p
				{@attach reveal()}
				class="reveal text-xs font-medium tracking-[0.18em] text-[#0071E3] uppercase dark:text-[#0A84FF]"
			>
				Capabilities
			</p>
			<h2
				{@attach reveal()}
				class="reveal reveal-delay-1 mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl md:text-5xl dark:text-[#F5F5F7]"
			>
				Technology &amp; Skills.
			</h2>
			<p
				{@attach reveal()}
				class="reveal reveal-delay-2 mt-5 text-base leading-relaxed text-[#86868B] md:text-[17px] dark:text-[#A1A1A6]"
			>
				A focused toolkit spanning modern frontend interfaces, scalable backend services, applied
				data science, and development infrastructure.
			</p>
		</div>

		<!-- Categories Grid -->
		<div class="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
			{#each skillCategories as category, index (category.id)}
				{@const Icon = iconMap[category.id as keyof typeof iconMap]}
				<article
					{@attach reveal()}
					class="reveal reveal-delay-{(index % 4) + 1} rounded-3xl border border-[#1D1D1F]/6 bg-white p-8 transition-all duration-300 hover:border-[#1D1D1F]/12 hover:shadow-[0_14px_36px_rgba(0,0,0,0.04)] md:p-9 dark:border-white/8 dark:bg-[#141416] dark:hover:border-white/16 dark:hover:shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
				>
					<div class="flex items-start justify-between gap-4">
						<div>
							<h3 class="text-xl font-semibold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
								{category.title}
							</h3>
							<p class="mt-2 text-sm leading-relaxed text-[#86868B] dark:text-[#A1A1A6]">
								{category.description}
							</p>
						</div>
						<div
							class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F7] text-[#1D1D1F] dark:bg-white/[0.06] dark:text-[#F5F5F7]"
						>
							<Icon size={19} strokeWidth={1.75} />
						</div>
					</div>

					<div class="mt-7 flex flex-wrap gap-2">
						{#each category.items as skill (skill)}
							<span
								class="rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] text-[#1D1D1F] transition-colors duration-200 hover:bg-[#1D1D1F] hover:text-white dark:bg-white/[0.07] dark:text-[#E5E5EA] dark:hover:bg-[#F5F5F7] dark:hover:text-[#000000]"
							>
								{skill}
							</span>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
