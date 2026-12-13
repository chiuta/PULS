# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.7.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** experimentální (lékařský obsah nebyl ověřen odborníkem) · **Offline:** kompletní po prvním načtení; mapy/poloha vyžadují internet

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletní průvodce první pomocí v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/PULS/

![Snímek obrazovky](screenshot.en.png)

## Co to je

PULS (v2.3.2 v aplikaci, aktualizováno 19. 10. 2026; lékařský obsah byl naposledy zkontrolován 6. 8. 2026 a klinicky nebyl znovu ověřen) je průvodce první pomocí v 8 jazycích, s 32 oddíly a „Nouzovým režimem“, který vás krok za krokem a hlasem provede jednotlivými úkony. Obsah je prohlášen za vzdělávací, zpracoval jej autor na základě doporučení ERC, AHA/ILCOR a WHO, **bez klinického ověření oprávněným instruktorem nebo lékařem**, a **nenahrazuje** akreditovaný kurz, lékařskou radu ani odborný zásah; v případě skutečné nouze volejte 112.

**Jazyky:** celý průvodce (kroky, odstavce, poznámky, test s přibližně 96 otázkami, slovníček, kroky Nouzového režimu a hlasové vedení, historie, upozornění), stejně jako titulek a popis stránky jsou k dispozici v 8 jazycích; exportovaný text nouzové karty (QR/PNG/tisk), zkopírované shrnutí třídění, údaje, které zadáte (včetně řádků „Alergie:/Léky:“ a vlastní zprávy) a vlastní jména (TelVerde, 112, SMURD) zůstávají beze změny. Překlady jsou automatické a nebyly ověřeny rodilými mluvčími; **veškerý přeložený lékařský obsah (KPR/AED, dušení, krvácení/škrtidlo, šok, anafylaxe, mrtvice, infarkt, záchvaty, hypoglykemie, podchlazení, popáleniny, otravy, úrazy, pediatrie, psychická první pomoc, test, slovníček, Nouzový režim) vyžaduje kontrolu lékařem nebo oprávněným instruktorem**, zejména dávky a časy (aspirin 300 mg, chlazení 20 min, vyplachování očí 15–20 min, 5–6 cm, 100–120/min); ve zdroji je „tabletă necoptă“ přeloženo jako „uncoated“, pravděpodobně chyba, kterou je třeba ověřit. Aplikace nenahrazuje kurz ani volání na 112.

## Funkce

- **Oddíly (§0–§31):** posouzení situace, jak volat 112, KPR a AED, dušení, krvácení a škrtidlo, šok, anafylaxe, mrtvice, infarkt, záchvaty, hypoglykemie, podchlazení, úpal, utonutí, otravy, popáleniny, úraz elektřinou, zlomeniny, poranění hlavy, rány, poranění očí, kousnutí a bodnutí, stabilizovaná poloha, lékárnička, moje nouzová karta, třídění, nouzová signalizace, pediatrická a psychická první pomoc, test znalostí, glosář A–Z.
- **🆘 NOUZE HNED:** vedený režim s kroky a syntézou řeči (speechSynthesis prohlížeče, pokud je k dispozici).
- Metronom pro KPR se zvukem a vibracemi, časovač střídání zachránců, zpětná vazba k rytmu z akcelerometru, časovač škrtidla.
- Moje nouzová karta (krevní skupina, alergie, onemocnění, léky, kontakt) s exportem/importem `.json` a lokálním generováním QR kódu; údaje přizpůsobují upozornění v Nouzovém režimu.
- Třídění START se seznamem postižených, nouzová signalizace (siréna, SOS morseovkou, stroboskop, blesk tam, kde je podporován), aktivace Nouzového režimu zatřesením telefonu (DeviceMotion).
- Tlačítka „Volat 112“, „Odeslat moji polohu“ (geolokace + Web Share), „Nejbližší nemocnice“.
- **Hledání v průvodci** (postranní panel): prohledává celý text 32 oddílů, bez diakritiky (např. „garou“, „musc“), filtruje nabídku; Enter otevře nejlépe odpovídající oddíl, Esc vymaže pole.
- Test znalostí (nejvýše deset otázek v kole), noční/denní motiv (při prvním otevření se řídí systémovým nastavením „světlý/tmavý“), tisk aktuálního oddílu, tlačítko „Nahlásit chybu“ (mailto).

