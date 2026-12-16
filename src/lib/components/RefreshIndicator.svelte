<script lang="ts">
	// From GradeCompass (MIT, see LICENSE-gradecompass.txt); now ticks every second
	// and refreshes from an icon button that spins while the refresh runs.
	import { getRelativeTime } from '#lib/format.ts';
	import ClockIcon from '@lucide/svelte/icons/clock';
	import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { onMount } from 'svelte';

	interface Props {
		lastRefresh: number;
		canRefresh: boolean;
		refreshing?: boolean;
		refresh: () => unknown;
	}
	let { lastRefresh, canRefresh, refreshing = false, refresh }: Props = $props();

	// Re-render the relative time every second, not only when lastRefresh changes;
	// otherwise it stays at "now" and auto-refreshes are invisible.
	let now = $state(Date.now());
	onMount(() => {
		const timer = setInterval(() => (now = Date.now()), 1000);
		return () => clearInterval(timer);
	});
	const label = $derived.by(() => {
		void now;
		return getRelativeTime(new Date(lastRefresh));
	});
</script>

<Badge variant="secondary" class="text-tertiary-foreground mx-auto my-2 gap-1.5 py-0.5 pr-0.5 pl-3 text-sm">
	<ClockIcon class="h-4 w-4" />
	{refreshing ? 'Refreshing…' : `Last updated ${label}`}
	<button
		type="button"
		onclick={refresh}
		disabled={!canRefresh || refreshing}
		aria-label="Refresh grades"
		title="Refresh grades"
		class="hover:bg-background/70 flex size-7 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:hover:bg-transparent"
	>
		<RefreshCwIcon class="h-4 w-4 {refreshing ? 'animate-spin' : ''}" />
	</button>
</Badge>
