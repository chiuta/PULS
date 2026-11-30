# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.7.3 · **Ultimo nevo-kerdipe:** 2026-11-22

**Statuto:** experimentalo (o medicinako content na si dino sigurimo katar specialisto) · **Offline:** sarolo pala o ankalo încărcare; e hartia/e thanengi lokalizarea kamen internet

Chiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh sarolo ghid e ankalone ajutorosko, ando jekh HTML file.

**Aplicația online:** https://chiuta.github.io/PULS/

![Fotografia e ecraneski](screenshot.en.png)

## So si

PULS (v2.3.2 ando aplicație, nevo-kerdo 2026-10-19; o medicinako content sas dikhlo ando ultimo drom 2026-08-06 thaj na si klinikes nevo-dikhlo) si jekh ghid e ankalone ajutorosko ando 8 chiba, le 32 sekciengere thaj jekh "Modo Urgențaki" savo ghel tut pas-pas, le glasosa, ande manevre. O content si phendo educaționalo, kerdo katar o autoro pe baza e ghidurengere ERC, AHA/ILCOR thaj OMS, **bi klinikono sigurimo katar jekh autorizimo instructoro vaj doctoro**, thaj **na lel o than** jekhe autorizimone kursosko, medicinako sfatosko vaj profesionalo intervenția; ande jekh čaći urgență, telefonisar o 112.

**Chiba:** o sarolo ghid (pașii, paragrafurile, notițele, o test katar 96 pučhimata, o glosaro, o pașii e Modosko Urgențaki thaj o glasosko ghidaj, o istoria, o avertismento), sar thaj o titlo thaj o describing e paginako si ando 8 chiba; o exportimo text e kartonako e urgențaki (QR/PNG/printing), o copiimo rezumato e triajosko, o datele save te lijis (le rândurile "Alergii:/Medicamente:" thaj o personalo mesajo) thaj e proprie nava (TelVerde, 112, SMURD) ačhen sar si. O traducerile si automatice thaj na si dikhle katar manuśa save vorbin e chiba sar dej-chiba; **sarolo o tradusimo medicinako content (CPR/AED, sufocarea, hemoragia/garroul, șocul, anafilaxia, AVC, infarctul, convulsiile, hipoglicemia, hipotermia, arsurile, intoxicația, trauma, pediatria, psihologikano ajutor ankalo, o test, o glosaro, o Modo Urgențaki) kamel dikhipe katar jekh doctoro vaj autorizimo instructoro**, maj but e dozen thaj e durate (aspirina 300 mg, 20 min răcire, 15–20 min spălarea e jakhengi, 5–6 cm, 100–120/min); ando sursa "tabletă necoptă" si tradusimo sar "uncoated", probabil sbagliimo, te dikhel pes. E aplicația na lel o than kursosko vaj telefonosko ko 112.

## Funcții

- **Sekcii (§0–§31):** evaluarea e situațiako, sar te vakeres ko 112, CPR thaj AED, sufocarea, hemoragia thaj garroul, șocul, anafilaxia, AVC, infarctul, convulsiile, hipoglicemia, hipotermia, insolația, înecul, intoxicația, arsurile, electrocutarea, fracturile, loviturile e shereske, rănile, loviturile e jakhengere, mușcăturile thaj înțepăturile, poziția laterală de siguranță, trusa ajutorosko, miri kartona e urgențaki, triajo, semnalizarea ande urgență, ankalo ajutor pediatriko thaj psihologikano, testo e sikavipnaske, glosaro A–Z.
- **🆘 URGENȚĂ ACUM:** ghidimo modo, le pași thaj sintezo e glasosko (speechSynthesis e browserosko, kaj si).
- Metronomo CPR le sunetosa thaj vibrația, timero e rotației e ajutorošengere, feedback pe ritmo katar o accelerometro, timero e garroski.
- Miri kartona e urgențaki (grupa e rateski, alergiile, bolile, medicamentele, kontakto) le export/import `.json` thaj kerdipe lokalo e QR kodoski; o datele personalizin o avertismente ando Modo Urgențaki.
- Triajo START le lista e rănitengiri, semnalizarea ande urgență (sirena, SOS Morse, strobo, blițo kaj si suportimo), activarea e Modosko Urgențaki pe scuturarea e telefonoski (DeviceMotion).
- Butonurile "Telefonisar o 112", "Bičhal miri locația" (geolocalizare + Web Share), "Maj paše spitalo".
- **Rodipe ando ghid** (bară laterală): rodel ando sarolo text e 32 sekciengero, bi diacritice (sar "garou", "musc"), filtrisarel o meniu; Enter phandavel e maj lačhi sekcia, Esc čhinel o câmpo.
- Testo e sikavipnaske (dži ko deš pučhimata pe runda), tema Rat/Ghes (ko ankalo phandavipe phenel e sistemoski preferința "luminoso/tunjaripe"), printing e sekciako akanutni, buton "Raportisar jekh sbagliipe" (mailto).

