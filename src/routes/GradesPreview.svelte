<script lang="ts">
	// A static picture of the grades list for the login page, styled like the
	// real one (CourseButton). Made-up classes, not interactive.
	const courses = [
		{ name: 'AP Biology', teacher: 'Dana Whitfield', letter: 'B', pct: 88.88 },
		{ name: 'English 11', teacher: 'Marcus Oyelaran', letter: 'A', pct: 94.48 },
		{ name: 'Precalculus', teacher: 'Priya Natarajan', letter: 'B', pct: 80.93 },
		{ name: 'US History', teacher: 'Elena Varga', letter: 'A', pct: 91.25 }
	];
	const bar = (pct: number) => (pct >= 90 ? 'bg-green-500' : pct >= 80 ? 'bg-yellow-500' : 'bg-red-500');
</script>

<div class="bg-card/40 rounded-xl border p-3" aria-hidden="true">
	<div class="text-muted-foreground flex items-center justify-between px-1 pb-3 text-xs">
		<span>Grades · Semester 1</span>
		<span>Updated just now</span>
	</div>
	<ul class="flex flex-col gap-2">
		{#each courses as c, i (c.name)}
			<li
				class="flex items-center justify-between gap-4 rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-900"
			>
				<div class="min-w-0">
					<div class="truncate font-medium">{c.name}</div>
					<div class="text-muted-foreground truncate text-xs">Period {i + 1} · {c.teacher}</div>
				</div>
				<div class="flex shrink-0 items-center gap-3">
					<span class="font-medium tabular-nums">{c.letter} {c.pct.toFixed(2)}%</span>
					<span class="bg-primary/20 hidden h-2 w-24 overflow-hidden rounded-full sm:block">
						<span class="block h-full {bar(c.pct)}" style:width="{c.pct}%"></span>
					</span>
				</div>
			</li>
		{/each}
	</ul>
</div>
