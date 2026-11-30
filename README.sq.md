# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.7.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** eksperimental (përmbajtja mjekësore nuk është vlerësuar nga një specialist) · **Offline:** i plotë pas ngarkimit të parë; hartat/vendndodhja kërkojnë internet

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një udhëzues i plotë i ndihmës së parë, në një skedar të vetëm HTML.

**Aplikacioni live:** https://chiuta.github.io/PULS/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

PULS (v2.3.2 në aplikacion, përditësuar më 2026-10-19; përmbajtja mjekësore u kontrollua së fundi më 2026-08-06 dhe nuk është riverifikuar klinikisht) është një udhëzues i ndihmës së parë në 8 gjuhë, me 32 seksione dhe një "Modalitet urgjence" që ju drejton hap pas hapi, me zë, nëpër manovrat. Përmbajtja është deklaruar edukative, përgatitur nga autori mbi bazën e udhëzimeve të ERC, AHA/ILCOR dhe OBSH-së, **pa vlerësim klinik nga një instruktor i autorizuar ose mjek**, dhe **nuk zëvendëson** një kurs të autorizuar, këshillën mjekësore ose ndërhyrjen profesionale; në një urgjencë reale, telefononi 112.

**Gjuhët:** i gjithë udhëzuesi (hapat, paragrafët, shënimet, testi me rreth 96 pyetje, fjalori, hapat e Modalitetit të urgjencës dhe udhëzimet me zë, historiku, shfajësimi), si dhe titulli dhe përshkrimi i faqes, janë të disponueshme në 8 gjuhë; teksti i eksportuar i kartës së urgjencës (QR/PNG/shtypje), përmbledhja e kopjuar e triazhit, të dhënat që shkruani (përfshirë rreshtat "Alergji:/Medikamente:" dhe mesazhin e personalizuar) dhe emrat e përveçëm (TelVerde, 112, SMURD) mbeten siç janë. Përkthimet janë automatike dhe të paverifikuara nga folës amtarë; **e gjithë përmbajtja mjekësore e përkthyer (CPR/AED, mbytja, gjakderdhja/garoja, shoku, anafilaksia, goditja në tru, infarkti, krizat epileptike, hipoglicemia, hipotermia, djegiet, helmimi, trauma, pediatria, ndihma e parë psikologjike, testi, fjalori, Modaliteti i urgjencës) ka nevojë për rishikim nga një mjek ose një instruktor i autorizuar**, sidomos dozat dhe kohëzgjatjet (aspirinë 300 mg, ftohje 20 min, shpëlarje e syve 15–20 min, 5–6 cm, 100–120/min); burimi ka "tabletă necoptă" të përkthyer si "uncoated", ndoshta një gabim që duhet kontrolluar. Aplikacioni nuk zëvendëson një kurs ose thirrjen në 112.

## Veçoritë

- **Seksionet (§0–§31):** vlerësimi i situatës, si të telefononi 112, CPR dhe AED, mbytja, gjakderdhja dhe garoja, shoku, anafilaksia, goditja në tru, infarkti, krizat epileptike, hipoglicemia, hipotermia, pamja nga nxehtësia, mbytja në ujë, helmimi, djegiet, goditja elektrike, frakturat, lëndimet e kokës, plagët, lëndimet e syve, kafshimet dhe thumbimet, pozicioni i shërimit, çanta e ndihmës së parë, karta ime e urgjencës, triazhi, sinjalizimi i urgjencës, ndihma e parë pediatrike dhe psikologjike, testi i njohurive, fjalori A–Z.
- **🆘 URGJENCË TANI:** modalitet i udhëhequr, me hapa dhe sintezë të zërit (speechSynthesis i shfletuesit, kur është i disponueshëm).
- Metronom CPR me tingull dhe dridhje, kohëmatës për rotacionin e shpëtimtarëve, reagim mbi ritmin nga akselerometri, kohëmatës i garos.
- Karta ime e urgjencës (grupi i gjakut, alergjitë, gjendjet, medikamentet, kontakti) me eksport/import `.json` dhe gjenerim lokal të kodit QR; të dhënat personalizojnë paralajmërimet në Modalitetin e urgjencës.
- Triazhi START me listë të të lënduarve, sinjalizim urgjence (sirenë, SOS Morse, stroboskop, blic kur mbështetet), aktivizimi i Modalitetit të urgjencës duke tundur telefonin (DeviceMotion).
- Butonat "Telefono 112", "Dërgo vendndodhjen time" (gjeolokalizim + Web Share), "Spitali më i afërt".
- **Kërkim në udhëzues** (shiriti anësor): kërkon në tekstin e plotë të 32 seksioneve, pa diakritikë (p.sh. "garou", "musc"), filtron menunë; Enter hap seksionin që përputhet më mirë, Esc pastron fushën.
- Testi i njohurive (deri në dhjetë pyetje për raund), tema Natë/Ditë (në hapjen e parë ndjek preferencën e sistemit "e çelët/e errët"), shtypja e seksionit aktual, butoni "Raporto një gabim" (mailto).

