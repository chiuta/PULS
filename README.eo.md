# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.7.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** eksperimenta (la medicina enhavo ne estas validigita de fakulo) · **Senrete:** kompleta post la unua ŝargo; mapoj/loko bezonas interreton

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompleta gvidilo pri unua helpo, en unu sola HTML-dosiero.

**Vivanta aplikaĵo:** https://chiuta.github.io/PULS/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

PULS (v2.3.2 en la aplikaĵo, ĝisdatigita je 2026-10-19; la medicina enhavo estis laste kontrolita je 2026-08-06 kaj ne estis klinike reverifikita) estas gvidilo pri unua helpo en 8 lingvoj, kun 32 sekcioj kaj "Urĝa reĝimo" kiu gvidas vin paŝon post paŝo, per voĉo, tra la manovroj. La enhavo estas deklarita eduka, preparita de la aŭtoro surbaze de la gvidlinioj de ERC, AHA/ILCOR kaj OMS, **sen klinika validigo de rajtigita instruisto aŭ kuracisto**, kaj **ne anstataŭas** rajtigitan kurson, medicinan konsilon aŭ profesian intervenon; en vera urĝo, vokku 112.

**Lingvoj:** la tuta gvidilo (paŝoj, alineoj, notoj, la testo de ĉirkaŭ 96 demandoj, vortaro, la paŝoj de la Urĝa reĝimo kaj la voĉa gvidado, historio, malgarantio), same kiel la paĝa titolo kaj priskribo, estas disponeblaj en 8 lingvoj; la eksportita teksto de la urĝa karto (QR/PNG/presado), la kopiita resumo de la triaĝo, la datenoj kiujn vi enigas (inkluzive de la linioj "Alergioj:/Medikamentoj:" kaj la propra mesaĝo) kaj la propraj nomoj (TelVerde, 112, SMURD) restas kiel ili estas. La tradukoj estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj; **la tuta tradukita medicina enhavo (CPR/AED, sufoko, sangado/turniketo, ŝoko, anafilaksio, apopleksio, koratako, konvulsioj, hipoglikemio, hipotermio, brulvundoj, veneniĝo, traŭmato, pediatrio, psikologia unua helpo, testo, vortaro, Urĝa reĝimo) bezonas reviziadon de kuracisto aŭ rajtigita instruisto**, precipe la dozoj kaj daŭroj (aspirino 300 mg, 20 min malvarmigo, 15–20 min lavado de okuloj, 5–6 cm, 100–120/min); la fonto havas "tabletă necoptă" tradukitan kiel "uncoated", verŝajne eraro kontrolenda. La aplikaĵo ne anstataŭas kurson aŭ vokon al 112.

## Funkcioj

- **Sekcioj (§0–§31):** takso de la situacio, kiel voki 112, CPR kaj AED, sufoko, sangado kaj turniketo, ŝoko, anafilaksio, apopleksio, koratako, konvulsioj, hipoglikemio, hipotermio, varmofrapo, droniĝo, veneniĝo, brulvundoj, elektrokutimo, frakturoj, kapaj vundoj, vundoj, okulaj vundoj, mordoj kaj pikoj, normala flanka pozicio, kesto pri unua helpo, mia urĝa karto, triaĝo, urĝa signalado, pediatria kaj psikologia unua helpo, scio-testo, vortaro A–Z.
- **🆘 URĜE NUN:** gvidata reĝimo, kun paŝoj kaj voĉa sintezo (speechSynthesis de la retumilo, kie disponebla).
- CPR-metronomo kun sono kaj vibrado, tempigilo por interŝanĝo de savantoj, ritma reago de la akcelometro, turniketa tempigilo.
- Mia urĝa karto (sangogrupo, alergioj, malsanoj, medikamentoj, kontakto) kun `.json`-eksporto/importo kaj loka generado de QR-kodo; la datenoj personecigas la avertojn en la Urĝa reĝimo.
- START-triaĝo kun listo de vunditoj, urĝa signalado (sireno, SOS Morse, stroboskopo, fulmlumo kie subtenata), aktivigo de la Urĝa reĝimo per skuado de la telefono (DeviceMotion).
- Butonoj "Voki 112", "Sendi mian lokon" (geolokado + Web Share), "Plej proksima hospitalo".
- **Serĉo en la gvidilo** (flanka breto): serĉas en la plena teksto de la 32 sekcioj, sen supersignoj (ekz. "garou", "musc"), filtras la menuon; Enter malfermas la plej bone kongruan sekcion, Esc malplenigas la kampon.
- Scio-testo (ĝis dek demandoj po rondo), Nokta/Taga temo (ĉe la unua malfermo ĝi sekvas la sisteman preferon "hela/malhela"), presado de la nuna sekcio, butono "Raporti eraron" (mailto).