## Nevi funcții (v2.2.0, 14 oktombri 2026)

**O medicinako content (e 32 sekcii, o pașii ando Modo Urgențaki, o valorile thaj o avertismente) na ćhindilo**; dikhlo automatikones: o text e sekciengero si jekh le katar v2.1.4, avri katar jekh buton thodo ando §25.

### Haptiko feedback
- Cine, diferite vibrații pe acțiunile e interfațako ando Modo Urgențaki: phandavipe, alosaripe e situațiako, aver pas, palutno pas, ultimo pas, "O echipa avilo" thaj pe apăsarea "Telefonisar o 112". Comutatoro ando kherutno meniu thaj ando bara e Modosko Urgențaki (📳); o alosaripe ačhel ando `localStorage` (cheia `puls-haptic-v1`). Phandlo implicito kaj o browser del `navigator.vibrate`; bi o API, o comutatorurile si garuvde.
- O **funcționalo** vibrații save si (o metronomo CPR, e semnalizarea SOS, o alertele e timerengere) na ačhen katar kado comutatoro thaj ačhile bi ćhimbipe.
- **Limita:** iOS/Safari na del o Vibration API, anda kado ni dukhal ni so kothe; pe nesave telefonura i vibrația si phandli ando sistemoski setări.

### Kartona QR urgențaki pe sarolo ecrano
- O buton "Kartona QR pe sarolo ecrano" (ando §25) phandavel jekh dialogo le baro QR kodosa (le 4-module quiet zone, sar kamen o cititorurile) thaj o text e kartonaki tele lesa, te šaj te pharal pes thaj bi scanări; šaj te phandavel pes thaj katar o ecrano "O echipa avilo". Ačharas o ecrano phandlo sar o dialogo si phandlo (kaj si `Wake Lock`). Opcii: thovipe sar PNG thaj printing (numa e kartona).
- **Sărdipe:** o QR encodingo užardas Latin-1, anda kado o romano diacritice (ă, ș, ț) sas phagle ando kerdo kodo; akana o text si encodimo ando UTF-8 (dikhlo le decodimasa katar jekh externo cititoro). O cino kodo pe pagina ladžarel akana jekh quiet zone thaj jekh maj baro mărimo.
- **Privatnost:** o kodo thaj o PNG ladžaren o datele e kartonake **ando clearo text**; ko scanil e fotografia, pharal len. Ćhiv o file sar jekh personalo medicinako dokumento. Ni so na ankalel katar o browser.
- **Limita:** nane garantia kaj sa o aparatura pharal o kodo; e QR kapacitatea si limitimi (but lungo câmpuri šaj te nakhen la, thaj i aplicația sikavel jekh mesajo).

### Transparența thaj backup (fff-kit)

Jekh click (vaj Enter) pe sikado versia (`v 2.2.0 · 2026-10-14`) phandavel o dialogo "Transparența": o phenimo network hosturi (0 externe cereri), o cheile e lokalone stocarea le mărimosa, o API-ja užarde, o mărimo thaj SHA-256 e file-oski (le verificatoro anda jekh descărcimo file) thaj o **backup** e datengo e aplicațiako ando jekh `.fff.json` file (opțional criptimo le parolasa, AES-GCM 256 / PBKDF2; i parola na šaj te regăsil pes), importo le confirmarea thaj ștergerea e datengi e aplicațiako. O kit (`fff-kit`, module: core, label, bundle) si ghelo ando `index.html`, na kerel network cereri thaj na ćhinel o existente date; bi leste i aplicația kerel buti jekhe. Observație: o backup e kitoski ladžarel, te markisardan te ačhel pe aparato, **thaj miri kartona e urgențaki** (`puls-card-v1`, personalo medicinako date). Užar i opcia "Export criptimo" te o file ačhela thovdo vaj bičhado. O texturi e kitoske si ando 8 chiba (ro, en, fr, it, es, pt, hu, de); **o traducerile fr/it/es/pt/hu/de si kerde le mașinasa thaj na si dikhle katar manuśa save vorbin e chiba sar dej-chiba**. I interfața thaj o content e aplicațiako si thaj ando 8 chiba (dik e notița pe chiba pašo ankalo); o traducerile e contentoske si automatice thaj na si dikhle katar manuśa save vorbin e chiba sar dej-chiba.

