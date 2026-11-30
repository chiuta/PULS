# PULS

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.7.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** eksperymentalny (treść medyczna niezweryfikowana przez specjalistę) · **Offline:** w pełni po pierwszym załadowaniu; mapy/lokalizacja wymagają internetu

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Kompletny poradnik pierwszej pomocy w jednym pliku HTML.

**Działająca aplikacja:** https://chiuta.github.io/PULS/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

PULS (v2.3.2 w aplikacji, zaktualizowany 19.10.2026; treść medyczna była ostatnio sprawdzana 6.08.2026 i nie została ponownie zweryfikowana klinicznie) to poradnik pierwszej pomocy w 8 językach, z 32 sekcjami i „Trybem alarmowym”, który krok po kroku, głosowo, prowadzi przez poszczególne czynności. Treść jest deklarowana jako edukacyjna, opracowana przez autora na podstawie wytycznych ERC, AHA/ILCOR i WHO, **bez weryfikacji klinicznej przez uprawnionego instruktora lub lekarza**, i **nie zastępuje** akredytowanego kursu, porady lekarskiej ani interwencji profesjonalistów; w prawdziwej sytuacji zagrożenia dzwoń pod numer 112.

**Języki:** cały poradnik (kroki, akapity, uwagi, test z około 96 pytaniami, słowniczek, kroki Trybu alarmowego i wskazówki głosowe, historia, zastrzeżenie), a także tytuł i opis strony są dostępne w 8 językach; eksportowany tekst karty alarmowej (QR/PNG/wydruk), skopiowane podsumowanie segregacji, wpisywane przez Ciebie dane (w tym wiersze „Alergie:/Leki:” i niestandardowa wiadomość) oraz nazwy własne (TelVerde, 112, SMURD) pozostają bez zmian. Tłumaczenia są automatyczne i nie zostały sprawdzone przez rodzimych użytkowników języków; **cała przetłumaczona treść medyczna (RKO/AED, zadławienie, krwotok/opaska uciskowa, wstrząs, anafilaksja, udar, zawał, drgawki, hipoglikemia, hipotermia, oparzenia, zatrucia, urazy, pediatria, psychologiczna pierwsza pomoc, test, słowniczek, Tryb alarmowy) wymaga przeglądu przez lekarza lub uprawnionego instruktora**, zwłaszcza dawki i czasy (aspiryna 300 mg, chłodzenie 20 min, płukanie oka 15–20 min, 5–6 cm, 100–120/min); w źródle „tabletă necoptă” oddano jako „uncoated”, prawdopodobnie błąd do sprawdzenia. Aplikacja nie zastępuje kursu ani połączenia z numerem 112.

## Funkcje

- **Sekcje (§0–§31):** ocena sytuacji, jak dzwonić pod 112, RKO i AED, zadławienie, krwotok i opaska uciskowa, wstrząs, anafilaksja, udar, zawał, drgawki, hipoglikemia, hipotermia, udar cieplny, utonięcie, zatrucia, oparzenia, porażenie prądem, złamania, urazy głowy, rany, urazy oka, ukąszenia i użądlenia, pozycja boczna ustalona, apteczka, moja karta alarmowa, segregacja, sygnalizacja alarmowa, pierwsza pomoc pediatryczna i psychologiczna, test wiedzy, słowniczek A–Z.
- **🆘 ALARM TERAZ:** tryb prowadzony, z krokami i syntezą mowy (speechSynthesis przeglądarki, jeśli jest dostępna).
- Metronom RKO z dźwiękiem i wibracją, timer zmiany ratowników, informacja zwrotna o rytmie z akcelerometru, timer opaski uciskowej.
- Moja karta alarmowa (grupa krwi, alergie, choroby, leki, kontakt) z eksportem/importem `.json` i lokalnym generowaniem kodu QR; dane personalizują ostrzeżenia w Trybie alarmowym.
- Segregacja START z listą poszkodowanych, sygnalizacja alarmowa (syrena, SOS alfabetem Morse’a, stroboskop, latarka, jeśli jest obsługiwana), aktywacja Trybu alarmowego przez potrząśnięcie telefonem (DeviceMotion).
- Przyciski „Zadzwoń pod 112”, „Wyślij moją lokalizację” (geolokalizacja + Web Share), „Najbliższy szpital”.
- **Wyszukiwanie w poradniku** (pasek boczny): przeszukuje pełny tekst 32 sekcji, bez znaków diakrytycznych (np. „garou”, „musc”), filtruje menu; Enter otwiera najlepiej pasującą sekcję, Esc czyści pole.
- Test wiedzy (do dziesięciu pytań w rundzie), motyw nocny/dzienny (przy pierwszym otwarciu stosuje systemowe ustawienie „jasny/ciemny”), drukowanie bieżącej sekcji, przycisk „Zgłoś błąd” (mailto).

