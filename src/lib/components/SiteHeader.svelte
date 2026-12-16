<script lang="ts">
	// Top bar for the public pages (login, privacy): logo and wordmark on the
	// left, then the page's own links, the GitHub link and a light/dark toggle.
	import { brand, repoUrl } from '#lib/brand.ts';
	import Logo from '#lib/components/Logo.svelte';
	import { buttonVariants } from '#lib/components/ui/button/index.ts';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import SunIcon from '@lucide/svelte/icons/sun';
	import { mode, toggleMode } from 'mode-watcher';
	import type { Snippet } from 'svelte';

	let { children }: { children?: Snippet } = $props();
</script>

<header class="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
	<!-- Goes to the gradebook; without a saved login that sends you back to log in. -->
	<a href="/grades" class="flex items-center gap-2">
		<Logo class="size-7" />
		<span class="text-lg font-semibold tracking-tight">{brand.toLowerCase()}</span>
	</a>
	<div class="flex items-center gap-3">
		{@render children?.()}
		<a href={repoUrl} class="text-muted-foreground hover:text-foreground text-sm">GitHub</a>
		<button
			type="button"
			onclick={toggleMode}
			class={buttonVariants({ variant: 'ghost', size: 'icon-sm' })}
			aria-label={mode.current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
			title={mode.current === 'dark' ? 'Light mode' : 'Dark mode'}
		>
			{#if mode.current === 'dark'}<SunIcon />{:else}<MoonIcon />{/if}
		</button>
	</div>
</header>