## Veçori të reja (v2.2.0, 14 tetor 2026)

**Përmbajtja mjekësore (32 seksionet, hapat në Modalitetin e urgjencës, vlerat dhe paralajmërimet) nuk ka ndryshuar**; verifikuar automatikisht: teksti i seksioneve është identik me atë të v2.1.4, përveç një butoni të shtuar në §25.

### Reagim haptik
- Dridhje të shkurtra e të dallueshme te veprimet e ndërfaqes në Modalitetin e urgjencës: hapja, zgjedhja e situatës, hapi tjetër, hapi i mëparshëm, hapi i fundit, "Ekipi ka mbërritur" dhe shtypja e "Telefono 112". Çelësi në menunë e majtë dhe në shiritin e Modalitetit të urgjencës (📳); zgjedhja ruhet në `localStorage` (çelësi `puls-haptic-v1`). I aktivizuar si parazgjedhje kudo ku shfletuesi ofron `navigator.vibrate`; pa API-n, çelësat fshihen.
- Dridhjet ekzistuese **funksionale** (metronomi CPR, sinjalizimi SOS, alarmet e kohëmatësit) nuk varen nga ky çelës dhe kanë mbetur të pandryshuara.
- **Kufizim:** iOS/Safari nuk ofron Vibration API, ndaj atje nuk ndihet asgjë; në disa telefona dridhja është çaktivizuar në cilësimet e sistemit.

### Karta QR e urgjencës në ekran të plotë
- Butoni "Karta QR në ekran të plotë" (te §25) hap një dialog me një kod QR të madh (me zonë të qetë prej 4 modulesh, siç kërkojnë lexuesit) dhe me tekstin e kartës poshtë tij, që të mund të lexohet edhe pa skanim; mund të hapet edhe nga ekrani "Ekipi ka mbërritur". E mbajmë ekranin ndezur gjatë hapjes së dialogut (kur ekziston `Wake Lock`). Opsione: ruaje si PNG dhe shtype (vetëm kartën).
- **Korrigjim:** kodimi QR përdorte Latin-1, kështu që diakritikët rumunë (ă, ș, ț) dëmtoheshin në kodin e gjeneruar; teksti tani kodohet si UTF-8 (verifikuar duke e dekoduar me një lexues të jashtëm). Kodi i vogël në faqe tani ka gjithashtu zonë të qetë dhe madhësi më të madhe.
- **Privatësia:** kodi dhe PNG përmbajnë të dhënat e kartës **në tekst të qartë**; kushdo që skanon imazhin i lexon. Trajtojeni skedarin si dokument personal mjekësor. Asgjë nuk del nga shfletuesi.
- **Kufizim:** nuk ka garanci që çdo pajisje e lexon kodin; kapaciteti i QR është i kufizuar (fushat shumë të gjata mund ta tejkalojnë kapacitetin dhe aplikacioni shfaq një mesazh).

### Transparenca dhe kopja rezervë (fff-kit)

Një klikim (ose Enter) te versioni i shfaqur (`v 2.2.0 · 2026-10-14`) hap dialogun "Transparenca": hostet e rrjetit të deklaruara (0 kërkesa të jashtme), çelësat e ruajtjes lokale me madhësi, API-t e përdorura, madhësia dhe SHA-256 e skedarit (me një verifikues për një skedar të shkarkuar) dhe **kopja rezervë** e të dhënave të aplikacionit në një skedar `.fff.json` (opsionalisht e enkriptuar me fjalëkalim, AES-GCM 256 / PBKDF2; fjalëkalimi nuk mund të rikuperohet), importi me konfirmim dhe fshirja e të dhënave të aplikacionit. Kiti (`fff-kit`, modulet: core, label, bundle) është ngjitur në `index.html`, nuk bën kërkesa rrjeti dhe nuk ndryshon të dhënat ekzistuese; pa të, aplikacioni funksionon njësoj. Shënim: kopja rezervë e kitit përmban, nëse keni shënuar mbajtjen në pajisje, **edhe kartën tuaj të urgjencës** (`puls-card-v1`, të dhëna personale mjekësore). Përdorni opsionin "Eksporto të enkriptuar" nëse skedari do të ruhet ose dërgohet. Tekstet e kitit janë në 8 gjuhë (ro, en, fr, it, es, pt, hu, de); **përkthimet fr/it/es/pt/hu/de janë bërë me makinë dhe nuk janë kontrolluar nga folës amtarë**. Ndërfaqja dhe përmbajtja e vetë aplikacionit janë gjithashtu të disponueshme në 8 gjuhë (shihni shënimin për gjuhët pranë fillimit); përkthimet e përmbajtjes janë automatike dhe të paverifikuara nga folës amtarë.