## Nowe funkcje (v2.2.0, 14 października 2026)

**Treść medyczna (32 sekcje, kroki w Trybie alarmowym, wartości i ostrzeżenia) nie zmieniła się**; zweryfikowano automatycznie: tekst sekcji jest identyczny z tekstem w v2.1.4, z wyjątkiem jednego przycisku dodanego w §25.

### Wibracyjna informacja zwrotna
- Krótkie, wyraźnie odmienne wibracje przy działaniach interfejsu w Trybie alarmowym: otwarcie, wybór sytuacji, następny krok, poprzedni krok, ostatni krok, „Załoga dotarła” i naciśnięcie „Zadzwoń pod 112”. Przełącznik w lewym menu i na pasku Trybu alarmowego (📳); wybór jest zapamiętywany w `localStorage` (klucz `puls-haptic-v1`). Domyślnie włączone wszędzie tam, gdzie przeglądarka oferuje `navigator.vibrate`; bez tego API przełączniki są ukryte.
- Istniejące **funkcjonalne** wibracje (metronom RKO, sygnalizacja SOS, alerty timerów) nie zależą od tego przełącznika i pozostały bez zmian.
- **Ograniczenie:** iOS/Safari nie oferuje Vibration API, więc tam nic nie jest wyczuwalne; w niektórych telefonach wibracje są wyłączone w ustawieniach systemu.

### Karta alarmowa QR na pełnym ekranie
- Przycisk „Karta QR na pełnym ekranie” (w §25) otwiera okno z dużym kodem QR (z marginesem 4 modułów, jak wymagają czytniki) i tekstem karty pod nim, aby można go było odczytać także bez skanowania; można go otworzyć również z ekranu „Załoga dotarła”. Gdy okno jest otwarte, utrzymujemy ekran włączony (tam, gdzie istnieje `Wake Lock`). Opcje: zapis jako PNG i drukowanie (tylko karta).
- **Poprawka:** kodowanie QR używało Latin-1, więc rumuńskie znaki diakrytyczne (ă, ș, ț) były uszkadzane w wygenerowanym kodzie; tekst jest teraz kodowany jako UTF-8 (sprawdzone dekodowaniem zewnętrznym czytnikiem). Mały kod na stronie ma teraz również margines i większy rozmiar.
- **Prywatność:** kod i PNG zawierają dane karty **otwartym tekstem**; każdy, kto zeskanuje obraz, je odczyta. Traktuj plik jak osobisty dokument medyczny. Nic nie opuszcza przeglądarki.
- **Ograniczenie:** nie ma gwarancji, że każde urządzenie odczyta kod; pojemność QR jest ograniczona (bardzo długie pola mogą przekroczyć pojemność i aplikacja wyświetla komunikat).

### Przejrzystość i kopia zapasowa (fff-kit)

Jedno kliknięcie (lub Enter) na wyświetlonej wersji (`v 2.2.0 · 2026-10-14`) otwiera okno „Przejrzystość”: zadeklarowane hosty sieciowe (0 żądań zewnętrznych), klucze pamięci lokalnej z rozmiarami, używane API, rozmiar i SHA-256 pliku (z weryfikatorem dla pobranego pliku) oraz **kopię zapasową** danych aplikacji do pliku `.fff.json` (opcjonalnie szyfrowaną hasłem, AES-GCM 256 / PBKDF2; hasła nie można odzyskać), import z potwierdzeniem i usunięcie danych aplikacji. Zestaw (`fff-kit`, moduły: core, label, bundle) jest wklejony do `index.html`, nie wykonuje żadnych żądań sieciowych i nie zmienia istniejących danych; bez niego aplikacja działa tak samo. Uwaga: kopia zapasowa zestawu zawiera, jeśli zaznaczono przechowywanie na urządzeniu, **także Twoją kartę alarmową** (`puls-card-v1`, osobiste dane medyczne). Jeśli plik będzie przechowywany lub wysyłany, użyj opcji „Eksportuj zaszyfrowane”. Teksty zestawu są w 8 językach (ro, en, fr, it, es, pt, hu, de); **tłumaczenia fr/it/es/pt/hu/de są maszynowe i niesprawdzone przez rodzimych użytkowników**. Interfejs i treść samej aplikacji są również dostępne w 8 językach (zob. uwaga o językach u góry); tłumaczenia treści są automatyczne i nie zostały sprawdzone przez rodzimych użytkowników.

