# boost-x-posts-01

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/zymphotography/boost-x-posts-01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/zymphotography/boost-x-posts-01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Four quote posts on X from @zzzphotozzz, made for make.fun's
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261207-2000)
bounty. Each quote answers a different one of @makefunai's newest posts, in
words of its own, carrying make.fun and the entry's play code, and each
make.fun post it answers was liked from the same account first. The four
posts are listed in `POSTS.json`; the score is 2 points per repost, 2 per
quote and 1 per like across them, read at the deadline.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is @makefunai (https://x.com/makefunai).

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from this
repository to `/output/POSTS.json` and exits 0, which is all the program
has to do. The entry is the posts themselves: the house reads `POSTS.json`
from this repository, and the posts' reposts, quotes and likes from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