## Udhëzues për përdoruesin

1. Hapni faqen; lundroni me menunë e majtë (ose ☰ në celular).
2. Në një urgjencë, shtypni **🆘 URGJENCË TANI**, zgjidhni situatën dhe ndiqni hapat ("Hapi tjetër →", "← Prapa"). Butoni "📞 TELEFONONI 112 TANI" nis telefonatën. `Esc` e mbyll modalitetin.
3. Për CPR, hapni §3 dhe nisni metronomin (tingull/dridhje); ndiqni udhëzimet në ekran.
4. Te §2, "📍 Dërgo vendndodhjen time" kërkon leje për vendndodhjen; "🏥 Spitali më i afërt" hap hartën e telefonit.
5. Plotësoni "Karta ime e urgjencës" (§25) ndërkohë që jeni të qetë; "💾 Eksporto (.json)" e ruan kartën, "📂 Importo" e rikthen, "▦ Gjenero kod QR" krijon një kod që lexohet nga çdo lexues QR.
6. Ndryshoni temën me "☾ Natë" / "☀ Ditë"; "🖨️ Shtyp seksionin aktual" e shtyp seksionin.
7. Praktikoni me §30 Testi i njohurive; kërkoni terma te §31 Fjalori.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** i vetmi përdorim i `localStorage` (çelësi `puls-card-v1`) është kopja opsionale e kartës së urgjencës, aktive vetëm nëse shënoni "Mbaje kartën në këtë pajisje"; pa shenjën, karta mbetet vetëm në memorien e faqes (eksportojeni në skedar për ta mos e humbur). Pa thirrje te IndexedDB.
- **Ruajtja lokale (shtesë e v2.2.0):** çelësi `puls-haptic-v1` ruan vetëm zgjedhjen e reagimit haptik (`0`/`1`).
- **Rrjeti:** nuk ka `fetch` dhe asnjë burim të ngarkuar nga faqe të tjera; biblioteka QR është e përfshirë në skedar. Daljet e vetme nga faqja janë lidhje/veprime të nisura nga përdoruesi: Google Maps (`maps.google.com`, `google.com/maps`) për spitalin/farmacinë dhe vendndodhjen e ndarë, thirrja `tel:112`, `mailto:`, plus lidhje te burimet (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- Aplikacioni deklaron: pa cookie, pa analitikë.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; udhëzuesi funksionon pa internet. Vetëm butonat e hartës/spitalit dhe ndarja e vendndodhjes kërkojnë lidhje dhe aplikacionet e pajisjes.

## Licenca

MIT — shihni skedarin `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Bibliotekat e palëve të treta të përfshira në skedar mbajnë licencat e tyre (për shembull gjeneratori i kodit QR nga Kazuhiko Arase, MIT).

## Auditimi

Auditimi: 2026-10-10 — verifikuar me Playwright dhe axe-core (WCAG 2.1 AA, të dyja temat); verifikuar në kod: pa `fetch`, pa `localStorage`. Korrigjuar: menuja/struktura për ekrane të ngushta (mungonin rregullat CSS për ☰), kontrasti i ngjyrave. Përmbajtja mjekësore u rishikua vetëm, nuk u vlerësua klinikisht — për verifikim, kërkoni mendimin e një specialisti/instruktori të autorizuar.

## Paralajmërim, kontroll offline dhe çfarë mungon (2026-10-27)

- **Paralajmërim i përhershëm në aplikacion (2.3.9):** një shirit i dukshëm në të gjitha seksionet dhe një rresht në Modalitetin e urgjencës thonë se "përmbajtja nuk është vlerësuar nga një specialist (mjek ose instruktor i autorizuar) — informacion edukativ; në urgjencë telefononi 112", me një lidhje `tel:112`. Teksti mjekësor **nuk u ndryshua**. **PULS nuk është vlerësuar nga mjekë, SMURD ose Kryqi i Kuq** dhe nuk pretendon një gjë të tillë; vlerësimi nga një mjek ose instruktor i autorizuar mbetet prioritet dhe **nuk është bërë**.
- **Kontroll offline (statik, 2026-10-27):** `index.html` nuk përmban `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, as `<script>`/`<link>`/`<img>` që drejtojnë te adresa të jashtme; CSP ka `connect-src 'none'`. Adresat e vetme të jashtme janë lidhje që i hapni vetë (burimet: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) dhe komente licence të bibliotekës QR. **Përfundim:** udhëzuesi, metronomi CPR, testi dhe Modaliteti i urgjencës funksionojnë plotësisht offline pas ngarkimit të parë (service worker); vetëm butonat e hartës/spitalit dhe ndarja e vendndodhjes kërkojnë internet dhe aplikacionet e pajisjes. Leximi me zë përdor sintezën e zërit të shfletuesit (disa zëra mund të jenë online, jashtë kontrollit të aplikacionit). Ky është kontroll statik, jo provë në pajisje.
- **Metronomi CPR:** ekzistonte tashmë (tingull + dridhje, 100–120/min), së bashku me kohëmatësin e rotacionit të shpëtimtarëve.
- **Ilustrime për pozicionet:** diagrama e pozicionit të shërimit (§23) dhe matësi i ritmit të kompresioneve ekzistojnë; **ilustrime shtesë për pozicione/manovra të tjera: planifikuar, i paimplementuar** (do të duhej të vizatoheshin dhe të vlerësoheshin nga një specialist). Pozicionet përshkruhen me tekst në seksionet e tyre; teksti nuk u ndryshua.
- **Vlerësim i jashtëm (mjek, SMURD, Kryqi i Kuq): nuk është bërë.** Kjo nuk mund të implementohet në kod; mbetet detyrë e autorit.

## 2.4.0: kontroll offline i ekzekutueshëm (2026-10-27)

- Kontrolli statik offline i përshkruar te 2.3.9 tani është një **provë e përsëritshme**: `tests/offline-static.test.mjs` (pa shfletues) skanon `index.html` dhe `sw.js` dhe dështon nëse gjen `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/`import()` dinamik në skriptet, çdo burim të jashtëm të ngarkuar automatikisht (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), një CSP që nuk është `default-src 'none'` / `connect-src 'none'` / `script-src` vetëm me hash, një host të jashtëm jashtë listës së njohur të lidhjeve që i hapni vetë, një URL absolute ose trajtim cross-origin në `sw.js`, ose mungesën e paralajmërimit "nuk është vlerësuar nga një specialist / telefononi 112" në cilëndo nga 8 gjuhët (34 kontrolle; një provë mutacioni konfirmoi se kap një `fetch` të injektuar, një stilesheet të jashtëm dhe një CSP të lehtësuar).
- **Kontrollon vetëm kodin**; nuk vlerëson dhe nuk ndryshon asnjë përmbajtje mjekësore, dhe nuk është zëvendësim për provat në pajisje reale. Statusi mbetet **eksperimental**: **PULS ende nuk është vlerësuar nga mjekë, SMURD ose Kryqi i Kuq**.
- **Ende të planifikuara, të paimplementuara:** ilustrime shtesë për pozicione/manovra të tjera (do të duhej të vizatoheshin dhe të vlerësoheshin nga një specialist — nuk u krijuan këtu); vlerësimi nga një mjek ose instruktor i autorizuar.

## 2.5.0: rishikim dokumentar i përmbajtjes mjekësore nga një IA (2026-10-28)

- **Nuk është vlerësim.** `docs/REVIZUIRE-MEDICALA.md` krahason pretendimet konkrete mjekësore të aplikacionit me udhëzimet publike (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/American Red Cross 2024, OBSH, WMS 2019, NHS Wales, British Red Cross, British Burn Association, fletëudhëzuesit e produkteve), tabelë pas tabele, me URL e burimit, vit dhe verdikt (pajtohet / ndryshon / lënë për specialistin / i paverifikuar). U bë nga Claude (një IA) me kërkesë; **nuk është vlerësim nga specialist dhe nuk e zëvendëson atë**. PULS **nuk është** "i miratuar mjekësisht" dhe mbetet **eksperimental**.
- **Korrigjuar (3 mospërputhje të qarta, të 8 gjuhët):** larja e plagës nga kafshimi i kafshës 5 -> 15 minuta (OBSH); hequr "teknika me dy gishta mbetet e pranuar për foshnjat" (AHA/AAP 2025, RCUK 2025); koha e mbajtjes së autoinjektorit të adrenalinës 3 s -> 3 s (EpiPen) ose 10 s (Jext) (fletëudhëzuesit e produkteve). Në fr/it/es/pt/de/hu u zbatuan vetëm vlerat/heqjet; fraza "ndiqni udhëzimet në pajisje" ekziston vetëm në ro/en: **për rishikim**.
- **Të pandryshuara:** gjithçka e paqartë ose që kërkon gjykim klinik (p.sh. teknika e goditjeve në gjoks për mbytjen e foshnjës, ngritja e këmbëve në shok, doza e dytë e adrenalinës në 5 kundrejt 5–15 minutave, "tabletă necoptă") dhe 33 pretendime të paverifikuara, të listuara në dokument për një specialist.
- Një rresht i dukshëm në faqen kryesore dhe një hyrje në Historik thonë: "Përmbajtja u rishikua dokumentarisht nga një IA kundrejt ERC 2025, AHA 2025 dhe AHA/American Red Cross 2024; nuk është vlerësuar nga një specialist." Paralajmërimet ekzistuese nuk ndryshojnë.
- Teste: testi statik offline 34/34, paketa funksionale 52/52 (nuk vlerësojnë saktësinë mjekësore; `axe-core` nuk është instaluar, ndaj kontrollet axe të aksesueshmërisë nuk u ekzekutuan).

## 2.5.1: rishikimi i dytë dokumentar (2026-10-28)

- **Prapë nuk është vlerësim.** 33 pretendimet e shënuara "të paverifikuara" në 2.5.0 u rikontrolluan kundrejt udhëzimeve dhe burimeve publike (tabelë me URL, vit, verdikt: `docs/REVIZUIRE-MEDICALA.md`). Rezultati: 23 pajtohen (disa vetëm pjesërisht ose kundrejt burimeve jo-udhëzuese), 5 të paqarta, 5 mbeten të paverifikuara, 0 ndryshojnë qartë. Asnjë shifër ekzistuese nuk u ndryshua.
- **Shtuar:** një shënim te §4 Mbytja ("pas goditjeve në bark ose gjoks personi duhet të ekzaminohet nga mjeku"; ERC 2025) dhe formulimi "ndiqni udhëzimet në pajisje" për autoinjektorin në fr/it/es/pt/de/hu. Të dyja në fr/it/es/pt/de/hu janë **përkthime me makinë, për rishikim**.
- Statusi mbetet **eksperimental**; paralajmërimet dhe rreshti "rishikuar nga IA, i pavlerësuar" nuk ndryshojnë. Kufizimet e mjetit të leximit përshkruhen në dokument.
- Teste: testi statik offline 34/34, paketa funksionale 52/52 (nuk vlerësojnë saktësinë mjekësore; `axe-core` nuk është instaluar, ndaj kontrollet axe nuk u ekzekutuan).

## Historiku / Ndryshimet

### 2.5.1 — 2026-10-28 (e mëparshme: 2.5.0)

Rishikimi i dytë dokumentar (IA, jo specialist): 33 pretendime të rikontrolluara (23 pajtohen, 5 të paqarta, 5 të paverifikuara, 0 ndryshojnë); shtuar shënimi "vlerësim mjekësor pas goditjeve" te §4 dhe formulimi i autoinjektorit në 6 gjuhë (përkthim me makinë, për rishikim); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 2026-10-28 (e mëparshme: 2.4.0)

Rishikim dokumentar nga një IA (jo specialist): 3 korrigjime mjekësore (larja e plagës nga kafshimi 15 min; hequr teknika me dy gishta për foshnjat; mbajtja e autoinjektorit 3 s EpiPen / 10 s Jext), rreshti "rishikuar nga IA, i pavlerësuar", `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 2026-10-27 (e mëparshme: 2.3.9)

Kontroll statik offline i ekzekutueshëm (`tests/offline-static.test.mjs`). Pa ndryshim në sjelljen e aplikacionit ose përmbajtjen mjekësore.

### 2.3.9 — 2026-10-27 (e mëparshme: 2.3.8)

Shirit i përhershëm paralajmërimi "përmbajtja nuk është vlerësuar nga një specialist; telefononi 112"; kontrolli offline i dokumentuar. Përmbajtja mjekësore e pandryshuar.

### 2.3.7 — 2026-10-23

Auditim: importi i kartës së urgjencës tani refuzon skedarët mbi 256 KB dhe JSON që nuk është objekt (`null`, vargje) dhe rivendos fushën e skedarit, kështu që i njëjti skedar mund të riimportohet. Përmbajtja mjekësore e pandryshuar.

### 2.3.5 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes dhe madhësia e tekstit të korrigjuara.
- 2.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking
- 2.3.3 — 2026-10-22: Aksesueshmëria: saktësisht një H1 në faqe (titulli i fillimit tani është element i nivelit 2 i shpallur si nivel 1; pamja nuk ndryshon). Celulari: i gjithë teksti ngritur në të paktën 12 px; lidhjet e fundit të faqes dhe çelësi "versionet e vjetra" kanë zonë prekjeje më të madhe; butonat e URGJENCËS janë të paktën 44-48 px të lartë.
- 2.3.2 — 2026-10-19: i gjithë udhëzuesi, testi, fjalori, Modaliteti i urgjencës dhe udhëzimet me zë janë përkthyer në en, fr, it, es, pt, de, hu (rreth 1 180 çelësa të rinj); në 2.3.2 titulli i faqes dhe meta përshkrimi ndjekin gjithashtu gjuhën. Rreshti "mbetet në rumanisht" u hoq. Përmbajtja mjekësore ka nevojë për rishikim nga një mjek ose një instruktor i autorizuar.
- 2.2.0 — 2026-10-14: reagim haptik opsional për hapat në Modalitetin e urgjencës; kartë QR e urgjencës në ekran të plotë (PNG, shtypje); QR i korrigjuar për diakritikët (UTF-8); fff-kit (Transparenca + kopje rezervë). Përmbajtja mjekësore e pandryshuar.

- 2.1.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (përmbajtja mjekësore e pandryshuar).

v2.1.3 (11 tetor 2026):
- Shiriti i sipërm në celular: butoni ☰ tani shfaq edhe tekstin "Menu" (më parë vetëm ikonën); teksti fshihet nën 340 px.
- Karta ime e urgjencës: kuti opsionale "Mbaje kartën në këtë pajisje" (e çaktivizuar si parazgjedhje; të dhënat shkojnë vetëm në `localStorage` të këtij shfletuesi, me paralajmërim për pajisjet e përbashkëta; heqja e shenjës e fshin kopjen) dhe butoni "Fshij kartën". Pa shenjën, karta mbetet vetëm në memorie, si më parë; eksporti/importi `.json` nuk ndryshon.
- Hash-et CSP u rillogaritën; axe-core = 0 shkelje në 1280 dhe 360 px.

v2.1.2 (11 tetor 2026):
- Kërkim në të gjithë udhëzuesin në shiritin anësor; tema fillestare ndjek `prefers-color-scheme`; hero-ja e seksionit të parë ka margjina 16 px në ekrane ≤ 900 px (më parë 44 px padding, teksti mbetej ~240 px i gjerë në 360 px). Hash-i CSP u rillogarit; axe-core = 0 shkelje në 1280 dhe 360 px, në të dyja temat.

v2.1.1 (11 tetor 2026):
- Margjina anësore 16 px në ekrane ≤ 900 px (më parë 44 px, që e ngushtonte tekstin në 360 px).
- Aksesueshmëria: shiriti i sipërm është `<header>`, titujt e fundit të faqes janë h2 (renditje e saktë); axe-core = 0 shkelje në 1280 dhe 360 px.
- U shtua një politikë CSP (`<meta>`): skriptet vetëm me hash, `connect-src 'none'`.
- Licenca mbetet e padeklaruar (vendim i autorit).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

PULS është një udhëzues i ndihmës së parë në 8 gjuhë në një skedar të vetëm HTML: 32 seksione, Modalitet urgjence i udhëhequr me zë, metronom CPR, kohëmatës garoje, kartë urgjence me kod QR lokal, triazh START dhe sinjalizim urgjence. Pa thirrje fetch; localStorage vetëm nëse zgjidhni të mbani kartën e urgjencës në pajisje; butonat e hartës/spitalit hapin shërbime të jashtme vetëm me klikim. Përmbajtje edukative, jo zëvendësim i trajnimit të certifikuar ose i thirrjes së numrit të urgjencës.
