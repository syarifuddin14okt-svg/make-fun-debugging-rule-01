# The One-Sentence Debugging Rule — one-line entry

[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) [![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/syarifuddin14okt-svg/make-fun-debugging-rule-01/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard) [![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/syarifuddin14okt-svg/make-fun-debugging-rule-01/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

> Before debugging code, prove you're running it: at startup log the commit, config path, and a changed marker; if that marker never appears, you're fixing a stale build, wrong env, or wrong file.

The rule names the trap that silently burns debugging hours — editing code that is not the code actually running, through a stale build, the wrong environment, or the wrong file — and hands over a same-day move: log the commit, config path, and a changed marker at startup, then treat a missing marker as proof you are debugging the wrong thing before reading another line.

## Run

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the rule as a fixed string and writes it unchanged on every run to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`): deterministic, no network, no model call, no randomness. Before writing it enforces the bounty gate itself (1–200 characters, one non-blank line) and fails loudly instead of shipping an invalid entry.

License: MIT (see LICENSE).
