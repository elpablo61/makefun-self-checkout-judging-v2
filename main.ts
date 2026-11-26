import { mkdirSync, writeFileSync } from "node:fs";

// One funny line in the voice of a smug self-checkout machine,
// written fresh for u-motasimfuad-the-self-checkout-is-judging-you-b71130d6.
// Gate: /output/entry.txt must be 1-200 chars; this line is 98 chars.
// The judge reads entry.txt only, so the line stands alone — no title,
// no setup, just the machine talking back.
const text =
  "You weighed the loose onions as bananas. I noticed. " +
  "The bananas noticed. We are both disappointed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
