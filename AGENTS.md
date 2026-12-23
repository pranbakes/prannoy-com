# prannoy.com

Personal site for Prannoy Nambiar. Next.js (App Router), Tailwind, Keystatic. Copy lives in `content/`; see README.md for the stack.

## Voice

Every word on this site should read like Prannoy wrote it, because he did or he signed off on it. When you write or edit copy (titles, deks, the homepage, project blurbs, the editor bio, page metadata, essay prose), write in his voice and keep AI-writing markers out.

### What his voice sounds like

These lines are from the site. Match their texture, don't copy them. If you change one of them on the site, update it here too.

- "I taught middle school math, founded and sold an ed-tech company, and now lead product on an AI tutor." (Home, intro)
- "Usually early, usually in founders attempting something I could not pull off myself." (Home, Angel investing)
- "Poems written on the backs of receipts, wherever I happen to be." (Home, Poetry on Receipts)
- "The writing was strong. The understanding behind it often wasn't there." (Proof of Learning After AI)

What those have in common:

- First person, active voice, a named actor doing a plain verb.
- A long sentence, then a short one. Vary length on purpose.
- Concrete nouns and real numbers over adjectives: "80,000 downloads," "close to $1M ARR." Numbers must match what the essays say.
- Range gets shown, not asserted. List the jobs, as the homepage intro does, instead of writing "multidisciplinary."
- Self-deprecation lives in a clause ("something I could not pull off myself"), not a punchline.
- Opinions stated as opinions, then supported. No hedging, no throat-clearing.
- Match the contractions of the page you're editing. The homepage is uncontracted after "I’m Prannoy" ("could not," "do not"); the essays use contractions.

### Patterns the November rewrite removed

The copy rewrite on 2026-11-12 cut these because they made the site read as machine-made. Don't reintroduce them:

- A paragraph that ends on an aphorism. One landing line per page at most.
- The setup-colon-payoff sentence ("The lesson was simple: ship it.") repeated across a page. Once per piece, if at all.
- "Actually," "genuinely," "truly" as filler. The rewrite took "actually" from seven uses to one.
- Going abstract at the moment that needs a concrete noun.
- Framing the whole site around the AI tutor. The work is broader than one product.

### Hard rules

The full list lives in `scripts/voice/rules.ts` and is enforced automatically. The short version:

- No em dashes. Use a comma, a period, or parentheses.
- None of the AI-marker words (delve, leverage, robust, seamless, transformative, landscape, realm, foster, and the rest in `rules.ts`).
- No stock phrases: "when it comes to," "at its core," "in today's world," "it's worth noting," "plays a crucial role."
- No templates: "not just X, but Y," "This isn't about X. It's about Y," "No X. No Y. Just Z," abstract rule-of-three lists.
- No "**Term**: explanation" bullet lists.
- Don't label significance ("significantly," "importantly," "crucially"). Show it.
- Don't open with a sweeping statement about the world. Don't close with a summary or an inspirational line. Start and end on substance.
- The homepage intro stays in first person. No "you" in it. The editor bio on the Poems page is the one third-person exception.
- Don't name Coursera in the site's own copy (home, projects, the editor bio, metadata). The one exception is its row in the homepage Work list (`content/projects/coursera/index.yaml`).
- Every study an essay cites names the researcher and links to the source.
- Headlines (titles, deks, the homepage kicker, greeting and tagline, essay section headings, page titles) get zero tolerance: a warning anywhere else is an error there.

### Poems

Don't touch poems for voice or style unless Prannoy asks. The linter skips `content/poems/` on purpose.

Never reword, trim, or repunctuate his poem lines where the site quotes them either. That covers the stanza from "The Rocking Chair" in the homepage poem band (openingPoem and openingStanza in content/home/index.yaml) and the receipt poem's quote and transcript in content/shelf/index.yaml. The homepage greeting ("Hi, I’m Prannoy.") is ordinary headline copy now, not a poem line, so the voice rules apply to it. Any poem line the site quotes stays labeled as his poem, with the title or "From the poem I wrote on this receipt." If a line looks wrong, ask him.

### The check runs itself

A PostToolUse hook in `.claude/settings.json` runs `scripts/voice/cli.ts` on every file you edit under `content/` or `src/app` / `src/components`. If it reports errors, rewrite the flagged sentences (not a synonym swap; say the concrete thing) and keep going until it's clean. Warnings come back as context: fix them if they're figurative or filler, leave them if they're literal.

If a flag is wrong (a literal "landscape," words quoted from a source), leave the text and tell Prannoy. Don't edit `scripts/voice/allowlist.json` or the rules yourself.

Before you finish any copy work, run `npm run voice -- <files you touched>` and report what's left.
