<script lang="ts">
	// Layout from GradeCompass's login page (MIT, see LICENSE-gradecompass.txt);
	// logs in through this app's server and saves the login in this browser.
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { login } from '#lib/api.ts';
	import { brand } from '#lib/brand.ts';
	import LoadingBanner from '#lib/components/LoadingBanner.svelte';
	import * as Alert from '#lib/components/ui/alert/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import { Checkbox } from '#lib/components/ui/checkbox/index.ts';
	import * as Field from '#lib/components/ui/field/index.ts';
	import { Input } from '#lib/components/ui/input/index.ts';
	import { loadCredentials, saveCredentials } from '#lib/credentials.ts';
	import { exitDemo, isDemo, startDemo } from '#lib/demo.ts';
	import { clearGradebookCatalogFromLocalStorage } from '#lib/grades/catalog.ts';
	import { resetGradebookState } from '#lib/grades/catalog.svelte.ts';
	import AlertCircleIcon from '@lucide/svelte/icons/alert-circle';
	import LogInIcon from '@lucide/svelte/icons/log-in';
	import Logo from '#lib/components/Logo.svelte';
	import GradesPreview from './GradesPreview.svelte';
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';

	let { data } = $props();

	let district = $state('');
	let username = $state('');
	let password = $state('');

	let loginError: string | undefined = $state();
	let loggingIn = $state(false);

	const sessionExpired = $derived(page.url.searchParams.has('expired') && !loginError);

	async function openDemo() {
		startDemo();
		await goto('/grades');
	}

	onMount(() => {
		const saved = loadCredentials();
		if (isDemo() || saved?.password) {
			void goto('/grades', { replaceState: true });
			return;
		}
		if (saved) {
			district = saved.district;
			username = saved.username;
		}
	});

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (loggingIn) return;
		loggingIn = true;
		loginError = undefined;

		try {
			await login({ district, username, password });
			if (isDemo()) exitDemo(); // drop the demo's made-up grades

			// A different account must not see the previous account's cached grades.
			const previous = loadCredentials();
			if (previous && (previous.district !== district || previous.username !== username))
				clearGradebookCatalogFromLocalStorage();
			resetGradebookState();

			saveCredentials({ district, username, password });
			await goto('/grades');
		} catch (error) {
			loginError = error instanceof Error ? error.message : String(error);
		} finally {
			loggingIn = false;
		}
	}
</script>

<svelte:head>
	<title>Log In - {brand}</title>
</svelte:head>

{#if loggingIn}
	<LoadingBanner>Logging you in...</LoadingBanner>
{/if}

{#if loginError || sessionExpired}
	<div in:fly={{ y: -50, duration: 200 }} class="fixed top-0 left-0 z-30 flex w-full justify-center p-4">
		<Alert.Root variant="destructive" class="w-fit">
			<AlertCircleIcon />
			<Alert.Title>{loginError ? "Couldn't log in" : 'Session expired'}</Alert.Title>
			<Alert.Description>{loginError ?? 'Log in again to keep viewing your grades.'}</Alert.Description>
		</Alert.Root>
	</div>
{/if}

<div class="flex min-h-screen flex-col">
	<header class="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
		<span class="flex items-center gap-2">
			<Logo class="size-7" />
			<span class="text-lg font-semibold tracking-tight">{brand.toLowerCase()}</span>
		</span>
		<a href="/privacy" class="text-muted-foreground hover:text-foreground text-sm">Privacy</a>
	</header>

	<main
		class="mx-auto grid w-full max-w-5xl grow items-center gap-10 px-5 pt-6 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16"
	>
		<section>
			<h1 class="max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
				A clearer view of your StudentVUE grades.
			</h1>
			<p class="text-muted-foreground mt-4 max-w-lg">
				{brand} shows your grades for every class, how each assignment moved them, and what you'd need
				on the next test to hit your goal. It runs on its own server, with no ads or tracking.
			</p>
			<div class="mt-8 hidden max-w-lg sm:block">
				<GradesPreview />
			</div>
		</section>

		<section class="bg-card/40 rounded-xl border p-6">
			<h2 class="text-xl font-semibold tracking-tight">Log in</h2>
			<p class="text-muted-foreground mt-1 mb-6 text-sm">With your district's StudentVUE account.</p>

			<form onsubmit={submit}>
				<Field.Group class="gap-5">
					<Field.Field>
						<Field.Label for="district">District</Field.Label>
						<Input
							type="text"
							id="district"
							placeholder={data.defaultDistrict || 'xx-district-psv'}
							required={!data.defaultDistrict}
							autocomplete="on"
							autocorrect="off"
							bind:value={district}
						/>
						<Field.Description class="text-xs">
							The part before <code>.edupoint.com</code> in your portal's address, or paste the whole
							portal link.{#if data.defaultDistrict}
								Leave blank for {data.defaultDistrict}.{/if}
						</Field.Description>
					</Field.Field>

					<Field.Field>
						<Field.Label for="username">Username</Field.Label>
						<Input id="username" type="text" bind:value={username} autocomplete="username" required />
					</Field.Field>

					<Field.Field>
						<Field.Label for="password">Password</Field.Label>
						<Input
							type="password"
							id="password"
							bind:value={password}
							autocomplete="current-password"
							required
						/>
						<Field.Description class="text-xs">
							Sent to this app's own server to log in to your district portal, and saved in this
							browser so the app can reconnect when its session expires. Log out to remove it.
						</Field.Description>
					</Field.Field>

					<Field.Field orientation="horizontal" class="items-start">
						<Checkbox name="disclaimer" id="disclaimer" required class="mt-0.5" />
						<Field.Label
							for="disclaimer"
							class="text-muted-foreground text-xs leading-relaxed font-normal"
						>
							I understand that {brand} is an independent, unofficial tool and is not affiliated with or
							endorsed by Edupoint Educational Systems LLC. Use of my district's portal is subject to
							Edupoint Educational Systems LLC's terms of service, and I am responsible for ensuring my
							use complies with those terms.
						</Field.Label>
					</Field.Field>

					<Button type="submit" class="w-full" disabled={loggingIn}>
						<LogInIcon class="h-4 w-4" /> Log in
					</Button>
				</Field.Group>
			</form>

			<p class="text-muted-foreground mt-6 border-t pt-5 text-sm">
				No account?
				<button
					type="button"
					class="text-foreground underline decoration-[#F0724E] decoration-2 underline-offset-4 hover:decoration-[3px]"
					onclick={openDemo}
				>
					Try the demo</button
				>.
			</p>
		</section>
	</main>
</div>