## Instrukcja użytkownika

1. Otwórz stronę; nawiguj za pomocą lewego menu (lub ☰ na telefonie).
2. W sytuacji zagrożenia naciśnij **🆘 ALARM TERAZ**, wybierz sytuację i postępuj zgodnie z krokami („Następny krok →”, „← Wstecz”). Przycisk „📞 ZADZWOŃ POD 112 TERAZ” rozpoczyna połączenie. `Esc` zamyka tryb.
3. Do RKO otwórz §3 i uruchom metronom (dźwięk/wibracja); postępuj zgodnie z instrukcjami na ekranie.
4. W §2 „📍 Wyślij moją lokalizację” prosi o zgodę na lokalizację; „🏥 Najbliższy szpital” otwiera mapę telefonu.
5. Wypełnij „Moją kartę alarmową” (§25), gdy jesteś spokojny; „💾 Eksportuj (.json)” zapisuje kartę, „📂 Importuj” ją przywraca, „▦ Wygeneruj kod QR” tworzy kod czytelny dla dowolnego czytnika QR.
6. Zmień motyw przyciskiem „☾ Noc” / „☀ Dzień”; „🖨️ Drukuj bieżącą sekcję” drukuje sekcję.
7. Ćwicz z §30 Test wiedzy; wyszukuj pojęcia w §31 Słowniczek.

## Prywatność i sieć

- **Pamięć lokalna:** jedynym użyciem `localStorage` (klucz `puls-card-v1`) jest opcjonalna kopia karty alarmowej, aktywna tylko po zaznaczeniu „Zachowaj kartę na tym urządzeniu”; bez zaznaczenia karta pozostaje tylko w pamięci strony (wyeksportuj ją do pliku, aby jej nie stracić). Brak wywołań IndexedDB.
- **Pamięć lokalna (dodatek z v2.2.0):** klucz `puls-haptic-v1` przechowuje wyłącznie wybór wibracyjnej informacji zwrotnej (`0`/`1`).
- **Sieć:** nie ma `fetch` ani zasobów ładowanych z innych witryn; biblioteka QR jest zawarta w pliku. Jedyne wyjścia ze strony to linki/działania inicjowane przez użytkownika: Google Maps (`maps.google.com`, `google.com/maps`) dla szpitala/apteki i udostępnionej lokalizacji, połączenie `tel:112`, `mailto:`, a także linki do źródeł (crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro, buymeacoffee.com, trom.tf, chiuta.github.io).
- Aplikacja deklaruje: brak plików cookie, brak analityki.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; poradnik działa bez internetu. Połączenia i aplikacji urządzenia wymagają tylko przyciski mapy/szpitala i udostępnianie lokalizacji.

## Licencja

