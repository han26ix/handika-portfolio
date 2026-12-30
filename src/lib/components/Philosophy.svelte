<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
</script>

<section
	id="philosophy"
	aria-label="Philosophy"
	class="relative overflow-hidden border-y border-transparent bg-[#000000] py-28 text-[#F5F5F7] md:py-40 dark:border-white/8"
>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 flex items-center justify-center"
	>
		<div
			class="h-[420px] w-[420px] rounded-full bg-[#0071E3]/[0.07] blur-3xl md:h-[560px] md:w-[560px] dark:bg-[#0A84FF]/[0.1]"
		></div>
	</div>

	<div class="relative mx-auto max-w-5xl px-6 text-center md:px-10">
		<p
			{@attach reveal()}
			class="reveal text-xs font-medium tracking-[0.2em] text-[#86868B] uppercase md:text-sm dark:text-[#A1A1A6]"
		>
			Philosophy
		</p>

		<blockquote
			{@attach reveal()}
			class="reveal reveal-delay-1 mx-auto mt-8 max-w-4xl text-balance text-3xl leading-[1.15] font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl md:text-5xl lg:text-6xl"
		>
			“Technology is not just about writing code. It’s about understanding problems and creating
			meaningful solutions.”
		</blockquote>

		<div
			{@attach reveal()}
			class="reveal reveal-delay-2 mx-auto mt-12 h-px w-16 bg-white/20"
			aria-hidden="true"
		></div>

		<p
			{@attach reveal()}
			class="reveal reveal-delay-3 mt-8 text-sm font-medium tracking-[0.04em] text-[#86868B] dark:text-[#A1A1A6]"
		>
			Handika — Indonesia
		</p>
	</div>
</section>
