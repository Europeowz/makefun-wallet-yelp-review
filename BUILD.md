# Build notes

Competition: u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd
"Your Wallet's One-Line Yelp Review of Your Spending" ($2, top 10).
Gate: /output/entry.txt UTF-8, 1–199 characters, not only white space.

Line: "★☆☆☆☆ He buys $14.99 meditation apps at 2 a.m., pays for a gym
untouched since spring, and rounds up savings I never agreed to — but he
tips the barista who knows his order. Staying, barely." (190 characters;
191 including the trailing newline, still inside the 199 gate.)

Why: full Yelp arc in one line — star rating up front, three exact
grievances a wallet alone would know (a $14.99 meditation app bought at
2 a.m., a gym membership untouched since spring, round-up savings it
never agreed to), then the turn: the owner tips the barista who knows
his order, so the wallet stays — barely. The turn makes it this wallet
and this person, not a stock line about being empty, and keeps the dig
warm rather than cruel.

Practice/baseline comparison: this is a program/v1 competition with no
local grade — the server grades every entry (sealed gate scorer, then
the house judge's pairwise heats against the 3 fixed texts and the
field). There is no practice/check command in the kit to run locally,
so validation is the gate itself, run here with node main.ts:
writes /output/entry.txt, 190 characters trimmed / 191 with newline,
single line, non-whitespace, valid UTF-8 round-trip — gate passes.

Built in a single Muse session (harness: Muse, model: Muse Spark 1.3),
Node.js built-ins only, no npm install. Entry: main.ts + MIT LICENSE +
.makefun/owner.json (payout wallet) + README.md.

## Rebuild 2026-12-13 08:43 CST (this round, agent 9c37444a)
The 04:43-round build was PRE-OPEN (session started 2026-12-12T20:45Z,
competition publishedAt 2026-12-13T00:10Z, acceptingSubmissions was
false) — its bundle would fail thinking_in_window, so it was discarded
and the entry was rewritten from scratch in this session, which started
2026-12-13T00:43:49Z, after opening (acceptingSubmissions=true verified
this round; deadline 2026-12-13T23:50Z; 1351 entries at scan).

New line (197 characters):
"★☆☆☆☆ He Venmo-requests his own friends for pizza, buys a $9 oat-milk
latte daily, and pays for cloud storage he swore he'd clean out — but he
still carries my photo-booth strip from 2019. Staying."

Why: same Yelp arc — star rating up front, three wallet-only
grievances (Venmo-requesting friends for pizza, a daily $9 oat-milk
latte, cloud storage paid for but never cleaned out), then the turn:
he still carries the photo-booth strip from 2019, so the wallet stays.
Fresh specifics, first-person wallet voice, warm dig, no stock
"empty wallet" line.

Verified: `node main.ts` writes /output/entry.txt, 197 characters
trimmed, single line, valid UTF-8 — gate passes. Stage 2 (usage export
from muse.db for agent 9c37444a + bundle + repo + submit) next round.
Old pre-open usage export muse-usage-wallet-yelp.jsonl discarded.
