<script lang="ts">
	// Content adapted from GradeCompass's privacy page (MIT, see LICENSE-gradecompass.txt).
	import { brand } from '#lib/brand.ts';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
</script>

<svelte:head>
	<title>Privacy - {brand}</title>
</svelte:head>

<div class="flex min-h-screen flex-col">
	<SiteHeader>
		<a href="/" class="text-muted-foreground hover:text-foreground text-sm">Log in</a>
	</SiteHeader>

	<main class="mx-auto w-full max-w-5xl px-5 pt-6 pb-20 sm:px-8">
		<h1 class="max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
			How {brand} handles your data
		</h1>
		<p class="text-muted-foreground mt-4 max-w-2xl">
			{brand} is self-hosted: each copy runs on a server operated by whoever set it up, often the
			student or their family. There is no central {brand} service. This page describes what the app
			itself does; the person running your copy can see anything that passes through their server.
		</p>

		<div class="text-tertiary-foreground mt-12 max-w-3xl">
			<section class="grid gap-2 border-t py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
				<h2 class="text-foreground font-semibold">Logging in</h2>
				<div class="space-y-2">
					<p>
						Your district, username and password are sent to this app's server, which uses them to log in
						to your district's StudentVUE portal. Your district's portal doesn't let a web page read
						grades directly from your browser, so the server has to make these requests for you.
					</p>
					<p>
						The server never saves your password. It keeps only the portal's login session, in memory.
					</p>
				</div>
			</section>

			<section class="grid gap-2 border-t py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
				<h2 class="text-foreground font-semibold">On the server</h2>
				<div class="space-y-2">
					<ul class="list-disc space-y-1 pl-5">
						<li>
							Your grades are fetched from the portal when you open the app and about once a minute
							while it's open, and kept in the server's memory only while your session is active.
						</li>
						<li>
							Sessions end when you log out, after 30 minutes without use, or when the server restarts.
							Everything held for that session is then discarded.
						</li>
						<li>There is no database. Nothing about you is written to the server's disk.</li>
						<li>
							Server logs record only which step ran, its status and how long it took. They don't include
							usernames, passwords, names or grades.
						</li>
					</ul>
				</div>
			</section>

			<section class="grid gap-2 border-t py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
				<h2 class="text-foreground font-semibold">In your browser</h2>
				<div class="space-y-2">
					<ul class="list-disc space-y-1 pl-5">
						<li>
							Your district, username and password are saved in this browser's local storage, so the app
							can reconnect on its own when its server session expires. The password is stored as plain
							text, so anyone with access to this browser profile could read it.
						</li>
						<li>
							Your most recent grades are saved too, including your name and your teachers' names and
							email addresses, so they appear instantly when you reopen the app.
						</li>
						<li>
							<strong>Log Out removes all of this.</strong> Use it on any computer you share.
						</li>
						<li>
							The server sets one cookie, an anonymous session ID that can't be read by scripts. Your
							light or dark mode choice is also remembered.
						</li>
					</ul>
				</div>
			</section>

			<section class="grid gap-2 border-t py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
				<h2 class="text-foreground font-semibold">No tracking</h2>
				<div class="space-y-2">
					<p>
						{brand} has no analytics, ads or tracking, and the page loads nothing from other websites (its
						font is bundled with the app). The only outside service it contacts is your district's portal.
					</p>
				</div>
			</section>

			<section class="grid gap-2 border-t py-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
				<h2 class="text-foreground font-semibold">Demo mode</h2>
				<div class="space-y-2">
					<p>The demo shows made-up grades. It doesn't use a login or contact any district portal.</p>
				</div>
			</section>

			<p class="text-muted-foreground border-t pt-6 text-xs">
				{brand} is an independent, unofficial tool. It is not affiliated with or endorsed by Edupoint
				Educational Systems LLC or your school district. Use of your district's portal is subject to its
				terms of service. Questions about your copy of {brand}? Ask whoever runs it.
			</p>
		</div>
	</main>
</div>
