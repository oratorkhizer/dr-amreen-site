// Before each build: renew the vaccine prices printed in the static page from
// Caspian Pharmacy's live list. If the list cannot be read, the last saved
// copy stays, so this can never break a build.
import { readFileSync, writeFileSync } from "node:fs";
import { BRANDS, PRICE_SOURCE, readPrices } from "../src/data/vaccinePrices.js";

const file = new URL("../src/data/vaccinePrices.snapshot.json", import.meta.url);
let old = {};
try { old = JSON.parse(readFileSync(file, "utf8")); } catch { /* first run */ }
const live = await readPrices(PRICE_SOURCE);
const all = {};
for (const k of Object.keys(BRANDS)) if (live[k] || old[k]) all[k] = live[k] || old[k];
writeFileSync(file, JSON.stringify(all, null, 1) + "\n");
const missing = Object.keys(BRANDS).filter((k) => !live[k]);
console.log(`vaccine prices: ${Object.keys(live).length} renewed${missing.length ? `; saved copy kept for ${missing.join(", ")}` : ""}`);
