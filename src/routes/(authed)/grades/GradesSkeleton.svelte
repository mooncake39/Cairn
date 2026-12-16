<script lang="ts">
	// Placeholder grades list for the first load, while nothing is cached yet, so
	// the page shows its shape instead of sitting blank. Matches CourseButton.
	import { Skeleton } from '#lib/components/ui/skeleton/index.ts';

	const nameWidths = ['w-40', 'w-32', 'w-36', 'w-28', 'w-32', 'w-24'];
	// Darker than the default skeleton so the shapes read on the light cards.
	const tone = 'bg-slate-200 dark:bg-slate-800';
</script>

<!-- Top padding keeps the note clear of the floating loading banner. -->
<div class="m-4 space-y-4 pt-20" aria-busy="true" aria-label="Loading grades">
	<p class="text-muted-foreground text-center text-sm">
		This may take a couple of seconds the first time.
	</p>
	<ol class="flex flex-col items-center gap-4">
		{#each nameWidths as nameWidth, i (i)}
			<li
				class="flex w-full max-w-3xl flex-col gap-3 rounded-xl border border-slate-300 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-900"
				style:opacity={1 - i * 0.12}
			>
				<div class="flex flex-col gap-2">
					<Skeleton class="h-6 {nameWidth} {tone}" />
					<div class="flex gap-1">
						<Skeleton class="h-5 w-16 {tone}" />
						<Skeleton class="h-5 w-12 {tone}" />
						<Skeleton class="h-5 w-24 {tone}" />
					</div>
				</div>
				<div class="flex items-center gap-2 self-end sm:self-auto">
					<Skeleton class="h-6 w-20 {tone}" />
					<Skeleton class="h-2 w-48 rounded-full lg:w-64 {tone}" />
				</div>
			</li>
		{/each}
	</ol>
</div>
