// Dawn Pier — A Day's Catch
// Entry point for the make.fun fishing-game bounty (Node 22+).
// Copies the playable static game into out/ and prints a short dossier.
// The vendor/makefun-game.ts kit file is added at submission time.

import { cpSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "out");

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

const html = readFileSync(join(root, "game", "index.html"), "utf8");
const dossier = {
  title: "Dawn Pier — A Day's Catch",
  bounty: "best-fishing-game-20261213-1200",
  genre: "fishing",
  play: "Open game/index.html in a desktop browser. Fully offline, no network requests.",
  controls:
    "Hold/release SPACE or mouse to cast; press on BITE; hold/release to manage line tension; L = catch log, B = shop, E = end day.",
  loop:
    "Charge cast -> bobber wait -> bite prompt -> tension-bar reeling -> catch log (count/species/value) -> shop (sell fish, upgrade rod & bait) -> sunset settlement.",
  gameBytes: statSync(join(root, "game", "index.html")).size,
  networkRequests: /https?:\/\//.test(html) ? "check" : "none",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
console.log(JSON.stringify(dossier, null, 2));
console.log("Wrote", out);