MIT — zob. plik `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Biblioteki zewnętrzne zawarte w pliku zachowują własne licencje (na przykład generator kodów QR autorstwa Kazuhiko Arase, MIT).

## Audyt

Audyt: 10.10.2026 — zweryfikowano za pomocą Playwright i axe-core (WCAG 2.1 AA, oba motywy); zweryfikowano w kodzie: brak `fetch`, brak `localStorage`. Poprawiono: menu/układ dla wąskich ekranów (brakowało reguł CSS dla ☰), kontrast kolorów. Treść medyczna została jedynie przejrzana, nie zwalidowana klinicznie — w celu weryfikacji poproś o opinię uprawnionego specjalisty/instruktora.

## Ostrzeżenie, kontrola offline i czego brakuje (27.10.2026)

- **Stałe ostrzeżenie w aplikacji (2.3.9):** widoczny pasek we wszystkich sekcjach i wiersz w Trybie alarmowym informują, że „treść nie została zweryfikowana przez specjalistę (lekarza lub uprawnionego instruktora) — informacje edukacyjne; w sytuacji zagrożenia dzwoń pod 112”, z linkiem `tel:112`. Tekst medyczny **nie został zmieniony**. **PULS nie jest zatwierdzony przez lekarzy, SMURD ani Czerwony Krzyż** i tego nie twierdzi; weryfikacja przez lekarza lub uprawnionego instruktora pozostaje priorytetem i **nie została wykonana**.
- **Kontrola offline (statyczna, 27.10.2026):** `index.html` nie zawiera `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, `importScripts`, `@import`, `url(http…)`, ani `<script>`/`<link>`/`<img>` wskazujących na adresy zewnętrzne; CSP ma `connect-src 'none'`. Jedyne adresy zewnętrzne to linki, które otwierasz samodzielnie (źródła: crucearosie.ro, cpr.heart.org, erc.edu, who.int, smurd.ro, antisuicid.ro; Google Maps; `tel:`/`mailto:`) oraz komentarze licencyjne biblioteki QR. **Wniosek:** poradnik, metronom RKO, test i Tryb alarmowy działają w pełni offline po pierwszym załadowaniu (service worker); internetu i aplikacji urządzenia wymagają tylko przyciski mapy/szpitala i udostępnianie lokalizacji. Czytanie głosowe używa syntezy mowy przeglądarki (niektóre głosy mogą działać online, poza kontrolą aplikacji). To kontrola statyczna, nie test na urządzeniach.
- **Metronom RKO:** już istniał (dźwięk + wibracja, 100–120/min), razem z timerem zmiany ratowników.
- **Ilustracje pozycji:** schemat pozycji bocznej ustalonej (§23) i wskaźnik tempa uciśnięć istnieją; **dodatkowe ilustracje dla innych pozycji/czynności: planowane, niezrealizowane** (musiałyby zostać narysowane i zwalidowane przez specjalistę). Pozycje są opisane tekstem w swoich sekcjach; tekst nie został zmieniony.
- **Walidacja zewnętrzna (lekarz, SMURD, Czerwony Krzyż): niewykonana.** Nie da się tego zaimplementować w kodzie; pozostaje to zadaniem autora.

## 2.4.0: wykonywalna kontrola offline (27.10.2026)

- Statyczna kontrola offline opisana w 2.3.9 jest teraz **powtarzalnym testem**: `tests/offline-static.test.mjs` (bez przeglądarki) skanuje `index.html` i `sw.js` i kończy się niepowodzeniem, jeśli znajdzie `fetch`/`XMLHttpRequest`/`WebSocket`/`EventSource`/`sendBeacon`/`importScripts`/dynamiczny `import()` w skryptach, jakikolwiek zasób zewnętrzny ładowany automatycznie (`<script>`, `<link>`, `<img>`, `<iframe>`, `@import`, `url(http…)`), CSP inne niż `default-src 'none'` / `connect-src 'none'` / `script-src` wyłącznie z hashami, zewnętrzny host spoza znanej listy linków otwieranych samodzielnie, bezwzględny URL lub obsługę cross-origin w `sw.js`, albo brak ostrzeżenia „niezweryfikowane przez specjalistę / dzwoń pod 112” w którymkolwiek z 8 języków (34 kontrole; test mutacyjny potwierdził, że wykrywa wstrzyknięty `fetch`, zewnętrzny arkusz stylów i rozluźnione CSP).
- **Sprawdza wyłącznie kod**; nie ocenia ani nie zmienia żadnej treści medycznej i nie zastępuje testów na prawdziwych urządzeniach. Status pozostaje **eksperymentalny**: **PULS nadal nie jest zweryfikowany przez lekarzy, SMURD ani Czerwony Krzyż**.
- **Nadal planowane, niezrealizowane:** dodatkowe ilustracje dla innych pozycji/czynności (musiałyby zostać narysowane i zwalidowane przez specjalistę — nie utworzono ich tutaj); weryfikacja przez lekarza lub uprawnionego instruktora.

## 2.5.0: dokumentacyjny przegląd treści medycznej przez AI (28.10.2026)

