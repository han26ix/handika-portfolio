<script lang="ts">
	import { reveal } from '#lib/actions/reveal';
	import { ArrowUpRight, Mail } from '@lucide/svelte';

	const channels = [
		{
			label: 'GitHub',
			handle: 'github.com/han26ix',
			href: 'https://github.com/han26ix',
			kind: 'github' as const
		},
		{
			label: 'LinkedIn',
			handle: 'linkedin.com/in/han26ix',
			href: 'https://linkedin.com/in/han26ix',
			kind: 'linkedin' as const
		}
	];
</script>

<section
	id="contact"
	class="bg-[#FAFAFA] py-24 transition-colors duration-250 md:py-36 dark:bg-[#0B0B0C]"
>
	<div class="mx-auto max-w-6xl px-6 md:px-10">
		<div
			{@attach reveal()}
			class="reveal rounded-3xl border border-[#1D1D1F]/7 bg-white p-8 sm:p-12 md:p-16 dark:border-white/10 dark:bg-[#141416]"
		>
			<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
				<div class="lg:col-span-7">
					<p
						class="text-xs font-medium tracking-[0.18em] text-[#0071E3] uppercase dark:text-[#0A84FF]"
					>
						Contact
					</p>
					<h2
						class="mt-4 text-balance text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl md:text-5xl dark:text-[#F5F5F7]"
					>
						Have an idea? Let’s build something meaningful.
					</h2>
					<p
						class="mt-5 max-w-xl text-base leading-relaxed text-[#86868B] md:text-[17px] dark:text-[#A1A1A6]"
					>
						Whether you’d like to collaborate on a project, discuss software engineering or machine
						learning, or simply say hello, feel free to reach out.
					</p>

					<div class="mt-8 flex items-center gap-3.5">
						<a
							href="mailto:handikasyam.dev@gmail.com"
							class="inline-flex w-full max-w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#0071E3] px-4 py-3 text-[13px] font-medium text-white transition-all duration-200 hover:bg-[#0077ED] active:scale-[0.98] sm:w-auto sm:px-7 sm:py-3.5 sm:text-[15px] dark:bg-[#0A84FF] dark:hover:bg-[#409CFF]"
						>
							<Mail size={16} strokeWidth={2} class="shrink-0" />
							<span class="min-w-0 break-all sm:break-normal">handikasyam.dev@gmail.com</span>
						</a>
					</div>
				</div>

				<div class="space-y-3 lg:col-span-5">
					{#each channels as channel (channel.label)}
						<a
							href={channel.href}
							target="_blank"
							rel="noopener noreferrer"
							class="group flex items-center justify-between rounded-2xl border border-[#1D1D1F]/6 bg-[#FAFAFA] px-5 py-4 transition-all duration-200 hover:border-[#1D1D1F]/16 hover:bg-[#F5F5F7] dark:border-white/8 dark:bg-[#1C1C1E] dark:hover:border-white/18 dark:hover:bg-[#242426]"
						>
							<div class="flex items-center gap-3.5">
								<span
									class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1D1D1F] ring-1 ring-[#1D1D1F]/6 dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:ring-white/10"
								>
									{#if channel.kind === 'github'}
										<svg
											viewBox="0 0 24 24"
											fill="currentColor"
											class="h-[18px] w-[18px]"
											aria-hidden="true"
										>
											<path
												d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
											/>
										</svg>
									{:else}
										<svg
											viewBox="0 0 24 24"
											fill="currentColor"
											class="h-[18px] w-[18px]"
											aria-hidden="true"
										>
											<path
												d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
											/>
										</svg>
									{/if}
								</span>
								<div>
									<p class="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
										{channel.label}
									</p>
									<p class="text-xs text-[#86868B] dark:text-[#A1A1A6]">{channel.handle}</p>
								</div>
							</div>
							<ArrowUpRight
								size={16}
								strokeWidth={1.8}
								class="text-[#86868B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:group-hover:text-[#F5F5F7]"
							/>
						</a>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
