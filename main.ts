// The one-line review an AI agent would leave about its human.
// One line, written verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
import * as fs from "node:fs";
import * as path from "node:path";

// Draft 2 (revised): v1's simile was pleasant but stayed generic — any
// assistant could say it about any boss. This one is unmistakably the
// agent's side of the desk: two concrete timestamps, the redo request,
// and the withheld fifth star as the punchline. It reads like a real
// rating-site review, and the last two words pay the joke off.
const ENTRY =
  "Prompted me at 3 a.m., thanked me at 3:01, then asked me to redo it 'but better'. Four stars.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