- **To nie jest walidacja.** `docs/REVIZUIRE-MEDICALA.md` porównuje konkretne twierdzenia medyczne aplikacji z publicznymi wytycznymi (ERC 2025, AHA 2025, AHA/AAP 2025, AHA/American Red Cross 2024, WHO, WMS 2019, NHS Wales, British Red Cross, British Burn Association, ulotki produktów), tabela po tabeli, z adresem URL źródła, rokiem i werdyktem (zgodne / różni się / pozostawione specjaliście / niezweryfikowane). Wykonał go Claude (AI) na prośbę; **nie jest to walidacja przez specjalistę i jej nie zastępuje**. PULS **nie jest** „zatwierdzony medycznie” i pozostaje **eksperymentalny**.
- **Poprawiono (3 wyraźne rozbieżności, wszystkie 8 języków):** płukanie rany po ugryzieniu zwierzęcia 5 -> 15 minut (WHO); usunięto „technika dwóch palców pozostaje akceptowana u niemowląt” (AHA/AAP 2025, RCUK 2025); czas przytrzymania autostrzykawki z adrenaliną 3 s -> 3 s (EpiPen) lub 10 s (Jext) (ulotki produktów). W fr/it/es/pt/de/hu zastosowano tylko wartości/usunięcia; sformułowanie „postępuj zgodnie z instrukcją na urządzeniu” istnieje tylko w ro/en: **do przeglądu**.
- **Bez zmian:** wszystko, co niejednoznaczne lub wymagające oceny klinicznej (np. technika uciśnięć klatki piersiowej przy zadławieniu niemowlęcia, unoszenie nóg we wstrząsie, druga dawka adrenaliny po 5 vs 5–15 minutach, „tabletă necoptă”) oraz 33 niezweryfikowane twierdzenia, wymienione w dokumencie dla specjalisty.
- Widoczny wiersz na stronie głównej i wpis w Historii informują: „Treść przejrzana dokumentacyjnie przez AI względem ERC 2025, AHA 2025 i AHA/American Red Cross 2024; niezweryfikowana przez specjalistę.” Istniejące ostrzeżenia nie uległy zmianie.
- Testy: statyczny test offline 34/34, zestaw funkcjonalny 52/52 (nie oceniają poprawności medycznej; `axe-core` nie jest zainstalowany, więc kontrole dostępności axe nie zostały uruchomione).

## 2.5.1: drugi przegląd dokumentacyjny (28.10.2026)

- **Nadal nie jest to walidacja.** 33 twierdzenia oznaczone w 2.5.0 jako „niezweryfikowane” sprawdzono ponownie względem wytycznych i źródeł publicznych (tabela z URL, rokiem, werdyktem: `docs/REVIZUIRE-MEDICALA.md`). Wynik: 23 zgodne (niektóre tylko częściowo lub względem źródeł spoza wytycznych), 5 niejednoznacznych, 5 pozostaje niezweryfikowanych, 0 wyraźnie się różni. Żadna istniejąca wartość nie została zmieniona.
- **Dodano:** uwagę w §4 Zadławienie („po uciśnięciach brzucha lub klatki piersiowej osoba powinna zostać zbadana przez lekarza”; ERC 2025) oraz sformułowanie „postępuj zgodnie z instrukcją na urządzeniu” dla autostrzykawki w fr/it/es/pt/de/hu. Oba w fr/it/es/pt/de/hu to **tłumaczenia maszynowe, do przeglądu**.
- Status pozostaje **eksperymentalny**; ostrzeżenia i wiersz „przejrzane przez AI, niezweryfikowane” nie uległy zmianie. Ograniczenia narzędzia odczytu opisano w dokumencie.
- Testy: statyczny test offline 34/34, zestaw funkcjonalny 52/52 (nie oceniają poprawności medycznej; `axe-core` nie jest zainstalowany, więc kontrole axe nie zostały uruchomione).

## Historia / Dziennik zmian

### 2.5.1 — 28.10.2026 (poprzednia: 2.5.0)

Drugi przegląd dokumentacyjny (AI, nie specjalista): ponownie sprawdzono 33 twierdzenia (23 zgodne, 5 niejednoznacznych, 5 niezweryfikowanych, 0 różniących się); dodano uwagę „ocena lekarska po uciśnięciach” w §4 oraz sformułowanie dla autostrzykawki w 6 językach (tłumaczenie maszynowe, do przeglądu); `docs/REVIZUIRE-MEDICALA.md`.

### 2.5.0 — 28.10.2026 (poprzednia: 2.4.0)

Przegląd dokumentacyjny przez AI (nie specjalistę): 3 poprawki medyczne (płukanie ugryzienia 15 min; usunięto technikę dwóch palców u niemowląt; przytrzymanie autostrzykawki 3 s EpiPen / 10 s Jext), wiersz „przejrzane przez AI, niezweryfikowane”, `docs/REVIZUIRE-MEDICALA.md`.

### 2.4.0 — 27.10.2026 (poprzednia: 2.3.9)

Wykonywalna statyczna kontrola offline (`tests/offline-static.test.mjs`). Bez zmian w działaniu aplikacji ani w treści medycznej.

