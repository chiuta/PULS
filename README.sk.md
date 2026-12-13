# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.7.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** experimentálny (lekársky obsah nebol overený odborníkom) · **Offline:** úplne po prvom načítaní; mapy/poloha vyžadujú internet

Jazyky rozhrania: **rumunčina, angličtina, francúzština, taliančina, španielčina, portugalčina (PT), nemčina, maďarčina**

Kompletný sprievodca prvou pomocou v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/PULS/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

PULS (v2.3.2 v aplikácii, aktualizovaný 19. 10. 2026; lekársky obsah bol naposledy skontrolovaný 6. 8. 2026 a klinicky nebol znovu overený) je sprievodca prvou pomocou v 8 jazykoch s 32 sekciami a „Núdzovým režimom“, ktorý vás krok za krokom, hlasom, vedie jednotlivými úkonmi. Obsah je vyhlásený za vzdelávací, spracovaný autorom na základe usmernení ERC, AHA/ILCOR a WHO, **bez klinického overenia oprávneným inštruktorom alebo lekárom**, a **nenahrádza** oprávnený kurz, lekársku radu ani odborný zásah; v skutočnej núdzi volajte 112.

**Jazyky:** celý sprievodca (kroky, odseky, poznámky, test s približne 96 otázkami, slovník pojmov, kroky Núdzového režimu a hlasové vedenie, história, vylúčenie zodpovednosti), ako aj názov a popis stránky sú dostupné v 8 jazykoch; exportovaný text núdzovej karty (QR/PNG/tlač), skopírovaný súhrn triáže, údaje, ktoré zadáte (vrátane riadkov „Alergie:/Lieky:“ a vlastnej správy) a vlastné mená (TelVerde, 112, SMURD) zostávajú nezmenené. Preklady sú automatické a neoverené rodenými hovorcami; **všetok preložený lekársky obsah (KPR/AED, dusenie, krvácanie/škrtidlo, šok, anafylaxia, mozgová príhoda, srdcový infarkt, záchvaty, hypoglykémia, podchladenie, popáleniny, otrava, úraz, pediatria, psychologická prvá pomoc, test, slovník pojmov, Núdzový režim) potrebuje kontrolu lekárom alebo oprávneným inštruktorom**, najmä dávky a trvanie (aspirín 300 mg, 20 min chladenia, 15 – 20 min preplachovania oka, 5 – 6 cm, 100 – 120/min); zdroj má „tabletă necoptă“ preložené ako „uncoated“ (bez obalu), pravdepodobne chyba, ktorú treba overiť. Aplikácia nenahrádza kurz ani volanie na 112.

## Funkcie

- **Sekcie (§0 – §31):** posúdenie situácie, ako volať 112, KPR a AED, dusenie, krvácanie a škrtidlo, šok, anafylaxia, mozgová príhoda, srdcový infarkt, záchvaty, hypoglykémia, podchladenie, úpal, utopenie, otrava, popáleniny, zásah elektrickým prúdom, zlomeniny, poranenia hlavy, rany, poranenia oka, uštipnutia a poštípanie, stabilizovaná poloha, lekárnička, moja núdzová karta, triáž, núdzová signalizácia, prvá pomoc deťom a psychologická prvá pomoc, test vedomostí, slovník pojmov A – Z.
- **🆘 NÚDZA TERAZ:** riadený režim s krokmi a syntézou reči (speechSynthesis prehliadača, ak je k dispozícii).
- Metronóm KPR so zvukom a vibráciou, časovač striedania záchranárov, spätná väzba o rytme z akcelerometra, časovač škrtidla.
- Moja núdzová karta (krvná skupina, alergie, ochorenia, lieky, kontakt) s exportom/importom `.json` a lokálnym generovaním QR kódu; údaje prispôsobujú upozornenia v Núdzovom režime.
- Triáž START so zoznamom postihnutých, núdzová signalizácia (siréna, SOS Morseovou abecedou, stroboskop, blesk tam, kde je podporovaný), aktivácia Núdzového režimu zatrasením telefónu (DeviceMotion).
- Tlačidlá „Volať 112“, „Odoslať moju polohu“ (geolokácia + Web Share), „Najbližšia nemocnica“.
- **Hľadanie v sprievodcovi** (bočný panel): prehľadáva celý text 32 sekcií, bez diakritiky (napr. „garou“, „musc“), filtruje ponuku; Enter otvorí najlepšie zodpovedajúcu sekciu, Esc vymaže pole.
- Test vedomostí (najviac desať otázok v jednom kole), nočná/denná téma (pri prvom otvorení sa riadi systémovým nastavením „svetlý/tmavý“), tlač aktuálnej sekcie, tlačidlo „Nahlásiť chybu“ (mailto).

