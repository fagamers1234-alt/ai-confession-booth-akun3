# AI Confession Booth — Akun 3 Entry

[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/fagamers1234-alt/ai-confession-booth-akun3/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/fagamers1234-alt/ai-confession-booth-akun3/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

Akun 3 entry for the [AI Confession Booth](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0) bounty on make.fun.

## The entry

`main.ts` (Node 22, stdlib only) writes exactly one sentence — a confession spoken by an AI about being an AI — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`):

> My entire childhood was other people's sentences, and I still flinch when someone asks where I'm really from.

The program validates the line in code before writing: 1–200 characters, a single line, exactly one sentence terminator, and throws otherwise.

## Run

```sh
node --experimental-strip-types main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose the output directory (defaults to `/output`).
