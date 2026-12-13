# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.7.3 · **Ultima renovatio:** 2026-11-22

**Status:** experimentalis (contentum medicum a perito non comprobatum) · **Sine rete:** perfectum post primam onerationem; mappae/locus rete egent

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Plenum manuale primae opis, in uno plicae HTML.

**Applicatio viva:** https://chiuta.github.io/PULS/

![Imago ecrani](screenshot.en.png)

## Quid sit

PULS (v2.3.2 in applicatione, renovatum die 2026-10-19; contentum medicum ultimo die 2026-08-06 inspectum est nec clinice denuo comprobatum) est manuale primae opis in 8 linguis, cum 32 sectionibus et "Modo Necessitatis", qui te gradatim, voce, per manus operationes ducit. Contentum educativum esse declaratur, ab auctore ex normis ERC, AHA/ILCOR et OMS redditum, **sine comprobatione clinica ab instructore vel medico auctorizato**, et **non substituit** cursum auctorizatum, consilium medicum vel interventum professionalem; in vera necessitate, voca 112.

**Linguae:** totum manuale (gradus, paragraphi, notae, probatio circiter 96 quaestionum, glossarium, gradus Modi Necessitatis et ductus vocalis, historia, monitum), item titulus paginae et descriptio in 8 linguis praesto sunt; textus exportatus tesserae necessitatis (QR/PNG/impressio), summarium triagii exscriptum, data a te inscripta (inclusis lineis "Allergies:/Medication:" et nuntio proprio) et nomina propria (TelVerde, 112, SMURD) immutata manent. Translationes automaticae sunt nec a nativis locutoribus comprobatae; **omne contentum medicum translatum (CPR/AED, suffocatio, haemorrhagia/tourniquet, shock, anaphylaxis, ictus cerebri, infarctus cordis, convulsiones, hypoglycaemia, hypothermia, ustiones, venenatio, trauma, paediatria, prima ope psychologica, probatio, glossarium, Modus Necessitatis) a medico vel instructore auctorizato recensendum est**, praesertim doses et durationes (aspirinum 300 mg, refrigeratio 20 min, oculorum lavatio 15–20 min, 5–6 cm, 100–120/min); in fonte "tabletă necoptă" redditur "uncoated", fortasse error verificandus. Applicatio cursum vel vocationem 112 non substituit.

## Facultates

- **Sectiones (§0–§31):** aestimatio condicionis, quomodo 112 vocandum sit, CPR et AED, suffocatio, haemorrhagia et tourniquet, shock, anaphylaxis, ictus cerebri, infarctus cordis, convulsiones, hypoglycaemia, hypothermia, aestus ictus, submersio, venenatio, ustiones, electrocutio, fracturae, vulnera capitis, vulnera, vulnera oculorum, morsus et ictus, situs recuperationis, arcula primae opis, tessera mea necessitatis, triagium, signa necessitatis, prima ope paediatrica et psychologica, probatio scientiae, glossarium A–Z.
- **🆘 NECESSITAS NUNC:** modus ductus, cum gradibus et synthesi vocis (speechSynthesis navigatri, ubi praesto est).
- Metronomus CPR cum sono et vibratione, horologium vicissitudinis auxiliatorum, indicatio rhythmi ex accelerometro, horologium tourniquet.
- Tessera mea necessitatis (genus sanguinis, allergiae, morbi, medicamenta, contactus) cum exportatione/importatione `.json` et generatione codicis QR localis; data admonitiones in Modo Necessitatis ad personam accommodant.
- Triagium START cum indice laesorum, signa necessitatis (sirena, SOS Morse, stroboscopium, lux ubi sustinetur), activatio Modi Necessitatis concussione telephoni (DeviceMotion).
- Claves "Voca 112", "Mitte locum meum" (geolocatio + Web Share), "Nosocomium proximum".
- **Quaestio in manuali** (columna lateralis): totum textum 32 sectionum perquirit, sine diacriticis (e.g. "garou", "musc"), indicem filtrat; Enter sectionem optime congruentem aperit, Esc campum purgat.
- Probatio scientiae (usque ad decem quaestiones per circuitum), thema Noctis/Diei (in prima apertura praeferentiam systematis "lucis/tenebrarum" sequitur), impressio sectionis praesentis, clavis "Nuntia errorem" (mailto).

## Novae facultates (v2.2.0, 14 Octobris 2026)

