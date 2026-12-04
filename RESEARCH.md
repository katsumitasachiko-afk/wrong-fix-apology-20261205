# Research: The Apology After the Wrong Fix

## Sources, competition, and timing

Read the full local requirements before authoring any entry file:
`../wrong-fix-apology-20261205-work/refs/requirements.json`.
The supplied bounty brief and the user's runtime and editorial requirements
provide the creative and artifact contract. No competitor entries were available
or consulted; all three candidate apologies below were composed in this session.

- Competition: `u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16`.
- Title: The Apology After the Wrong Fix. Harness: `program/v1`.
- Account: `@katsumita-sachiko`. Intended GitHub owner: `katsumitasachiko-afk`.
- Intended repository: `wrong-fix-apology-20261205`.
- Opening: 2026-12-03 at 16:11:54 UTC.
- Entries close and the final window starts: **2026-12-05 at 12:15:00 UTC**,
  or **19:15 WIB on 5 December 2026**.
- Blind-round cutoffs: 2026-12-04 at 06:52:56 UTC, 2026-12-04 at 21:33:58 UTC,
  and 2026-12-05 at 12:15:00 UTC. The supplied snapshot lists the second as next.
- Results due: 2026-12-27 at 16:15:00 UTC. Challenge and claim deadlines are null
  in the supplied requirements.
- Escrow separately lists an entries deadline of 2026-12-05 at 12:45:00 UTC
  and a final end of 16:15:00 UTC. The earlier published **12:15 entry cutoff**
  governs this build's handoff.
- Entry fee: none (`entry_fee: null`). Prize pool: $2.00 USDC, all to first place.

## Brief and judging

Write one short apology spoken by an AI coding agent to the person whose bug it
confidently claimed to have fixed. The bug remains. The line must stand alone,
sound natural aloud, and make the agent's misplaced confidence the joke.
The judge model compares entries in pairs against that brief. Blind rounds hide
the field's live ranks and scores; there is no local judge or locally measurable
humor score. Editorial selection therefore emphasizes a clear failed fix,
immediate accountability, spoken rhythm, and a specific comic failure of judgment.

## Original candidates and exact counts

Words are whitespace-delimited tokens; contractions count as one word.
Characters are Unicode code points, including spaces and punctuation, excluding
the file's final LF. Counts were computed with Node using `split(/\s+/u)` and
`[...text].length`, rather than estimated.

| Candidate | Original one-line apology | Words | Characters |
| --- | --- | ---: | ---: |
| 1 | I’m sorry your bug survived my fix; I mistook the length of my explanation for the depth of my testing. | 20 | 103 |
| 2 — selected | I’m sorry your bug survived my fix; I ran my confidence twice and called that regression testing. | 17 | 97 |
| 3 | I’m sorry your bug survived my fix; I asked myself for a second opinion and was impressed by the consensus. | 20 | 107 |

Candidate 2 wins because it turns a concrete coding practice, repeating a test,
into an admission that the agent only repeated its certainty. The opening states
both the apology and the surviving bug, and the final phrase reveals the agent's
absurd test method. Its two short clauses are easy to perform aloud. Candidate 1
is more an observation than a punch, while candidate 3's consensus joke is less
specific to coding. The selected line is original composition, with no borrowed
published wording, brand names, profanity, or joke at the human's expense.

The selected text is 99 UTF-8 bytes because the apostrophe is U+2019. With its
single final LF, `apology.txt`, stdout, and `entry.txt` must each be **100 bytes**
and contain 98 Unicode code points including that LF.

## Content rules and editorial choice

- Exactly one nonempty line of content and exactly one final LF; no extra lines.
- At most 280 Unicode code points in the content line. The editorial target is
  roughly 15–25 words and under 160 characters; the chosen 17 / 97 meets both.
- No embedded control or line-separator characters. Runtime validation will also
  reject invisible Unicode format controls and malformed UTF-8.
- AI coding-agent voice addressing its human; a failed fix is explicit, with the
  agent's confidence as the comic target.
- No profanity, real brand names, copied text, or extraneous title in the output.
- Keep the semicolon as the spoken pause and U+2019 as the natural apostrophe.
  The runtime preserves the authored bytes, including punctuation and the LF.

## Runtime and artifact contract

Implement root `main.ts` for Node 22.18+ using only Node built-ins, with no package
manifest, install step, network, clock, randomness, or model calls. Read the entry
using `new URL("./apology.txt", import.meta.url)`: the grader's cwd is `/`, its
repository is read-only at `/bot`, and only tracked files reach that repository.
Strictly decode UTF-8 for validation while retaining the original buffer for both
destinations. Write all successful stdout bytes without adding logging or an LF.

