/*
 * FIWO juridische teksten - Nederlands (vertaling; de Engelse versie is juridisch bindend).
 * Structuur en tokens identiek aan locales/en.js.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.nl = {
  "ui": {
    "langName": "Nederlands",
    "storeTitle": "FIWO: Workout & Sportplekken",
    "hubTitle": "Juridische informatie",
    "hubLead": "Privacybeleid en Gebruiksvoorwaarden voor de mobiele app {{app}}.",
    "privacyLink": "Privacybeleid",
    "privacyDesc": "Welke gegevens {{app}} verwerkt, waar deze blijven en wat uw rechten zijn.",
    "termsLink": "Gebruiksvoorwaarden",
    "termsDesc": "De regels voor het gebruik van {{app}}, inclusief bepalingen over gezondheid en abonnementen.",
    "effectiveLabel": "Ingangsdatum",
    "effectiveDate": "december 2026",
    "controllerLabel": "Ontwikkelaar en verwerkingsverantwoordelijke",
    "contactLabel": "Contact",
    "contents": "Inhoud",
    "backToHub": "Juridisch overzicht",
    "languageLabel": "Taal",
    "governingNote": "Vertalingen worden uitsluitend voor uw gemak verstrekt. Bij eventuele verschillen is de Engelse versie juridisch bindend.",
    "noScript": "Schakel JavaScript in om dit document te bekijken."
  },
  "privacy": {
    "title": "Privacybeleid",
    "lead": "Dit Privacybeleid legt uit hoe de mobiele applicatie {{app}} (in de appwinkels verspreid als „{{storeTitle}}”, hierna „{{app}}” of „de app”) met informatie omgaat. {{app}} is ontworpen volgens het local-first-principe: uw profiel, trainingen en geschiedenis worden op uw apparaat opgeslagen, u hebt geen account nodig en de ontwikkelaar beheert geen server waarop uw persoonsgegevens worden opgeslagen.",
    "sections": {
      "controller": {
        "h": "1. Wie is verantwoordelijk",
        "b": [
          "De ontwikkelaar en verwerkingsverantwoordelijke voor {{app}} is {{controller}}, een individuele ontwikkelaar. U kunt over privacykwesties contact opnemen met de ontwikkelaar via {{email}}.",
          "Waar dit beleid verwijst naar „wij”, „ons” of „de ontwikkelaar”, wordt {{controller}} bedoeld."
        ]
      },
      "scope": {
        "h": "2. Toepassingsgebied",
        "b": [
          "Dit beleid is van toepassing op de {{app}}-apps voor iOS en Android en op de gegevensverwerking die zij in gang zetten. Het is niet van toepassing op apps, websites of diensten van derden die {{app}} opent of waarnaar {{app}} verwijst (bijvoorbeeld kaartapps, YouTube, uw e-mailapp of appstores); hierop is hun eigen privacybeleid van toepassing."
        ]
      },
      "noAccount": {
        "h": "3. Geen account, geen server van de ontwikkelaar voor persoonsgegevens",
        "b": [
          "{{app}} kent geen gebruikersaccounts, geen inlogprocedure en geen registratie. De ontwikkelaar beheert geen backend die uw profiel, trainingen, lichaamsmetingen of exacte locatie ontvangt, opslaat of analyseert. Netwerkverzoeken van de app (beschreven in artikel 5) dienen uitsluitend om inhoud te downloaden of worden verzonden naar de hieronder beschreven diensten van derden."
        ]
      },
      "localData": {
        "h": "4. Gegevens die uitsluitend op uw apparaat worden opgeslagen",
        "b": [
          "De volgende informatie wordt lokaal op uw apparaat opgeslagen in de afgeschermde opslag van de app (een lokale Hive-database en de app-voorkeuren van het besturingssysteem). Deze informatie wordt niet naar de ontwikkelaar geüpload:",
          [
            "Profielinformatie die u zelf invoert, zoals een naam of bijnaam, leeftijdscategorie, geslacht, lengte, huidig lichaamsgewicht en streefgewicht, fitnessdoelen, wekelijks trainingsdoel en favoriete sporten.",
            "Uw trainingen, geplande trainingen, maandplannen, trainingsgeschiedenis, persoonlijke records, gewichtslogboek en de daarvan afgeleide statistieken.",
            "App-instellingen zoals taal, thema, eenheden en voorkeuren voor herinneringen en meldingen.",
            "Gedownloade inhoud en caches: de bibliotheek met oefeningen en trainingen, gegevensbestanden van sportfaciliteiten, afbeeldingen en kaartgerelateerde caches.",
            "Eenvoudige gebruikstellers die door de advertentiefuncties worden gebruikt (bijvoorbeeld het eindtijdstip van een 24-uurs ontgrendeling van de statistieken en het aantal voltooide trainingen), opgeslagen in de app-voorkeuren."
          ],
          "Lichaamsgewicht, lengte en vergelijkbare informatie kunnen als gezondheidsgerelateerde gegevens worden beschouwd. Omdat deze informatie op uw apparaat blijft, heeft de ontwikkelaar er geen toegang toe. Het invoeren van profielinformatie is vrijwillig en is geen wettelijke of contractuele verplichting; als u deze niet verstrekt, kunnen sommige gepersonaliseerde functies, zoals het volgen van doelen, beperkt zijn.",
          "U kunt lokale gegevens op elk moment verwijderen met de opties voor resetten en geschiedenis wissen in het scherm Profiel van de app, of door de app te verwijderen. Afhankelijk van de instellingen van uw besturingssysteem kunnen app-gegevens ook worden opgenomen in back-ups van uw apparaat of in de cloud (bijvoorbeeld iCloud- of Google-back-ups), die door u en uw platformaanbieder worden beheerd."
        ]
      },
      "network": {
        "h": "5. Netwerkverzoeken en diensten van derden",
        "b": [
          "Zoals bij elk internetverzoek maken de hieronder genoemde verzoeken noodzakelijkerwijs het IP-adres van uw apparaat en standaard technische informatie (zoals het tijdstip van het verzoek en basisinformatie over de client) bekend aan de server die ze ontvangt. De app verstuurt het volgende:",
          [
            "Inhoudsupdates: de app downloadt updates van de trainings- en oefeningenbibliotheek van onze servers voor contentlevering. Deze versiecontroleverzoeken bevatten uitsluitend versienummers van de inhoud en geen persoonsgegevens.",
            "Sportfaciliteiten in de buurt: gegevens over faciliteiten, afgeleid van OpenStreetMap en verspreid over 54 landen, worden als gecomprimeerde kaartgegevenspakketten geleverd via een content delivery network (CDN). Uw apparaat bepaalt lokaal welk regionaal pakket nodig is, zonder uw exacte gps-coördinaten te verzenden; de naam van het opgevraagde regionale pakket kan echter het globale gebied aangeven waarin u zoekt.",
            "Kaartweergave: kaartafbeeldingen worden geladen van de tegelservers van OpenStreetMap (tile.openstreetmap.org) voor het op het scherm weergegeven gebied, waardoor het weergegeven kaartgebied bekend wordt aan de tegelserver.",
            "Adressen van faciliteiten: om het adres van een geselecteerde faciliteit te tonen, verstuurt de app de coördinaten van die faciliteit (niet uw eigen positie) en de taal van uw app naar de geocodeerdienst Nominatim van de OpenStreetMap Foundation.",
            "Media bij oefeningen: oefenvideo's worden afgespeeld via de ingesloten YouTube-speler en voorbeeldafbeeldingen worden geladen van YouTube en andere afbeeldingshosts. Wanneer u een video afspeelt, kan Google/YouTube informatie verwerken overeenkomstig zijn eigen privacybeleid.",
            "Advertenties en, indien ingeschakeld in een toekomstige versie, abonnementen: zie de artikelen 6 en 7."
          ],
          "De volgende handelingen vinden uitsluitend plaats wanneer u ze zelf start, en dragen de handeling over aan een andere app: bij het openen van een routebeschrijving wordt de bestemming doorgegeven aan Apple Maps of Google Maps; bij het toevoegen van een geplande training aan uw agenda wordt op iOS de agenda-editor van het systeem geopend en op Android Google Agenda; bij het versturen van feedback of een foutmelding wordt uw eigen e-mailapp geopend met een vooraf ingevuld bericht (zie artikel 9)."
        ]
      },
      "ads": {
        "h": "6. Advertenties en toestemming",
        "b": [
          "De gratis versie van {{app}} toont advertenties. Advertenties verschijnen als optionele advertenties met beloning (bijvoorbeeld om het statistiekenscherm 24 uur te ontgrendelen) en als incidentele advertenties op volledig scherm (bijvoorbeeld bij het openen van een routebeschrijving of na een aantal voltooide trainingen). Advertenties worden aangeboden door Google AdMob (Google Ireland Limited / Google LLC).",
          "Google handelt onder eigen verantwoordelijkheid en kan apparaat- en gebruiksgegevens verzamelen en verwerken, zoals IP-adres, advertentie-ID (op Android de Google-advertentie-ID), apparaat- en besturingssysteeminformatie, gegevens over interactie met de app en met advertenties, een bij benadering bepaalde locatie op basis van het IP-adres en diagnostische gegevens, om advertenties te leveren, te meten en, waar toegestaan, te personaliseren en om fraude te voorkomen.",
          "Toestemming in de EER, het Verenigd Koninkrijk en Zwitserland: voordat er een advertentie wordt opgevraagd, gebruikt de app het User Messaging Platform (UMP) van Google, een oplossing voor toestemmingsbeheer die is gecertificeerd onder het IAB Transparency and Consent Framework, om te bepalen of toestemming vereist is. Is dat het geval, dan wordt een toestemmingsmelding weergegeven en worden advertenties uitsluitend overeenkomstig uw keuzes opgevraagd; als u geen toestemming geeft voor gepersonaliseerde advertenties, kan Google niet-gepersonaliseerde of beperkte advertenties tonen. Buiten deze regio's wordt geen toestemmingsmelding weergegeven, tenzij de wet dit vereist.",
          "{{app}} toont niet de App Tracking Transparency-melding van Apple en vraagt geen toegang tot de iOS-advertentie-ID (IDFA).",
          "Hoe u uw keuzes kunt wijzigen: u kunt uw advertentie-ID resetten of u afmelden voor gepersonaliseerde advertenties in de instellingen van uw apparaat (Android: Instellingen > Google > Advertenties of Privacy > Advertenties; iOS: Instellingen > Privacy en beveiliging > Apple-advertenties). Om een toestemmingsbeslissing te wijzigen die u in de UMP-toestemmingsmelding hebt genomen, kunt u de gegevens van de app wissen of de app opnieuw installeren, waarna de toestemmingsmelding waar vereist opnieuw wordt weergegeven, of contact met ons opnemen via {{email}}. Dit is een tijdelijke regeling totdat in de app een instelling voor privacyopties beschikbaar is waarmee u uw toestemming rechtstreeks in de app kunt bekijken en wijzigen.",
          "Meer informatie: het beleid van Google over hoe het gegevens van partner-apps gebruikt (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. In-app-aankopen en abonnementen",
        "b": [
          "Op het moment van dit beleid verkoopt {{app}} geen abonnementen of andere in-app-aankopen; deze functionaliteit is in de app uitgeschakeld. Een toekomstige versie kan een optioneel, advertentievrij abonnement aanbieden. In dat geval geldt het volgende:",
          [
            "Betalingen worden uitsluitend verwerkt door Apple (App Store) of Google (Google Play). De ontwikkelaar ontvangt of bewaart nooit uw betaalkaartgegevens.",
            "De abonnementsstatus wordt beheerd via RevenueCat, Inc. RevenueCat ontvangt een voor de app gegenereerde anonieme gebruikers-ID, aankoop- en transactiegegevens van de winkel en basisgegevens over het apparaat en de app, om rechten te verifiëren en aankopen te herstellen.",
            "Uw abonnementsstatus wordt bij deze diensten gecontroleerd en wordt door de app niet permanent op uw apparaat opgeslagen.",
            "Opzeggingen, terugbetalingen en factureringsvragen worden door de betreffende store afgehandeld overeenkomstig diens voorwaarden."
          ]
        ]
      },
      "permissions": {
        "h": "8. Apparaatmachtigingen",
        "b": [
          "De app vraagt uitsluitend de volgende machtigingen aan, en alleen voor de beschreven doeleinden. U kunt elke optionele machtiging weigeren of intrekken in de instellingen van uw apparaat; de bijbehorende functie is dan niet beschikbaar.",
          [
            "Locatie (Android: globale en nauwkeurige locatie; iOS: locatie tijdens gebruik van de app): wordt op uw apparaat gebruikt om sportfaciliteiten in de buurt te vinden en uw positie op de kaart te tonen. De locatie wordt niet op de achtergrond verzameld en niet naar de ontwikkelaar verzonden.",
            "Meldingen: worden gebruikt om trainingsherinneringen en planmeldingen te tonen die lokaal op uw apparaat worden ingepland. Er wordt geen server voor pushmeldingen gebruikt.",
            "Planning van herinneringen: zorgt ervoor dat lokaal ingeplande herinneringen op tijd afgaan, na het herstarten van het apparaat worden hersteld en bij ontvangst kunnen trillen.",
            "Agenda (iOS: toegang tot de agenda): wordt uitsluitend gebruikt wanneer u ervoor kiest een geplande training via de agenda-editor van het systeem aan uw agenda toe te voegen.",
            "Contacten (iOS): de editor voor agenda-afspraken van iOS kan contacten en locaties voorstellen terwijl u een afspraak bewerkt. {{app}} zelf leest, bewaart of verzendt uw contacten niet.",
            "Internettoegang: vereist voor de netwerkfuncties die in artikel 5 worden beschreven.",
            "Advertentie-ID (Android): stelt Google, zoals beschreven in artikel 6, in staat de Google-advertentie-ID te gebruiken, met inachtneming van uw apparaatinstellingen en uw toestemmingskeuzes."
          ]
        ]
      },
      "support": {
        "h": "9. E-mails voor ondersteuning en feedback",
        "b": [
          "Als u ervoor kiest feedback, een foutmelding of een correctie van een faciliteit te versturen, opent de app uw eigen e-mailapp met een vooraf ingevuld bericht. Voordat u het verstuurt, kunt u alles wat het bevat inzien en bewerken: uw bericht en technische gegevens zoals platform, versie van het besturingssysteem, app-versie en buildnummer, app-taal, lokale tijd en schermgrootte, en bij meldingen over faciliteiten de naam en coördinaten van de faciliteit. Er wordt niets verzonden tenzij u de e-mail zelf verstuurt.",
          "Wij gebruiken deze e-mails uitsluitend om u te antwoorden en de app te verbeteren, en bewaren ze niet langer dan voor dat doel noodzakelijk is. Uw e-mailprovider verwerkt het bericht onder zijn eigen voorwaarden."
        ]
      },
      "legalBases": {
        "h": "10. Rechtsgronden (EER / VK)",
        "b": [
          "Waar de AVG of de UK GDPR van toepassing is, is de hierboven beschreven verwerking gebaseerd op:",
          [
            "Uitvoering van een overeenkomst (artikel 6, lid 1, onder b, AVG): het leveren van de functies van de app die u gebruikt, zoals het downloaden van inhoud en faciliteitsgegevens;",
            "Gerechtvaardigde belangen (artikel 6, lid 1, onder f, AVG): het exploiteren, beveiligen en verbeteren van de app en het aanbieden van een gratis, door advertenties ondersteunde versie, voor zover uw belangen niet zwaarder wegen dan deze belangen;",
            "Toestemming (artikel 6, lid 1, onder a, AVG en de toepasselijke e-privacyregels): gepersonaliseerde advertenties en het opslaan van of toegang krijgen tot informatie op uw apparaat voor advertentiedoeleinden, zoals verkregen via de UMP-toestemmingsmelding, en optionele apparaatmachtigingen zoals locatie. U kunt uw toestemming op elk moment intrekken, zonder dat dit afbreuk doet aan de rechtmatigheid van de verwerking vóór de intrekking;",
            "Wettelijke verplichtingen (artikel 6, lid 1, onder c, AVG), indien van toepassing."
          ]
        ]
      },
      "transfers": {
        "h": "11. Internationale doorgiften",
        "b": [
          "De in dit beleid genoemde externe aanbieders (zoals Google, Cloudflare, de OpenStreetMap Foundation en RevenueCat) kunnen gegevens verwerken in andere landen dan uw eigen land, ook buiten de EER, het Verenigd Koninkrijk en Zwitserland. Waar vereist, berusten deze doorgiften op passende waarborgen, zoals adequaatheidsbesluiten of de modelcontractbepalingen van de Europese Commissie, zoals beschreven in de eigen documentatie van de aanbieders."
        ]
      },
      "retention": {
        "h": "12. Bewaartermijn",
        "b": [
          "Op uw apparaat opgeslagen gegevens blijven daar totdat u ze in de app verwijdert of de app verwijdert. De ontwikkelaar bewaart hiervan geen kopieën. E-mails aan de ondersteuning worden niet langer bewaard dan nodig is om uw verzoek af te handelen. Gegevens die door externe aanbieders worden verwerkt, worden bewaard overeenkomstig hun eigen beleid."
        ]
      },
      "gdprRights": {
        "h": "13. Uw rechten in de EER, het VK en Zwitserland",
        "b": [
          "Onder de voorwaarden van het toepasselijke recht hebt u het recht om:",
          [
            "inzage te krijgen in de persoonsgegevens die wij over u bewaren;",
            "onjuiste gegevens te laten rectificeren;",
            "uw gegevens te laten wissen;",
            "de verwerking te laten beperken;",
            "uw gegevens over te dragen (recht op gegevensoverdraagbaarheid);",
            "bezwaar te maken tegen verwerking op basis van gerechtvaardigde belangen, met inbegrip van profilering;",
            "uw toestemming op elk moment in te trekken;",
            "een klacht in te dienen bij een toezichthoudende autoriteit voor gegevensbescherming, met name in het land van uw gewone verblijfplaats, uw werkplek of de plaats van de vermeende inbreuk."
          ],
          "Omdat uw app-gegevens op uw apparaat blijven, kunt u de meeste van deze rechten rechtstreeks in de app uitoefenen (bekijken, bewerken, resetten of verwijderen). Voor elk ander verzoek kunt u contact met ons opnemen via {{email}}. Voor gegevens die door advertentie- of storeaanbieders worden verwerkt, kunt u ook rechtstreeks contact opnemen met die aanbieders. Wij nemen geen besluiten die uitsluitend op geautomatiseerde verwerking, waaronder profilering, zijn gebaseerd en waaraan voor u rechtsgevolgen zijn verbonden of die u anderszins in aanmerkelijke mate treffen."
        ]
      },
      "ccpa": {
        "h": "14. Kennisgeving voor inwoners van Californië en andere Amerikaanse staten (CCPA/CPRA)",
        "b": [
          "In de afgelopen 12 maanden kunnen via de in de app geïntegreerde advertentie-SDK's de volgende categorieën persoonsgegevens door onze advertentiepartners zijn verzameld: identificatoren (zoals advertentie-ID en IP-adres), informatie over internet- of andere elektronische netwerkactiviteit (zoals interacties met advertenties) en een uit het IP-adres afgeleide globale geolocatie. Profiel-, trainings- en nauwkeurige locatiegegevens blijven op uw apparaat en worden niet door ons verzameld.",
          "Wij verkopen geen persoonsgegevens tegen betaling. Het gebruik van gepersonaliseerde advertenties kan op grond van de wetgeving van sommige Amerikaanse staten echter worden beschouwd als „delen” voor contextoverschrijdende gedragsgerichte advertenties of als „verkoop”. U kunt zich hiervoor afmelden door gepersonaliseerde advertenties uit te schakelen of uw advertentie-ID te verwijderen of te resetten in de instellingen van uw apparaat, zoals beschreven in artikel 6, of door contact met ons op te nemen via {{email}}.",
          "Wij verkopen of delen niet bewust persoonsgegevens van consumenten jonger dan 16 jaar. Wij gebruiken of verstrekken geen gevoelige persoonsgegevens voor doeleinden die aanleiding zouden geven tot een recht op beperking. U hebt het recht om te weten welke persoonsgegevens worden verwerkt, om inzage te krijgen in persoonsgegevens en om deze te corrigeren en te verwijderen, alsmede het recht om niet gediscrimineerd te worden omdat u uw rechten uitoefent. Verzoeken kunnen worden ingediend via {{email}}; wij verifiëren verzoeken op een wijze die past bij de betrokken informatie."
        ]
      },
      "children": {
        "h": "15. Kinderen",
        "b": [
          "{{app}} is bedoeld voor gebruikers van 13 jaar en ouder. In de EER en andere rechtsgebieden die een hogere leeftijd voor digitale toestemming hanteren, moet u ten minste 16 jaar oud zijn (of de minimumleeftijd in uw land hebben bereikt) of toestemming hebben van een ouder of wettelijk vertegenwoordiger. De app is niet op kinderen gericht en wij verzamelen niet bewust persoonsgegevens van kinderen. Als u vermoedt dat een kind persoonsgegevens heeft verstrekt, neem dan contact met ons op via {{email}}."
        ]
      },
      "security": {
        "h": "16. Beveiliging",
        "b": [
          "De app gebruikt versleutelde HTTPS-verbindingen voor zijn netwerkverzoeken en bewaart uw app-gegevens in de afgeschermde opslag van de app, beschermd door uw besturingssysteem. Geen enkele methode van opslag of verzending is volledig veilig; beveilig uw apparaat daarom met een schermvergrendeling en houd de software ervan up-to-date."
        ]
      },
      "changes": {
        "h": "17. Wijzigingen in dit beleid",
        "b": [
          "Wij kunnen dit beleid bijwerken wanneer de app of de wettelijke vereisten veranderen. De actuele versie is altijd met de ingangsdatum op deze pagina beschikbaar. Bij wezenlijke wijzigingen informeren wij u waar passend in de app of via de vermelding in de store."
        ]
      },
      "contact": {
        "h": "18. Contact",
        "b": [
          "Voor vragen over dit beleid of uw gegevens kunt u contact opnemen met {{controller}} via {{email}}."
        ]
      },
      "language": {
        "h": "19. Taal van het beleid",
        "b": [
          "Dit beleid is in meerdere talen beschikbaar. Bij eventuele verschillen of tegenstrijdigheden tussen de Engelse versie en een vertaling heeft de Engelse versie voorrang en is deze juridisch bindend."
        ]
      }
    }
  },
  "terms": {
    "title": "Gebruiksvoorwaarden",
    "lead": "Deze Gebruiksvoorwaarden („Voorwaarden”) zijn van toepassing op uw gebruik van de mobiele applicatie {{app}} (in de appwinkels verspreid als „{{storeTitle}}”, hierna „{{app}}”). Door {{app}} te downloaden, te installeren of te gebruiken, gaat u akkoord met deze Voorwaarden. Als u niet akkoord gaat, gebruik de app dan niet.",
    "sections": {
      "provider": {
        "h": "1. Aanbieder",
        "b": [
          "{{app}} wordt aangeboden door {{controller}}, een individuele ontwikkelaar („wij”, „ons”). Contact: {{email}}."
        ]
      },
      "eligibility": {
        "h": "2. Wie de app mag gebruiken",
        "b": [
          "U moet ten minste 13 jaar oud zijn om {{app}} te gebruiken. In de EER en andere rechtsgebieden die een hogere leeftijd voor digitale toestemming hanteren, moet u ten minste 16 jaar oud zijn (of de minimumleeftijd in uw land hebben bereikt) of de app gebruiken met toestemming van een ouder of wettelijk vertegenwoordiger."
        ]
      },
      "license": {
        "h": "3. Licentie",
        "b": [
          "Met inachtneming van deze Voorwaarden verlenen wij u een persoonlijke, beperkte, niet-exclusieve, niet-overdraagbare en herroepbare licentie om {{app}} te installeren en te gebruiken op apparaten die u bezit of beheert, voor uw privé- en niet-commercieel gebruik, overeenkomstig de gebruiksregels van de appstore waarvan u de app hebt verkregen."
        ]
      },
      "health": {
        "h": "4. Disclaimer gezondheid en veiligheid",
        "b": [
          "{{app}} biedt algemene fitnessinhoud, zoals oefeningen, trainingen, trainingsschema's en het bijhouden van het lichaamsgewicht, uitsluitend ter informatie. Dit is geen medisch advies en vervangt geen consult bij een arts of andere gekwalificeerde professional. De app is niet bedoeld om ziekten of medische aandoeningen te diagnosticeren, te behandelen, te genezen of te voorkomen, en het gebruik ervan schept geen arts-patiëntrelatie of trainer-klantrelatie.",
          [
            "Raadpleeg een arts voordat u met een trainingsprogramma begint, vooral als u zwanger bent, een medische aandoening, blessure of beperking hebt, of lange tijd niet hebt getraind.",
            "Stop onmiddellijk met trainen en zoek medische hulp als u pijn, duizeligheid, kortademigheid of ander ongemak ervaart.",
            "Kies oefeningen, intensiteit en gewichten die bij uw mogelijkheden passen, en gebruik geschikte uitrusting en een veilige omgeving.",
            "In de app weergegeven waarden (zoals schattingen van calorieën, de body-mass-index of voortgangsstatistieken) zijn benaderingen."
          ],
          "U traint op eigen risico. Onverminderd artikel 13 en voor zover wettelijk toegestaan, zijn wij niet aansprakelijk voor letsel of gezondheidsproblemen die voortvloeien uit het gebruik van de inhoud."
        ]
      },
      "data": {
        "h": "5. Uw gegevens en back-ups",
        "b": [
          "Uw profiel, trainingen en geschiedenis worden uitsluitend op uw apparaat opgeslagen (zie het Privacybeleid). Wij bewaren geen kopie en kunnen gegevens die verloren gaan door verwijdering, verlies van het apparaat, herinstallatie van de app of vergelijkbare gebeurtenissen niet herstellen. U bent zelf verantwoordelijk voor de back-ups van uw apparaat."
        ]
      },
      "facilities": {
        "h": "6. Sportfaciliteiten in de buurt en kaarten",
        "b": [
          "Informatie over faciliteiten is gebaseerd op gegevens van OpenStreetMap (© OpenStreetMap-bijdragers, beschikbaar onder de Open Database License) en kan onvolledig, verouderd of onjuist zijn. De getoonde faciliteiten worden door derden geëxploiteerd; wij onderschrijven ze niet en zijn niet verantwoordelijk voor hun beschikbaarheid, openingstijden, prijzen, veiligheid of diensten. Controleer de informatie ter plaatse en volg de verkeersregels wanneer u routebeschrijvingen gebruikt. Kaartgegevens en routebeschrijvingen in kaartapps van derden worden door die apps verstrekt."
        ]
      },
      "thirdParty": {
        "h": "7. Inhoud en diensten van derden",
        "b": [
          "De app sluit inhoud en diensten van derden in of verwijst ernaar, zoals YouTube-video's, kaartapps, agenda- en e-mailapps, advertentienetwerken en appstores. Het gebruik daarvan is onderworpen aan de voorwaarden en het privacybeleid van de betreffende derde, en wij zijn niet verantwoordelijk voor de inhoud of beschikbaarheid ervan."
        ]
      },
      "ads": {
        "h": "8. Advertenties",
        "b": [
          "De gratis versie van {{app}} wordt ondersteund door advertenties, zoals beschreven in het Privacybeleid. Sommige functies kunnen tijdelijk worden ontgrendeld door een advertentie met beloning te bekijken; de beloning wordt pas toegekend wanneer de advertentie is bekeken zoals de advertentieaanbieder vereist. De beschikbaarheid van advertenties hangt af van de advertentieaanbieder en is niet gegarandeerd."
        ]
      },
      "subscriptions": {
        "h": "9. Abonnementen (indien aangeboden)",
        "b": [
          "Momenteel worden er geen abonnementen aangeboden. Als een toekomstige versie een optioneel betaald abonnement aanbiedt, geldt naast de voorwaarden van de appstore het volgende:",
          [
            "Aankopen worden gedaan en gefactureerd via uw Apple App Store- of Google Play-account. Prijzen, de abonnementsperiode en de functies worden vóór de aankoop getoond.",
            "Abonnementen worden aan het einde van elke periode automatisch verlengd, tenzij ze ten minste 24 uur vóór het einde van de lopende periode worden opgezegd (of binnen de door de store vereiste termijn). U kunt abonnementen beheren en opzeggen in de instellingen van uw store-account.",
            "Terugbetalingen worden door de betreffende store afgehandeld overeenkomstig diens beleid; wij kunnen voor aankopen in de store niet rechtstreeks terugbetalingen verrichten.",
            "Wettelijke rechten, waaronder waar van toepassing het herroepingsrecht van consumenten, worden hierdoor niet aangetast."
          ]
        ]
      },
      "conduct": {
        "h": "10. Aanvaardbaar gebruik",
        "b": [
          "U gaat ermee akkoord om niet:",
          [
            "de app of de inhoud ervan te kopiëren, te wijzigen, te verspreiden, te verkopen of te verhuren, behalve voor zover wettelijk toegestaan;",
            "de app te decompileren, aan reverse engineering te onderwerpen of te proberen de broncode ervan te achterhalen, behalve waar dit op grond van dwingend recht is toegestaan;",
            "de inhoudsservers of gegevensbestanden van de app te benaderen, massaal te downloaden of te misbruiken anders dan via normaal gebruik van de app;",
            "de beveiligings-, advertentie- of licentiefuncties van de app te verstoren of te omzeilen;",
            "de app voor onrechtmatige doeleinden te gebruiken."
          ]
        ]
      },
      "ip": {
        "h": "11. Intellectueel eigendom",
        "b": [
          "De app, het ontwerp, de teksten, afbeeldingen, illustraties, trainingsprogramma's en overige inhoud ervan zijn eigendom van de ontwikkelaar of diens licentiegevers en worden beschermd door wetgeving inzake intellectueel eigendom. Inhoud van derden (zoals gegevens van OpenStreetMap en YouTube-video's) blijft eigendom van de respectieve eigenaren. Niets in deze Voorwaarden draagt eigendomsrechten aan u over."
        ]
      },
      "warranty": {
        "h": "12. Beschikbaarheid en uitsluiting van garanties",
        "b": [
          "De app wordt geleverd „in de huidige staat” en „zoals beschikbaar”. Voor zover wettelijk toegestaan, geven wij geen garantie dat de app of de inhoud ervan ononderbroken, foutloos, nauwkeurig of geschikt voor een bepaald doel zal zijn. Functies kunnen op elk moment worden gewijzigd, opgeschort of beëindigd."
        ]
      },
      "liability": {
        "h": "13. Beperking van aansprakelijkheid",
        "b": [
          "Voor zover wettelijk toegestaan, zijn wij niet aansprakelijk voor indirecte, incidentele, bijzondere of gevolgschade, noch voor verlies van gegevens, winst of goodwill, voortvloeiend uit het gebruik van of de onmogelijkheid om de app te gebruiken. Niets in deze Voorwaarden beperkt de aansprakelijkheid voor opzet, grove nalatigheid, letsel aan leven, lichaam of gezondheid, of enige aansprakelijkheid die op grond van het toepasselijke recht niet kan worden beperkt of uitgesloten, en niets doet afbreuk aan uw dwingende rechten als consument."
        ]
      },
      "apple": {
        "h": "14. Aanvullende voorwaarden voor de Apple App Store",
        "b": [
          "Als u {{app}} via de Apple App Store hebt verkregen: deze Voorwaarden worden uitsluitend gesloten tussen u en de ontwikkelaar, en niet met Apple Inc. („Apple”). Apple is niet verantwoordelijk voor de app of de inhoud ervan, heeft geen verplichting om onderhoud of ondersteuning te bieden en heeft, voor zover maximaal wettelijk toegestaan, geen andere garantieverplichting; als de app niet voldoet aan een toepasselijke garantie, kunt u Apple hiervan op de hoogte stellen en zal Apple de eventuele aankoopprijs terugbetalen. Apple is niet verantwoordelijk voor de afhandeling van vorderingen met betrekking tot de app, waaronder vorderingen op grond van productaansprakelijkheid, vorderingen dat de app niet voldoet aan wettelijke of regelgevende vereisten, vorderingen op grond van consumentenbescherming of vorderingen wegens inbreuk op intellectuele-eigendomsrechten. U bevestigt dat u zich niet bevindt in een land waartegen de Amerikaanse overheid een embargo heeft ingesteld of dat door de Amerikaanse overheid is aangemerkt als een land dat „terrorisme ondersteunt”, en dat u niet voorkomt op een lijst van de Amerikaanse overheid van verboden of beperkte partijen. Apple en haar dochterondernemingen zijn derde-begunstigden van deze Voorwaarden en kunnen deze jegens u afdwingen. Het gebruik van de app is tevens onderworpen aan de Licensed Application End User License Agreement van Apple, voor zover deze Voorwaarden niet anders bepalen."
        ]
      },
      "termination": {
        "h": "15. Beëindiging",
        "b": [
          "U kunt het gebruik van de app op elk moment beëindigen door deze te verwijderen. Wij kunnen uw licentie opschorten of beëindigen als u deze Voorwaarden wezenlijk schendt. Bepalingen die naar hun aard na beëindiging van kracht dienen te blijven, blijven van kracht."
        ]
      },
      "changes": {
        "h": "16. Wijzigingen in deze Voorwaarden",
        "b": [
          "Wij kunnen deze Voorwaarden bijwerken wanneer de app of de wettelijke vereisten veranderen. De actuele versie wordt met de ingangsdatum op deze pagina gepubliceerd. Voortgezet gebruik van de app na de ingangsdatum van een wijziging geldt als aanvaarding van de bijgewerkte Voorwaarden; als u niet akkoord gaat, stop dan met het gebruik van de app."
        ]
      },
      "law": {
        "h": "17. Toepasselijk recht en geschillen",
        "b": [
          "Op deze Voorwaarden is het recht van de Republiek Türkiye (Türkiye Cumhuriyeti) van toepassing, met uitsluiting van de regels van internationaal privaatrecht en van het Weens Koopverdrag (het VN-Verdrag inzake internationale koopovereenkomsten betreffende roerende zaken). Als u consument bent, geniet u bovendien de bescherming van de dwingende bepalingen van het recht van uw land van verblijf en kunt u een procedure aanhangig maken bij de rechter die op grond van het toepasselijke consumentenrecht bevoegd is. Indien een bepaling van deze Voorwaarden ongeldig wordt verklaard, blijven de overige bepalingen van kracht."
        ]
      },
      "contact": {
        "h": "18. Contact",
        "b": [
          "Voor vragen over deze Voorwaarden kunt u contact opnemen met {{controller}} via {{email}}."
        ]
      },
      "language": {
        "h": "19. Taal van de Voorwaarden",
        "b": [
          "Deze Voorwaarden zijn in meerdere talen beschikbaar. Bij eventuele verschillen of tegenstrijdigheden tussen de Engelse versie en een vertaling heeft de Engelse versie voorrang en is deze juridisch bindend."
        ]
      }
    }
  }
};
