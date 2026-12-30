<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
</script>

<section
	id="home"
	class="relative flex min-h-[100svh] items-center overflow-hidden bg-[#FAFAFA] pt-20 pb-20 transition-colors duration-250 md:pt-24 md:pb-28 dark:bg-[#000000]"
>
	<!-- Subtle geometric background visual representing precision, data, and creativity -->
	<div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
		<div
			class="ambient-ring absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1D1D1F]/[0.045] md:h-[780px] md:w-[780px] dark:border-white/[0.06]"
		></div>
		<div
			class="absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0071E3]/[0.08] md:h-[500px] md:w-[500px] dark:border-[#0A84FF]/[0.15]"
		></div>
		<div
			class="absolute top-1/2 left-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0071E3]/[0.03] blur-3xl md:h-[260px] md:w-[260px] dark:bg-[#0A84FF]/[0.1]"
		></div>
	</div>

	<div class="relative mx-auto w-full max-w-6xl px-6 md:px-10">
		<div class="mx-auto max-w-4xl text-center">
			<!-- Eyebrow -->
			<p
				class="hero-enter hero-enter-1 inline-flex items-center gap-2 rounded-full border border-[#1D1D1F]/8 bg-white/80 px-4 py-1.5 text-xs font-medium tracking-[0.04em] text-[#86868B] uppercase backdrop-blur-sm dark:border-white/12 dark:bg-white/[0.06] dark:text-[#A1A1A6]"
			>
				<span class="h-1.5 w-1.5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF]" aria-hidden="true"></span>
				Software Engineer &amp; Data Scientist &middot; Indonesia
			</p>

			<!-- Headline -->
			<h1
				class="hero-enter hero-enter-2 mt-8 text-balance text-4xl leading-[1.06] font-semibold tracking-[-0.04em] text-[#1D1D1F] sm:text-5xl md:text-6xl lg:text-[4.5rem] dark:text-[#F5F5F7]"
			>
				Building digital experiences through code and intelligence.
			</h1>

			<!-- Supporting Description -->
			<p
				class="hero-enter hero-enter-3 mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed font-normal text-[#86868B] sm:text-lg md:text-[1.2rem] dark:text-[#A1A1A6]"
			>
				I’m Handika, a Software Engineer and Data Scientist passionate about building meaningful
				digital products and exploring the intersection of technology, data, and artificial
				intelligence.
			</p>

			<!-- CTAs -->
			<div
				class="hero-enter hero-enter-4 mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
			>
				<a
					href="#projects"
					class="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-7 py-3.5 text-[15px] font-medium text-white transition-all duration-200 hover:bg-[#0077ED] active:scale-[0.98] sm:w-auto dark:bg-[#0A84FF] dark:hover:bg-[#409CFF]"
				>
					Explore My Work
					<ArrowRight
						size={16}
						strokeWidth={2}
						class="transition-transform duration-200 group-hover:translate-x-0.5"
					/>
				</a>
				<a
					href="#contact"
					class="inline-flex w-full items-center justify-center rounded-full border border-[#1D1D1F]/12 bg-white px-7 py-3.5 text-[15px] font-medium text-[#1D1D1F] transition-all duration-200 hover:border-[#1D1D1F]/25 hover:bg-[#F5F5F7] active:scale-[0.98] sm:w-auto dark:border-white/15 dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:border-white/25 dark:hover:bg-white/[0.12]"
				>
					Get in Touch
				</a>
			</div>

			<!-- Minimal visual motif: clean geometric node matrix -->
			<div
				aria-hidden="true"
				class="hero-enter hero-enter-4 mx-auto mt-16 max-w-xl rounded-3xl border border-[#1D1D1F]/6 bg-white/75 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] backdrop-blur-sm md:mt-20 md:p-6 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
			>
				<div class="grid grid-cols-3 gap-4 text-left sm:gap-6">
					<div class="border-r border-[#1D1D1F]/6 pr-3 sm:pr-5 dark:border-white/10">
						<p
							class="text-[11px] font-medium tracking-[0.08em] text-[#86868B] uppercase dark:text-[#A1A1A6]"
						>
							Discipline
						</p>
						<p class="mt-1.5 text-sm font-medium tracking-[-0.01em] text-[#1D1D1F] dark:text-[#F5F5F7]">
							Software Engineering
						</p>
					</div>
					<div class="border-r border-[#1D1D1F]/6 pr-3 sm:pr-5 dark:border-white/10">
						<p
							class="text-[11px] font-medium tracking-[0.08em] text-[#86868B] uppercase dark:text-[#A1A1A6]"
						>
							Focus
						</p>
						<p class="mt-1.5 text-sm font-medium tracking-[-0.01em] text-[#1D1D1F] dark:text-[#F5F5F7]">
							AI &amp; Data Science
						</p>
					</div>
					<div>
						<p
							class="text-[11px] font-medium tracking-[0.08em] text-[#86868B] uppercase dark:text-[#A1A1A6]"
						>
							Craft
						</p>
						<p class="mt-1.5 text-sm font-medium tracking-[-0.01em] text-[#1D1D1F] dark:text-[#F5F5F7]">
							Modern Web Systems
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
