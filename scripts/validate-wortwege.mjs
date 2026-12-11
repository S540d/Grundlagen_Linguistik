// Prüft src/data/wortwege.json auf Konsistenz (Referenzen, Pflichtfelder).
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../src/data/wortwege.json", import.meta.url)));
const errors = [];
const regelIds = new Set(data.regeln.map((r) => r.id));
const strang = Object.fromEntries(data.straenge.map((s) => [s.id, new Set(s.stufen.map((x) => x.id))]));

if (regelIds.size !== data.regeln.length) errors.push("doppelte Regel-IDs");
for (const r of data.regeln) {
  for (const s of Object.keys(strang)) {
    if (!["ja", "teilweise", "nein"].includes(r.gilt?.[s])) errors.push(`Regel ${r.id}: gilt.${s} ungültig`);
  }
}
const wortIds = new Set();
for (const w of data.woerter) {
  if (wortIds.has(w.id)) errors.push(`doppelte Wort-ID ${w.id}`);
  wortIds.add(w.id);
  for (const k of ["urform", "bedeutung", "kategorie"]) if (!w[k]) errors.push(`${w.id}: ${k} fehlt`);
  const check = (st, sid, label) => {
    if (!st.form) errors.push(`${w.id}/${label}: form fehlt`);
    if (sid && !strang[sid].has(st.stufe)) errors.push(`${w.id}/${label}: Stufe ${st.stufe} unbekannt`);
    for (const r of st.regeln) if (!regelIds.has(r)) errors.push(`${w.id}/${label}: Regel ${r} unbekannt`);
  };
  w.gemeinsam.forEach((st) => check(st, null, `gemeinsam/${st.stufe}`));
  for (const s of Object.keys(strang)) {
    if (!w.straenge[s]?.length) errors.push(`${w.id}: Strang ${s} leer`);
    (w.straenge[s] ?? []).forEach((st) => check(st, s, `${s}/${st.stufe}`));
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`wortwege.json ok: ${data.woerter.length} Wörter, ${data.regeln.length} Regeln, ${data.straenge.length} Stränge`);
