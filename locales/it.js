/*
 * FIWO legal texts - Italian (it). Translation of en.js; the English version is legally binding.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.it = {
  "ui": {
    "langName": "Italiano",
    "storeTitle": "FIWO: Allenamento & Aree Sport",
    "hubTitle": "Note legali",
    "hubLead": "Informativa sulla privacy e Termini di utilizzo dell’app mobile {{app}}.",
    "privacyLink": "Informativa sulla privacy",
    "privacyDesc": "Quali dati tratta {{app}}, dove restano e quali sono i Suoi diritti.",
    "termsLink": "Termini di utilizzo",
    "termsDesc": "Le regole per l’utilizzo di {{app}}, comprese le disposizioni su salute e abbonamenti.",
    "effectiveLabel": "Data di entrata in vigore",
    "effectiveDate": "20 dicembre 2026",
    "controllerLabel": "Sviluppatore e titolare del trattamento",
    "addressLabel": "Indirizzo",
    "phoneLabel": "Telefono",
    "contactLabel": "Contatti",
    "contents": "Indice",
    "backToHub": "Pagina legale principale",
    "languageLabel": "Lingua",
    "governingNote": "Le traduzioni sono fornite per comodità. In caso di discrepanza, fa fede ed è giuridicamente vincolante la versione inglese.",
    "noScript": "Per visualizzare questo documento, abiliti JavaScript."
  },
  "privacy": {
    "title": "Informativa sulla privacy",
    "lead": "La presente Informativa sulla privacy spiega come l’applicazione mobile {{app}} (distribuita negli store di applicazioni con il nome «{{storeTitle}}», di seguito denominata «{{app}}» o «l’app») tratta le informazioni. {{app}} è progettata secondo un approccio «local-first»: il Suo profilo, i Suoi allenamenti e la Sua cronologia sono memorizzati sul Suo dispositivo, non è necessario alcun account e lo sviluppatore non gestisce alcun server che memorizzi i Suoi dati personali.",
    "sections": {
      "controller": {
        "h": "1. Titolare del trattamento",
        "b": [
          "Lo sviluppatore e titolare del trattamento di {{app}} è {{controller}}, sviluppatore individuale, il cui indirizzo è {{address}}. Per questioni relative alla privacy può contattare lo sviluppatore all’indirizzo {{email}} o telefonicamente al numero {{phone}}.",
          "Laddove la presente informativa utilizza i termini «noi», «ci» o «lo sviluppatore», si intende {{controller}}.",
          "Per gli utenti in Turchia, {{controller}} è il titolare del trattamento (veri sorumlusu) ai sensi della legge turca n. 6698 sulla protezione dei dati personali (KVKK). Le informazioni richieste dalla KVKK sono riportate nella presente informativa, in particolare nelle sezioni da 4 a 13."
        ]
      },
      "scope": {
        "h": "2. Ambito di applicazione",
        "b": [
          "La presente informativa si applica alle app {{app}} per iOS e Android e ai trattamenti di dati da esse avviati. Non si applica ad app, siti web o servizi di terzi che {{app}} apre o a cui rimanda (ad esempio app di mappe, YouTube, la Sua app di posta elettronica o gli app store), i quali sono disciplinati dalle rispettive informative sulla privacy."
        ]
      },
      "noAccount": {
        "h": "3. Nessun account, nessun server dello sviluppatore per i dati personali",
        "b": [
          "{{app}} non prevede account utente, accesso né registrazione. Lo sviluppatore non gestisce alcun backend che riceva, memorizzi o analizzi il Suo profilo, i Suoi allenamenti, le Sue misure corporee o la Sua posizione precisa. Le richieste di rete effettuate dall’app (descritte nella sezione 5) servono esclusivamente a scaricare contenuti oppure sono inviate ai servizi di terzi descritti di seguito."
        ]
      },
      "localData": {
        "h": "4. Dati memorizzati esclusivamente sul Suo dispositivo",
        "b": [
          "Le seguenti informazioni sono memorizzate localmente sul Suo dispositivo, nella memoria privata dell’app (un database locale e le preferenze dell’app del sistema operativo). Non vengono caricate presso lo sviluppatore:",
          [
            "Le informazioni del profilo che sceglie di inserire, quali nome o soprannome, fascia d’età, genere, altezza, peso corporeo attuale e obiettivo, obiettivi di fitness, obiettivo settimanale di allenamenti e sport preferiti.",
            "I Suoi allenamenti, gli allenamenti pianificati, i piani mensili, la cronologia degli allenamenti, i record personali, il registro del peso corporeo e le statistiche da essi derivate.",
            "Le impostazioni dell’app, quali lingua, tema, unità di misura, preferenze relative a promemoria e notifiche.",
            "I contenuti scaricati e le cache: la libreria di esercizi e allenamenti, i file di dati sugli impianti sportivi, le immagini e le cache relative alle mappe.",
            "Semplici contatori e orari utilizzati dalle funzioni pubblicitarie (ad esempio quando termina lo sblocco di 2 ore delle statistiche o di Luoghi vicini e il numero di allenamenti completati), nonché le scelte sulla privacy che ha effettuato nel messaggio di consenso descritto nella sezione 6."
          ],
          "Il peso corporeo, l’altezza e informazioni analoghe possono essere considerati dati relativi alla salute. Poiché tali informazioni restano sul Suo dispositivo, lo sviluppatore non vi ha accesso. L’inserimento delle informazioni del profilo è facoltativo e non è previsto da obblighi di legge o contrattuali; se non le fornisce, alcune funzioni personalizzate, come il monitoraggio degli obiettivi, potrebbero essere limitate.",
          "Può cancellare i dati locali in qualsiasi momento tramite le opzioni di ripristino e di cancellazione della cronologia nella schermata Profilo dell’app, oppure eliminando l’app. A seconda delle impostazioni del Suo sistema operativo, i dati dell’app possono essere inclusi anche nei backup del dispositivo o nel cloud (ad esempio iCloud o i backup di Google), che sono controllati da Lei e dal fornitore della Sua piattaforma. Su Android l’app consente il backup automatico del sistema operativo, per cui i dati dell’app (comprese le registrazioni del peso corporeo) possono essere inclusi nel Suo backup Google se il backup è attivato nelle impostazioni del dispositivo."
        ]
      },
      "network": {
        "h": "5. Richieste di rete e servizi di terzi",
        "b": [
          "Come qualsiasi richiesta via Internet, le richieste elencate di seguito rivelano necessariamente l’indirizzo IP del Suo dispositivo e informazioni tecniche standard (quali l’ora della richiesta e informazioni di base sul client) al server che le riceve. L’app invia quanto segue:",
          [
            "Aggiornamenti dei contenuti: l’app scarica gli aggiornamenti di esercizi, allenamenti e piani di allenamento tramite un servizio di Cloudflare che inoltra la richiesta a Google, dove i contenuti sono gestiti. Oltre ai dati tecnici descritti sopra, che solo Cloudflare riceve dal Suo dispositivo, queste richieste contengono soltanto i numeri di versione dei contenuti e un identificativo dell’app.",
            "Strutture sportive nelle vicinanze: i dati sulle strutture ricavati da OpenStreetMap, relativi a 54 Paesi, sono forniti come pacchetti compressi di dati cartografici tramite la rete di distribuzione dei contenuti di Cloudflare. Il Suo dispositivo determina localmente quale pacchetto regionale è necessario, senza inviare le Sue coordinate GPS esatte; il nome del pacchetto regionale richiesto può tuttavia indicare la zona approssimativa della ricerca.",
            "Visualizzazione della mappa: le immagini della mappa vengono caricate dai tile server di OpenStreetMap (tile.openstreetmap.org) per l’area mostrata sullo schermo, il che rivela al tile server l’area della mappa visualizzata.",
            "Indirizzi degli impianti: per mostrare l’indirizzo di un impianto selezionato, l’app invia le coordinate di tale impianto (non la Sua posizione) e la lingua dell’app al servizio di geocodifica Nominatim della OpenStreetMap Foundation.",
            "Contenuti multimediali degli esercizi: quando apre un esercizio con un video, il player YouTube integrato e la relativa immagine di anteprima vengono caricati dai server di Google (youtube.com, img.youtube.com), anche se non avvia il video. In questo modo il Suo indirizzo IP e le informazioni sul dispositivo vengono resi noti a Google/YouTube (Google Ireland Limited / Google LLC), che può impostare o leggere identificativi secondo la propria informativa sulla privacy. Alcune immagini degli esercizi possono essere caricate anche da altri host di immagini indicati nella libreria degli esercizi.",
            "Pubblicità e abbonamenti: si vedano le sezioni 6 e 7."
          ],
          "Come la maggior parte dei servizi online, Cloudflare (che riceve queste richieste direttamente dal Suo dispositivo) e Google (che riceve solo le richieste di contenuti inoltrate da Cloudflare) trattano i dati tecnici delle richieste che ricevono per fornire i contenuti e proteggere il servizio dagli abusi, e possono conservarli per un periodo limitato nei loro normali registri di server e di sicurezza secondo le proprie informative sulla privacy. Lo sviluppatore utilizza tali informazioni solo per gestire e proteggere il servizio e non per identificarLa o creare profili.",
          "Le seguenti azioni avvengono solo quando è Lei ad avviarle e passano il controllo a un’altra app: l’apertura delle indicazioni stradali trasmette la destinazione ad Apple Mappe (Apple Maps) o a Google Maps; l’aggiunta di un allenamento pianificato al calendario apre l’editor del calendario di sistema su iOS o Google Calendar su Android; l’invio di un feedback o di una segnalazione di bug apre la Sua app di posta elettronica con un messaggio precompilato (si veda la sezione 9)."
        ]
      },
      "ads": {
        "h": "6. Pubblicità e consenso",
        "b": [
          "La versione gratuita di {{app}} mostra annunci: annunci con premio, che sbloccano la schermata delle statistiche o Luoghi vicini per 2 ore ciascuno, e occasionali annunci a schermo intero dopo alcuni allenamenti completati. Gli annunci sono forniti da Google AdMob (Google Ireland Limited / Google LLC).",
          "Google agisce sotto la propria responsabilità e può raccogliere e trattare informazioni sul dispositivo e sull’utilizzo, quali indirizzo IP, identificativo pubblicitario (su Android, l’ID pubblicità di Google), informazioni sul dispositivo e sul sistema operativo, dati di interazione con l’app e con gli annunci, posizione approssimativa ricavata dall’indirizzo IP e dati diagnostici, al fine di pubblicare, misurare e, ove consentito, personalizzare gli annunci, nonché di prevenire le frodi.",
          "Consenso: prima di richiedere qualsiasi annuncio, l’app utilizza la User Messaging Platform (UMP) di Google, una soluzione di gestione del consenso certificata nell’ambito dell’IAB Transparency and Consent Framework, per stabilire se è richiesto il Suo consenso. Questo controllo viene sempre eseguito e non viene saltato a causa delle impostazioni di lingua o di area geografica del Suo dispositivo. Dove il consenso è richiesto (attualmente in particolare nel SEE, nel Regno Unito e in Svizzera), viene mostrato un messaggio di consenso e gli annunci vengono richiesti solo in base alle Sue scelte; se non acconsente alla pubblicità personalizzata, Google può mostrare annunci non personalizzati o limitati, e se le Sue scelte non consentono alcuna richiesta di annunci, non viene richiesto alcun annuncio. Altrove non viene mostrato alcun messaggio di consenso, salvo ove richiesto dalla legge. Senza consenso non Le vengono mostrati annunci; le statistiche e Luoghi vicini restano allora disponibili con un abbonamento FIWO Coffee (vedere sotto), mentre gli allenamenti, la libreria degli esercizi e la cronologia degli allenamenti restano sempre gratuiti. Se la regione del Suo dispositivo è impostata sulla Turchia, l’app richiede a Google solo annunci non personalizzati, per cui non è necessario il Suo consenso alla pubblicità personalizzata (comportamentale); Google può comunque utilizzare dati limitati, come l’indirizzo IP, per pubblicare e misurare gli annunci e prevenire le frodi.",
          "{{app}} non mostra la richiesta App Tracking Transparency di Apple e non richiede l’accesso all’identificativo pubblicitario di iOS (IDFA).",
          "Come modificare le Sue scelte: può reimpostare il Suo ID pubblicità o disattivare la personalizzazione degli annunci nelle impostazioni del dispositivo (Android: Impostazioni > Google > Annunci oppure Privacy > Annunci; iOS: Impostazioni > Privacy e sicurezza > Pubblicità Apple). Se nella Sua area è richiesto il consenso, la schermata Profilo dell’app offre l’impostazione «Opzioni privacy», dove può rivedere o modificare il Suo consenso in qualsiasi momento. Può anche contattarci all’indirizzo {{email}}.",
          "Statistiche e Luoghi vicini: queste due funzioni vengono sbloccate da un abbonamento FIWO Coffee attivo oppure, per 2 ore ciascuna, guardando fino alla fine un annuncio con premio (ove richiesto, dopo aver acconsentito alla pubblicità). Se chiude un annuncio con premio prima che termini, la funzione resta bloccata. Se non ha acconsentito alla pubblicità, l’app offre invece FIWO Coffee e può modificare la Sua scelta in qualsiasi momento nelle opzioni privacy; rifiutare il consenso o chiudere un annuncio non dà mai accesso gratuito. Solo se nessun annuncio può essere mostrato per motivi tecnici (ad esempio perché è offline o non è disponibile alcun annuncio) e in quel momento non è possibile acquistare nemmeno FIWO Coffee, l’app apre la funzione gratuitamente per 2 ore, al massimo 4 volte per installazione. Gli allenamenti, la libreria degli esercizi e la cronologia degli allenamenti non vengono mai bloccati.",
          "Fornitori specifici per area geografica: l’app contiene predisposizioni per una possibile futura versione per la Russia che utilizzerebbe Yandex Mobile Ads (YANDEX LLC) per la pubblicità e RuStore per i pagamenti. Attualmente questi fornitori non sono attivi in nessuna versione dell’app e non viene loro inviato alcun dato. Se l’area geografica del Suo dispositivo è impostata sulla Russia, l’app non utilizza Google AdMob ed è predisposta per utilizzare invece Yandex Mobile Ads; finché non sono configurate unità pubblicitarie Yandex, come avviene attualmente, non vengono mostrati annunci e non vengono inviati dati a Yandex. Prima della loro attivazione la presente informativa sarà aggiornata e il controllo del consenso descritto sopra si applicherà anche a loro.",
          "Ulteriori informazioni: norme di Google sull’utilizzo dei dati provenienti dalle app dei partner (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. Acquisti in-app e abbonamenti",
        "b": [
          "{{app}} offre FIWO Coffee, un abbonamento facoltativo a rinnovo automatico che rimuove la pubblicità e sblocca le statistiche e Luoghi vicini. Si applica quanto segue:",
          [
            "I pagamenti sono elaborati esclusivamente dallo store di app che utilizza: Apple (App Store), Google (Google Play) oppure, in una possibile futura versione per la Russia, RuStore. Lo sviluppatore non riceve né conserva mai i dati della Sua carta di pagamento.",
            "Lo stato dell’abbonamento è gestito tramite RevenueCat, Inc. Poiché {{app}} non prevede account utente, RevenueCat riceve un identificativo anonimo generato per la Sua installazione (non il Suo nome né il Suo indirizzo e-mail), le informazioni su acquisti e transazioni provenienti dallo store e informazioni di base sul dispositivo e sull’app, per verificare i diritti di accesso e ripristinare gli acquisti.",
            "{{app}} non conserva in modo permanente lo stato del Suo abbonamento; questo viene verificato presso tali servizi. Il componente per gli abbonamenti integrato nell’app può conservare una copia locale temporanea dell’ultimo stato, ad esempio affinché l’app funzioni anche offline.",
            "Nuovo dispositivo o reinstallazione: l’identificativo anonimo cambia quando reinstalla l’app o cambia dispositivo. Per recuperare un abbonamento esistente, utilizzi lo stesso account App Store, Google Play (o RuStore) usato per l’acquisto e tocchi «Ripristina acquisti» nell’app. Al momento del ripristino, RevenueCat collega l’acquisto effettuato nello store al nuovo identificativo anonimo di quell’installazione.",
            "Disdette e rimborsi sono gestiti tramite lo store interessato (vedere la sezione 9 delle Condizioni d’uso)."
          ]
        ]
      },
      "permissions": {
        "h": "8. Autorizzazioni del dispositivo",
        "b": [
          "L’app richiede esclusivamente le seguenti autorizzazioni e solo per le finalità descritte. Può negare o revocare qualsiasi autorizzazione facoltativa nelle impostazioni del dispositivo; in tal caso la relativa funzione non sarà disponibile.",
          [
            "Posizione (Android: posizione approssimativa e precisa; iOS: posizione durante l’utilizzo dell’app): utilizzata sul Suo dispositivo per trovare impianti sportivi nelle vicinanze e mostrare la Sua posizione sulla mappa. La posizione non viene raccolta in background e non viene inviata allo sviluppatore.",
            "Notifiche: utilizzate per mostrare promemoria di allenamento e notifiche dei piani programmati localmente sul dispositivo. Non viene utilizzato alcun server di notifiche push.",
            "Programmazione dei promemoria: consente ai promemoria programmati localmente di attivarsi puntualmente, di essere ripristinati dopo il riavvio del dispositivo e di vibrare all’arrivo.",
            "Calendario (iOS: accesso al calendario): utilizzato solo quando sceglie di aggiungere un allenamento pianificato al Suo calendario tramite l’editor del calendario di sistema.",
            "Contatti (iOS): l’editor degli eventi del calendario di iOS può suggerire contatti e luoghi mentre modifica un evento. {{app}} di per sé non legge, non memorizza né trasmette i Suoi contatti.",
            "Accesso a internet: necessario per le funzioni di rete descritte nella sezione 5.",
            "ID pubblicità (Android): consente a Google, come descritto nella sezione 6, di utilizzare l’ID pubblicità di Google, nel rispetto delle impostazioni del dispositivo e delle scelte di consenso."
          ]
        ]
      },
      "support": {
        "h": "9. E-mail di assistenza e di feedback",
        "b": [
          "Se sceglie di inviare un feedback, una segnalazione di bug o una correzione relativa a un impianto, l’app apre la Sua app di posta elettronica con un messaggio precompilato. Prima dell’invio può visualizzare e modificare tutto il suo contenuto: il Suo messaggio e dettagli tecnici quali piattaforma, versione del sistema operativo, versione e numero di build dell’app, lingua dell’app, ora locale e dimensioni dello schermo e, per le segnalazioni relative agli impianti, il nome e le coordinate dell’impianto. Nulla viene inviato se non è Lei stesso a inviare l’e-mail.",
          "Utilizziamo tali e-mail esclusivamente per risponderLe e per migliorare l’app, e le conserviamo solo per il tempo necessario a tale scopo. Il Suo fornitore di posta elettronica tratta il messaggio secondo i propri termini."
        ]
      },
      "legalBases": {
        "h": "10. Basi giuridiche (SEE / Regno Unito / Turchia)",
        "b": [
          "Ove si applichi il Regolamento generale sulla protezione dei dati (GDPR) o lo UK GDPR, i trattamenti sopra descritti si fondano su:",
          [
            "esecuzione di un contratto (art. 6, par. 1, lett. b) GDPR): fornitura delle funzioni dell’app da Lei utilizzate, quali il download dei contenuti e dei dati sugli impianti;",
            "legittimo interesse (art. 6, par. 1, lett. f) GDPR): gestione, protezione e miglioramento dell’app e offerta di una versione gratuita finanziata dalla pubblicità, qualora i Suoi interessi non prevalgano su tali interessi;",
            "Consenso (art. 6, par. 1, lett. a) GDPR e norme applicabili in materia di e-privacy): pubblicità personalizzata e archiviazione di informazioni sul Suo dispositivo o accesso alle stesse a fini pubblicitari, come raccolto tramite il messaggio di consenso UMP. Può revocare il consenso in qualsiasi momento, senza pregiudicare la liceità del trattamento effettuato prima della revoca. Le autorizzazioni del dispositivo, come la posizione, sono richieste dal Suo sistema operativo; i relativi dati sono trattati solo sul Suo dispositivo;",
            "obblighi di legge (art. 6, par. 1, lett. c) GDPR), ove applicabile."
          ],
          "Ove si applichi la KVKK turca, i dati personali sono raccolti in forma elettronica, con mezzi automatizzati, tramite l’app e i servizi descritti nelle sezioni da 5 a 7, per le finalità descritte nella presente informativa. Sono trattati sulle basi giuridiche dell’articolo 5, comma 2, della KVKK: il trattamento è direttamente connesso alla conclusione o all’esecuzione di un contratto (fornitura delle funzioni dell’app) oppure è necessario per i legittimi interessi del titolare (gestione, sicurezza e finanziamento dell’app tramite pubblicità), purché non pregiudichi i Suoi diritti e libertà fondamentali. Gli utenti la cui regione del dispositivo è la Turchia ricevono per impostazione predefinita solo annunci non personalizzati (vedere la sezione 6); non viene quindi utilizzata pubblicità basata su un profilo personale né viene richiesto un consenso esplicito a tal fine. Ove sia richiesto il consenso esplicito per qualsiasi altro trattamento, esso viene richiesto separatamente dalla presente informativa e può essere revocato in qualsiasi momento."
        ]
      },
      "transfers": {
        "h": "11. Trasferimenti internazionali",
        "b": [
          "I fornitori terzi menzionati nella presente informativa (come Google, Cloudflare, la OpenStreetMap Foundation e RevenueCat) possono trattare dati al di fuori del Suo Paese, in particolare negli Stati Uniti, nell’Unione europea e nel Regno Unito. Ove si applichi il GDPR o il GDPR del Regno Unito, tali trasferimenti si basano su garanzie adeguate, come decisioni di adeguatezza o le clausole contrattuali tipo della Commissione europea, come descritto nella documentazione dei fornitori stessi.",
          "Per gli utenti in Turchia: i servizi elencati nelle sezioni da 5 a 7 sono forniti da fornitori stabiliti all’estero (in particolare negli Stati Uniti, nell’UE e nel Regno Unito). Quando i dati vengono inviati dal Suo dispositivo direttamente a fornitori che agiscono come titolari autonomi (come Google per la pubblicità e YouTube, o la OpenStreetMap Foundation), tali fornitori sono responsabili del trasferimento secondo le proprie condizioni. Quando trasferiamo dati personali all’estero in qualità di titolare, lo facciamo solo in conformità all’articolo 9 della KVKK: sulla base di una decisione di adeguatezza, di garanzie adeguate (come contratti tipo notificati all’Autorità per la protezione dei dati personali entro cinque giorni lavorativi dalla firma) oppure, per i trasferimenti occasionali, di una delle eccezioni dell’articolo 9, comma 6.",
          "Se i fornitori specifici per area geografica menzionati nella sezione 6 verranno attivati in una versione futura, i dati potranno essere trattati anche in Russia; la presente informativa sarà aggiornata prima che ciò avvenga."
        ]
      },
      "retention": {
        "h": "12. Conservazione",
        "b": [
          "I dati memorizzati sul Suo dispositivo vi restano finché non li cancella nell’app o non disinstalla l’app. Lo sviluppatore non ne conserva copie. Le e-mail di assistenza sono conservate solo per il tempo necessario a gestire la Sua richiesta. I dati trattati da fornitori terzi sono conservati secondo le rispettive politiche. I registri tecnici delle richieste dei fornitori di infrastruttura come Cloudflare e Google sono conservati solo per i periodi limitati stabiliti dalle loro informative."
        ]
      },
      "gdprRights": {
        "h": "13. I Suoi diritti (SEE, Regno Unito, Svizzera e Turchia)",
        "b": [
          "Alle condizioni previste dalla legge applicabile, Lei ha il diritto di:",
          [
            "accedere ai dati personali che La riguardano in nostro possesso;",
            "ottenere la rettifica dei dati inesatti;",
            "ottenere la cancellazione dei Suoi dati;",
            "ottenere la limitazione del trattamento;",
            "ricevere i Suoi dati in un formato strutturato, di uso comune e leggibile da dispositivo automatico (portabilità dei dati);",
            "opporsi al trattamento basato sul legittimo interesse, compresa la profilazione;",
            "revocare il consenso in qualsiasi momento;",
            "proporre reclamo a un’autorità di controllo per la protezione dei dati, in particolare nel paese in cui risiede abitualmente, lavora oppure in cui si è verificata la presunta violazione."
          ],
          "Poiché i dati della Sua app restano sul Suo dispositivo, può esercitare la maggior parte di tali diritti direttamente nell’app (visualizzazione, modifica, ripristino o cancellazione). Per qualsiasi altra richiesta, ci contatti all’indirizzo {{email}}. Per i dati trattati dai fornitori di pubblicità o dagli store, può anche rivolgersi direttamente a tali fornitori. Non adottiamo decisioni basate unicamente sul trattamento automatizzato, compresa la profilazione, che producano effetti giuridici che La riguardano o che incidano in modo analogo significativamente sulla Sua persona.",
          "Se si trova in Turchia, dispone dei diritti previsti dall’articolo 11 della KVKK: sapere se i Suoi dati personali sono trattati e richiedere informazioni al riguardo; conoscere la finalità del trattamento e se i dati sono utilizzati in modo conforme; conoscere i terzi a cui i Suoi dati personali sono trasferiti in Turchia o all’estero; chiedere la rettifica dei dati incompleti o inesatti e la loro cancellazione o distruzione, nonché che i terzi ne siano informati; opporsi a un risultato a Lei sfavorevole derivante esclusivamente da un’analisi automatizzata; e chiedere il risarcimento del danno causato da un trattamento illecito. Per esercitare questi diritti, invii la Sua richiesta in lingua turca a {{email}} o per iscritto a {{address}}, indicando nome e cognome, il numero di identità della Repubblica di Turchia (per i cittadini turchi) oppure la cittadinanza e il numero di passaporto o documento d’identità (per gli stranieri), l’indirizzo o l’indirizzo e-mail per le comunicazioni e l’oggetto della richiesta. Potremo chiederLe informazioni per verificare la Sua identità. Risponderemo il prima possibile e al più tardi entro 30 giorni, gratuitamente; se la risposta comporta un costo aggiuntivo, può essere addebitata una tariffa secondo il tariffario stabilito dal Consiglio per la protezione dei dati personali. Se la Sua richiesta viene respinta, la risposta è insufficiente o non rispondiamo nei termini, può presentare un reclamo al Consiglio turco per la protezione dei dati personali (Kişisel Verileri Koruma Kurulu) entro 30 giorni dalla conoscenza della nostra risposta e, in ogni caso, entro 60 giorni dalla Sua richiesta."
        ]
      },
      "ccpa": {
        "h": "14. Avviso per i residenti in California e in altri Stati degli USA (CCPA/CPRA)",
        "b": [
          "Nei 12 mesi precedenti, tramite gli SDK pubblicitari integrati nell’app, le seguenti categorie di informazioni personali possono essere state raccolte dai nostri partner pubblicitari: identificativi (quali ID pubblicità e indirizzo IP), informazioni sull’attività su Internet o su altre reti elettroniche (quali le interazioni con gli annunci) e geolocalizzazione approssimativa ricavata dall’indirizzo IP. I dati del profilo, degli allenamenti e della posizione precisa restano sul Suo dispositivo e non sono raccolti da noi.",
          "Non vendiamo informazioni personali in cambio di denaro. L’utilizzo della pubblicità personalizzata può tuttavia essere considerato una «condivisione» (sharing) ai fini della pubblicità comportamentale cross-context o una «vendita» (sale) ai sensi di alcune leggi statali degli USA. Può esercitare il diritto di opt-out disattivando la personalizzazione degli annunci oppure cancellando o reimpostando il Suo ID pubblicità nelle impostazioni del dispositivo, come descritto nella sezione 6, oppure contattandoci all’indirizzo {{email}}.",
          "Non vendiamo né condividiamo consapevolmente informazioni personali di consumatori di età inferiore a 16 anni. Non utilizziamo né divulghiamo informazioni personali sensibili per finalità che darebbero luogo a un diritto di limitazione. Ha il diritto di conoscere, accedere, rettificare e cancellare le informazioni personali e il diritto di non essere discriminato per l’esercizio dei Suoi diritti. Le richieste possono essere inviate a {{email}}; verificheremo le richieste con modalità adeguate alle informazioni interessate."
        ]
      },
      "children": {
        "h": "15. Minori",
        "b": [
          "{{app}} è destinata a utenti di età pari o superiore a 13 anni. Nel SEE e in altre giurisdizioni che stabiliscono un’età più elevata per il consenso digitale, deve avere almeno 16 anni (o l’età minima prevista nel Suo paese) oppure disporre dell’autorizzazione di un genitore o tutore legale. L’app non è rivolta ai minori e non raccogliamo consapevolmente dati personali di minori. Se ritiene che un minore abbia fornito dati personali, ci contatti all’indirizzo {{email}}."
        ]
      },
      "security": {
        "h": "16. Sicurezza",
        "b": [
          "L’app utilizza connessioni HTTPS crittografate per le proprie richieste di rete e conserva i dati dell’app nella memoria privata dell’app, protetta dal Suo sistema operativo. Nessun metodo di archiviazione o trasmissione è completamente sicuro; La invitiamo a proteggere il Suo dispositivo con un blocco schermo e a mantenerne aggiornato il software."
        ]
      },
      "changes": {
        "h": "17. Modifiche alla presente informativa",
        "b": [
          "Possiamo aggiornare la presente informativa quando cambiano l’app o i requisiti di legge. Ogni aggiornamento è pubblicato in questa pagina con una data di efficacia aggiornata; La invitiamo quindi a consultarla periodicamente."
        ]
      },
      "contact": {
        "h": "18. Contatti",
        "b": [
          "Per qualsiasi domanda sulla presente informativa o sui Suoi dati, contatti {{controller}} all’indirizzo {{email}} o telefonicamente al numero {{phone}}. Indirizzo postale: {{address}}."
        ]
      },
      "language": {
        "h": "19. Lingua prevalente",
        "b": [
          "La presente informativa è disponibile in più lingue. In caso di discrepanza o incoerenza tra la versione inglese e una traduzione, prevale la versione inglese, che è giuridicamente vincolante. Per gli utenti in Turchia, per le informazioni richieste dalla KVKK e dalla normativa turca a tutela dei consumatori prevale la versione in lingua turca."
        ]
      }
    }
  },
  "terms": {
    "title": "Termini di utilizzo",
    "lead": "I presenti Termini di utilizzo («Termini») disciplinano l’utilizzo dell’applicazione mobile {{app}} (distribuita negli store di applicazioni con il nome «{{storeTitle}}», di seguito denominata «{{app}}»). Scaricando, installando o utilizzando {{app}}, Lei accetta i presenti Termini. Se non li accetta, non utilizzi l’app.",
    "sections": {
      "provider": {
        "h": "1. Fornitore",
        "b": [
          "{{app}} è fornita da {{controller}}, sviluppatore individuale («noi»), il cui indirizzo è {{address}}. Contatti: {{email}} o telefonicamente al numero {{phone}}."
        ]
      },
      "eligibility": {
        "h": "2. Requisiti di età",
        "b": [
          "Per utilizzare {{app}} deve avere almeno 13 anni. Nel SEE e in altre giurisdizioni che stabiliscono un’età più elevata per il consenso digitale, deve avere almeno 16 anni (o l’età minima prevista nel Suo paese) oppure utilizzare l’app con l’autorizzazione di un genitore o tutore legale."
        ]
      },
      "license": {
        "h": "3. Licenza",
        "b": [
          "Nel rispetto dei presenti Termini, Le concediamo una licenza personale, limitata, non esclusiva, non trasferibile e revocabile per installare e utilizzare {{app}} sui dispositivi di Sua proprietà o sotto il Suo controllo, per uso privato e non commerciale, in conformità alle regole di utilizzo dell’app store da cui l’ha ottenuta."
        ]
      },
      "health": {
        "h": "4. Avvertenza su salute e sicurezza",
        "b": [
          "{{app}} fornisce contenuti generici di fitness, quali esercizi, allenamenti, piani di allenamento e monitoraggio del peso corporeo, a solo scopo informativo. Non costituiscono un parere medico e non sostituiscono il consulto di un medico o di un altro professionista qualificato. L’app non è destinata a diagnosticare, trattare, curare o prevenire alcuna malattia o condizione medica e il suo utilizzo non crea alcun rapporto medico-paziente o allenatore-cliente.",
          [
            "Consulti un medico prima di iniziare qualsiasi programma di esercizio, in particolare se è in gravidanza, se ha una patologia, un infortunio o una disabilità, o se non si allena da molto tempo.",
            "Interrompa immediatamente l’esercizio e chieda assistenza medica se avverte dolore, capogiri, mancanza di respiro o qualsiasi altro malessere.",
            "Scelga esercizi, intensità e carichi adatti alle Sue capacità e utilizzi attrezzature adeguate e un ambiente sicuro.",
            "I valori mostrati nell’app (quali stime delle calorie, indice di massa corporea o statistiche sui progressi) sono approssimativi."
          ],
          "Lei si allena a proprio rischio. Fatto salvo quanto previsto dalla sezione 13 e nella misura consentita dalla legge, non siamo responsabili di lesioni o problemi di salute derivanti dall’utilizzo dei contenuti."
        ]
      },
      "data": {
        "h": "5. I Suoi dati e i backup",
        "b": [
          "Il Suo profilo, i Suoi allenamenti e la Sua cronologia sono memorizzati esclusivamente sul Suo dispositivo (si veda l’Informativa sulla privacy). Non ne deteniamo alcuna copia e non possiamo ripristinare dati persi a seguito di cancellazione, smarrimento del dispositivo, reinstallazione dell’app o eventi analoghi. Lei è responsabile dei backup del Suo dispositivo.",
          "Ciò non vale per FIWO Coffee: un abbonamento esistente può essere ripristinato su un nuovo dispositivo o dopo la reinstallazione dell’app toccando «Ripristina acquisti» con lo stesso account dello store (vedere la sezione 9)."
        ]
      },
      "facilities": {
        "h": "6. Impianti sportivi nelle vicinanze e mappe",
        "b": [
          "Le informazioni sugli impianti si basano sui dati di OpenStreetMap (© contributori di OpenStreetMap, disponibili con licenza Open Database License) e possono essere incomplete, non aggiornate o inesatte. Gli impianti mostrati sono gestiti da terzi; non li raccomandiamo e non siamo responsabili della loro disponibilità, dei loro orari di apertura, dei prezzi, della sicurezza o dei servizi offerti. Verifichi le informazioni sul posto e rispetti il codice della strada quando utilizza le indicazioni stradali. I dati cartografici e le indicazioni stradali nelle app di mappe di terzi sono forniti da tali app.",
          "Dati della mappa e degli impianti sportivi: © contributori di OpenStreetMap, disponibili con licenza Open Database License (ODbL). I dettagli su licenza e attribuzione sono riportati nella pagina sul copyright di OpenStreetMap (https://www.openstreetmap.org/copyright)."
        ]
      },
      "thirdParty": {
        "h": "7. Contenuti e servizi di terzi",
        "b": [
          "L’app incorpora contenuti e servizi di terzi o vi rimanda, quali video di YouTube, app di mappe, app di calendario e di posta elettronica, reti pubblicitarie e app store. Il loro utilizzo è soggetto ai termini e alle informative sulla privacy dei rispettivi terzi, e non siamo responsabili del loro contenuto né della loro disponibilità."
        ]
      },
      "ads": {
        "h": "8. Pubblicità",
        "b": [
          "La versione gratuita di {{app}} è sostenuta dalla pubblicità, come descritto nell’Informativa sulla privacy. La schermata delle statistiche e Luoghi vicini vengono sbloccati da un abbonamento FIWO Coffee attivo oppure, per 2 ore ciascuno, guardando fino alla fine un annuncio con premio; il premio viene concesso solo se l’annuncio è stato guardato come richiesto dal fornitore di annunci e, se lo chiude prima, la funzione resta bloccata. La disponibilità degli annunci dipende dal fornitore di annunci e non è garantita. Se non ha acconsentito alla pubblicità, la funzione resta disponibile tramite FIWO Coffee e può modificare la Sua scelta in qualsiasi momento nelle opzioni privacy; rifiutare il consenso non dà accesso gratuito. Se nessun annuncio può essere mostrato per motivi tecnici (ad esempio perché è offline o non è disponibile alcun annuncio) e in quel momento non è possibile acquistare nemmeno FIWO Coffee, la funzione viene aperta gratuitamente per 2 ore, al massimo 4 volte per installazione. Gli allenamenti, la libreria degli esercizi e la cronologia degli allenamenti sono sempre disponibili gratuitamente."
        ]
      },
      "subscriptions": {
        "h": "9. Abbonamenti",
        "b": [
          "{{app}} offre FIWO Coffee, un abbonamento facoltativo a rinnovo automatico che rimuove la pubblicità e sblocca le statistiche e Luoghi vicini. È disponibile in due varianti: mensile (FIWO Coffee Monthly, si rinnova ogni mese) e annuale (FIWO Coffee Annual, si rinnova ogni anno). Oltre alle condizioni dello store, si applica quanto segue:",
          [
            "Gli acquisti sono effettuati e addebitati tramite il Suo account Apple App Store o Google Play (oppure, in una possibile futura versione per la Russia, il Suo account RuStore). Prezzi, durata dell’abbonamento e funzionalità sono indicati prima dell’acquisto. Sull’App Store, il pagamento viene addebitato sul Suo account Apple ID al momento della conferma dell’acquisto.",
            "Gli abbonamenti si rinnovano automaticamente alla fine di ogni periodo fino alla disdetta. App Store: l’abbonamento si rinnova salvo disdetta almeno 24 ore prima della fine del periodo in corso e il rinnovo viene addebitato sul Suo account entro le 24 ore precedenti la fine di tale periodo. Google Play: per evitare il rinnovo successivo, disdica prima della fine del periodo in corso (la data di rinnovo è indicata nei Suoi abbonamenti di Google Play); il rinnovo viene addebitato secondo le regole di Google Play.",
            "Può disdire l’abbonamento in qualsiasi momento nelle impostazioni del Suo account dello store; il rinnovo si interrompe e l’accesso prosegue fino alla fine del periodo pagato. Su iOS, dopo l’acquisto può gestire l’abbonamento e disattivare il rinnovo automatico nelle impostazioni del Suo account Apple ID (App Store). Su Android può gestire o disdire l’abbonamento nell’app Google Play: Google Play > Pagamenti e abbonamenti > Abbonamenti.",
            "Se è offerta una prova gratuita, l’eventuale parte non utilizzata del periodo di prova decade con l’acquisto di un abbonamento.",
            "{{app}} non prevede account utente. Per utilizzare un abbonamento esistente su un nuovo dispositivo o dopo la reinstallazione dell’app, acceda con lo stesso account dello store usato per l’acquisto e tocchi «Ripristina acquisti» nell’app. Gli abbonamenti non possono essere trasferiti tra account dello store diversi.",
            "Consumatori in Turchia: ai sensi del Regolamento turco sui contratti a distanza, il diritto di recesso non si applica ai servizi prestati istantaneamente in forma elettronica né ai beni immateriali consegnati istantaneamente, una volta iniziata l’esecuzione con il Suo consenso.",
            "I rimborsi si richiedono tramite lo store interessato secondo le sue regole; può anche contattarci all’indirizzo {{email}} e La aiuteremo nella misura consentita dallo store.",
            "Restano salvi i diritti previsti dalla legge, compreso il diritto di recesso dei consumatori ove applicabile."
          ]
        ]
      },
      "conduct": {
        "h": "10. Uso consentito",
        "b": [
          "Lei si impegna a non:",
          [
            "copiare, modificare, distribuire, vendere o noleggiare l’app o i suoi contenuti, salvo nei limiti consentiti dalla legge;",
            "decompilare, sottoporre a reverse engineering o tentare di estrarre il codice sorgente dell’app, salvo ove consentito da norme di legge inderogabili;",
            "accedere ai server di contenuti o ai file di dati dell’app, scaricarli in massa o utilizzarli in modo improprio, se non attraverso il normale utilizzo dell’app;",
            "interferire con le funzioni di sicurezza, pubblicità o gestione delle licenze dell’app o eluderle;",
            "utilizzare l’app per qualsiasi finalità illecita."
          ]
        ]
      },
      "ip": {
        "h": "11. Proprietà intellettuale",
        "b": [
          "L’app, il suo design, i testi, la grafica, le illustrazioni, i programmi di allenamento e gli altri contenuti sono di proprietà dello sviluppatore o dei suoi licenzianti e sono tutelati dalle leggi sulla proprietà intellettuale. I contenuti di terzi (quali i dati di OpenStreetMap e i video di YouTube) restano di proprietà dei rispettivi titolari. Nessuna disposizione dei presenti Termini Le trasferisce alcun diritto di proprietà."
        ]
      },
      "warranty": {
        "h": "12. Disponibilità ed esclusione di garanzie",
        "b": [
          "L’app è fornita «così com’è» e «come disponibile». Nella misura consentita dalla legge, non garantiamo che l’app o i suoi contenuti siano ininterrotti, privi di errori, accurati o idonei a uno scopo particolare. Le funzioni possono essere modificate, sospese o interrotte in qualsiasi momento. Ciò non pregiudica i Suoi diritti di legge in quanto consumatore, compresa la garanzia legale di conformità per i contenuti digitali."
        ]
      },
      "liability": {
        "h": "13. Limitazione di responsabilità",
        "b": [
          "Nella misura consentita dalla legge, non siamo responsabili di danni indiretti, incidentali, speciali o consequenziali, né della perdita di dati, profitti o avviamento derivante dall’utilizzo o dall’impossibilità di utilizzare l’app. Nessuna disposizione dei presenti Termini limita la responsabilità per dolo, colpa grave, lesioni alla vita, all’integrità fisica o alla salute, né qualsiasi responsabilità che non possa essere limitata o esclusa ai sensi della legge applicabile, e nessuna disposizione pregiudica i Suoi diritti inderogabili in qualità di consumatore."
        ]
      },
      "apple": {
        "h": "14. Termini aggiuntivi per l’Apple App Store",
        "b": [
          "Se ha ottenuto {{app}} dall’Apple App Store: i presenti Termini sono conclusi esclusivamente tra Lei e lo sviluppatore, e non con Apple Inc. («Apple»). Apple non è responsabile dell’app né dei suoi contenuti, non ha alcun obbligo di fornire manutenzione o assistenza e, nella misura massima consentita dalla legge, non ha alcun altro obbligo di garanzia; se l’app non è conforme a una garanzia applicabile, può informarne Apple, e Apple Le rimborserà l’eventuale prezzo di acquisto. Apple non è responsabile della gestione di eventuali reclami relativi all’app, inclusi reclami per responsabilità da prodotto, reclami relativi alla non conformità dell’app a requisiti legali o normativi, reclami in materia di tutela dei consumatori o reclami per violazione della proprietà intellettuale. Lei conferma di non trovarsi in un paese soggetto a embargo da parte del governo degli Stati Uniti o designato come paese «che sostiene il terrorismo» e di non essere incluso in alcun elenco del governo degli Stati Uniti di soggetti vietati o sottoposti a restrizioni. Apple e le sue controllate sono terzi beneficiari dei presenti Termini e possono farli valere nei Suoi confronti. L’utilizzo dell’app è inoltre soggetto al Contratto di licenza con l’utente finale per le applicazioni concesse in licenza di Apple (Licensed Application End User License Agreement), salvo quanto diversamente previsto dai presenti Termini."
        ]
      },
      "termination": {
        "h": "15. Cessazione",
        "b": [
          "Può smettere di utilizzare l’app in qualsiasi momento eliminandola. Possiamo sospendere o revocare la Sua licenza in caso di violazione sostanziale dei presenti Termini. Le disposizioni che per loro natura sono destinate a sopravvivere alla cessazione restano in vigore."
        ]
      },
      "changes": {
        "h": "16. Modifiche ai presenti Termini",
        "b": [
          "Possiamo aggiornare le presenti Condizioni quando cambiano l’app o i requisiti di legge. Ogni aggiornamento è pubblicato in questa pagina con una data di efficacia aggiornata. Se non è d’accordo con un aggiornamento, può smettere di utilizzare l’app e, se del caso, disdire l’abbonamento prima che la modifica Le si applichi; l’uso continuato dopo la data di efficacia comporta l’accettazione delle Condizioni aggiornate."
        ]
      },
      "law": {
        "h": "17. Legge applicabile e controversie",
        "b": [
          "I presenti Termini sono disciplinati dalla legge della Repubblica di Türkiye (Türkiye Cumhuriyeti), con esclusione delle relative norme sul conflitto di leggi e della Convenzione delle Nazioni Unite sui contratti di compravendita internazionale di merci. Se Lei è un consumatore, beneficia inoltre delle disposizioni inderogabili della legge del Suo paese di residenza e può agire dinanzi ai giudici competenti ai sensi della normativa applicabile a tutela dei consumatori. Qualora una disposizione dei presenti Termini sia ritenuta invalida, le restanti disposizioni restano in vigore. Se è un consumatore residente in Turchia, può inoltre rivolgersi alla commissione arbitrale per i consumatori (tüketici hakem heyeti) o al tribunale dei consumatori (tüketici mahkemesi) del luogo di residenza o del luogo in cui è stata conclusa l’operazione, entro i limiti di valore pubblicati ogni anno dal Ministero del Commercio."
        ]
      },
      "contact": {
        "h": "18. Contatti",
        "b": [
          "Per domande sui presenti Termini, contatti {{controller}} all’indirizzo {{email}} o telefonicamente al numero {{phone}}. Indirizzo postale: {{address}}."
        ]
      },
      "language": {
        "h": "19. Lingua prevalente",
        "b": [
          "I presenti Termini sono disponibili in più lingue. In caso di discrepanza o incoerenza tra la versione inglese e una traduzione, prevale la versione inglese, che è giuridicamente vincolante. Per gli utenti in Turchia, per le informazioni richieste dalla KVKK e dalla normativa turca a tutela dei consumatori prevale la versione in lingua turca."
        ]
      }
    }
  }
};
