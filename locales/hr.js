/*
 * FIWO pravni tekstovi - hrvatski (prijevod; pravno obvezujuća je engleska verzija).
 * Struktura i tokeni identični su datoteci locales/en.js.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.hr = {
  "ui": {
    "langName": "Hrvatski",
    "storeTitle": "FIWO: Trening i sportska mjesta",
    "hubTitle": "Pravne informacije",
    "hubLead": "Pravila privatnosti i Uvjeti korištenja mobilne aplikacije {{app}}.",
    "privacyLink": "Pravila privatnosti",
    "privacyDesc": "Koje podatke {{app}} obrađuje, gdje se oni nalaze i koja su Vaša prava.",
    "termsLink": "Uvjeti korištenja",
    "termsDesc": "Pravila korištenja aplikacije {{app}}, uključujući odredbe o zdravlju i pretplatama.",
    "effectiveLabel": "Datum stupanja na snagu",
    "effectiveDate": "prosinac 2026.",
    "controllerLabel": "Razvojni programer i voditelj obrade",
    "contactLabel": "Kontakt",
    "contents": "Sadržaj",
    "backToHub": "Pravne informacije: početna",
    "languageLabel": "Jezik",
    "governingNote": "Prijevodi su navedeni isključivo radi lakšeg snalaženja. U slučaju bilo kakvog odstupanja pravno je obvezujuća engleska verzija.",
    "noScript": "Omogućite JavaScript kako biste mogli pregledati ovaj dokument."
  },
  "privacy": {
    "title": "Pravila privatnosti",
    "lead": "Ova Pravila privatnosti objašnjavaju kako mobilna aplikacija {{app}} (koja se u trgovinama aplikacija distribuira pod nazivom „{{storeTitle}}”, u daljnjem tekstu: „{{app}}” ili „aplikacija”) postupa s informacijama. Aplikacija {{app}} osmišljena je prema načelu lokalne pohrane: Vaš profil, treninzi i povijest pohranjuju se na Vašem uređaju, nije Vam potreban korisnički račun, a razvojni programer ne upravlja poslužiteljem na kojem bi se pohranjivali Vaši osobni podaci.",
    "sections": {
      "controller": {
        "h": "1. Tko je odgovoran",
        "b": [
          "Razvojni programer i voditelj obrade za aplikaciju {{app}} je {{controller}}, samostalni razvojni programer. U vezi s pitanjima privatnosti razvojnom programeru možete se obratiti na {{email}}.",
          "Kada se u ovim pravilima navodi „mi”, „nas” ili „razvojni programer”, misli se na {{controller}}."
        ]
      },
      "scope": {
        "h": "2. Područje primjene",
        "b": [
          "Ova pravila primjenjuju se na aplikacije {{app}} za iOS i Android te na obradu podataka koju one pokreću. Ne primjenjuju se na aplikacije, web-stranice ili usluge trećih strana koje {{app}} otvara ili na koje upućuje (primjerice aplikacije s kartama, YouTube, Vašu aplikaciju za e-poštu ili trgovine aplikacijama), na koje se primjenjuju njihova vlastita pravila privatnosti."
        ]
      },
      "noAccount": {
        "h": "3. Bez korisničkog računa i bez poslužitelja razvojnog programera za osobne podatke",
        "b": [
          "{{app}} nema korisničke račune, prijavu ni registraciju. Razvojni programer ne upravlja pozadinskim sustavom koji prima, pohranjuje ili analizira Vaš profil, treninge, tjelesne mjere ili točnu lokaciju. Mrežni zahtjevi koje aplikacija upućuje (opisani u odjeljku 5.) služe isključivo za preuzimanje sadržaja ili se upućuju uslugama trećih strana opisanima u nastavku."
        ]
      },
      "localData": {
        "h": "4. Podaci pohranjeni isključivo na Vašem uređaju",
        "b": [
          "Sljedeće informacije pohranjuju se lokalno na Vašem uređaju u zaštićenoj pohrani aplikacije (lokalna baza podataka Hive i postavke aplikacije u operacijskom sustavu). Ne prenose se razvojnom programeru:",
          [
            "Podaci profila koje odlučite unijeti, primjerice ime ili nadimak, dobna skupina, spol, visina, trenutačna i ciljana tjelesna masa, fitness ciljevi, tjedni cilj treninga i omiljeni sportovi.",
            "Vaši treninzi, planirani treninzi, mjesečni planovi, povijest treninga, osobni rekordi, dnevnik tjelesne mase i statistike izvedene iz njih.",
            "Postavke aplikacije kao što su jezik, tema, mjerne jedinice te postavke podsjetnika i obavijesti.",
            "Preuzeti sadržaj i predmemorija: biblioteka vježbi i treninga, podatkovne datoteke sportskih objekata, slike i predmemorija povezana s kartama.",
            "Jednostavni brojači korištenja koje upotrebljavaju funkcije oglašavanja (primjerice vrijeme isteka 24-satnog otključavanja statistike i broj dovršenih treninga), pohranjeni u postavkama aplikacije."
          ],
          "Tjelesna masa, visina i slične informacije mogu se smatrati podacima povezanima sa zdravljem. Budući da te informacije ostaju na Vašem uređaju, razvojni programer nema pristup njima. Unos podataka o profilu dobrovoljan je i nije zakonska ni ugovorna obveza; ako ih ne navedete, neke personalizirane značajke, poput praćenja ciljeva, mogu biti ograničene.",
          "Lokalne podatke možete u bilo kojem trenutku izbrisati pomoću opcija za ponovno postavljanje i brisanje povijesti na zaslonu Profil u aplikaciji ili brisanjem aplikacije. Ovisno o postavkama Vašeg operacijskog sustava, podaci aplikacije mogu biti uključeni i u sigurnosne kopije uređaja ili sigurnosne kopije u oblaku (primjerice iCloud ili Google), kojima upravljate Vi i pružatelj Vaše platforme."
        ]
      },
      "network": {
        "h": "5. Mrežni zahtjevi i usluge trećih strana",
        "b": [
          "Kao i svaki internetski zahtjev, zahtjevi navedeni u nastavku nužno otkrivaju IP adresu Vašeg uređaja i standardne tehničke informacije (kao što su vrijeme zahtjeva i osnovni podaci o klijentu) poslužitelju koji ih prima. Aplikacija šalje sljedeće:",
          [
            "Ažuriranja sadržaja: aplikacija preuzima ažuriranja biblioteke treninga i vježbi s naših poslužitelja za isporuku sadržaja. Ti zahtjevi za provjeru verzije sadrže isključivo brojeve verzija sadržaja i ne sadrže osobne podatke.",
            "Sportski objekti u blizini: podaci o objektima izvedeni iz OpenStreetMapa, koji obuhvaćaju 54 zemlje, isporučuju se kao komprimirani paketi kartografskih podataka putem mreže za isporuku sadržaja (CDN). Vaš uređaj lokalno određuje koji je regionalni paket potreban, bez slanja Vaših točnih GPS koordinata; međutim, naziv zatraženog regionalnog paketa može upućivati na približno područje u kojem pretražujete.",
            "Prikaz karte: slike karte učitavaju se s poslužitelja pločica OpenStreetMapa (tile.openstreetmap.org) za područje prikazano na zaslonu, čime se poslužitelju pločica otkriva prikazano područje karte.",
            "Adrese objekata: kako bi prikazala adresu odabranog objekta, aplikacija šalje koordinate tog objekta (a ne Vaš vlastiti položaj) i jezik Vaše aplikacije usluzi geokodiranja Nominatim zaklade OpenStreetMap Foundation.",
            "Mediji uz vježbe: videozapisi vježbi reproduciraju se putem ugrađenog YouTube playera, a slike za pregled učitavaju se s YouTubea i drugih poslužitelja slika. Kada reproducirate videozapis, Google/YouTube može obrađivati informacije u skladu sa svojim pravilima privatnosti.",
            "Oglašavanje i, ako se omoguće u nekoj budućoj verziji, pretplate: vidjeti odjeljke 6. i 7."
          ],
          "Sljedeće radnje odvijaju se samo kada ih Vi pokrenete i prepuštaju se drugoj aplikaciji: otvaranjem uputa za put odredište se prosljeđuje aplikaciji Apple Maps ili Google Maps; dodavanjem planiranog treninga u kalendar otvara se sistemski uređivač kalendara na iOS-u ili Google kalendar na Androidu; slanjem povratnih informacija ili prijave pogreške otvara se Vaša vlastita aplikacija za e-poštu s unaprijed ispunjenom porukom (vidjeti odjeljak 9.)."
        ]
      },
      "ads": {
        "h": "6. Oglašavanje i privola",
        "b": [
          "Besplatna verzija aplikacije {{app}} prikazuje oglase. Oglasi se pojavljuju kao neobvezni oglasi s nagradom (primjerice za otključavanje zaslona statistike na 24 sata) i kao povremeni oglasi preko cijelog zaslona (primjerice pri otvaranju uputa za put ili nakon nekoliko dovršenih treninga). Oglase isporučuje Google AdMob (Google Ireland Limited / Google LLC).",
          "Google djeluje na vlastitu odgovornost i može prikupljati i obrađivati podatke o uređaju i upotrebi, kao što su IP adresa, identifikator za oglašavanje (na Androidu Googleov ID za oglašavanje), podaci o uređaju i operativnom sustavu, podaci o interakciji s aplikacijom i oglasima, približna lokacija utvrđena na temelju IP adrese te dijagnostički podaci, radi isporuke, mjerenja i, kada je to dopušteno, personalizacije oglasa te sprječavanja prijevara.",
          "Privola u EGP-u, Ujedinjenoj Kraljevini i Švicarskoj: prije nego što zatraži bilo koji oglas, aplikacija upotrebljava Googleov User Messaging Platform (UMP), rješenje za upravljanje privolama certificirano u okviru IAB Transparency and Consent Framework, kako bi utvrdila je li privola potrebna. Ako jest, prikazuje se poruka o privoli, a oglasi se traže isključivo u skladu s Vašim odabirom; ako ne date privolu za personalizirano oglašavanje, Google može prikazivati nepersonalizirane ili ograničene oglase. Izvan tih regija poruka o privoli ne prikazuje se, osim ako to zahtijeva zakon.",
          "{{app}} ne prikazuje Appleov upit App Tracking Transparency i ne traži pristup identifikatoru za oglašavanje na iOS-u (IDFA).",
          "Kako promijeniti svoje odabire: svoj ID za oglašavanje možete ponovno postaviti ili isključiti personalizaciju oglasa u postavkama uređaja (Android: Postavke > Google > Oglasi ili Privatnost > Oglasi; iOS: Postavke > Privatnost i sigurnost > Appleovo oglašavanje). Kako biste promijenili odluku o privoli donesenu u poruci o privoli UMP-a, možete izbrisati podatke aplikacije ili ponovno instalirati aplikaciju, nakon čega se poruka o privoli ponovno prikazuje ako je to potrebno, ili nam se obratiti na {{email}}. Riječ je o privremenom rješenju koje se primjenjuje dok u aplikaciji ne bude dostupna postavka mogućnosti privatnosti putem koje ćete svoju privolu moći pregledati i promijeniti izravno u aplikaciji.",
          "Više informacija: Googleova pravila o tome kako upotrebljava podatke iz partnerskih aplikacija (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. Kupnje unutar aplikacije i pretplate",
        "b": [
          "U trenutku donošenja ovih pravila {{app}} ne prodaje pretplate ni druge kupnje unutar aplikacije; ta je funkcionalnost u aplikaciji onemogućena. Neka buduća verzija može ponuditi neobveznu pretplatu bez oglasa. U tom slučaju primjenjuje se sljedeće:",
          [
            "Plaćanja obrađuju isključivo Apple (App Store) ili Google (Google Play). Razvojni programer nikada ne prima niti pohranjuje podatke Vaše platne kartice.",
            "Statusom pretplate upravlja se putem društva RevenueCat, Inc. RevenueCat prima anonimni korisnički identifikator generiran za aplikaciju, podatke o kupnji i transakcijama iz trgovine te osnovne podatke o uređaju i aplikaciji radi provjere prava pristupa i vraćanja kupnji.",
            "Status Vaše pretplate provjerava se putem tih usluga i aplikacija ga ne pohranjuje trajno na Vašem uređaju.",
            "Otkazivanja, povrate novca i pitanja naplate rješava odgovarajuća trgovina u skladu sa svojim uvjetima."
          ]
        ]
      },
      "permissions": {
        "h": "8. Dopuštenja na uređaju",
        "b": [
          "Aplikacija traži samo sljedeća dopuštenja i samo u opisane svrhe. Svako neobvezno dopuštenje možete odbiti ili povući u postavkama uređaja; povezana funkcija tada neće biti dostupna.",
          [
            "Lokacija (Android: približna i precizna lokacija; iOS: lokacija tijekom korištenja aplikacije): upotrebljava se na Vašem uređaju za pronalaženje sportskih objekata u blizini i prikaz Vašeg položaja na karti. Lokacija se ne prikuplja u pozadini i ne šalje se razvojnom programeru.",
            "Obavijesti: upotrebljavaju se za prikaz podsjetnika na trening i obavijesti o planovima koji se zakazuju lokalno na Vašem uređaju. Ne upotrebljava se poslužitelj za push obavijesti.",
            "Zakazivanje podsjetnika: omogućuje da se lokalno zakazani podsjetnici aktiviraju na vrijeme, da se vrate nakon ponovnog pokretanja uređaja te da pri dolasku vibriraju.",
            "Kalendar (iOS: pristup kalendaru): upotrebljava se samo kada odlučite dodati planirani trening u kalendar putem sistemskog uređivača kalendara.",
            "Kontakti (iOS): uređivač događaja u kalendaru na iOS-u može predlagati kontakte i lokacije dok uređujete događaj. Sama aplikacija {{app}} ne čita, ne pohranjuje i ne prenosi Vaše kontakte.",
            "Pristup internetu: potreban za mrežne funkcije opisane u odjeljku 5.",
            "ID za oglašavanje (Android): omogućuje Googleu, kako je opisano u odjeljku 6., upotrebu Googleova ID-a za oglašavanje, ovisno o postavkama Vašeg uređaja i Vašim odabirima u pogledu privole."
          ]
        ]
      },
      "support": {
        "h": "9. Poruke e-pošte za podršku i povratne informacije",
        "b": [
          "Ako odlučite poslati povratne informacije, prijavu pogreške ili ispravak podataka o objektu, aplikacija otvara Vašu vlastitu aplikaciju za e-poštu s unaprijed ispunjenom porukom. Prije slanja možete vidjeti i urediti sve što poruka sadržava: Vašu poruku i tehničke pojedinosti kao što su platforma, verzija operacijskog sustava, verzija i broj međuverzije aplikacije, jezik aplikacije, lokalno vrijeme i veličina zaslona te, za prijave o objektima, naziv i koordinate objekta. Ništa se ne šalje ako sami ne pošaljete poruku e-pošte.",
          "Te poruke e-pošte upotrebljavamo isključivo kako bismo Vam odgovorili i poboljšali aplikaciju te ih čuvamo samo onoliko dugo koliko je potrebno u tu svrhu. Vaš pružatelj usluge e-pošte obrađuje poruku u skladu sa svojim uvjetima."
        ]
      },
      "legalBases": {
        "h": "10. Pravne osnove (EGP / UK)",
        "b": [
          "Ako se primjenjuje Opća uredba o zaštiti podataka (GDPR / OUZP) ili UK GDPR, prethodno opisana obrada temelji se na:",
          [
            "Izvršavanju ugovora (članak 6. stavak 1. točka (b) OUZP-a): pružanje funkcija aplikacije koje upotrebljavate, kao što je preuzimanje sadržaja i podataka o objektima;",
            "Legitimnim interesima (članak 6. stavak 1. točka (f) OUZP-a): rad, zaštita i poboljšanje aplikacije te nuđenje besplatne verzije koja se financira oglašavanjem, ako Vaši interesi nisu jači od tih interesa;",
            "Privoli (članak 6. stavak 1. točka (a) OUZP-a i primjenjiva pravila o e-privatnosti): personalizirano oglašavanje i pohrana informacija na Vašem uređaju ili pristup njima u svrhu oglašavanja, kako je prikupljeno putem poruke o privoli UMP-a, te neobvezna dopuštenja na uređaju kao što je lokacija. Privolu možete povući u bilo kojem trenutku, a da to ne utječe na zakonitost obrade prije povlačenja;",
            "Pravnim obvezama (članak 6. stavak 1. točka (c) OUZP-a), ako je primjenjivo."
          ]
        ]
      },
      "transfers": {
        "h": "11. Međunarodni prijenosi",
        "b": [
          "Treći pružatelji usluga navedeni u ovim pravilima (kao što su Google, Cloudflare, OpenStreetMap Foundation i RevenueCat) mogu obrađivati podatke u zemljama izvan Vaše zemlje, uključujući zemlje izvan EGP-a, Ujedinjene Kraljevine i Švicarske. Ako je potrebno, ti se prijenosi temelje na odgovarajućim zaštitnim mjerama kao što su odluke o primjerenosti ili standardne ugovorne klauzule Europske komisije, kako je opisano u vlastitoj dokumentaciji pružatelja."
        ]
      },
      "retention": {
        "h": "12. Razdoblje čuvanja",
        "b": [
          "Podaci pohranjeni na Vašem uređaju ostaju ondje dok ih ne izbrišete u aplikaciji ili dok ne deinstalirate aplikaciju. Razvojni programer ne čuva njihove kopije. Poruke e-pošte za podršku čuvaju se samo onoliko dugo koliko je potrebno za rješavanje Vašeg zahtjeva. Podaci koje obrađuju treći pružatelji čuvaju se u skladu s njihovim vlastitim pravilima."
        ]
      },
      "gdprRights": {
        "h": "13. Vaša prava u EGP-u, UK-u i Švicarskoj",
        "b": [
          "Podložno uvjetima primjenjivog prava, imate pravo:",
          [
            "na pristup osobnim podacima koje o Vama čuvamo;",
            "na ispravak netočnih podataka;",
            "na brisanje Vaših podataka;",
            "na ograničenje obrade;",
            "na prenosivost podataka;",
            "na prigovor na obradu koja se temelji na legitimnim interesima, uključujući izradu profila;",
            "povući privolu u bilo kojem trenutku;",
            "podnijeti pritužbu nadzornom tijelu za zaštitu podataka, osobito u državi Vašeg uobičajenog boravišta, mjesta rada ili mjesta navodne povrede."
          ],
          "Budući da podaci Vaše aplikacije ostaju na Vašem uređaju, većinu tih prava možete ostvariti izravno u aplikaciji (pregled, uređivanje, ponovno postavljanje ili brisanje). Za sve druge zahtjeve obratite nam se na {{email}}. U vezi s podacima koje obrađuju pružatelji oglasa ili trgovine aplikacijama možete se obratiti i izravno tim pružateljima. Ne donosimo odluke koje se temelje isključivo na automatiziranoj obradi, uključujući izradu profila, a koje proizvode pravne učinke koji se na Vas odnose ili na sličan način znatno na Vas utječu."
        ]
      },
      "ccpa": {
        "h": "14. Obavijest za stanovnike Kalifornije i drugih saveznih država SAD-a (CCPA/CPRA)",
        "b": [
          "U proteklih 12 mjeseci naši oglašivački partneri možda su putem oglašivačkih SDK-ova integriranih u aplikaciju prikupili sljedeće kategorije osobnih informacija: identifikatore (kao što su ID za oglašavanje i IP adresa), informacije o aktivnostima na internetu ili drugim elektroničkim mrežama (kao što su interakcije s oglasima) te približnu geolokaciju izvedenu iz IP adrese. Podaci o profilu, treninzima i preciznoj lokaciji ostaju na Vašem uređaju i mi ih ne prikupljamo.",
          "Ne prodajemo osobne informacije za novac. Međutim, upotreba personaliziranog oglašavanja može se prema zakonima nekih saveznih država SAD-a smatrati „dijeljenjem” u svrhu bihevioralnog oglašavanja u različitim kontekstima ili „prodajom”. Od toga se možete isključiti tako da isključite personalizaciju oglasa ili izbrišete odnosno ponovno postavite svoj ID za oglašavanje u postavkama uređaja, kako je opisano u odjeljku 6., ili tako da nam se obratite na {{email}}.",
          "Svjesno ne prodajemo niti dijelimo osobne informacije potrošača mlađih od 16 godina. Ne upotrebljavamo niti otkrivamo osjetljive osobne informacije u svrhe koje bi dovele do prava na ograničenje. Imate pravo znati, pristupiti, ispraviti i izbrisati osobne informacije te pravo da ne budete diskriminirani zbog ostvarivanja svojih prava. Zahtjevi se mogu podnijeti na {{email}}; zahtjeve ćemo provjeriti na način primjeren predmetnim informacijama."
        ]
      },
      "children": {
        "h": "15. Djeca",
        "b": [
          "Aplikacija {{app}} namijenjena je korisnicima u dobi od 13 i više godina. U EGP-u i drugim jurisdikcijama koje propisuju višu dob za digitalnu privolu morate imati najmanje 16 godina (ili najnižu dob propisanu u Vašoj zemlji) ili imati dopuštenje roditelja ili zakonskog skrbnika. Aplikacija nije namijenjena djeci i svjesno ne prikupljamo osobne podatke djece. Ako smatrate da je dijete dostavilo osobne podatke, obratite nam se na {{email}}."
        ]
      },
      "security": {
        "h": "16. Sigurnost",
        "b": [
          "Aplikacija za svoje mrežne zahtjeve upotrebljava šifrirane HTTPS veze i čuva podatke Vaše aplikacije u zaštićenoj pohrani aplikacije koju štiti Vaš operacijski sustav. Nijedan način pohrane ili prijenosa nije potpuno siguran; zaštitite svoj uređaj zaključavanjem zaslona i redovito ažurirajte njegov softver."
        ]
      },
      "changes": {
        "h": "17. Izmjene ovih pravila",
        "b": [
          "Ova pravila možemo ažurirati kada se promijene aplikacija ili zakonski zahtjevi. Važeća verzija uvijek je dostupna na ovoj stranici s datumom stupanja na snagu. Ako su izmjene bitne, obavijestit ćemo Vas u aplikaciji ili putem stranice aplikacije u trgovini, ako je to primjereno."
        ]
      },
      "contact": {
        "h": "18. Kontakt",
        "b": [
          "Za sva pitanja o ovim pravilima ili Vašim podacima obratite se osobi {{controller}} na {{email}}."
        ]
      },
      "language": {
        "h": "19. Mjerodavni jezik",
        "b": [
          "Ova su pravila dostupna na više jezika. U slučaju bilo kakvog odstupanja ili nedosljednosti između engleske verzije i prijevoda prednost ima engleska verzija, koja je pravno obvezujuća."
        ]
      }
    }
  },
  "terms": {
    "title": "Uvjeti korištenja",
    "lead": "Ovi Uvjeti korištenja („Uvjeti”) uređuju Vaše korištenje mobilne aplikacije {{app}} (koja se u trgovinama aplikacija distribuira pod nazivom „{{storeTitle}}”, u daljnjem tekstu: „{{app}}”). Preuzimanjem, instaliranjem ili korištenjem aplikacije {{app}} prihvaćate ove Uvjete. Ako se ne slažete s njima, nemojte upotrebljavati aplikaciju.",
    "sections": {
      "provider": {
        "h": "1. Pružatelj",
        "b": [
          "Aplikaciju {{app}} pruža {{controller}}, samostalni razvojni programer („mi”, „nas”). Kontakt: {{email}}."
        ]
      },
      "eligibility": {
        "h": "2. Uvjeti za korištenje",
        "b": [
          "Da biste upotrebljavali aplikaciju {{app}}, morate imati najmanje 13 godina. U EGP-u i drugim jurisdikcijama koje propisuju višu dob za digitalnu privolu morate imati najmanje 16 godina (ili najnižu dob propisanu u Vašoj zemlji) ili upotrebljavati aplikaciju uz dopuštenje roditelja ili zakonskog skrbnika."
        ]
      },
      "license": {
        "h": "3. Licencija",
        "b": [
          "Podložno ovim Uvjetima, dodjeljujemo Vam osobnu, ograničenu, neisključivu, neprenosivu i opozivu licenciju za instaliranje i upotrebu aplikacije {{app}} na uređajima koje posjedujete ili kojima upravljate, za Vašu privatnu, nekomercijalnu upotrebu, u skladu s pravilima korištenja trgovine aplikacijama iz koje ste je preuzeli."
        ]
      },
      "health": {
        "h": "4. Izjava o odricanju odgovornosti u pogledu zdravlja i sigurnosti",
        "b": [
          "{{app}} pruža opći fitness sadržaj, kao što su vježbe, treninzi, planovi treninga i praćenje tjelesne mase, isključivo u informativne svrhe. To nije liječnički savjet i ne zamjenjuje savjetovanje s liječnikom ili drugim kvalificiranim stručnjakom. Aplikacija nije namijenjena dijagnosticiranju, liječenju, izlječenju ili sprječavanju bilo koje bolesti ili zdravstvenog stanja, a njezino korištenje ne stvara odnos liječnik – pacijent ni trener – klijent.",
          [
            "Prije početka bilo kakvog programa vježbanja posavjetujte se s liječnikom, osobito ako ste trudni, imate zdravstveno stanje, ozljedu ili invaliditet ili dugo niste vježbali.",
            "Odmah prestanite vježbati i potražite liječničku pomoć ako osjetite bol, vrtoglavicu, nedostatak zraka ili bilo kakvu drugu nelagodu.",
            "Odaberite vježbe, intenzitet i opterećenja primjerene svojim sposobnostima te upotrebljavajte odgovarajuću opremu i sigurno okruženje.",
            "Vrijednosti prikazane u aplikaciji (kao što su procjene kalorija, indeks tjelesne mase ili statistika napretka) približne su."
          ],
          "Vježbate na vlastitu odgovornost. Ne dovodeći u pitanje odjeljak 13. i u mjeri u kojoj to dopušta zakon, nismo odgovorni za ozljede ili zdravstvene probleme nastale korištenjem sadržaja."
        ]
      },
      "data": {
        "h": "5. Vaši podaci i sigurnosne kopije",
        "b": [
          "Vaš profil, treninzi i povijest pohranjuju se isključivo na Vašem uređaju (vidjeti Pravila privatnosti). Ne čuvamo njihovu kopiju i ne možemo vratiti podatke izgubljene brisanjem, gubitkom uređaja, ponovnom instalacijom aplikacije ili sličnim događajima. Vi ste odgovorni za sigurnosne kopije svojeg uređaja."
        ]
      },
      "facilities": {
        "h": "6. Sportski objekti u blizini i karte",
        "b": [
          "Informacije o objektima temelje se na podacima OpenStreetMapa (© suradnici OpenStreetMapa, dostupno pod licencijom Open Database License) i mogu biti nepotpune, zastarjele ili netočne. Prikazanim objektima upravljaju treće strane; ne preporučujemo ih i nismo odgovorni za njihovu dostupnost, radno vrijeme, cijene, sigurnost ili usluge. Provjerite informacije na licu mjesta i poštujte prometna pravila kada upotrebljavate upute za put. Podatke karte i upute za put u aplikacijama s kartama trećih strana pružaju te aplikacije."
        ]
      },
      "thirdParty": {
        "h": "7. Sadržaj i usluge trećih strana",
        "b": [
          "Aplikacija ugrađuje sadržaj i usluge trećih strana ili upućuje na njih, kao što su YouTube videozapisi, aplikacije s kartama, aplikacije za kalendar i e-poštu, oglašivačke mreže i trgovine aplikacijama. Njihova upotreba podliježe uvjetima i pravilima privatnosti odgovarajuće treće strane, a mi nismo odgovorni za njihov sadržaj ili dostupnost."
        ]
      },
      "ads": {
        "h": "8. Oglašavanje",
        "b": [
          "Besplatna verzija aplikacije {{app}} financira se oglašavanjem, kako je opisano u Pravilima privatnosti. Neke se funkcije mogu privremeno otključati gledanjem oglasa s nagradom; nagrada se dodjeljuje tek kada je oglas pogledan na način koji zahtijeva pružatelj oglasa. Dostupnost oglasa ovisi o pružatelju oglasa i nije zajamčena."
        ]
      },
      "subscriptions": {
        "h": "9. Pretplate (ako se nude)",
        "b": [
          "Pretplate se trenutačno ne nude. Ako neka buduća verzija ponudi neobveznu plaćenu pretplatu, uz uvjete trgovine aplikacijama primjenjuje se i sljedeće:",
          [
            "Kupnje se obavljaju i naplaćuju putem Vašeg računa na Apple App Storeu ili Google Playu. Cijene, razdoblje pretplate i njezine značajke prikazuju se prije kupnje.",
            "Pretplate se automatski obnavljaju na kraju svakog razdoblja, osim ako se otkažu najmanje 24 sata prije isteka tekućeg razdoblja (ili u roku koji zahtijeva trgovina). Pretplatama možete upravljati i otkazati ih u postavkama svojeg računa u trgovini.",
            "Povrate novca rješava odgovarajuća trgovina u skladu sa svojim pravilima; ne možemo izravno izvršiti povrat novca za kupnje u trgovini.",
            "Zakonska prava, uključujući pravo potrošača na jednostrani raskid ugovora ako je primjenjivo, ostaju nepromijenjena."
          ]
        ]
      },
      "conduct": {
        "h": "10. Prihvatljiva upotreba",
        "b": [
          "Suglasni ste da nećete:",
          [
            "kopirati, mijenjati, distribuirati, prodavati ili iznajmljivati aplikaciju ili njezin sadržaj, osim ako je to dopušteno zakonom;",
            "dekompilirati aplikaciju, primjenjivati obrnuti inženjering ili pokušavati izdvojiti njezin izvorni kod, osim ako je to dopušteno prisilnim propisima;",
            "pristupati poslužiteljima sadržaja ili podatkovnim datotekama aplikacije, skupno ih preuzimati ili ih zlouporabiti na bilo koji način osim uobičajenim korištenjem aplikacije;",
            "ometati ili zaobilaziti sigurnosne, oglašivačke ili licencijske funkcije aplikacije;",
            "upotrebljavati aplikaciju u bilo koju nezakonitu svrhu."
          ]
        ]
      },
      "ip": {
        "h": "11. Intelektualno vlasništvo",
        "b": [
          "Aplikacija, njezin dizajn, tekstovi, grafika, ilustracije, programi treninga i drugi sadržaj u vlasništvu su razvojnog programera ili njegovih davatelja licencija i zaštićeni su propisima o intelektualnom vlasništvu. Sadržaj trećih strana (kao što su podaci OpenStreetMapa i YouTube videozapisi) ostaje vlasništvo odgovarajućih vlasnika. Ništa u ovim Uvjetima ne prenosi na Vas bilo kakva vlasnička prava."
        ]
      },
      "warranty": {
        "h": "12. Dostupnost i odricanje od jamstava",
        "b": [
          "Aplikacija se pruža „kakva jest” i „kako je dostupna”. U mjeri u kojoj to dopušta zakon, ne dajemo nikakva jamstva da će aplikacija ili njezin sadržaj biti neprekinuti, bez pogrešaka, točni ili prikladni za određenu svrhu. Funkcije se mogu u bilo kojem trenutku izmijeniti, privremeno obustaviti ili ukinuti."
        ]
      },
      "liability": {
        "h": "13. Ograničenje odgovornosti",
        "b": [
          "U mjeri u kojoj to dopušta zakon, nismo odgovorni za neizravnu, slučajnu, posebnu ili posljedičnu štetu niti za gubitak podataka, dobiti ili ugleda koji proizlaze iz korištenja aplikacije ili nemogućnosti njezina korištenja. Ništa u ovim Uvjetima ne ograničava odgovornost za namjeru, grubu nepažnju, povredu života, tijela ili zdravlja ni bilo koju odgovornost koja se ne može ograničiti ili isključiti prema primjenjivom pravu, a ništa ne utječe na Vaša prisilna prava kao potrošača."
        ]
      },
      "apple": {
        "h": "14. Dodatni uvjeti za Apple App Store",
        "b": [
          "Ako ste aplikaciju {{app}} preuzeli iz trgovine Apple App Store: ovi Uvjeti sklopljeni su isključivo između Vas i razvojnog programera, a ne s društvom Apple Inc. („Apple”). Apple nije odgovoran za aplikaciju ni njezin sadržaj, nema obvezu pružanja održavanja ili podrške te, u najvećoj mjeri dopuštenoj zakonom, nema nikakvu drugu obvezu iz jamstva; ako aplikacija nije u skladu s bilo kojim primjenjivim jamstvom, o tome možete obavijestiti Apple, a Apple će Vam vratiti kupovnu cijenu, ako je postoji. Apple nije odgovoran za rješavanje bilo kakvih zahtjeva povezanih s aplikacijom, uključujući zahtjeve na temelju odgovornosti za proizvod, zahtjeve da aplikacija nije u skladu sa zakonskim ili regulatornim zahtjevima, zahtjeve na temelju zaštite potrošača ili zahtjeve zbog povrede intelektualnog vlasništva. Potvrđujete da se ne nalazite u zemlji na koju je vlada SAD-a uvela embargo ili koja je označena kao zemlja koja „podupire terorizam” te da niste navedeni ni na jednom popisu zabranjenih ili ograničenih strana vlade SAD-a. Apple i njegova društva kćeri treće su strane korisnice ovih Uvjeta i mogu ih prema Vama provesti. Na korištenje aplikacije primjenjuje se i Appleov Licensed Application End User License Agreement, ako ovim Uvjetima nije drukčije određeno."
        ]
      },
      "termination": {
        "h": "15. Prestanak",
        "b": [
          "Korištenje aplikacije možete prestati u bilo kojem trenutku tako da je izbrišete. Možemo privremeno obustaviti ili ukinuti Vašu licenciju ako bitno povrijedite ove Uvjete. Odredbe koje bi po svojoj naravi trebale ostati na snazi nakon prestanka ostaju na snazi."
        ]
      },
      "changes": {
        "h": "16. Izmjene ovih Uvjeta",
        "b": [
          "Ove Uvjete možemo ažurirati kada se promijene aplikacija ili zakonski zahtjevi. Važeća verzija objavljuje se na ovoj stranici s datumom stupanja na snagu. Nastavak korištenja aplikacije nakon datuma stupanja izmjene na snagu smatra se prihvaćanjem ažuriranih Uvjeta; ako se ne slažete, prestanite upotrebljavati aplikaciju."
        ]
      },
      "law": {
        "h": "17. Mjerodavno pravo i sporovi",
        "b": [
          "Na ove Uvjete primjenjuje se pravo Republike Türkiye (Türkiye Cumhuriyeti), uz isključenje njezinih kolizijskih pravila i Konvencije Ujedinjenih naroda o ugovorima o međunarodnoj prodaji robe. Ako ste potrošač, uživate i zaštitu prisilnih odredaba prava zemlje Vašeg boravišta te možete pokrenuti postupak pred sudovima nadležnima prema primjenjivom potrošačkom pravu. Ako se bilo koja odredba ovih Uvjeta proglasi nevaljanom, ostale odredbe ostaju na snazi."
        ]
      },
      "contact": {
        "h": "18. Kontakt",
        "b": [
          "Za pitanja o ovim Uvjetima obratite se osobi {{controller}} na {{email}}."
        ]
      },
      "language": {
        "h": "19. Mjerodavni jezik",
        "b": [
          "Ovi su Uvjeti dostupni na više jezika. U slučaju bilo kakvog odstupanja ili nedosljednosti između engleske verzije i prijevoda prednost ima engleska verzija, koja je pravno obvezujuća."
        ]
      }
    }
  }
};
