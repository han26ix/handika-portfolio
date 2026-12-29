<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
	import { BrainCircuit, Code2, Compass, Sparkles } from '@lucide/svelte';

	const highlights = [
		{
			icon: Code2,
			title: 'Software Engineering',
			description:
				'Designing clean, maintainable architectures that turn complex requirements into dependable web applications.'
		},
		{
			icon: BrainCircuit,
			title: 'Data Science & Machine Learning',
			description:
				'Exploring structured data, building interpretable models, and bringing analytical thinking into practical software.'
		},
		{
			icon: Compass,
			title: 'Analytical Problem-Solving',
			description:
				'Approaching every challenge with clarity—breaking problems down to understand the root cause before writing code.'
		},
		{
			icon: Sparkles,
			title: 'Continuous Learning',
			description:
				'Staying curious across modern web frameworks, AI research, and engineering tools to keep improving craft.'
		}
	];
</script>

<section id="about" class="bg-white py-24 md:py-36">
	<div class="mx-auto max-w-6xl px-6 md:px-10">
		<div class="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
			<!-- Editorial Left Column -->
			<div class="lg:col-span-5">
				<p
					{@attach reveal()}
					class="reveal text-xs font-medium tracking-[0.18em] text-[#0071E3] uppercase"
				>
					About
				</p>
				<h2
					{@attach reveal()}
					class="reveal reveal-delay-1 mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl md:text-5xl"
				>
					A little about me.
				</h2>
				<div
					{@attach reveal()}
					class="reveal reveal-delay-2 mt-8 space-y-5 text-base leading-[1.7] text-[#86868B] md:text-[17px]"
				>
					<p>
						I’m Handika, a Software Engineer and Data Scientist based in Indonesia. I’ve always been
						curious about how technology works beneath the surface and how thoughtful engineering
						can simplify real-world problems.
					</p>
					<p>
						My work sits between modern web development and applied machine learning. Whether I’m
						structuring a responsive interface or training a predictive model, I care deeply about
						clarity, precision, and building tools that are genuinely useful.
					</p>
				</div>

				<!-- Subtle Visual Accent Card -->
				<div
					{@attach reveal()}
					class="reveal reveal-delay-3 mt-10 rounded-2xl bg-[#F5F5F7] p-6"
				>
					<p class="text-xs font-medium tracking-[0.12em] text-[#86868B] uppercase">
						Core Approach
					</p>
					<p class="mt-2.5 text-[15px] leading-relaxed font-medium text-[#1D1D1F]">
						Curious by nature, analytical by habit, and focused on turning ideas into clean,
						dependable software.
					</p>
				</div>
			</div>

			<!-- Structured Right Column -->
			<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 lg:pt-12">
				{#each highlights as item, index (item.title)}
					{@const Icon = item.icon}
					<article
						{@attach reveal()}
						class="reveal reveal-delay-{(index % 4) + 1} flex flex-col justify-between rounded-2xl border border-[#1D1D1F]/6 bg-[#FAFAFA] p-7 transition-all duration-300 hover:border-[#1D1D1F]/12 hover:bg-white hover:shadow-[0_12px_32px_rgba(0,0,0,0.04)]"
					>
						<div>
							<div
								class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0071E3] ring-1 ring-[#1D1D1F]/6"
							>
								<Icon size={19} strokeWidth={1.75} />
							</div>
							<h3 class="mt-5 text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
								{item.title}
							</h3>
							<p class="mt-2.5 text-[15px] leading-relaxed text-[#86868B]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>
