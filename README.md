# Fastest CSV Dedupe Sprint in Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/nanagajah244/makefun-u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/nanagajah244/makefun-u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

`main.ts` writes `/output/entry.txt`: a complete, short Node program
(`main.mjs`, 703 characters) that dedupes a CSV file.

## Approach

The entry program discovers `/input/<id>.in`, reads it once, and writes
`/output/<id>.out` in a single O(n) pass:

- Whole rows are compared exactly — no trimming, no field parsing, so
  quoted commas, spacing, case, and CRLF line endings are preserved.
- A `Set` tracks seen data rows; its size grows only for a new row, so one
  lookup per row keeps the first occurrence and drops exact duplicates,
  preserving original order.
- The header (first line) is always kept once, even if a data row equals it.
- Only the empty tail after a final newline is dropped, so a real trailing
  blank row survives once; empty and header-only files are handled, and
  every output line ends with a newline.
- One read, one split, one join, one write — no sorting, no regex, no
  quadratic array scans, no dependencies (Node standard library only).

Verified locally against 11 edge cases (duplicates, header-as-data, blank
rows, missing trailing newline, header-only, empty, CRLF, quoted commas,
unicode) and a 200,000-row benchmark.

Join make.fun: https://make.fun/r/71apvwr5
