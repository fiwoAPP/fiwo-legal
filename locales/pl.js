/*
 * FIWO legal texts - Polish (pl). Translation of en.js; the English version is legally binding.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.pl = {
  "ui": {
    "langName": "Polski",
    "storeTitle": "FIWO: Trening i Miejsca Sportowe",
    "hubTitle": "Informacje prawne",
    "hubLead": "Polityka prywatności i Warunki korzystania z aplikacji mobilnej {{app}}.",
    "privacyLink": "Polityka prywatności",
    "privacyDesc": "Jakie dane przetwarza {{app}}, gdzie są przechowywane i jakie prawa przysługują Użytkownikowi.",
    "termsLink": "Warunki korzystania",
    "termsDesc": "Zasady korzystania z aplikacji {{app}}, w tym postanowienia dotyczące zdrowia i subskrypcji.",
    "effectiveLabel": "Data wejścia w życie",
    "effectiveDate": "grudzień 2026",
    "controllerLabel": "Deweloper i administrator danych",
    "contactLabel": "Kontakt",
    "contents": "Spis treści",
    "backToHub": "Strona główna informacji prawnych",
    "languageLabel": "Język",
    "governingNote": "Tłumaczenia udostępniane są wyłącznie dla wygody. W przypadku jakichkolwiek rozbieżności wiążąca prawnie jest wersja angielska.",
    "noScript": "Aby wyświetlić ten dokument, należy włączyć obsługę JavaScript."
  },
  "privacy": {
    "title": "Polityka prywatności",
    "lead": "Niniejsza Polityka prywatności wyjaśnia, w jaki sposób aplikacja mobilna {{app}} (dystrybuowana w sklepach z aplikacjami pod nazwą „{{storeTitle}}”, zwana dalej „{{app}}” lub „aplikacją”) postępuje z informacjami. {{app}} została zaprojektowana zgodnie z zasadą „najpierw lokalnie”: profil, treningi i historia Użytkownika są przechowywane na jego urządzeniu, konto nie jest wymagane, a deweloper nie prowadzi żadnego serwera, na którym przechowywane byłyby dane osobowe Użytkownika.",
    "sections": {
      "controller": {
        "h": "1. Podmiot odpowiedzialny",
        "b": [
          "Deweloperem i administratorem danych aplikacji {{app}} jest {{controller}}, deweloper będący osobą fizyczną. W sprawach dotyczących prywatności można kontaktować się z deweloperem pod adresem {{email}}.",
          "Ilekroć w niniejszej polityce mowa o „nas” lub „deweloperze”, oznacza to dewelopera, którym jest {{controller}}."
        ]
      },
      "scope": {
        "h": "2. Zakres",
        "b": [
          "Niniejsza polityka ma zastosowanie do aplikacji {{app}} na systemy iOS i Android oraz do inicjowanego przez nie przetwarzania danych. Nie ma ona zastosowania do aplikacji, stron internetowych ani usług podmiotów trzecich, które {{app}} otwiera lub do których odsyła (na przykład aplikacji z mapami, YouTube, aplikacji poczty e-mail Użytkownika lub sklepów z aplikacjami); podlegają one własnym politykom prywatności."
        ]
      },
      "noAccount": {
        "h": "3. Brak konta i brak serwera dewelopera dla danych osobowych",
        "b": [
          "{{app}} nie posiada kont użytkowników, logowania ani rejestracji. Deweloper nie prowadzi zaplecza serwerowego (backendu), które odbierałoby, przechowywało lub analizowało profil, treningi, wymiary ciała lub dokładną lokalizację Użytkownika. Żądania sieciowe wykonywane przez aplikację (opisane w sekcji 5) służą wyłącznie do pobierania treści lub są kierowane do opisanych poniżej usług podmiotów trzecich."
        ]
      },
      "localData": {
        "h": "4. Dane przechowywane wyłącznie na urządzeniu Użytkownika",
        "b": [
          "Następujące informacje są przechowywane lokalnie na urządzeniu Użytkownika, w prywatnej pamięci aplikacji (lokalnej bazie danych Hive oraz preferencjach aplikacji systemu operacyjnego). Nie są one przesyłane do dewelopera:",
          [
            "Informacje profilowe, które Użytkownik zdecyduje się wprowadzić, takie jak imię lub pseudonim, przedział wiekowy, płeć, wzrost, obecna i docelowa masa ciała, cele treningowe, tygodniowy cel treningowy i ulubione dyscypliny sportu.",
            "Treningi, zaplanowane treningi, plany miesięczne, historia treningów, rekordy osobiste, dziennik masy ciała Użytkownika oraz statystyki na ich podstawie.",
            "Ustawienia aplikacji, takie jak język, motyw, jednostki oraz preferencje dotyczące przypomnień i powiadomień.",
            "Pobrane treści i pamięć podręczna: biblioteka ćwiczeń i treningów, pliki danych o obiektach sportowych, obrazy oraz pamięć podręczna związana z mapami.",
            "Proste liczniki użycia wykorzystywane przez funkcje reklamowe (na przykład czas zakończenia 24-godzinnego odblokowania statystyk i liczba ukończonych treningów), przechowywane w preferencjach aplikacji."
          ],
          "Masa ciała, wzrost i podobne informacje mogą być uznane za dane dotyczące zdrowia. Ponieważ informacje te pozostają na urządzeniu Użytkownika, deweloper nie ma do nich dostępu. Podanie informacji profilowych jest dobrowolne i nie stanowi wymogu ustawowego ani umownego; w przypadku ich niepodania niektóre spersonalizowane funkcje, takie jak śledzenie celów, mogą być ograniczone.",
          "Użytkownik może w dowolnym momencie usunąć dane lokalne za pomocą opcji resetowania i czyszczenia historii na ekranie Profil w aplikacji albo poprzez usunięcie aplikacji. W zależności od ustawień systemu operacyjnego dane aplikacji mogą być również uwzględniane w kopiach zapasowych urządzenia lub kopiach w chmurze (na przykład iCloud lub kopiach zapasowych Google), nad którymi kontrolę sprawuje Użytkownik i dostawca jego platformy."
        ]
      },
      "network": {
        "h": "5. Żądania sieciowe i usługi podmiotów trzecich",
        "b": [
          "Jak każde żądanie internetowe, wymienione poniżej żądania nieuchronnie ujawniają serwerowi, który je odbiera, adres IP urządzenia Użytkownika oraz standardowe informacje techniczne (takie jak czas żądania i podstawowe informacje o kliencie). Aplikacja wysyła:",
          [
            "Aktualizacje treści: aplikacja pobiera aktualizacje biblioteki treningów i ćwiczeń z naszych serwerów dystrybucji treści. Te zapytania o wersję zawierają wyłącznie numery wersji treści i nie zawierają żadnych danych osobowych.",
            "Pobliskie obiekty sportowe: dane o obiektach, pochodzące z OpenStreetMap i obejmujące 54 kraje, są dostarczane w postaci skompresowanych pakietów danych mapowych za pośrednictwem sieci dostarczania treści (CDN). Urządzenie lokalnie określa, który pakiet regionalny jest potrzebny, bez przesyłania dokładnych współrzędnych GPS; nazwa żądanego pakietu regionalnego może jednak wskazywać przybliżony obszar, w którym prowadzone jest wyszukiwanie.",
            "Wyświetlanie mapy: obrazy mapy są ładowane z serwerów kafelków OpenStreetMap (tile.openstreetmap.org) dla obszaru widocznego na ekranie, co ujawnia serwerowi kafelków wyświetlany obszar mapy.",
            "Adresy obiektów: aby wyświetlić adres wybranego obiektu, aplikacja wysyła współrzędne tego obiektu (a nie własną pozycję Użytkownika) oraz język aplikacji do usługi geokodowania Nominatim prowadzonej przez OpenStreetMap Foundation.",
            "Multimedia ćwiczeń: filmy z ćwiczeniami są odtwarzane za pomocą osadzonego odtwarzacza YouTube, a obrazy podglądu są ładowane z YouTube i innych serwisów hostujących obrazy. Gdy Użytkownik odtwarza film, Google/YouTube może przetwarzać informacje zgodnie z własną polityką prywatności.",
            "Reklamy oraz, jeśli zostaną włączone w przyszłej wersji, subskrypcje: zob. sekcje 6 i 7."
          ],
          "Następujące działania mają miejsce wyłącznie wtedy, gdy Użytkownik je zainicjuje, i przekazują obsługę innej aplikacji: otwarcie wskazówek dojazdu przekazuje cel podróży do Apple Maps lub Google Maps; dodanie zaplanowanego treningu do kalendarza otwiera systemowy edytor kalendarza w iOS lub Kalendarz Google w Androidzie; wysłanie opinii lub zgłoszenia błędu otwiera własną aplikację poczty e-mail Użytkownika z wstępnie wypełnioną wiadomością (zob. sekcja 9)."
        ]
      },
      "ads": {
        "h": "6. Reklamy i zgoda",
        "b": [
          "Bezpłatna wersja aplikacji {{app}} wyświetla reklamy. Reklamy pojawiają się jako opcjonalne reklamy z nagrodą (na przykład w celu odblokowania ekranu statystyk na 24 godziny) oraz jako okazjonalne reklamy pełnoekranowe (na przykład przy otwieraniu wskazówek dojazdu lub po niektórych ukończonych treningach). Reklamy są dostarczane przez Google AdMob (Google Ireland Limited / Google LLC).",
          "Google działa na własną odpowiedzialność i może zbierać oraz przetwarzać informacje o urządzeniu i sposobie korzystania, takie jak adres IP, identyfikator reklamowy (w systemie Android identyfikator reklamowy Google), informacje o urządzeniu i systemie operacyjnym, dane o interakcjach z aplikacją i reklamami, przybliżona lokalizacja ustalona na podstawie adresu IP oraz dane diagnostyczne, w celu wyświetlania, pomiaru i, w dozwolonym zakresie, personalizacji reklam, a także zapobiegania oszustwom.",
          "Zgoda w EOG, Wielkiej Brytanii i Szwajcarii: przed wysłaniem jakiegokolwiek żądania reklamy aplikacja korzysta z User Messaging Platform (UMP) firmy Google, rozwiązania do zarządzania zgodami certyfikowanego w ramach IAB Transparency and Consent Framework, aby ustalić, czy wymagana jest zgoda. Jeżeli tak, wyświetlany jest komunikat o zgodzie, a reklamy są pobierane wyłącznie zgodnie z wyborami Użytkownika; jeżeli Użytkownik nie wyrazi zgody na reklamy spersonalizowane, Google może wyświetlać reklamy niespersonalizowane lub ograniczone. Poza tymi regionami komunikat o zgodzie nie jest wyświetlany, chyba że wymagają tego przepisy prawa.",
          "{{app}} nie wyświetla monitu App Tracking Transparency firmy Apple i nie żąda dostępu do identyfikatora reklamowego iOS (IDFA).",
          "Jak zmienić swoje wybory: Użytkownik może zresetować identyfikator reklamowy lub zrezygnować z personalizacji reklam w ustawieniach urządzenia (Android: Ustawienia > Google > Reklamy lub Prywatność > Reklamy; iOS: Ustawienia > Prywatność i ochrona > Reklamy Apple). Aby zmienić decyzję dotyczącą zgody podjętą w komunikacie o zgodzie UMP, można wyczyścić dane aplikacji lub zainstalować ją ponownie, po czym komunikat o zgodzie zostanie ponownie wyświetlony tam, gdzie jest to wymagane, albo skontaktować się z nami pod adresem {{email}}. Jest to rozwiązanie tymczasowe, obowiązujące do czasu udostępnienia w aplikacji ustawienia opcji prywatności, które umożliwi przeglądanie i zmianę zgody bezpośrednio w aplikacji.",
          "Więcej informacji: zasady Google dotyczące wykorzystywania danych z aplikacji partnerów (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. Zakupy w aplikacji i subskrypcje",
        "b": [
          "W dniu sporządzenia niniejszej polityki {{app}} nie sprzedaje subskrypcji ani innych zakupów w aplikacji; funkcja ta jest w aplikacji wyłączona. Przyszła wersja może oferować opcjonalną subskrypcję bez reklam. W takim przypadku obowiązują następujące zasady:",
          [
            "Płatności są przetwarzane wyłącznie przez Apple (App Store) lub Google (Google Play). Deweloper nigdy nie otrzymuje ani nie przechowuje danych karty płatniczej.",
            "Status subskrypcji jest zarządzany za pośrednictwem RevenueCat, Inc. RevenueCat otrzymuje anonimowy identyfikator użytkownika wygenerowany dla aplikacji, informacje o zakupach i transakcjach pochodzące ze sklepu oraz podstawowe informacje o urządzeniu i aplikacji w celu weryfikacji uprawnień i przywracania zakupów.",
            "Status subskrypcji Użytkownika jest sprawdzany w tych usługach i nie jest trwale przechowywany przez aplikację na urządzeniu Użytkownika.",
            "Anulowanie, zwroty i kwestie rozliczeniowe są obsługiwane przez właściwy sklep zgodnie z jego warunkami."
          ]
        ]
      },
      "permissions": {
        "h": "8. Uprawnienia urządzenia",
        "b": [
          "Aplikacja żąda wyłącznie następujących uprawnień i tylko w opisanych celach. Użytkownik może odmówić udzielenia lub cofnąć każde opcjonalne uprawnienie w ustawieniach urządzenia; powiązana funkcja nie będzie wówczas dostępna.",
          [
            "Lokalizacja (Android: przybliżona i dokładna lokalizacja; iOS: lokalizacja podczas używania aplikacji): wykorzystywana na urządzeniu Użytkownika do wyszukiwania pobliskich obiektów sportowych i wyświetlania jego pozycji na mapie. Lokalizacja nie jest zbierana w tle i nie jest wysyłana do dewelopera.",
            "Powiadomienia: służą do wyświetlania przypomnień o treningach i powiadomień o planach, planowanych lokalnie na urządzeniu. Nie jest używany żaden serwer powiadomień push.",
            "Planowanie przypomnień: umożliwia punktualne uruchamianie lokalnie zaplanowanych przypomnień, ich przywracanie po ponownym uruchomieniu urządzenia oraz sygnalizowanie ich wibracją.",
            "Kalendarz (iOS: dostęp do kalendarza): wykorzystywany wyłącznie wtedy, gdy Użytkownik zdecyduje się dodać zaplanowany trening do kalendarza za pomocą systemowego edytora kalendarza.",
            "Kontakty (iOS): edytor wydarzeń kalendarza iOS może podpowiadać kontakty i lokalizacje podczas edycji wydarzenia. Sama aplikacja {{app}} nie odczytuje, nie przechowuje ani nie przesyła kontaktów Użytkownika.",
            "Dostęp do internetu: wymagany do działania funkcji sieciowych opisanych w sekcji 5.",
            "Identyfikator reklamowy (Android): umożliwia Google, zgodnie z opisem w sekcji 6, korzystanie z identyfikatora reklamowego Google, z zastrzeżeniem ustawień urządzenia i dokonanych wyborów dotyczących zgody."
          ]
        ]
      },
      "support": {
        "h": "9. Wsparcie i wiadomości e-mail z opiniami",
        "b": [
          "Jeżeli Użytkownik zdecyduje się wysłać opinię, zgłoszenie błędu lub poprawkę dotyczącą obiektu, aplikacja otwiera jego własną aplikację poczty e-mail z wstępnie wypełnioną wiadomością. Przed wysłaniem Użytkownik może zobaczyć i edytować całą jej zawartość: swoją wiadomość oraz dane techniczne, takie jak platforma, wersja systemu operacyjnego, wersja i numer kompilacji aplikacji, język aplikacji, czas lokalny i rozmiar ekranu, a w przypadku zgłoszeń dotyczących obiektów także nazwę i współrzędne obiektu. Nic nie zostaje wysłane, dopóki Użytkownik sam nie wyśle wiadomości e-mail.",
          "Wykorzystujemy te wiadomości wyłącznie w celu udzielenia odpowiedzi i ulepszania aplikacji, a przechowujemy je tylko tak długo, jak jest to niezbędne do tego celu. Dostawca poczty e-mail Użytkownika przetwarza wiadomość zgodnie z własnymi warunkami."
        ]
      },
      "legalBases": {
        "h": "10. Podstawy prawne (EOG / Wielka Brytania)",
        "b": [
          "W przypadku gdy zastosowanie ma RODO lub brytyjskie RODO (UK GDPR), opisane powyżej przetwarzanie opiera się na:",
          [
            "wykonaniu umowy (art. 6 ust. 1 lit. b RODO): zapewnianie funkcji aplikacji, z których korzysta Użytkownik, takich jak pobieranie treści i danych o obiektach;",
            "prawnie uzasadnionych interesach (art. 6 ust. 1 lit. f RODO): prowadzenie, zabezpieczanie i ulepszanie aplikacji oraz oferowanie bezpłatnej wersji finansowanej z reklam, o ile interesy Użytkownika nie mają nadrzędnego charakteru wobec tych interesów;",
            "zgodzie (art. 6 ust. 1 lit. a RODO oraz właściwe przepisy dotyczące prywatności w łączności elektronicznej): reklamy spersonalizowane oraz przechowywanie informacji na urządzeniu Użytkownika lub uzyskiwanie do nich dostępu w celach reklamowych, zgodnie ze zgodą zebraną za pomocą komunikatu o zgodzie UMP, a także opcjonalne uprawnienia urządzenia, takie jak lokalizacja. Zgodę można wycofać w dowolnym momencie bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej wycofaniem;",
            "obowiązkach prawnych (art. 6 ust. 1 lit. c RODO), w stosownych przypadkach."
          ]
        ]
      },
      "transfers": {
        "h": "11. Przekazywanie danych za granicę",
        "b": [
          "Podmioty trzecie wymienione w niniejszej polityce (takie jak Google, Cloudflare, OpenStreetMap Foundation i RevenueCat) mogą przetwarzać dane w krajach innych niż kraj Użytkownika, w tym poza EOG, Zjednoczonym Królestwem i Szwajcarią. W wymaganych przypadkach takie przekazanie opiera się na odpowiednich zabezpieczeniach, takich jak decyzje stwierdzające odpowiedni stopień ochrony lub standardowe klauzule umowne Komisji Europejskiej, zgodnie z opisem w dokumentacji tych dostawców."
        ]
      },
      "retention": {
        "h": "12. Okres przechowywania",
        "b": [
          "Dane przechowywane na urządzeniu Użytkownika pozostają tam do czasu ich usunięcia w aplikacji lub odinstalowania aplikacji. Deweloper nie przechowuje ich kopii. Wiadomości e-mail dotyczące wsparcia są przechowywane wyłącznie tak długo, jak jest to niezbędne do rozpatrzenia zgłoszenia. Dane przetwarzane przez podmioty trzecie są przechowywane zgodnie z ich własnymi zasadami."
        ]
      },
      "gdprRights": {
        "h": "13. Prawa Użytkownika w EOG, Wielkiej Brytanii i Szwajcarii",
        "b": [
          "Na warunkach określonych w obowiązujących przepisach Użytkownikowi przysługuje prawo do:",
          [
            "dostępu do przechowywanych przez nas danych osobowych, które go dotyczą;",
            "sprostowania nieprawidłowych danych;",
            "usunięcia danych;",
            "ograniczenia przetwarzania;",
            "przenoszenia danych;",
            "wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionych interesach, w tym profilowania;",
            "wycofania zgody w dowolnym momencie;",
            "wniesienia skargi do organu nadzorczego ds. ochrony danych, w szczególności w państwie zwykłego pobytu Użytkownika, jego miejsca pracy lub miejsca popełnienia domniemanego naruszenia."
          ],
          "Ponieważ dane aplikacji pozostają na urządzeniu Użytkownika, większość tych praw można wykonywać bezpośrednio w aplikacji (wyświetlanie, edycja, resetowanie lub usuwanie). W przypadku innych żądań prosimy o kontakt pod adresem {{email}}. W odniesieniu do danych przetwarzanych przez dostawców reklam lub sklepy można również kontaktować się bezpośrednio z tymi dostawcami. Nie podejmujemy decyzji opierających się wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowaniu, które wywołują wobec Użytkownika skutki prawne lub w podobny sposób istotnie na niego wpływają."
        ]
      },
      "ccpa": {
        "h": "14. Informacja dla mieszkańców Kalifornii i innych stanów USA (CCPA/CPRA)",
        "b": [
          "W ciągu ostatnich 12 miesięcy, za pośrednictwem zintegrowanych z aplikacją pakietów SDK reklam, nasi partnerzy reklamowi mogli zebrać następujące kategorie danych osobowych: identyfikatory (takie jak identyfikator reklamowy i adres IP), informacje o aktywności w internecie lub innej sieci elektronicznej (takie jak interakcje z reklamami) oraz przybliżoną geolokalizację ustaloną na podstawie adresu IP. Dane profilu, treningów i dokładnej lokalizacji pozostają na urządzeniu Użytkownika i nie są przez nas zbierane.",
          "Nie sprzedajemy danych osobowych za pieniądze. Korzystanie z reklam spersonalizowanych może jednak zostać uznane za „udostępnianie” (sharing) na potrzeby międzykontekstowej reklamy behawioralnej lub za „sprzedaż” (sale) w rozumieniu przepisów niektórych stanów USA. Użytkownik może z tego zrezygnować, wyłączając personalizację reklam lub usuwając/resetując identyfikator reklamowy w ustawieniach urządzenia, zgodnie z opisem w sekcji 6, albo kontaktując się z nami pod adresem {{email}}.",
          "Nie sprzedajemy ani nie udostępniamy świadomie danych osobowych konsumentów w wieku poniżej 16 lat. Nie wykorzystujemy ani nie ujawniamy wrażliwych danych osobowych w celach, które rodziłyby prawo do ograniczenia. Użytkownikowi przysługuje prawo do uzyskania informacji, dostępu, sprostowania i usunięcia danych osobowych oraz prawo do niebycia dyskryminowanym z powodu wykonywania swoich praw. Żądania można kierować na adres {{email}}; zweryfikujemy je w sposób odpowiedni do danych, których dotyczą."
        ]
      },
      "children": {
        "h": "15. Dzieci",
        "b": [
          "{{app}} jest przeznaczona dla użytkowników w wieku od 13 lat. W EOG i innych jurysdykcjach, w których obowiązuje wyższy wiek zgody cyfrowej, Użytkownik musi mieć ukończone co najmniej 16 lat (lub minimalny wiek obowiązujący w jego kraju) albo posiadać zgodę rodzica lub opiekuna prawnego. Aplikacja nie jest skierowana do dzieci i nie zbieramy świadomie danych osobowych dzieci. Jeżeli Użytkownik uważa, że dziecko przekazało dane osobowe, prosimy o kontakt pod adresem {{email}}."
        ]
      },
      "security": {
        "h": "16. Bezpieczeństwo",
        "b": [
          "Aplikacja wykorzystuje szyfrowane połączenia HTTPS do wysyłania żądań sieciowych i przechowuje dane aplikacji w prywatnej pamięci aplikacji, chronionej przez system operacyjny. Żadna metoda przechowywania ani przesyłania danych nie jest całkowicie bezpieczna; zalecamy zabezpieczenie urządzenia blokadą ekranu i regularne aktualizowanie jego oprogramowania."
        ]
      },
      "changes": {
        "h": "17. Zmiany niniejszej polityki",
        "b": [
          "Możemy aktualizować niniejszą politykę w przypadku zmian w aplikacji lub w wymogach prawnych. Aktualna wersja jest zawsze dostępna na tej stronie wraz z datą wejścia w życie. W przypadku istotnych zmian poinformujemy o nich w aplikacji lub, w stosownych przypadkach, za pośrednictwem strony aplikacji w sklepie."
        ]
      },
      "contact": {
        "h": "18. Kontakt",
        "b": [
          "W przypadku jakichkolwiek pytań dotyczących niniejszej polityki lub danych Użytkownika prosimy o kontakt z deweloperem ({{controller}}) pod adresem {{email}}."
        ]
      },
      "language": {
        "h": "19. Język wiążący",
        "b": [
          "Niniejsza polityka jest dostępna w kilku językach. W przypadku jakichkolwiek rozbieżności lub niespójności między wersją angielską a tłumaczeniem pierwszeństwo ma wersja angielska, która jest wiążąca prawnie."
        ]
      }
    }
  },
  "terms": {
    "title": "Warunki korzystania",
    "lead": "Niniejsze Warunki korzystania („Warunki”) regulują korzystanie z aplikacji mobilnej {{app}} (dystrybuowanej w sklepach z aplikacjami pod nazwą „{{storeTitle}}”, zwanej dalej „{{app}}”). Pobierając, instalując lub używając aplikacji {{app}}, Użytkownik akceptuje niniejsze Warunki. W przypadku braku akceptacji nie należy korzystać z aplikacji.",
    "sections": {
      "provider": {
        "h": "1. Dostawca",
        "b": [
          "Aplikacja {{app}} jest udostępniana przez dewelopera będącego osobą fizyczną ({{controller}}; dalej „my”). Kontakt: {{email}}."
        ]
      },
      "eligibility": {
        "h": "2. Uprawnienie do korzystania",
        "b": [
          "Aby korzystać z aplikacji {{app}}, Użytkownik musi mieć ukończone co najmniej 13 lat. W EOG i innych jurysdykcjach, w których obowiązuje wyższy wiek zgody cyfrowej, Użytkownik musi mieć ukończone co najmniej 16 lat (lub minimalny wiek obowiązujący w jego kraju) albo korzystać z aplikacji za zgodą rodzica lub opiekuna prawnego."
        ]
      },
      "license": {
        "h": "3. Licencja",
        "b": [
          "Z zastrzeżeniem niniejszych Warunków udzielamy Użytkownikowi osobistej, ograniczonej, niewyłącznej, niezbywalnej i odwołalnej licencji na instalowanie i używanie aplikacji {{app}} na urządzeniach, których jest właścicielem lub które kontroluje, do prywatnego, niekomercyjnego użytku, zgodnie z zasadami korzystania ze sklepu z aplikacjami, z którego ją pozyskał."
        ]
      },
      "health": {
        "h": "4. Zastrzeżenie dotyczące zdrowia i bezpieczeństwa",
        "b": [
          "{{app}} udostępnia ogólne treści dotyczące aktywności fizycznej, takie jak ćwiczenia, treningi, plany treningowe i monitorowanie masy ciała, wyłącznie w celach informacyjnych. Nie stanowią one porady medycznej i nie zastępują konsultacji z lekarzem ani innym wykwalifikowanym specjalistą. Aplikacja nie jest przeznaczona do diagnozowania, leczenia, wyleczenia ani zapobiegania jakimkolwiek chorobom lub stanom chorobowym, a korzystanie z niej nie tworzy relacji lekarz–pacjent ani trener–klient.",
          [
            "Przed rozpoczęciem jakiegokolwiek programu ćwiczeń należy skonsultować się z lekarzem, zwłaszcza w przypadku ciąży, choroby, urazu lub niepełnosprawności albo długiej przerwy w aktywności fizycznej.",
            "W razie wystąpienia bólu, zawrotów głowy, duszności lub jakiegokolwiek innego dyskomfortu należy natychmiast przerwać ćwiczenia i zasięgnąć pomocy medycznej.",
            "Należy dobierać ćwiczenia, intensywność i obciążenia odpowiednio do swoich możliwości oraz korzystać z odpowiedniego sprzętu i bezpiecznego otoczenia.",
            "Wartości wyświetlane w aplikacji (takie jak szacunkowe wartości kalorii, wskaźnik masy ciała czy statystyki postępów) mają charakter przybliżony."
          ],
          "Użytkownik ćwiczy na własne ryzyko. Z zastrzeżeniem sekcji 13 i w zakresie dozwolonym przez prawo nie ponosimy odpowiedzialności za urazy ani problemy zdrowotne wynikające z korzystania z treści."
        ]
      },
      "data": {
        "h": "5. Dane Użytkownika i kopie zapasowe",
        "b": [
          "Profil, treningi i historia Użytkownika są przechowywane wyłącznie na jego urządzeniu (zob. Polityka prywatności). Nie posiadamy ich kopii i nie możemy przywrócić danych utraconych w wyniku usunięcia, utraty urządzenia, ponownej instalacji aplikacji lub podobnych zdarzeń. Za kopie zapasowe urządzenia odpowiada Użytkownik."
        ]
      },
      "facilities": {
        "h": "6. Pobliskie obiekty sportowe i mapy",
        "b": [
          "Informacje o obiektach opierają się na danych OpenStreetMap (© współtwórcy OpenStreetMap, dostępne na licencji Open Database License) i mogą być niekompletne, nieaktualne lub nieprawidłowe. Wyświetlane obiekty są prowadzone przez podmioty trzecie; nie rekomendujemy ich i nie ponosimy odpowiedzialności za ich dostępność, godziny otwarcia, ceny, bezpieczeństwo ani świadczone usługi. Należy sprawdzić informacje na miejscu i przestrzegać przepisów ruchu drogowego podczas korzystania ze wskazówek dojazdu. Dane mapowe i wskazówki dojazdu w aplikacjach z mapami podmiotów trzecich są dostarczane przez te aplikacje."
        ]
      },
      "thirdParty": {
        "h": "7. Treści i usługi podmiotów trzecich",
        "b": [
          "Aplikacja osadza treści i usługi podmiotów trzecich lub zawiera do nich odnośniki, takie jak filmy YouTube, aplikacje z mapami, aplikacje kalendarza i poczty e-mail, sieci reklamowe oraz sklepy z aplikacjami. Korzystanie z nich podlega warunkom i politykom prywatności odpowiednich podmiotów trzecich, a my nie ponosimy odpowiedzialności za ich treść ani dostępność."
        ]
      },
      "ads": {
        "h": "8. Reklamy",
        "b": [
          "Bezpłatna wersja aplikacji {{app}} jest finansowana z reklam, zgodnie z opisem w Polityce prywatności. Niektóre funkcje mogą zostać tymczasowo odblokowane poprzez obejrzenie reklamy z nagrodą; nagroda jest przyznawana wyłącznie wtedy, gdy reklama zostanie obejrzana w sposób wymagany przez dostawcę reklam. Dostępność reklam zależy od dostawcy reklam i nie jest gwarantowana."
        ]
      },
      "subscriptions": {
        "h": "9. Subskrypcje (jeśli są oferowane)",
        "b": [
          "Subskrypcje nie są obecnie oferowane. Jeżeli przyszła wersja zaoferuje opcjonalną płatną subskrypcję, oprócz warunków sklepu z aplikacjami obowiązywać będą następujące zasady:",
          [
            "Zakupy są dokonywane i rozliczane za pośrednictwem konta Apple App Store lub Google Play. Ceny, okres subskrypcji i jej funkcje są wyświetlane przed zakupem.",
            "Subskrypcje odnawiają się automatycznie na koniec każdego okresu, chyba że zostaną anulowane co najmniej 24 godziny przed końcem bieżącego okresu (lub w terminie wymaganym przez sklep). Subskrypcjami można zarządzać i anulować je w ustawieniach konta w sklepie.",
            "Zwroty są obsługiwane przez właściwy sklep zgodnie z jego zasadami; nie możemy bezpośrednio dokonywać zwrotów za zakupy dokonane w sklepach.",
            "Nie narusza to praw ustawowych, w tym, w stosownych przypadkach, prawa konsumenta do odstąpienia od umowy."
          ]
        ]
      },
      "conduct": {
        "h": "10. Dopuszczalne korzystanie",
        "b": [
          "Użytkownik zobowiązuje się nie:",
          [
            "kopiować, modyfikować, rozpowszechniać, sprzedawać ani wynajmować aplikacji lub jej treści, z wyjątkiem przypadków dozwolonych przez prawo;",
            "dekompilować aplikacji, poddawać jej inżynierii wstecznej ani podejmować prób wydobycia jej kodu źródłowego, z wyjątkiem przypadków dozwolonych przez bezwzględnie obowiązujące przepisy prawa;",
            "uzyskiwać dostępu do serwerów treści lub plików danych aplikacji, masowo ich pobierać ani wykorzystywać ich w sposób niewłaściwy inaczej niż w ramach normalnego korzystania z aplikacji;",
            "zakłócać ani obchodzić funkcji bezpieczeństwa, reklamowych ani licencyjnych aplikacji;",
            "korzystać z aplikacji w jakimkolwiek celu niezgodnym z prawem."
          ]
        ]
      },
      "ip": {
        "h": "11. Własność intelektualna",
        "b": [
          "Aplikacja, jej projekt graficzny, teksty, grafiki, ilustracje, programy treningowe i inne treści stanowią własność dewelopera lub jego licencjodawców i są chronione przepisami prawa własności intelektualnej. Treści podmiotów trzecich (takie jak dane OpenStreetMap i filmy YouTube) pozostają własnością ich odpowiednich właścicieli. Żadne z postanowień niniejszych Warunków nie przenosi na Użytkownika jakichkolwiek praw własności."
        ]
      },
      "warranty": {
        "h": "12. Dostępność i wyłączenie gwarancji",
        "b": [
          "Aplikacja jest udostępniana w stanie, „w jakim jest” i „w miarę dostępności”. W zakresie dozwolonym przez prawo nie udzielamy żadnych gwarancji, że aplikacja lub jej treści będą działać nieprzerwanie, bezbłędnie, będą dokładne lub przydatne do określonego celu. Funkcje mogą zostać w każdej chwili zmienione, zawieszone lub wycofane."
        ]
      },
      "liability": {
        "h": "13. Ograniczenie odpowiedzialności",
        "b": [
          "W zakresie dozwolonym przez prawo nie ponosimy odpowiedzialności za szkody pośrednie, przypadkowe, szczególne ani wynikowe, ani za utratę danych, zysków lub renomy wynikającą z korzystania lub niemożności korzystania z aplikacji. Żadne z postanowień niniejszych Warunków nie ogranicza odpowiedzialności za winę umyślną, rażące niedbalstwo, szkody na życiu, ciele lub zdrowiu ani jakiejkolwiek odpowiedzialności, której nie można ograniczyć lub wyłączyć na mocy obowiązującego prawa, i nie narusza bezwzględnie obowiązujących praw Użytkownika jako konsumenta."
        ]
      },
      "apple": {
        "h": "14. Dodatkowe warunki dotyczące Apple App Store",
        "b": [
          "Jeżeli Użytkownik pozyskał aplikację {{app}} z Apple App Store: niniejsze Warunki są zawierane wyłącznie między Użytkownikiem a deweloperem, a nie z Apple Inc. („Apple”). Apple nie ponosi odpowiedzialności za aplikację ani jej treść, nie ma obowiązku zapewniania konserwacji ani wsparcia oraz, w maksymalnym zakresie dozwolonym przez prawo, nie ma żadnych innych zobowiązań gwarancyjnych; jeżeli aplikacja nie spełnia warunków jakiejkolwiek obowiązującej gwarancji, Użytkownik może powiadomić Apple, a Apple zwróci cenę zakupu, jeśli została uiszczona. Apple nie odpowiada za rozpatrywanie jakichkolwiek roszczeń związanych z aplikacją, w tym roszczeń z tytułu odpowiedzialności za produkt, roszczeń dotyczących niezgodności aplikacji z wymogami prawnymi lub regulacyjnymi, roszczeń z zakresu ochrony konsumentów ani roszczeń dotyczących naruszenia własności intelektualnej. Użytkownik potwierdza, że nie przebywa w kraju objętym embargiem rządu USA ani w kraju uznanym za „wspierający terroryzm” oraz że nie figuruje na żadnej liście rządu USA podmiotów objętych zakazami lub ograniczeniami. Apple i jego spółki zależne są beneficjentami niniejszych Warunków jako osoby trzecie i mogą dochodzić ich wykonania wobec Użytkownika. Korzystanie z aplikacji podlega również Umowie licencyjnej użytkownika końcowego licencjonowanej aplikacji Apple (Licensed Application End User License Agreement), o ile niniejsze Warunki nie stanowią inaczej."
        ]
      },
      "termination": {
        "h": "15. Rozwiązanie",
        "b": [
          "Użytkownik może w każdej chwili zaprzestać korzystania z aplikacji, usuwając ją. Możemy zawiesić lub cofnąć licencję Użytkownika w przypadku istotnego naruszenia niniejszych Warunków. Postanowienia, które ze względu na swój charakter powinny obowiązywać po rozwiązaniu, pozostają w mocy."
        ]
      },
      "changes": {
        "h": "16. Zmiany niniejszych Warunków",
        "b": [
          "Możemy aktualizować niniejsze Warunki w przypadku zmian w aplikacji lub w wymogach prawnych. Aktualna wersja jest publikowana na tej stronie wraz z datą wejścia w życie. Dalsze korzystanie z aplikacji po dacie wejścia w życie zmiany oznacza akceptację zaktualizowanych Warunków; w przypadku braku zgody należy zaprzestać korzystania z aplikacji."
        ]
      },
      "law": {
        "h": "17. Prawo właściwe i spory",
        "b": [
          "Niniejsze Warunki podlegają prawu Republiki Türkiye (Türkiye Cumhuriyeti), z wyłączeniem jej norm kolizyjnych oraz Konwencji Narodów Zjednoczonych o umowach międzynarodowej sprzedaży towarów. Jeżeli Użytkownik jest konsumentem, przysługuje mu również ochrona wynikająca z bezwzględnie obowiązujących przepisów prawa państwa jego miejsca zamieszkania i może on wszcząć postępowanie przed sądami właściwymi na mocy obowiązujących przepisów o ochronie konsumentów. Jeżeli którekolwiek z postanowień niniejszych Warunków zostanie uznane za nieważne, pozostałe postanowienia pozostają w mocy."
        ]
      },
      "contact": {
        "h": "18. Kontakt",
        "b": [
          "W przypadku pytań dotyczących niniejszych Warunków prosimy o kontakt z deweloperem ({{controller}}) pod adresem {{email}}."
        ]
      },
      "language": {
        "h": "19. Język wiążący",
        "b": [
          "Niniejsze Warunki są dostępne w kilku językach. W przypadku jakichkolwiek rozbieżności lub niespójności między wersją angielską a tłumaczeniem pierwszeństwo ma wersja angielska, która jest wiążąca prawnie."
        ]
      }
    }
  }
};