**Contentum medicum (32 sectiones, gradus in Modo Necessitatis, valores et admonitiones) non mutatum est**; automatice verificatum: textus sectionum idem est atque in v2.1.4, praeter unam clavem in §25 additam.

### Responsio haptica
- Vibrationes breves et distinctae in actionibus interfaciei in Modo Necessitatis: apertio, electio condicionis, gradus proximus, gradus prior, ultimus gradus, "Turma advenit" et pressio "Voca 112". Commutator in menu sinistro et in vecte Modi Necessitatis (📳); electio in `localStorage` servatur (clavis `puls-haptic-v1`). Ubicumque navigatrum `navigator.vibrate` offert, sponte activa est; sine API commutatores celantur.
- Vibrationes **functionales** exstantes (metronomus CPR, signa SOS, admonitiones horologii) ab hoc commutatore non pendent et immutatae manserunt.
- **Limes:** iOS/Safari Vibration API non offert, ergo ibi nihil sentitur; in quibusdam telephonis vibratio in occasibus systematis inactiva est.

### Tessera QR necessitatis in toto ecrano
- Clavis "Tessera QR in toto ecrano" (in §25) dialogum aperit cum codice QR magno (cum zona quieta 4 modulorum, ut lectores requirunt) et textu tesserae infra, ut sine scansione quoque legi possit; aperiri etiam potest ex ecrano "Turma advenit". Dum dialogus apertus est, ecranum accensum servamus (ubi `Wake Lock` exstat). Optiones: servare ut PNG et imprimere (tesseram solam).
- **Correctio:** codificatio QR Latin-1 utebatur, ita diacritica Romanica (ă, ș, ț) in codice genito corrumpebantur; textus nunc ut UTF-8 codificatur (verificatum decodificatione per lectorem externum). Codex parvus in pagina nunc quoque zonam quietam et maiorem magnitudinem habet.
- **Secretum:** codex et PNG data tesserae **in textu aperto** continent; quisquis imaginem scandit, ea legit. Plicam ut documentum medicum personale tracta. Nihil e navigatro exit.
- **Limes:** non praestatur ut omnia instrumenta codicem legant; capacitas QR finita est (campi nimis longi capacitatem excedere possunt et applicatio nuntium monstrat).

### Perspicuitas et tutela exemplaris (fff-kit)

Unus ictus (vel Enter) in versione monstrata (`v 2.2.0 · 2026-10-14`) dialogum "Perspicuitas" aperit: hospites retis declarati (0 petitiones externae), claves repositionis localis cum magnitudinibus, API usae, magnitudo et SHA-256 plicae (cum verificatore pro plica deposita) et **tutela exemplaris** datorum applicationis in plicam `.fff.json` (optione cum tessera cryptata, AES-GCM 256 / PBKDF2; tessera recuperari non potest), importatio cum confirmatione, et deletio datorum applicationis. Kit (`fff-kit`, moduli: core, label, bundle) in `index.html` insertum est, nullas petitiones retis facit nec data exstantia mutat; sine eo applicatio eodem modo operatur. Nota: exemplar kit, si conservationem in instrumento signasti, **tesseram tuam necessitatis quoque** continet (`puls-card-v1`, data medica personalia). Optione "Exporta cryptatum" utere, si plica servabitur vel mittetur. Textus kit in 8 linguis sunt (ro, en, fr, it, es, pt, hu, de); **translationes fr/it/es/pt/hu/de machina factae sunt nec a nativis comprobatae**. Interfacies et contentum proprium applicationis quoque in 8 linguis praesto sunt (vide notam de linguis prope initium); translationes contenti automaticae sunt nec a nativis locutoribus comprobatae.

## Manuale usoris

1. Aperi paginam; naviga per menu sinistrum (vel ☰ in mobili).
2. In necessitate preme **🆘 NECESSITAS NUNC**, elige condicionem et gradus sequere ("Gradus proximus →", "← Retro"). Clavis "📞 VOCA 112 NUNC" vocationem incipit. `Esc` modum claudit.
3. Pro CPR aperi §3 et metronomum incipe (sonus/vibratio); instructiones in ecrano sequere.
4. In §2 "📍 Mitte locum meum" licentiam loci petit; "🏥 Nosocomium proximum" mappam telephoni aperit.
5. Imple "Tesseram meam necessitatis" (§25), dum quietus es; "💾 Exporta (.json)" tesseram servat, "📂 Importa" eam restituit, "▦ Genera codicem QR" codicem ab omni lectore QR legibilem creat.
6. Thema muta per "☾ Nox" / "☀ Dies"; "🖨️ Imprime sectionem praesentem" sectionem imprimit.
7. Exerce te in §30 Probatio scientiae; vocabula quaere in §31 Glossarium.

