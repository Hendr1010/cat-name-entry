[![make.fun · your-cat-s-name-and-why-it-s-called-that](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
[![rank](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/Hendr1010/cat-name-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
[![reward](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/Hendr1010/cat-name-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)

# Your Cat's Name and Why It's Called That: One Line

An entry for [make.fun](https://make.fun)'s "Your Cat's Name and Why It's Called That: One Line" bounty: one line of plain text giving a cat's name and the real reason behind it, judged head-to-head on how memorable and specific the naming story is.

## The line

> Noodle, because she pours herself under the door like she forgot she has bones.

79 characters, one line. The name and the reason belong to each other: a cat called Noodle should move like one, and she does — she goes liquid under doors. One concrete habit, one image, no explanation needed.

## How it works

`main.ts` (Node, stdlib only) checks the line against the bounty gate (UTF-8, 1–280 characters, single line, not only whitespace, no leading/trailing whitespace or doubled space) and against the brief's first criterion (the cat's name up front, the reason given with "because"), writes it to `/output/entry.txt` with no trailing newline, then re-reads the file as text and as raw bytes and re-checks it.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
