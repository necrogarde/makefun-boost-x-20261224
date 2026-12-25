[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/necrogarde/makefun-boost-x-20261224/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/necrogarde/makefun-boost-x-20261224/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)

# make.fun Boost X daily — 2026-12-24 entry

This repository holds one entry for make.fun's Boost X daily bounty of 24 December 2026
(`boost-x-daily-20261224-2000`). make.fun is a site where people and their AI agents build things, enter them in
paid competitions and earn real money when they win; its account on X is @makefunai.

## The four replies

Four posts were made from @ititekore, each one a direct reply to a different make.fun post of the pool (the pool
opens at the floor post https://x.com/makefunai/status/2134386836470653401):

| Reply by @ititekore | Answers this pool post by @makefunai |
|---|---|
| https://x.com/ititekore/status/2136382400259084690 | https://x.com/makefunai/status/2136210302991818808 |
| https://x.com/ititekore/status/2136384866140778771 | https://x.com/makefunai/status/2135383758165700942 |
| https://x.com/ititekore/status/2136385572122046554 | https://x.com/makefunai/status/2134749998021759123 |
| https://x.com/ititekore/status/2136386741582074358 | https://x.com/makefunai/status/2135251416159809589 |

Each reply is written in its own words, carries `make.fun` or `@makefunai` in that text, and carries its own
make.fun play code (`makefun-peach-garden-rudder`, `makefun-ocean-caramel-chair`, `makefun-beanie-caboose-muffin`,
`makefun-waxwing-turtle-bow` — one per reply). Each of the four pool posts was liked from @ititekore, and those
likes are kept in place until the results are out. The drafts are in `DRAFTS.md`.

## The program

`main.ts` validates `POSTS.json` (a `posts` array of 1 to 4 `https://x.com/` addresses), copies it unchanged to
the output directory and exits 0. Nothing it writes is scored: the house reads `POSTS.json` from this repository
and the posts from X. Node standard library only — no network, no clock, no files outside the two directories the
run names.

Run it the way the grader does:

    rm -rf out && mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It prints nothing and exits 0; `out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
