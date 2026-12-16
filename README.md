# Cairn

A self-hosted grade viewer and calculator for StudentVUE. Log in with your district account to see your grades for every class, how each assignment moved them, and what you'd need on the next test.

Website: https://cairngrades.org

Source: https://github.com/mooncake39/Cairn

## Features

- **Grades list** for each grading period: letter grade, percentage, period, room and teacher per class.
- **Class pages** with a grade-history chart, assignment cards showing how each one moved your grade, category weights and a category breakdown.
- **Hypothetical mode**: edit scores or add made-up assignments and see your grade change, plus a target-grade calculator ("what do I need on the next test?").
- **Auto-refresh** every 5 minutes while the tab is open, a "Last updated" indicator and a refresh button.
- **0–4 rubric classes** shown as a letter and value (e.g. "A 3.8") instead of a percentage.
- **Stays logged in** until you log out: the login is saved in your browser, and the app reconnects by itself when its server session ends.
- **Light and dark mode**, light by default.
- **Demo mode** with made-up grades, no account needed.

## Privacy

Cairn has no database, analytics or tracking, and loads nothing from other websites. The server uses your login to fetch grades from your district's portal and keeps them in memory only while your session is active. Your browser saves your login (including the password, in plain text) and your latest grades so the app can reopen instantly and reconnect; **Log out** removes them. The full explanation is on the app's `/privacy` page.

## Quick start

```bash
npm install
npm run dev
```

## Credits and license

Cairn is MIT-licensed (see `LICENSE`).

It builds on [GradeCompass](https://github.com/PurelyAnecdotal/gradecompass) by The GradeCompass Authors (MIT). Its grade calculation engine, grades pages, theme and several components are reused or adapted here. It also includes UI components from [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) (MIT). See `THIRD_PARTY_NOTICES.md` for details, and `LICENSE-gradecompass.txt` and `LICENSE-shadcn-svelte.txt` for their licenses.

Cairn is an independent, unofficial tool. It is not affiliated with or endorsed by GradeCompass or Edupoint Educational Systems LLC. StudentVUE and Synergy are trademarks of Edupoint.
