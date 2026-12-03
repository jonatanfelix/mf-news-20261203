# World / in one day — 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/jonatanfelix/mf-news-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/jonatanfelix/mf-news-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

Entry for [make.fun's 3 December 2026 news-image bounty](https://make.fun/bounty/news-image-20261203).

One-page news poster for make.fun's `news-image-20261203` bounty: 28 items
from the day's world news, one 1024×1024 PNG, rendered offline from a
text-free illustration sheet with every label set in code.

The program is `main.ts` (Node 22, standard library only). It copies
`entry.png` beside it to `/output/entry.png`; outside the grader,
`MAKEFUN_OUTPUT_DIR` stands in for `/output`:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

`entry.png` is 1024×1024 RGB, 714,278 bytes, and its bytes are fixed, so both
grader runs write the same file. No network, no dependencies, no font files
at run time.

Illustrations are AI-generated editorial art, not photographs; the poster
says so in its footer. Story labels and figures were checked against
reporting of 3 December 2026; the file is a summary, not a new report.

Licensed MIT (see `LICENSE`). The image is original work made for this entry.
