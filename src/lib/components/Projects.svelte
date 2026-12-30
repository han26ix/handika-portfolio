<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
	import { projects } from '#lib/data/projects';
	import { ArrowUpRight } from '@lucide/svelte';
</script>

<section
	id="projects"
	class="bg-[#FAFAFA] py-24 transition-colors duration-250 md:py-36 dark:bg-[#0B0B0C]"
>
	<div class="mx-auto max-w-6xl px-6 md:px-10">
		<!-- Section Header -->
		<div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p
					{@attach reveal()}
					class="reveal text-xs font-medium tracking-[0.18em] text-[#0071E3] uppercase dark:text-[#0A84FF]"
				>
					Selected Work
				</p>
				<h2
					{@attach reveal()}
					class="reveal reveal-delay-1 mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl md:text-5xl dark:text-[#F5F5F7]"
				>
					Featured Projects.
				</h2>
				<p
					{@attach reveal()}
					class="reveal reveal-delay-2 mt-5 text-base leading-relaxed text-[#86868B] md:text-[17px] dark:text-[#A1A1A6]"
				>
					Projects exploring machine learning systems, modern web architecture, and clean digital
					craft.
				</p>
			</div>
		</div>

		<!-- Showcase Cards -->
		<div class="mt-14 space-y-8">
			{#each projects as project, index (project.id)}
				<article
					{@attach reveal()}
					class="reveal reveal-delay-{(index % 2) + 1} group overflow-hidden rounded-3xl border border-[#1D1D1F]/7 bg-white transition-all duration-300 hover:border-[#1D1D1F]/14 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-[#141416] dark:hover:border-white/18 dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
				>
					<div class="grid grid-cols-1 lg:grid-cols-12">
						<!-- Visual Preview Panel -->
						<div
							class="relative flex min-h-[260px] items-center justify-center overflow-hidden p-8 sm:min-h-[320px] lg:col-span-6 lg:min-h-[380px] {project.visualType ===
							'credit-ai'
								? 'bg-[#000000] text-white'
								: 'bg-[#F5F5F7] text-[#1D1D1F] dark:bg-[#1C1C1E] dark:text-[#F5F5F7]'}"
						>
							{#if project.visualType === 'credit-ai'}
								<!-- Minimal abstract ML pipeline preview (no fabricated metrics) -->
								<div
									class="w-full max-w-sm rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition-transform duration-500 ease-out group-hover:scale-[1.02]"
								>
									<div class="flex items-center justify-between border-b border-white/10 pb-4">
										<span class="text-xs font-medium tracking-[0.12em] text-white/60 uppercase">
											Model Pipeline
										</span>
										<span class="h-2 w-2 rounded-full bg-[#0071E3] dark:bg-[#0A84FF]"></span>
									</div>
									<div class="mt-5 space-y-3">
										<div class="flex items-center justify-between rounded-xl bg-white/[0.06] px-4 py-3">
											<span class="text-xs text-white/70">01 &middot; Feature Prep</span>
											<span class="text-[11px] font-medium text-white/90">Scikit-learn</span>
										</div>
										<div class="flex items-center justify-between rounded-xl bg-white/[0.06] px-4 py-3">
											<span class="text-xs text-white/70">02 &middot; Classification</span>
											<span class="text-[11px] font-medium text-white/90">XGBoost</span>
										</div>
										<div
											class="flex items-center justify-between rounded-xl bg-[#0071E3]/20 px-4 py-3 ring-1 ring-[#0071E3]/40 dark:bg-[#0A84FF]/20 dark:ring-[#0A84FF]/40"
										>
											<span class="text-xs text-white/85">03 &middot; Inference API</span>
											<span class="text-[11px] font-medium text-white">FastAPI</span>
										</div>
									</div>
								</div>
							{:else}
								<!-- Minimal architectural wireframe preview -->
								<div
									class="w-full max-w-sm rounded-2xl border border-[#1D1D1F]/8 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-transform duration-500 ease-out group-hover:scale-[1.02] dark:border-white/10 dark:bg-[#111113] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
								>
									<div
										class="flex items-center justify-between border-b border-[#1D1D1F]/6 pb-4 dark:border-white/8"
									>
										<span
											class="text-sm font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]"
										>
											Handika<span class="text-[#0071E3] dark:text-[#0A84FF]">.</span>
										</span>
										<div class="flex gap-1.5" aria-hidden="true">
											<span class="h-1.5 w-6 rounded-full bg-[#1D1D1F]/12 dark:bg-white/20"></span>
											<span class="h-1.5 w-4 rounded-full bg-[#1D1D1F]/12 dark:bg-white/20"></span>
											<span class="h-1.5 w-4 rounded-full bg-[#0071E3]/40 dark:bg-[#0A84FF]/55"></span>
										</div>
									</div>
									<div class="mt-6 space-y-2.5" aria-hidden="true">
										<div class="h-3.5 w-3/4 rounded-full bg-[#1D1D1F]/85 dark:bg-white/85"></div>
										<div class="h-3.5 w-1/2 rounded-full bg-[#1D1D1F]/85 dark:bg-white/85"></div>
										<div class="pt-2">
											<div class="h-2 w-full rounded-full bg-[#1D1D1F]/10 dark:bg-white/12"></div>
											<div class="mt-1.5 h-2 w-4/5 rounded-full bg-[#1D1D1F]/10 dark:bg-white/12"></div>
										</div>
									</div>
									<div class="mt-6 flex items-center gap-2.5" aria-hidden="true">
										<span class="h-7 w-24 rounded-full bg-[#0071E3] dark:bg-[#0A84FF]"></span>
										<span
											class="h-7 w-20 rounded-full border border-[#1D1D1F]/12 bg-[#FAFAFA] dark:border-white/15 dark:bg-white/[0.06]"
										></span>
									</div>
								</div>
							{/if}
						</div>

						<!-- Details Column -->
						<div class="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-12">
							<div>
								<p
									class="text-xs font-medium tracking-[0.14em] text-[#0071E3] uppercase dark:text-[#0A84FF]"
								>
									{project.category}
								</p>
								<h3
									class="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-3xl dark:text-[#F5F5F7]"
								>
									{project.title}
								</h3>
								<p class="mt-4 text-[15px] leading-[1.7] text-[#86868B] sm:text-base dark:text-[#A1A1A6]">
									{project.description}
								</p>

								<!-- Technology Stack -->
								<div class="mt-7 flex flex-wrap gap-2">
									{#each project.technologies as tech (tech)}
										<span
											class="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-medium text-[#1D1D1F] dark:bg-white/[0.07] dark:text-[#E5E5EA]"
										>
											{tech}
										</span>
									{/each}
								</div>
							</div>

							<!-- Links -->
							<div class="mt-10 flex flex-wrap items-center gap-3">
								<a
									href={project.liveUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#0071E3] active:scale-[0.98] dark:bg-[#F5F5F7] dark:text-[#000000] dark:hover:bg-[#0A84FF] dark:hover:text-white"
								>
									Live Demo
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>
								<a
									href={project.githubUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1.5 rounded-full border border-[#1D1D1F]/12 bg-white px-5 py-2.5 text-sm font-medium text-[#1D1D1F] transition-all duration-200 hover:border-[#1D1D1F]/25 hover:bg-[#F5F5F7] active:scale-[0.98] dark:border-white/15 dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-white/25 dark:hover:bg-white/[0.12]"
								>
									<svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4" aria-hidden="true">
										<path
											d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
										/>
									</svg>
									Source Code
								</a>
								{#if project.isPlaceholderLinks}
									<span class="ml-1 text-xs text-[#86868B] dark:text-[#A1A1A6]">Placeholder links</span>
								{/if}
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