## Novinky (v2.2.0, 14. októbra 2026)

**Lekársky obsah (32 sekcií, kroky v Núdzovom režime, hodnoty a upozornenia) sa nezmenil**; automaticky overené: text sekcií je totožný s textom vo v2.1.4, okrem jedného tlačidla pridaného v §25.

### Haptická spätná väzba
- Krátke, odlišné vibrácie pri akciách rozhrania v Núdzovom režime: otvorenie, výber situácie, ďalší krok, predchádzajúci krok, posledný krok, „Posádka dorazila“ a stlačenie „Volať 112“. Prepínač v ľavom menu a v paneli Núdzového režimu (📳); voľba sa uchováva v `localStorage` (kľúč `puls-haptic-v1`). Predvolene zapnuté všade, kde prehliadač ponúka `navigator.vibrate`; bez tohto API sú prepínače skryté.
- Existujúce **funkčné** vibrácie (metronóm KPR, signalizácia SOS, upozornenia časovačov) na tomto prepínači nezávisia a zostali nezmenené.
- **Obmedzenie:** iOS/Safari neponúka Vibration API, takže tam nie je nič cítiť; na niektorých telefónoch je vibrácia vypnutá v nastaveniach systému.

### Celoobrazovková núdzová QR karta
- Tlačidlo „QR karta na celú obrazovku“ (v §25) otvorí dialóg s veľkým QR kódom (so 4-modulovou tichou zónou, ako vyžadujú čítačky) a textom karty pod ním, aby sa dala prečítať aj bez skenovania; dá sa otvoriť aj z obrazovky „Posádka dorazila“. Kým je dialóg otvorený, obrazovka zostáva zapnutá (tam, kde existuje `Wake Lock`). Možnosti: uložiť ako PNG a vytlačiť (iba kartu).
- **Oprava:** kódovanie QR používalo Latin-1, takže rumunské diakritické znaky (ă, ș, ț) sa v generovanom kóde poškodzovali; text sa teraz kóduje v UTF-8 (overené dekódovaním externou čítačkou). Malý kód na stránke má teraz tiež tichú zónu a väčšiu veľkosť.
- **Súkromie:** kód a PNG obsahujú údaje karty **ako čistý text**; kto obrázok naskenuje, prečíta ich. So súborom zaobchádzajte ako s osobným lekárskym dokumentom. Nič neopúšťa prehliadač.
- **Obmedzenie:** nie je zaručené, že každé zariadenie kód prečíta; kapacita QR je obmedzená (veľmi dlhé polia ju môžu prekročiť a aplikácia zobrazí správu).

### Transparentnosť a záloha (fff-kit)

Jedno kliknutie (alebo Enter) na zobrazenú verziu (`v 2.2.0 · 2026-10-14`) otvorí dialóg „Transparentnosť“: deklarované sieťové hostiteľské servery (0 externých požiadaviek), kľúče lokálneho úložiska s veľkosťami, použité API, veľkosť a SHA-256 súboru (s overovačom pre stiahnutý súbor) a **záloha** údajov aplikácie do súboru `.fff.json` (voliteľne zašifrovaná heslom, AES-GCM 256 / PBKDF2; heslo sa nedá obnoviť), import s potvrdením a odstránenie údajov aplikácie. Súprava (`fff-kit`, moduly: core, label, bundle) je vložená do `index.html`, nevykonáva žiadne sieťové požiadavky a nemení existujúce údaje; bez nej aplikácia funguje rovnako. Poznámka: záloha súpravy obsahuje, ak ste zaškrtli uchovávanie na zariadení, **aj vašu núdzovú kartu** (`puls-card-v1`, osobné zdravotné údaje). Ak sa súbor bude ukladať alebo posielať, použite možnosť „Exportovať zašifrované“. Texty súpravy sú v 8 jazykoch (ro, en, fr, it, es, pt, hu, de); **preklady fr/it/es/pt/hu/de sú strojové a neoverené rodenými hovorcami**. Vlastné rozhranie a obsah aplikácie sú tiež dostupné v 8 jazykoch (pozri poznámku o jazykoch pri začiatku); preklady obsahu sú automatické a neoverené rodenými hovorcami.

