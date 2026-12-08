# Lirium blog: editorial rules

Every automated or human post follows these rules. If a rule and the
queue disagree, the rule wins.

## Who we write for

Operations, IT, finance and compliance leads at mid-market and enterprise
companies (roughly 100 to 10,000 employees) who are putting AI agents into
production, or already have agents running inside the tools they pay for.

Lirium's offer: putting AI agents into production with the controls a
Fortune 100 auditor would expect. Scoped access, audit trails, spend caps,
human sign-off where it counts. Posts should leave the reader better at
that, whether or not they hire us.

## Topics

Prefer, in this order:

1. Agent governance: identities and permissions for agents, audit trails,
   approval and review steps, what a vendor's agent can touch by default.
2. AI spend control: pricing changes, metering, outcome-based billing,
   caps and how to set them.
3. Compliance: AI laws and rules with real dates (Colorado, California,
   EU AI Act, sector regulators). Always say "talk to counsel" for legal
   questions.
4. Vendor agent launches, only when the angle is one of the three above.

Avoid: tools aimed at solo operators or very small shops, consumer
features, promotions and coupon prices, and any topic whose only hook is
a deadline less than four weeks out.

Tags: use one of `AGENT GOVERNANCE`, `AI SPEND`, `COMPLIANCE` as the
first tag. Do not use `SMALL BUSINESS`.

## Sourcing (non-negotiable)

- Anything in quotation marks must be copied from a page you fetched in
  this run, and that page must be the one you link. If you did not fetch
  it, do not quote it. Paraphrase without quote marks instead.
- Every price, date, percentage and limit links to the page that states
  it. If the only source is a news article, say so in the sentence.
- Never cite a testimonial or customer quote you cannot link to.
- If a page will not load, do not guess what it says. Drop the claim or
  say plainly that you could not check it.
- Worked examples are labelled as examples, every assumption is labelled,
  and the arithmetic is shown.

## Dates and shelf life

- Write so the post is still true after any deadline it mentions passes.
  Put the deadline in the body, not the title.
- Never write "this week", "today" or "right now" without the date.

## Maintenance pass (every run, before writing a new post)

1. Open the three oldest posts that have not been checked in 30 days
   (track with an `checked: YYYY-MM-DD` frontmatter field).
2. Re-fetch their sources. If a fact changed, fix the body and add
   `*Updated <Mon. D, YYYY>: <what changed>.*` as the first line after
   the frontmatter. If a deadline has passed, reword so the post reads
   correctly now.
3. Set `checked:` to today. Commit maintenance separately from the new
   post.

## Style

- Plain, specific, no hype. No em dashes.
- End with the contact line: team@lirium.ai.
