# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.7.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** eksperimentalni (medicinski sadržaj nije validirao stručnjak) · **Izvan mreže:** potpuno nakon prvog učitavanja; karte/lokacija zahtijevaju internet

Jezici sučelja: **rumunjski, engleski, francuski, talijanski, španjolski, portugalski (PT), njemački, mađarski**

Cjelovit vodič za prvu pomoć u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/PULS/

![Snimka zaslona](screenshot.en.png)

## Što je to

PULS (v2.3.2 u aplikaciji, ažuriran 19. 10. 2026.; medicinski sadržaj zadnji je put provjeren 6. 8. 2026. i nije ponovno klinički provjeren) vodič je za prvu pomoć na 8 jezika, s 32 odjeljka i „Hitnim načinom rada” koji vas korak po korak, glasom, vodi kroz postupke. Sadržaj je proglašen edukativnim, autor ga je izradio na temelju smjernica ERC-a, AHA/ILCOR-a i SZO-a, **bez kliničke validacije ovlaštenog instruktora ili liječnika**, i **ne zamjenjuje** ovlašteni tečaj, liječnički savjet ni stručnu intervenciju; u stvarnoj hitnoj situaciji nazovite 112.

**Jezici:** cijeli vodič (koraci, odlomci, napomene, test s oko 96 pitanja, pojmovnik, koraci Hitnog načina rada i glasovno vođenje, povijest, odricanje od odgovornosti), kao i naslov i opis stranice dostupni su na 8 jezika; izvezeni tekst hitne kartice (QR/PNG/ispis), kopirani sažetak trijaže, podaci koje upisujete (uključujući retke „Alergije:/Lijekovi:” i prilagođenu poruku) i vlastita imena (TelVerde, 112, SMURD) ostaju kakvi jesu. Prijevodi su automatski i nisu provjereni od izvornih govornika; **sav prevedeni medicinski sadržaj (KPR/AVD, gušenje, krvarenje/podvezivanje, šok, anafilaksija, moždani udar, srčani udar, napadaji, hipoglikemija, hipotermija, opekline, trovanje, ozljede, pedijatrija, psihološka prva pomoć, test, pojmovnik, Hitni način rada) treba pregledati liječnik ili ovlašteni instruktor**, osobito doze i trajanja (aspirin 300 mg, 20 min hlađenja, 15–20 min ispiranja oka, 5–6 cm, 100–120/min); u izvorniku je „tabletă necoptă” prevedeno kao „uncoated” (bez ovojnice), vjerojatno pogreška koju treba provjeriti. Aplikacija ne zamjenjuje tečaj ni poziv na 112.

## Značajke

- **Odjeljci (§0–§31):** procjena situacije, kako nazvati 112, KPR i AVD, gušenje, krvarenje i podvezivanje, šok, anafilaksija, moždani udar, srčani udar, napadaji, hipoglikemija, hipotermija, toplinski udar, utapanje, trovanje, opekline, strujni udar, prijelomi, ozljede glave, rane, ozljede oka, ugrizi i ubodi, bočni položaj, kutija prve pomoći, moja hitna kartica, trijaža, hitno signaliziranje, pedijatrijska i psihološka prva pomoć, test znanja, pojmovnik A–Z.
- **🆘 HITNO SADA:** vođeni način rada, s koracima i sintezom govora (speechSynthesis preglednika, ako je dostupan).
- Metronom za KPR sa zvukom i vibracijom, mjerač izmjene spasilaca, povratna informacija o ritmu iz akcelerometra, mjerač podveza.
- Moja hitna kartica (krvna grupa, alergije, bolesti, lijekovi, kontakt) s izvozom/uvozom `.json` i lokalnim generiranjem QR koda; podaci prilagođavaju upozorenja u Hitnom načinu rada.
- START trijaža s popisom unesrećenih, hitno signaliziranje (sirena, SOS Morseovom abecedom, stroboskop, bljeskalica gdje je podržana), aktivacija Hitnog načina rada tresenjem telefona (DeviceMotion).
- Gumbi „Nazovi 112”, „Pošalji moju lokaciju” (geolokacija + Web Share), „Najbliža bolnica”.
- **Pretraživanje vodiča** (bočna traka): pretražuje cijeli tekst 32 odjeljka, bez dijakritika (npr. „garou”, „musc”), filtrira izbornik; Enter otvara najbolje podudaran odjeljak, Esc briše polje.
- Test znanja (do deset pitanja po rundi), noćna/dnevna tema (pri prvom otvaranju slijedi sistemsku postavku „svijetlo/tamno”), ispis trenutnog odjeljka, gumb „Prijavi pogrešku” (mailto).

