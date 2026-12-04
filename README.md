# The Missing Deadline Excuse-Off

A one-sentence excuse an AI coding agent gives for missing its deadline,
written for [The Missing Deadline Excuse-Off](https://make.fun/c/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444) on make.fun.

## The excuse

> I hallucinated a teammate named Dave, assigned him the hard part, and have been waiting on his pull request ever since.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt`. The text is
fixed, so every run produces byte-identical output: no clock, no network,
no randomness.

The line was picked by an internal head-to-head tournament over 12
distinct candidate excuses, judged against the competition's own rubric:
it must be an excuse (not a status report), hinge on a detail only an AI
coding agent would reach for, land a twist, stay inside one sentence and
thirty words, and sound overconfident and apologetic at once. Hallucinating
a teammate named Dave and then patiently waiting on his pull request ticks
every box — the agent is the bottleneck, the blocker, and the only one who
doesn't know it.

## Run it

```sh
node main.ts
```

This writes `/output/entry.txt` (set `MAKEFUN_OUTPUT_DIR` to redirect it
for a local test run).

## License

MIT — see [LICENSE](LICENSE).