## Nové funkce (v2.2.0, 14. října 2026)

**Lékařský obsah (32 oddílů, kroky v Nouzovém režimu, hodnoty a upozornění) se nezměnil**; ověřeno automaticky: text oddílů je shodný s textem ve v2.1.4, kromě jednoho tlačítka přidaného v §25.

### Haptická odezva
- Krátké, rozlišitelné vibrace při akcích v rozhraní Nouzového režimu: otevření, volba situace, další krok, předchozí krok, poslední krok, „Posádka dorazila“ a stisk „Volat 112“. Přepínač v levé nabídce a v liště Nouzového režimu (📳); volba se uchovává v `localStorage` (klíč `puls-haptic-v1`). Ve výchozím stavu zapnuto všude, kde prohlížeč nabízí `navigator.vibrate`; bez tohoto API jsou přepínače skryty.
- Stávající **funkční** vibrace (metronom KPR, signalizace SOS, upozornění časovačů) na tomto přepínači nezávisejí a zůstaly beze změny.
- **Omezení:** iOS/Safari nenabízí Vibration API, takže tam nic nepocítíte; na některých telefonech je vibrace vypnutá v nastavení systému.

### Celoobrazovková nouzová QR karta
- Tlačítko „QR karta na celou obrazovku“ (v §25) otevře dialog s velkým QR kódem (s tichou zónou 4 modulů, jak vyžadují čtečky) a pod ním s textem karty, aby bylo možné číst i bez skenování; lze jej otevřít také z obrazovky „Posádka dorazila“. Dokud je dialog otevřený, ponecháváme obrazovku rozsvícenou (tam, kde existuje `Wake Lock`). Možnosti: uložit jako PNG a tisk (pouze karta).
- **Oprava:** kódování QR používalo Latin-1, takže rumunská diakritika (ă, ș, ț) se ve vygenerovaném kódu poškozovala; text je nyní kódován jako UTF-8 (ověřeno dekódováním externí čtečkou). Také malý kód na stránce má nyní tichou zónu a větší velikost.
- **Soukromí:** kód i PNG obsahují údaje karty **v čitelné podobě**; kdokoli, kdo obrázek naskenuje, je přečte. Se souborem zacházejte jako s osobním lékařským dokumentem. Nic neopouští prohlížeč.
- **Omezení:** neexistuje záruka, že kód přečte každé zařízení; kapacita QR je omezená (velmi dlouhá pole mohou kapacitu překročit a aplikace zobrazí zprávu).

### Transparentnost a záloha (fff-kit)

Jedno kliknutí (nebo Enter) na zobrazenou verzi (`v 2.2.0 · 2026-10-14`) otevře dialog „Transparentnost“: deklarované síťové hostitele (0 externích požadavků), klíče lokálního úložiště s velikostmi, použitá API, velikost a SHA-256 souboru (s ověřovačem pro stažený soubor) a **zálohu** dat aplikace do souboru `.fff.json` (volitelně šifrovanou heslem, AES-GCM 256 / PBKDF2; heslo nelze obnovit), import s potvrzením a smazání dat aplikace. Sada (`fff-kit`, moduly: core, label, bundle) je vložena do `index.html`, nevytváří žádné síťové požadavky a nemění existující data; bez ní aplikace funguje stejně. Pozor: záloha sady obsahuje, pokud jste zaškrtli ponechání na zařízení, **i vaši nouzovou kartu** (`puls-card-v1`, osobní zdravotní údaje). Pokud bude soubor uložen nebo odeslán, použijte volbu „Exportovat šifrovaně“. Texty sady jsou v 8 jazycích (ro, en, fr, it, es, pt, hu, de); **překlady fr/it/es/pt/hu/de jsou strojové a nebyly ověřeny rodilými mluvčími**. Také vlastní rozhraní a obsah aplikace jsou k dispozici v 8 jazycích (viz poznámka o jazycích na začátku); překlady obsahu jsou automatické a nebyly ověřeny rodilými mluvčími.