## Používateľská príručka

1. Otvorte stránku; pohybujte sa v ľavom menu (alebo cez ☰ na mobile).
2. V núdzi stlačte **🆘 NÚDZA TERAZ**, vyberte situáciu a postupujte podľa krokov („Ďalší krok →“, „← Späť“). Tlačidlo „📞 VOLAŤ 112 TERAZ“ spustí hovor. `Esc` zatvorí režim.
3. Pri KPR otvorte §3 a spustite metronóm (zvuk/vibrácia); postupujte podľa pokynov na obrazovke.
4. V §2 „📍 Odoslať moju polohu“ požiada o povolenie polohy; „🏥 Najbližšia nemocnica“ otvorí mapu telefónu.
5. Vyplňte „Moju núdzovú kartu“ (§25), kým ste pokojní; „💾 Exportovať (.json)“ kartu uloží, „📂 Importovať“ ju obnoví, „▦ Vytvoriť QR kód“ vytvorí kód čitateľný ľubovoľnou čítačkou QR.
6. Tému zmeníte tlačidlom „☾ Noc“ / „☀ Deň“; „🖨️ Vytlačiť aktuálnu sekciu“ vytlačí sekciu.
7. Precvičujte si v §30 Test vedomostí; pojmy hľadajte v §31 Slovník pojmov.

## Súkromie a sieť

