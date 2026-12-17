import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Velvet Biscotti Cafe - vanilla-coffee room scent
Mix: 500 ml water, 28 g medium-roast coffee beans lightly cracked, 1 vanilla pod (3 g) split and scraped, 12 g dark brown sugar, 8 g rolled oats, 4 g cocoa nibs, 2 cracked cardamom pods, one 6x2 cm orange-peel strip (no pith), 1 g salt.
1. Toast oats and nibs dry over medium heat, 3 minutes, until biscuit-warm.
2. Add all to a small pan; bring to a bare simmer (90 C, small bubbles), then lowest heat, lid ajar, 45 minutes. Top up 100 ml hot water every 15 minutes; never boil dry or leave unattended.
3. Rest 10 minutes off heat.
Scent: orange-cardamom sparkle over fresh espresso, melting into vanilla, cocoa and toasted-oat biscotti - plush, warm, quietly luxurious, never syrupy. Room only; do not drink or apply to skin.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
