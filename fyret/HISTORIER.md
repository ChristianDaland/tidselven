# Manus til Fyret

`historier.json` er en liste med korte historier uten kode. Klokken spiller dem av, og hopper over manus som bryter reglene.
Kontroller alltid nye manus før de legges ut:

    node fyret/sjekk.mjs            # historier.json
    node fyret/sjekk.mjs nye.json   # en annen fil

## Oppskrift for en AI

Du skriver korte, lune, ordløse komedier på norsk (bokmål) om en fyrvokter og en tørrvittig lundefugl på et lite skjær.
Figuren kan være mann, dame, gutt eller jente, vennen kan være lundefugl, katt, rev eller en av fire hunderaser, og stedet kan være et fyr, et tre, en hytte, en seter eller en fontene på torget, alltid ved vann.
Replikkene må passe til alle. Skriv `{navn}`, `{vennen}` og `{stedet}` i teksten når du trenger dem. For eksempel «Nei, men {stedet} har.» Brukeren kan ha valgt egne navn på figuren og vennen.
I manuset heter figuren alltid `mann` og vennen alltid `lunde`. Måken blir en kråke i skogen og på fjellet, og en due i byen.
Skriv egne historier og egne figurer. Ikke bruk kjente figurer, sitater, sangtekster eller handling fra andres verk.
Ikke bruk navn på virkelige personer, og ikke opplysninger fra noens kalender: filen er offentlig.

En god historie har én enkel idé, en vending og en liten sluttreplikk. Sikt på 20–40 sekunder, 10–20 steg og høyst fem replikker.
La handlingen fortelle mest. Svar bare med JSON.

## Format

    {"id": "votten", "navn": "Den ene votten", "tid": "alltid", "mann": -10, "lunde": 90,
     "steg": [{"gjør": "vis", "ting": "vott", "x": 40}, {"hvem": "mann", "gjør": "gå", "til": 26}]}

- `id`: unik, små bokstaver, tall og bindestrek. `navn` og `navnEn` (engelsk): høyst 28 tegn.
- `tid`: `dag`, `kveld` eller `alltid`. `måneder` (valgfritt): for eksempel `[12, 1, 2]`.
- `venner` (valgfritt): bare for disse vennene, for eksempel `["beagle"]`. Velg blant lundefugl, katt, rev, beagle, rottweiler, dachs og bichon.
- `mann` og `lunde`: hvor de starter. x går fra venstre til høyre. Fyret står på -52, bålplassen på 66 og båten på 116.
- Hele historien må vare 12–100 sekunder.

| Hvem | gjør | Felt |
|---|---|---|
| ingen | `vent` | `sek` |
| ingen | `vær` | `type`: klart, regn, snø, tåke, vind |
| ingen | `vis` | `ting`, `x` (-30 til 115) |
| ingen | `skjul` | `ting` |
| mann, lunde | `gå` | `til` (mann -30 til 100, lunde -20 til 115) |
| alle | `si` | `tekst` på norsk og `en` på engelsk, høyst 32 tegn hver |
| alle | `ta`, `legg` | `ting` |
| alle | `gi` | `ting`, `til`: mann, lunde eller måke |
| mann | `inn`, `ut` | gjennom døren i bygningen eller treet. `ut` har `til` |
| mann | `stå`, `sitte`, `sove`, `vinke`, `hoppe`, `danse`, `lete`, `grave`, `undre`, `le` | `sek` |
| mann | `strekke` (holder tingen høyt), `skrive` | `sek` |
| mann | `tau`, `ringe` | `sek`. Må holde `tau` eller `mobil` |
| mann, lunde | `rockering` | `sek`. Må holde `rockering`. Med `"type": "mister"` faller ringen |
| mann | `strikke` | `sek`, `type`: lue eller votter. Tråden går til `garn` hvis det er framme |
| mann | `røyk` | `sek`, `type`: sky, hjerte eller fisk. Røyksignal fra `bål`, stå 42 til venstre for det |
| ingen | `svar` | som `røyk`, men langt borte |
| mann | `kast` | `ting` havner i vannet ved båten. Noen kan `ta` den opp igjen |
| lunde | `stå`, `sove`, `hoppe`, `danse`, `snuse`, `los` (uler med hodet hevet), `spise` | `sek` |
| lunde | `rygg` | `sek`. Ligger med magen i været til neste bevegelse. Med `"type": "vink"` vinker fremlabben |
| mann | `klø` | `sek`. Klør vennen på magen, stå 32 til venstre for en som ligger vendt mot høyre. `"type": "sover"` gjør det i søvne |
| ingen | `løp` | `type`: elg, hjort, rådyr, hare eller alle. Dyr løper forbi i bakgrunnen, og svømmer ved fyret |
| måke | `kom` | `til` (-60 til 120), eventuelt `ting` den bærer |
| måke | `dra` | tar med seg det den holder |

Ting: kopp, vaffel, paraply, kikkert, bok, gave, lue, vott, brev, lykt, kake, fisk, radio, egg, blomst, spade, snømann, kiste, rockering, tau, flaske, mobil, garn, votter, bål.

- Alle steg kan ha `"samtidig": true`. Da starter neste steg samtidig.
- `sek` er 0.3–12 og kan utelates.
- Hver figur holder én ting om gangen, og det finnes høyst én av hver ting. En ting må være framme før noen kan ta den.
- Mannen må være ute, og måken må ha dratt, når historien slutter.
- Lundefuglen har lue og vott på hodet.
