# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.7.3 · **Soñki yañartma:** 22 Kasım 2026

**Vaziyet:** tecribe (tibbiy mazmun mütehassıs tarafından tasdiqlanmağan) · **Oflayn:** ilk yüklengennen soñ tam; haritalar/yer içün internet kerek

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir HTML dosyasında tam ilk yardım rehberi.

**Canlı ilova:** https://chiuta.github.io/PULS/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

PULS (ilovede v2.3.2, 19.10.2026 tarihinde yañartılğan; tibbiy mazmun soñki kere 06.08.2026 tarihinde teşkerilgen ve klinik cihetten tekrar tasdiqlanmağan), 8 tilde, 32 bölümlik ilk yardım rehberidir ve areketler boyunca sizni adım-adım, sesli olaraq yolbaşçılıq etken "Acil Vaziyet Rejimi"ne maliktir. Mazmun maarif maqsatlı dep ilân etilgen, müellif tarafından ERC, AHA/ILCOR ve JSÖ (WHO) rehberlerine esasen azırlanğan, **vekâletli bir muallim yaki tabip tarafından klinik tasdiqlanmağan** ve vekâletli bir kursnıñ, tibbiy tavsiyeniñ yaki peşekâr müdahalenin **yerini tutmay**; hakiyiy bir acil vaziyette 112'ni çağırıñız.

**Tiller:** rehberniñ tamamı (adımlar, paragraflar, notlar, takriben 96 sualli test, lugat, Acil Vaziyet Rejimi adımları ve sesli yolbaşçılıq, tarih, mesuliyet inkârı), şeyle de saife serlevası ve tasviri 8 tilde mevcut; acil vaziyet kartınıñ ihraç etilgen metni (QR/PNG/basma), kopiyalanğan triaj hulâsası, siz yazğan malümat ("Allergiyalar:/Derman:" satırları ve şahsiy mesaj dahil) ve has isimler (TelVerde, 112, SMURD) olğanı kibi qala. Tercimeler avtomatik olıp ana tilli olğanlar tarafından tasdiqlanmağan; **tercime etilgen bütün tibbiy mazmun (CPR/AED, boğulma, qan ketüv/turnike, şok, anafilaksiya, insult, yürek tutması, tutqunlıqlar, gipoglikemiya, gipotermiya, köyükler, zeerlenüv, travma, pediatriya, psikologik ilk yardım, test, lugat, Acil Vaziyet Rejimi) tabip yaki vekâletli muallim tarafından közden keçirilmesi kerek**, ası doz ve müddetler (aspirin 300 mg, 20 daq soğutuv, 15–20 daq közni yuvuv, 5–6 sm, daqiqada 100–120); menba metninde "tabletă necoptă" ifadesi "uncoated" (qaplamasız) olaraq berilgen, belki teşkerilmesi kerek bir yañlışlıq. İlova kursnıñ yaki 112'ni çağırmanıñ yerini tutmay.

## İmkânlar

