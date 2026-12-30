<script lang="ts">
	import { onMount } from 'svelte';
	import { initTheme } from '#lib/theme.svelte';
	import '../app.css';

	let { children } = $props();

	onMount(() => {
		return initTheme();
	});
</script>

{@render children()}
