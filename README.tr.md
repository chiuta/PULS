# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.7.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** deneysel (tıbbi içerik bir uzman tarafından doğrulanmamıştır) · **Çevrimdışı:** ilk yüklemeden sonra tam; haritalar/konum için internet gerekir

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında eksiksiz bir ilk yardım rehberi.

**Canlı uygulama:** https://chiuta.github.io/PULS/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

PULS (uygulamada v2.3.2, 19.10.2026'da güncellendi; tıbbi içerik en son 06.08.2026'da kontrol edilmiştir ve klinik olarak yeniden doğrulanmamıştır), 8 dilde, 32 bölümden oluşan ve müdahaleler boyunca sizi adım adım, sesli olarak yönlendiren bir "Acil Durum Modu" içeren bir ilk yardım rehberidir. İçerik eğitim amaçlı olarak beyan edilmiştir; yazar tarafından ERC, AHA/ILCOR ve WHO yönergelerine dayanılarak hazırlanmıştır, **yetkili bir eğitmen veya hekim tarafından klinik doğrulaması yapılmamıştır** ve yetkili bir kursun, tıbbi tavsiyenin veya profesyonel müdahalenin **yerini tutmaz**; gerçek bir acil durumda 112'yi arayın.

**Diller:** rehberin tamamı (adımlar, paragraflar, notlar, yaklaşık 96 soruluk test, sözlük, Acil Durum Modu adımları ve sesli yönlendirme, geçmiş, sorumluluk reddi) ile sayfa başlığı ve açıklaması 8 dilde mevcuttur; acil durum kartının dışa aktarılan metni (QR/PNG/yazdırma), kopyalanan triyaj özeti, yazdığınız veriler ("Alerjiler:/İlaçlar:" satırları ve özel mesaj dahil) ve özel adlar (TelVerde, 112, SMURD) olduğu gibi kalır. Çeviriler otomatiktir ve ana dili konuşanlarca doğrulanmamıştır; **çevrilmiş tüm tıbbi içeriğin (CPR/AED, boğulma (tıkanma), kanama/turnike, şok, anafilaksi, inme, kalp krizi, nöbetler, hipoglisemi, hipotermi, yanıklar, zehirlenme, travma, pediatri, psikolojik ilk yardım, test, sözlük, Acil Durum Modu) bir hekim veya yetkili bir eğitmen tarafından gözden geçirilmesi gerekir**, özellikle dozlar ve süreler (aspirin 300 mg, 20 dk soğutma, 15–20 dk göz yıkama, 5–6 cm, dakikada 100–120); kaynakta "tabletă necoptă" ifadesi "uncoated" (kaplamasız) olarak verilmiştir, muhtemelen kontrol edilmesi gereken bir hatadır. Uygulama bir kursun veya 112'yi aramanın yerini tutmaz.

## Özellikler

- **Bölümler (§0–§31):** durumun değerlendirilmesi, 112'nin nasıl aranacağı, CPR ve AED, boğulma (tıkanma), kanama ve turnike, şok, anafilaksi, inme, kalp krizi, nöbetler, hipoglisemi, hipotermi, sıcak çarpması, suda boğulma, zehirlenme, yanıklar, elektrik çarpması, kırıklar, kafa travmaları, yaralar, göz yaralanmaları, ısırıklar ve sokmalar, iyileşme pozisyonu, ilk yardım çantası, acil durum kartım, triyaj, acil durum sinyalizasyonu, pediatrik ve psikolojik ilk yardım, bilgi testi, A–Z sözlük.
- **🆘 ŞİMDİ ACİL DURUM:** adımlar ve sesli sentez (varsa tarayıcının speechSynthesis özelliği) ile yönlendirmeli mod.
- Sesli ve titreşimli CPR metronomu, kurtarıcı rotasyon zamanlayıcısı, ivmeölçerden ritim geri bildirimi, turnike zamanlayıcısı.
- Acil durum kartım (kan grubu, alerjiler, hastalıklar, ilaçlar, iletişim) `.json` dışa/içe aktarma ve yerel QR kodu oluşturma ile; veriler Acil Durum Modu'ndaki uyarıları kişiselleştirir.
- Yaralı listesi ile START triyajı, acil durum sinyalizasyonu (siren, SOS Mors, strobo, desteklenen yerde flaş), telefonu sallayarak Acil Durum Modu'nu etkinleştirme (DeviceMotion).
- "112'yi ara", "Konumumu gönder" (coğrafi konum + Web Share), "En yakın hastane" düğmeleri.
- **Rehberde arama** (kenar çubuğu): 32 bölümün tam metninde, aksan işaretleri olmadan arar (örn. "garou", "musc"), menüyü süzer; Enter en iyi eşleşen bölümü açar, Esc alanı temizler.
- Bilgi testi (tur başına en fazla on soru), Gece/Gündüz teması (ilk açılışta sistemin "açık/koyu" tercihini izler), geçerli bölümün yazdırılması, "Hata bildir" düğmesi (mailto).

