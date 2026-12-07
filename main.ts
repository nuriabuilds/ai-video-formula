import { mkdirSync, writeFileSync } from "node:fs";

const formula = `FORMULA: [CHARACTER] + [ACTION] + [LIGHT] + [SOUND] + [STYLE] + seed 42.
CHARACTER LOCK: one sheet, pasted verbatim in every prompt: "Milo, small orange tabby, big green eyes, blue knitted scarf". Seed 42. Same reference image as first frame of every scene.
SOUND LOCK: one voice per character. Rain loop -18dB, piano 60bpm, Milo's meow from one clip, reused.
QUALITY: 9:16, 24fps, Pixar-style 3D, soft warm light, motion 0.3.
WORKFLOW: 1) lock sheet, seed, ref. 2) write the 3 scene prompts. 3) generate scene 1, check the sheet. 4) use scene 1's last frame as scene 2's first frame. 5) repeat. 6) mix sound once at the end.
SCENES: 1) Milo walks alone in gentle rain, lantern unlit. 2) Lantern glows warm gold, rain turns to sparkles. 3) Milo shares the light with friends under one big umbrella.
CARRY: last frame to next first frame; same seed, same sheet, same sound bed.`;

// The gate only accepts 1–1000 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...formula].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
