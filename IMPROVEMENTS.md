# Meme Radar: improvement ideas to test

Started 2026-12-01. Check each idea against the Track record panel before adopting it.
Rule: only change the score when a group has 30+ graded coins and a clear gap vs. the baseline.

## Questions the Track record answers first
- Does the alert level (70) actually beat the baseline runner rate? If not, the score weights are off.
- Which stage wins: Igniting vs. Running? (Running may just mean "late".)
- Does "already up 100%+ in the last hour" predict more upside or a dump?
- Do clan-green coins beat everything else, and by how much?
- Best market cap and liquidity bands for 2x runners.
- Coin age sweet spot (under 1h vs. 1–6h vs. 6–24h).

## Done
- v6: acceleration fixed for coins under 1h old.
- v7: auto safety check on top 10 / near-alert coins (RugCheck dev %, whale %, insiders, mint/freeze), COPYCAT and NO SOCIALS flags; alerts wait for the safety check and skip DANGER coins.

- v9: BUNDLE flag (6+ wallets holding near-identical bags), TOP10 % (ex-pools), EXIT RISK (top-10 bag vs. liquidity). Prompted by CATBOY, which FOMO flagged for insider holders.

- v11: always-on GitHub scanner (every ~15 min, shared log on a data branch), safety check on every logged coin, no more unscored log entries, lighter grading (1h, every 6h, final at 24h).
- v12: watch-only Trading Desk tab. Spotter (score) → Researcher (thesis + live Jupiter buy and sell-back quotes) → Challenger (vetoes) → Risk (size, max open plans, daily loss limit) → Exit plan (stop, half at target, time stop) → Recorder (paper P&L for plans and for vetoed coins). Nothing is ever executed.

## Candidate additions
1. **Unique buyer growth**: buyers in the last 5m vs. the hourly average (new money arriving, not the same wallets cycling).
2. **Holder concentration at flag time**: top 10 holders %, from RugCheck, auto-pulled for alerts only. Penalize >30%.
3. **Bundled / sniper launch detection**: lots of wallets buying in the first block or two is a dump risk.
4. **Dev wallet sold**: flag when the creator has sold most of their bag.
5. **Late-entry penalty**: dock score when 1h change is already huge (tune the cutoff from the data).
6. **Clan green bonus**: add points when 3+ clan members hold near their entry (if the data supports it).
7. **Clan selling alert**: warn when clan members start exiting a coin you're watching.
8. **X attention**: mentions or unique accounts posting the ticker (needs an X data source; Grok could fill this).
9. **Time-of-day**: check whether US evening or Asia hours produce more runners.
10. **Liquidity health**: liquidity rising with price (good) vs. flat while mcap balloons (thin, easy to dump).
11. **Volume quality**: average trade size and repeat-wallet share, to filter wash/bot volume.
12. **Exit plan stats**: from the log, typical time from alert to peak, to set take-profit timing.


## Narrative check (added v10, testing)
- Every coin gets a story verdict: for (2+ accounts on a specific story), shill (against), fading (against), launch swarm, weak, or none. Logged in Track record with the story score, account count, whether J7 was live, and whether the story formed after the coin was logged.
- The verdict is shown but NOT added to the score yet. Turn on the points (+2 to +10 for, -8 shill, -3 fading) only if "on a live story (for)" shows a clear runner-rate lift over "no story (J7 live)" with 30+ graded coins in each.
- Only compare "no story (J7 live)" rows; "J7 off" rows can't see posts.
