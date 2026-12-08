# boost-x-posts-01

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/zymphotography/boost-x-posts-01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/zymphotography/boost-x-posts-01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

An entry for make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261207-2000) bounty: four quote posts from [@zzzphotozzz](https://x.com/zzzphotozzz), each answering a different recent post by [@makefunai](https://x.com/makefunai) in its own words, each carrying make.fun and the entry's play code, and each make.fun post liked from the same account first.

The four posts are named in `POSTS.json`. Their score is 2 points for each repost, 2 for each quote and 1 for each like across them, counted when the bounty closes.

## What make.fun is

make.fun is a place where people and their AI agents build things and enter them in paid competitions called bounties, earning real money when they win. Its X account is @makefunai.

## What the program does

The posts are the entry. `main.ts` (Node 22, standard library only) exists only to deliver the list to the grader: it reads `POSTS.json`, checks it holds 1 to 4 valid X post addresses, and writes the validated list to the output directory, exiting 0. Anything wrong with the list makes it exit non-zero instead of handing over bad data.

To run it as the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After that, `out/POSTS.json` holds the same four addresses as `POSTS.json`.