- **Bölümler (§0–§31):** vaziyetni añlav, 112'ni nasıl çağırmalı, CPR ve AED, boğulma, qan ketüv ve turnike, şok, anafilaksiya, insult, yürek tutması, tutqunlıqlar, gipoglikemiya, gipotermiya, issi urması, suvğa batuv, zeerlenüv, köyükler, elektrik urması, sınıqlar, baş jarahatları, yaralar, köz jarahatları, ısırıqlar ve çaqmalar, kenelüv vaziyeti, ilk yardım çantası, acil vaziyet kartım, triaj, acil vaziyet işaretleri, pediatrik ve psikologik ilk yardım, bilgi testi, A–Z lugat.
- **🆘 ENDİ ACİL VAZİYET:** adımlar ve sesli sintez (brauzerniñ speechSynthesis imkânı, bar olğan yerde) ile yolbaşçılıqlı rejim.
- Ses ve titreşimli CPR metronomı, qurtarıcılar almaşuv sayğıcı, akselerometrden ritm teskeri, turnike sayğıcı.
- Acil vaziyet kartım (qan grupası, allergiyalar, hastalıqlar, derman, alaqa) `.json` ihraç/idxal ve yerli QR kod yaratuv ile; malümat Acil Vaziyet Rejimindeki añdarmalarnı şahsiyleştire.
- Yaralılar cedveli ile START triaj, acil vaziyet işaretleri (sirena, SOS Morze, strobo, destekleñen yerde fışqı), telefonnı sarsıp Acil Vaziyet Rejimini işletüv (DeviceMotion).
- "112'ni çağır", "Yerimni yüber" (coğrafiy yer + Web Share), "Eñ yaqın hastane" tüymeleri.
- **Rehberde qıdıruv** (yan panel): 32 bölümniñ tam metninde, diakritiksiz qıdıra (meselâ "garou", "musc"), menüni süze; Enter eñ yahşı kelgen bölümni aça, Esc sahanı temizley.
- Bilgi testi (devir başına on suale qadar), Gece/Kündüz teması (ilk açılışta sistemniñ "açıq/qaranğı" tercihini ardılay), cari bölümniñ basılması, "Hata haqqında haber ber" tüymesi (mailto).

## Yañı imkânlar (v2.2.0, 14 Oktâbr 2026)

**Tibbiy mazmun (32 bölüm, Acil Vaziyet Rejimindeki adımlar, deñerler ve añdarmalar) deñişmegen**; avtomatik teşkerilgen: bölümlerniñ metni §25'ke qoşulğan bir tüyme müstesna, v2.1.4'tekinen aynıdır.

### Haptik (titreşimli) cevap
- Acil Vaziyet Rejiminde arayüz areketlerinde qısqa, ayırt etilgen titreşimler: açuv, vaziyetni saylav, soñraki adım, evelki adım, soñki adım, "Ekip keldi" ve "112'ni çağır"ğa basuv. Sol menüde ve Acil Vaziyet Rejimi panelinde (📳) açuv/qapatuv tüymesi; saylav `localStorage`'de saqlana (açar `puls-haptic-v1`). Brauzer `navigator.vibrate` bergen her yerde ögünden açıq; API olmasa, tüymeler gizlene.
- Mevcut **işlevsel** titreşimler (CPR metronomı, SOS işaretleri, sayğıç añdarmaları) bu tüymege bağlı degil ve deñişmegen.
- **Sıñır:** iOS/Safari Titreşim API'sini bermey, onıñ içün anda hiç bir şey duyulmay; bazı telefonlarda titreşim sistema sazlamalarında ayrılğan.

