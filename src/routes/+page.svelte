<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import About from '#lib/components/About.svelte';
	import Skills from '#lib/components/Skills.svelte';
	import Projects from '#lib/components/Projects.svelte';
	import Philosophy from '#lib/components/Philosophy.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import Footer from '#lib/components/Footer.svelte';
</script>

<div class="min-h-screen bg-[#FAFAFA] text-[#1D1D1F] transition-colors duration-250 dark:bg-[#000000] dark:text-[#F5F5F7]">
	<Navbar />
	<main>
		<Hero />
		<About />
		<Skills />
		<Projects />
		<Philosophy />
		<Contact />
	</main>
	<Footer />
</div>