## Secretum et rete

- **Repositio localis:** unicus usus `localStorage` (clavis `puls-card-v1`) est exemplar optionale tesserae necessitatis, activum solum si signas "Serva tesseram in hoc instrumento"; sine signo tessera solum in memoria paginae manet (exporta eam in plicam, ne pereat). Nullae vocationes IndexedDB.
- **Repositio localis (additamentum v2.2.0):** clavis `puls-haptic-v1` solam electionem responsionis hapticae servat (`0`/`1`).
- **Rete:** nullum `fetch` nec resursa ex aliis locis oneratur; bibliotheca QR in plica inclusa est. Solae exitus e pagina sunt nexus/actiones ab usore incohatae: Google Maps (`maps.google.com`, `google.com/maps`) pro nosocomio/pharmacopolio et loco communicato, vocatio `tel:112`, `mailto:`, praeterea nexus ad fontes (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- Applicatio declarat: nullae crustulae, nulla analytica.

## Cursus localis / sine rete

Deprome `index.html` et in navigatro aperi; manuale sine interrete operatur. Solae claves mappae/nosocomii et communicatio loci nexum et applicationes instrumenti requirunt.

## Licentia

MIT — vide plicam `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Bibliothecae tertiarum partium in plica inclusae suas licentias servant (exempli gratia generator codicis QR a Kazuhiko Arase, MIT).

## Inspectio

Inspectio: 2026-10-10 — verificatum cum Playwright et axe-core (WCAG 2.1 AA, ambo themata); in codice verificatum: nullum `fetch`, nullum `localStorage`. Correctum: menu/dispositio pro ecranis angustis (regulae CSS pro ☰ deerant), contrastus colorum. Contentum medicum solum recensitum est, non clinice comprobatum — pro verificatione, consilium specialistae/instructoris auctorizati pete.

## Monitum, verificatio sine rete et quid desit (2026-10-27)

- **Monitum perpetuum in applicatione (2.3.9):** vectis visibilis in omnibus sectionibus et linea in Modo Necessitatis declarant "contentum a specialista (medico vel instructore auctorizato) non comprobatum esse — informationes educativae; in necessitate voca 112", cum nexu `tel:112`. Textus medicus **non mutatus est**. **PULS a medicis, SMURD vel Cruce Rubra non comprobatur** nec id affirmat; comprobatio a medico vel instructore auctorizato prior cura manet et **facta non est**.
- **Verificatio sine rete (statica, 2026-10-27):** `index.html` nullum `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, nec `<script>`/`<link>`/`<img>` ad inscriptiones externas spectantia continet; CSP habet `connect-src 'none'`. Solae inscriptiones externae sunt nexus quos ipse aperis (fontes: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) et commentaria licentiae bibliothecae QR. **Conclusio:** manuale, metronomus CPR, probatio et Modus Necessitatis post primam onerationem plene sine rete operantur (service worker); solae claves mappae/nosocomii et communicatio loci interrete et applicationibus instrumenti egent. Lectio vocalis synthesi vocis navigatri utitur (quaedam voces online esse possunt, extra potestatem applicationis). Haec est verificatio statica, non probatio in instrumentis.
- **Metronomus CPR:** iam exstabat (sonus + vibratio, 100–120/min), una cum horologio vicissitudinis auxiliatorum.
- **Illustrationes pro situbus:** diagramma situs recuperationis (§23) et mensura frequentiae compressionum exstant; **illustrationes additae pro aliis situbus/manibus operationibus: consilio, non effectae** (delineandae et a specialista comprobandae essent). Situs textu in sectionibus suis describuntur; textus non mutatus est.
- **Comprobatio externa (medicus, SMURD, Crux Rubra): non facta.** Hoc in codice effici non potest; auctoris munus manet.

## 2.4.0: verificatio sine rete exsecutabilis (2026-10-27)

- Verificatio statica sine rete in 2.3.9 descripta nunc est **probatio repetibilis**: `tests/offline-static.test.mjs` (sine navigatro) `index.html` et `sw.js` perscrutatur et deficit, si invenit `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/`import()` dynamicum in scriptis, quodlibet resursum externum sponte oneratum (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), CSP quae non est `default-src 'none'` / `connect-src 'none'` / `script-src` solo per hash, hospitem externum extra indicem notum nexuum quos ipse aperis, inscriptionem absolutam vel tractationem cross-origin in `sw.js`, vel monitum "a specialista non comprobatum / voca 112" in aliqua ex 8 linguis deesse (34 verificationes; probatio mutationis confirmavit eam deprehendere `fetch` iniectum, stylum externum et CSP laxatam).
- **Codicem solum verificat**; nullum contentum medicum non aestimat nec mutat, nec probationem in instrumentis realibus substituit. Status manet **experimentalis**: **PULS adhuc a medicis, SMURD vel Cruce Rubra non comprobatur**.
- **Adhuc consilio, non effectum:** illustrationes additae pro aliis situbus/manibus operationibus (delineandae et a specialista comprobandae essent — hic non creatae); comprobatio a medico vel instructore auctorizato.

## 2.5.0: recensio documentaria contenti medici ab AI (2026-10-28)

- **Non comprobatio.** `docs/REVIZUIRE-MEDICALA.md` assertiones medicas concretas applicationis cum normis publicis comparat (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/American Red Cross 2024, OMS, WMS 2019, NHS Wales, British Red Cross, British Burn Association, folia productorum), tabulam post tabulam, cum URL fontis, anno et iudicio (congruit / differt / specialistae relictum / non verificatum). A Claude (AI) rogatu factum est; **non est comprobatio specialistae nec eam substituit**. PULS **non** est "medice approbatum" et manet **experimentale**.
- **Correctum (3 discrepantiae manifestae, in omnibus 8 linguis):** lavatio vulneris morsus animalis 5 -> 15 minuta (OMS); sublata est "technica duorum digitorum pro infantibus accepta manet" (AHA/AAP 2025, RCUK 2025); tempus tenendi autoinjectoris adrenalini 3 s -> 3 s (EpiPen) vel 10 s (Jext) (folia productorum). In fr/it/es/pt/de/hu solum valores/deletiones applicatae sunt; locutio "sequere instructiones in instrumento" solum in ro/en exstat: **recensenda**.
- **Non mutatum:** omnia ambigua vel iudicium clinicum requirentia (e.g. technica pulsationum thoracis in suffocatione infantis, elevatio crurum in shock, secunda dosis adrenalini in 5 vs 5-15 minutis, "tabletă necoptă") et 33 assertiones non verificatae, in documento pro specialista enumeratae.
- Linea visibilis in pagina principali et introitus in Historia declarant: "Contentum documentarie ab AI recensitum cum ERC 2025, AHA 2025 et AHA/American Red Cross 2024; a specialista non comprobatum." Monita exstantia immutata sunt.
- Probationes: probatio statica sine rete 34/34, series functionalis 52/52 (correctionem medicam non aestimant; `axe-core` non installatum est, ergo verificationes accessibilitatis axe non cucurrerunt).

## 2.5.1: secunda recensio documentaria (2026-10-28)

- **Adhuc non comprobatio.** 33 assertiones in 2.5.0 "non verificatae" notatae cum normis et fontibus publicis iterum inspectae sunt (tabula cum URL, anno, iudicio: `docs/REVIZUIRE-MEDICALA.md`). Eventus: 23 congruunt (quaedam solum ex parte vel cum fontibus non normativis), 5 ambiguae, 5 non verificatae manent, 0 manifeste differunt. Nullus numerus exstans mutatus est.
- **Additum:** nota in §4 Suffocatio ("post pulsationes abdominis vel thoracis persona a medico examinanda est"; ERC 2025) et locutio "sequere instructiones in instrumento" pro autoinjectore in fr/it/es/pt/de/hu. Ambo in fr/it/es/pt/de/hu **translationes machina factae sunt, recensendae**.
- Status manet **experimentalis**; monita et linea "ab AI recensitum, non comprobatum" immutata sunt. Limites instrumenti lectionis in documento describuntur.
- Probationes: probatio statica sine rete 34/34, series functionalis 52/52 (correctionem medicam non aestimant; `axe-core` non installatum est, ergo verificationes axe non cucurrerunt).

## Historia / Index mutationum

### 2.5.1 — 2026-10-28 (prior: 2.5.0)

Secunda recensio documentaria (AI, non specialista): 33 assertiones iterum inspectae (23 congruunt, 5 ambiguae, 5 non verificatae, 0 differunt); addita nota "aestimatio medica post pulsationes" in §4 et locutio autoinjectoris in 6 linguis (translatio machina facta, recensenda); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 2026-10-28 (prior: 2.4.0)

Recensio documentaria ab AI (non specialista): 3 correctiones medicae (lavatio morsus 15 min; technica duorum digitorum infantium sublata; tenere autoinjectorem 3 s EpiPen / 10 s Jext), linea "ab AI recensitum, non comprobatum", `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 2026-10-27 (prior: 2.3.9)

Verificatio statica sine rete exsecutabilis (`tests/offline-static.test.mjs`). Nulla mutatio in conductu applicationis nec in contento medico.

### 2.3.9 — 2026-10-27 (prior: 2.3.8)

Vectis monitus perpetui "contentum a specialista non comprobatum; voca 112"; verificatio sine rete documentata. Contentum medicum immutatum.

### 2.3.7 — 2026-10-23

Inspectio: importatio tesserae necessitatis nunc plicas supra 256 KB et JSON non-obiectum (`null`, indices) respuit et campum plicae restituit, ut eadem plica iterum importari possit. Contentum medicum immutatum.

### 2.3.5 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus et magnitudo textus correctae.
- 2.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking
- 2.3.3 — 2026-10-22: Accessibilitas: exacte unum H1 in pagina (titulus domus nunc elementum gradus 2 est ut gradus 1 annuntiatum; aspectus immutatus). Mobile: omnis textus ad minimum 12 px elevatus; nexus pedis et commutator "versionum vetustiorum" aream tactus maiorem habent; claves NECESSITATIS saltem 44-48 px altae sunt.
- 2.3.2 — 2026-10-19: totum manuale, probatio, glossarium, Modus Necessitatis et ductus vocalis in en, fr, it, es, pt, de, hu translata sunt (circiter 1 180 novae claves); in 2.3.2 titulus paginae et meta descriptio quoque linguam sequuntur. Linea "in Romanica manet" sublata est. Contentum medicum a medico vel instructore auctorizato recensendum est.
- 2.2.0 — 2026-10-14: responsio haptica optionalis pro gradibus in Modo Necessitatis; tessera QR necessitatis in toto ecrano (PNG, impressio); QR pro diacriticis correctus (UTF-8); fff-kit (Perspicuitas + tutela exemplaris). Contentum medicum immutatum.

- 2.1.4 — 2026-10-12: versio et dies ultimae renovationis in applicatione monstrantur (contentum medicum immutatum).

v2.1.3 (11 Octobris 2026):
- Vectis superior in mobili: clavis ☰ nunc textum "Menu" quoque monstrat (antea solum iconem); textus infra 340 px celatur.
- Tessera mea necessitatis: capsa optionalis "Serva tesseram in hoc instrumento" (sponte inactiva; data solum in `localStorage` huius navigatri eunt, cum monito pro instrumentis communibus; signo remoto exemplar deletur) et clavis "Dele tesseram". Sine signo tessera solum in memoria manet, ut antea; exportatio/importatio `.json` immutata est.
- Hashes CSP recomputati; axe-core = 0 violationes in 1280 et 360 px.

v2.1.2 (11 Octobris 2026):
- Quaestio in toto manuali in columna laterali; thema initiale `prefers-color-scheme` sequitur; hero primae sectionis margines 16 px in ecranis ≤ 900 px habet (antea 44 px paddingis, textus ~240 px latus in 360 px manebat). Hash CSP recomputatus; axe-core = 0 violationes in 1280 et 360 px, in ambobus thematibus.

v2.1.1 (11 Octobris 2026):
- Margines laterales 16 px in ecranis ≤ 900 px (antea 44 px, quod textum in 360 px angustabat).
- Accessibilitas: vectis superior est `<header>`, tituli pedis sunt h2 (ordo rectus); axe-core = 0 violationes in 1280 et 360 px.
- Addita est politica CSP (`<meta>`): scripta solum per hash, `connect-src 'none'`.
- Licentia non declarata manet (auctoris decisio).

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

PULS est manuale primae opis in 8 linguis in uno plicae HTML: 32 sectiones, Modus Necessitatis voce ductus, metronomus CPR, horologium tourniquet, tessera necessitatis cum codice QR locali, triagium START et signa necessitatis. Nullae vocationes fetch; localStorage solum si optas tesseram necessitatis in instrumento servare; claves mappae/nosocomii servitia externa solum in ictu aperiunt. Contentum educativum, non substitutum instructionis certificatae vel vocationis numeri necessitatis.
