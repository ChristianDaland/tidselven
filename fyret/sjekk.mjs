// Kontroll av manus: node fyret/sjekk.mjs [fil.json]
import{readFileSync}from'node:fs';
import'./regler.js';
const fil=process.argv[2]||new URL('historier.json',import.meta.url);
let liste;try{liste=JSON.parse(readFileSync(fil,'utf8'))}catch(e){console.error('Kunne ikke lese filen: '+e.message);process.exit(1)}
const svar=globalThis.FYRREGLER.sjekkAlle(liste);
for(const r of svar)console.log(r.feil.length?`FEIL ${r.id}\n  ${r.feil.join('\n  ')}`:`ok   ${r.id} (${r.varighet.toFixed(0)} s)`);
process.exit(svar.some(r=>r.feil.length)?1:0);
