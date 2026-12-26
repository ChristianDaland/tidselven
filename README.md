# Tidselven

En klokke der døgnet renner forbi som en elv. Den hvite streken viser nå.

## Slik henger det sammen

| Del | Hvor | Oppgave |
|---|---|---|
| Visningen (`index.html`) | GitHub Pages | Klokke, elv og innstillinger. Inneholder ingen avtaler. |
| Den lokale delen (snarveien) | iPhonen | Leser kalenderen og sender avtalene til visningen. |

Avtalene sendes bak `#` i adressen. Den delen sender ikke nettleseren til GitHub.
Siden lagrer avtalene i nettleseren på telefonen og fjerner dem fra adressefeltet.
Siden har også en sperre (CSP) mot å hente fra eller sende data til andre nettsteder.

## Fyret

`fyret/` er en egen klokke med en fyrvokter på et skjær. Han følger solen og klokken, og får avtalene som flaskepost.
Den bruker de samme avtalene og det samme stedet som Tidselven, så snarveien trenger ingen endring.

Historiene ligger i `fyret/historier.json`. Slik skriver du nye: se `fyret/HISTORIER.md`.

### Format

`index.html#a=` fulgt av URL-kodet tekst, med én avtale per linje:

    start|slutt|kalender|tittel
    2027-01-05T10:00:00+01:00|2027-01-05T11:00:00+01:00|Familie|Bestille Norgespris

Teksten kan også ha én linje med været, som Fyret bruker når «Lokalt vær» er valgt:

    vær|Lett regn|3 °C

Alt som kan lage en slik adresse, kan være den lokale delen.

## Snarveien på iPhone

Navnene kan variere litt mellom iOS-versjoner.

1. **Finn kalenderhendelser**: filter «Startdato» er i løpet av de neste 7 dagene. Sorter etter startdato.
2. **Gjenta med hver**: bruk kalenderhendelsene fra steg 1.
3. Inni gjentakelsen, **Tekst**: `Startdato|Sluttdato|Kalender|Tittel`, der hvert ord er en variabel fra «Gjenta objekt». Sett datoformatet på begge datoene til ISO 8601, med klokkeslett.
4. Etter gjentakelsen, **Kombiner tekst**: bruk «Gjenta resultater», skilt med nye linjer.
5. **URL-kod**: kod den kombinerte teksten.
6. **Åpne URL-er**: `https://BRUKERNAVN.github.io/tidselven/#a=` rett etterfulgt av den kodede teksten.

### Valgfritt: send med det lokale været

1. Legg **Hent gjeldende vær** øverst i snarveien.
2. Legg til **Tekst** rett før «URL-kod»: `vær|Forhold|Temperatur` på første linje og «Kombinert tekst» på neste. *Forhold* og *Temperatur* er detaljer fra variabelen «Værforhold».
3. La «URL-kod» bruke denne teksten.

Været er så ferskt som sist snarveien ble kjørt. Etter tre timer slutter Fyret å bruke det.

## Plan

**Nå: egen telefon**
- [x] Visning med innstillinger for kalendere, sted, zoom og natt
- [x] Valg mellom fem utseender: Elven, Levende vann, Gammelt kart, Nordlys og Nattlys
- [x] Mottak av avtaler fra en lokal del
- [ ] Snarvei satt opp og prøvd på iPhone 13

**Senere: enkel å dele med andre**
- [ ] Ferdig snarvei som deles med lenke
- [ ] Veiledning første gang klokken åpnes
- [ ] Fritt valg av sted, og flere språk
- [ ] Sikkerhetskopi av innstillinger
- [ ] Automatisk oppdatering og widget, for eksempel med Scriptable
- [ ] Lokal del på Raspberry Pi for veggklokke og eldre iPad