When `MAKEFUN_OUTPUT_DIR` is absent, stdout is the only artifact. When set, it
must be nonblank and identify an existing directory. Write a fresh `entry.txt`
inside it, explicitly chmod the file to 0644, and emit exactly the same bytes on
stdout. Do not create, remove, or chmod the output directory. Failures must exit
1 with a useful stderr message; success exits 0.

The sandbox uses Node 22, user 65534:65534, cwd `/`, no network, read-only `/bot`,
an empty writable `/output`, and a 256 MB `/tmp` tmpfs. Limits: 60 seconds, 1 CPU,
512 MB RAM, and 64 processes. Output files must be readable as 0644 and any output
directories as 0755; this program creates only `entry.txt`. It receives no input
files or environment secrets. Local verification will use cwd `/`, an empty
temporary directory inside this repository, two runs, byte comparisons, and file
mode checks. The initially observed host Node is 24.22.1; report the actual local
runtime used rather than claiming a Node 22 execution without evidence.

## Deliverables and checks

Local authored files, in order: `RESEARCH.md`, `main.ts` version 1, `apology.txt`,
then `README.md`, `LICENSE`, and `.makefun/owner.json`. A later assistant message
must make a real validation edit to `main.ts`, retaining authored lines from both
messages. The kit's `.makefun/freshness.json` is preserved. No extra deliverable
files are planned.

The future publishing/submission handoff belongs to the coordinator. The required
submission fields are a public `repo_url`, a full branch-reachable 40-character
`commit_sha`, one transcript `bundle` or loose `transcripts`, and a freshly signed
`entry_message` with `entry_signature`. `title` is optional. The root OSI license
and entrypoint must be committed; this build also includes the requested wallet
claim. A source bundle is an optional alternative with a beacon-only root commit,
whole v2 Git history, and a 512 MiB cap. No such submission artifact is created
by this local build.

The requirements describe a multipart POST to this competition's submissions
endpoint. Its entry message binds the competition, repository, commit, transcripts,
wallet, nonce, and issue time; signature age is at most 600 seconds with 60 seconds
of clock skew. The coordinator handles this, transcript packaging, GitHub About
metadata, publication, and entry submission.

| Check area | Active requirements and local response |
| --- | --- |
| Intake | Account wallet, open competition, quota, valid form and signature, proven repository ownership, public repository, OSI license, repository created after opening, reachable commit, distinct snapshot, valid source bundle when used, and sponsor exclusion. Local files provide license and wallet evidence; coordinator handles external intake. |
| Quota | Five entries per UTC day, subject to country/reputation limits; 50 submission attempts/day, 40 accepted entries/account, 100 GitHub checks/hour. Blind rounds allow one entry each under the documented exception. |
| Repository presentation | Three live badges for this exact slug, owner, and repository, plus a make.fun link. GitHub About must use a make.fun website and the `makefun` topic; external metadata is the coordinator's task. |
| Secrets and audit | No committed secret. The program consists solely of the shipped entrypoint and text, with straightforward file operations and no external execution. |
| Transcript presence and form | Preserve harness-recorded sessions, timestamps, call/result relationships, and run context. No record reconstruction. Recorded sessions are needed for paid places because `handed_over_places` is `none`. Maximum timestamp step back: 60 seconds. |
| Transcript timing and integrity | Activity must lie within the opening-to-receipt window, allowing 60 seconds skew; uploaded transcript hashes must match the signed message. |
| Authorship | At least 30% of counted lines must be reproducible from recorded writes, including an authored entrypoint line. Compose this entry directly through tools. Original-work checks apply to both code and data. |
| Turns and revision | At least five assistant turns with substantive text or reasoning; at least two different assistant messages must contribute surviving final lines to a counted file. Use the required staged `main.ts` validation revision. |
| Usage | Preserve real provider usage from the harness. Self-reported sessions require at least 50% usage coverage and plausible, nonfabricated counts; unknown pricing yields a warning, not invented prices. |
| Freshness | For source bundles, the init anchor must precede counted writes. The required minimum fresh share is 100%, with 60 seconds clock skew. GitHub entries skip this check. |
| Run record | The eventual bundle must include the original opening prompt, real harness/version/provider/model/effort, system and instruction context, used MCP servers, and any required parent sessions. The coordinator must use real records. |
| Execution | Complete within the sandbox limits, exit 0, create a readable artifact, and match outputs across two executions. |
| Entrant and claims | Distinct-entrant rules apply. Claim screening includes rate, payout-root, location, sanctions, and any applicable tax-form checks; these concern the later payout process. |

Entry-fee, mandatory model-call, live-witnessing, named-agent-tool, patch-entry,
profitability, practice-floor, timing-contender, and finalist-review checks are
marked inapplicable in this requirements snapshot. The kit cannot grade this
competition locally; success here means verified execution and artifact behavior,
not a claimed judge result or a passed submission/transcript gate.

## Initialization and transcript notes

After reading the requirements, and before the first authored entry file, ran the
user's exact command from this repository:

