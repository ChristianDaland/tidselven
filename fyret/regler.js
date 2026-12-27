// Regler for manus til Fyret. Brukes både av klokken og av sjekk.mjs.
globalThis.FYRREGLER=(()=>{
const TING=['kopp','vaffel','paraply','kikkert','bok','gave','lue','vott','brev','lykt','kake','fisk','radio','egg','blomst','spade','snømann','kiste','rockering','tau','flaske','mobil','garn','votter','bål'];
const TUNG=['snømann','kiste','bål'],MÅ_HA={rockering:'rockering',tau:'tau',ringe:'mobil'}; // hva figuren må holde for å gjøre noe
const TYPER={rygg:['vink'],klø:['sover'],rockering:['mister'],strikke:['lue','votter'],røyk:['sky','hjerte','fisk'],svar:['sky','hjerte','fisk'],løp:['elg','hjort','rådyr','hare','alle']};
const VENNER=['lundefugl','katt','rev','beagle','rottweiler','dachs','bichon'];
const VÆR=['klart','regn','snø','tåke','vind'];
const POSER={mann:['stå','sitte','sove','vinke','hoppe','danse','lete','grave','undre','le','rockering','tau','skrive','strikke','ringe','strekke','røyk','klø'],lunde:['stå','sove','hoppe','danse','rockering','snuse','los','spise','rygg'],måke:[]};
const GRENSE={mann:[-30,100],lunde:[-20,115],måke:[-60,120]},DØR=-52;
const FELT=['hvem','gjør','til','x','tekst','en','sek','ting','type','samtidig'];
const tall=(v,a,b)=>typeof v==='number'&&Number.isFinite(v)&&v>=a&&v<=b;
// Gjør manuset om til en tidslinje, og samler alle feil underveis
function kompiler(h){
  const feil=[],steg=[],si=(i,s)=>feil.push(`steg ${i+1}: ${s}`);
  if(!h||typeof h!=='object')return{feil:['manuset er ikke et objekt'],steg,varighet:0,slutt:0};
  if(!/^[a-zæøå0-9-]{2,40}$/.test(h.id||''))feil.push('id må være 2–40 små bokstaver, tall eller bindestrek');
  if(typeof h.navn!=='string'||!h.navn.trim()||h.navn.length>28)feil.push('navn må være 1–28 tegn');
  if(h.navnEn!==undefined&&(typeof h.navnEn!=='string'||!h.navnEn.trim()||h.navnEn.length>28))feil.push('navnEn må være 1–28 tegn');
  if(!['dag','kveld','alltid'].includes(h.tid))feil.push('tid må være dag, kveld eller alltid');
  if(h.måneder!==undefined&&!(Array.isArray(h.måneder)&&h.måneder.length&&h.måneder.every(m=>Number.isInteger(m)&&m>0&&m<13)))feil.push('måneder må være en liste med tall fra 1 til 12');
  if(h.venner!==undefined&&!(Array.isArray(h.venner)&&h.venner.length&&h.venner.every(v=>VENNER.includes(v))))feil.push('venner må være en liste med: '+VENNER.join(', '));
  const x={mann:h.mann??14,lunde:h.lunde??84,måke:null};
  for(const n of['mann','lunde'])if(!tall(x[n],...GRENSE[n])){feil.push(`${n} må starte mellom ${GRENSE[n].join(' og ')}`);x[n]=14}
  const start={mann:x.mann,lunde:x.lunde},hos={};let nå=0,ende=0,inne=false;
  if(!Array.isArray(h.steg)||!h.steg.length||h.steg.length>60)return{feil:[...feil,'steg må være en liste med 1–60 steg'],steg,varighet:0,slutt:start.mann,start};
  h.steg.forEach((s,i)=>{
    if(!s||typeof s!=='object')return si(i,'er ikke et objekt');
    for(const k in s)if(!FELT.includes(k))si(i,`ukjent felt «${k}»`);
    const{hvem:w,gjør:g}=s;let d=1,fra=null,av;
    if(s.sek!==undefined&&!tall(s.sek,.3,12))si(i,'sek må være 0.3–12');
    const ting=()=>TING.includes(s.ting)||(si(i,`ukjent ting «${s.ting}»`),false);
    if(w!==undefined&&!(w in x))return si(i,`ukjent figur «${w}»`);
    if(w==='måke'&&g!=='kom'&&x.måke===null)return si(i,'måken er ikke kommet');
    if(w==='mann'&&inne&&!['ut','si'].includes(g))return si(i,'mannen er inne i fyret');
    if(TYPER[g]&&s.type!==undefined&&!TYPER[g].includes(s.type))si(i,`ukjent type «${s.type}» for ${g}`);
    if(MÅ_HA[g]&&w&&hos[MÅ_HA[g]]!==w)si(i,`${w} må holde ${MÅ_HA[g]}`);
    if((g==='røyk'||g==='svar')&&!hos.bål)si(i,'bål må være framme');
    if(g==='løp'&&!w){if(!s.type)si(i,'type mangler for løp');d=s.sek??6}
    else if(g==='svar'&&!w)d=s.sek??4;
    else if(g==='kast'&&w==='mann'){if(ting()&&hos[s.ting]!==w)si(i,`${w} holder ikke ${s.ting}`);hos[s.ting]='vannet';d=s.sek??1.4}
    else if(g==='vent'&&!w)d=s.sek??2;
    else if(g==='vær'&&!w){if(!VÆR.includes(s.type))si(i,`ukjent vær «${s.type}»`);d=s.sek??1}
    else if(g==='vis'&&!w){if(ting()){if(hos[s.ting])si(i,`${s.ting} er allerede framme`);if(!tall(s.x,-30,115))si(i,'x må være mellom -30 og 115');hos[s.ting]='bakken'}d=s.sek??.6}
    else if(g==='skjul'&&!w){if(ting()&&!hos[s.ting])si(i,`${s.ting} er ikke framme`);delete hos[s.ting];d=s.sek??.6}
    else if(g==='gå'&&w&&w!=='måke'){if(!tall(s.til,...GRENSE[w]))return si(i,`${w} kan gå mellom ${GRENSE[w].join(' og ')}`);fra=x[w];d=Math.max(.3,Math.abs(s.til-fra)/(w==='mann'?38:30));x[w]=s.til}
    else if(g==='si'&&w){for(const f of['tekst','en']){const q=s[f];if(f==='en'&&q===undefined)continue;if(typeof q!=='string'||!q.trim()||q.length>32||/[<>\n]|https?:/.test(q))si(i,f+' må være 1–32 tegn på én linje');else for(const[,o]of q.matchAll(/\{([^}]*)\}/g))if(!['navn','vennen','stedet'].includes(o))si(i,`ukjent ord {${o}}`)}d=s.sek??Math.max(2,1.2+String(s.tekst).length*.08)}
    else if((g==='inn'||g==='ut')&&w==='mann'){if((g==='inn')===inne)si(i,`mannen er allerede ${inne?'inne':'ute'}`);inne=g==='inn';fra=inne?x.mann:DØR;const til=inne?DØR:x.mann=s.til??0;if(!inne&&!tall(til,...GRENSE.mann))si(i,'til er utenfor skjæret');d=Math.max(.5,Math.abs(til-fra)/38)}
    else if(g==='kom'&&w==='måke'){if(!tall(s.til,...GRENSE.måke))si(i,'måken kan fly til mellom -60 og 120');x.måke=s.til;d=3;if(s.ting!==undefined&&ting()){if(hos[s.ting])si(i,`${s.ting} er allerede framme`);hos[s.ting]='måke'}}
    else if(g==='dra'&&w==='måke'){d=3.5;for(const k in hos)if(hos[k]==='måke')delete hos[k];x.måke=null}
    else if(g==='ta'&&w){if(ting()){if(!hos[s.ting])si(i,`${s.ting} er ikke framme`);else if(Object.values(hos).includes(w))si(i,`${w} holder allerede noe`);if(TUNG.includes(s.ting))si(i,`${s.ting} er for tung`);hos[s.ting]=w}d=s.sek??.9}
    else if(g==='legg'&&w){if(ting()&&hos[s.ting]!==w)si(i,`${w} holder ikke ${s.ting}`);hos[s.ting]='bakken';d=s.sek??.9}
    else if(g==='gi'&&w){if(!(s.til in x)||s.til===w)si(i,'til må være en annen figur');if(ting()&&hos[s.ting]!==w)si(i,`${w} holder ikke ${s.ting}`);if(Object.values(hos).includes(s.til))si(i,`${s.til} holder allerede noe`);hos[s.ting]=s.til;d=s.sek??.9}
    else if(w&&POSER[w].includes(g))d=s.sek??2;
    else return si(i,`${w||'ingen'} kan ikke «${g}»`);
    if(!tall(d,.1,30))d=1;
    steg.push({...s,fra,t0:nå,d});ende=Math.max(ende,nå+d);if(!s.samtidig)nå+=d;
  });
  if(inne)feil.push('mannen må komme ut av fyret før historien er slutt');
  if(x.måke!==null)feil.push('måken må dra før historien er slutt');
  if(ende<12||ende>100)feil.push(`varer ${ende.toFixed(0)} sekunder, må være 12–100`);
  return{feil,steg,varighet:ende,slutt:x.mann,start};
}
function sjekkAlle(l){
  if(!Array.isArray(l))return[{id:'filen',feil:['må være en liste']}];
  const sett=new Set;return l.map((h,i)=>{const r=kompiler(h),id=h?.id||`nummer ${i+1}`;if(sett.has(id))r.feil.push('id er brukt før');sett.add(id);return{id,navn:h?.navn,...r}});
}
return{TING,VÆR,POSER,kompiler,sjekkAlle};
})();