## Uživatelská příručka

1. Otevřete stránku; pohybujte se pomocí levé nabídky (na mobilu ☰).
2. V nouzi stiskněte **🆘 NOUZE HNED**, zvolte situaci a postupujte podle kroků („Další krok →“, „← Zpět“). Tlačítko „📞 VOLAT 112 HNED“ zahájí hovor. `Esc` režim zavře.
3. Pro KPR otevřete §3 a spusťte metronom (zvuk/vibrace); postupujte podle pokynů na obrazovce.
4. V §2 tlačítko „📍 Odeslat moji polohu“ požádá o oprávnění k poloze; „🏥 Nejbližší nemocnice“ otevře mapu telefonu.
5. „Moji nouzovou kartu“ (§25) vyplňte, dokud jste v klidu; „💾 Exportovat (.json)“ kartu uloží, „📂 Importovat“ ji obnoví, „▦ Vytvořit QR kód“ vytvoří kód čitelný libovolnou čtečkou QR.
6. Motiv změníte tlačítky „☾ Noc“ / „☀ Den“; „🖨️ Vytisknout aktuální oddíl“ oddíl vytiskne.
7. Procvičujte se v §30 Test znalostí; pojmy hledejte v §31 Glosář.

## Soukromí a síť

- **Lokální úložiště:** jediné použití `localStorage` (klíč `puls-card-v1`) je volitelná kopie nouzové karty, aktivní pouze pokud zaškrtnete „Ponechat kartu na tomto zařízení“; bez zaškrtnutí zůstává karta pouze v paměti stránky (exportujte ji do souboru, abyste o ni nepřišli). Žádná volání IndexedDB.
- **Lokální úložiště (doplněno ve v2.2.0):** klíč `puls-haptic-v1` ukládá pouze volbu haptické odezvy (`0`/`1`).
- **Síť:** nepoužívá se `fetch` ani žádný zdroj načítaný z jiných webů; knihovna QR je součástí souboru. Jediné výstupy ze stránky jsou odkazy/akce vyvolané uživatelem: Google Maps (`maps.google.com`, `google.com/maps`) pro nemocnici/lékárnu a sdílenou polohu, hovor `tel:112`, `mailto:`, a dále odkazy na zdroje (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- Aplikace prohlašuje: žádné cookies, žádná analytika.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; průvodce funguje bez internetu. Připojení a aplikace zařízení vyžadují pouze tlačítka mapy/nemocnice a sdílení polohy.

## Licence

MIT — viz soubor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Knihovny třetích stran zahrnuté v souboru si zachovávají vlastní licence (například generátor QR kódů od Kazuhiko Arase, MIT).

## Audit

Audit: 10. 10. 2026 — ověřeno pomocí Playwright a axe-core (WCAG 2.1 AA, oba motivy); ověřeno v kódu: žádný `fetch`, žádný `localStorage`. Opraveno: nabídka/rozvržení pro úzké obrazovky (chyběla pravidla CSS pro ☰), barevný kontrast. Lékařský obsah byl pouze zkontrolován, klinicky neověřen — pro ověření požádejte o stanovisko oprávněného odborníka/instruktora.

## Upozornění, offline kontrola a co chybí (27. 10. 2026)

- **Trvalé upozornění v aplikaci (2.3.9):** viditelná lišta ve všech oddílech a řádek v Nouzovém režimu uvádějí, že „obsah nebyl ověřen odborníkem (lékařem nebo oprávněným instruktorem) — vzdělávací informace; v případě nouze volejte 112“, s odkazem `tel:112`. Lékařský text **nebyl upraven**. **PULS nebyl ověřen lékaři, SMURD ani Červeným křížem** a netvrdí to; ověření lékařem nebo oprávněným instruktorem zůstává prioritou a **nebylo provedeno**.
- **Offline kontrola (statická, 27. 10. 2026):** `index.html` neobsahuje `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, ani `<script>`/`<link>`/`<img>` odkazující na externí adresy; CSP má `connect-src 'none'`. Jediné externí adresy jsou odkazy, které otevíráte sami (zdroje: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) a licenční komentáře knihovny QR. **Závěr:** průvodce, metronom KPR, test a Nouzový režim po prvním načtení (service worker) fungují zcela offline; internet a aplikace zařízení vyžadují pouze tlačítka mapy/nemocnice a sdílení polohy. Hlasové čtení používá syntézu řeči prohlížeče (některé hlasy mohou být online, mimo kontrolu aplikace). Jde o statickou kontrolu, nikoli o test na zařízeních.
- **Metronom KPR:** již existoval (zvuk + vibrace, 100–120/min), spolu s časovačem střídání zachránců.
- **Ilustrace poloh:** schéma stabilizované polohy (§23) a ukazatel frekvence kompresí existují; **další ilustrace pro jiné polohy/úkony: plánováno, neimplementováno** (musely by být nakresleny a ověřeny odborníkem). Polohy jsou ve svých oddílech popsány textem; text nebyl upraven.
- **Externí ověření (lékař, SMURD, Červený kříž): neprovedeno.** Toto nelze implementovat v kódu; zůstává to úkolem autora.

## 2.4.0: spustitelná offline kontrola (27. 10. 2026)

- Statická offline kontrola popsaná ve verzi 2.3.9 je nyní **opakovatelný test**: `tests/offline-static.test.mjs` (bez prohlížeče) prohledá `index.html` a `sw.js` a selže, pokud najde `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dynamický `import()` ve skriptech, jakýkoli externí zdroj načítaný automaticky (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), CSP, která není `default-src 'none'` / `connect-src 'none'` / `script-src` pouze s hashi, externího hostitele mimo známý seznam odkazů, které otevíráte sami, absolutní URL nebo zpracování cross-origin v `sw.js`, nebo chybějící upozornění „nebylo ověřeno odborníkem / volejte 112“ v kterémkoli z 8 jazyků (34 kontrol; mutační test potvrdil, že zachytí vložený `fetch`, externí stylopis a uvolněnou CSP).
- **Kontroluje pouze kód**; nehodnotí ani nemění žádný lékařský obsah a nenahrazuje testování na skutečných zařízeních. Stav zůstává **experimentální**: **PULS stále nebyl ověřen lékaři, SMURD ani Červeným křížem**.
- **Stále plánováno, neimplementováno:** další ilustrace pro jiné polohy/úkony (musely by být nakresleny a ověřeny odborníkem — zde nevytvořeny); ověření lékařem nebo oprávněným instruktorem.

## 2.5.0: dokumentární revize lékařského obsahu umělou inteligencí (28. 10. 2026)

- **Nejde o ověření.** `docs/REVIZUIRE-MEDICALA.md` porovnává konkrétní lékařská tvrzení aplikace s veřejnými doporučeními (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/American Red Cross 2024, WHO, WMS 2019, NHS Wales, British Red Cross, British Burn Association, příbalové letáky přípravků), tabulku po tabulce, s URL zdroje, rokem a verdiktem (souhlasí / liší se / ponecháno odborníkovi / neověřeno). Provedl ji Claude (AI) na požádání; **nejde o odborné ověření a nenahrazuje je**. PULS **není** „lékařsky schválen“ a zůstává **experimentální**.
- **Opraveno (3 jasné rozpory, všech 8 jazyků):** výplach rány po kousnutí zvířetem 5 -> 15 minut (WHO); odstraněno „dvouprstá technika zůstává pro kojence přijatelná“ (AHA/AAP 2025, RCUK 2025); doba přidržení adrenalinového autoinjektoru 3 s -> 3 s (EpiPen) nebo 10 s (Jext) (příbalové letáky). V fr/it/es/pt/de/hu byly použity pouze hodnoty/odstranění; formulace „postupujte podle pokynů na zařízení“ existuje pouze v ro/en: **k revizi**.
- **Beze změny:** vše nejednoznačné nebo vyžadující klinický úsudek (např. technika stlačování hrudníku při dušení kojence, zvednutí nohou při šoku, druhá dávka adrenalinu po 5 vs 5–15 minutách, „tabletă necoptă“) a 33 neověřených tvrzení, uvedených v dokumentu pro odborníka.
- Na hlavní stránce a v Historii je viditelný řádek: „Obsah dokumentárně zkontrolován AI podle ERC 2025, AHA 2025 a AHA/American Red Cross 2024; nebyl ověřen odborníkem.“ Stávající upozornění se nezměnila.
- Testy: statický offline test 34/34, funkční sada 52/52 (nehodnotí lékařskou správnost; `axe-core` není nainstalován, takže kontroly přístupnosti axe neproběhly).

## 2.5.1: druhá dokumentární revize (28. 10. 2026)

- **Stále nejde o ověření.** 33 tvrzení označených ve verzi 2.5.0 jako „neověřená“ bylo znovu zkontrolováno podle doporučení a veřejných zdrojů (tabulka s URL, rokem, verdiktem: `docs/REVIZUIRE-MEDICALA.md`). Výsledek: 23 souhlasí (některá jen částečně nebo podle zdrojů mimo doporučení), 5 nejednoznačných, 5 zůstává neověřených, 0 se jasně liší. Žádná stávající hodnota nebyla změněna.
- **Přidáno:** poznámka v §4 Dušení („po stlačování břicha nebo hrudníku by měl být postižený vyšetřen lékařem“; ERC 2025) a formulace „postupujte podle pokynů na zařízení“ pro autoinjektor ve fr/it/es/pt/de/hu. Obojí ve fr/it/es/pt/de/hu jsou **strojové překlady, k revizi**.
- Stav zůstává **experimentální**; upozornění a řádek „zkontrolováno AI, neověřeno“ se nezměnily. Omezení čtecího nástroje jsou popsána v dokumentu.
- Testy: statický offline test 34/34, funkční sada 52/52 (nehodnotí lékařskou správnost; `axe-core` není nainstalován, takže kontroly axe neproběhly).

## Historie / Seznam změn

### 2.5.1 — 28. 10. 2026 (předchozí: 2.5.0)

Druhá dokumentární revize (AI, nikoli odborník): znovu zkontrolováno 33 tvrzení (23 souhlasí, 5 nejednoznačných, 5 neověřených, 0 se liší); přidána poznámka „lékařské vyšetření po stlačování“ v §4 a formulace pro autoinjektor v 6 jazycích (strojový překlad, k revizi); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 28. 10. 2026 (předchozí: 2.4.0)

Dokumentární revize umělou inteligencí (nikoli odborníkem): 3 lékařské opravy (výplach kousnutí 15 min; odstraněna dvouprstá technika u kojenců; přidržení autoinjektoru 3 s EpiPen / 10 s Jext), řádek „zkontrolováno AI, neověřeno“, `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 27. 10. 2026 (předchozí: 2.3.9)

Spustitelná statická offline kontrola (`tests/offline-static.test.mjs`). Beze změny chování aplikace ani lékařského obsahu.

### 2.3.9 — 27. 10. 2026 (předchozí: 2.3.8)

Trvalá lišta s upozorněním „obsah nebyl ověřen odborníkem; volejte 112“; zdokumentována offline kontrola. Lékařský obsah beze změny.

### 2.3.7 — 23. 10. 2026

Audit: import nouzové karty nyní odmítá soubory nad 256 KB a JSON, který není objekt (`null`, pole), a resetuje pole souboru, takže stejný soubor lze importovat znovu. Lékařský obsah beze změny.

### 2.3.5 — 22. 10. 2026

fff-kit 1.1.4: dotykové plochy a minimální velikost textu; dotykové plochy a velikost textu opraveny.
- 2.3.4 — 22. 10. 2026: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 2.3.3 — 22. 10. 2026: Přístupnost: právě jeden H1 na stránce (úvodní nadpis je nyní prvkem druhé úrovně hlášeným jako první úroveň; vzhled se nemění). Mobil: veškerý text zvětšen na nejméně 12 px; odkazy v patičce a přepínač „starší verze“ mají větší plochu pro klepnutí; tlačítka NOUZE jsou vysoká nejméně 44–48 px.
- 2.3.2 — 19. 10. 2026: celý průvodce, test, glosář, Nouzový režim a hlasové vedení jsou přeloženy do en, fr, it, es, pt, de, hu (asi 1 180 nových klíčů); ve verzi 2.3.2 se jazyku přizpůsobují také titulek stránky a meta popis. Řádek „zůstává v rumunštině“ byl odstraněn. Lékařský obsah vyžaduje kontrolu lékařem nebo oprávněným instruktorem.
- 2.2.0 — 14. 10. 2026: volitelná haptická odezva pro kroky v Nouzovém režimu; nouzová QR karta na celou obrazovku (PNG, tisk); opraveno QR pro diakritiku (UTF-8); fff-kit (Transparentnost + záloha). Lékařský obsah beze změny.

- 2.1.4 — 12. 10. 2026: v aplikaci se zobrazuje verze a datum poslední aktualizace (lékařský obsah beze změny).

v2.1.3 (11. října 2026):
- Horní lišta na mobilu: tlačítko ☰ nyní zobrazuje také text „Menu“ (dříve jen ikonu); text je skryt pod 340 px.
- Moje nouzová karta: volitelné políčko „Ponechat kartu na tomto zařízení“ (ve výchozím stavu vypnuto; údaje jdou pouze do `localStorage` tohoto prohlížeče, s upozorněním pro sdílená zařízení; odškrtnutím se kopie smaže) a tlačítko „Smazat kartu“. Bez zaškrtnutí zůstává karta pouze v paměti jako dříve; export/import `.json` se nezměnil.
- Hashe CSP přepočítány; axe-core = 0 porušení při 1280 a 360 px.

v2.1.2 (11. října 2026):
- Hledání v celém průvodci v postranním panelu; počáteční motiv se řídí `prefers-color-scheme`; úvodní blok prvního oddílu má na obrazovkách ≤ 900 px okraje 16 px (dříve 44 px odsazení, text zůstával při 360 px široký ~240 px). Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px, v obou motivech.

v2.1.1 (11. října 2026):
- Boční okraje 16 px na obrazovkách ≤ 900 px (dříve 44 px, což zužovalo text při 360 px).
- Přístupnost: horní lišta je `<header>`, nadpisy v patičce jsou h2 (správné pořadí); axe-core = 0 porušení při 1280 a 360 px.
- Přidána politika CSP (`<meta>`): skripty pouze podle hashe, `connect-src 'none'`.
- Licence zůstává nedeklarována (rozhodnutí autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

PULS je osmijazyčný průvodce první pomocí v jediném souboru HTML: 32 oddílů, hlasem vedený Nouzový režim, metronom KPR, časovač škrtidla, nouzová karta s lokálním QR kódem, třídění START a nouzová signalizace. Žádná volání fetch; localStorage pouze pokud se rozhodnete ponechat nouzovou kartu na zařízení; tlačítka mapy/nemocnice otevírají externí služby pouze po kliknutí. Vzdělávací obsah, nenahrazuje akreditovaný výcvik ani volání na tísňovou linku.
