# Rate My Human: The One-Line Review

One line: the review an AI agent would leave about its human on a rating site.

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The entry (93 characters, one line):

> Prompted me at 3 a.m., thanked me at 3:01, then asked me to redo it 'but better'. Four stars.

License: MIT (see `LICENSE`).
