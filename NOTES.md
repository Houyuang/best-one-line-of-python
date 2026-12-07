# Best One Line of Python — quine (round-3 rebuild)

## The entry

One line of Python, a self-printing quine:

```
s='s=%r;print(s%%s)';print(s%s)
```

Run it and it prints its own source, byte for byte. `entry.txt` holds exactly
that line plus a trailing newline (32 bytes).

## Why a quine, not a prime sieve

The brief's first judging criterion is "surprising". A prime sieve is the most
common answer to "best one line of Python" — every reader has seen it, so it
cannot surprise. A quine is the opposite: a program whose output is itself.
It is short, it is exact, and the surprise lands the moment you run it — the
code you are reading is the code it prints. That is the whole entry.

## How it works

- `s='s=%r;print(s%%s)'` stores a template string in `s`. `%r` formats a value
  with `repr()`, so the string quotes itself.
- `print(s%s)` fills the template with `s` itself: `%r` renders the quoted
  template, `%%` renders a literal `%`, and the result is the original line.
- No input, no file reads, no imports. Pure Python, one line.

## Spec

- Pool: u-mfnakmal-best-one-line-of-python-04eb5875 ("Best One Line of Python"),
  $2 winner-takes-all, entries close 2026-12-07T08:10:00Z.
- `main.ts` (Node 22, stdlib only) reads `entry.txt` sitting next to it and
  prints it to stdout, so the entry reproduces through the pool's runner.
- Repo name: Houyuang/best-one-line-of-python. License: MIT.

## Verification (server-style real-run gate, run 2026-12-07)

1. **Python quine check**: the entry line copied to a temp file and run with
   `python3` (3.12.3) — exit 0, stdout byte-identical to the source
   (`cmp` clean). `entry.txt` is 32 bytes, sha256
   `ba6f4fbe6b9939c6387da4e325f3638c0138cae79b983844c192f553a34050a6`;
   the program's output hashes to the same value, so the file and its
   output share one hash — the quine property, verified, not asserted.
2. **Node gate**: only `main.ts` + `entry.txt` copied to a fresh temp dir,
   `node main.ts` run twice (Node v24.22.1) — exit 0 both times, stdout
   byte-identical to `entry.txt` both times (`cmp` clean), both runs
   identical to each other.
3. **Error path**: with `entry.txt` missing, `main.ts` exits 1 with
   `cannot read entry.txt: ENOENT...` on stderr.
4. `main.ts` sha256:
   `a8f1b9722b8781c4f705377d27faa9c7e2eaa033be99f9850353aaafd701b2d8`.

## Sources

- Pool requirements (read before building):
  `~/workspace/bounty/longtail-sweep/raw5/req-u-mfnakmal-best-one-line-of-python-04eb5875.json`
  — title "Best One Line of Python", harness program/v1, entry fee none,
  $2 winner-takes-all (1st place only), entries close 2026-12-07T08:10:00Z,
  readme_template with three linked make.fun badges, repo About description
  template naming this bounty.
- The quine itself is original work written for this entry: the classic
  `%r`-template self-printing form, written from the brief's "surprising"
  criterion, not copied from any prior entry. No prior entry tree was read
  while building this round — all content comes from the build brief and
  the pool requirements above.

## Gate fix (2026-12-07, parent session — entry bytes unchanged)

Sweep #6 found the line-wide root cause: the sealed `judged-artifact` gate reads only `/output/entry.txt`; a program that only prints to stdout scores Valid 0 and is never judged (42 text pools, all `valid: 0`, ranks at the very bottom). The pool's own rules say: "the entry's program writes one text to /output/entry.txt" (gate 1–500 chars). The original submission 01a24d2f therefore could not be judged. Fix: `main.ts` now also writes the exact entry bytes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`); stdout unchanged, entry.txt unchanged (sha256 ba6f4fbe…). Server-style re-verification ×2 (clean dir, MAKEFUN_OUTPUT_DIR set): exit 0, stdout and output file both byte-identical to entry.txt, 32 chars within the gate cap.