## Novaj funkcioj (v2.2.0, 14 oktobro 2026)

**La medicina enhavo (la 32 sekcioj, la paŝoj en la Urĝa reĝimo, la valoroj kaj la avertoj) ne ŝanĝiĝis**; aŭtomate kontrolite: la teksto de la sekcioj estas identa al tiu de v2.1.4, krom unu butono aldonita en §25.

### Haptika reago
- Mallongaj, distingaj vibroj ĉe interfacaj agoj en la Urĝa reĝimo: malfermo, elekto de la situacio, sekva paŝo, antaŭa paŝo, lasta paŝo, "La skipo alvenis" kaj premo de "Voki 112". Ŝaltilo en la maldekstra menuo kaj en la breto de la Urĝa reĝimo (📳); la elekto estas konservata en `localStorage` (ŝlosilo `puls-haptic-v1`). Implicite ŝaltita ĉie kie la retumilo proponas `navigator.vibrate`; sen la API la ŝaltiloj estas kaŝitaj.
- La ekzistantaj **funkciaj** vibroj (la CPR-metronomo, la SOS-signalado, la alarmoj de la tempigilo) ne dependas de ĉi tiu ŝaltilo kaj restis netuŝitaj.
- **Limigo:** iOS/Safari ne proponas la Vibration API, do tie nenio sentiĝas; en kelkaj telefonoj la vibrado estas malŝaltita en la sistemaj agordoj.

### Tutekrana urĝa QR-karto
- La butono "Tutekrana QR-karto" (en §25) malfermas dialogon kun granda QR-kodo (kun 4-modula trankvila zono, kiel postulas la legiloj) kaj kun la teksto de la karto sub ĝi, por ke ĝi estu legebla ankaŭ sen skanado; ĝi povas esti malfermita ankaŭ de la ekrano "La skipo alvenis". Ni tenas la ekranon ŝaltita dum la dialogo estas malfermita (kie `Wake Lock` ekzistas). Opcioj: konservi kiel PNG kaj presi (nur la karton).
- **Korekto:** la QR-kodado uzis Latin-1, tial la rumanaj supersignoj (ă, ș, ț) difektiĝis en la generita kodo; la teksto nun estas kodita kiel UTF-8 (kontrolite per malkodado per ekstera legilo). La malgranda kodo sur la paĝo nun ankaŭ havas trankvilan zonon kaj pli grandan grandon.
- **Privateco:** la kodo kaj la PNG enhavas la datenojn de la karto **en klara teksto**; kiu ajn skanas la bildon, legas ilin. Traktu la dosieron kiel personan medicinan dokumenton. Nenio forlasas la retumilon.
- **Limigo:** ne ekzistas garantio ke ĉiu aparato legas la kodon; la kapacito de QR estas limigita (tre longaj kampoj povas superi la kapaciton kaj la aplikaĵo montras mesaĝon).

### Travidebleco kaj sekurkopio (fff-kit)

Unu alklako (aŭ Enter) sur la montrata versio (`v 2.2.0 · 2026-10-14`) malfermas la dialogon "Travidebleco": la deklaritaj retaj gastigantoj (0 eksteraj petoj), la ŝlosiloj de loka konservo kun grandoj, la uzitaj API-oj, la grando kaj SHA-256 de la dosiero (kun kontrolilo por elŝutita dosiero) kaj la **sekurkopio** de la datenoj de la aplikaĵo en `.fff.json`-dosieron (laŭvole ĉifrita per pasvorto, AES-GCM 256 / PBKDF2; la pasvorto ne estas rehavebla), importo kun konfirmo kaj forigo de la datenoj de la aplikaĵo. La ilaro (`fff-kit`, moduloj: core, label, bundle) estas algluita en `index.html`, faras neniujn retajn petojn kaj ne ŝanĝas ekzistantajn datenojn; sen ĝi la aplikaĵo funkcias same. Noto: la sekurkopio de la ilaro enhavas, se vi markis konservadon sur la aparato, **ankaŭ vian urĝan karton** (`puls-card-v1`, personaj medicinaj datenoj). Uzu la opcion "Eksporti ĉifritan" se la dosiero estos konservata aŭ sendata. La tekstoj de la ilaro estas en 8 lingvoj (ro, en, fr, it, es, pt, hu, de); **la tradukoj fr/it/es/pt/hu/de estas maŝinaj kaj ne kontrolitaj de denaskaj parolantoj**. La propra interfaco kaj enhavo de la aplikaĵo estas ankaŭ disponeblaj en 8 lingvoj (vidu la lingvan noton proksime de la komenco); la tradukoj de la enhavo estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.