- **Lokálne úložisko:** jediné použitie `localStorage` (kľúč `puls-card-v1`) je voliteľná kópia núdzovej karty, aktívna iba ak zaškrtnete „Uchovať kartu na tomto zariadení“; bez zaškrtnutia zostáva karta iba v pamäti stránky (exportujte ju do súboru, aby ste o ňu neprišli). Žiadne volania IndexedDB.
- **Lokálne úložisko (doplnok v2.2.0):** kľúč `puls-haptic-v1` uchováva iba voľbu haptickej spätnej väzby (`0`/`1`).
- **Sieť:** neexistuje žiadny `fetch` ani zdroj načítaný z iných stránok; knižnica QR je zahrnutá v súbore. Jediné výstupy zo stránky sú odkazy/akcie vyvolané používateľom: Mapy Google (`maps.google.com`, `google.com/maps`) pre nemocnicu/lekáreň a zdieľanú polohu, hovor `tel:112`, `mailto:`, ako aj odkazy na zdroje (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- Aplikácia vyhlasuje: žiadne cookies, žiadna analytika.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači; sprievodca funguje bez internetu. Pripojenie a aplikácie zariadenia potrebujú iba tlačidlá máp/nemocnice a zdieľanie polohy.

## Licencia

MIT — pozri súbor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Knižnice tretích strán zahrnuté v súbore si ponechávajú vlastné licencie (napríklad generátor QR kódov od Kazuhika Arase, MIT).

## Audit

Audit: 10. 10. 2026 — overené pomocou Playwright a axe-core (WCAG 2.1 AA, obe témy); overené v kóde: žiadny `fetch`, žiadny `localStorage`. Opravené: menu/rozloženie pre úzke obrazovky (chýbali pravidlá CSS pre ☰), farebný kontrast. Lekársky obsah bol iba skontrolovaný, nie klinicky overený — na overenie požiadajte o stanovisko oprávneného odborníka/inštruktora.

## Upozornenie, offline kontrola a čo chýba (27. 10. 2026)

- **Trvalé upozornenie v aplikácii (2.3.9):** viditeľný pruh vo všetkých sekciách a riadok v Núdzovom režime uvádzajú, že „obsah nebol overený odborníkom (lekárom alebo oprávneným inštruktorom) — vzdelávacie informácie; v núdzi volajte 112“, s odkazom `tel:112`. Lekársky text **nebol upravený**. **PULS nie je overený lekármi, SMURD ani Červeným krížom** a netvrdí to; overenie lekárom alebo oprávneným inštruktorom zostáva prioritou a **nebolo vykonané**.
- **Offline kontrola (statická, 27. 10. 2026):** `index.html` neobsahuje `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, ani `<script>`/`<link>`/`<img>` smerujúce na externé adresy; CSP má `connect-src 'none'`. Jediné externé adresy sú odkazy, ktoré otvárate sami (zdroje: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Mapy Google; `tel:`/`mailto:`) a licenčné komentáre knižnice QR. **Záver:** sprievodca, metronóm KPR, test a Núdzový režim fungujú po prvom načítaní (service worker) úplne offline; internet a aplikácie zariadenia potrebujú iba tlačidlá máp/nemocnice a zdieľanie polohy. Hlasové čítanie používa syntézu reči prehliadača (niektoré hlasy môžu byť online, mimo kontroly aplikácie). Ide o statickú kontrolu, nie test na zariadeniach.
- **Metronóm KPR:** už existoval (zvuk + vibrácia, 100 – 120/min) spolu s časovačom striedania záchranárov.
- **Ilustrácie polôh:** schéma stabilizovanej polohy (§23) a ukazovateľ frekvencie kompresií existujú; **ďalšie ilustrácie iných polôh/úkonov: plánované, nerealizované** (museli by byť nakreslené a overené odborníkom). Polohy sú opísané textom v príslušných sekciách; text nebol upravený.
- **Externé overenie (lekár, SMURD, Červený kríž): nevykonané.** Toto sa nedá implementovať v kóde; zostáva to úlohou autora.

## 2.4.0: spustiteľná offline kontrola (27. 10. 2026)

- Statická offline kontrola opísaná v 2.3.9 je teraz **opakovateľný test**: `tests/offline-static.test.mjs` (bez prehliadača) prehľadáva `index.html` a `sw.js` a zlyhá, ak nájde `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dynamický `import()` v skriptoch, akýkoľvek automaticky načítaný externý zdroj (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), CSP, ktoré nie je `default-src 'none'` / `connect-src 'none'` / `script-src` iba s hashmi, externého hostiteľa mimo známeho zoznamu odkazov, ktoré otvárate sami, absolútnu URL alebo spracovanie cross-origin v `sw.js`, alebo chýbajúce upozornenie „neoverené odborníkom / volajte 112“ v ktoromkoľvek z 8 jazykov (34 kontrol; mutačný test potvrdil, že zachytí vložený `fetch`, externú šablónu štýlov a uvoľnené CSP).
- **Kontroluje iba kód**; nehodnotí ani nemení žiadny lekársky obsah a nenahrádza testovanie na reálnych zariadeniach. Stav zostáva **experimentálny**: **PULS stále nie je overený lekármi, SMURD ani Červeným krížom**.
- **Stále plánované, nerealizované:** ďalšie ilustrácie iných polôh/úkonov (museli by byť nakreslené a overené odborníkom — tu nevytvorené); overenie lekárom alebo oprávneným inštruktorom.

## 2.5.0: dokumentárna revízia lekárskeho obsahu umelou inteligenciou (28. 10. 2026)

- **Nejde o overenie.** `docs/REVIZUIRE-MEDICALA.md` porovnáva konkrétne lekárske tvrdenia aplikácie s verejnými usmerneniami (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/American Red Cross 2024, WHO, WMS 2019, NHS Wales, British Red Cross, British Burn Association, príbalové letáky výrobkov), tabuľku po tabuľke, s URL zdroja, rokom a verdiktom (súhlasí / líši sa / ponechané odborníkovi / neoverené). Vykonal ju Claude (AI) na požiadanie; **nejde o odborné overenie a nenahrádza ho**. PULS **nie je** „lekársky schválený“ a zostáva **experimentálny**.
- **Opravené (3 jasné nezrovnalosti, všetkých 8 jazykov):** umývanie rany po uštipnutí zvieraťom 5 -> 15 minút (WHO); odstránené „technika dvoch prstov zostáva u dojčiat akceptovaná“ (AHA/AAP 2025, RCUK 2025); doba pridržania autoinjektora adrenalínu 3 s -> 3 s (EpiPen) alebo 10 s (Jext) (príbalové letáky). V fr/it/es/pt/de/hu boli použité iba hodnoty/vypustenia; veta „postupujte podľa pokynov na zariadení“ existuje iba v ro/en: **na kontrolu**.
- **Nezmenené:** všetko nejednoznačné alebo vyžadujúce klinický úsudok (napr. technika stlačení hrudníka pri dusení dojčaťa, zdvihnutie nôh pri šoku, druhá dávka adrenalínu po 5 vs 5 – 15 minútach, „tabletă necoptă“) a 33 neoverených tvrdení, uvedených v dokumente pre odborníka.
- Na domovskej stránke a v Histórii je viditeľný riadok: „Obsah dokumentárne skontrolovaný AI voči ERC 2025, AHA 2025 a AHA/American Red Cross 2024; nebol overený odborníkom.“ Existujúce upozornenia sú nezmenené.
- Testy: statický offline test 34/34, funkčná sada 52/52 (nehodnotia lekársku správnosť); `axe-core` nie je nainštalovaný, takže kontroly prístupnosti axe sa nespustili.

## 2.5.1: druhá dokumentárna revízia (28. 10. 2026)

- **Stále nejde o overenie.** 33 tvrdení označených v 2.5.0 ako „neoverené“ bolo znovu skontrolovaných voči usmerneniam a verejným zdrojom (tabuľka s URL, rokom, verdiktom: `docs/REVIZUIRE-MEDICALA.md`). Výsledok: 23 súhlasí (niektoré iba čiastočne alebo voči zdrojom, ktoré nie sú usmerneniami), 5 nejednoznačných, 5 zostáva neoverených, 0 sa jasne líši. Žiadna existujúca hodnota nebola zmenená.
- **Pridané:** poznámka v §4 Dusenie („po brušných alebo hrudných stlačeniach má osobu vyšetriť lekár“; ERC 2025) a formulácia „postupujte podľa pokynov na zariadení“ pre autoinjektor vo fr/it/es/pt/de/hu. Obe vo fr/it/es/pt/de/hu sú **strojové preklady, na kontrolu**.
- Stav zostáva **experimentálny**; upozornenia a riadok „skontrolované AI, neoverené“ sú nezmenené. Obmedzenia čítacieho nástroja sú opísané v dokumente.
- Testy: statický offline test 34/34, funkčná sada 52/52 (nehodnotia lekársku správnosť); `axe-core` nie je nainštalovaný, takže kontroly axe sa nespustili.

## História / Zoznam zmien

### 2.5.1 — 28. 10. 2026 (predchádzajúca: 2.5.0)

Druhá dokumentárna revízia (AI, nie odborník): znovu skontrolovaných 33 tvrdení (23 súhlasí, 5 nejednoznačných, 5 neoverených, 0 sa líši); pridaná poznámka „lekárske vyšetrenie po stlačeniach“ v §4 a formulácia pre autoinjektor v 6 jazykoch (strojový preklad, na kontrolu); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 28. 10. 2026 (predchádzajúca: 2.4.0)

Dokumentárna revízia umelou inteligenciou (nie odborníkom): 3 lekárske opravy (umývanie rany po uštipnutí zvieraťom 15 min; odstránená technika dvoch prstov u dojčiat; pridržanie autoinjektora 3 s EpiPen / 10 s Jext), riadok „skontrolované AI, neoverené“, `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 27. 10. 2026 (predchádzajúca: 2.3.9)

Spustiteľná statická offline kontrola (`tests/offline-static.test.mjs`). Žiadna zmena správania aplikácie ani lekárskeho obsahu.

### 2.3.9 — 27. 10. 2026 (predchádzajúca: 2.3.8)

Trvalý pruh s upozornením „obsah neoverený odborníkom; volajte 112“; zdokumentovaná offline kontrola. Lekársky obsah nezmenený.

### 2.3.7 — 23. 10. 2026

Audit: import núdzovej karty teraz odmieta súbory nad 256 KB a JSON, ktorý nie je objektom (`null`, polia), a vynuluje pole súboru, takže ten istý súbor možno importovať znova. Lekársky obsah nezmenený.

### 2.3.5 — 22. 10. 2026

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.
- 2.3.4 — 22. 10. 2026: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 2.3.3 — 22. 10. 2026: Prístupnosť: presne jeden H1 na stránke (domovský nadpis je teraz prvok úrovne 2 ohlasovaný ako úroveň 1; vzhľad sa nezmenil). Mobil: všetok text zväčšený najmenej na 12 px; odkazy v pätičke a prepínač „starších verzií“ majú väčšiu plochu ťuknutia; tlačidlá NÚDZA sú vysoké najmenej 44 – 48 px.
- 2.3.2 — 19. 10. 2026: celý sprievodca, test, slovník pojmov, Núdzový režim a hlasové vedenie sú preložené do en, fr, it, es, pt, de, hu (približne 1 180 nových kľúčov); v 2.3.2 sa aj názov stránky a meta popis riadia jazykom. Riadok „zostáva v rumunčine“ bol odstránený. Lekársky obsah potrebuje kontrolu lekárom alebo oprávneným inštruktorom.
- 2.2.0 — 14. 10. 2026: voliteľná haptická spätná väzba pre kroky v Núdzovom režime; núdzová QR karta na celú obrazovku (PNG, tlač); opravený QR pre diakritiku (UTF-8); fff-kit (Transparentnosť + záloha). Lekársky obsah nezmenený.

- 2.1.4 — 12. 10. 2026: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (lekársky obsah nezmenený).

v2.1.3 (11. októbra 2026):
- Horný panel na mobile: tlačidlo ☰ teraz zobrazuje aj text „Menu“ (predtým iba ikonu); text sa pod 340 px skrýva.
- Moja núdzová karta: voliteľné políčko „Uchovať kartu na tomto zariadení“ (predvolene vypnuté; údaje idú iba do `localStorage` tohto prehliadača, s upozornením pre zdieľané zariadenia; odškrtnutím sa kópia odstráni) a tlačidlo „Odstrániť kartu“. Bez zaškrtnutia zostáva karta iba v pamäti, ako predtým; export/import `.json` je nezmenený.
- Hashe CSP prepočítané; axe-core = 0 porušení pri 1280 a 360 px.

v2.1.2 (11. októbra 2026):
- Hľadanie v celom sprievodcovi v bočnom paneli; úvodná téma sleduje `prefers-color-scheme`; hero prvej sekcie má okraje 16 px na obrazovkách ≤ 900 px (predtým 44 px odsadenia, text zostával široký ~240 px pri 360 px). Hash CSP prepočítaný; axe-core = 0 porušení pri 1280 a 360 px, v oboch témach.

v2.1.1 (11. októbra 2026):
- Bočné okraje 16 px na obrazovkách ≤ 900 px (predtým 44 px, čo zužovalo text pri 360 px).
- Prístupnosť: horný panel je `<header>`, nadpisy pätičky sú h2 (správne poradie); axe-core = 0 porušení pri 1280 a 360 px.
- Pridaná politika CSP (`<meta>`): skripty iba podľa hashu, `connect-src 'none'`.
- Licencia zostáva nedeklarovaná (rozhodnutie autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

PULS je 8-jazyčný sprievodca prvou pomocou v jedinom súbore HTML: 32 sekcií, hlasom vedený Núdzový režim, metronóm KPR, časovač škrtidla, núdzová karta s lokálnym QR kódom, triáž START a núdzová signalizácia. Žiadne volania fetch; localStorage iba ak sa rozhodnete uchovať núdzovú kartu v zariadení; tlačidlá máp/nemocnice otvárajú externé služby iba po kliknutí. Vzdelávací obsah, nie náhrada certifikovaného školenia ani volania tiesňovej linky.
