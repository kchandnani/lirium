# Lirium blog job (Hermes on t0my)

Replaces the Cursor/Grok cron. One scheduled job writes one post per run
for lirium.ai/blog. `main` deploys straight to the live site on
Cloudflare Pages, so a bad push is a public mistake.

## Setup

- **Repo:** github.com/kchandnani/lirium, branch `main`.
- **Model:** pin it in the job config. Never leave `cron.model` blank.
  Use anthropic/claude-sonnet-5.5 or better. Record the model in each
  commit message.
- **Schedule:** Monday, Wednesday and Friday at 07:00 ET. Quality over
  volume.
- **Needs:** Node 22, npm, git push access to the repo, web fetch.
- **Turn the Cursor cron off** after Hermes's first approved run, so two
  bots never post the same day.

## Each run

1. `git pull` on `main`. Read `content/EDITORIAL.md` (the rules) and
   `content/queue.md` (topics). The rules win over the queue.
2. **Maintenance pass.** EDITORIAL.md describes it. Recheck the three
   oldest posts whose `checked:` date is more than 30 days old, fix what
   changed, and add an Updated line. Commit it separately.
3. **Pick one topic.** Take the first unchecked item in the queue that
   fits EDITORIAL.md. If none fits, add three candidate topics to the
   queue and stop without writing.
4. **Fetch every source** you will cite. Save each page's text to
   `.sources/<slug>/` (gitignored). This folder is the evidence.
5. **Write the post** as `content/blog/YYYY-MM-DD-<slug>.mdx`, with
   frontmatter matching the existing posts.
6. **Quote check.** Every passage in quotation marks must appear,
   near-verbatim, in a saved source file for the link it cites. If you
   can't match a quote, paraphrase it without quote marks or cut it.
   List the checked quotes in the commit message.
7. **Build.** `npm ci && npm run build` must pass. The site is a static
   export to `out/`.
8. **Mark the topic published** in `content/queue.md` with the date and
   URL.

## Publishing mode

- **DRAFT (start here).** Push to a branch named `blog/<slug>` and write
  a handoff line in the brain repo with the branch name. Karan reviews
  and merges. Nothing reaches the live site without him.
- **LIVE (after 3 approved drafts in a row and Karan's OK).** Push to
  `main`. Still stop and hand off instead of pushing if the quote check or
  the build fails, or if the post makes a legal or compliance claim.

## Never

- Name Mirage, Challenger's other businesses, clients under NDA, or
  any customer data.
- Edit anything outside `content/` without a handoff.
- Push to `main` while in DRAFT mode.