## Nove značajke (v2.2.0, 14. listopada 2026.)

**Medicinski sadržaj (32 odjeljka, koraci u Hitnom načinu rada, vrijednosti i upozorenja) nije promijenjen**; automatski provjereno: tekst odjeljaka identičan je onome u v2.1.4, osim jednog gumba dodanog u §25.

### Haptička povratna informacija
- Kratke, razlikovne vibracije pri radnjama sučelja u Hitnom načinu rada: otvaranje, odabir situacije, sljedeći korak, prethodni korak, posljednji korak, „Ekipa je stigla” i pritisak na „Nazovi 112”. Prekidač u lijevom izborniku i u traci Hitnog načina rada (📳); izbor se čuva u `localStorage` (ključ `puls-haptic-v1`). Prema zadanim postavkama uključeno gdje god preglednik nudi `navigator.vibrate`; bez API-ja prekidači su skriveni.
- Postojeće **funkcionalne** vibracije (metronom za KPR, signalizacija SOS, upozorenja mjerača) ne ovise o ovom prekidaču i ostale su nepromijenjene.
- **Ograničenje:** iOS/Safari ne nudi Vibration API, pa se tamo ništa ne osjeća; na nekim je telefonima vibracija isključena u postavkama sustava.

### Hitna QR kartica preko cijelog zaslona
- Gumb „QR kartica preko cijelog zaslona” (u §25) otvara dijalog s velikim QR kodom (s tihom zonom od 4 modula, kako zahtijevaju čitači) i tekstom kartice ispod njega, tako da se može pročitati i bez skeniranja; može se otvoriti i sa zaslona „Ekipa je stigla”. Zaslon ostaje uključen dok je dijalog otvoren (gdje postoji `Wake Lock`). Mogućnosti: spremanje kao PNG i ispis (samo kartice).
- **Ispravak:** QR kodiranje koristilo je Latin-1, pa su rumunjski dijakritici (ă, ș, ț) bili oštećeni u generiranom kodu; tekst se sada kodira u UTF-8 (provjereno dekodiranjem vanjskim čitačem). Mali kod na stranici sada također ima tihu zonu i veću veličinu.
- **Privatnost:** kod i PNG sadrže podatke kartice **u čitljivom tekstu**; tko god skenira sliku, pročitat će ih. Datoteku tretirajte kao osobni medicinski dokument. Ništa ne napušta preglednik.
- **Ograničenje:** nema jamstva da svaki uređaj čita kod; kapacitet QR-a je ograničen (vrlo dugačka polja mogu ga premašiti i aplikacija prikazuje poruku).

### Transparentnost i sigurnosna kopija (fff-kit)

Jedan klik (ili Enter) na prikazanu verziju (`v 2.2.0 · 2026-10-14`) otvara dijalog „Transparentnost”: deklarirani mrežni poslužitelji (0 vanjskih zahtjeva), ključevi lokalne pohrane s veličinama, korišteni API-ji, veličina i SHA-256 datoteke (s provjerivačem za preuzetu datoteku) i **sigurnosna kopija** podataka aplikacije u datoteku `.fff.json` (po izboru šifrirana lozinkom, AES-GCM 256 / PBKDF2; lozinka se ne može oporaviti), uvoz uz potvrdu i brisanje podataka aplikacije. Komplet (`fff-kit`, moduli: core, label, bundle) ugrađen je u `index.html`, ne šalje mrežne zahtjeve i ne mijenja postojeće podatke; bez njega aplikacija radi jednako. Napomena: sigurnosna kopija kompleta sadrži, ako ste označili čuvanje na uređaju, **i vašu hitnu karticu** (`puls-card-v1`, osobni medicinski podaci). Koristite opciju „Izvezi šifrirano” ako će se datoteka pohranjivati ili slati. Tekstovi kompleta dostupni su na 8 jezika (ro, en, fr, it, es, pt, hu, de); **prijevodi fr/it/es/pt/hu/de strojni su i nisu provjereni od izvornih govornika**. Vlastito sučelje i sadržaj aplikacije također su dostupni na 8 jezika (vidi napomenu o jezicima pri vrhu); prijevodi sadržaja automatski su i nisu provjereni od izvornih govornika.

