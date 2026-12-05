/*
 * FIWO legal texts - German (de). Translation of en.js for convenience;
 * the English version is legally binding. Keep keys and tokens verbatim.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.de = {
  "ui": {
    "langName": "Deutsch",
    "storeTitle": "FIWO: Workout & Sportplätze",
    "hubTitle": "Rechtliche Informationen",
    "hubLead": "Datenschutzerklärung und Nutzungsbedingungen für die mobile App {{app}}.",
    "privacyLink": "Datenschutzerklärung",
    "privacyDesc": "Welche Daten {{app}} verarbeitet, wo sie verbleiben und welche Rechte Sie haben.",
    "termsLink": "Nutzungsbedingungen",
    "termsDesc": "Die Regeln für die Nutzung von {{app}}, einschließlich Gesundheits- und Abonnementbestimmungen.",
    "effectiveLabel": "Gültig ab",
    "effectiveDate": "Dezember 2026",
    "controllerLabel": "Entwickler und Verantwortlicher",
    "contactLabel": "Kontakt",
    "contents": "Inhalt",
    "backToHub": "Rechtliches – Übersicht",
    "languageLabel": "Sprache",
    "governingNote": "Übersetzungen werden zur besseren Verständlichkeit bereitgestellt. Im Falle von Abweichungen ist die englische Fassung rechtlich verbindlich.",
    "noScript": "Bitte aktivieren Sie JavaScript, um dieses Dokument anzuzeigen."
  },
  "privacy": {
    "title": "Datenschutzerklärung",
    "lead": "Diese Datenschutzerklärung erläutert, wie die mobile Anwendung {{app}} (in den App-Stores vertrieben als „{{storeTitle}}“, im Folgenden „{{app}}“ oder „die App“) mit Informationen umgeht. {{app}} ist nach dem Local-First-Prinzip konzipiert: Ihr Profil, Ihre Trainings und Ihr Verlauf werden auf Ihrem Gerät gespeichert, Sie benötigen kein Konto, und der Entwickler betreibt keinen Server, auf dem Ihre personenbezogenen Daten gespeichert werden.",
    "sections": {
      "controller": {
        "h": "1. Verantwortlicher",
        "b": [
          "Entwickler und Verantwortlicher im Sinne des Datenschutzrechts für {{app}} ist {{controller}}, ein einzelner Entwickler. In Datenschutzangelegenheiten können Sie den Entwickler unter {{email}} kontaktieren.",
          "Wenn in dieser Erklärung von „wir“, „uns“ oder „dem Entwickler“ die Rede ist, ist {{controller}} gemeint."
        ]
      },
      "scope": {
        "h": "2. Geltungsbereich",
        "b": [
          "Diese Erklärung gilt für die {{app}}-Apps für iOS und Android sowie für die durch sie ausgelöste Datenverarbeitung. Sie gilt nicht für Apps, Websites oder Dienste Dritter, die {{app}} öffnet oder auf die es verlinkt (zum Beispiel Karten-Apps, YouTube, Ihre E-Mail-App oder App-Stores); für diese gelten deren eigene Datenschutzerklärungen."
        ]
      },
      "noAccount": {
        "h": "3. Kein Konto, kein Entwicklerserver für personenbezogene Daten",
        "b": [
          "{{app}} hat keine Benutzerkonten, keine Anmeldung und keine Registrierung. Der Entwickler betreibt kein Backend, das Ihr Profil, Ihre Trainings, Ihre Körpermaße oder Ihren genauen Standort empfängt, speichert oder auswertet. Von der App gestellte Netzwerkanfragen (beschrieben in Abschnitt 5) dienen ausschließlich dem Herunterladen von Inhalten oder werden an die nachfolgend beschriebenen Drittanbieterdienste gesendet."
        ]
      },
      "localData": {
        "h": "4. Ausschließlich auf Ihrem Gerät gespeicherte Daten",
        "b": [
          "Die folgenden Informationen werden lokal auf Ihrem Gerät im privaten Speicher der App (einer lokalen Hive-Datenbank und den App-Einstellungen des Betriebssystems) gespeichert. Sie werden nicht an den Entwickler übertragen:",
          [
            "Profilangaben, die Sie freiwillig eingeben, etwa ein Name oder Spitzname, Altersgruppe, Geschlecht, Körpergröße, aktuelles Körpergewicht und Zielgewicht, Fitnessziele, wöchentliches Trainingsziel und Lieblingssportarten.",
            "Ihre Trainings, geplanten Trainings, Monatspläne, Ihr Trainingsverlauf, persönliche Bestleistungen, Ihr Körpergewichtsprotokoll und daraus abgeleitete Statistiken.",
            "App-Einstellungen wie Sprache, Design, Einheiten sowie Erinnerungs- und Benachrichtigungseinstellungen.",
            "Heruntergeladene Inhalte und Caches: die Übungs- und Trainingsbibliothek, Datendateien zu Sportstätten, Bilder und kartenbezogene Caches.",
            "Einfache Nutzungszähler, die von den Werbefunktionen verwendet werden (zum Beispiel der Endzeitpunkt einer 24-stündigen Freischaltung der Statistiken und die Anzahl abgeschlossener Trainings), gespeichert in den App-Einstellungen."
          ],
          "Körpergewicht, Körpergröße und ähnliche Angaben können als gesundheitsbezogene Daten gelten. Da diese Informationen auf Ihrem Gerät verbleiben, hat der Entwickler keinen Zugriff darauf. Die Angabe von Profilinformationen ist freiwillig und weder gesetzlich noch vertraglich vorgeschrieben; wenn Sie sie nicht angeben, können einige personalisierte Funktionen, etwa die Zielverfolgung, eingeschränkt sein.",
          "Sie können lokale Daten jederzeit über die Optionen zum Zurücksetzen und Löschen des Verlaufs im Bildschirm „Profil“ der App oder durch Löschen der App entfernen. Je nach den Einstellungen Ihres Betriebssystems können App-Daten auch in Geräte- oder Cloud-Backups (zum Beispiel iCloud- oder Google-Backups) enthalten sein, die von Ihnen und Ihrem Plattformanbieter kontrolliert werden."
        ]
      },
      "network": {
        "h": "5. Netzwerkanfragen und Drittanbieterdienste",
        "b": [
          "Wie jede Internetanfrage übermitteln die nachfolgend aufgeführten Anfragen zwangsläufig die IP-Adresse Ihres Geräts sowie technische Standardinformationen (etwa den Zeitpunkt der Anfrage und grundlegende Client-Informationen) an den Server, der sie empfängt. Die App sendet Folgendes:",
          [
            "Inhaltsaktualisierungen: Die App lädt Aktualisierungen der Trainings- und Übungsbibliothek von unseren Content-Delivery-Servern herunter. Diese Versionsabfragen enthalten ausschließlich Versionsnummern der Inhalte und keine personenbezogenen Daten.",
            "Sportstätten in der Nähe: Die aus OpenStreetMap abgeleiteten Daten zu Sportstätten in 54 Ländern werden als komprimierte Kartendatenpakete über ein Content Delivery Network (CDN) bereitgestellt. Ihr Gerät ermittelt lokal, welches regionale Paket benötigt wird, ohne Ihre genauen GPS-Koordinaten zu übermitteln; der Name des angeforderten regionalen Pakets kann jedoch auf das ungefähre Gebiet hinweisen, in dem Sie suchen.",
            "Kartenanzeige: Kartenbilder werden für den auf dem Bildschirm angezeigten Bereich von den Kachelservern von OpenStreetMap (tile.openstreetmap.org) geladen, wodurch dem Kachelserver der angezeigte Kartenausschnitt offengelegt wird.",
            "Adressen von Sportstätten: Um die Adresse einer ausgewählten Sportstätte anzuzeigen, sendet die App die Koordinaten dieser Sportstätte (nicht Ihre eigene Position) und Ihre App-Sprache an den Geocoding-Dienst Nominatim der OpenStreetMap Foundation.",
            "Übungsmedien: Übungsvideos werden über den eingebetteten YouTube-Player abgespielt, und Vorschaubilder werden von YouTube und anderen Bild-Hosts geladen. Wenn Sie ein Video abspielen, kann Google/YouTube Informationen gemäß seiner eigenen Datenschutzerklärung verarbeiten.",
            "Werbung und, falls in einer künftigen Version aktiviert, Abonnements: siehe Abschnitte 6 und 7."
          ],
          "Die folgenden Aktionen erfolgen nur, wenn Sie sie selbst auslösen, und werden an eine andere App übergeben: Beim Öffnen einer Wegbeschreibung wird das Ziel an Apple Karten oder Google Maps übergeben; beim Hinzufügen eines geplanten Trainings zu Ihrem Kalender wird unter iOS der Kalendereditor des Systems bzw. unter Android Google Kalender geöffnet; beim Senden von Feedback oder eines Fehlerberichts wird Ihre eigene E-Mail-App mit einer vorausgefüllten Nachricht geöffnet (siehe Abschnitt 9)."
        ]
      },
      "ads": {
        "h": "6. Werbung und Einwilligung",
        "b": [
          "Die kostenlose Version von {{app}} zeigt Werbung an. Werbung erscheint als optionale Werbung mit Belohnung (zum Beispiel, um den Statistikbildschirm für 24 Stunden freizuschalten) und als gelegentliche Vollbildwerbung (zum Beispiel beim Öffnen einer Wegbeschreibung oder nach einigen abgeschlossenen Trainings). Die Werbung wird von Google AdMob (Google Ireland Limited / Google LLC) ausgeliefert.",
          "Google handelt in eigener Verantwortung und kann Geräte- und Nutzungsinformationen wie IP-Adresse, Werbe-ID (unter Android die Google-Werbe-ID), Geräte- und Betriebssysteminformationen, App- und Werbeinteraktionsdaten, den aus der IP-Adresse abgeleiteten ungefähren Standort sowie Diagnosedaten erheben und verarbeiten, um Werbung auszuliefern, zu messen und, soweit zulässig, zu personalisieren sowie Betrug zu verhindern.",
          "Einwilligung im EWR, im Vereinigten Königreich und in der Schweiz: Bevor Werbung angefordert wird, verwendet die App die User Messaging Platform (UMP) von Google, eine nach dem IAB Transparency and Consent Framework zertifizierte Lösung zur Einwilligungsverwaltung, um festzustellen, ob eine Einwilligung erforderlich ist. Ist dies der Fall, wird ein Einwilligungshinweis angezeigt, und Werbung wird nur entsprechend Ihrer Auswahl angefordert; wenn Sie in personalisierte Werbung nicht einwilligen, kann Google nicht personalisierte oder eingeschränkte Werbung ausliefern. Außerhalb dieser Regionen wird kein Einwilligungshinweis angezeigt, sofern dies nicht gesetzlich vorgeschrieben ist.",
          "{{app}} zeigt die App-Tracking-Transparenz-Abfrage von Apple nicht an und fordert keinen Zugriff auf die iOS-Werbe-ID (IDFA) an.",
          "So ändern Sie Ihre Auswahl: Sie können Ihre Werbe-ID zurücksetzen oder der Personalisierung von Werbung in den Geräteeinstellungen widersprechen (Android: Einstellungen > Google > Anzeigen bzw. Datenschutz > Anzeigen; iOS: Einstellungen > Datenschutz & Sicherheit > Apple-Werbung). Um eine im UMP-Einwilligungshinweis getroffene Entscheidung zu ändern, können Sie die App-Daten löschen oder die App neu installieren, woraufhin der Einwilligungshinweis, soweit erforderlich, erneut angezeigt wird, oder uns unter {{email}} kontaktieren. Dies ist eine vorübergehende Regelung, bis in der App eine Einstellung für Datenschutzoptionen verfügbar ist, mit der Sie Ihre Einwilligung direkt in der App einsehen und ändern können.",
          "Weitere Informationen: Richtlinie von Google zur Nutzung von Daten aus Partner-Apps (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. In-App-Käufe und Abonnements",
        "b": [
          "Zum Zeitpunkt dieser Erklärung verkauft {{app}} keine Abonnements oder sonstigen In-App-Käufe; diese Funktion ist in der App deaktiviert. Eine künftige Version kann ein optionales, werbefreies Abonnement anbieten. In diesem Fall gilt Folgendes:",
          [
            "Zahlungen werden ausschließlich von Apple (App Store) oder Google (Google Play) abgewickelt. Der Entwickler erhält oder speichert niemals Ihre Zahlungskartendaten.",
            "Der Abonnementstatus wird über RevenueCat, Inc. verwaltet. RevenueCat erhält eine für die App erzeugte anonyme Nutzerkennung, Kauf- und Transaktionsinformationen aus dem Store sowie grundlegende Geräte- und App-Informationen, um Berechtigungen zu prüfen und Käufe wiederherzustellen.",
            "Ihr Abonnementstatus wird bei diesen Diensten abgefragt und von der App nicht dauerhaft auf Ihrem Gerät gespeichert.",
            "Kündigungen, Erstattungen und Abrechnungsfragen werden vom jeweiligen Store nach dessen Bedingungen bearbeitet."
          ]
        ]
      },
      "permissions": {
        "h": "8. Geräteberechtigungen",
        "b": [
          "Die App fordert nur die folgenden Berechtigungen und nur für die beschriebenen Zwecke an. Sie können jede optionale Berechtigung in Ihren Geräteeinstellungen verweigern oder widerrufen; die betreffende Funktion steht dann nicht zur Verfügung.",
          [
            "Standort (Android: ungefährer und genauer Standort; iOS: Standort während der Nutzung der App): wird auf Ihrem Gerät verwendet, um Sportstätten in der Nähe zu finden und Ihre Position auf der Karte anzuzeigen. Der Standort wird nicht im Hintergrund erfasst und nicht an den Entwickler gesendet.",
            "Benachrichtigungen: werden verwendet, um Trainingserinnerungen und Planbenachrichtigungen anzuzeigen, die lokal auf Ihrem Gerät geplant werden. Es wird kein Push-Benachrichtigungsserver verwendet.",
            "Planung von Erinnerungen: ermöglicht, dass lokal geplante Erinnerungen pünktlich ausgelöst, nach einem Neustart des Geräts wiederhergestellt werden und beim Eintreffen vibrieren können.",
            "Kalender (iOS: Kalenderzugriff): wird nur verwendet, wenn Sie ein geplantes Training über den Kalendereditor des Systems zu Ihrem Kalender hinzufügen möchten.",
            "Kontakte (iOS): Der Editor für Kalenderereignisse von iOS kann beim Bearbeiten eines Ereignisses Kontakte und Orte vorschlagen. {{app}} selbst liest, speichert oder übermittelt Ihre Kontakte nicht.",
            "Internetzugang: erforderlich für die in Abschnitt 5 beschriebenen Netzwerkfunktionen.",
            "Werbe-ID (Android): ermöglicht Google, wie in Abschnitt 6 beschrieben, die Google-Werbe-ID zu verwenden, vorbehaltlich Ihrer Geräteeinstellungen und Ihrer Einwilligungsentscheidungen."
          ]
        ]
      },
      "support": {
        "h": "9. Support- und Feedback-E-Mails",
        "b": [
          "Wenn Sie Feedback, einen Fehlerbericht oder eine Korrektur zu einer Sportstätte senden möchten, öffnet die App Ihre eigene E-Mail-App mit einer vorausgefüllten Nachricht. Vor dem Senden können Sie den gesamten Inhalt einsehen und bearbeiten: Ihre Nachricht sowie technische Angaben wie Plattform, Betriebssystemversion, App-Version und Build-Nummer, App-Sprache, Ortszeit und Bildschirmgröße sowie bei Meldungen zu Sportstätten deren Name und Koordinaten. Es wird nichts gesendet, solange Sie die E-Mail nicht selbst absenden.",
          "Wir verwenden diese E-Mails ausschließlich, um Ihnen zu antworten und die App zu verbessern, und bewahren sie nur so lange auf, wie es für diesen Zweck erforderlich ist. Ihr E-Mail-Anbieter verarbeitet die Nachricht nach seinen eigenen Bedingungen."
        ]
      },
      "legalBases": {
        "h": "10. Rechtsgrundlagen (EWR / Vereinigtes Königreich)",
        "b": [
          "Soweit die DSGVO (GDPR) oder die UK GDPR anwendbar ist, beruht die oben beschriebene Verarbeitung auf:",
          [
            "Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO): Bereitstellung der von Ihnen genutzten Funktionen der App, etwa das Herunterladen von Inhalten und Sportstättendaten;",
            "Berechtigten Interessen (Art. 6 Abs. 1 lit. f DSGVO): Betrieb, Absicherung und Verbesserung der App sowie das Angebot einer kostenlosen, werbefinanzierten Version, soweit Ihre Interessen diese Interessen nicht überwiegen;",
            "Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und anwendbare ePrivacy-Vorschriften): personalisierte Werbung sowie die Speicherung von Informationen auf Ihrem Gerät oder der Zugriff darauf zu Werbezwecken, wie über den UMP-Einwilligungshinweis eingeholt, sowie optionale Geräteberechtigungen wie der Standort. Sie können Ihre Einwilligung jederzeit widerrufen, ohne dass die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung berührt wird;",
            "Rechtlichen Verpflichtungen (Art. 6 Abs. 1 lit. c DSGVO), soweit anwendbar."
          ]
        ]
      },
      "transfers": {
        "h": "11. Internationale Datenübermittlungen",
        "b": [
          "Die in dieser Erklärung genannten Drittanbieter (etwa Google, Cloudflare, die OpenStreetMap Foundation und RevenueCat) können Daten in Ländern außerhalb Ihres eigenen Landes verarbeiten, auch außerhalb des EWR, des Vereinigten Königreichs und der Schweiz. Soweit erforderlich, stützen sich diese Übermittlungen auf geeignete Garantien wie Angemessenheitsbeschlüsse oder die Standardvertragsklauseln der Europäischen Kommission, wie in der eigenen Dokumentation der Anbieter beschrieben."
        ]
      },
      "retention": {
        "h": "12. Speicherdauer",
        "b": [
          "Auf Ihrem Gerät gespeicherte Daten verbleiben dort, bis Sie sie in der App löschen oder die App deinstallieren. Der Entwickler bewahrt keine Kopien davon auf. Support-E-Mails werden nur so lange aufbewahrt, wie es zur Bearbeitung Ihres Anliegens erforderlich ist. Von Drittanbietern verarbeitete Daten werden gemäß deren eigenen Richtlinien gespeichert."
        ]
      },
      "gdprRights": {
        "h": "13. Ihre Rechte im EWR, im Vereinigten Königreich und in der Schweiz",
        "b": [
          "Vorbehaltlich der Voraussetzungen des anwendbaren Rechts haben Sie das Recht,",
          [
            "Auskunft über die personenbezogenen Daten zu erhalten, die wir über Sie gespeichert haben;",
            "unrichtige Daten berichtigen zu lassen;",
            "Ihre Daten löschen zu lassen;",
            "die Einschränkung der Verarbeitung zu verlangen;",
            "Ihr Recht auf Datenübertragbarkeit auszuüben;",
            "der auf berechtigten Interessen beruhenden Verarbeitung, einschließlich Profiling, zu widersprechen;",
            "Ihre Einwilligung jederzeit zu widerrufen;",
            "Beschwerde bei einer Datenschutzaufsichtsbehörde einzulegen, insbesondere in dem Land Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes."
          ],
          "Da Ihre App-Daten auf Ihrem Gerät verbleiben, können Sie die meisten dieser Rechte direkt in der App ausüben (anzeigen, bearbeiten, zurücksetzen oder löschen). Für alle sonstigen Anliegen kontaktieren Sie uns unter {{email}}. Bei Daten, die von Werbe- oder Store-Anbietern verarbeitet werden, können Sie sich auch direkt an diese Anbieter wenden. Wir treffen keine ausschließlich auf einer automatisierten Verarbeitung – einschließlich Profiling – beruhenden Entscheidungen, die Ihnen gegenüber rechtliche Wirkung entfalten oder Sie in ähnlicher Weise erheblich beeinträchtigen."
        ]
      },
      "ccpa": {
        "h": "14. Hinweis für Einwohner Kaliforniens und anderer US-Bundesstaaten (CCPA/CPRA)",
        "b": [
          "In den vorangegangenen 12 Monaten können über die in die App integrierten Werbe-SDKs folgende Kategorien personenbezogener Informationen von unseren Werbepartnern erhoben worden sein: Kennungen (wie Werbe-ID und IP-Adresse), Informationen über Internet- oder sonstige elektronische Netzwerkaktivitäten (wie Interaktionen mit Werbung) sowie ungefähre, aus der IP-Adresse abgeleitete Geolokalisierung. Profil-, Trainings- und genaue Standortdaten verbleiben auf Ihrem Gerät und werden von uns nicht erhoben.",
          "Wir verkaufen personenbezogene Informationen nicht gegen Geld. Die Nutzung personalisierter Werbung kann nach dem Recht einiger US-Bundesstaaten jedoch als „Weitergabe“ (sharing) für kontextübergreifende verhaltensbasierte Werbung oder als „Verkauf“ (sale) gelten. Sie können dem widersprechen, indem Sie die Personalisierung von Werbung deaktivieren oder Ihre Werbe-ID in den Geräteeinstellungen löschen bzw. zurücksetzen, wie in Abschnitt 6 beschrieben, oder indem Sie uns unter {{email}} kontaktieren.",
          "Wir verkaufen oder teilen wissentlich keine personenbezogenen Informationen von Verbrauchern unter 16 Jahren. Wir verwenden oder offenbaren sensible personenbezogene Informationen nicht zu Zwecken, die ein Recht auf Einschränkung begründen würden. Sie haben das Recht auf Auskunft, Zugang, Berichtigung und Löschung personenbezogener Informationen sowie das Recht, wegen der Ausübung Ihrer Rechte nicht benachteiligt zu werden. Anfragen können an {{email}} gerichtet werden; wir überprüfen Anfragen in einer der Art der betroffenen Informationen angemessenen Weise."
        ]
      },
      "children": {
        "h": "15. Kinder",
        "b": [
          "{{app}} richtet sich an Nutzer ab 13 Jahren. Im EWR und in anderen Rechtsordnungen, die ein höheres Alter für die digitale Einwilligung vorsehen, müssen Sie mindestens 16 Jahre alt sein (oder das in Ihrem Land geltende Mindestalter erreicht haben) oder die Erlaubnis eines Elternteils oder Erziehungsberechtigten haben. Die App richtet sich nicht an Kinder, und wir erheben wissentlich keine personenbezogenen Daten von Kindern. Wenn Sie glauben, dass ein Kind personenbezogene Daten angegeben hat, kontaktieren Sie uns unter {{email}}."
        ]
      },
      "security": {
        "h": "16. Sicherheit",
        "b": [
          "Die App verwendet für ihre Netzwerkanfragen verschlüsselte HTTPS-Verbindungen und speichert Ihre App-Daten im privaten Speicher der App, der durch Ihr Betriebssystem geschützt ist. Keine Methode der Speicherung oder Übertragung ist vollständig sicher; bitte schützen Sie Ihr Gerät mit einer Bildschirmsperre und halten Sie dessen Software auf dem neuesten Stand."
        ]
      },
      "changes": {
        "h": "17. Änderungen dieser Erklärung",
        "b": [
          "Wir können diese Erklärung aktualisieren, wenn sich die App oder rechtliche Anforderungen ändern. Die aktuelle Fassung ist stets mit ihrem Gültigkeitsdatum auf dieser Seite verfügbar. Bei wesentlichen Änderungen informieren wir Sie, soweit angemessen, in der App oder über den Store-Eintrag."
        ]
      },
      "contact": {
        "h": "18. Kontakt",
        "b": [
          "Bei Fragen zu dieser Erklärung oder zu Ihren Daten wenden Sie sich bitte an {{controller}} unter {{email}}."
        ]
      },
      "language": {
        "h": "19. Maßgebliche Sprache",
        "b": [
          "Diese Erklärung ist in mehreren Sprachen verfügbar. Im Falle von Abweichungen oder Widersprüchen zwischen der englischen Fassung und einer Übersetzung hat die englische Fassung Vorrang und ist rechtlich verbindlich."
        ]
      }
    }
  },
  "terms": {
    "title": "Nutzungsbedingungen",
    "lead": "Diese Nutzungsbedingungen („Bedingungen“) regeln Ihre Nutzung der mobilen Anwendung {{app}} (in den App-Stores vertrieben als „{{storeTitle}}“, im Folgenden „{{app}}“). Durch das Herunterladen, Installieren oder Nutzen von {{app}} erklären Sie sich mit diesen Bedingungen einverstanden. Wenn Sie nicht einverstanden sind, nutzen Sie die App nicht.",
    "sections": {
      "provider": {
        "h": "1. Anbieter",
        "b": [
          "{{app}} wird von {{controller}}, einem einzelnen Entwickler („wir“, „uns“), bereitgestellt. Kontakt: {{email}}."
        ]
      },
      "eligibility": {
        "h": "2. Nutzungsberechtigung",
        "b": [
          "Sie müssen mindestens 13 Jahre alt sein, um {{app}} zu nutzen. Im EWR und in anderen Rechtsordnungen, die ein höheres Alter für die digitale Einwilligung vorsehen, müssen Sie mindestens 16 Jahre alt sein (oder das in Ihrem Land geltende Mindestalter erreicht haben) oder die App mit Erlaubnis eines Elternteils oder Erziehungsberechtigten nutzen."
        ]
      },
      "license": {
        "h": "3. Lizenz",
        "b": [
          "Vorbehaltlich dieser Bedingungen gewähren wir Ihnen eine persönliche, beschränkte, nicht ausschließliche, nicht übertragbare und widerrufliche Lizenz, {{app}} auf Geräten, die Ihnen gehören oder Ihrer Kontrolle unterliegen, zu installieren und für Ihre private, nicht kommerzielle Nutzung zu verwenden, und zwar in Übereinstimmung mit den Nutzungsregeln des App-Stores, aus dem Sie die App bezogen haben."
        ]
      },
      "health": {
        "h": "4. Gesundheits- und Sicherheitshinweis",
        "b": [
          "{{app}} stellt allgemeine Fitnessinhalte wie Übungen, Trainings, Trainingspläne und die Erfassung des Körpergewichts ausschließlich zu Informationszwecken bereit. Diese stellen keine medizinische Beratung dar und ersetzen nicht die Konsultation eines Arztes oder einer anderen qualifizierten Fachkraft. Die App ist nicht dazu bestimmt, Krankheiten oder gesundheitliche Beschwerden zu diagnostizieren, zu behandeln, zu heilen oder zu verhüten, und ihre Nutzung begründet kein Arzt-Patienten- oder Trainer-Kunden-Verhältnis.",
          [
            "Konsultieren Sie vor Beginn eines Trainingsprogramms einen Arzt, insbesondere wenn Sie schwanger sind, eine Erkrankung, Verletzung oder Behinderung haben oder längere Zeit nicht trainiert haben.",
            "Brechen Sie das Training sofort ab und suchen Sie ärztliche Hilfe, wenn Sie Schmerzen, Schwindel, Atemnot oder sonstige Beschwerden verspüren.",
            "Wählen Sie Übungen, Intensität und Gewichte, die Ihren Fähigkeiten entsprechen, und verwenden Sie eine geeignete Ausrüstung und eine sichere Umgebung.",
            "In der App angezeigte Werte (etwa Kalorienschätzungen, Body-Mass-Index oder Fortschrittsstatistiken) sind Näherungswerte."
          ],
          "Sie trainieren auf eigenes Risiko. Unbeschadet des Abschnitts 13 und soweit gesetzlich zulässig, haften wir nicht für Verletzungen oder gesundheitliche Probleme, die aus der Nutzung der Inhalte resultieren."
        ]
      },
      "data": {
        "h": "5. Ihre Daten und Backups",
        "b": [
          "Ihr Profil, Ihre Trainings und Ihr Verlauf werden ausschließlich auf Ihrem Gerät gespeichert (siehe Datenschutzerklärung). Wir besitzen keine Kopie und können Daten, die durch Löschen, Verlust des Geräts, Neuinstallation der App oder ähnliche Ereignisse verloren gehen, nicht wiederherstellen. Sie sind für die Backups Ihres Geräts selbst verantwortlich."
        ]
      },
      "facilities": {
        "h": "6. Sportstätten in der Nähe und Karten",
        "b": [
          "Die Informationen zu Sportstätten beruhen auf OpenStreetMap-Daten (© OpenStreetMap-Mitwirkende, verfügbar unter der Open Database License) und können unvollständig, veraltet oder ungenau sein. Die angezeigten Sportstätten werden von Dritten betrieben; wir empfehlen sie nicht und sind nicht verantwortlich für deren Verfügbarkeit, Öffnungszeiten, Preise, Sicherheit oder Leistungen. Überprüfen Sie die Informationen vor Ort und beachten Sie bei der Nutzung von Wegbeschreibungen die Verkehrsregeln. Kartendaten und Wegbeschreibungen in Karten-Apps von Drittanbietern werden von diesen Apps bereitgestellt."
        ]
      },
      "thirdParty": {
        "h": "7. Inhalte und Dienste Dritter",
        "b": [
          "Die App bettet Inhalte und Dienste Dritter ein oder verlinkt auf sie, etwa YouTube-Videos, Karten-Apps, Kalender- und E-Mail-Apps, Werbenetzwerke und App-Stores. Deren Nutzung unterliegt den Bedingungen und Datenschutzerklärungen des jeweiligen Dritten, und wir sind für deren Inhalte oder Verfügbarkeit nicht verantwortlich."
        ]
      },
      "ads": {
        "h": "8. Werbung",
        "b": [
          "Die kostenlose Version von {{app}} wird, wie in der Datenschutzerklärung beschrieben, durch Werbung finanziert. Einige Funktionen können durch das Ansehen einer Werbung mit Belohnung vorübergehend freigeschaltet werden; die Belohnung wird nur gewährt, wenn die Werbung so angesehen wurde, wie es der Werbeanbieter verlangt. Die Verfügbarkeit von Werbung hängt vom Werbeanbieter ab und ist nicht garantiert."
        ]
      },
      "subscriptions": {
        "h": "9. Abonnements (falls angeboten)",
        "b": [
          "Abonnements werden derzeit nicht angeboten. Falls eine künftige Version ein optionales kostenpflichtiges Abonnement anbietet, gilt zusätzlich zu den Bedingungen des App-Stores Folgendes:",
          [
            "Käufe werden über Ihr Apple-App-Store- oder Google-Play-Konto getätigt und abgerechnet. Preise, Abonnementlaufzeit und Funktionen werden vor dem Kauf angezeigt.",
            "Abonnements verlängern sich am Ende jedes Zeitraums automatisch, sofern sie nicht mindestens 24 Stunden vor Ende des laufenden Zeitraums (oder innerhalb der vom Store vorgeschriebenen Frist) gekündigt werden. Sie können Abonnements in den Kontoeinstellungen Ihres Stores verwalten und kündigen.",
            "Erstattungen werden vom jeweiligen Store nach dessen Richtlinien bearbeitet; wir können für Store-Käufe keine direkten Erstattungen vornehmen.",
            "Gesetzliche Rechte, einschließlich etwaiger Widerrufsrechte für Verbraucher, bleiben unberührt."
          ]
        ]
      },
      "conduct": {
        "h": "10. Zulässige Nutzung",
        "b": [
          "Sie verpflichten sich, Folgendes zu unterlassen:",
          [
            "die App oder ihre Inhalte zu kopieren, zu verändern, zu verbreiten, zu verkaufen oder zu vermieten, soweit dies nicht gesetzlich gestattet ist;",
            "die App zu dekompilieren, zurückzuentwickeln (Reverse Engineering) oder zu versuchen, ihren Quellcode zu extrahieren, soweit dies nicht nach zwingendem Recht gestattet ist;",
            "auf die Inhaltsserver oder Datendateien der App anders als im Rahmen der normalen Nutzung der App zuzugreifen, diese massenhaft herunterzuladen oder zu missbrauchen;",
            "die Sicherheits-, Werbe- oder Lizenzierungsfunktionen der App zu stören oder zu umgehen;",
            "die App für rechtswidrige Zwecke zu nutzen."
          ]
        ]
      },
      "ip": {
        "h": "11. Geistiges Eigentum",
        "b": [
          "Die App, ihr Design, ihre Texte, Grafiken, Illustrationen, Trainingsprogramme und sonstigen Inhalte stehen im Eigentum des Entwicklers oder seiner Lizenzgeber und sind durch Gesetze zum Schutz des geistigen Eigentums geschützt. Inhalte Dritter (etwa OpenStreetMap-Daten und YouTube-Videos) bleiben Eigentum ihrer jeweiligen Inhaber. Keine Bestimmung dieser Bedingungen überträgt Ihnen Eigentumsrechte."
        ]
      },
      "warranty": {
        "h": "12. Verfügbarkeit und Gewährleistungsausschluss",
        "b": [
          "Die App wird „wie besehen“ und „wie verfügbar“ bereitgestellt. Soweit gesetzlich zulässig, übernehmen wir keine Gewähr dafür, dass die App oder ihre Inhalte unterbrechungsfrei, fehlerfrei, zutreffend oder für einen bestimmten Zweck geeignet sind. Funktionen können jederzeit geändert, ausgesetzt oder eingestellt werden."
        ]
      },
      "liability": {
        "h": "13. Haftungsbeschränkung",
        "b": [
          "Soweit gesetzlich zulässig, haften wir nicht für mittelbare, zufällige, besondere oder Folgeschäden oder für den Verlust von Daten, Gewinnen oder Geschäftswert, die sich aus der Nutzung oder der Unmöglichkeit der Nutzung der App ergeben. Keine Bestimmung dieser Bedingungen beschränkt die Haftung für Vorsatz, grobe Fahrlässigkeit, die Verletzung des Lebens, des Körpers oder der Gesundheit oder eine sonstige Haftung, die nach anwendbarem Recht nicht beschränkt oder ausgeschlossen werden kann, und keine Bestimmung berührt Ihre zwingenden Rechte als Verbraucher."
        ]
      },
      "apple": {
        "h": "14. Zusätzliche Bedingungen für den Apple App Store",
        "b": [
          "Wenn Sie {{app}} aus dem Apple App Store bezogen haben: Diese Bedingungen werden ausschließlich zwischen Ihnen und dem Entwickler geschlossen, nicht mit Apple Inc. („Apple“). Apple ist nicht für die App oder ihre Inhalte verantwortlich, hat keine Verpflichtung zur Wartung oder zum Support und hat, im größtmöglichen gesetzlich zulässigen Umfang, keine sonstige Gewährleistungsverpflichtung; entspricht die App einer anwendbaren Gewährleistung nicht, können Sie Apple benachrichtigen, und Apple erstattet Ihnen den gegebenenfalls gezahlten Kaufpreis. Apple ist nicht für die Bearbeitung von Ansprüchen im Zusammenhang mit der App verantwortlich, einschließlich Produkthaftungsansprüchen, Ansprüchen, dass die App gesetzliche oder regulatorische Anforderungen nicht erfüllt, verbraucherschutzrechtlichen Ansprüchen oder Ansprüchen wegen Verletzung geistigen Eigentums. Sie bestätigen, dass Sie sich nicht in einem Land befinden, das einem Embargo der US-Regierung unterliegt oder als Land eingestuft ist, das „den Terrorismus unterstützt“, und dass Sie nicht auf einer Liste der US-Regierung über verbotene oder eingeschränkte Parteien geführt werden. Apple und seine Tochtergesellschaften sind Drittbegünstigte dieser Bedingungen und können diese Ihnen gegenüber durchsetzen. Die Nutzung der App unterliegt außerdem dem Endbenutzer-Lizenzvertrag von Apple für lizenzierte Anwendungen (Licensed Application End User License Agreement), soweit diese Bedingungen nichts anderes vorsehen."
        ]
      },
      "termination": {
        "h": "15. Beendigung",
        "b": [
          "Sie können die Nutzung der App jederzeit beenden, indem Sie sie löschen. Wir können Ihre Lizenz aussetzen oder beenden, wenn Sie wesentlich gegen diese Bedingungen verstoßen. Bestimmungen, die ihrer Natur nach über die Beendigung hinaus fortgelten sollen, bleiben in Kraft."
        ]
      },
      "changes": {
        "h": "16. Änderungen dieser Bedingungen",
        "b": [
          "Wir können diese Bedingungen aktualisieren, wenn sich die App oder rechtliche Anforderungen ändern. Die aktuelle Fassung wird mit ihrem Gültigkeitsdatum auf dieser Seite veröffentlicht. Die fortgesetzte Nutzung der App nach dem Gültigkeitsdatum einer Änderung gilt als Annahme der aktualisierten Bedingungen; wenn Sie nicht einverstanden sind, beenden Sie bitte die Nutzung der App."
        ]
      },
      "law": {
        "h": "17. Anwendbares Recht und Streitigkeiten",
        "b": [
          "Diese Bedingungen unterliegen dem Recht der Republik Türkiye (Türkiye Cumhuriyeti), unter Ausschluss ihrer kollisionsrechtlichen Bestimmungen und des UN-Übereinkommens über Verträge über den internationalen Warenkauf. Wenn Sie Verbraucher sind, genießen Sie zusätzlich den Schutz der zwingenden Bestimmungen des Rechts Ihres Wohnsitzlandes und können Klage vor den nach dem anwendbaren Verbraucherrecht zuständigen Gerichten erheben. Sollte eine Bestimmung dieser Bedingungen für unwirksam erklärt werden, bleiben die übrigen Bestimmungen wirksam."
        ]
      },
      "contact": {
        "h": "18. Kontakt",
        "b": [
          "Bei Fragen zu diesen Bedingungen wenden Sie sich bitte an {{controller}} unter {{email}}."
        ]
      },
      "language": {
        "h": "19. Maßgebliche Sprache",
        "b": [
          "Diese Bedingungen sind in mehreren Sprachen verfügbar. Im Falle von Abweichungen oder Widersprüchen zwischen der englischen Fassung und einer Übersetzung hat die englische Fassung Vorrang und ist rechtlich verbindlich."
        ]
      }
    }
  }
};