## Uzogvidilo

1. Malfermu la paĝon; navigu per la maldekstra menuo (aŭ ☰ en poŝtelefono).
2. En urĝo, premu **🆘 URĜE NUN**, elektu la situacion kaj sekvu la paŝojn ("Sekva paŝo →", "← Reen"). La butono "📞 VOKU 112 NUN" komencas la vokon. `Esc` fermas la reĝimon.
3. Por CPR, malfermu §3 kaj startigu la metronomon (sono/vibrado); sekvu la surekranajn instrukciojn.
4. En §2, "📍 Sendi mian lokon" petas permeson pri loko; "🏥 Plej proksima hospitalo" malfermas la mapon de la telefono.
5. Plenigu "Mia urĝa karto" (§25) dum vi estas trankvila; "💾 Eksporti (.json)" konservas la karton, "📂 Importi" restarigas ĝin, "▦ Generi QR-kodon" kreas kodon legeblan de iu ajn QR-legilo.
6. Ŝanĝu la temon per "☾ Nokto" / "☀ Tago"; "🖨️ Presi la nunan sekcion" presas la sekcion.
7. Ekzercu per §30 Scio-testo; serĉu terminojn en §31 Vortaro.

## Privateco kaj reto

- **Loka konservo:** la sola uzo de `localStorage` (ŝlosilo `puls-card-v1`) estas la laŭvola kopio de la urĝa karto, aktiva nur se vi markas "Konservi la karton sur ĉi tiu aparato"; sen la marko la karto restas nur en la memoro de la paĝo (eksportu ĝin en dosieron por ne perdi ĝin). Neniuj vokoj al IndexedDB.
- **Loka konservo (aldono de v2.2.0):** la ŝlosilo `puls-haptic-v1` konservas nur la elekton pri haptika reago (`0`/`1`).
- **Reto:** ne ekzistas `fetch` nek rimedo ŝargita de aliaj retejoj; la QR-biblioteko estas inkludita en la dosiero. La solaj eliroj el la paĝo estas ligiloj/agoj komencitaj de la uzanto: Google Maps (`maps.google.com`, `google.com/maps`) por hospitalo/apoteko kaj la dividita loko, la voko `tel:112`, `mailto:`, plus ligiloj al fontoj (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- La aplikaĵo deklaras: neniuj kuketoj, neniu analizado.

## Loka funkciado / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; la gvidilo funkcias sen interreto. Nur la butonoj de mapo/hospitalo kaj la divido de loko bezonas konekton kaj la aplikaĵojn de la aparato.

## Licenco

MIT — vidu la dosieron `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Triaj bibliotekoj inkluditaj en la dosiero konservas siajn proprajn licencojn (ekzemple la QR-koda generilo de Kazuhiko Arase, MIT).

## Revizio

Revizio: 2026-10-10 — kontrolite per Playwright kaj axe-core (WCAG 2.1 AA, ambaŭ temoj); kontrolite en la kodo: neniu `fetch`, neniu `localStorage`. Korektite: la menuo/aranĝo por mallarĝaj ekranoj (mankis la CSS-reguloj por ☰), kolora kontrasto. La medicina enhavo estis nur reviziita, ne klinike validigita — por kontrolo, petu la opinion de rajtigita fakulo/instruisto.

## Averto, senreta kontrolo kaj kio mankas (2026-10-27)

- **Konstanta averto en la aplikaĵo (2.3.9):** videbla breto en ĉiuj sekcioj kaj linio en la Urĝa reĝimo diras ke "la enhavo ne estas validigita de fakulo (kuracisto aŭ rajtigita instruisto) — eduka informo; en urĝo vokku 112", kun ligilo `tel:112`. La medicina teksto **ne estis modifita**. **PULS ne estas validigita de kuracistoj, SMURD aŭ la Ruĝa Kruco** kaj ne asertas tion; validigo de kuracisto aŭ rajtigita instruisto restas la prioritato kaj **ne estis farita**.
- **Senreta kontrolo (statika, 2026-10-27):** `index.html` ne enhavas `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, nek `<script>`/`<link>`/`<img>` indikantajn al eksteraj adresoj; la CSP havas `connect-src 'none'`. La solaj eksteraj adresoj estas ligiloj kiujn vi mem malfermas (fontoj: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) kaj licencaj komentoj de la QR-biblioteko. **Konkludo:** la gvidilo, la CPR-metronomo, la testo kaj la Urĝa reĝimo funkcias plene senrete post la unua ŝargo (service worker); nur la butonoj de mapo/hospitalo kaj la divido de loko bezonas interreton kaj la aplikaĵojn de la aparato. La voĉa legado uzas la voĉan sintezon de la retumilo (kelkaj voĉoj povas esti enretaj, ekster la kontrolo de la aplikaĵo). Tio estas statika kontrolo, ne testo sur aparatoj.
- **CPR-metronomo:** jam ekzistis (sono + vibrado, 100–120/min), kune kun la tempigilo por interŝanĝo de savantoj.
- **Ilustraĵoj por pozicioj:** la diagramo de la normala flanka pozicio (§23) kaj la mezurilo de kompresa rapido ekzistas; **pliaj ilustraĵoj por aliaj pozicioj/manovroj: planitaj, ne realigitaj** (ili devus esti desegnitaj kaj validigitaj de fakulo). La pozicioj estas priskribitaj per teksto en iliaj sekcioj; la teksto ne estis modifita.
- **Ekstera validigo (kuracisto, SMURD, Ruĝa Kruco): ne farita.** Tio ne povas esti realigita en kodo; ĝi restas tasko de la aŭtoro.

## 2.4.0: plenumebla senreta kontrolo (2026-10-27)

- La statika senreta kontrolo priskribita en 2.3.9 nun estas **ripetebla testo**: `tests/offline-static.test.mjs` (sen retumilo) skanas `index.html` kaj `sw.js` kaj malsukcesas se ĝi trovas `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dinamikan `import()` en la skriptoj, ajnan eksteran rimedon aŭtomate ŝargitan (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), CSP kiu ne estas `default-src 'none'` / `connect-src 'none'` / nur-haŝa `script-src`, eksteran gastiganton ekster la konata listo de ligiloj kiujn vi mem malfermas, absolutan URL aŭ cross-origin-traktadon en `sw.js`, aŭ mankantan averton "ne validigita de fakulo / vokku 112" en iu el la 8 lingvoj (34 kontroloj; mutacia testo konfirmis ke ĝi kaptas injektitan `fetch`, eksteran stilfolion kaj malstreĉitan CSP).
- **Ĝi kontrolas nur la kodon**; ĝi ne taksas nek ŝanĝas ajnan medicinan enhavon, kaj ne anstataŭas testadon sur realaj aparatoj. La stato restas **eksperimenta**: **PULS ankoraŭ ne estas validigita de kuracistoj, SMURD aŭ la Ruĝa Kruco**.
- **Ankoraŭ planitaj, ne realigitaj:** pliaj ilustraĵoj por aliaj pozicioj/manovroj (ili devus esti desegnitaj kaj validigitaj de fakulo — ne kreitaj ĉi tie); validigo de kuracisto aŭ rajtigita instruisto.

## 2.5.0: dokumenta revizio de la medicina enhavo far AI (2026-10-28)

- **Ne estas validigo.** `docs/REVIZUIRE-MEDICALA.md` komparas la konkretajn medicinajn asertojn de la aplikaĵo kun publikaj gvidlinioj (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/American Red Cross 2024, OMS, WMS 2019, NHS Wales, British Red Cross, British Burn Association, produktaj prospektoj), tabelon post tabelo, kun URL de la fonto, jaro kaj verdikto (konsentas / diferencas / lasita al fakulo / nekontrolita). Ĝin faris Claude (AI) laŭ peto; **ĝi ne estas fakula validigo kaj ne anstataŭas ĝin**. PULS **ne estas** "medicine aprobita" kaj restas **eksperimenta**.
- **Korektitaj (3 klaraj diferencoj, ĉiuj 8 lingvoj):** lavado de mordvundo de besto 5 -> 15 minutoj (OMS); forigita "la du-fingra tekniko restas akceptita por beboj" (AHA/AAP 2025, RCUK 2025); tenodaŭro de la adrenalina aŭto-injektilo 3 s -> 3 s (EpiPen) aŭ 10 s (Jext) (produktaj prospektoj). En fr/it/es/pt/de/hu estis aplikitaj nur la valoroj/forigoj; la frazo "sekvu la instrukciojn sur la aparato" ekzistas nur en ro/en: **por revizio**.
- **Ne ŝanĝitaj:** ĉio ambigua aŭ bezonanta klinikan juĝon (ekz. la tekniko de brustaj puŝoj ĉe sufoko de bebo, levo de la kruroj en ŝoko, dua dozo de adrenalino je 5 kontraŭ 5–15 minutoj, "tabletă necoptă") kaj 33 nekontrolitaj asertoj, listigitaj en la dokumento por fakulo.
- Videbla linio en la hejma paĝo kaj enskribo en la Historio diras: "Enhavo dokumente reviziita de AI kontraŭ ERC 2025, AHA 2025 kaj AHA/American Red Cross 2024; ne validigita de fakulo." La ekzistantaj avertoj ne ŝanĝiĝis.
- Testoj: statika senreta testo 34/34, funkcia aro 52/52 (ili ne taksas medicinan ĝustecon; `axe-core` ne estas instalita, do la aksesebleco-kontroloj de axe ne funkciis).

## 2.5.1: dua dokumenta revizio (2026-10-28)

- **Ankoraŭ ne estas validigo.** La 33 asertoj markitaj "nekontrolitaj" en 2.5.0 estis rekontrolitaj kontraŭ gvidlinioj kaj publikaj fontoj (tabelo kun URL, jaro, verdikto: `docs/REVIZUIRE-MEDICALA.md`). Rezulto: 23 konsentas (kelkaj nur parte aŭ kontraŭ negvidliniaj fontoj), 5 ambiguaj, 5 restas nekontrolitaj, 0 klare diferencas. Neniu ekzistanta cifero estis ŝanĝita.
- **Aldonite:** noto en §4 Sufoko ("post abdomenaj aŭ brustaj puŝoj la persono devus esti ekzamenita de kuracisto"; ERC 2025) kaj la frazo "sekvu la instrukciojn sur la aparato" por la aŭto-injektilo en fr/it/es/pt/de/hu. Ambaŭ en fr/it/es/pt/de/hu estas **maŝinaj tradukoj, reviziendaj**.
- La stato restas **eksperimenta**; la avertoj kaj la linio "reviziita de AI, ne validigita" ne ŝanĝiĝis. La limoj de la legilo estas priskribitaj en la dokumento.
- Testoj: statika senreta testo 34/34, funkcia aro 52/52 (ili ne taksas medicinan ĝustecon; `axe-core` ne estas instalita, do la kontroloj de axe ne funkciis).

## Historio / Ŝanĝolisto

### 2.5.1 — 2026-10-28 (antaŭa: 2.5.0)

Dua dokumenta revizio (AI, ne fakulo): 33 asertoj rekontrolitaj (23 konsentas, 5 ambiguaj, 5 nekontrolitaj, 0 diferencas); aldonita la noto "medicina takso post puŝoj" en §4 kaj la frazo pri la aŭto-injektilo en 6 lingvoj (maŝina tradukado, reviziinda); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 2026-10-28 (antaŭa: 2.4.0)

Dokumenta revizio far AI (ne fakulo): 3 medicinaj korektoj (lavado de mordvundo 15 min; forigita la du-fingra tekniko por beboj; tenado de la aŭto-injektilo 3 s EpiPen / 10 s Jext), linio "reviziita de AI, ne validigita", `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 2026-10-27 (antaŭa: 2.3.9)

Plenumebla statika senreta kontrolo (`tests/offline-static.test.mjs`). Neniu ŝanĝo en la konduto de la aplikaĵo aŭ en la medicina enhavo.

### 2.3.9 — 2026-10-27 (antaŭa: 2.3.8)

Konstanta averta breto "la enhavo ne estas validigita de fakulo; vokku 112"; senreta kontrolo dokumentita. Medicina enhavo neŝanĝita.

### 2.3.7 — 2026-10-23

Revizio: la importo de la urĝa karto nun malakceptas dosierojn pli ol 256 KB kaj ne-objektan JSON (`null`, tabeloj) kaj restarigas la dosierkampon, tiel ke la sama dosiero povas esti reimportata. Medicina enhavo neŝanĝita.

### 2.3.5 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando; tuŝcelaj areoj kaj teksta grando korektitaj.
- 2.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking
- 2.3.3 — 2026-10-22: Aksesebleco: ĝuste unu H1 en la paĝo (la hejma titolo nun estas dua-nivela elemento anoncata kiel nivelo 1; la aspekto ne ŝanĝiĝis). Poŝtelefono: ĉiu teksto altigita al almenaŭ 12 px; la piedaj ligiloj kaj la ŝaltilo "pli malnovaj versioj" havas pli grandan tuŝareon; la URĜAJ butonoj estas almenaŭ 44-48 px altaj.
- 2.3.2 — 2026-10-19: la tuta gvidilo, la testo, la vortaro, la Urĝa reĝimo kaj la voĉa gvidado estas tradukitaj en en, fr, it, es, pt, de, hu (ĉirkaŭ 1 180 novaj ŝlosiloj); en 2.3.2 ankaŭ la paĝa titolo kaj la meta-priskribo sekvas la lingvon. La linio "restas en la rumana" estis forigita. La medicina enhavo bezonas reviziadon de kuracisto aŭ rajtigita instruisto.
- 2.2.0 — 2026-10-14: laŭvola haptika reago por la paŝoj en la Urĝa reĝimo; tutekrana urĝa QR-karto (PNG, presado); korektita QR por supersignoj (UTF-8); fff-kit (Travidebleco + sekurkopio). Medicina enhavo neŝanĝita.

- 2.1.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (medicina enhavo neŝanĝita).

v2.1.3 (11 oktobro 2026):
- Supra breto en poŝtelefono: la butono ☰ nun montras ankaŭ la tekston "Menuo" (antaŭe nur ikonon); la teksto kaŝiĝas sub 340 px.
- Mia urĝa karto: laŭvola ujo "Konservi la karton sur ĉi tiu aparato" (implicite malŝaltita; la datenoj iras nur en la `localStorage` de ĉi tiu retumilo, kun averto por komunaj aparatoj; malmarki forigas la kopion) kaj butono "Forigi la karton". Sen la marko la karto restas nur en memoro, kiel antaŭe; la `.json`-eksporto/importo ne ŝanĝiĝis.
- CSP-haŝoj rekalkulitaj; axe-core = 0 malobservoj ĉe 1280 kaj 360 px.

v2.1.2 (11 oktobro 2026):
- Serĉo en la tuta gvidilo en la flanka breto; la komenca temo sekvas `prefers-color-scheme`; la hero de la unua sekcio havas 16 px-ajn marĝenojn sur ekranoj ≤ 900 px (antaŭe 44 px padding, la teksto restis ~240 px larĝa ĉe 360 px). CSP-haŝo rekalkulita; axe-core = 0 malobservoj ĉe 1280 kaj 360 px, en ambaŭ temoj.

v2.1.1 (11 oktobro 2026):
- Flankaj marĝenoj de 16 px sur ekranoj ≤ 900 px (antaŭe 44 px, kio mallarĝigis la tekston ĉe 360 px).
- Aksesebleco: la supra breto estas `<header>`, la piedaj titoloj estas h2 (ĝusta ordo); axe-core = 0 malobservoj ĉe 1280 kaj 360 px.
- Aldonita CSP-politiko (`<meta>`): skriptoj nur per haŝo, `connect-src 'none'`.
- La licenco restas nedeklarita (decido de la aŭtoro).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

PULS estas gvidilo pri unua helpo en 8 lingvoj en unu sola HTML-dosiero: 32 sekcioj, voĉe gvidata Urĝa reĝimo, CPR-metronomo, turniketa tempigilo, urĝa karto kun loka QR-kodo, START-triaĝo kaj urĝa signalado. Neniuj fetch-vokoj; localStorage nur se vi elektas konservi la urĝan karton sur la aparato; la butonoj de mapo/hospitalo malfermas eksterajn servojn nur per alklako. Eduka enhavo, ne anstataŭo de atestita trejnado aŭ de voko al la urĝa numero.