### Tam ekran acil vaziyet QR kartı
- "Tam ekran QR kartı" tüymesi (§25'te) büyük bir QR kod (okuyıcılar talap etkenindey 4 modullik sessiz zonası ile) ve onıñ astında kartnıñ metni olğan bir diyalog aça, şuña köre taramasız da oqumaq mümkün; ayrıca "Ekip keldi" ekranından da açılıp ola. Diyalog açıq vaqıtta ekranı yanıq tutamız (`Wake Lock` olğanda). Variantlar: PNG olaraq saqlav ve basma (yalıñız kart).
- **Tüzetme:** QR kodlaması Latin-1 qullanğan edi, onıñ içün romen diakritikleri (ă, ș, ț) yaratılğan kodda bozulğan edi; metin endi UTF-8 olaraq kodlana (haricî okuyıcı ile deşifrlep teşkerilgen). Saifedeki küçük kodnıñ da endi sessiz zonası ve büyükçe ölçüsi bar.
- **Mahremlik:** kod ve PNG kartnıñ malümatını **açıq metin olaraq** ihtiva ete; suretni tarağan er kes olarnı oqur. Dosyağa şahsiy tibbiy vesika kibi munasebet etiñiz. Brauzerden hiç bir şey çıqmay.
- **Sıñır:** er bir cihaznıñ kodnı oquvına kefalet yoq; QR sığımı sıñırlı (pek uzun sahalar sığımnı aşa bilir ve ilova bir haber köstere).

### Şeffaflıq ve yedekleme (fff-kit)

Köstergen versiyağa (`v 2.2.0 · 2026-10-14`) bir basuv (yaki Enter) "Şeffaflıq" diyalogını aça: bildirilgen şebeke sunucıları (0 haricî talap), ölçüleri ile yerli saqlav açarları, qullanılğan API'ler, dosyanıñ ölçüsi ve SHA-256 deñeri (yüklenip alınğan dosya içün teşkerici ile) ve ilovenin malümatınıñ bir `.fff.json` dosyasına **yedeklenüvi** (istege köre parol ile şifrelengen, AES-GCM 256 / PBKDF2; parol keri tiklenip olmay), tasdıq ile idxal ve ilovenin malümatınıñ silinüvi. Kit (`fff-kit`, modüller: core, label, bundle) `index.html`ge yapıştırılğan, şebeke talaplarını yapmay ve mevcut malümatnı deñiştirmey; onsız da ilova aynı çalışa. Nota: cihazda saqlamanı işaretlegen olsañız, kitniñ yedegi **acil vaziyet kartıñıznı da** ihtiva ete (`puls-card-v1`, şahsiy tibbiy malümat). Dosya saqlanacaq yaki yüberilecek olsa, "Şifrelengen ihraç" variantını qullanıñız. Kitniñ metinleri 8 tilde (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de tercimeleri maşina tercimesi ve ana tilli olğanlar tarafından teşkerilmegen**. İlovenin öz arayüzi ve mazmunı da 8 tilde mevcut (yuqarıdaki til notasına baqıñız); mazmun tercimeleri avtomatik ve ana tilli olğanlar tarafından tasdiqlanmağan.

## Qullanıcı rehberi

1. Saifeni açıñız; sol menü (mobilde ☰) ile yürüñiz.
2. Acil vaziyette **🆘 ENDİ ACİL VAZİYET** tüymesine basıñız, vaziyetni saylañız ve adımlarğa ardıñ ("Soñraki adım →", "← Keri"). "📞 112'Nİ ENDİ ÇAĞIR" tüymesi çağırmanı başlata. `Esc` rejimni qapata.
3. CPR içün §3'nı açıñız ve metronomnı başlatıñız (ses/titreşim); ekrandaki talimatlarğa ardıñ.
4. §2'de "📍 Yerimni yüber" yer ruhsatını sora; "🏥 Eñ yaqın hastane" telefonnıñ haritasını aça.
5. Sakin vaqıtta "Acil vaziyet kartım"nı (§25) toldurıñız; "💾 İhraç (.json)" kartnı saqlay, "📂 İdxal" tikley, "▦ QR kod yarat" er bir QR okuyıcı oqup olğan bir kod yarata.
6. Temanı "☾ Gece" / "☀ Kündüz" ile deñiştiriñiz; "🖨️ Cari bölümni bas" bölümni bası.
7. §30 Bilgi testi ile temrin yapıñız; terminlerni §31 Lugatta qıdırıñız.

## Mahremlik ve şebeke

- **Yerli saqlav:** `localStorage`niñ yalıñız qullanuvı (açar `puls-card-v1`) acil vaziyet kartınıñ istege köre nusıasıdır, o da yalıñız "Kartnı bu cihazda sakla" işaretlengen olsa işley; işaretsiz kart yalıñız saifeniñ hafızasında qala (yoqatmamaq içün dosyağa ihraç etiñiz). IndexedDB çağırmaları yoq.
- **Yerli saqlav (v2.2.0 qoşuntısı):** `puls-haptic-v1` açarı yalıñız titreşimli cevap saylavını saqlay (`0`/`1`).
- **Şebeke:** `fetch` yoq ve başqa saytlardan yüklengen çeşme yoq; QR kitaphanesi dosyanıñ içinde. Saifeden yegane çıqışlar qullanıcı başlatqan bağlantılar/areketlerdir: hastane/aptek ve paylaşılğan yer içün Google Maps (`maps.google.com`, `google.com/maps`), `tel:112` çağırması, `mailto:`, ve ayrıca menba bağlantıları (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- İlova şunı ilân ete: cookie yoq, analitika yoq.

## Yerli / oflayn işletüv

`index.html` dosyasını yüklep alıñız ve brauzerde açıñız; rehber internetsiz çalışa. Yalıñız harita/hastane tüymeleri ve yer paylaşuvı bağlantığa ve cihaznıñ ilovelerine muhtac.

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyağa qoşulğan üçünci taraf kitaphaneleri öz lisenziyalarını saqlay (meselâ Kazuhiko Arase'niñ QR kod yaratıcısı, MIT).

## Teşkerüv

Teşkerüv: 2026-10-10 — Playwright ve axe-core ile teşkerilgen (WCAG 2.1 AA, eki tema da); kodda teşkerilgen: `fetch` yoq, `localStorage` yoq. Tüzetilgenler: dar ekranlar içün menü/yerleşim (☰ içün CSS qaideleri yoq edi), renk kontrastı. Tibbiy mazmun yalıñız közden keçirilgen, klinik cihetten tasdiqlanmağan — teşkerüv içün vekâletli mütehassıs/muallimniñ fikrini soraşıñız.

## Añdarma, oflayn teşkerüv ve neler yoq (2026-10-27)

- **İlovede daimiy añdarma (2.3.9):** er bölümde körüngen bir panel ve Acil Vaziyet Rejiminde bir satır "mazmun mütehassıs (tabip yaki vekâletli muallim) tarafından tasdiqlanmağan — maarif malümatı; acil vaziyette 112'ni çağırıñız" dep bildire, `tel:112` bağlantısı ile. Tibbiy metin **deñiştirilmegen**. **PULS tabipler, SMURD yaki Qızıl Haç tarafından tasdiqlanmağan** ve böyle iddiası yoq; tabip yaki vekâletli muallim tarafından tasdiqlav ögün vazife olıp qala ve **yapılmağan**.
- **Oflayn teşkerüv (statik, 2026-10-27):** `index.html`de `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)` yoq, haricî adreslerge köstergen `<script>`/`<link>`/`<img>` da yoq; CSP'de `connect-src 'none'` bar. Yegane haricî adreslar özüñiz açqan bağlantılar (menbalar: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) ve QR kitaphanesiniñ lisenziya şerhleri. **Netice:** rehber, CPR metronomı, test ve Acil Vaziyet Rejimi ilk yüklengennen soñ (service worker) tamamen oflayn çalışa; yalıñız harita/hastane tüymeleri ve yer paylaşuvı internetke ve cihaznıñ ilovelerine muhtac. Sesli oqumaq brauzerniñ nutuq sintezini qullana (bazı sesler onlayn ola bilir, ilovenin nezaretinden tışarıda). Bu statik teşkerüv, cihazlarda test degil.
- **CPR metronomı:** evelden bar edi (ses + titreşim, daqiqada 100–120), qurtarıcılar almaşuv sayğıcı ile birge.
- **Vaziyetler içün illüstrasiyalar:** kenelüv vaziyeti şeması (§23) ve basım sür'eti köstergeci bar; **diger vaziyetler/manevralar içün qoşumça illüstrasiyalar: planlaştırılğan, yapılmağan** (olarnıñ mütehassıs tarafından çizilmesi ve tasdiqlanması kerek). Vaziyetler öz bölümlerinde metin olaraq tasvirlengen; metin deñiştirilmegen.
- **Haricî tasdiqlav (tabip, SMURD, Qızıl Haç): yapılmağan.** Bu kodda yapılıp olmay; müellifniñ vazifesi olıp qala.

## 2.4.0: işletilip olğan oflayn teşkerüv (2026-10-27)

- 2.3.9'da tasvirlengen statik oflayn teşkerüv endi **tekrarlanıp olğan testtir**: `tests/offline-static.test.mjs` (brauzersiz) `index.html` ve `sw.js` dosyalarını taray ve şunlarnı tapsa muvafaqiyetsiz ola: skriptlerde `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dinamik `import()`, avtomatik yüklengen er bir haricî çeşme (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), `default-src 'none'` / `connect-src 'none'` / yalıñız heş-lı `script-src` olmağan CSP, özüñiz açqan bağlantılarnıñ belli cedveliniñ tışında haricî sunucı, `sw.js`de mutlaq URL yaki cross-origin işleme, yaki 8 tilniñ erbirinde "mütehassıs tarafından tasdiqlanmağan / 112'ni çağırıñız" añdarmasınıñ yoqluğı (34 teşkerüv; mutasiya testi eñgizilgen `fetch`, haricî stil cedveli ve gevşetilgen CSP tutulğanını tasdiqlagan).
- **Yalıñız kodnı teşkere**; hiç bir tibbiy mazmunnı bahalamay ve deñiştirmey, ve hakiyiy cihazlarda testniñ yerini tutmay. Vaziyet **tecribe** olıp qala: **PULS ele de tabipler, SMURD yaki Qızıl Haç tarafından tasdiqlanmağan**.
- **Ele de planlaştırılğan, yapılmağan:** diger vaziyetler/manevralar içün qoşumça illüstrasiyalar (olarnıñ mütehassıs tarafından çizilmesi ve tasdiqlanması kerek — munda yaratılmağan); tabip yaki vekâletli muallim tarafından tasdiqlav.

## 2.5.0: tibbiy mazmunnıñ yapay zekâ tarafından vesiqalı közden keçirilüvi (2026-10-28)

- **Tasdiqlav degil.** `docs/REVIZUIRE-MEDICALA.md` ilovenin muayyen tibbiy iddialarını açıq rehberlernen (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/Amerikan Qızıl Haçı 2024, JSÖ, WMS 2019, NHS Wales, Britan Qızıl Haçı, Britan Köyük Cemiyeti, mahsulat prospektleri) cedvelmen-cedvel, menba URL'si, yıl ve bir hükümnen (muvafıq / farqlı / mütehassısqa qaldırılğan / tasdiqlanmağan) ölçeştire. İstek üzerine Claude (yapay zekâ) tarafından yapılğan; **mütehassıs tasdiqlavı degil ve onıñ yerini tutmay**. PULS "tibben tasdiqlanğan" **degil** ve **tecribe** olıp qala.
- **Tüzetilgenler (3 açıq tenasüpsizlik, 8 tilniñ ekisi de):** ğayvan ısırığı yarasınıñ yuvulması 5 -> 15 daqiqa (JSÖ); "eki barmaq usulı bebekler içün qabul etilmekte devam ete" ifadesi çıqarıldı (AHA/AAP 2025, RCUK 2025); adrenalin avto-injektorını basıp tutuv müddeti 3 san -> 3 san (EpiPen) yaki 10 san (Jext) (mahsulat prospektleri). fr/it/es/pt/de/hu tillerinde yalıñız deñerler/çıqarmalar tatbiq etilgen; "cihaznıñ talimatlarına ardıñ" ifadesi yalıñız ro/en tillerinde bar: **közden keçirilecek**.
- **Deñiştirilmegenler:** muğlaq yaki klinik fikir talap etken er şey (meselâ bebekte boğulmada köküs basım usulı, şokta ayaqlarnı kötermek, 5 ve 5-15 daqiqada eki­nci adrenalin dozası, "tabletă necoptă") ve mütehassıs içün vesiqada cedvellengen 33 tasdiqlanmağan iddia.
- Ana saifede körüngen bir satır ve Tarihte bir yazı şunı bildire: "Mazmun ERC 2025, AHA 2025 ve AHA/Amerikan Qızıl Haçı 2024'ge köre yapay zekâ tarafından vesiqalı közden keçirilgen; mütehassıs tarafından tasdiqlanmağan." Mevcut añdarmalar deñişmegen.
- Testler: statik oflayn test 34/34, işlevsel paket 52/52 (tibbiy doğrulıqnı bahalamaylar; `axe-core` qurulmağan, onıñ içün axe erişilebilirlik teşkerüvleri çalışmadı).

## 2.5.1: ekinci vesiqalı közden keçirüv (2026-10-28)

- **Ele de tasdiqlav degil.** 2.5.0'da "tasdiqlanmağan" dep işaretlengen 33 iddia rehberlerge ve açıq menbalarğa köre tekrar teşkerildi (URL, yıl ve hükümli cedvel: `docs/REVIZUIRE-MEDICALA.md`). Netice: 23 muvafıq (bazıları yalıñız qısmen yaki rehber olmağan menbalarğa köre), 5 muğlaq, 5 tasdiqlanmağan qala, 0 açıq farqlı. Mevcut er hangi sayı deñiştirilmedi.
- **Qoşulğanlar:** §4 Boğulmada bir not ("qarın yaki köküs basımlarından soñ şahıs tabip tarafından muayene etilmeli"; ERC 2025) ve fr/it/es/pt/de/hu tillerinde avto-injektor içün "cihaznıñ talimatlarına ardıñ" ifadesi. fr/it/es/pt/de/hu tillerindeki ekisi de **maşina tercimesi, közden keçirilecek**.
- Vaziyet **tecribe** olıp qala; añdarmalar ve "yapay zekâ tarafından közden keçirilgen, tasdiqlanmağan" satırı deñişmegen. Oqumaq vastasınıñ sıñırları vesiqada tasvirlengen.
- Testler: statik oflayn test 34/34, işlevsel paket 52/52 (tibbiy doğrulıqnı bahalamaylar; `axe-core` qurulmağan, onıñ içün axe teşkerüvleri çalışmadı).

## Tarih / Deñişiklikler jurnalı

### 2.5.1 — 2026-10-28 (evelki: 2.5.0)

İkinci vesiqalı közden keçirüv (yapay zekâ, mütehassıs degil): 33 iddia tekrar teşkerilgen (23 muvafıq, 5 muğlaq, 5 tasdiqlanmağan, 0 farqlı); §4'ke "basımlardan soñ tibbiy bahalav" notası ve 6 tilde avto-injektor ifadesi qoşulğan (maşina tercimesi, közden keçirilecek); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 2026-10-28 (evelki: 2.4.0)

Yapay zekâ tarafından vesiqalı közden keçirüv (mütehassıs degil): 3 tibbiy tüzetme (ğayvan ısırığı yuvuv 15 daq; bebekler içün eki barmaq usulı çıqarılğan; avto-injektor basıp tutuv 3 san EpiPen / 10 san Jext), "yapay zekâ tarafından közden keçirilgen, tasdiqlanmağan" satırı, `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 2026-10-27 (evelki: 2.3.9)

İşletilip olğan statik oflayn teşkerüv (`tests/offline-static.test.mjs`). İlovenin areketinde yaki tibbiy mazmunında deñişiklik yoq.

### 2.3.9 — 2026-10-27 (evelki: 2.3.8)

Daimiy añdarma paneli "mazmun mütehassıs tarafından tasdiqlanmağan; 112'ni çağırıñız"; oflayn teşkerüv vesiqalanğan. Tibbiy mazmun deñişmegen.

### 2.3.7 — 2026-10-23

Teşkerüv: acil vaziyet kartı idxalı endi 256 KB'dan büyük dosyalarnı ve obyekt olmağan JSON'nı (`null`, massivler) red ete ve dosya sahasını sıfırlay, şuña köre aynı dosyanı tekrar idxal etmek mümkün. Tibbiy mazmun deñişmegen.

### 2.3.5 — 2026-10-22

fff-kit 1.1.4: tuşuv nışanları ve eñ az metin ölçüsi; tuşuv nışanları ve metin ölçüsi tüzetilgen.
- 2.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 tekrarlama, clickjacking'ge qarşı qorçalav
- 2.3.3 — 2026-10-22: Erişilebilirlik: saifede tam bir H1 (ana saife serlevası endi 1-nci derece olaraq añdarılğan 2-nci derece unsurdır; körünüş deñişmegen). Mobil: bütün metin eñ az 12 px'ge köterilgen; alt malümat bağlantıları ve "eski versiyalar" tüymesi büyükçe tuşuv sahasına malik; ACİL VAZİYET tüymeleri eñ az 44-48 px yüksek.
- 2.3.2 — 2026-10-19: rehberniñ tamamı, test, lugat, Acil Vaziyet Rejimi ve sesli yolbaşçılıq en, fr, it, es, pt, de, hu tillerine tercime etilgen (takriben 1 180 yañı açar); 2.3.2'de saife serlevası ve meta tasviri de tilni ardılay. "Romen tilinde qala" satırı çıqarıldı. Tibbiy mazmun tabip yaki vekâletli muallim tarafından közden keçirilmesi kerek.
- 2.2.0 — 2026-10-14: Acil Vaziyet Rejimi adımları içün istege köre titreşimli cevap; tam ekran acil vaziyet QR kartı (PNG, basma); diakritikler içün QR tüzetmesi (UTF-8); fff-kit (Şeffaflıq + yedekleme). Tibbiy mazmun deñişmegen.

- 2.1.4 — 2026-10-12: versiya ve soñki yañartma tarihi ilovede köstergen (tibbiy mazmun deñişmegen).

v2.1.3 (11 Oktâbr 2026):
- Mobilde üst panel: ☰ tüymesi endi "Menü" metnini de köstere (evelde yalıñız nışan); metin 340 px'ten aşağıda gizlene.
- Acil vaziyet kartım: istege köre "Kartnı bu cihazda sakla" qutusı (ögünden ayrılğan; malümat yalıñız bu brauzerniñ `localStorage`ine kete, paylaşılğan cihazlar içün añdarma ile; işaretni almaq nusıanı sile) ve "Kartnı sil" tüymesi. İşaretsiz kart evelki kibi yalıñız hafızada qala; `.json` ihraç/idxal deñişmegen.
- CSP heşleri tekrar esaplandı; axe-core = 1280 ve 360 px'te 0 buzuluv.

v2.1.2 (11 Oktâbr 2026):
- Yan panelde tüm rehberde qıdıruv; başlanğıç tema `prefers-color-scheme`ni ardılay; birinci bölümniñ hero sahası ≤ 900 px ekranlarda 16 px qıyı boşluqlarına malik (evelde 44 px doldırma, metin 360 px'te ~240 px enli qala edi). CSP heşi tekrar esaplandı; axe-core = 1280 ve 360 px'te, eki temada da 0 buzuluv.

v2.1.1 (11 Oktâbr 2026):
- ≤ 900 px ekranlarda 16 px yan qıyı boşluqları (evelde 44 px, bu 360 px'te metinni daraltqan edi).
- Erişilebilirlik: üst panel bir `<header>`, alt malümat serlevaları h2 (doğru sıra); axe-core = 1280 ve 360 px'te 0 buzuluv.
- CSP siyaseti (`<meta>`) qoşuldı: skriptler yalıñız heş ile, `connect-src 'none'`.
- Lisenziya ilân etilmegen olıp qala (müellifniñ qararı).

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alaqa: alexio@trom.tf

## Hulâsa

PULS — bir HTML dosyasında 8 tilli ilk yardım rehberidir: 32 bölüm, sesli yolbaşçılıqlı Acil Vaziyet Rejimi, CPR metronomı, turnike sayğıcı, yerli QR kodlı acil vaziyet kartı, START triaj ve acil vaziyet işaretleri. `fetch` çağırmaları yoq; localStorage yalıñız acil vaziyet kartını cihazda saqlamanı saylasañız qullanıla; harita/hastane tüymeleri haricî hızmetlerni yalıñız basılğanda aça. Maarif mazmunı; sertifikatlı oquvnıñ yaki acil vaziyet nomerini çağırmanıñ yerini tutmay.