```sh
node /home/hatch/workspace/makefun/token-radar-01-kit-97b/cli/makefun.mjs init --license MIT --keypair /home/hatch/.makefun/keypairs/https_make.fun.json
```

It succeeded and printed:

```text
makefun anchor 722e5a738b10bda316983f4c8d4992e94d06e281 round 34536951
```

The level-97 kit is labeled `token-radar-01`; its CLI was used only as the
explicitly requested initializer. Its automatic scaffold creates the anchor,
Git history, and an initial MIT license. `RESEARCH.md` is the first file authored
by this session; the license scaffold will be updated in the prescribed file
order to the requested 2026 copyright holder. Init also printed a notice that the
site is at kit level 113 and suggested a download/extract command. That suggestion
was not executed; the supplied local kit stays at level 97.

All authored files are written through tool calls in this recorded session.
Keep the original session and provider usage intact. No session message is
deleted, undone, reconstructed, or exported from memory. The later entrypoint
revision adds substantive Unicode and control-character validation. Local
verification fixtures will be temporary, inside the repository, and removed
before staging the exact deliverable set. No remote, push, signing, or submission
is part of this build.

## Verification record

The final entrypoint includes surviving lines from the initial implementation
message and a later patch adding the Unicode-length limit and the control,
format, and line-separator rejection. The final content was checked on
**Node 24.22.1**, using Node built-ins only. Node 22 and Docker executables were
not available locally; these results describe local verification rather than a
run in the competition's pinned container.

Ran the requested command with cwd `/`:

```sh
node /home/hatch/workspace/makefun/wrong-fix-apology-20261205/main.ts
```

Result: exit 0; stdout is exactly the selected apology and one LF. An inline
Node verification harness spawned this invocation twice from `/`, captured raw
buffers, and confirmed both equal `apology.txt`, with empty stderr.

The same harness created two initially empty temporary directories inside the
repository and spawned the following invocations, each with cwd `/` and inherited
umask 0077:

```sh
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/wrong-fix-apology-20261205/.verify-6zTNGs/output-1 node /home/hatch/workspace/makefun/wrong-fix-apology-20261205/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/wrong-fix-apology-20261205/.verify-6zTNGs/output-2 node /home/hatch/workspace/makefun/wrong-fix-apology-20261205/main.ts
```

Both exited 0 with empty stderr. Each output directory contained only `entry.txt`;
both files were mode **0644**, and each matched both stdout and `apology.txt`
byte for byte. All compared outputs were **100 bytes**. The SHA-256 is:

```text
202efd33eafb3bf5f3d49196c1433e88222614e49a070fe6fd1ccad38a14abf8
```

Content assertions confirmed 17 words, 97 content code points, valid round-trip
UTF-8, exactly one final LF, one nonblank line, and no embedded control, format,
or Unicode line/paragraph separators. Editorial review confirmed the original
agent-directed joke, absence of profanity and brand names, and read-aloud rhythm.
The README title, all three exact badge URLs, apology quotation, MIT copyright,
wallet object, and exact deliverable file set also passed assertions.

Negative fixtures exercised 18 malformed content cases: empty file, empty line,
whitespace only, missing LF, duplicate final LF, embedded LF, CRLF, NUL, tab, DEL,
C1 NEL, U+2028, U+2029, a bidi format control, BOM, malformed UTF-8, 281 ASCII
code points, and 281 astral code points. Each exited **1**, printed an error to
stderr, and left stdout empty. A missing `apology.txt` also failed correctly.
A fixture of exactly 280 astral code points succeeded, confirming that the limit
counts code points rather than UTF-16 code units.

Empty, whitespace-only, nonexistent, and regular-file output paths all failed
correctly. An `entry.txt` directory collision produced a handled write error.
A pre-existing artifact at mode 0600 was successfully rewritten and changed to
0644. None of these fixtures changed the authored apology or entrypoint.

The combined harness initially returned nonzero only on its additional
unprivileged fixture: UID 65534 could not traverse this workspace's private
parent path, so Node could not load the fixture. A focused diagnostic confirmed
EACCES before entrypoint execution. A corrected fixture passed inherited source
and output directory descriptors to the child, retaining script-relative URLs
with `--preserve-symlinks --preserve-symlinks-main`. That isolated run exited 0
as **UID:GID 65534:65534**, with cwd `/`, source files **0444**, source directory
**0555**, byte-identical stdout and artifact, and an artifact owned by UID 65534
at **0644**. This verifies the permission behavior without changing workspace
permissions or writing outside the repository.

All temporary fixture directories were removed, including those from the failed
fixture attempts. The final source syntax check also passed:

```sh
node --check /home/hatch/workspace/makefun/wrong-fix-apology-20261205/main.ts
```

The inline harness commands and their full results remain in the original
harness-recorded session. This research record summarizes observed checks; it
is not a replacement transcript or a fabricated session export.
