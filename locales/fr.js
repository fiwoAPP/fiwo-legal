/*
 * FIWO legal texts - French (fr). Translation of en.js; the English version is legally binding.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.fr = {
  "ui": {
    "langName": "Français",
    "storeTitle": "FIWO: Sport, Fitness & Lieux",
    "hubTitle": "Informations juridiques",
    "hubLead": "Politique de confidentialité et Conditions d’utilisation de l’application mobile {{app}}.",
    "privacyLink": "Politique de confidentialité",
    "privacyDesc": "Quelles données {{app}} traite, où elles sont conservées et quels sont vos droits.",
    "termsLink": "Conditions d’utilisation",
    "termsDesc": "Les règles d’utilisation de {{app}}, y compris les dispositions relatives à la santé et aux abonnements.",
    "effectiveLabel": "Date d’entrée en vigueur",
    "effectiveDate": "décembre 2026",
    "controllerLabel": "Développeur et responsable du traitement",
    "contactLabel": "Contact",
    "contents": "Sommaire",
    "backToHub": "Accueil juridique",
    "languageLabel": "Langue",
    "governingNote": "Les traductions sont fournies à titre indicatif. En cas de divergence, seule la version anglaise fait foi et est juridiquement contraignante.",
    "noScript": "Veuillez activer JavaScript pour afficher ce document."
  },
  "privacy": {
    "title": "Politique de confidentialité",
    "lead": "La présente Politique de confidentialité explique comment l’application mobile {{app}} (distribuée sur les boutiques d’applications sous le nom « {{storeTitle}} », ci-après dénommée « {{app}} » ou « l’application ») traite les informations. {{app}} est conçue selon une approche « local d’abord » : votre profil, vos entraînements et votre historique sont stockés sur votre appareil, vous n’avez pas besoin de compte, et le développeur n’exploite aucun serveur qui stocke vos données personnelles.",
    "sections": {
      "controller": {
        "h": "1. Responsable du traitement",
        "b": [
          "Le développeur et responsable du traitement de {{app}} est {{controller}}, développeur indépendant. Vous pouvez contacter le développeur pour toute question relative à la protection des données à l’adresse {{email}}.",
          "Lorsque la présente politique emploie les termes « nous » ou « le développeur », elle désigne {{controller}}."
        ]
      },
      "scope": {
        "h": "2. Champ d’application",
        "b": [
          "La présente politique s’applique aux applications {{app}} pour iOS et Android ainsi qu’aux traitements de données qu’elles déclenchent. Elle ne s’applique pas aux applications, sites web ou services tiers que {{app}} ouvre ou vers lesquels elle renvoie (par exemple les applications de cartographie, YouTube, votre application de messagerie ou les boutiques d’applications), qui sont régis par leurs propres politiques de confidentialité."
        ]
      },
      "noAccount": {
        "h": "3. Aucun compte, aucun serveur du développeur pour les données personnelles",
        "b": [
          "{{app}} ne comporte ni compte utilisateur, ni connexion, ni inscription. Le développeur n’exploite aucun serveur dorsal qui recevrait, stockerait ou analyserait votre profil, vos entraînements, vos mensurations ou votre localisation précise. Les requêtes réseau effectuées par l’application (décrites à la section 5) servent uniquement à télécharger du contenu ou sont adressées aux services tiers décrits ci-dessous."
        ]
      },
      "localData": {
        "h": "4. Données stockées uniquement sur votre appareil",
        "b": [
          "Les informations suivantes sont stockées localement sur votre appareil, dans l’espace de stockage privé de l’application (une base de données locale Hive et les préférences d’application du système d’exploitation). Elles ne sont pas transmises au développeur :",
          [
            "Les informations de profil que vous choisissez de saisir, telles qu’un nom ou pseudonyme, une tranche d’âge, le genre, la taille, le poids actuel et le poids cible, les objectifs de forme physique, l’objectif hebdomadaire d’entraînements et les sports favoris.",
            "Vos entraînements, entraînements planifiés, plans mensuels, historique d’entraînement, records personnels, journal du poids corporel et les statistiques qui en découlent.",
            "Les paramètres de l’application tels que la langue, le thème, les unités, ainsi que les préférences de rappels et de notifications.",
            "Le contenu téléchargé et les caches : la bibliothèque d’exercices et d’entraînements, les fichiers de données sur les installations sportives, les images et les caches liés aux cartes.",
            "De simples compteurs d’utilisation employés par les fonctions publicitaires (par exemple l’heure de fin d’un déblocage des statistiques pendant 24 heures et le nombre d’entraînements terminés), stockés dans les préférences de l’application."
          ],
          "Le poids corporel, la taille et les informations similaires peuvent être considérés comme des données relatives à la santé. Ces informations restant sur votre appareil, le développeur n’y a pas accès. La saisie des informations de profil est facultative et n’est imposée ni par la loi ni par un contrat ; si vous ne les fournissez pas, certaines fonctionnalités personnalisées, comme le suivi des objectifs, peuvent être limitées.",
          "Vous pouvez supprimer les données locales à tout moment au moyen des options de réinitialisation et d’effacement de l’historique de l’écran Profil de l’application, ou en supprimant l’application. Selon les paramètres de votre système d’exploitation, les données de l’application peuvent également être incluses dans les sauvegardes de votre appareil ou dans le nuage (par exemple iCloud ou les sauvegardes Google), qui sont contrôlées par vous et par le fournisseur de votre plateforme."
        ]
      },
      "network": {
        "h": "5. Requêtes réseau et services tiers",
        "b": [
          "Comme toute requête sur Internet, les requêtes énumérées ci-dessous révèlent nécessairement l’adresse IP de votre appareil et des informations techniques usuelles (telles que l’heure de la requête et des informations de base sur le client) au serveur qui les reçoit. L’application envoie les requêtes suivantes :",
          [
            "Mises à jour du contenu : l’application télécharge les mises à jour de la bibliothèque d’entraînements et d’exercices depuis nos serveurs de diffusion de contenu. Ces requêtes de vérification de version ne contiennent que les numéros de version du contenu et aucune donnée personnelle.",
            "Installations sportives à proximité : les données relatives aux installations, issues d’OpenStreetMap et couvrant 54 pays, sont fournies sous forme de paquets compressés de données cartographiques via un réseau de diffusion de contenu (CDN). Votre appareil détermine localement le paquet régional nécessaire, sans transmettre vos coordonnées GPS exactes ; toutefois, le nom du paquet régional demandé peut indiquer la zone approximative dans laquelle vous effectuez votre recherche.",
            "Affichage de la carte : les images cartographiques sont chargées depuis les serveurs de tuiles d’OpenStreetMap (tile.openstreetmap.org) pour la zone affichée à l’écran, ce qui révèle au serveur de tuiles la zone de carte affichée.",
            "Adresses des installations : pour afficher l’adresse d’une installation sélectionnée, l’application envoie les coordonnées de cette installation (et non votre propre position) ainsi que la langue de l’application au service de géocodage Nominatim de l’OpenStreetMap Foundation.",
            "Médias des exercices : les vidéos d’exercices sont lues au moyen du lecteur YouTube intégré et les images d’aperçu sont chargées depuis YouTube et d’autres hébergeurs d’images. Lorsque vous lisez une vidéo, Google/YouTube peut traiter des informations conformément à sa propre politique de confidentialité.",
            "Publicité et, si cette fonction est activée dans une version ultérieure, abonnements : voir les sections 6 et 7."
          ],
          "Les actions suivantes n’ont lieu que lorsque vous les lancez et renvoient vers une autre application : l’ouverture d’un itinéraire transmet la destination à Apple Plans (Apple Maps) ou à Google Maps ; l’ajout d’un entraînement planifié à votre agenda ouvre l’éditeur d’agenda du système sur iOS ou Google Agenda sur Android ; l’envoi d’un commentaire ou d’un rapport de bogue ouvre votre propre application de messagerie avec un message prérempli (voir la section 9)."
        ]
      },
      "ads": {
        "h": "6. Publicité et consentement",
        "b": [
          "La version gratuite de {{app}} affiche des publicités. Les publicités apparaissent sous la forme de publicités avec récompense facultatives (par exemple pour débloquer l’écran des statistiques pendant 24 heures) et de publicités plein écran occasionnelles (par exemple lors de l’ouverture d’un itinéraire ou après certains entraînements terminés). Les publicités sont diffusées par Google AdMob (Google Ireland Limited / Google LLC).",
          "Google agit sous sa propre responsabilité et peut collecter et traiter des informations relatives à l’appareil et à son utilisation, telles que l’adresse IP, l’identifiant publicitaire (sur Android, l’identifiant publicitaire Google), des informations sur l’appareil et le système d’exploitation, des données d’interaction avec l’application et les publicités, la localisation approximative déduite de l’adresse IP et des données de diagnostic, afin de diffuser, de mesurer et, lorsque cela est autorisé, de personnaliser les publicités, ainsi que de prévenir la fraude.",
          "Consentement dans l’EEE, au Royaume-Uni et en Suisse : avant toute demande de publicité, l’application utilise la User Messaging Platform (UMP) de Google, une solution de gestion du consentement certifiée dans le cadre de l’IAB Transparency and Consent Framework, afin de déterminer si un consentement est requis. Si tel est le cas, un message de consentement s’affiche et les publicités ne sont demandées que conformément à vos choix ; si vous ne consentez pas à la publicité personnalisée, Google peut diffuser des publicités non personnalisées ou limitées. En dehors de ces régions, aucun message de consentement n’est affiché, sauf si la loi l’exige.",
          "{{app}} n’affiche pas la demande App Tracking Transparency d’Apple et ne demande pas l’accès à l’identifiant publicitaire iOS (IDFA).",
          "Comment modifier vos choix : vous pouvez réinitialiser votre identifiant publicitaire ou désactiver la personnalisation des publicités dans les paramètres de votre appareil (Android : Paramètres > Google > Annonces ou Confidentialité > Annonces ; iOS : Réglages > Confidentialité et sécurité > Publicité Apple). Pour modifier une décision de consentement prise dans le message de consentement UMP, vous pouvez effacer les données de l’application ou la réinstaller, après quoi le message de consentement s’affiche à nouveau lorsque cela est requis, ou nous contacter à l’adresse {{email}}. Il s’agit d’une solution provisoire, applicable jusqu’à ce qu’un paramètre d’options de confidentialité permettant de consulter et de modifier votre consentement directement dans l’application soit disponible.",
          "Pour en savoir plus : règles de Google relatives à l’utilisation des données des applications partenaires (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. Achats intégrés et abonnements",
        "b": [
          "À la date de la présente politique, {{app}} ne vend ni abonnements ni autres achats intégrés ; cette fonctionnalité est désactivée dans l’application. Une version ultérieure pourra proposer un abonnement facultatif sans publicité. Dans ce cas, les dispositions suivantes s’appliquent :",
          [
            "Les paiements sont traités exclusivement par Apple (App Store) ou Google (Google Play). Le développeur ne reçoit ni ne conserve jamais les données de votre carte de paiement.",
            "Le statut de l’abonnement est géré par l’intermédiaire de RevenueCat, Inc. RevenueCat reçoit un identifiant utilisateur anonyme généré pour l’application, des informations d’achat et de transaction provenant de la boutique ainsi que des informations de base sur l’appareil et l’application, afin de vérifier les droits d’accès et de restaurer les achats.",
            "Le statut de votre abonnement est vérifié auprès de ces services et n’est pas stocké de manière permanente par l’application sur votre appareil.",
            "Les résiliations, remboursements et questions de facturation sont traités par la boutique concernée conformément à ses conditions."
          ]
        ]
      },
      "permissions": {
        "h": "8. Autorisations de l’appareil",
        "b": [
          "L’application demande uniquement les autorisations suivantes, et seulement pour les finalités décrites. Vous pouvez refuser ou retirer toute autorisation facultative dans les paramètres de votre appareil ; la fonction concernée ne sera alors pas disponible.",
          [
            "Localisation (Android : localisation approximative et précise ; iOS : localisation pendant l’utilisation de l’application) : utilisée sur votre appareil pour trouver les installations sportives à proximité et afficher votre position sur la carte. La localisation n’est pas collectée en arrière-plan et n’est pas envoyée au développeur.",
            "Notifications : utilisées pour afficher les rappels d’entraînement et les notifications de programme planifiés localement sur votre appareil. Aucun serveur de notifications push n’est utilisé.",
            "Planification des rappels : permet aux rappels planifiés localement de se déclencher à l’heure prévue, d’être rétablis après le redémarrage de l’appareil et de vibrer à leur réception.",
            "Calendrier (iOS : accès au calendrier) : utilisé uniquement lorsque vous choisissez d’ajouter un entraînement planifié à votre agenda au moyen de l’éditeur de calendrier du système.",
            "Contacts (iOS) : l’éditeur d’événements du calendrier iOS peut suggérer des contacts et des lieux pendant que vous modifiez un événement. {{app}} elle-même ne lit, ne stocke ni ne transmet vos contacts.",
            "Accès à internet : nécessaire aux fonctions réseau décrites à la section 5.",
            "Identifiant publicitaire (Android) : permet à Google, comme décrit à la section 6, d’utiliser l’identifiant publicitaire Google, sous réserve des paramètres de votre appareil et de vos choix en matière de consentement."
          ]
        ]
      },
      "support": {
        "h": "9. Courriels d’assistance et de commentaires",
        "b": [
          "Si vous choisissez d’envoyer un commentaire, un rapport de bogue ou une correction concernant une installation, l’application ouvre votre propre application de messagerie avec un message prérempli. Avant de l’envoyer, vous pouvez consulter et modifier l’intégralité de son contenu : votre message ainsi que des informations techniques telles que la plateforme, la version du système d’exploitation, la version et le numéro de build de l’application, la langue de l’application, l’heure locale et la taille de l’écran et, pour les signalements d’installations, le nom et les coordonnées de l’installation. Rien n’est envoyé tant que vous n’envoyez pas vous-même le courriel.",
          "Nous utilisons ces courriels uniquement pour vous répondre et pour améliorer l’application, et nous ne les conservons que le temps nécessaire à cette fin. Votre fournisseur de messagerie traite le message conformément à ses propres conditions."
        ]
      },
      "legalBases": {
        "h": "10. Bases juridiques (EEE / Royaume-Uni)",
        "b": [
          "Lorsque le RGPD ou le RGPD britannique (UK GDPR) s’applique, les traitements décrits ci-dessus reposent sur :",
          [
            "l’exécution d’un contrat (article 6, paragraphe 1, point b), du RGPD) : la fourniture des fonctions de l’application que vous utilisez, telles que le téléchargement du contenu et des données relatives aux installations ;",
            "l’intérêt légitime (article 6, paragraphe 1, point f), du RGPD) : l’exploitation, la sécurisation et l’amélioration de l’application ainsi que la proposition d’une version gratuite financée par la publicité, lorsque vos intérêts ne prévalent pas sur ces intérêts ;",
            "le consentement (article 6, paragraphe 1, point a), du RGPD et règles applicables en matière de vie privée dans les communications électroniques) : la publicité personnalisée et le stockage d’informations sur votre appareil ou l’accès à celles-ci à des fins publicitaires, tels que recueillis au moyen du message de consentement UMP, ainsi que les autorisations facultatives de l’appareil telles que la localisation. Vous pouvez retirer votre consentement à tout moment, sans que cela porte atteinte à la licéité du traitement fondé sur le consentement effectué avant ce retrait ;",
            "les obligations légales (article 6, paragraphe 1, point c), du RGPD), le cas échéant."
          ]
        ]
      },
      "transfers": {
        "h": "11. Transferts internationaux",
        "b": [
          "Les fournisseurs tiers mentionnés dans la présente politique (tels que Google, Cloudflare, l’OpenStreetMap Foundation et RevenueCat) peuvent traiter des données dans des pays autres que le vôtre, y compris en dehors de l’EEE, du Royaume-Uni et de la Suisse. Lorsque cela est requis, ces transferts reposent sur des garanties appropriées telles que des décisions d’adéquation ou les clauses contractuelles types de la Commission européenne, comme décrit dans la documentation propre à ces fournisseurs."
        ]
      },
      "retention": {
        "h": "12. Durée de conservation",
        "b": [
          "Les données stockées sur votre appareil y demeurent jusqu’à ce que vous les supprimiez dans l’application ou que vous désinstalliez l’application. Le développeur n’en conserve aucune copie. Les courriels d’assistance ne sont conservés que le temps nécessaire au traitement de votre demande. Les données traitées par des fournisseurs tiers sont conservées conformément à leurs propres politiques."
        ]
      },
      "gdprRights": {
        "h": "13. Vos droits dans l’EEE, au Royaume-Uni et en Suisse",
        "b": [
          "Sous réserve des conditions prévues par la législation applicable, vous avez le droit :",
          [
            "d’accéder aux données personnelles que nous détenons à votre sujet ;",
            "de faire rectifier des données inexactes ;",
            "de faire effacer vos données ;",
            "d’obtenir la limitation du traitement ;",
            "à la portabilité des données ;",
            "de vous opposer au traitement fondé sur l’intérêt légitime, y compris au profilage ;",
            "de retirer votre consentement à tout moment ;",
            "d’introduire une réclamation auprès d’une autorité de contrôle de la protection des données, notamment dans le pays de votre résidence habituelle, de votre lieu de travail ou du lieu où la violation alléguée a été commise."
          ],
          "Les données de votre application restant sur votre appareil, vous pouvez exercer la plupart de ces droits directement dans l’application (consultation, modification, réinitialisation ou suppression). Pour toute autre demande, contactez-nous à l’adresse {{email}}. Pour les données traitées par les fournisseurs de publicité ou les boutiques d’applications, vous pouvez également contacter directement ces fournisseurs. Nous ne prenons aucune décision fondée exclusivement sur un traitement automatisé, y compris le profilage, produisant des effets juridiques vous concernant ou vous affectant de manière significative de façon similaire."
        ]
      },
      "ccpa": {
        "h": "14. Avis destiné aux résidents de Californie et d’autres États américains (CCPA/CPRA)",
        "b": [
          "Au cours des 12 derniers mois, par l’intermédiaire des SDK publicitaires intégrés à l’application, les catégories d’informations personnelles suivantes ont pu être collectées par nos partenaires publicitaires : des identifiants (tels que l’identifiant publicitaire et l’adresse IP), des informations relatives à l’activité sur Internet ou sur d’autres réseaux électroniques (telles que les interactions avec les publicités) et une géolocalisation approximative déduite de l’adresse IP. Les données de profil, d’entraînement et de localisation précise restent sur votre appareil et ne sont pas collectées par nous.",
          "Nous ne vendons pas d’informations personnelles contre de l’argent. L’utilisation de la publicité personnalisée peut toutefois être considérée comme un « partage » (sharing) à des fins de publicité comportementale intercontextuelle ou comme une « vente » (sale) au sens de certaines lois d’États américains. Vous pouvez exercer votre droit de refus (opt-out) en désactivant la personnalisation des publicités ou en supprimant ou réinitialisant votre identifiant publicitaire dans les paramètres de votre appareil, comme décrit à la section 6, ou en nous contactant à l’adresse {{email}}.",
          "Nous ne vendons ni ne partageons sciemment les informations personnelles de consommateurs âgés de moins de 16 ans. Nous n’utilisons ni ne divulguons d’informations personnelles sensibles à des fins qui donneraient naissance à un droit de limitation. Vous avez le droit de savoir, d’accéder, de rectifier et de supprimer des informations personnelles, ainsi que le droit de ne pas faire l’objet d’une discrimination pour avoir exercé vos droits. Les demandes peuvent être adressées à {{email}} ; nous vérifierons les demandes d’une manière adaptée aux informations concernées."
        ]
      },
      "children": {
        "h": "15. Enfants",
        "b": [
          "{{app}} est destinée aux utilisateurs âgés de 13 ans et plus. Dans l’EEE et dans les autres juridictions qui fixent un âge plus élevé pour le consentement numérique, vous devez avoir au moins 16 ans (ou l’âge minimal applicable dans votre pays) ou disposer de l’autorisation d’un parent ou d’un représentant légal. L’application ne s’adresse pas aux enfants et nous ne collectons pas sciemment de données personnelles auprès d’enfants. Si vous pensez qu’un enfant a fourni des données personnelles, contactez-nous à l’adresse {{email}}."
        ]
      },
      "security": {
        "h": "16. Sécurité",
        "b": [
          "L’application utilise des connexions HTTPS chiffrées pour ses requêtes réseau et conserve les données de l’application dans son espace de stockage privé, protégé par votre système d’exploitation. Aucune méthode de stockage ou de transmission n’est totalement sûre ; veuillez protéger votre appareil par un verrouillage de l’écran et maintenir ses logiciels à jour."
        ]
      },
      "changes": {
        "h": "17. Modifications de la présente politique",
        "b": [
          "Nous pouvons mettre à jour la présente politique lorsque l’application ou les exigences légales évoluent. La version en vigueur est toujours disponible sur cette page avec sa date d’entrée en vigueur. Si les modifications sont substantielles, nous vous en informerons dans l’application ou, le cas échéant, au moyen de la fiche de l’application dans la boutique."
        ]
      },
      "contact": {
        "h": "18. Contact",
        "b": [
          "Pour toute question concernant la présente politique ou vos données, contactez {{controller}} à l’adresse {{email}}."
        ]
      },
      "language": {
        "h": "19. Langue faisant foi",
        "b": [
          "La présente politique est disponible en plusieurs langues. En cas de divergence ou d’incohérence entre la version anglaise et une traduction, la version anglaise prévaut et est seule juridiquement contraignante."
        ]
      }
    }
  },
  "terms": {
    "title": "Conditions d’utilisation",
    "lead": "Les présentes Conditions d’utilisation (les « Conditions ») régissent votre utilisation de l’application mobile {{app}} (distribuée sur les boutiques d’applications sous le nom « {{storeTitle}} », ci-après dénommée « {{app}} »). En téléchargeant, en installant ou en utilisant {{app}}, vous acceptez les présentes Conditions. Si vous ne les acceptez pas, n’utilisez pas l’application.",
    "sections": {
      "provider": {
        "h": "1. Fournisseur",
        "b": [
          "{{app}} est fournie par {{controller}}, développeur indépendant (« nous »). Contact : {{email}}."
        ]
      },
      "eligibility": {
        "h": "2. Conditions d’âge",
        "b": [
          "Vous devez avoir au moins 13 ans pour utiliser {{app}}. Dans l’EEE et dans les autres juridictions qui fixent un âge plus élevé pour le consentement numérique, vous devez avoir au moins 16 ans (ou l’âge minimal applicable dans votre pays) ou utiliser l’application avec l’autorisation d’un parent ou d’un représentant légal."
        ]
      },
      "license": {
        "h": "3. Licence",
        "b": [
          "Sous réserve des présentes Conditions, nous vous concédons une licence personnelle, limitée, non exclusive, non transférable et révocable d’installation et d’utilisation de {{app}} sur les appareils dont vous êtes propriétaire ou que vous contrôlez, pour votre usage privé et non commercial, conformément aux règles d’utilisation de la boutique d’applications auprès de laquelle vous l’avez obtenue."
        ]
      },
      "health": {
        "h": "4. Avertissement relatif à la santé et à la sécurité",
        "b": [
          "{{app}} fournit un contenu général de remise en forme, tel que des exercices, des entraînements, des plans d’entraînement et le suivi du poids corporel, à titre purement informatif. Il ne constitue pas un avis médical et ne remplace pas la consultation d’un médecin ou d’un autre professionnel qualifié. L’application n’est pas destinée à diagnostiquer, traiter, guérir ou prévenir une quelconque maladie ou affection médicale, et son utilisation ne crée aucune relation médecin-patient ou entraîneur-client.",
          [
            "Consultez un médecin avant de commencer tout programme d’exercice, en particulier si vous êtes enceinte, si vous souffrez d’une affection médicale, d’une blessure ou d’un handicap, ou si vous n’avez pas pratiqué d’activité physique depuis longtemps.",
            "Arrêtez immédiatement l’exercice et consultez un médecin si vous ressentez une douleur, des vertiges, un essoufflement ou toute autre gêne.",
            "Choisissez des exercices, une intensité et des charges adaptés à vos capacités, et utilisez un équipement approprié dans un environnement sûr.",
            "Les valeurs affichées dans l’application (telles que les estimations de calories, l’indice de masse corporelle ou les statistiques de progression) sont des approximations."
          ],
          "Vous pratiquez l’exercice à vos propres risques. Sans préjudice de la section 13 et dans la mesure permise par la loi, nous déclinons toute responsabilité pour les blessures ou problèmes de santé résultant de l’utilisation du contenu."
        ]
      },
      "data": {
        "h": "5. Vos données et sauvegardes",
        "b": [
          "Votre profil, vos entraînements et votre historique sont stockés uniquement sur votre appareil (voir la Politique de confidentialité). Nous n’en détenons aucune copie et ne pouvons pas restaurer des données perdues à la suite d’une suppression, de la perte de l’appareil, de la réinstallation de l’application ou d’événements similaires. Vous êtes responsable des sauvegardes de votre appareil."
        ]
      },
      "facilities": {
        "h": "6. Installations sportives à proximité et cartes",
        "b": [
          "Les informations relatives aux installations sont fondées sur les données d’OpenStreetMap (© contributeurs d’OpenStreetMap, disponibles sous licence Open Database License) et peuvent être incomplètes, obsolètes ou inexactes. Les installations affichées sont exploitées par des tiers ; nous ne les cautionnons pas et ne sommes pas responsables de leur disponibilité, de leurs horaires d’ouverture, de leurs prix, de leur sécurité ou de leurs services. Vérifiez les informations sur place et respectez le code de la route lorsque vous suivez un itinéraire. Les données cartographiques et les itinéraires des applications de cartographie tierces sont fournis par ces applications."
        ]
      },
      "thirdParty": {
        "h": "7. Contenus et services de tiers",
        "b": [
          "L’application intègre des contenus et services de tiers ou renvoie vers ceux-ci, tels que des vidéos YouTube, des applications de cartographie, des applications d’agenda et de messagerie, des réseaux publicitaires et des boutiques d’applications. Leur utilisation est soumise aux conditions et aux politiques de confidentialité des tiers concernés, et nous ne sommes pas responsables de leur contenu ni de leur disponibilité."
        ]
      },
      "ads": {
        "h": "8. Publicité",
        "b": [
          "La version gratuite de {{app}} est financée par la publicité, comme décrit dans la Politique de confidentialité. Certaines fonctions peuvent être débloquées temporairement en regardant une publicité avec récompense ; la récompense n’est accordée que lorsque la publicité a été regardée conformément aux exigences du fournisseur de publicité. La disponibilité des publicités dépend du fournisseur de publicité et n’est pas garantie."
        ]
      },
      "subscriptions": {
        "h": "9. Abonnements (s’ils sont proposés)",
        "b": [
          "Aucun abonnement n’est actuellement proposé. Si une version ultérieure propose un abonnement payant facultatif, les dispositions suivantes s’appliquent en complément des conditions de la boutique d’applications :",
          [
            "Les achats sont effectués et facturés via votre compte Apple App Store ou Google Play. Les prix, la durée de l’abonnement et ses fonctionnalités sont indiqués avant l’achat.",
            "Les abonnements sont renouvelés automatiquement à la fin de chaque période, sauf résiliation au moins 24 heures avant la fin de la période en cours (ou dans le délai exigé par la boutique). Vous pouvez gérer et résilier vos abonnements dans les paramètres de votre compte de la boutique.",
            "Les remboursements sont traités par la boutique concernée conformément à ses politiques ; nous ne pouvons pas procéder directement au remboursement d’achats effectués dans une boutique.",
            "Les droits légaux, y compris le droit de rétractation des consommateurs le cas échéant, ne sont pas affectés."
          ]
        ]
      },
      "conduct": {
        "h": "10. Utilisation acceptable",
        "b": [
          "Vous vous engagez à ne pas :",
          [
            "copier, modifier, distribuer, vendre ou louer l’application ou son contenu, sauf dans la mesure permise par la loi ;",
            "décompiler l’application, en pratiquer l’ingénierie inverse ou tenter d’en extraire le code source, sauf lorsque des dispositions légales impératives le permettent ;",
            "accéder aux serveurs de contenu ou aux fichiers de données de l’application, les télécharger en masse ou en faire un usage abusif autrement que dans le cadre d’une utilisation normale de l’application ;",
            "perturber ou contourner les fonctions de sécurité, de publicité ou de gestion des licences de l’application ;",
            "utiliser l’application à des fins illicites."
          ]
        ]
      },
      "ip": {
        "h": "11. Propriété intellectuelle",
        "b": [
          "L’application, sa conception, ses textes, graphismes, illustrations, programmes d’entraînement et autres contenus appartiennent au développeur ou à ses concédants de licence et sont protégés par les lois relatives à la propriété intellectuelle. Les contenus de tiers (tels que les données d’OpenStreetMap et les vidéos YouTube) demeurent la propriété de leurs titulaires respectifs. Aucune disposition des présentes Conditions ne vous transfère de droit de propriété."
        ]
      },
      "warranty": {
        "h": "12. Disponibilité et exclusion de garanties",
        "b": [
          "L’application est fournie « en l’état » et « selon disponibilité ». Dans la mesure permise par la loi, nous ne garantissons pas que l’application ou son contenu sera ininterrompu, exempt d’erreurs, exact ou adapté à un usage particulier. Les fonctionnalités peuvent être modifiées, suspendues ou supprimées à tout moment."
        ]
      },
      "liability": {
        "h": "13. Limitation de responsabilité",
        "b": [
          "Dans la mesure permise par la loi, nous ne sommes pas responsables des dommages indirects, accessoires, spéciaux ou consécutifs, ni de la perte de données, de bénéfices ou de clientèle résultant de l’utilisation ou de l’impossibilité d’utiliser l’application. Aucune disposition des présentes Conditions ne limite la responsabilité en cas de faute intentionnelle, de faute lourde, d’atteinte à la vie, à l’intégrité physique ou à la santé, ni toute responsabilité qui ne peut être limitée ou exclue en vertu du droit applicable, et aucune disposition ne porte atteinte à vos droits impératifs en tant que consommateur."
        ]
      },
      "apple": {
        "h": "14. Conditions supplémentaires pour l’Apple App Store",
        "b": [
          "Si vous avez obtenu {{app}} sur l’Apple App Store : les présentes Conditions sont conclues uniquement entre vous et le développeur, et non avec Apple Inc. (« Apple »). Apple n’est pas responsable de l’application ni de son contenu, n’a aucune obligation de fournir une maintenance ou une assistance et, dans toute la mesure permise par la loi, n’a aucune autre obligation de garantie ; si l’application n’est pas conforme à une garantie applicable, vous pouvez en informer Apple, et Apple vous remboursera le prix d’achat, le cas échéant. Apple n’est pas responsable du traitement des réclamations relatives à l’application, y compris les réclamations en matière de responsabilité du fait des produits, les réclamations selon lesquelles l’application ne serait pas conforme aux exigences légales ou réglementaires, les réclamations relatives à la protection des consommateurs ou les réclamations pour atteinte à la propriété intellectuelle. Vous confirmez que vous ne vous trouvez pas dans un pays soumis à un embargo du gouvernement des États-Unis ou désigné comme pays « soutenant le terrorisme », et que vous ne figurez sur aucune liste du gouvernement des États-Unis de parties interdites ou soumises à restrictions. Apple et ses filiales sont des tiers bénéficiaires des présentes Conditions et peuvent les faire valoir à votre encontre. L’utilisation de l’application est également soumise au contrat de licence d’utilisateur final des applications sous licence d’Apple (Licensed Application End User License Agreement), sauf disposition contraire des présentes Conditions."
        ]
      },
      "termination": {
        "h": "15. Résiliation",
        "b": [
          "Vous pouvez cesser d’utiliser l’application à tout moment en la supprimant. Nous pouvons suspendre ou résilier votre licence si vous manquez de manière substantielle aux présentes Conditions. Les dispositions qui, par leur nature, ont vocation à survivre à la résiliation restent en vigueur."
        ]
      },
      "changes": {
        "h": "16. Modifications des présentes Conditions",
        "b": [
          "Nous pouvons mettre à jour les présentes Conditions lorsque l’application ou les exigences légales évoluent. La version en vigueur est publiée sur cette page avec sa date d’entrée en vigueur. La poursuite de l’utilisation de l’application après la date d’entrée en vigueur d’une modification vaut acceptation des Conditions mises à jour ; si vous ne les acceptez pas, veuillez cesser d’utiliser l’application."
        ]
      },
      "law": {
        "h": "17. Droit applicable et litiges",
        "b": [
          "Les présentes Conditions sont régies par le droit de la République de Türkiye (Türkiye Cumhuriyeti), à l’exclusion de ses règles de conflit de lois et de la Convention des Nations unies sur les contrats de vente internationale de marchandises. Si vous êtes un consommateur, vous bénéficiez également des dispositions impératives du droit de votre pays de résidence et vous pouvez engager une procédure devant les juridictions compétentes en vertu du droit de la consommation applicable. Si une disposition des présentes Conditions est déclarée invalide, les autres dispositions restent en vigueur."
        ]
      },
      "contact": {
        "h": "18. Contact",
        "b": [
          "Pour toute question concernant les présentes Conditions, contactez {{controller}} à l’adresse {{email}}."
        ]
      },
      "language": {
        "h": "19. Langue faisant foi",
        "b": [
          "Les présentes Conditions sont disponibles en plusieurs langues. En cas de divergence ou d’incohérence entre la version anglaise et une traduction, la version anglaise prévaut et est seule juridiquement contraignante."
        ]
      }
    }
  }
};
