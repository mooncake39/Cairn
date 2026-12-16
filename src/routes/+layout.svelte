<script lang="ts">
	// Adapted from GradeCompass (MIT, see LICENSE-gradecompass.txt).
	import { Toaster } from '#lib/components/ui/sonner/index.ts';
	import { ModeWatcher } from 'mode-watcher';
	import '../app.css';

	let { children } = $props();
</script>

<!-- Light by default; the choice made with the mode toggle is remembered. -->
<ModeWatcher defaultMode="light" modeStorageKey="cairn-mode" />

<Toaster />

{@render children()}