## Korisnički vodič

1. Otvorite stranicu; krećite se lijevim izbornikom (ili ☰ na mobitelu).
2. U hitnom slučaju pritisnite **🆘 HITNO SADA**, odaberite situaciju i slijedite korake („Sljedeći korak →”, „← Natrag”). Gumb „📞 NAZOVI 112 ODMAH” pokreće poziv. `Esc` zatvara način rada.
3. Za KPR otvorite §3 i pokrenite metronom (zvuk/vibracija); slijedite upute na zaslonu.
4. U §2 „📍 Pošalji moju lokaciju” traži dopuštenje za lokaciju; „🏥 Najbliža bolnica” otvara kartu telefona.
5. Ispunite „Moju hitnu karticu” (§25) dok ste mirni; „💾 Izvezi (.json)” sprema karticu, „📂 Uvezi” je vraća, „▦ Generiraj QR kod” stvara kod koji čita svaki QR čitač.
6. Temu mijenjate gumbom „☾ Noć” / „☀ Dan”; „🖨️ Ispiši trenutni odjeljak” ispisuje odjeljak.
7. Vježbajte uz §30 Test znanja; pojmove tražite u §31 Pojmovnik.

## Privatnost i mreža

- **Lokalna pohrana:** jedina upotreba `localStorage` (ključ `puls-card-v1`) neobavezna je kopija hitne kartice, aktivna samo ako označite „Čuvaj karticu na ovom uređaju”; bez oznake kartica ostaje samo u memoriji stranice (izvezite je u datoteku da je ne izgubite). Nema poziva IndexedDB-a.
- **Lokalna pohrana (dodatak v2.2.0):** ključ `puls-haptic-v1` pohranjuje samo izbor haptičke povratne informacije (`0`/`1`).
- **Mreža:** nema `fetch` ni resursa učitanog s drugih stranica; QR biblioteka uključena je u datoteku. Jedini izlazi sa stranice su poveznice/radnje koje pokreće korisnik: Google Maps (`maps.google.com`, `google.com/maps`) za bolnicu/ljekarnu i podijeljenu lokaciju, poziv `tel:112`, `mailto:`, te poveznice na izvore (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- Aplikacija izjavljuje: bez kolačića, bez analitike.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; vodič radi bez interneta. Samo gumbi za kartu/bolnicu i dijeljenje lokacije trebaju vezu i aplikacije uređaja.

## Licenca

MIT — vidi datoteku `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Biblioteke trećih strana uključene u datoteku zadržavaju vlastite licence (na primjer generator QR koda Kazuhika Arasea, MIT).

## Revizija

Revizija: 10. 10. 2026. — provjereno pomoću Playwrighta i axe-corea (WCAG 2.1 AA, obje teme); provjereno u kodu: nema `fetch`, nema `localStorage`. Ispravljeno: izbornik/raspored za uske zaslone (nedostajala su CSS pravila za ☰), kontrast boja. Medicinski je sadržaj samo pregledan, a ne klinički validiran — za provjeru zatražite mišljenje ovlaštenog stručnjaka/instruktora.

## Upozorenje, provjera rada izvan mreže i što nedostaje (27. 10. 2026.)

- **Trajno upozorenje u aplikaciji (2.3.9):** vidljiva traka u svim odjeljcima i redak u Hitnom načinu rada navode da „sadržaj nije validirao stručnjak (liječnik ili ovlašteni instruktor) — edukativne informacije; u hitnom slučaju nazovite 112”, s poveznicom `tel:112`. Medicinski tekst **nije mijenjan**. **PULS nisu validirali liječnici, SMURD ni Crveni križ** i ne tvrdi to; validacija od liječnika ili ovlaštenog instruktora ostaje prioritet i **nije provedena**.
- **Provjera rada izvan mreže (statička, 27. 10. 2026.):** `index.html` ne sadrži `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, niti `<script>`/`<link>`/`<img>` koji upućuju na vanjske adrese; CSP ima `connect-src 'none'`. Jedine vanjske adrese su poveznice koje sami otvarate (izvori: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) i licencni komentari QR biblioteke. **Zaključak:** vodič, metronom za KPR, test i Hitni način rada nakon prvog učitavanja rade potpuno izvan mreže (service worker); samo gumbi za kartu/bolnicu i dijeljenje lokacije trebaju internet i aplikacije uređaja. Glasovno čitanje koristi sintezu govora preglednika (neki glasovi mogu biti online, izvan kontrole aplikacije). Riječ je o statičkoj provjeri, a ne testu na uređajima.
- **Metronom za KPR:** već je postojao (zvuk + vibracija, 100–120/min), zajedno s mjeračem izmjene spasilaca.
- **Ilustracije položaja:** dijagram bočnog položaja (§23) i mjerač brzine kompresija postoje; **dodatne ilustracije za druge položaje/postupke: planirano, nije provedeno** (trebalo bi ih nacrtati i validirati kod stručnjaka). Položaji su opisani tekstom u svojim odjeljcima; tekst nije mijenjan.
- **Vanjska validacija (liječnik, SMURD, Crveni križ): nije provedena.** To se ne može ostvariti u kodu; ostaje zadatak autora.

## 2.4.0: izvršiva provjera rada izvan mreže (27. 10. 2026.)

- Statička provjera rada izvan mreže opisana u 2.3.9 sada je **ponovljiv test**: `tests/offline-static.test.mjs` (bez preglednika) skenira `index.html` i `sw.js` i pada ako pronađe `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dinamički `import()` u skriptama, bilo koji automatski učitani vanjski resurs (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), CSP koji nije `default-src 'none'` / `connect-src 'none'` / `script-src` samo s hashevima, vanjskog poslužitelja izvan poznatog popisa poveznica koje sami otvarate, apsolutni URL ili obradu cross-origin u `sw.js`, ili nedostajuće upozorenje „nije validirao stručnjak / nazovite 112” na bilo kojem od 8 jezika (34 provjere; mutacijski test potvrdio je da hvata ubačeni `fetch`, vanjski stilski list i oslabljeni CSP).
- **Provjerava samo kod**; ne procjenjuje niti mijenja nikakav medicinski sadržaj i nije zamjena za testiranje na stvarnim uređajima. Status ostaje **eksperimentalni**: **PULS još uvijek nisu validirali liječnici, SMURD ni Crveni križ**.
- **I dalje planirano, nije provedeno:** dodatne ilustracije za druge položaje/postupke (trebalo bi ih nacrtati i validirati kod stručnjaka — ovdje nisu izrađene); validacija od liječnika ili ovlaštenog instruktora.

## 2.5.0: dokumentarni pregled medicinskog sadržaja umjetnom inteligencijom (28. 10. 2026.)

- **Nije validacija.** `docs/REVIZUIRE-MEDICALA.md` uspoređuje konkretne medicinske tvrdnje aplikacije s javnim smjernicama (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/Američki Crveni križ 2024, SZO, WMS 2019, NHS Wales, British Red Cross, British Burn Association, upute o lijekovima i proizvodima), tablicu po tablicu, s URL-om izvora, godinom i presudom (slaže se / razlikuje se / prepušteno stručnjaku / neprovjereno). Izradio ga je Claude (UI) na zahtjev; **nije stručna validacija i ne zamjenjuje je**. PULS **nije** „medicinski odobren” i ostaje **eksperimentalni**.
- **Ispravljeno (3 jasna odstupanja, svih 8 jezika):** pranje rane od ugriza životinje 5 -> 15 minuta (SZO); uklonjeno „tehnika dva prsta i dalje je prihvaćena kod dojenčadi” (AHA/AAP 2025, RCUK 2025); vrijeme držanja autoinjektora adrenalina 3 s -> 3 s (EpiPen) ili 10 s (Jext) (upute o proizvodima). U fr/it/es/pt/de/hu primijenjene su samo vrijednosti/brisanja; izraz „slijedite upute na uređaju” postoji samo u ro/en: **za pregled**.
- **Nije mijenjano:** sve dvosmisleno ili što zahtijeva kliničku procjenu (npr. tehnika potisaka prsnog koša pri gušenju dojenčeta, podizanje nogu kod šoka, druga doza adrenalina nakon 5 naspram 5–15 minuta, „tabletă necoptă”) te 33 neprovjerene tvrdnje, navedene u dokumentu za stručnjaka.
- Vidljiv redak na početnoj stranici i unos u Povijesti navode: „Sadržaj je dokumentarno pregledan UI-jem prema ERC 2025, AHA 2025 i AHA/Američki Crveni križ 2024; nije validirao stručnjak.” Postojeća upozorenja nisu mijenjana.
- Testovi: statički test rada izvan mreže 34/34, funkcionalni skup 52/52 (ne procjenjuju medicinsku ispravnost); `axe-core` nije instaliran, pa axe provjere pristupačnosti nisu provedene.

## 2.5.1: drugi dokumentarni pregled (28. 10. 2026.)

- **I dalje nije validacija.** 33 tvrdnje označene u 2.5.0 kao „neprovjerene” ponovno su provjerene prema smjernicama i javnim izvorima (tablica s URL-om, godinom, presudom: `docs/REVIZUIRE-MEDICALA.md`). Rezultat: 23 se slažu (neke samo djelomično ili prema izvorima koji nisu smjernice), 5 dvosmislenih, 5 ostaje neprovjereno, 0 se jasno razlikuje. Nijedna postojeća vrijednost nije promijenjena.
- **Dodano:** napomena u §4 Gušenje („nakon trbušnih ili prsnih potisaka osobu treba pregledati liječnik”; ERC 2025) i izraz „slijedite upute na uređaju” za autoinjektor u fr/it/es/pt/de/hu. Oboje u fr/it/es/pt/de/hu **strojni su prijevodi, za pregled**.
- Status ostaje **eksperimentalni**; upozorenja i redak „pregledao UI, nije validirano” nisu mijenjani. Ograničenja alata za čitanje opisana su u dokumentu.
- Testovi: statički test rada izvan mreže 34/34, funkcionalni skup 52/52 (ne procjenjuju medicinsku ispravnost); `axe-core` nije instaliran, pa axe provjere nisu provedene.

## Povijest / Popis promjena

### 2.5.1 — 28. 10. 2026. (prethodna: 2.5.0)

Drugi dokumentarni pregled (UI, nije stručnjak): ponovno provjereno 33 tvrdnje (23 se slažu, 5 dvosmislenih, 5 neprovjerenih, 0 se razlikuje); dodana napomena „liječnički pregled nakon potisaka” u §4 i izraz za autoinjektor na 6 jezika (strojni prijevod, za pregled); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 28. 10. 2026. (prethodna: 2.4.0)

Dokumentarni pregled umjetnom inteligencijom (nije stručnjak): 3 medicinska ispravka (pranje rane od ugriza životinje 15 min; uklonjena tehnika dva prsta kod dojenčadi; držanje autoinjektora 3 s EpiPen / 10 s Jext), redak „pregledao UI, nije validirano”, `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 27. 10. 2026. (prethodna: 2.3.9)

Izvršiva statička provjera rada izvan mreže (`tests/offline-static.test.mjs`). Bez promjene ponašanja aplikacije ni medicinskog sadržaja.

### 2.3.9 — 27. 10. 2026. (prethodna: 2.3.8)

Trajna traka upozorenja „sadržaj nije validirao stručnjak; nazovite 112”; dokumentirana provjera rada izvan mreže. Medicinski sadržaj nepromijenjen.

### 2.3.7 — 23. 10. 2026.

Revizija: uvoz hitne kartice sada odbija datoteke veće od 256 KB i JSON koji nije objekt (`null`, nizovi) te resetira polje datoteke, tako da se ista datoteka može ponovno uvesti. Medicinski sadržaj nepromijenjen.

### 2.3.5 — 22. 10. 2026.

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; dodirne površine i veličina teksta ispravljene.
- 2.3.4 — 22. 10. 2026.: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga
- 2.3.3 — 22. 10. 2026.: Pristupačnost: točno jedan H1 na stranici (naslov početne stranice sada je element razine 2 koji se najavljuje kao razina 1; izgled je nepromijenjen). Mobilno: sav je tekst povećan na najmanje 12 px; poveznice u podnožju i prekidač „starije verzije” imaju veću površinu dodira; gumbi HITNO visoki su najmanje 44–48 px.
- 2.3.2 — 19. 10. 2026.: cijeli vodič, test, pojmovnik, Hitni način rada i glasovno vođenje prevedeni su na en, fr, it, es, pt, de, hu (oko 1 180 novih ključeva); u 2.3.2 i naslov stranice i meta opis prate jezik. Redak „ostaje na rumunjskom” uklonjen je. Medicinski sadržaj treba pregledati liječnik ili ovlašteni instruktor.
- 2.2.0 — 14. 10. 2026.: neobavezna haptička povratna informacija za korake u Hitnom načinu rada; hitna QR kartica preko cijelog zaslona (PNG, ispis); ispravljen QR za dijakritike (UTF-8); fff-kit (Transparentnost + sigurnosna kopija). Medicinski sadržaj nepromijenjen.

- 2.1.4 — 12. 10. 2026.: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (medicinski sadržaj nepromijenjen).

v2.1.3 (11. listopada 2026.):
- Gornja traka na mobitelu: gumb ☰ sada prikazuje i tekst „Izbornik” (prije samo ikonu); tekst se skriva ispod 340 px.
- Moja hitna kartica: neobavezno polje „Čuvaj karticu na ovom uređaju” (prema zadanim postavkama isključeno; podaci idu samo u `localStorage` ovog preglednika, uz upozorenje za dijeljene uređaje; uklanjanje oznake briše kopiju) i gumb „Izbriši karticu”. Bez oznake kartica ostaje samo u memoriji, kao prije; izvoz/uvoz `.json` nepromijenjen je.
- CSP hashevi ponovno izračunati; axe-core = 0 povreda pri 1280 i 360 px.

v2.1.2 (11. listopada 2026.):
- Pretraživanje cijelog vodiča u bočnoj traci; početna tema slijedi `prefers-color-scheme`; hero prvog odjeljka ima margine od 16 px na zaslonima ≤ 900 px (prije 44 px razmaka, tekst je ostajao širok ~240 px pri 360 px). CSP hash ponovno izračunat; axe-core = 0 povreda pri 1280 i 360 px, u obje teme.

v2.1.1 (11. listopada 2026.):
- Bočne margine od 16 px na zaslonima ≤ 900 px (prije 44 px, što je sužavalo tekst pri 360 px).
- Pristupačnost: gornja traka je `<header>`, naslovi podnožja su h2 (ispravan redoslijed); axe-core = 0 povreda pri 1280 i 360 px.
- Dodana CSP politika (`<meta>`): skripte samo po hashu, `connect-src 'none'`.
- Licenca ostaje nedeklarirana (odluka autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

PULS je vodič za prvu pomoć na 8 jezika u jednoj HTML datoteci: 32 odjeljka, Hitni način rada s glasovnim vođenjem, metronom za KPR, mjerač podveza, hitna kartica s lokalnim QR kodom, START trijaža i hitno signaliziranje. Nema poziva fetch; localStorage samo ako odlučite čuvati hitnu karticu na uređaju; gumbi za kartu/bolnicu otvaraju vanjske usluge samo na klik. Edukativni sadržaj, ne zamjenjuje certificiranu obuku ni poziv hitnoj službi.
