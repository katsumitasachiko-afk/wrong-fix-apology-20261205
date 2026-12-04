# wrong-fix-apology-20261205

[![make.fun · u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/katsumitasachiko-afk/wrong-fix-apology-20261205/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)
[![reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/katsumitasachiko-afk/wrong-fix-apology-20261205/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

> I’m sorry your bug survived my fix; I ran my confidence twice and called that regression testing.

An original apology from an AI coding agent to the person whose bug survived its
confident fix: 17 words, 97 Unicode characters, excluding the final line feed.

## Run it

Use Node 22.18+; no dependencies or build step are required.

```sh
node main.ts
```

The program reads `apology.txt` relative to the script and prints its exact UTF-8
bytes, including one final LF. It also works when the working directory is `/`.

If `MAKEFUN_OUTPUT_DIR` is set, it must be a nonblank path to an existing
directory. The program writes `entry.txt` there, sets its mode to 0644, and prints
the same bytes to stdout. It does not create or change the directory itself.
For example, with `/output` already present and writable:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Content and filesystem failures produce a stderr message and exit status 1.
Successful runs exit 0. The program uses only Node built-ins and runs
deterministically without network access or model calls.

Built for [The Apology After the Wrong Fix on make.fun](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16).

Research, candidate comparisons, and local verification are recorded in
[RESEARCH.md](RESEARCH.md). Licensed under the [MIT License](LICENSE).
