# Handika. — Personal Portfolio

An Apple-inspired personal portfolio website built for **Handika** (Software Engineer & Data Scientist, Indonesia) using **Svelte 5**, **SvelteKit**, **TypeScript**, **Tailwind CSS**, and **Bun**.

## Commands

Run all commands from the `handika-portfolio` directory:

```bash
bun install       # Install dependencies
bun run dev       # Start the local development server
bun run check     # Sync SvelteKit types and run svelte-check
bun run build     # Build the static production site into build/
bun run preview   # Preview the production build locally
```

## Customization

- **Projects**: Update `src/lib/data/projects.ts` with real GitHub URLs, live demo URLs, and screenshots.
- **Skills**: Update `src/lib/data/skills.ts` to add or reorganize technologies.
- **Contact & Footer Links**: Replace the placeholder email (`handika@example.com`), GitHub, LinkedIn, and website links in `src/lib/components/Contact.svelte` and `src/lib/components/Footer.svelte`.