## Ghid e užarnaskoro

1. Phand i pagina; navigisar le kherutne meniuha (vaj ☰ pe mobilo).
2. Ande urgență, thab **🆘 URGENȚĂ ACUM**, alosar i situația thaj ker o pași ("Aver pas →", "← Palal"). O buton "📞 TELEFONISAR O 112 AKANA" ankalel o telefonosko. `Esc` phandel o modo.
3. Pala CPR, phand §3 thaj ankal o metronomo (sunetos/vibrația); ker so sikavel o ecrano.
4. Ando §2, "📍 Bičhal miri locația" pučhel permisia pala locația; "🏥 Maj paše spitalo" phandavel e telefonoski harta.
5. Pherav "Miri kartona e urgențaki" (§25) sar san ćhindo; "💾 Export (.json)" thovel i kartona, "📂 Import" boldel la palpale, "▦ Kerav QR kodo" kerel jekh kodo save šaj te pharal sa o QR cititoro.
6. Ćhimb i tema le "☾ Rat" / "☀ Ghes"; "🖨️ Printisar i akanutni sekcia" printil i sekcia.
7. Ćhuv-tut ande §30 Testo e sikavipnaske; rod o termenurile ando §31 Glosaro.

## Privatnost thaj network

- **Lokalo stocarea:** o jekh užaripe e `localStorage` (cheia `puls-card-v1`) si i opționalo kopia e kartonaki e urgențaki, aktivo numa te markisarés "Ačhav i kartona pe kado aparato"; bi i marka, i kartona ačhel numa ando memoria e paginaki (exportisar la ando file te na našalpes la). Na si IndexedDB apeluri.
- **Lokalo stocarea (addo e v2.2.0):** i cheia `puls-haptic-v1` thovel numa o alosaripe e haptiko feedbackosko (`0`/`1`).
- **Network:** nane `fetch` vaj resursa încărcimi katar aver siturya; i QR biblioteka si ghelo ando file. O jekh anklipe katar i pagina si o linkuri/acțiuni kerde katar o užarno: Google Maps (`maps.google.com`, `google.com/maps`) pala spitalo/farmacia thaj i bičhadi locația, o `tel:112` apelo, `mailto:`, thaj linkuri ko sursi (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- I aplicația phenel: bi cookies, bi analytics.

## Ranglipe lokalo / offline

Descarcisar `index.html` thaj phand les ando browser; o ghid kerel buti bi internet. Numa o butonurile e hartaki/e spitaloski thaj o bičhaipe e locațiako kamen conexiuna thaj e aparatoski aplicații.

## Licența

MIT — dik o file `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). O bibliotecile e tertsone ladžarde ando file ačhen peskre licențe (sar o QR kodoski generatoro katar Kazuhiko Arase, MIT).

## Audit

Audit: 2026-10-10 — dikhlo le Playwright thaj axe-core (WCAG 2.1 AA, duj temi); dikhlo ando kodo: bi `fetch`, bi `localStorage`. Sărdo: o meniu/layout pala kuče ecrane (nas o CSS regulile pala ☰), o culori contrasto. O medicinako content sas numa dikhlo, na klinikes sigurimo — pala verificare, pučh o gândipe e jekhe autorizimone specialistoski/instructorosko.

## Avertismento, offline verificare thaj so naj (2026-10-27)

- **Permanento avertismento ando aplicația (2.3.9):** jekh dikhlo bara pe sa o sekcii thaj jekh rând ando Modo Urgențaki phenen kaj "o content na si sigurimo katar jekh specialisto (doctoro vaj autorizimo instructoro) — educaționalo informația; ande urgență, telefonisar o 112", le `tel:112` linkosa. O medicinako text **na sas ćhindo**. **PULS na si sigurimo katar doctora, SMURD vaj Crucea Roșie** thaj na phenel kaj si; o sigurimo katar jekh doctoro vaj autorizimo instructoro ačhel o prioritato thaj **na sas kerdo**.
- **Offline verificare (statika, 2026-10-27):** `index.html` na ladžarel `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, ni `<script>`/`<link>`/`<img>` save den pe externe adrese; o CSP si le `connect-src 'none'`. O jekh externe adrese si o linkuri save phandes korkoro (sursi: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) thaj o licența komentarurile e QR bibliotekake. **Concluzia:** o ghid, o metronomo CPR, o testo thaj o Modo Urgențaki kerel buti sarolo offline pala o ankalo încărcare (service worker); numa o butonurile e hartaki/e spitaloski thaj o bičhaipe e locațiako kamen internet thaj e aparatoski aplicații. O glasosko cititipe užarel e browserosko sintezo e vorbako (nesave glasuri šaj te si online, avri katar o kontrolo e aplicațiako). Kado si jekh statiko verificare, na jekh testo pe aparatura.
- **Metronomo CPR:** sas mai anglal (sunetos + vibrația, 100–120/min), jekhe le timerosa e rotațiako e ajutorošengero.
- **Ilustrații pala poziții:** i diagrama e poziția laterală de siguranță (§23) thaj o gauge e ritmoski e compresiilengero si; **maj but ilustrații pala aver poziții/manevre: planisarde, na kerde** (kamle te si hramde thaj sigurime katar jekh specialisto). O poziții si descrisime ando text ande peskre sekcii; o text na sas ćhindo.
- **Externo sigurimo (doctoro, SMURD, Crucea Roșie): na kerdo.** Kado na šaj te kerdel ando kodo; ačhel jekh buti e autoroski.

## 2.4.0: ankalo verificare offline (2026-10-27)

- I statika offline verificare descrisimi ando 2.3.9 si akana jekh **repetabilo testo**: `tests/offline-static.test.mjs` (bi browser) scanil o `index.html` thaj o `sw.js` thaj našal te arakhel `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dinamikano `import()` ando scripturi, vaj ko ekstern resursa încărcimi automatikones (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), jekh CSP save na si `default-src 'none'` / `connect-src 'none'` / hash-only `script-src`, jekh externo host avri katar i prindi lista e linkurengiri save phandes korkoro, jekh absoluto URL vaj cross-origin handling ando `sw.js`, vaj jekh našalo avertismento "na sigurimo katar specialisto / telefonisar o 112" ande vaj savi katar o 8 chiba (34 verificări; jekh mutation test confirmisardas kaj arakhel jekh thodo `fetch`, jekh externo stylesheet thaj jekh slăbimo CSP).
- **Dikhel numa o kodo**; na evalueil vaj ćhinel ni jekh medicinako content, thaj na lel o than e testoski pe čače aparate. O statuto ačhel **experimentalo**: **PULS si akana na sigurimo katar doctora, SMURD vaj Crucea Roșie**.
- **Akana planisardo, na kerdo:** maj but ilustrații pala aver poziții/manevre (kamle te si hramde thaj sigurime katar jekh specialisto — na kerde kate); sigurimo katar jekh doctoro vaj autorizimo instructoro.

## 2.5.0: dokumentaro dikhipe e medicinako contentoske katar jekh AI (2026-10-28)

- **Na si sigurimo.** `docs/REVIZUIRE-MEDICALA.md` compară o konkreto medicinako phenimata e aplicațiake le publice ghiduri (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/American Red Cross 2024, OMS, WMS 2019, NHS Wales, British Red Cross, British Burn Association, ko leaflets e produktengere), tabelo pala tabelo, le URL e sursako, o berš thaj jekh verdikto (si jekh / si diferito / ačhilo e specialistoske / na verificimo). Kerdo katar Claude (jekh AI) pe cerere; **na si specialistosko sigurimo thaj na lel lesko than**. PULS **na si** "medicinakes aprobimo" thaj ačhel **experimentalo**.
- **Sărde (3 klare diferențe, ande sa o 8 chiba):** spălarea e rănaki katar mușcătura e animalosko 5 -> 15 minute (OMS); skoțime "i tehnika le duje angušten ačhel acceptimi pala bebelușa" (AHA/AAP 2025, RCUK 2025); o timpo e ținerea e auto-injectoroski e adrenalinaki 3 s -> 3 s (EpiPen) vaj 10 s (Jext) (ko leaflets e produktengere). Ando fr/it/es/pt/de/hu si aplikime numa o valorile/ștergerile; i frază "ker so phenel o aparato" si numa ando ro/en: **te dikhel pes**.
- **Na ćhindo:** sa so si ambiguo vaj kamel klinikano judecata (sar i tehnika e loviturenge ko pept pala sufocarea e bebelușoski, ridicarea e piciorengi ando șoc, i duji doza e adrenalinaki ko 5 vs 5–15 minute, "tabletă necoptă") thaj 33 na verificime phenimata, listime ando dokumento pala specialisto.
- Jekh dikhlo rând pe kherutni pagina thaj jekh intrare ando Istoria phenen: "Content dikhlo dokumentaro katar AI contra ERC 2025, AHA 2025 thaj AHA/American Red Cross 2024; na sigurimo katar specialisto." O existente avertismente na si ćhindo.
- Testurile: statiko offline testo 34/34, funcționalo suita 52/52 (na evalueil i medicinako corectitudine; `axe-core` na si instalimo, anda kado o axe accesibilitate verificări na kerdile).

## 2.5.1: dujto dokumentaro dikhipe (2026-10-28)

- **Ači na si sigurimo.** O 33 phenimata markisarde "na verificime" ando 2.5.0 sas palpale dikhle contra ghidura thaj publice sursi (tabelo le URL, berš, verdikto: `docs/REVIZUIRE-MEDICALA.md`). Rezultato: 23 si jekh (nesave numa partial vaj contra na-ghid sursi), 5 ambigue, 5 ačhen na verificime, 0 si klares diferite. Ni jekh existento valoare na sas ćhindo.
- **Thodo:** jekh notița ando §4 Sufocarea ("pala loviturile ko pept vaj ko pântec o manuś si te dikhel pes katar jekh doctoro"; ERC 2025) thaj i formulare "ker so phenel o aparato" pala o auto-injectoro ando fr/it/es/pt/de/hu. Duj ando fr/it/es/pt/de/hu si **traducerile kerde le mașinasa, te dikhel pes**.
- O statuto ačhel **experimentalo**; o avertismente thaj o rând "dikhlo katar AI, na sigurimo" na si ćhindo. O limite e cititipnaske instrumentoske si descrisime ando dokumento.
- Testurile: statiko offline testo 34/34, funcționalo suita 52/52 (na evalueil i medicinako corectitudine; `axe-core` na si instalimo, anda kado o axe verificări na kerdile).

## Istoria / Changelog

### 2.5.1 — 2026-10-28 (anglal: 2.5.0)

Dujto dokumentaro dikhipe (AI, na specialisto): 33 phenimata palpale dikhle (23 si jekh, 5 ambigue, 5 na verificime, 0 diferite); thodi i notița "medicinako evaluare pala loviturile" ando §4 thaj i formulare e auto-injectoroski ando 6 chiba (mașina traducere, te dikhel pes); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 2026-10-28 (anglal: 2.4.0)

Dokumentaro dikhipe katar jekh AI (na specialisto): 3 medicinake sărdipe (spălarea e mușcăturako katar animalo 15 min; skoțime i tehnika le duje angušten pala bebelușa; ținerea e auto-injectoroski 3 s EpiPen / 10 s Jext), rând "dikhlo katar AI, na sigurimo", `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 2026-10-27 (anglal: 2.3.9)

Ankalo statiko offline verificare (`tests/offline-static.test.mjs`). Ni jekh ćhimbipe ando aplicația ačhipe vaj medicinako content.

### 2.3.9 — 2026-10-27 (anglal: 2.3.8)

Permanento avertismento bara "content na sigurimo katar specialisto; telefonisar o 112"; offline verificare dokumentimi. Medicinako content bi ćhimbipe.

### 2.3.7 — 2026-10-23

Audit: o import e kartonako e urgențaki akana odinel file maj baro katar 256 KB thaj JSON save na si obiekto (`null`, șiruri), thaj resetil o file câmpo, te šaj te importil pes o jekh file palpale. Medicinako content bi ćhimbipe.

### 2.3.5 — 2026-10-22

fff-kit 1.1.4: touch ținte thaj minimo text mărimo; touch ținte thaj text mărimo sărde.
- 2.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iterații, protecția anti-clickjacking
- 2.3.3 — 2026-10-22: Accesibilitate: jekh H1 ando pagina (o kherutno titlo si akana jekh elemento e dujto nivelosko anunțimo sar nivelo 1; o dikhipe na ćhindilo). Mobilo: sa o text maj baro dži ko 12 px; o linkuri e talpako thaj o comutatoro "maj purane versii" si jekh maj bari zonă pala touch; o butonurile URGENȚĂ si ko cine 44-48 px zurale.
- 2.3.2 — 2026-10-19: o sarolo ghid, o testo, o glosaro, o Modo Urgențaki thaj o glasosko ghidaj si tradusime ande en, fr, it, es, pt, de, hu (katar 1.180 nevi chei); ando 2.3.2 o titlo e paginako thaj o meta describing sekhen thaj e chiba. O rând "ačhel ando Română" sas skoțime. O medicinako content kamel dikhipe katar jekh doctoro vaj autorizimo instructoro.
- 2.2.0 — 2026-10-14: opționalo haptiko feedback pala o pașii ando Modo Urgențaki; kartona QR urgențaki pe sarolo ecrano (PNG, printing); sărdo QR pala diacritice (UTF-8); fff-kit (Transparența + backup). Medicinako content bi ćhimbipe.

- 2.1.4 — 2026-10-12: i versia thaj i data e ultimo nevo-kerdipeski si sikade ando aplicația (medicinako content bi ćhimbipe).

v2.1.3 (11 oktombri 2026):
- Ucho bara pe mobilo: o buton ☰ sikavel akana thaj o text "Meniu" (maj anglal numa jekh ikona); o text si garudo tele katar 340 px.
- Miri kartona e urgențaki: opționalo kutia "Ačhav i kartona pe kado aparato" (implicito phandli; o date džan numa ando `localStorage` e kale browserosko, le avertismentosa pala jekhe-ale aparate; o scoțipe e markake ștergel i kopia) thaj jekh buton "Ștergerea e kartonaki". Bi i marka, i kartona ačhel numa ando memoria, sar maj anglal; o export/import `.json` na ćhindilo.
- O hashurile CSP si recalculime; axe-core = 0 încălcări ko 1280 thaj 360 px.

v2.1.2 (11 oktombri 2026):
- Rodipe ando sarolo ghid ando bara laterală; i ankalo tema sekhel o `prefers-color-scheme`; o hero e angluni sekciako si le 16 px margini pe ecrane ≤ 900 px (maj anglal 44 px padding, o text ačhelas ~240 px zuralo ko 360 px). CSP hash recalculimo; axe-core = 0 încălcări ko 1280 thaj 360 px, ando duj temi.

v2.1.1 (11 oktombri 2026):
- Laterale margini katar 16 px pe ecrane ≤ 900 px (maj anglal 44 px, so cinjardas o text ko 360 px).
- Accesibilitate: i ucho bara si jekh `<header>`, o titluri e talpako si h2 (lačho ordine); axe-core = 0 încălcări ko 1280 thaj 360 px.
- Thodi jekh CSP politika (`<meta>`): scripturi numa pe hash, `connect-src 'none'`.
- I licența ačhel nephendi (o autoroski decizia).

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

PULS si jekh 8-chibako ghid e ankalone ajutorosko ando jekh HTML file: 32 sekcii, jekh glasosa ghidimo Modo Urgențaki, metronomo CPR, timero e garroski, kartona e urgențaki le lokalo QR kodosa, triajo START thaj semnalizarea ande urgență. Bi fetch apeluri; localStorage numa te alosarés te ačhaves i kartona e urgențaki pe aparato; o butonurile e hartaki/e spitaloski phandaven externe servicii numa pe click. Educaționalo content, na lel o than certifikimone instruirimaske vaj telefonosko ko urgențako numero.
