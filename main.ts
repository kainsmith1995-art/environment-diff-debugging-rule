import { mkdir, writeFile } from "node:fs/promises";

const rule = "When a bug appears on only one machine, diff runtime versions, the lockfile, and environment against a working machine; reproduce in a clean container before changing code.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", rule, "utf8");