## Yeni özellikler (v2.2.0, 14 Ekim 2026)

**Tıbbi içerik (32 bölüm, Acil Durum Modu'ndaki adımlar, değerler ve uyarılar) değişmemiştir**; otomatik olarak doğrulanmıştır: bölümlerin metni, §25'e eklenen bir düğme dışında v2.1.4'tekiyle aynıdır.

### Dokunsal geri bildirim
- Acil Durum Modu'nda arayüz eylemlerinde kısa, ayırt edilebilir titreşimler: açma, durumu seçme, sonraki adım, önceki adım, son adım, "Ekip geldi" ve "112'yi ara"ya basma. Sol menüde ve Acil Durum Modu çubuğunda (📳) açma/kapama düğmesi; seçim `localStorage` içinde saklanır (anahtar `puls-haptic-v1`). Tarayıcının `navigator.vibrate` sunduğu her yerde varsayılan olarak açıktır; API yoksa düğmeler gizlenir.
- Mevcut **işlevsel** titreşimler (CPR metronomu, SOS sinyalizasyonu, zamanlayıcı uyarıları) bu düğmeye bağlı değildir ve değişmemiştir.
- **Sınırlama:** iOS/Safari, Titreşim API'sini sunmaz, bu nedenle orada hiçbir şey hissedilmez; bazı telefonlarda titreşim sistem ayarlarından devre dışı bırakılmıştır.

### Tam ekran acil durum QR kartı
- "Tam ekran QR kartı" düğmesi (§25'te), büyük bir QR kodu (okuyucuların gerektirdiği 4 modül sessiz bölgeyle) ve altında kartın metnini içeren bir iletişim kutusu açar; böylece tarama yapmadan da okunabilir; "Ekip geldi" ekranından da açılabilir. İletişim kutusu açıkken ekranı açık tutarız (`Wake Lock` varsa). Seçenekler: PNG olarak kaydetme ve yazdırma (yalnızca kart).
- **Düzeltme:** QR kodlaması Latin-1 kullanıyordu, bu yüzden Romence diyakritikler (ă, ș, ț) oluşturulan kodda bozuluyordu; metin artık UTF-8 olarak kodlanıyor (harici bir okuyucuyla çözülerek doğrulandı). Sayfadaki küçük kodun da artık sessiz bölgesi ve daha büyük bir boyutu var.
- **Gizlilik:** kod ve PNG, kartın verilerini **düz metin olarak** içerir; görüntüyü tarayan herkes bunları okur. Dosyayı kişisel bir tıbbi belge olarak değerlendirin. Hiçbir şey tarayıcıdan çıkmaz.
- **Sınırlama:** her cihazın kodu okuyacağının garantisi yoktur; QR kapasitesi sınırlıdır (çok uzun alanlar kapasiteyi aşabilir ve uygulama bir ileti gösterir).

### Şeffaflık ve yedekleme (fff-kit)

Görüntülenen sürüme (`v 2.2.0 · 2026-10-14`) tek tıklama (veya Enter), "Şeffaflık" iletişim kutusunu açar: beyan edilen ağ sunucuları (0 harici istek), boyutlarıyla yerel depolama anahtarları, kullanılan API'ler, dosyanın boyutu ve SHA-256 değeri (indirilmiş bir dosya için doğrulayıcıyla) ve uygulamanın verilerinin bir `.fff.json` dosyasına **yedeklenmesi** (isteğe bağlı olarak bir parolayla şifrelenmiş, AES-GCM 256 / PBKDF2; parola kurtarılamaz), onayla içe aktarma ve uygulamanın verilerinin silinmesi. Kit (`fff-kit`, modüller: core, label, bundle) `index.html` içine yapıştırılmıştır, ağ isteği yapmaz ve mevcut verileri değiştirmez; o olmadan da uygulama aynı şekilde çalışır. Not: cihazda tutmayı işaretlediyseniz, kitin yedeği **acil durum kartınızı da** içerir (`puls-card-v1`, kişisel tıbbi veriler). Dosya saklanacak veya gönderilecekse "Şifreli dışa aktar" seçeneğini kullanın. Kitin metinleri 8 dildedir (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de çevirileri makine çevirisidir ve ana dili konuşanlarca denetlenmemiştir**. Uygulamanın kendi arayüzü ve içeriği de 8 dilde mevcuttur (üst kısımdaki dil notuna bakın); içerik çevirileri otomatiktir ve ana dili konuşanlarca doğrulanmamıştır.

## Kullanım kılavuzu

1. Sayfayı açın; sol menüden (mobilde ☰) gezinin.
2. Acil durumda **🆘 ŞİMDİ ACİL DURUM** düğmesine basın, durumu seçin ve adımları izleyin ("Sonraki adım →", "← Geri"). "📞 112'Yİ ŞİMDİ ARA" düğmesi aramayı başlatır. `Esc` modu kapatır.
3. CPR için §3'ü açın ve metronomu başlatın (ses/titreşim); ekrandaki talimatları izleyin.
4. §2'de "📍 Konumumu gönder" konum izni ister; "🏥 En yakın hastane" telefonun haritasını açar.
5. Sakinken "Acil durum kartım"ı (§25) doldurun; "💾 Dışa aktar (.json)" kartı kaydeder, "📂 İçe aktar" geri yükler, "▦ QR kodu oluştur" herhangi bir QR okuyucunun okuyabileceği bir kod oluşturur.
6. Temayı "☾ Gece" / "☀ Gündüz" ile değiştirin; "🖨️ Geçerli bölümü yazdır" bölümü yazdırır.
7. §30 Bilgi testi ile alıştırma yapın; terimleri §31 Sözlük'te arayın.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage` yalnızca (anahtar `puls-card-v1`) acil durum kartının isteğe bağlı kopyası için kullanılır ve yalnızca "Kartı bu cihazda tut" seçeneğini işaretlerseniz etkindir; işaret olmadan kart yalnızca sayfanın belleğinde kalır (kaybetmemek için bir dosyaya aktarın). IndexedDB çağrısı yoktur.
- **Yerel depolama (v2.2.0 eklentisi):** `puls-haptic-v1` anahtarı yalnızca dokunsal geri bildirim seçimini saklar (`0`/`1`).
- **Ağ:** `fetch` yoktur ve başka sitelerden yüklenen kaynak yoktur; QR kitaplığı dosyanın içindedir. Sayfadan tek çıkışlar, kullanıcının başlattığı bağlantılar/eylemlerdir: hastane/eczane ve paylaşılan konum için Google Maps (`maps.google.com`, `google.com/maps`), `tel:112` araması, `mailto:`, ayrıca kaynak bağlantıları (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- Uygulama şunları beyan eder: çerez yok, analitik yok.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; rehber internet olmadan çalışır. Yalnızca harita/hastane düğmeleri ve konum paylaşımı bir bağlantıya ve cihazın uygulamalarına ihtiyaç duyar.

## Lisans

MIT — `LICENSE` dosyasına bakın. © 2026 Alexandru-Ionuț Chiuță (Alexio). Dosyaya dahil edilen üçüncü taraf kitaplıklar kendi lisanslarını korur (örneğin Kazuhiko Arase'nin QR kodu oluşturucusu, MIT).

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile doğrulandı (WCAG 2.1 AA, her iki tema); kodda doğrulandı: `fetch` yok, `localStorage` yok. Düzeltilenler: dar ekranlar için menü/yerleşim (☰ için CSS kuralları eksikti), renk kontrastı. Tıbbi içerik yalnızca gözden geçirilmiştir, klinik olarak doğrulanmamıştır — doğrulama için yetkili bir uzmanın/eğitmenin görüşünü isteyin.

## Uyarı, çevrimdışı denetim ve eksik olanlar (2026-10-27)

- **Uygulama içi kalıcı uyarı (2.3.9):** tüm bölümlerde görünür bir çubuk ve Acil Durum Modu'nda bir satır, "içeriğin bir uzman (hekim veya yetkili eğitmen) tarafından doğrulanmadığını — eğitim amaçlı bilgi olduğunu; acil durumda 112'yi arayın" belirtir, bir `tel:112` bağlantısı ile. Tıbbi metin **değiştirilmemiştir**. **PULS, hekimler, SMURD veya Kızılhaç tarafından doğrulanmamıştır** ve böyle bir iddiası yoktur; bir hekim veya yetkili eğitmen tarafından doğrulama öncelik olmaya devam eder ve **yapılmamıştır**.
- **Çevrimdışı denetim (statik, 2026-10-27):** `index.html` içinde `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)` yoktur; harici adreslere işaret eden `<script>`/`<link>`/`<img>` de yoktur; CSP'de `connect-src 'none'` vardır. Tek harici adresler kendinizin açtığı bağlantılardır (kaynaklar: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) ve QR kitaplığının lisans yorumlarıdır. **Sonuç:** rehber, CPR metronomu, test ve Acil Durum Modu ilk yüklemeden sonra (service worker) tamamen çevrimdışı çalışır; yalnızca harita/hastane düğmeleri ve konum paylaşımı internete ve cihazın uygulamalarına ihtiyaç duyar. Sesli okuma tarayıcının konuşma sentezini kullanır (bazı sesler çevrimiçi olabilir, uygulamanın denetimi dışındadır). Bu statik bir denetimdir, cihazlar üzerinde bir test değildir.
- **CPR metronomu:** zaten vardı (ses + titreşim, dakikada 100–120), kurtarıcı rotasyon zamanlayıcısıyla birlikte.
- **Pozisyon illüstrasyonları:** iyileşme pozisyonu şeması (§23) ve kompresyon hızı göstergesi mevcuttur; **diğer pozisyonlar/manevralar için ek illüstrasyonlar: planlandı, uygulanmadı** (çizilmeleri ve bir uzman tarafından doğrulanmaları gerekir). Pozisyonlar kendi bölümlerinde metin olarak anlatılmıştır; metin değiştirilmemiştir.
- **Harici doğrulama (hekim, SMURD, Kızılhaç): yapılmadı.** Bu kodla uygulanamaz; yazarın görevi olarak kalır.

## 2.4.0: çalıştırılabilir çevrimdışı denetim (2026-10-27)

- 2.3.9'da açıklanan statik çevrimdışı denetim artık **tekrarlanabilir bir testtir**: `tests/offline-static.test.mjs` (tarayıcısız) `index.html` ve `sw.js` dosyalarını tarar ve şunlardan birini bulursa başarısız olur: betiklerde `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dinamik `import()`, otomatik yüklenen herhangi bir harici kaynak (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), `default-src 'none'` / `connect-src 'none'` / yalnızca karma (hash) tabanlı `script-src` olmayan bir CSP, kendinizin açtığı bağlantıların bilinen listesi dışında bir harici sunucu, `sw.js` içinde mutlak bir URL veya çapraz kaynak (cross-origin) işleme, ya da 8 dilden herhangi birinde eksik bir "uzman tarafından doğrulanmamıştır / 112'yi arayın" uyarısı (34 denetim; bir mutasyon testi, enjekte edilmiş bir `fetch`'i, harici bir stil sayfasını ve gevşetilmiş bir CSP'yi yakaladığını doğruladı).
- **Yalnızca kodu denetler**; hiçbir tıbbi içeriği değerlendirmez veya değiştirmez ve gerçek cihazlarda test etmenin yerini tutmaz. Durum **deneysel** olarak kalır: **PULS hâlâ hekimler, SMURD veya Kızılhaç tarafından doğrulanmamıştır**.
- **Hâlâ planlanan, uygulanmayan:** diğer pozisyonlar/manevralar için ek illüstrasyonlar (bir uzman tarafından çizilmeleri ve doğrulanmaları gerekir — burada oluşturulmadı); bir hekim veya yetkili eğitmen tarafından doğrulama.

## 2.5.0: tıbbi içeriğin bir yapay zekâ tarafından belgesel incelemesi (2026-10-28)

- **Bir doğrulama değildir.** `docs/REVIZUIRE-MEDICALA.md`, uygulamanın somut tıbbi iddialarını kamuya açık yönergelerle (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/Amerikan Kızılhaçı 2024, WHO, WMS 2019, NHS Wales, İngiliz Kızılhaçı, İngiliz Yanık Derneği, ürün prospektüsleri) tablo tablo, kaynak URL'si, yıl ve bir hükümle (uyuyor / farklı / uzmana bırakıldı / doğrulanmadı) karşılaştırır. İstek üzerine Claude (bir yapay zekâ) tarafından yapılmıştır; **uzman doğrulaması değildir ve onun yerini tutmaz**. PULS "tıbben onaylı" **değildir** ve **deneysel** kalır.
- **Düzeltilenler (8 dilin hepsinde 3 açık tutarsızlık):** hayvan ısırığı yarasının yıkanması 5 -> 15 dakika (WHO); "iki parmak tekniği bebekler için kabul edilmeye devam ediyor" ifadesi kaldırıldı (AHA/AAP 2025, RCUK 2025); adrenalin oto-enjektörünün basılı tutulma süresi 3 sn -> 3 sn (EpiPen) veya 10 sn (Jext) (ürün prospektüsleri). fr/it/es/pt/de/hu dillerinde yalnızca değerler/silmeler uygulandı; "cihazın talimatlarını izleyin" ifadesi yalnızca ro/en dillerinde vardır: **gözden geçirilecek**.
- **Değiştirilmeyenler:** belirsiz olan veya klinik yargı gerektiren her şey (örn. bebek boğulmasında göğüs bası tekniği, şokta bacakların kaldırılması, 5 ve 5-15 dakikada ikinci adrenalin dozu, "tabletă necoptă") ve belgede bir uzman için listelenen 33 doğrulanmamış iddia.
- Ana sayfada görünür bir satır ve Geçmiş'te bir kayıt şunu belirtir: "İçerik, ERC 2025, AHA 2025 ve AHA/Amerikan Kızılhaçı 2024'e göre bir yapay zekâ tarafından belgesel olarak gözden geçirilmiştir; bir uzman tarafından doğrulanmamıştır." Mevcut uyarılar değişmemiştir.
- Testler: statik çevrimdışı test 34/34, işlevsel paket 52/52 (tıbbi doğruluğu değerlendirmezler; `axe-core` kurulu değil, bu yüzden axe erişilebilirlik denetimleri çalışmadı).

## 2.5.1: ikinci belgesel inceleme (2026-10-28)

- **Hâlâ bir doğrulama değildir.** 2.5.0'da "doğrulanmadı" olarak işaretlenen 33 iddia yönergeler ve kamuya açık kaynaklara göre yeniden kontrol edildi (URL, yıl ve hüküm içeren tablo: `docs/REVIZUIRE-MEDICALA.md`). Sonuç: 23'ü uyuyor (bazıları yalnızca kısmen veya yönerge olmayan kaynaklara göre), 5'i belirsiz, 5'i doğrulanmamış kalıyor, 0'ı açıkça farklı. Mevcut hiçbir rakam değiştirilmedi.
- **Eklenenler:** §4 Boğulma (tıkanma) bölümünde bir not ("karın veya göğüs basılarından sonra kişi bir doktor tarafından muayene edilmelidir"; ERC 2025) ve fr/it/es/pt/de/hu dillerinde oto-enjektör için "cihazın talimatlarını izleyin" ifadesi. fr/it/es/pt/de/hu dillerindeki her ikisi de **makine çevirisidir, gözden geçirilecektir**.
- Durum **deneysel** kalır; uyarılar ve "yapay zekâ tarafından gözden geçirildi, doğrulanmadı" satırı değişmemiştir. Okuma aracının sınırları belgede açıklanmıştır.
- Testler: statik çevrimdışı test 34/34, işlevsel paket 52/52 (tıbbi doğruluğu değerlendirmezler; `axe-core` kurulu değil, bu yüzden axe denetimleri çalışmadı).

## Geçmiş / Değişiklik günlüğü

### 2.5.1 — 2026-10-28 (önceki: 2.5.0)

İkinci belgesel inceleme (yapay zekâ, uzman değil): 33 iddia yeniden kontrol edildi (23 uyuyor, 5 belirsiz, 5 doğrulanmadı, 0 farklı); §4'e "bası sonrası tıbbi değerlendirme" notu ve 6 dilde oto-enjektör ifadesi eklendi (makine çevirisi, gözden geçirilecek); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 2026-10-28 (önceki: 2.4.0)

Bir yapay zekâ tarafından belgesel inceleme (uzman değil): 3 tıbbi düzeltme (hayvan ısırığı yıkama 15 dk; bebekler için iki parmak tekniği kaldırıldı; oto-enjektör basılı tutma 3 sn EpiPen / 10 sn Jext), "yapay zekâ tarafından gözden geçirildi, doğrulanmadı" satırı, `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 2026-10-27 (önceki: 2.3.9)

Çalıştırılabilir statik çevrimdışı denetim (`tests/offline-static.test.mjs`). Uygulamanın davranışında veya tıbbi içeriğinde değişiklik yok.

### 2.3.9 — 2026-10-27 (önceki: 2.3.8)

Kalıcı uyarı çubuğu "içerik bir uzman tarafından doğrulanmamıştır; 112'yi arayın"; çevrimdışı denetim belgelendi. Tıbbi içerik değişmedi.

### 2.3.7 — 2026-10-23

Denetim: acil durum kartı içe aktarımı artık 256 KB'yi aşan dosyaları ve nesne olmayan JSON'u (`null`, diziler) reddediyor ve dosya alanını sıfırlıyor, böylece aynı dosya yeniden içe aktarılabiliyor. Tıbbi içerik değişmedi.

### 2.3.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.
- 2.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama gaspına (clickjacking) karşı koruma
- 2.3.3 — 2026-10-22: Erişilebilirlik: sayfada tam olarak bir H1 (ana sayfa başlığı artık 1. düzey olarak duyurulan 2. düzey bir öğedir; görünüm değişmedi). Mobil: tüm metin en az 12 px'e yükseltildi; alt bilgi bağlantıları ve "eski sürümler" düğmesi daha geniş bir dokunma alanına sahip; ACİL DURUM düğmeleri en az 44-48 px yüksekliğinde.
- 2.3.2 — 2026-10-19: rehberin tamamı, test, sözlük, Acil Durum Modu ve sesli yönlendirme en, fr, it, es, pt, de, hu dillerine çevrildi (yaklaşık 1.180 yeni anahtar); 2.3.2'de sayfa başlığı ve meta açıklaması da dili izliyor. "Romence kalır" satırı kaldırıldı. Tıbbi içeriğin bir hekim veya yetkili bir eğitmen tarafından gözden geçirilmesi gerekir.
- 2.2.0 — 2026-10-14: Acil Durum Modu adımları için isteğe bağlı dokunsal geri bildirim; tam ekran acil durum QR kartı (PNG, yazdırma); diyakritikler için QR düzeltmesi (UTF-8); fff-kit (Şeffaflık + yedekleme). Tıbbi içerik değişmedi.

- 2.1.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor (tıbbi içerik değişmedi).

v2.1.3 (11 Ekim 2026):
- Mobilde üst çubuk: ☰ düğmesi artık "Menü" metnini de gösteriyor (önceden yalnızca bir simge); metin 340 px altında gizleniyor.
- Acil durum kartım: isteğe bağlı "Kartı bu cihazda tut" kutusu (varsayılan olarak kapalı; veriler yalnızca bu tarayıcının `localStorage` alanına gider, paylaşılan cihazlar için bir uyarıyla; işareti kaldırmak kopyayı siler) ve bir "Kartı sil" düğmesi. İşaret olmadan kart, daha önceki gibi yalnızca bellekte kalır; `.json` dışa/içe aktarma değişmedi.
- CSP karmaları (hash) yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.

v2.1.2 (11 Ekim 2026):
- Kenar çubuğunda tüm rehberde arama; başlangıç teması `prefers-color-scheme` tercihini izliyor; ilk bölümün hero alanının ≤ 900 px ekranlarda 16 px kenar boşlukları var (önceden 44 px dolgu, metin 360 px'te ~240 px genişlikte kalıyordu). CSP karması yeniden hesaplandı; axe-core = 1280 ve 360 px'te, her iki temada 0 ihlal.

v2.1.1 (11 Ekim 2026):
- ≤ 900 px ekranlarda 16 px yan kenar boşlukları (önceden 44 px, bu da 360 px'te metni daraltıyordu).
- Erişilebilirlik: üst çubuk bir `<header>`, alt bilgi başlıkları h2 (doğru sıra); axe-core = 1280 ve 360 px'te 0 ihlal.
- Bir CSP ilkesi (`<meta>`) eklendi: betikler yalnızca karma (hash) ile, `connect-src 'none'`.
- Lisans bildirilmemiş olarak kalıyor (yazarın kararı).

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

PULS, tek bir HTML dosyasında 8 dilli bir ilk yardım rehberidir: 32 bölüm, sesli yönlendirmeli Acil Durum Modu, CPR metronomu, turnike zamanlayıcısı, yerel QR kodlu acil durum kartı, START triyajı ve acil durum sinyalizasyonu. `fetch` çağrısı yok; localStorage yalnızca acil durum kartını cihazda tutmayı seçerseniz kullanılır; harita/hastane düğmeleri harici hizmetleri yalnızca tıklandığında açar. Eğitim amaçlı içerik; sertifikalı eğitimin veya acil durum numarasını aramanın yerini tutmaz.