### 2.3.9 — 27.10.2026 (poprzednia: 2.3.8)

Stały pasek ostrzeżenia „treść niezweryfikowana przez specjalistę; dzwoń pod 112”; udokumentowana kontrola offline. Treść medyczna bez zmian.

### 2.3.7 — 23.10.2026

Audyt: import karty alarmowej odrzuca teraz pliki powyżej 256 KB oraz JSON niebędący obiektem (`null`, tablice) i resetuje pole pliku, dzięki czemu ten sam plik można zaimportować ponownie. Treść medyczna bez zmian.

### 2.3.5 — 22.10.2026

fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; obszary dotykowe i rozmiar tekstu poprawione.
- 2.3.4 — 22.10.2026: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 2.3.3 — 22.10.2026: Dostępność: dokładnie jeden H1 na stronie (tytuł strony głównej jest teraz elementem poziomu 2 ogłaszanym jako poziom 1; wygląd bez zmian). Telefon: cały tekst powiększony do co najmniej 12 px; linki w stopce i przełącznik „starsze wersje” mają większy obszar dotyku; przyciski ALARM mają co najmniej 44–48 px wysokości.
- 2.3.2 — 19.10.2026: cały poradnik, test, słowniczek, Tryb alarmowy i wskazówki głosowe przetłumaczono na en, fr, it, es, pt, de, hu (około 1180 nowych kluczy); w 2.3.2 tytuł strony i opis meta również podążają za językiem. Usunięto wiersz „pozostaje po rumuńsku”. Treść medyczna wymaga przeglądu przez lekarza lub uprawnionego instruktora.
- 2.2.0 — 14.10.2026: opcjonalna wibracyjna informacja zwrotna dla kroków w Trybie alarmowym; karta alarmowa QR na pełnym ekranie (PNG, drukowanie); naprawiono QR dla znaków diakrytycznych (UTF-8); fff-kit (Przejrzystość + kopia zapasowa). Treść medyczna bez zmian.

- 2.1.4 — 12.10.2026: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji (treść medyczna bez zmian).

v2.1.3 (11 października 2026):
- Górny pasek na telefonie: przycisk ☰ pokazuje teraz także tekst „Menu” (wcześniej tylko ikonę); tekst jest ukrywany poniżej 340 px.
- Moja karta alarmowa: opcjonalne pole „Zachowaj kartę na tym urządzeniu” (domyślnie wyłączone; dane trafiają wyłącznie do `localStorage` tej przeglądarki, z ostrzeżeniem dla urządzeń współdzielonych; odznaczenie usuwa kopię) i przycisk „Usuń kartę”. Bez zaznaczenia karta pozostaje tylko w pamięci, jak dotąd; eksport/import `.json` bez zmian.
- Hashe CSP przeliczone; axe-core = 0 naruszeń przy 1280 i 360 px.

v2.1.2 (11 października 2026):
- Wyszukiwanie w całym poradniku w pasku bocznym; początkowy motyw stosuje `prefers-color-scheme`; baner pierwszej sekcji ma marginesy 16 px na ekranach ≤ 900 px (wcześniej 44 px dopełnienia, tekst przy 360 px miał szerokość ~240 px). Hash CSP przeliczony; axe-core = 0 naruszeń przy 1280 i 360 px, w obu motywach.

v2.1.1 (11 października 2026):
- Boczne marginesy 16 px na ekranach ≤ 900 px (wcześniej 44 px, co zawężało tekst przy 360 px).
- Dostępność: górny pasek to `<header>`, nagłówki stopki to h2 (poprawna kolejność); axe-core = 0 naruszeń przy 1280 i 360 px.
- Dodano politykę CSP (`<meta>`): skrypty wyłącznie po hashu, `connect-src 'none'`.
- Licencja pozostaje niezadeklarowana (decyzja autora).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

PULS to ośmiojęzyczny poradnik pierwszej pomocy w jednym pliku HTML: 32 sekcje, Tryb alarmowy z prowadzeniem głosowym, metronom RKO, timer opaski uciskowej, karta alarmowa z lokalnym kodem QR, segregacja START i sygnalizacja alarmowa. Brak wywołań fetch; localStorage tylko jeśli zdecydujesz się zachować kartę alarmową na urządzeniu; przyciski mapy/szpitala otwierają usługi zewnętrzne dopiero po kliknięciu. Treść edukacyjna, nie zastępuje certyfikowanego szkolenia ani wezwania numeru alarmowego.
